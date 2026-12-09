// GPU counterparts of algebra_fast.cpp. Payloads stay on the device.
// Scalars that JavaScript uploaded are read from MEMORY.hostScalar.

#include "../memory_struct.h"

#include <cuda_runtime.h>
#include <cmath>
#include <cstdio>
#include <algorithm>

namespace {

constexpr int kMaxList = 128;
constexpr double kGeluScale = 0.7978845608028654;
constexpr double kGeluCubic = 0.044715;

struct PtrList {
    double *ptr[kMaxList];
    int n[kMaxList];
    int count;
};

PtrList pack(MEMORY *items, int count) {
    PtrList list{};
    list.count = count;
    for (int i = 0; i < count; i += 1) {
        list.ptr[i] = items[i].memory;
        list.n[i] = items[i].rows * items[i].cols;
    }
    return list;
}

int maxCount(const PtrList &list) {
    int largest = 1;
    for (int i = 0; i < list.count; i += 1) {
        if (list.n[i] > largest) {
            largest = list.n[i];
        }
    }
    return largest;
}

void check(const char *name) {
    cudaError_t err = cudaGetLastError();
    if (err != cudaSuccess) {
        std::fprintf(stderr, "%s: %s\n", name, cudaGetErrorString(err));
    }
}

double *allocBytes(size_t bytes) {
    if (bytes == 0) {
        return nullptr;
    }
    double *pointer = nullptr;
    cudaError_t err = cudaMallocAsync(reinterpret_cast<void **>(&pointer), bytes, 0);
    if (err != cudaSuccess) {
        std::fprintf(stderr, "cudaMallocAsync: %s\n", cudaGetErrorString(err));
        return nullptr;
    }
    return pointer;
}

void freeAsync(double *pointer) {
    if (pointer != nullptr) {
        cudaFreeAsync(pointer, 0);
    }
}

template <typename Fn>
void forChunks(int count, Fn fn) {
    for (int begin = 0; begin < count; begin += kMaxList) {
        int n = count - begin;
        if (n > kMaxList) {
            n = kMaxList;
        }
        fn(begin, n);
    }
}

__device__ double deviceSigmoid(double value) {
    return 1.0 / (1.0 + exp(-value));
}

__device__ double deviceGelu(double value) {
    double inner = kGeluScale * (value + kGeluCubic * value * value * value);
    return 0.5 * value * (1.0 + tanh(inner));
}

__device__ double deviceGeluDerivative(double value) {
    double square = value * value;
    double inner = kGeluScale * (value + kGeluCubic * value * square);
    double th = tanh(inner);
    double left = 0.5 * (1.0 + th);
    double right = 0.5 * value * (1.0 - th * th) * kGeluScale * (1.0 + 3.0 * kGeluCubic * square);
    return left + right;
}

__global__ void kernel_fill(PtrList list, double value) {
    int item = blockIdx.y;
    if (item >= list.count) {
        return;
    }
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (index < list.n[item]) {
        list.ptr[item][index] = value;
    }
}

__global__ void kernel_clip(PtrList list, double low, double high) {
    int item = blockIdx.y;
    if (item >= list.count) {
        return;
    }
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (index < list.n[item]) {
        double value = list.ptr[item][index];
        list.ptr[item][index] = fmin(fmax(value, low), high);
    }
}

__global__ void kernel_sgd(PtrList params, PtrList grads, double rate) {
    int item = blockIdx.y;
    if (item >= params.count) {
        return;
    }
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (index < params.n[item]) {
        params.ptr[item][index] -= rate * grads.ptr[item][index];
    }
}

__global__ void kernel_zero(double *data, int n) {
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (index < n) {
        data[index] = 0.0;
    }
}

__global__ void kernel_add_vec(double *dst, const double *src, int n) {
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (index < n) {
        dst[index] += src[index];
    }
}

__global__ void kernel_outer_add(double *dW, const double *left, const double *right, int rows, int cols) {
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    int row = blockIdx.y * blockDim.y + threadIdx.y;
    if (row >= rows || col >= cols) {
        return;
    }
    dW[col * rows + row] += left[row] * right[col];
}

__global__ void kernel_gemv_at_add(double *dst, const double *W, const double *vector, int rows, int cols) {
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    if (col >= cols) {
        return;
    }
    double sum = 0.0;
    for (int row = 0; row < rows; row += 1) {
        sum += W[col * rows + row] * vector[row];
    }
    dst[col] += sum;
}

__global__ void kernel_gemv_at_store(const double *W, PtrList vectors, PtrList dest, int rows, int cols) {
    int step = blockIdx.y;
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    if (step >= vectors.count || col >= cols) {
        return;
    }
    const double *vector = vectors.ptr[step];
    double sum = 0.0;
    for (int row = 0; row < rows; row += 1) {
        sum += W[col * rows + row] * vector[row];
    }
    dest.ptr[step][col] = sum;
}

__global__ void kernel_affine_list(const double *W, const double *bias, PtrList tokens, PtrList dest, int width) {
    int step = blockIdx.y;
    int row = blockIdx.x * blockDim.x + threadIdx.x;
    if (step >= tokens.count || row >= width) {
        return;
    }
    const double *token = tokens.ptr[step];
    int input = tokens.n[step];
    double sum = bias == nullptr ? 0.0 : bias[row];
    for (int col = 0; col < input; col += 1) {
        sum += W[col * width + row] * token[col];
    }
    dest.ptr[step][row] = sum;
}

__global__ void kernel_affine_contig(const double *W, const double *bias, const double *input, PtrList dest, int width, int inputWidth, int steps) {
    int step = blockIdx.y;
    int row = blockIdx.x * blockDim.x + threadIdx.x;
    if (step >= steps || row >= width) {
        return;
    }
    const double *token = input + (size_t)step * inputWidth;
    double sum = bias[row];
    for (int col = 0; col < inputWidth; col += 1) {
        sum += W[col * width + row] * token[col];
    }
    dest.ptr[step][row] = sum;
}

__global__ void kernel_project_contig(const double *W, const double *bias, PtrList tokens, double *dest, int width, int base) {
    int local = blockIdx.y;
    int row = blockIdx.x * blockDim.x + threadIdx.x;
    if (local >= tokens.count || row >= width) {
        return;
    }
    const double *token = tokens.ptr[local];
    int input = tokens.n[local];
    double sum = bias[row];
    for (int col = 0; col < input; col += 1) {
        sum += W[col * width + row] * token[col];
    }
    dest[((size_t)base + local) * width + row] = sum;
}

__global__ void kernel_outer_seq(double *dW, PtrList left, PtrList right, int rows, int cols) {
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    int row = blockIdx.y * blockDim.y + threadIdx.y;
    if (row >= rows || col >= cols) {
        return;
    }
    double sum = 0.0;
    for (int step = 0; step < left.count; step += 1) {
        sum += left.ptr[step][row] * right.ptr[step][col];
    }
    dW[col * rows + row] += sum;
}

__global__ void kernel_sum_rows_seq(double *db, PtrList columns, int rows) {
    int row = blockIdx.x * blockDim.x + threadIdx.x;
    if (row >= rows) {
        return;
    }
    double sum = 0.0;
    for (int step = 0; step < columns.count; step += 1) {
        sum += columns.ptr[step][row];
    }
    db[row] += sum;
}

__global__ void kernel_gelu(PtrList input, PtrList output, int backward) {
    int step = blockIdx.y;
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (step >= input.count || index >= input.n[step]) {
        return;
    }
    if (backward) {
        output.ptr[step][index] = input.ptr[step][index] * deviceGeluDerivative(output.ptr[step][index]);
    } else {
        output.ptr[step][index] = deviceGelu(input.ptr[step][index]);
    }
}

__global__ void kernel_gelu_backward(PtrList tokens, PtrList sigma, PtrList output) {
    int step = blockIdx.y;
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (step >= tokens.count || index >= tokens.n[step]) {
        return;
    }
    output.ptr[step][index] = sigma.ptr[step][index] * deviceGeluDerivative(tokens.ptr[step][index]);
}

__global__ void kernel_residual(PtrList left, PtrList right, PtrList output) {
    int step = blockIdx.y;
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (step >= left.count || index >= left.n[step]) {
        return;
    }
    output.ptr[step][index] = left.ptr[step][index] + right.ptr[step][index];
}

__global__ void kernel_nll(const double *prediction, const double *target, double *loss, int n) {
    __shared__ double bestValue[256];
    __shared__ int bestIndex[256];
    int tid = threadIdx.x;
    double localBest = 0.5;
    int localIndex = -1;
    for (int index = tid; index < n; index += blockDim.x) {
        if (target[index] > localBest) {
            localBest = target[index];
            localIndex = index;
        }
    }
    bestValue[tid] = localBest;
    bestIndex[tid] = localIndex;
    __syncthreads();
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride && bestValue[tid + stride] > bestValue[tid]) {
            bestValue[tid] = bestValue[tid + stride];
            bestIndex[tid] = bestIndex[tid + stride];
        }
        __syncthreads();
    }
    if (tid == 0) {
        if (bestIndex[0] < 0) {
            loss[0] = 0.0;
        } else {
            double probability = prediction[bestIndex[0]];
            if (probability < 1e-12) {
                probability = 1e-12;
            }
            loss[0] = -log(probability);
        }
    }
}

__global__ void kernel_ln_forward(const double *gamma, const double *beta, double eps, PtrList input, PtrList output, int width) {
    int step = blockIdx.x;
    if (step >= input.count) {
        return;
    }
    __shared__ double buffer[256];
    int tid = threadIdx.x;
    const double *token = input.ptr[step];
    double sum = 0.0;
    for (int index = tid; index < width; index += blockDim.x) {
        sum += token[index];
    }
    buffer[tid] = sum;
    __syncthreads();
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride) {
            buffer[tid] += buffer[tid + stride];
        }
        __syncthreads();
    }
    double mean = buffer[0] / (double)width;
    __syncthreads();
    double variance = 0.0;
    for (int index = tid; index < width; index += blockDim.x) {
        double delta = token[index] - mean;
        variance += delta * delta;
    }
    buffer[tid] = variance;
    __syncthreads();
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride) {
            buffer[tid] += buffer[tid + stride];
        }
        __syncthreads();
    }
    double invStd = 1.0 / sqrt(buffer[0] / (double)width + eps);
    double *dest = output.ptr[step];
    for (int index = tid; index < width; index += blockDim.x) {
        double normalized = (token[index] - mean) * invStd;
        dest[index] = gamma[index] * normalized + beta[index];
    }
}

__global__ void kernel_ln_backward_chunk(
    const double *gamma,
    double eps,
    PtrList tokens,
    PtrList sigma,
    PtrList dx,
    double *partialGamma,
    double *partialBeta,
    int width
) {
    int step = blockIdx.x;
    if (step >= tokens.count) {
        return;
    }
    __shared__ double buffer[256];
    int tid = threadIdx.x;
    const double *token = tokens.ptr[step];
    const double *upstream = sigma.ptr[step];
    double sum = 0.0;
    for (int index = tid; index < width; index += blockDim.x) {
        sum += token[index];
    }
    buffer[tid] = sum;
    __syncthreads();
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride) buffer[tid] += buffer[tid + stride];
        __syncthreads();
    }
    double mean = buffer[0] / (double)width;
    __syncthreads();
    double variance = 0.0;
    for (int index = tid; index < width; index += blockDim.x) {
        double delta = token[index] - mean;
        variance += delta * delta;
    }
    buffer[tid] = variance;
    __syncthreads();
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride) buffer[tid] += buffer[tid + stride];
        __syncthreads();
    }
    double invStd = 1.0 / sqrt(buffer[0] / (double)width + eps);
    __shared__ double sumD;
    __shared__ double sumDHat;
    double localD = 0.0;
    double localDHat = 0.0;
    for (int index = tid; index < width; index += blockDim.x) {
        double normalized = (token[index] - mean) * invStd;
        double dNormalized = upstream[index] * gamma[index];
        localD += dNormalized;
        localDHat += dNormalized * normalized;
        partialGamma[step * width + index] = upstream[index] * normalized;
        partialBeta[step * width + index] = upstream[index];
    }
    buffer[tid] = localD;
    __syncthreads();
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride) buffer[tid] += buffer[tid + stride];
        __syncthreads();
    }
    if (tid == 0) sumD = buffer[0];
    __syncthreads();
    buffer[tid] = localDHat;
    __syncthreads();
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride) buffer[tid] += buffer[tid + stride];
        __syncthreads();
    }
    if (tid == 0) sumDHat = buffer[0];
    __syncthreads();
    double invCount = 1.0 / (double)width;
    double *dest = dx.ptr[step];
    for (int index = tid; index < width; index += blockDim.x) {
        double normalized = (token[index] - mean) * invStd;
        double dNormalized = upstream[index] * gamma[index];
        dest[index] = invStd * (dNormalized - sumD * invCount - normalized * sumDHat * invCount);
    }
}

__global__ void kernel_reduce_partial(double *dest, const double *partial, int steps, int width) {
    int row = blockIdx.x * blockDim.x + threadIdx.x;
    if (row >= width) {
        return;
    }
    double sum = 0.0;
    for (int step = 0; step < steps; step += 1) {
        sum += partial[step * width + row];
    }
    dest[row] += sum;
}

__global__ void kernel_dot_columns(const double *direction, PtrList tokens, double *scores, int base) {
    int step = blockIdx.x;
    if (step >= tokens.count) {
        return;
    }
    __shared__ double buffer[256];
    int tid = threadIdx.x;
    const double *token = tokens.ptr[step];
    int width = tokens.n[step];
    double local = 0.0;
    for (int index = tid; index < width; index += blockDim.x) {
        local += direction[index] * token[index];
    }
    buffer[tid] = local;
    __syncthreads();
    for (int stride = blockDim.x / 2; stride > 0; stride >>= 1) {
        if (tid < stride) buffer[tid] += buffer[tid + stride];
        __syncthreads();
    }
    if (tid == 0) {
        scores[base + step] = buffer[0];
    }
}

__global__ void kernel_attention_norm(double *scores, double *weights, int steps, const double *recencyPtr) {
    if (threadIdx.x != 0 || blockIdx.x != 0) {
        return;
    }
    double recency = recencyPtr[0];
    for (int step = 0; step < steps; step += 1) {
        double distance = (double)((steps - 1) - step);
        scores[step] -= recency * distance;
    }
    double maxScore = -1e300;
    for (int step = 0; step < steps; step += 1) {
        maxScore = fmax(maxScore, scores[step]);
    }
    double normalizer = 1e-7;
    for (int step = 0; step < steps; step += 1) {
        double value = exp(scores[step] - maxScore);
        scores[step] = value;
        normalizer += value;
    }
    for (int step = 0; step < steps; step += 1) {
        weights[step] = scores[step] / normalizer;
    }
}

__global__ void kernel_attention_mix(PtrList tokens, const double *weights, double *context, int width, int base) {
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (index >= width) {
        return;
    }
    double sum = 0.0;
    for (int step = 0; step < tokens.count; step += 1) {
        sum += weights[base + step] * tokens.ptr[step][index];
    }
    context[index] += sum;
}

__global__ void kernel_attention_recency(const double *dz, double *dRecency, int steps) {
    if (threadIdx.x != 0 || blockIdx.x != 0) {
        return;
    }
    double sum = 0.0;
    for (int step = 0; step < steps; step += 1) {
        double distance = (double)((steps - 1) - step);
        sum -= dz[step] * distance;
    }
    dRecency[0] = sum;
}

__global__ void kernel_add_position(PtrList dest, int width, int base) {
    int step = blockIdx.y;
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (step >= dest.count || index >= width) {
        return;
    }
    int position = base + step;
    double frequency = pow(10000.0, (2.0 * (double)(index / 2)) / (double)width);
    double angle = (double)position / frequency;
    double wave = (index % 2 == 0) ? sin(angle) : cos(angle);
    dest.ptr[step][index] += 0.02 * wave;
}

__global__ void kernel_attention_dz(const double *weights, const double *upstream, double *dz, int steps) {
    if (threadIdx.x != 0 || blockIdx.x != 0) {
        return;
    }
    double expected = 0.0;
    for (int step = 0; step < steps; step += 1) {
        expected += weights[step] * upstream[step];
    }
    for (int step = 0; step < steps; step += 1) {
        dz[step] = weights[step] * (upstream[step] - expected);
    }
}

__global__ void kernel_attention_apply(
    PtrList tokens,
    const double *weights,
    const double *dz,
    const double *sigma,
    const double *direction,
    double *gradient,
    PtrList dx,
    int width,
    int base
) {
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (index >= width) {
        return;
    }
    double grad = 0.0;
    for (int step = 0; step < tokens.count; step += 1) {
        grad += dz[base + step] * tokens.ptr[step][index];
        dx.ptr[step][index] = weights[base + step] * sigma[index] + dz[base + step] * direction[index];
    }
    gradient[index] += grad;
}

__global__ void kernel_mha_attend(
    const double *Q,
    const double *K,
    const double *V,
    double *context,
    double *prob,
    int steps,
    int width,
    int headWidth,
    double scale
) {
    int step = blockIdx.x;
    int head = blockIdx.y;
    int offset = head * headWidth;
    for (int source = threadIdx.x; source <= step; source += blockDim.x) {
        double dot = 0.0;
        const double *query = Q + (size_t)step * width + offset;
        const double *key = K + (size_t)source * width + offset;
        for (int index = 0; index < headWidth; index += 1) {
            dot += query[index] * key[index];
        }
        prob[((size_t)head * steps + step) * steps + source] = scale * dot;
    }
    __syncthreads();
    if (threadIdx.x == 0) {
        double *scores = prob + ((size_t)head * steps + step) * steps;
        double maxScore = -1e300;
        for (int source = 0; source <= step; source += 1) {
            maxScore = fmax(maxScore, scores[source]);
        }
        double normalizer = 0.0;
        for (int source = 0; source <= step; source += 1) {
            double value = exp(scores[source] - maxScore);
            scores[source] = value;
            normalizer += value;
        }
        if (normalizer == 0.0) {
            normalizer = 1.0;
        }
        for (int source = 0; source <= step; source += 1) {
            scores[source] /= normalizer;
        }
        for (int source = step + 1; source < steps; source += 1) {
            scores[source] = 0.0;
        }
    }
    __syncthreads();
    const double *scores = prob + ((size_t)head * steps + step) * steps;
    for (int index = threadIdx.x; index < headWidth; index += blockDim.x) {
        double mixed = 0.0;
        for (int source = 0; source <= step; source += 1) {
            mixed += scores[source] * V[(size_t)source * width + offset + index];
        }
        context[(size_t)step * width + offset + index] = mixed;
    }
}

__global__ void kernel_mha_dlogit(
    const double *V,
    const double *prob,
    const double *dContext,
    double *dLogit,
    int steps,
    int width,
    int headWidth,
    double scale
) {
    int step = blockIdx.x;
    int head = blockIdx.y;
    int offset = head * headWidth;
    extern __shared__ double weight[];
    const double *dOut = dContext + (size_t)step * width + offset;
    for (int source = threadIdx.x; source < steps; source += blockDim.x) {
        double dot = 0.0;
        if (source <= step) {
            const double *value = V + (size_t)source * width + offset;
            for (int index = 0; index < headWidth; index += 1) {
                dot += dOut[index] * value[index];
            }
        }
        weight[source] = dot;
    }
    __syncthreads();
    if (threadIdx.x == 0) {
        const double *scores = prob + ((size_t)head * steps + step) * steps;
        double *logits = dLogit + ((size_t)head * steps + step) * steps;
        double expected = 0.0;
        for (int source = 0; source <= step; source += 1) {
            expected += scores[source] * weight[source];
        }
        for (int source = 0; source < steps; source += 1) {
            if (source <= step) {
                logits[source] = scores[source] * (weight[source] - expected) * scale;
            } else {
                logits[source] = 0.0;
            }
        }
    }
}

__global__ void kernel_mha_accum(
    const double *Q,
    const double *K,
    const double *prob,
    const double *dLogit,
    const double *dContext,
    double *dQ,
    double *dK,
    double *dV,
    int steps,
    int width,
    int heads,
    int headWidth
) {
    int row = blockIdx.x * blockDim.x + threadIdx.x;
    if (row >= width) {
        return;
    }
    int head = row / headWidth;
    for (int step = 0; step < steps; step += 1) {
        dQ[(size_t)step * width + row] = 0.0;
        dK[(size_t)step * width + row] = 0.0;
        dV[(size_t)step * width + row] = 0.0;
    }
    for (int step = 0; step < steps; step += 1) {
        double dOut = dContext[(size_t)step * width + row];
        for (int source = 0; source <= step; source += 1) {
            size_t slot = ((size_t)head * steps + step) * steps + source;
            double probability = prob[slot];
            double logit = dLogit[slot];
            dV[(size_t)source * width + row] += probability * dOut;
            dQ[(size_t)step * width + row] += logit * K[(size_t)source * width + row];
            dK[(size_t)source * width + row] += logit * Q[(size_t)step * width + row];
        }
    }
}

__global__ void kernel_outer_seq_contig(double *dW, PtrList left, const double *right, int rows, int cols, int base) {
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    int row = blockIdx.y * blockDim.y + threadIdx.y;
    if (row >= rows || col >= cols) {
        return;
    }
    double sum = 0.0;
    for (int step = 0; step < left.count; step += 1) {
        sum += left.ptr[step][row] * right[((size_t)base + step) * cols + col];
    }
    dW[col * rows + row] += sum;
}

__global__ void kernel_outer_contig_list(double *dW, const double *left, PtrList right, int rows, int cols, int base) {
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    int row = blockIdx.y * blockDim.y + threadIdx.y;
    if (row >= rows || col >= cols) {
        return;
    }
    double sum = 0.0;
    for (int step = 0; step < right.count; step += 1) {
        sum += left[((size_t)base + step) * rows + row] * right.ptr[step][col];
    }
    dW[col * rows + row] += sum;
}

__global__ void kernel_gemv_at_contig(const double *W, PtrList vectors, double *dest, int rows, int cols, int base) {
    int step = blockIdx.y;
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    if (step >= vectors.count || col >= cols) {
        return;
    }
    const double *vector = vectors.ptr[step];
    double sum = 0.0;
    for (int row = 0; row < rows; row += 1) {
        sum += W[col * rows + row] * vector[row];
    }
    dest[((size_t)base + step) * cols + col] = sum;
}

__global__ void kernel_sum_contig(double *db, const double *columns, int steps, int rows) {
    int row = blockIdx.x * blockDim.x + threadIdx.x;
    if (row >= rows) {
        return;
    }
    double sum = 0.0;
    for (int step = 0; step < steps; step += 1) {
        sum += columns[(size_t)step * rows + row];
    }
    db[row] += sum;
}

__global__ void kernel_dx_three(
    const double *Wq,
    const double *Wk,
    const double *Wv,
    const double *dQ,
    const double *dK,
    const double *dV,
    PtrList dx,
    int width,
    int base
) {
    int local = blockIdx.y;
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    if (local >= dx.count || col >= width) {
        return;
    }
    int step = base + local;
    double sum = 0.0;
    for (int row = 0; row < width; row += 1) {
        sum += Wq[col * width + row] * dQ[(size_t)step * width + row];
        sum += Wk[col * width + row] * dK[(size_t)step * width + row];
        sum += Wv[col * width + row] * dV[(size_t)step * width + row];
    }
    dx.ptr[local][col] = sum;
}

__device__ double lstmGate(
    const double *Wx,
    const double *Wa,
    const double *bias,
    const double *x,
    const double *h,
    int row,
    int hiddenDim,
    int inputDim,
    int useTanh
) {
    double pre = bias[row];
    for (int col = 0; col < inputDim; col += 1) {
        pre += Wx[col * hiddenDim + row] * x[col];
    }
    for (int col = 0; col < hiddenDim; col += 1) {
        pre += Wa[col * hiddenDim + row] * h[col];
    }
    return useTanh ? tanh(pre) : deviceSigmoid(pre);
}

__global__ void kernel_lstm_forward(
    const double *x,
    const double *h,
    const double *cPrev,
    const double *Wfx, const double *Wfa, const double *bf,
    const double *Wix, const double *Wia, const double *bi,
    const double *Wcx, const double *Wca, const double *bc,
    const double *Wox, const double *Woa, const double *bo,
    double *forget, double *inputGate, double *candidate, double *outputGate,
    double *cell, double *hidden, double *tanhC,
    int hiddenDim,
    int inputDim
) {
    int row = blockIdx.x * blockDim.x + threadIdx.x;
    if (row >= hiddenDim) {
        return;
    }
    double f = lstmGate(Wfx, Wfa, bf, x, h, row, hiddenDim, inputDim, 0);
    double i = lstmGate(Wix, Wia, bi, x, h, row, hiddenDim, inputDim, 0);
    double g = lstmGate(Wcx, Wca, bc, x, h, row, hiddenDim, inputDim, 1);
    double o = lstmGate(Wox, Woa, bo, x, h, row, hiddenDim, inputDim, 0);
    double next = f * cPrev[row] + i * g;
    double th = tanh(next);
    forget[row] = f;
    inputGate[row] = i;
    candidate[row] = g;
    outputGate[row] = o;
    cell[row] = next;
    tanhC[row] = th;
    hidden[row] = o * th;
}

__global__ void kernel_lstm_dz(
    const double *sigma,
    const double *dANext,
    const double *dCNext,
    const double *cPrev,
    const double *forget,
    const double *inputGate,
    const double *candidate,
    const double *outputGate,
    const double *tanhC,
    const double *daReady,
    double *dzf,
    double *dzi,
    double *dzg,
    double *dzo,
    double *dCOut,
    int n
) {
    int row = blockIdx.x * blockDim.x + threadIdx.x;
    if (row >= n) {
        return;
    }
    double da = daReady != nullptr ? daReady[row] : sigma[row] + dANext[row];
    double o = outputGate[row];
    double th = tanhC[row];
    double dzoValue = da * th * o * (1.0 - o);
    double dc = da * o * (1.0 - th * th) + dCNext[row];
    double f = forget[row];
    double i = inputGate[row];
    double g = candidate[row];
    dzf[row] = dc * cPrev[row] * f * (1.0 - f);
    dzi[row] = dc * g * i * (1.0 - i);
    dzg[row] = dc * i * (1.0 - g * g);
    dzo[row] = dzoValue;
    dCOut[row] = dc * f;
}

__global__ void kernel_sub(const double *left, const double *right, double *dest, int n) {
    int index = blockIdx.x * blockDim.x + threadIdx.x;
    if (index < n) {
        dest[index] = left[index] - right[index];
    }
}

void launchFill(PtrList list, double value) {
    if (list.count <= 0) {
        return;
    }
    int span = maxCount(list);
    kernel_fill<<<dim3((span + 255) / 256, list.count), 256>>>(list, value);
}

void zeroBuffer(double *data, int n) {
    if (n > 0) {
        kernel_zero<<<(n + 255) / 256, 256>>>(data, n);
    }
}

void accumulateGate(
    double *dWx,
    double *dWa,
    double *db,
    double *dx,
    double *dHidden,
    const double *dz,
    const double *x,
    const double *h,
    const double *Wx,
    const double *Wa,
    int hidden,
    int inputDim
) {
    dim3 block(16, 16);
    kernel_outer_add<<<dim3((inputDim + 15) / 16, (hidden + 15) / 16), block>>>(dWx, dz, x, hidden, inputDim);
    kernel_outer_add<<<dim3((hidden + 15) / 16, (hidden + 15) / 16), block>>>(dWa, dz, h, hidden, hidden);
    kernel_add_vec<<<(hidden + 255) / 256, 256>>>(db, dz, hidden);
    kernel_gemv_at_add<<<(inputDim + 255) / 256, 256>>>(dx, Wx, dz, hidden, inputDim);
    kernel_gemv_at_add<<<(hidden + 255) / 256, 256>>>(dHidden, Wa, dz, hidden, hidden);
}

void lstmBackwardBody(MEMORY *inputs, MEMORY *outputs, const double *daReady) {
    int hidden = inputs[6].rows;
    int inputDim = inputs[3].rows;
    if (hidden <= 0) {
        return;
    }
    double *dzf = allocBytes((size_t)hidden * sizeof(double));
    double *dzi = allocBytes((size_t)hidden * sizeof(double));
    double *dzg = allocBytes((size_t)hidden * sizeof(double));
    double *dzo = allocBytes((size_t)hidden * sizeof(double));
    if (dzf == nullptr || dzi == nullptr || dzg == nullptr || dzo == nullptr) {
        freeAsync(dzf);
        freeAsync(dzi);
        freeAsync(dzg);
        freeAsync(dzo);
        return;
    }
    kernel_lstm_dz<<<(hidden + 255) / 256, 256>>>(
        inputs[0].memory, inputs[1].memory, inputs[2].memory, inputs[5].memory,
        inputs[6].memory, inputs[7].memory, inputs[8].memory, inputs[9].memory, inputs[10].memory,
        daReady, dzf, dzi, dzg, dzo, inputs[2].memory, hidden
    );
    zeroBuffer(inputs[1].memory, hidden);
    zeroBuffer(outputs[0].memory, inputDim);
    const double *x = inputs[3].memory;
    const double *h = inputs[4].memory;
    accumulateGate(inputs[19].memory, inputs[20].memory, inputs[21].memory, outputs[0].memory, inputs[1].memory, dzf, x, h, inputs[11].memory, inputs[12].memory, hidden, inputDim);
    accumulateGate(inputs[22].memory, inputs[23].memory, inputs[24].memory, outputs[0].memory, inputs[1].memory, dzi, x, h, inputs[13].memory, inputs[14].memory, hidden, inputDim);
    accumulateGate(inputs[25].memory, inputs[26].memory, inputs[27].memory, outputs[0].memory, inputs[1].memory, dzg, x, h, inputs[15].memory, inputs[16].memory, hidden, inputDim);
    accumulateGate(inputs[28].memory, inputs[29].memory, inputs[30].memory, outputs[0].memory, inputs[1].memory, dzo, x, h, inputs[17].memory, inputs[18].memory, hidden, inputDim);
    freeAsync(dzf);
    freeAsync(dzi);
    freeAsync(dzg);
    freeAsync(dzo);
}

void zeroMatrix(MEMORY &memory) {
    zeroBuffer(memory.memory, memory.rows * memory.cols);
}

void projectSequence(const double *W, const double *bias, MEMORY *tokens, double *dest, int steps, int width) {
    forChunks(steps, [&](int begin, int count) {
        PtrList list = pack(tokens + begin, count);
        kernel_project_contig<<<dim3((width + 255) / 256, count), 256>>>(W, bias, list, dest, width, begin);
    });
}

}  // namespace

extern "C" void algebra_minus_one(MEMORY *inputs, MEMORY *outputs);

extern "C" void algebra_one_minus(MEMORY *inputs, MEMORY *outputs) {
    algebra_minus_one(inputs, outputs);
}

extern "C" void algebra_fill(MEMORY *inputs, MEMORY *outputs) {
    double value = inputs[0].hostScalar;
    int count = (int)inputs[1].hostScalar;
    forChunks(count, [&](int begin, int n) {
        launchFill(pack(inputs + 2 + begin, n), value);
    });
    check("algebra_fill");
}

extern "C" void algebra_clip(MEMORY *inputs, MEMORY *outputs) {
    double low = inputs[0].hostScalar;
    double high = inputs[1].hostScalar;
    int count = (int)inputs[2].hostScalar;
    forChunks(count, [&](int begin, int n) {
        PtrList list = pack(inputs + 3 + begin, n);
        if (list.count > 0) {
            kernel_clip<<<dim3((maxCount(list) + 255) / 256, list.count), 256>>>(list, low, high);
        }
    });
    check("algebra_clip");
}

extern "C" void algebra_sgd(MEMORY *inputs, MEMORY *outputs) {
    double rate = inputs[0].hostScalar;
    int pairs = (int)inputs[1].hostScalar;
    forChunks(pairs, [&](int begin, int n) {
        PtrList params{};
        PtrList grads{};
        params.count = n;
        grads.count = n;
        for (int index = 0; index < n; index += 1) {
            MEMORY &parameter = inputs[2 + 2 * (begin + index)];
            MEMORY &gradient = inputs[3 + 2 * (begin + index)];
            params.ptr[index] = parameter.memory;
            params.n[index] = parameter.rows * parameter.cols;
            grads.ptr[index] = gradient.memory;
            grads.n[index] = gradient.rows * gradient.cols;
        }
        kernel_sgd<<<dim3((maxCount(params) + 255) / 256, n), 256>>>(params, grads, rate);
    });
    check("algebra_sgd");
}

extern "C" void algebra_embedding_forward(MEMORY *inputs, MEMORY *outputs) {
    int steps = (int)inputs[1].hostScalar;
    int width = inputs[0].rows;
    forChunks(steps, [&](int begin, int n) {
        PtrList tokens = pack(inputs + 2 + begin, n);
        PtrList dest = pack(outputs + begin, n);
        kernel_affine_list<<<dim3((width + 255) / 256, n), 256>>>(inputs[0].memory, nullptr, tokens, dest, width);
        if (n > 0 && width > 0) {
            kernel_add_position<<<dim3((width + 255) / 256, n), 256>>>(dest, width, begin);
        }
    });
    check("algebra_embedding_forward");
}

extern "C" void algebra_embedding_backward(MEMORY *inputs, MEMORY *outputs) {
    int steps = (int)inputs[2].hostScalar;
    int features = inputs[0].rows;
    int vocab = inputs[0].cols;
    zeroMatrix(inputs[1]);
    forChunks(steps, [&](int begin, int n) {
        PtrList tokens{};
        PtrList sigma{};
        PtrList dx = pack(outputs + begin, n);
        tokens.count = n;
        sigma.count = n;
        for (int index = 0; index < n; index += 1) {
            MEMORY &token = inputs[3 + 2 * (begin + index)];
            MEMORY &upstream = inputs[4 + 2 * (begin + index)];
            tokens.ptr[index] = token.memory;
            tokens.n[index] = token.rows * token.cols;
            sigma.ptr[index] = upstream.memory;
            sigma.n[index] = upstream.rows * upstream.cols;
        }
        dim3 block(16, 16);
        kernel_outer_seq<<<dim3((vocab + 15) / 16, (features + 15) / 16), block>>>(inputs[1].memory, sigma, tokens, features, vocab);
        kernel_gemv_at_store<<<dim3((vocab + 255) / 256, n), 256>>>(inputs[0].memory, sigma, dx, features, vocab);
    });
    check("algebra_embedding_backward");
}

extern "C" void algebra_attention_forward(MEMORY *inputs, MEMORY *outputs) {
    int steps = (int)inputs[2].hostScalar;
    int width = inputs[0].rows;
    if (steps <= 0 || width <= 0) {
        return;
    }
    double *scores = allocBytes((size_t)steps * sizeof(double));
    if (scores == nullptr) {
        return;
    }
    forChunks(steps, [&](int begin, int n) {
        kernel_dot_columns<<<n, 256>>>(inputs[0].memory, pack(inputs + 3 + begin, n), scores, begin);
    });
    kernel_attention_norm<<<1, 1>>>(scores, outputs[1].memory, steps, inputs[1].memory);
    zeroBuffer(outputs[0].memory, width);
    forChunks(steps, [&](int begin, int n) {
        kernel_attention_mix<<<(width + 255) / 256, 256>>>(pack(inputs + 3 + begin, n), outputs[1].memory, outputs[0].memory, width, begin);
    });
    freeAsync(scores);
    check("algebra_attention_forward");
}

extern "C" void algebra_attention_backward(MEMORY *inputs, MEMORY *outputs) {
    int steps = (int)inputs[5].hostScalar;
    int width = inputs[0].rows;
    zeroMatrix(inputs[1]);
    zeroMatrix(inputs[2]);
    if (steps <= 0 || width <= 0) {
        return;
    }
    double *upstream = allocBytes((size_t)steps * sizeof(double));
    double *dz = allocBytes((size_t)steps * sizeof(double));
    if (upstream == nullptr || dz == nullptr) {
        freeAsync(upstream);
        freeAsync(dz);
        return;
    }
    forChunks(steps, [&](int begin, int n) {
        kernel_dot_columns<<<n, 256>>>(inputs[3].memory, pack(inputs + 6 + begin, n), upstream, begin);
    });
    kernel_attention_dz<<<1, 1>>>(inputs[4].memory, upstream, dz, steps);
    kernel_attention_recency<<<1, 1>>>(dz, inputs[2].memory, steps);
    forChunks(steps, [&](int begin, int n) {
        kernel_attention_apply<<<(width + 255) / 256, 256>>>(
            pack(inputs + 6 + begin, n),
            inputs[4].memory,
            dz,
            inputs[3].memory,
            inputs[0].memory,
            inputs[1].memory,
            pack(outputs + begin, n),
            width,
            begin
        );
    });
    freeAsync(upstream);
    freeAsync(dz);
    check("algebra_attention_backward");
}

extern "C" void algebra_concat(MEMORY *inputs, MEMORY *outputs) {
    int parts = (int)inputs[0].hostScalar;
    int steps = (int)inputs[1].hostScalar;
    for (int step = 0; step < steps; step += 1) {
        int offset = 0;
        for (int part = 0; part < parts; part += 1) {
            MEMORY &source = inputs[2 + step * parts + part];
            int length = source.rows * source.cols;
            if (length > 0) {
                cudaMemcpyAsync(
                    outputs[step].memory + offset,
                    source.memory,
                    (size_t)length * sizeof(double),
                    cudaMemcpyDeviceToDevice,
                    0
                );
            }
            offset += length;
        }
    }
    check("algebra_concat");
}

__global__ void kernel_split_copy(const double *offsets, const double *heights, PtrList sigmas, PtrList dest, int parts) {
    int source = blockIdx.y;
    int local = blockIdx.x;
    if (source >= parts || local >= sigmas.count) {
        return;
    }
    int offset = (int)offsets[source];
    int height = (int)heights[source];
    const double *sourceColumn = sigmas.ptr[local] + offset;
    double *destination = dest.ptr[source * sigmas.count + local];
    for (int index = threadIdx.x; index < height; index += blockDim.x) {
        destination[index] = sourceColumn[index];
    }
}

extern "C" void algebra_split(MEMORY *inputs, MEMORY *outputs) {
    int parts = (int)inputs[0].hostScalar;
    int steps = (int)inputs[1].hostScalar;
    if (parts <= 0 || steps <= 0) {
        return;
    }
    int chunk = kMaxList / parts;
    if (chunk < 1) {
        chunk = 1;
    }
    for (int begin = 0; begin < steps; begin += chunk) {
        int count = steps - begin;
        if (count > chunk) {
            count = chunk;
        }
        PtrList sigmas = pack(inputs + 4 + begin, count);
        PtrList dest{};
        dest.count = parts * count;
        if (dest.count > kMaxList) {
            dest.count = kMaxList;
        }
        for (int source = 0; source < parts; source += 1) {
            for (int local = 0; local < count; local += 1) {
                int slot = source * count + local;
                if (slot >= kMaxList) {
                    break;
                }
                MEMORY &piece = outputs[source * steps + begin + local];
                dest.ptr[slot] = piece.memory;
                dest.n[slot] = piece.rows * piece.cols;
            }
        }
        kernel_split_copy<<<dim3(count, parts), 64>>>(inputs[2].memory, inputs[3].memory, sigmas, dest, parts);
    }
    check("algebra_split");
}

extern "C" void algebra_one_hot_nll(MEMORY *inputs, MEMORY *outputs) {
    int length = inputs[1].rows * inputs[1].cols;
    if (length <= 0) {
        return;
    }
    kernel_nll<<<1, 256>>>(inputs[0].memory, inputs[1].memory, outputs[0].memory, length);
    check("algebra_one_hot_nll");
}

extern "C" void algebra_layernorm_forward(MEMORY *inputs, MEMORY *outputs) {
    double eps = inputs[2].hostScalar;
    int steps = (int)inputs[3].hostScalar;
    int width = inputs[0].rows;
    if (steps <= 0 || width <= 0) {
        return;
    }
    forChunks(steps, [&](int begin, int n) {
        kernel_ln_forward<<<n, 256>>>(
            inputs[0].memory,
            inputs[1].memory,
            eps,
            pack(inputs + 4 + begin, n),
            pack(outputs + begin, n),
            width
        );
    });
    check("algebra_layernorm_forward");
}

extern "C" void algebra_layernorm_backward(MEMORY *inputs, MEMORY *outputs) {
    double eps = inputs[3].hostScalar;
    int steps = (int)inputs[4].hostScalar;
    int width = inputs[0].rows;
    zeroMatrix(inputs[1]);
    zeroMatrix(inputs[2]);
    if (steps <= 0 || width <= 0) {
        return;
    }
    forChunks(steps, [&](int begin, int n) {
        double *partialGamma = allocBytes((size_t)n * width * sizeof(double));
        double *partialBeta = allocBytes((size_t)n * width * sizeof(double));
        if (partialGamma == nullptr || partialBeta == nullptr) {
            freeAsync(partialGamma);
            freeAsync(partialBeta);
            return;
        }
        PtrList tokens{};
        PtrList sigma{};
        PtrList dx = pack(outputs + begin, n);
        tokens.count = n;
        sigma.count = n;
        for (int index = 0; index < n; index += 1) {
            MEMORY &token = inputs[5 + 2 * (begin + index)];
            MEMORY &upstream = inputs[6 + 2 * (begin + index)];
            tokens.ptr[index] = token.memory;
            tokens.n[index] = token.rows * token.cols;
            sigma.ptr[index] = upstream.memory;
            sigma.n[index] = upstream.rows * upstream.cols;
        }
        kernel_ln_backward_chunk<<<n, 256>>>(inputs[0].memory, eps, tokens, sigma, dx, partialGamma, partialBeta, width);
        kernel_reduce_partial<<<(width + 255) / 256, 256>>>(inputs[1].memory, partialGamma, n, width);
        kernel_reduce_partial<<<(width + 255) / 256, 256>>>(inputs[2].memory, partialBeta, n, width);
        freeAsync(partialGamma);
        freeAsync(partialBeta);
    });
    check("algebra_layernorm_backward");
}

extern "C" void algebra_gelu_forward(MEMORY *inputs, MEMORY *outputs) {
    int steps = (int)inputs[0].hostScalar;
    forChunks(steps, [&](int begin, int n) {
        PtrList tokens = pack(inputs + 1 + begin, n);
        PtrList dest = pack(outputs + begin, n);
        if (n > 0) {
            kernel_gelu<<<dim3((maxCount(tokens) + 255) / 256, n), 256>>>(tokens, dest, 0);
        }
    });
    check("algebra_gelu_forward");
}

extern "C" void algebra_gelu_backward(MEMORY *inputs, MEMORY *outputs) {
    int steps = (int)inputs[0].hostScalar;
    forChunks(steps, [&](int begin, int n) {
        PtrList tokens{};
        PtrList sigma{};
        PtrList dest = pack(outputs + begin, n);
        tokens.count = n;
        sigma.count = n;
        int span = 1;
        for (int index = 0; index < n; index += 1) {
            MEMORY &token = inputs[1 + 2 * (begin + index)];
            MEMORY &upstream = inputs[2 + 2 * (begin + index)];
            tokens.ptr[index] = token.memory;
            tokens.n[index] = token.rows * token.cols;
            sigma.ptr[index] = upstream.memory;
            sigma.n[index] = upstream.rows * upstream.cols;
            if (tokens.n[index] > span) {
                span = tokens.n[index];
            }
        }
        if (n > 0) {
            kernel_gelu_backward<<<dim3((span + 255) / 256, n), 256>>>(tokens, sigma, dest);
        }
    });
    check("algebra_gelu_backward");
}

extern "C" void algebra_token_linear_forward(MEMORY *inputs, MEMORY *outputs) {
    int steps = (int)inputs[2].hostScalar;
    int width = inputs[0].rows;
    forChunks(steps, [&](int begin, int n) {
        kernel_affine_list<<<dim3((width + 255) / 256, n), 256>>>(
            inputs[0].memory,
            inputs[1].memory,
            pack(inputs + 3 + begin, n),
            pack(outputs + begin, n),
            width
        );
    });
    check("algebra_token_linear_forward");
}

extern "C" void algebra_token_linear_backward(MEMORY *inputs, MEMORY *outputs) {
    int steps = (int)inputs[3].hostScalar;
    int outRows = inputs[0].rows;
    int inCols = inputs[0].cols;
    zeroMatrix(inputs[1]);
    zeroMatrix(inputs[2]);
    forChunks(steps, [&](int begin, int n) {
        PtrList tokens{};
        PtrList sigma{};
        PtrList dx = pack(outputs + begin, n);
        tokens.count = n;
        sigma.count = n;
        for (int index = 0; index < n; index += 1) {
            MEMORY &token = inputs[4 + 2 * (begin + index)];
            MEMORY &upstream = inputs[5 + 2 * (begin + index)];
            tokens.ptr[index] = token.memory;
            tokens.n[index] = token.rows * token.cols;
            sigma.ptr[index] = upstream.memory;
            sigma.n[index] = upstream.rows * upstream.cols;
        }
        dim3 block(16, 16);
        kernel_outer_seq<<<dim3((inCols + 15) / 16, (outRows + 15) / 16), block>>>(inputs[1].memory, sigma, tokens, outRows, inCols);
        kernel_sum_rows_seq<<<(outRows + 255) / 256, 256>>>(inputs[2].memory, sigma, outRows);
        kernel_gemv_at_store<<<dim3((inCols + 255) / 256, n), 256>>>(inputs[0].memory, sigma, dx, outRows, inCols);
    });
    check("algebra_token_linear_backward");
}

extern "C" void algebra_residual_forward(MEMORY *inputs, MEMORY *outputs) {
    int steps = (int)inputs[0].hostScalar;
    forChunks(steps, [&](int begin, int n) {
        PtrList left = pack(inputs + 1 + begin, n);
        PtrList right = pack(inputs + 1 + steps + begin, n);
        PtrList dest = pack(outputs + begin, n);
        if (n > 0) {
            kernel_residual<<<dim3((maxCount(left) + 255) / 256, n), 256>>>(left, right, dest);
        }
    });
    check("algebra_residual_forward");
}

extern "C" void algebra_mha_forward(MEMORY *inputs, MEMORY *outputs) {
    int heads = (int)inputs[8].hostScalar;
    int steps = (int)inputs[9].hostScalar;
    if (steps <= 0 || heads <= 0) {
        return;
    }
    int width = inputs[10].rows;
    int headWidth = width / heads;
    if (headWidth <= 0) {
        return;
    }
    double scale = 1.0 / std::sqrt((double)headWidth);
    size_t vectorBytes = (size_t)steps * width * sizeof(double);
    double *Q = allocBytes(vectorBytes);
    double *K = allocBytes(vectorBytes);
    double *V = allocBytes(vectorBytes);
    double *context = allocBytes(vectorBytes);
    double *prob = allocBytes((size_t)heads * steps * steps * sizeof(double));
    if (Q == nullptr || K == nullptr || V == nullptr || context == nullptr || prob == nullptr) {
        freeAsync(Q);
        freeAsync(K);
        freeAsync(V);
        freeAsync(context);
        freeAsync(prob);
        return;
    }
    projectSequence(inputs[0].memory, inputs[1].memory, inputs + 10, Q, steps, width);
    projectSequence(inputs[2].memory, inputs[3].memory, inputs + 10, K, steps, width);
    projectSequence(inputs[4].memory, inputs[5].memory, inputs + 10, V, steps, width);
    kernel_mha_attend<<<dim3(steps, heads), 64>>>(Q, K, V, context, prob, steps, width, headWidth, scale);
    forChunks(steps, [&](int begin, int n) {
        kernel_affine_contig<<<dim3((width + 255) / 256, n), 256>>>(
            inputs[6].memory,
            inputs[7].memory,
            context + (size_t)begin * width,
            pack(outputs + begin, n),
            width,
            width,
            n
        );
    });
    freeAsync(Q);
    freeAsync(K);
    freeAsync(V);
    freeAsync(context);
    freeAsync(prob);
    check("algebra_mha_forward");
}

extern "C" void algebra_mha_backward(MEMORY *inputs, MEMORY *outputs) {
    int heads = (int)inputs[15].hostScalar;
    int steps = (int)inputs[16].hostScalar;
    zeroMatrix(inputs[7]);
    zeroMatrix(inputs[8]);
    zeroMatrix(inputs[9]);
    zeroMatrix(inputs[10]);
    zeroMatrix(inputs[11]);
    zeroMatrix(inputs[12]);
    zeroMatrix(inputs[13]);
    zeroMatrix(inputs[14]);
    if (steps <= 0 || heads <= 0) {
        return;
    }
    int width = inputs[0].rows;
    int headWidth = width / heads;
    if (headWidth <= 0) {
        return;
    }
    double scale = 1.0 / std::sqrt((double)headWidth);
    size_t vectorBytes = (size_t)steps * width * sizeof(double);
    size_t scoreBytes = (size_t)heads * steps * steps * sizeof(double);
    double *Q = allocBytes(vectorBytes);
    double *K = allocBytes(vectorBytes);
    double *V = allocBytes(vectorBytes);
    double *context = allocBytes(vectorBytes);
    double *prob = allocBytes(scoreBytes);
    double *dContext = allocBytes(vectorBytes);
    double *dLogit = allocBytes(scoreBytes);
    double *dQ = allocBytes(vectorBytes);
    double *dK = allocBytes(vectorBytes);
    double *dV = allocBytes(vectorBytes);
    if (Q == nullptr || K == nullptr || V == nullptr || context == nullptr || prob == nullptr || dContext == nullptr || dLogit == nullptr || dQ == nullptr || dK == nullptr || dV == nullptr) {
        freeAsync(Q); freeAsync(K); freeAsync(V); freeAsync(context); freeAsync(prob);
        freeAsync(dContext); freeAsync(dLogit); freeAsync(dQ); freeAsync(dK); freeAsync(dV);
        return;
    }
    MEMORY *pairs = inputs + 17;
    forChunks(steps, [&](int begin, int n) {
        PtrList tokens{};
        tokens.count = n;
        for (int index = 0; index < n; index += 1) {
            MEMORY &token = pairs[2 * (begin + index)];
            tokens.ptr[index] = token.memory;
            tokens.n[index] = token.rows * token.cols;
        }
        kernel_project_contig<<<dim3((width + 255) / 256, n), 256>>>(inputs[0].memory, inputs[1].memory, tokens, Q, width, begin);
        kernel_project_contig<<<dim3((width + 255) / 256, n), 256>>>(inputs[2].memory, inputs[3].memory, tokens, K, width, begin);
        kernel_project_contig<<<dim3((width + 255) / 256, n), 256>>>(inputs[4].memory, inputs[5].memory, tokens, V, width, begin);
    });
    kernel_mha_attend<<<dim3(steps, heads), 64>>>(Q, K, V, context, prob, steps, width, headWidth, scale);
    dim3 block(16, 16);
    forChunks(steps, [&](int begin, int n) {
        PtrList sigma{};
        sigma.count = n;
        for (int index = 0; index < n; index += 1) {
            MEMORY &upstream = pairs[1 + 2 * (begin + index)];
            sigma.ptr[index] = upstream.memory;
            sigma.n[index] = upstream.rows * upstream.cols;
        }
        kernel_outer_seq_contig<<<dim3((width + 15) / 16, (width + 15) / 16), block>>>(inputs[13].memory, sigma, context, width, width, begin);
        kernel_sum_rows_seq<<<(width + 255) / 256, 256>>>(inputs[14].memory, sigma, width);
        kernel_gemv_at_contig<<<dim3((width + 255) / 256, n), 256>>>(inputs[6].memory, sigma, dContext, width, width, begin);
    });
    kernel_mha_dlogit<<<dim3(steps, heads), 64, (size_t)steps * sizeof(double)>>>(V, prob, dContext, dLogit, steps, width, headWidth, scale);
    kernel_mha_accum<<<(width + 255) / 256, 256>>>(Q, K, prob, dLogit, dContext, dQ, dK, dV, steps, width, heads, headWidth);
    kernel_sum_contig<<<(width + 255) / 256, 256>>>(inputs[8].memory, dQ, steps, width);
    kernel_sum_contig<<<(width + 255) / 256, 256>>>(inputs[10].memory, dK, steps, width);
    kernel_sum_contig<<<(width + 255) / 256, 256>>>(inputs[12].memory, dV, steps, width);
    forChunks(steps, [&](int begin, int n) {
        PtrList tokens{};
        PtrList dx = pack(outputs + begin, n);
        tokens.count = n;
        for (int index = 0; index < n; index += 1) {
            MEMORY &token = pairs[2 * (begin + index)];
            tokens.ptr[index] = token.memory;
            tokens.n[index] = token.rows * token.cols;
        }
        kernel_outer_contig_list<<<dim3((width + 15) / 16, (width + 15) / 16), block>>>(inputs[7].memory, dQ, tokens, width, width, begin);
        kernel_outer_contig_list<<<dim3((width + 15) / 16, (width + 15) / 16), block>>>(inputs[9].memory, dK, tokens, width, width, begin);
        kernel_outer_contig_list<<<dim3((width + 15) / 16, (width + 15) / 16), block>>>(inputs[11].memory, dV, tokens, width, width, begin);
        kernel_dx_three<<<dim3((width + 255) / 256, n), 256>>>(inputs[0].memory, inputs[2].memory, inputs[4].memory, dQ, dK, dV, dx, width, begin);
    });
    freeAsync(Q); freeAsync(K); freeAsync(V); freeAsync(context); freeAsync(prob);
    freeAsync(dContext); freeAsync(dLogit); freeAsync(dQ); freeAsync(dK); freeAsync(dV);
    check("algebra_mha_backward");
}

extern "C" void algebra_lstm_forward(MEMORY *inputs, MEMORY *outputs) {
    int hidden = inputs[5].rows;
    int inputDim = inputs[0].rows;
    if (hidden <= 0) {
        return;
    }
    kernel_lstm_forward<<<(hidden + 255) / 256, 256>>>(
        inputs[0].memory, inputs[1].memory, inputs[2].memory,
        inputs[3].memory, inputs[4].memory, inputs[5].memory,
        inputs[6].memory, inputs[7].memory, inputs[8].memory,
        inputs[9].memory, inputs[10].memory, inputs[11].memory,
        inputs[12].memory, inputs[13].memory, inputs[14].memory,
        outputs[0].memory, outputs[1].memory, outputs[2].memory, outputs[3].memory,
        outputs[4].memory, outputs[5].memory, outputs[6].memory,
        hidden, inputDim
    );
    check("algebra_lstm_forward");
}

extern "C" void algebra_lstm_backward(MEMORY *inputs, MEMORY *outputs) {
    lstmBackwardBody(inputs, outputs, nullptr);
    check("algebra_lstm_backward");
}

extern "C" void algebra_lstm_backward_output(MEMORY *inputs, MEMORY *outputs) {
    int hidden = inputs[6].rows;
    int outRows = inputs[33].rows;
    if (hidden <= 0 || outRows <= 0) {
        return;
    }
    double *dy = allocBytes((size_t)outRows * sizeof(double));
    double *da = allocBytes((size_t)hidden * sizeof(double));
    if (dy == nullptr || da == nullptr) {
        freeAsync(dy);
        freeAsync(da);
        return;
    }
    kernel_sub<<<(outRows + 255) / 256, 256>>>(inputs[31].memory, inputs[0].memory, dy, outRows);
    dim3 block(16, 16);
    kernel_outer_add<<<dim3((hidden + 15) / 16, (outRows + 15) / 16), block>>>(inputs[34].memory, dy, inputs[32].memory, outRows, hidden);
    kernel_add_vec<<<(outRows + 255) / 256, 256>>>(inputs[35].memory, dy, outRows);
    zeroBuffer(da, hidden);
    kernel_gemv_at_add<<<(hidden + 255) / 256, 256>>>(da, inputs[33].memory, dy, outRows, hidden);
    kernel_add_vec<<<(hidden + 255) / 256, 256>>>(da, inputs[1].memory, hidden);
    lstmBackwardBody(inputs, outputs, da);
    freeAsync(dy);
    freeAsync(da);
    check("algebra_lstm_backward_output");
}
