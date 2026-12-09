#include "../memory_struct.h"
#include <cuda.h>
#include <cuda_runtime.h>
#include <cstdio>
#include <float.h>

#define TILE_SIZE 16

__global__ void kernel_set_scalar(double *ptr, double value) {
    if (ptr) {
        *ptr = value;
    }
}

__global__ void kernel_ce_finish(double *sum, double invCols) {
    if (sum) {
        *sum = -(*sum) * invCols;
    }
}

// Custom atomicAdd for double (required for sm_50 compatibility)
__device__ double atomicAddDouble(double* address, double val) {
    unsigned long long int* address_as_ull = (unsigned long long int*)address;
    unsigned long long int old = *address_as_ull, assumed;
    do {
        assumed = old;
        old = atomicCAS(address_as_ull, assumed,
            __double_as_longlong(val + __longlong_as_double(assumed)));
    } while (assumed != old);
    return __longlong_as_double(old);
}

// ========== SECTION 1: Element-wise kernels (Task 7) ==========

// --- algebra_pow ---
__global__ void kernel_pow(double *m, double exponent, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        m[idx] = pow(m[idx], exponent);
    }
}

extern "C" void algebra_pow(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    double exponent = inputs[1].hostScalar;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_pow<<<gridSize, blockSize>>>(inputs[0].memory, exponent, n);
}

// --- algebra_log ---
__global__ void kernel_log(double *src, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        dst[idx] = log(src[idx]);
    }
}

extern "C" void algebra_log(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_log<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_minus_one ---
__global__ void kernel_minus_one(double *src, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        dst[idx] = 1.0 - src[idx];
    }
}

extern "C" void algebra_minus_one(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_minus_one<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_multiply ---
__global__ void kernel_multiply(double *m1, double *m2, double *result, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = m1[idx] * m2[idx];
    }
}

extern "C" void algebra_multiply(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_multiply<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, inputs[2].memory, n);
}

// --- algebra_multiply_number ---
__global__ void kernel_multiply_number(double *m, double scalar, double *result, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = m[idx] * scalar;
    }
}

extern "C" void algebra_multiply_number(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    double scalar = inputs[1].hostScalar;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_multiply_number<<<gridSize, blockSize>>>(inputs[0].memory, scalar, inputs[2].memory, n);
}

// --- algebra_subtract ---
__global__ void kernel_subtract(double *m1, double *m2, double *result, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = m1[idx] - m2[idx];
    }
}

extern "C" void algebra_subtract(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_subtract<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, inputs[2].memory, n);
}

// --- algebra_divide_number ---
__global__ void kernel_divide_number(double *m, double divisor, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        m[idx] = m[idx] / divisor;
    }
}

extern "C" void algebra_divide_number(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    double divisor = inputs[1].hostScalar;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_divide_number<<<gridSize, blockSize>>>(inputs[0].memory, divisor, n);
}

// --- algebra_divide_matrix ---
__global__ void kernel_divide_matrix(double *m, double *divisor, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        m[idx] = m[idx] / divisor[idx];
    }
}

extern "C" void algebra_divide_matrix(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_divide_matrix<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_add_matrix ---
__global__ void kernel_add_matrix(double *m1, double *m2, double *result, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = m1[idx] + m2[idx];
    }
}

extern "C" void algebra_add_matrix(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_add_matrix<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, inputs[2].memory, n);
}

// --- algebra_add_number ---
__global__ void kernel_add_number(const double *m, double number, double *result, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = m[idx] + number;
    }
}

extern "C" void algebra_add_number(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    double number = inputs[1].hostScalar;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_add_number<<<gridSize, blockSize>>>(inputs[0].memory, number, inputs[2].memory, n);
}

// --- algebra_sqrt ---
__global__ void kernel_sqrt(double *src, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        dst[idx] = sqrt(src[idx] + 1e-8);
    }
}

extern "C" void algebra_sqrt(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_sqrt<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_logistic_forward_propagation ---
__global__ void kernel_logistic_forward(double *src, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        dst[idx] = 1.0 / (1.0 + exp(-src[idx]));
    }
}

extern "C" void algebra_logistic_forward_propagation(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_logistic_forward<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_logistic_backward_propagation ---
__global__ void kernel_logistic_backward(double *z, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        double a = 1.0 / (1.0 + exp(-z[idx]));
        dst[idx] = a * (1.0 - a);
    }
}

extern "C" void algebra_logistic_backward_propagation(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_logistic_backward<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_tanh ---
__global__ void kernel_tanh(double *src, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        dst[idx] = tanh(src[idx]);
    }
}

extern "C" void algebra_tanh(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_tanh<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_tanh_derivative ---
__global__ void kernel_tanh_derivative(double *z, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        double t = tanh(z[idx]);
        dst[idx] = 1.0 - t * t;
    }
}

extern "C" void algebra_tanh_derivative(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_tanh_derivative<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_reluBackpropagation ---
__global__ void kernel_relu_backprop(double *src, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        dst[idx] = (src[idx] > 0.0) ? 1.0 : 0.0;
    }
}

extern "C" void algebra_reluBackpropagation(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_relu_backprop<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_leaky_relu ---
__global__ void kernel_leaky_relu(double *m, double alpha, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        m[idx] = (m[idx] > 0.0) ? m[idx] : alpha * m[idx];
    }
}

extern "C" void algebra_leaky_relu(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    double alpha = inputs[1].hostScalar;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_leaky_relu<<<gridSize, blockSize>>>(inputs[0].memory, alpha, n);
}

// --- algebra_leaky_reluBackpropagation ---
__global__ void kernel_leaky_relu_backprop(double *m, double alpha, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        m[idx] = (m[idx] > 0.0) ? 1.0 : alpha;
    }
}

extern "C" void algebra_leaky_reluBackpropagation(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    double alpha = inputs[1].hostScalar;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_leaky_relu_backprop<<<gridSize, blockSize>>>(inputs[0].memory, alpha, n);
}

// --- algebra_conjugate ---
__global__ void kernel_conjugate(double *src, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        dst[idx] = src[idx];
    }
}

extern "C" void algebra_conjugate(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_conjugate<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_log_minus_one ---
__global__ void kernel_log_minus_one(double *src, double *dst, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        dst[idx] = log(1.0 - src[idx]);
    }
}

extern "C" void algebra_log_minus_one(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_log_minus_one<<<gridSize, blockSize>>>(inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_fraction ---
__global__ void kernel_fraction(double *m, double num, double *result, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = num / m[idx];
    }
}

extern "C" void algebra_fraction(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    double num = inputs[1].hostScalar;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_fraction<<<gridSize, blockSize>>>(inputs[0].memory, num, inputs[2].memory, n);
}

// ========== SECTION 2: Reduction kernels (Task 8) ==========

// --- Atomic helpers for double min/max ---
__device__ double atomicMinDouble(double *address, double val) {
    unsigned long long int *address_as_ull = (unsigned long long int *)address;
    unsigned long long int old = *address_as_ull, assumed;
    do {
        assumed = old;
        old = atomicCAS(address_as_ull, assumed,
            __double_as_longlong(fmin(val, __longlong_as_double(assumed))));
    } while (assumed != old);
    return __longlong_as_double(old);
}

__device__ double atomicMaxDouble(double *address, double val) {
    unsigned long long int *address_as_ull = (unsigned long long int *)address;
    unsigned long long int old = *address_as_ull, assumed;
    do {
        assumed = old;
        old = atomicCAS(address_as_ull, assumed,
            __double_as_longlong(fmax(val, __longlong_as_double(assumed))));
    } while (assumed != old);
    return __longlong_as_double(old);
}

// --- algebra_sum ---
__global__ void kernel_sum(double *data, double *result, int n) {
    extern __shared__ double sdata[];
    int tid = threadIdx.x;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;

    sdata[tid] = (idx < n) ? data[idx] : 0.0;
    __syncthreads();

    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) {
            sdata[tid] += sdata[tid + s];
        }
        __syncthreads();
    }

    if (tid == 0) {
        atomicAddDouble(result, sdata[0]);
    }
}

extern "C" void algebra_sum(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_set_scalar<<<1, 1>>>(inputs[1].memory, 0.0);
    kernel_sum<<<gridSize, blockSize, blockSize * sizeof(double)>>>(
        inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_rowwise_sum ---
__global__ void kernel_rowwise_sum(double *data, double *result, int rows, int cols) {
    extern __shared__ double sdata[];
    int row = blockIdx.x;
    int tid = threadIdx.x;

    double sum = 0.0;
    for (int col = tid; col < cols; col += blockDim.x) {
        sum += data[col * rows + row]; // column-major access
    }
    sdata[tid] = sum;
    __syncthreads();

    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) {
            sdata[tid] += sdata[tid + s];
        }
        __syncthreads();
    }

    if (tid == 0) {
        result[row] = sdata[0];
    }
}

extern "C" void algebra_rowwise_sum(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int blockSize = 256;
    // One block per row
    kernel_rowwise_sum<<<rows, blockSize, blockSize * sizeof(double)>>>(
        inputs[0].memory, inputs[1].memory, rows, cols);
}

// --- algebra_min ---
__global__ void kernel_min(double *data, double *result, int n) {
    extern __shared__ double sdata[];
    int tid = threadIdx.x;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;

    sdata[tid] = (idx < n) ? data[idx] : DBL_MAX;
    __syncthreads();

    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) {
            sdata[tid] = fmin(sdata[tid], sdata[tid + s]);
        }
        __syncthreads();
    }

    if (tid == 0) {
        atomicMinDouble(result, sdata[0]);
    }
}

extern "C" void algebra_min(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_set_scalar<<<1, 1>>>(inputs[1].memory, DBL_MAX);
    kernel_min<<<gridSize, blockSize, blockSize * sizeof(double)>>>(
        inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_max ---
__global__ void kernel_max(double *data, double *result, int n) {
    extern __shared__ double sdata[];
    int tid = threadIdx.x;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;

    sdata[tid] = (idx < n) ? data[idx] : -DBL_MAX;
    __syncthreads();

    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) {
            sdata[tid] = fmax(sdata[tid], sdata[tid + s]);
        }
        __syncthreads();
    }

    if (tid == 0) {
        atomicMaxDouble(result, sdata[0]);
    }
}

extern "C" void algebra_max(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_set_scalar<<<1, 1>>>(inputs[1].memory, -DBL_MAX);
    kernel_max<<<gridSize, blockSize, blockSize * sizeof(double)>>>(
        inputs[0].memory, inputs[1].memory, n);
}

// --- algebra_max_coeff ---
__global__ void kernel_max_coeff(double *data, double *max_val, double *max_idx, int n) {
    extern __shared__ double sdata[];
    double *smax = sdata;
    double *sidx = sdata + blockDim.x;

    int tid = threadIdx.x;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;

    if (idx < n) {
        smax[tid] = data[idx];
        sidx[tid] = (double)idx;
    } else {
        smax[tid] = -DBL_MAX;
        sidx[tid] = -1.0;
    }
    __syncthreads();

    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) {
            if (smax[tid + s] > smax[tid]) {
                smax[tid] = smax[tid + s];
                sidx[tid] = sidx[tid + s];
            }
        }
        __syncthreads();
    }

    if (tid == 0) {
        // Use atomicMax pattern for the global max
        unsigned long long int *addr = (unsigned long long int *)max_val;
        unsigned long long int old_val = *addr, assumed;
        do {
            assumed = old_val;
            double current_max = __longlong_as_double(assumed);
            if (smax[0] > current_max) {
                old_val = atomicCAS(addr, assumed, __double_as_longlong(smax[0]));
                if (old_val == assumed) {
                    *max_idx = sidx[0];
                }
            } else {
                break;
            }
        } while (assumed != old_val);
    }
}

extern "C" void algebra_max_coeff(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;

    // Allocate temp device memory for intermediate max value
    double *d_max_val;
    cudaMalloc(&d_max_val, sizeof(double));
    kernel_set_scalar<<<1, 1>>>(d_max_val, -DBL_MAX);
    kernel_set_scalar<<<1, 1>>>(inputs[1].memory, 0.0);

    kernel_max_coeff<<<gridSize, blockSize, 2 * blockSize * sizeof(double)>>>(
        inputs[0].memory, d_max_val, inputs[1].memory, n);
    cudaFree(d_max_val);
}

// ========== SECTION 3: Dot product and propagation (Task 9) ==========

// --- algebra_dot (shared memory tiled matrix multiply) ---
__global__ void kernel_dot(double *A, double *B, double *C,
                           int M, int K, int N) {
    __shared__ double tileA[TILE_SIZE][TILE_SIZE];
    __shared__ double tileB[TILE_SIZE][TILE_SIZE];

    int row = blockIdx.y * TILE_SIZE + threadIdx.y;
    int col = blockIdx.x * TILE_SIZE + threadIdx.x;

    double sum = 0.0;

    for (int t = 0; t < (K + TILE_SIZE - 1) / TILE_SIZE; t++) {
        int tileCol = t * TILE_SIZE + threadIdx.x;
        int tileRow = t * TILE_SIZE + threadIdx.y;

        // Load tile from A (column-major: A[row, tileCol] = A[tileCol * M + row])
        if (row < M && tileCol < K)
            tileA[threadIdx.y][threadIdx.x] = A[tileCol * M + row];
        else
            tileA[threadIdx.y][threadIdx.x] = 0.0;

        // Load tile from B (column-major: B[tileRow, col] = B[col * K + tileRow])
        if (tileRow < K && col < N)
            tileB[threadIdx.y][threadIdx.x] = B[col * K + tileRow];
        else
            tileB[threadIdx.y][threadIdx.x] = 0.0;

        __syncthreads();

        for (int i = 0; i < TILE_SIZE; i++) {
            sum += tileA[threadIdx.y][i] * tileB[i][threadIdx.x];
        }
        __syncthreads();
    }

    // Store result (column-major: C[row, col] = C[col * M + row])
    if (row < M && col < N) {
        C[col * M + row] = sum;
    }
}

extern "C" void algebra_dot(MEMORY *inputs, MEMORY *outputs) {
    int M = inputs[0].rows;
    int K = inputs[0].cols;
    int N = inputs[1].cols;

    dim3 blockDim(TILE_SIZE, TILE_SIZE);
    dim3 gridDim((N + TILE_SIZE - 1) / TILE_SIZE, (M + TILE_SIZE - 1) / TILE_SIZE);

    kernel_dot<<<gridDim, blockDim>>>(inputs[0].memory, inputs[1].memory,
                                       inputs[2].memory, M, K, N);
}

// --- algebra_forward_propagation ---
__global__ void kernel_forward_propagation(double *W, double *X, double *b, double *result,
                                            int M, int K, int N) {
    __shared__ double tileW[TILE_SIZE][TILE_SIZE];
    __shared__ double tileX[TILE_SIZE][TILE_SIZE];

    int row = blockIdx.y * TILE_SIZE + threadIdx.y;
    int col = blockIdx.x * TILE_SIZE + threadIdx.x;

    double sum = 0.0;

    for (int t = 0; t < (K + TILE_SIZE - 1) / TILE_SIZE; t++) {
        int tileCol = t * TILE_SIZE + threadIdx.x;
        int tileRow = t * TILE_SIZE + threadIdx.y;

        if (row < M && tileCol < K)
            tileW[threadIdx.y][threadIdx.x] = W[tileCol * M + row];
        else
            tileW[threadIdx.y][threadIdx.x] = 0.0;

        if (tileRow < K && col < N)
            tileX[threadIdx.y][threadIdx.x] = X[col * K + tileRow];
        else
            tileX[threadIdx.y][threadIdx.x] = 0.0;

        __syncthreads();

        for (int i = 0; i < TILE_SIZE; i++) {
            sum += tileW[threadIdx.y][i] * tileX[i][threadIdx.x];
        }
        __syncthreads();
    }

    // result = W*X + b (bias added column-wise, column-major)
    if (row < M && col < N) {
        result[col * M + row] = sum + b[row];
    }
}

extern "C" void algebra_forward_propagation(MEMORY *inputs, MEMORY *outputs) {
    int M = inputs[0].rows;  // W rows
    int K = inputs[0].cols;  // W cols = X rows
    int N = inputs[1].cols;  // X cols

    dim3 blockDim(TILE_SIZE, TILE_SIZE);
    dim3 gridDim((N + TILE_SIZE - 1) / TILE_SIZE, (M + TILE_SIZE - 1) / TILE_SIZE);

    kernel_forward_propagation<<<gridDim, blockDim>>>(
        inputs[0].memory, inputs[1].memory, inputs[2].memory,
        inputs[3].memory, M, K, N);
}

// --- algebra_backward_propagation ---
// Helper kernel: matrix multiply C = alpha * A * B^T + beta * C
// A is (M x K), B is (N x K) => B^T is (K x N), result C is (M x N)
__global__ void kernel_dot_ABt(double *A, double *B, double *C,
                                int M, int K, int N, double alpha, double beta) {
    __shared__ double tileA[TILE_SIZE][TILE_SIZE];
    __shared__ double tileB[TILE_SIZE][TILE_SIZE];

    int row = blockIdx.y * TILE_SIZE + threadIdx.y;
    int col = blockIdx.x * TILE_SIZE + threadIdx.x;

    double sum = 0.0;

    for (int t = 0; t < (K + TILE_SIZE - 1) / TILE_SIZE; t++) {
        int tileCol = t * TILE_SIZE + threadIdx.x;
        int tileRow = t * TILE_SIZE + threadIdx.y;

        // A column-major: A[row, tileCol] = A[tileCol * M + row]
        if (row < M && tileCol < K)
            tileA[threadIdx.y][threadIdx.x] = A[tileCol * M + row];
        else
            tileA[threadIdx.y][threadIdx.x] = 0.0;

        // B^T column-major: B^T[tileRow, col] = B[tileRow * N + col]
        // B is (N x K) column-major: B[col, tileRow] = B[tileRow * N + col]
        if (tileRow < K && col < N)
            tileB[threadIdx.y][threadIdx.x] = B[tileRow * N + col];
        else
            tileB[threadIdx.y][threadIdx.x] = 0.0;

        __syncthreads();

        for (int i = 0; i < TILE_SIZE; i++) {
            sum += tileA[threadIdx.y][i] * tileB[i][threadIdx.x];
        }
        __syncthreads();
    }

    if (row < M && col < N) {
        C[col * M + row] = alpha * sum + beta * C[col * M + row];
    }
}

// Helper kernel: C = A^T * B
// A is (K x M) => A^T is (M x K), B is (K x N), result C is (M x N)
__global__ void kernel_dot_AtB(double *A, double *B, double *C,
                                int K, int M, int N) {
    __shared__ double tileA[TILE_SIZE][TILE_SIZE];
    __shared__ double tileB[TILE_SIZE][TILE_SIZE];

    int row = blockIdx.y * TILE_SIZE + threadIdx.y;  // row in result (0..M-1)
    int col = blockIdx.x * TILE_SIZE + threadIdx.x;  // col in result (0..N-1)

    double sum = 0.0;

    for (int t = 0; t < (K + TILE_SIZE - 1) / TILE_SIZE; t++) {
        int tileCol = t * TILE_SIZE + threadIdx.x;
        int tileRow = t * TILE_SIZE + threadIdx.y;

        // A^T[row, tileRow] = A[tileRow, row] = A[row * K + tileRow] (A is K x M col-major => A[tileRow * M + row]... wait)
        // A is (K x M) column-major: element A[k, m] = A.memory[m * K + k]
        // A^T is (M x K): A^T[m, k] = A[k, m] = A.memory[m * K + k]
        // Loading A^T tile: A^T[row, tileIdx] where tileIdx = t*TILE_SIZE + threadIdx.x
        // = A[tileIdx, row] = A.memory[row * K + tileIdx]
        if (row < M && tileCol < K)
            tileA[threadIdx.y][threadIdx.x] = A[row * K + tileCol];
        else
            tileA[threadIdx.y][threadIdx.x] = 0.0;

        // B column-major (K x N): B[tileRow, col] = B[col * K + tileRow]
        if (tileRow < K && col < N)
            tileB[threadIdx.y][threadIdx.x] = B[col * K + tileRow];
        else
            tileB[threadIdx.y][threadIdx.x] = 0.0;

        __syncthreads();

        for (int i = 0; i < TILE_SIZE; i++) {
            sum += tileA[threadIdx.y][i] * tileB[i][threadIdx.x];
        }
        __syncthreads();
    }

    if (row < M && col < N) {
        C[col * M + row] = sum;
    }
}

// Helper kernel: add scaled matrix C = C + alpha * W
__global__ void kernel_add_scaled(double *C, double *W, double alpha, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        C[idx] = C[idx] + alpha * W[idx];
    }
}

// Helper kernel: scale a matrix in-place
__global__ void kernel_scale(double *data, double alpha, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        data[idx] = data[idx] * alpha;
    }
}

extern "C" void algebra_backward_propagation(MEMORY *inputs, MEMORY *outputs) {
    // inputs[0]: dZ (dZ_rows x dZ_cols)
    // inputs[1]: W (W_rows x W_cols)
    // inputs[2]: A_prev (A_rows x A_cols)
    // inputs[3].memory[0]: regularization
    // inputs[4].memory[0]: num_examples
    // inputs[5]: gW output (W_rows x W_cols)
    // inputs[6]: gb output (W_rows x 1)
    // inputs[7]: dA_prev output (A_rows x A_cols)

    int dZ_rows = inputs[0].rows;
    int dZ_cols = inputs[0].cols;
    int W_rows = inputs[1].rows;
    int W_cols = inputs[1].cols;
    int A_rows = inputs[2].rows;
    int A_cols = inputs[2].cols;

    double regularization = inputs[3].hostScalar;
    double num_examples = inputs[4].hostScalar;
    double inv_m = 1.0 / num_examples;

    // Step 1: gW = (1/m) * dZ * A_prev^T + (reg/m) * W
    // dZ is (dZ_rows x dZ_cols), A_prev is (A_rows x A_cols)
    // A_prev^T is (A_cols x A_rows)
    // gW = dZ * A_prev^T => (dZ_rows x A_rows) but actually (dZ_rows x dZ_cols) * (dZ_cols x W_cols)
    // From CPU: gW = inv_m * (dZ * A_prev.transpose()) => dZ(dZ_rows x dZ_cols) * A_prev^T(A_cols x A_rows)
    // A_prev has A_rows rows and A_cols cols. A_prev^T has A_cols rows and A_rows cols.
    // Actually dZ_cols == A_cols (both are num_examples), so result is dZ_rows x A_rows = W_rows x W_cols
    {
        dim3 blockDim2(TILE_SIZE, TILE_SIZE);
        dim3 gridDim2((W_cols + TILE_SIZE - 1) / TILE_SIZE,
                      (W_rows + TILE_SIZE - 1) / TILE_SIZE);

        // gW = dZ * A_prev^T: dZ is (dZ_rows x dZ_cols), A_prev is (A_rows x A_cols)
        // We need dZ * A_prev^T where A_prev^T is (A_cols x A_rows)
        // Result: (dZ_rows x A_rows) which should equal (W_rows x W_cols)
        kernel_dot_ABt<<<gridDim2, blockDim2>>>(
            inputs[0].memory, inputs[2].memory, inputs[5].memory,
            dZ_rows, dZ_cols, A_rows, inv_m, 0.0);

        // Add regularization: gW += (reg/m) * W
        int gW_n = W_rows * W_cols;
        int bs = 256;
        int gs = (gW_n + bs - 1) / bs;
        double reg_scale = regularization * inv_m;
        kernel_add_scaled<<<gs, bs>>>(inputs[5].memory, inputs[1].memory, reg_scale, gW_n);
    }

    // Step 2: gb = (1/m) * rowwise_sum(dZ)
    // gb is (dZ_rows x 1)
    {
        int gb_rows = dZ_rows;
        int blockSize = 256;
        kernel_rowwise_sum<<<gb_rows, blockSize, blockSize * sizeof(double)>>>(
            inputs[0].memory, inputs[6].memory, dZ_rows, dZ_cols);

        // Scale gb by inv_m
        int gb_n = gb_rows;
        int bs = 256;
        int gs = (gb_n + bs - 1) / bs;
        kernel_scale<<<gs, bs>>>(inputs[6].memory, inv_m, gb_n);
    }

    // Step 3: dA_prev = W^T * dZ
    // W is (W_rows x W_cols), W^T is (W_cols x W_rows)
    // dZ is (dZ_rows x dZ_cols)
    // W^T * dZ => (W_cols x W_rows) * (dZ_rows x dZ_cols) = (W_cols x dZ_cols) = (A_rows x A_cols)
    {
        dim3 blockDim2(TILE_SIZE, TILE_SIZE);
        dim3 gridDim2((A_cols + TILE_SIZE - 1) / TILE_SIZE,
                      (A_rows + TILE_SIZE - 1) / TILE_SIZE);

        // kernel_dot_AtB: A^T * B where A is (K x M), B is (K x N), result is (M x N)
        // Here: W^T * dZ: W is (W_rows x W_cols), need W^T which is (W_cols x W_rows)
        // So K=W_rows, M=W_cols, N=dZ_cols
        kernel_dot_AtB<<<gridDim2, blockDim2>>>(
            inputs[1].memory, inputs[0].memory, inputs[7].memory,
            W_rows, W_cols, dZ_cols);
    }
}

// --- algebra_replicate_matrix ---
__global__ void kernel_replicate_matrix(double *src, double *dst,
                                         int src_rows, int src_cols,
                                         int dst_rows, int dst_cols) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    int total = dst_rows * dst_cols;
    if (idx < total) {
        // Column-major: convert linear index to (row, col) in dst
        int col = idx / dst_rows;
        int row = idx % dst_rows;
        // Map to source coordinates
        int src_row = row % src_rows;
        int src_col = col % src_cols;
        dst[col * dst_rows + row] = src[src_col * src_rows + src_row];
    }
}

extern "C" void algebra_replicate_matrix(MEMORY *inputs, MEMORY *outputs) {
    int src_rows = inputs[0].rows;
    int src_cols = inputs[0].cols;
    int num_rows_reps = (int)inputs[1].hostScalar;
    int num_cols_reps = (int)inputs[2].hostScalar;
    int dst_rows = src_rows * num_rows_reps;
    int dst_cols = src_cols * num_cols_reps;
    int total = dst_rows * dst_cols;
    int blockSize = 256;
    int gridSize = (total + blockSize - 1) / blockSize;
    kernel_replicate_matrix<<<gridSize, blockSize>>>(
        inputs[0].memory, inputs[3].memory,
        src_rows, src_cols, dst_rows, dst_cols);
}

// ========== SECTION 4: Softmax, cross-entropy, optimizers (Task 10) ==========

// --- algebra_softmax (column-wise, in-place) ---
// Pass 1: find max per column
__global__ void kernel_softmax_find_max(double *data, double *col_max, int rows, int cols) {
    int col = blockIdx.x;
    if (col >= cols) return;

    extern __shared__ double sdata[];
    int tid = threadIdx.x;

    double local_max = -DBL_MAX;
    for (int row = tid; row < rows; row += blockDim.x) {
        double val = data[col * rows + row];
        if (val > local_max) local_max = val;
    }
    sdata[tid] = local_max;
    __syncthreads();

    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) {
            sdata[tid] = fmax(sdata[tid], sdata[tid + s]);
        }
        __syncthreads();
    }

    if (tid == 0) {
        col_max[col] = sdata[0];
    }
}

// Pass 2: subtract max and exp
__global__ void kernel_softmax_exp(double *data, double *col_max, int rows, int cols) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    int total = rows * cols;
    if (idx < total) {
        int col = idx / rows;
        data[idx] = exp(data[idx] - col_max[col]);
    }
}

// Pass 3: compute column sums
__global__ void kernel_softmax_sum(double *data, double *col_sum, int rows, int cols) {
    int col = blockIdx.x;
    if (col >= cols) return;

    extern __shared__ double sdata[];
    int tid = threadIdx.x;

    double local_sum = 0.0;
    for (int row = tid; row < rows; row += blockDim.x) {
        local_sum += data[col * rows + row];
    }
    sdata[tid] = local_sum;
    __syncthreads();

    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) {
            sdata[tid] += sdata[tid + s];
        }
        __syncthreads();
    }

    if (tid == 0) {
        col_sum[col] = sdata[0];
    }
}

// Pass 4: divide by column sum
__global__ void kernel_softmax_divide(double *data, double *col_sum, int rows, int cols) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    int total = rows * cols;
    if (idx < total) {
        int col = idx / rows;
        data[idx] = data[idx] / col_sum[col];
    }
}

static double *softmaxScratch = nullptr;
static size_t softmaxScratchCols = 0;

extern "C" void algebra_softmax(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int total = rows * cols;
    if (cols <= 0 || total <= 0) {
        return;
    }
    int blockSize = 256;
    if ((size_t)cols > softmaxScratchCols) {
        if (softmaxScratch != nullptr) {
            cudaFree(softmaxScratch);
        }
        cudaMalloc(&softmaxScratch, (size_t)cols * 2 * sizeof(double));
        softmaxScratchCols = (size_t)cols;
    }
    double *col_max = softmaxScratch;
    double *col_sum = softmaxScratch + cols;

    kernel_softmax_find_max<<<cols, blockSize, blockSize * sizeof(double)>>>(
        inputs[0].memory, col_max, rows, cols);
    int gridSize = (total + blockSize - 1) / blockSize;
    kernel_softmax_exp<<<gridSize, blockSize>>>(inputs[0].memory, col_max, rows, cols);
    kernel_softmax_sum<<<cols, blockSize, blockSize * sizeof(double)>>>(
        inputs[0].memory, col_sum, rows, cols);
    kernel_softmax_divide<<<gridSize, blockSize>>>(inputs[0].memory, col_sum, rows, cols);
}

// --- algebra_cross_entropy_loss ---
__global__ void kernel_cross_entropy_loss(double *Y, double *A, double epsilon,
                                           double *partial_sum, int n) {
    extern __shared__ double sdata[];
    int tid = threadIdx.x;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;

    double val = 0.0;
    if (idx < n) {
        double a_clamped = fmax(A[idx], epsilon);
        val = Y[idx] * (log(a_clamped) + 1e-8);
    }
    sdata[tid] = val;
    __syncthreads();

    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) {
            sdata[tid] += sdata[tid + s];
        }
        __syncthreads();
    }

    if (tid == 0) {
        atomicAddDouble(partial_sum, sdata[0]);
    }
}

extern "C" void algebra_cross_entropy_loss(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    int cols = inputs[0].cols;
    double epsilon = inputs[2].hostScalar;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;

    kernel_set_scalar<<<1, 1>>>(outputs[0].memory, 0.0);
    kernel_cross_entropy_loss<<<gridSize, blockSize, blockSize * sizeof(double)>>>(
        inputs[0].memory, inputs[1].memory, epsilon, outputs[0].memory, n);
    kernel_ce_finish<<<1, 1>>>(outputs[0].memory, 1.0 / (double)cols);
}

// --- algebra_cross_entropy_derivative ---
__global__ void kernel_cross_entropy_derivative(double *Y, double *A, double epsilon,
                                                 double *result, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        double term1 = Y[idx] / (A[idx] + epsilon);
        double oneMinusY = 1.0 - Y[idx];
        double oneMinusA = 1.0 - A[idx];
        double term2 = oneMinusY / (oneMinusA + epsilon);
        result[idx] = term2 - term1;
    }
}

extern "C" void algebra_cross_entropy_derivative(MEMORY *inputs, MEMORY *outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    double epsilon = inputs[2].hostScalar;
    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;
    kernel_cross_entropy_derivative<<<gridSize, blockSize>>>(
        inputs[0].memory, inputs[1].memory, epsilon, outputs[0].memory, n);
}

// --- algebra_adam_optimize ---
__global__ void kernel_adam_update_v(double *v, double *g, double *v_out,
                                     double beta1, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        v_out[idx] = v[idx] * beta1 + g[idx] * (1.0 - beta1);
    }
}

__global__ void kernel_adam_update_s(double *s, double *g, double *s_out,
                                     double beta2, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        s_out[idx] = s[idx] * beta2 + g[idx] * g[idx] * (1.0 - beta2);
    }
}

__global__ void kernel_adam_update_params(double *W, double *v, double *s,
                                          double *W_out,
                                          double lr, double inv_beta1_corr,
                                          double inv_beta2_corr, double epsilon, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        double v_corrected = v[idx] * inv_beta1_corr;
        double s_corrected = s[idx] * inv_beta2_corr;
        W_out[idx] = W[idx] - lr * v_corrected / (sqrt(s_corrected) + epsilon);
    }
}

extern "C" void algebra_adam_optimize(MEMORY *inputs, MEMORY *outputs) {
    // Inputs: W[0], b[1], gW[2], gb[3], vW[4], vb[5], sW[6], sb[7],
    //         lr[8], beta1[9], beta2[10], epsilon[11], t[12]
    // Outputs: W_out[0], b_out[1], vW_out[2], vb_out[3], sW_out[4], sb_out[5]

    int W_n = inputs[0].rows * inputs[0].cols;
    int b_n = inputs[1].rows * inputs[1].cols;

    double learningRate = inputs[8].hostScalar;
    double beta1 = inputs[9].hostScalar;
    double beta2 = inputs[10].hostScalar;
    double epsilon = inputs[11].hostScalar;
    double t = inputs[12].hostScalar;

    double beta1_pow_t = pow(beta1, t);
    double beta2_pow_t = pow(beta2, t);
    double inv_beta1_corr = 1.0 / (1.0 - beta1_pow_t);
    double inv_beta2_corr = 1.0 / (1.0 - beta2_pow_t);

    int blockSize = 256;
    int gridW = (W_n + blockSize - 1) / blockSize;
    int gridb = (b_n + blockSize - 1) / blockSize;

    // Update vW, vb (momentum)
    kernel_adam_update_v<<<gridW, blockSize>>>(
        inputs[4].memory, inputs[2].memory, outputs[2].memory, beta1, W_n);
    kernel_adam_update_v<<<gridb, blockSize>>>(
        inputs[5].memory, inputs[3].memory, outputs[3].memory, beta1, b_n);

    // Update sW, sb (RMSprop)
    kernel_adam_update_s<<<gridW, blockSize>>>(
        inputs[6].memory, inputs[2].memory, outputs[4].memory, beta2, W_n);
    kernel_adam_update_s<<<gridb, blockSize>>>(
        inputs[7].memory, inputs[3].memory, outputs[5].memory, beta2, b_n);


    // Update W, b using corrected v and s
    kernel_adam_update_params<<<gridW, blockSize>>>(
        inputs[0].memory, outputs[2].memory, outputs[4].memory, outputs[0].memory,
        learningRate, inv_beta1_corr, inv_beta2_corr, epsilon, W_n);
    kernel_adam_update_params<<<gridb, blockSize>>>(
        inputs[1].memory, outputs[3].memory, outputs[5].memory, outputs[1].memory,
        learningRate, inv_beta1_corr, inv_beta2_corr, epsilon, b_n);

}

// --- algebra_adagrad_optimize ---
__global__ void kernel_adagrad_update_accum(double *d, double *g, double *d_out, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        d_out[idx] = d[idx] + g[idx] * g[idx];
    }
}

__global__ void kernel_adagrad_update_params(double *W, double *g, double *d_out,
                                              double *W_out, double lr, double epsilon, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        W_out[idx] = W[idx] - (g[idx] * lr) / (sqrt(d_out[idx]) + epsilon);
    }
}

extern "C" void algebra_adagrad_optimize(MEMORY *inputs, MEMORY *outputs) {
    // Inputs: W[0], b[1], gW[2], gb[3], dW[4], db[5], lr[6], epsilon[7]
    // Outputs: W_out[0], b_out[1], dW_out[2], db_out[3]

    int W_n = inputs[0].rows * inputs[0].cols;
    int b_n = inputs[1].rows * inputs[1].cols;

    double learningRate = inputs[6].hostScalar;
    double epsilon = inputs[7].hostScalar;

    int blockSize = 256;
    int gridW = (W_n + blockSize - 1) / blockSize;
    int gridb = (b_n + blockSize - 1) / blockSize;

    // Update accumulated squared gradients
    kernel_adagrad_update_accum<<<gridW, blockSize>>>(
        inputs[4].memory, inputs[2].memory, outputs[2].memory, W_n);
    kernel_adagrad_update_accum<<<gridb, blockSize>>>(
        inputs[5].memory, inputs[3].memory, outputs[3].memory, b_n);


    // Update weights and biases
    kernel_adagrad_update_params<<<gridW, blockSize>>>(
        inputs[0].memory, inputs[2].memory, outputs[2].memory,
        outputs[0].memory, learningRate, epsilon, W_n);
    kernel_adagrad_update_params<<<gridb, blockSize>>>(
        inputs[1].memory, inputs[3].memory, outputs[3].memory,
        outputs[1].memory, learningRate, epsilon, b_n);

}

// --- algebra_min_max (column-wise min-max normalization) ---
// Pass 1: find min and max per column
__global__ void kernel_minmax_find_minmax(double *data, double *col_min, double *col_max,
                                           int rows, int cols) {
    int col = blockIdx.x;
    if (col >= cols) return;

    extern __shared__ double sdata[];
    double *smin = sdata;
    double *smax = sdata + blockDim.x;
    int tid = threadIdx.x;

    double local_min = DBL_MAX;
    double local_max = -DBL_MAX;
    for (int row = tid; row < rows; row += blockDim.x) {
        double val = data[col * rows + row];
        if (val < local_min) local_min = val;
        if (val > local_max) local_max = val;
    }
    smin[tid] = local_min;
    smax[tid] = local_max;
    __syncthreads();

    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) {
            smin[tid] = fmin(smin[tid], smin[tid + s]);
            smax[tid] = fmax(smax[tid], smax[tid + s]);
        }
        __syncthreads();
    }

    if (tid == 0) {
        col_min[col] = smin[0];
        col_max[col] = smax[0];
    }
}

// Pass 2: normalize each element
__global__ void kernel_minmax_normalize(double *data, double *result,
                                         double *col_min, double *col_max,
                                         int rows, int cols) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    int total = rows * cols;
    if (idx < total) {
        int col = idx / rows;
        double min_val = col_min[col];
        double max_val = col_max[col];
        double range = max_val - min_val;
        if (range > 1e-9) {
            result[idx] = (data[idx] - min_val) / range;
        } else {
            result[idx] = 0.0;
        }
    }
}

extern "C" void algebra_min_max(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int total = rows * cols;
    int blockSize = 256;

    double *col_min, *col_max;
    cudaMalloc(&col_min, cols * sizeof(double));
    cudaMalloc(&col_max, cols * sizeof(double));

    // Pass 1: find min/max per column
    kernel_minmax_find_minmax<<<cols, blockSize, 2 * blockSize * sizeof(double)>>>(
        inputs[0].memory, col_min, col_max, rows, cols);

    // Pass 2: normalize
    int gridSize = (total + blockSize - 1) / blockSize;
    kernel_minmax_normalize<<<gridSize, blockSize>>>(
        inputs[0].memory, inputs[1].memory, col_min, col_max, rows, cols);

    cudaFree(col_min);
    cudaFree(col_max);
}

static int convSpatial(int length, int kernel, int stride, int pad) {
    if (stride < 1) {
        return 0;
    }
    return (length + 2 * pad - kernel) / stride + 1;
}

static bool convArgs(int height, int width, int channels, int kernel, int stride, int outH, int outW) {
    return height > 0 && width > 0 && channels > 0 && kernel > 0 && stride > 0 && outH > 0 && outW > 0;
}

static void convCheck(const char * name) {
    cudaError_t err = cudaGetLastError();
    if (err != cudaSuccess) {
        printf("%s: %s\n", name, cudaGetErrorString(err));
    }
}

__global__ void kernel_im2col(
    const double * image,
    double * columns,
    int height,
    int width,
    int channels,
    int kernel,
    int stride,
    int pad,
    int outH,
    int outW,
    int batch
) {
    int spatial = outH * outW;
    int patch = kernel * kernel * channels;
    int imageSize = channels * height * width;
    int total = batch * spatial * patch;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx >= total) {
        return;
    }

    int row = idx % patch;
    int colIndex = idx / patch;
    int n = colIndex / spatial;
    int s = colIndex % spatial;
    int oh = s / outW;
    int ow = s % outW;
    int kw = row % kernel;
    int tmp = row / kernel;
    int kh = tmp % kernel;
    int c = tmp / kernel;
    int ih = oh * stride + kh - pad;
    int iw = ow * stride + kw - pad;
    double value = 0.0;
    if (ih >= 0 && ih < height && iw >= 0 && iw < width) {
        value = image[n * imageSize + (c * height + ih) * width + iw];
    }
    columns[idx] = value;
}

__global__ void kernel_col2im(
    const double * columns,
    double * image,
    int height,
    int width,
    int channels,
    int kernel,
    int stride,
    int pad,
    int outH,
    int outW,
    int batch
) {
    int spatial = outH * outW;
    int patch = kernel * kernel * channels;
    int imageSize = channels * height * width;
    int total = batch * spatial * patch;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx >= total) {
        return;
    }

    int row = idx % patch;
    int colIndex = idx / patch;
    int n = colIndex / spatial;
    int s = colIndex % spatial;
    int oh = s / outW;
    int ow = s % outW;
    int kw = row % kernel;
    int tmp = row / kernel;
    int kh = tmp % kernel;
    int c = tmp / kernel;
    int ih = oh * stride + kh - pad;
    int iw = ow * stride + kw - pad;
    if (ih < 0 || ih >= height || iw < 0 || iw >= width) {
        return;
    }
    int dest = n * imageSize + (c * height + ih) * width + iw;
    atomicAddDouble(image + dest, columns[idx]);
}

__global__ void kernel_conv_pack(const double * patches, double * packed, int filters, int spatial, int batch) {
    int span = filters * spatial;
    int total = batch * span;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx >= total) {
        return;
    }
    int n = idx / span;
    int local = idx % span;
    int s = local % spatial;
    int f = local / spatial;
    packed[idx] = patches[(n * spatial + s) * filters + f];
}

__global__ void kernel_conv_unpack(const double * packed, double * patches, int filters, int spatial, int batch) {
    int span = filters * spatial;
    int total = batch * span;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx >= total) {
        return;
    }
    int n = idx / span;
    int local = idx % span;
    int s = local % spatial;
    int f = local / spatial;
    patches[(n * spatial + s) * filters + f] = packed[idx];
}

extern "C" void algebra_im2col(MEMORY * inputs, MEMORY * outputs) {
    (void)outputs;
    int height = (int)inputs[1].hostScalar;
    int width = (int)inputs[2].hostScalar;
    int channels = (int)inputs[3].hostScalar;
    int kernel = (int)inputs[4].hostScalar;
    int stride = (int)inputs[5].hostScalar;
    int pad = (int)inputs[6].hostScalar;
    int outH = convSpatial(height, kernel, stride, pad);
    int outW = convSpatial(width, kernel, stride, pad);
    int batch = inputs[0].cols;
    int imageSize = channels * height * width;
    int spatial = outH * outW;
    int patch = kernel * kernel * channels;
    int total = batch * spatial * patch;

    if (!convArgs(height, width, channels, kernel, stride, outH, outW) ||
        inputs[0].rows != imageSize || inputs[7].rows != patch || inputs[7].cols != batch * spatial) {
        printf("algebra_im2col: dimension error\n");
        return;
    }

    int blockSize = 256;
    int gridSize = (total + blockSize - 1) / blockSize;
    kernel_im2col<<<gridSize, blockSize>>>(
        inputs[0].memory, inputs[7].memory, height, width, channels, kernel, stride, pad, outH, outW, batch);
    convCheck("algebra_im2col");
}

extern "C" void algebra_col2im(MEMORY * inputs, MEMORY * outputs) {
    (void)outputs;
    int height = (int)inputs[1].hostScalar;
    int width = (int)inputs[2].hostScalar;
    int channels = (int)inputs[3].hostScalar;
    int kernel = (int)inputs[4].hostScalar;
    int stride = (int)inputs[5].hostScalar;
    int pad = (int)inputs[6].hostScalar;
    int outH = convSpatial(height, kernel, stride, pad);
    int outW = convSpatial(width, kernel, stride, pad);
    int batch = inputs[7].cols;
    int imageSize = channels * height * width;
    int spatial = outH * outW;
    int patch = kernel * kernel * channels;
    int total = batch * spatial * patch;

    if (!convArgs(height, width, channels, kernel, stride, outH, outW) ||
        inputs[7].rows != imageSize || inputs[0].rows != patch || inputs[0].cols != batch * spatial) {
        printf("algebra_col2im: dimension error\n");
        return;
    }

    cudaError_t cleared = cudaMemsetAsync(
        inputs[7].memory, 0, (size_t)batch * (size_t)imageSize * sizeof(double), 0);
    if (cleared != cudaSuccess) {
        printf("algebra_col2im: %s\n", cudaGetErrorString(cleared));
        return;
    }

    int blockSize = 256;
    int gridSize = (total + blockSize - 1) / blockSize;
    kernel_col2im<<<gridSize, blockSize>>>(
        inputs[0].memory, inputs[7].memory, height, width, channels, kernel, stride, pad, outH, outW, batch);
    convCheck("algebra_col2im");
}

extern "C" void algebra_conv_pack(MEMORY * inputs, MEMORY * outputs) {
    (void)outputs;
    int filters = inputs[0].rows;
    int spatial = (int)inputs[1].hostScalar;
    int covered = inputs[0].cols;
    int batch = spatial > 0 ? covered / spatial : 0;
    if (spatial < 1 || filters < 1 || batch < 1 || batch * spatial != covered ||
        inputs[2].rows != filters * spatial || inputs[2].cols != batch) {
        printf("algebra_conv_pack: dimension error\n");
        return;
    }

    int total = batch * filters * spatial;
    int blockSize = 256;
    int gridSize = (total + blockSize - 1) / blockSize;
    kernel_conv_pack<<<gridSize, blockSize>>>(inputs[0].memory, inputs[2].memory, filters, spatial, batch);
    convCheck("algebra_conv_pack");
}

extern "C" void algebra_conv_unpack(MEMORY * inputs, MEMORY * outputs) {
    (void)outputs;
    int spatial = (int)inputs[1].hostScalar;
    int batch = inputs[0].cols;
    int span = inputs[0].rows;
    int filters = inputs[2].rows;
    if (spatial < 1 || filters < 1 || batch < 1 || span != filters * spatial ||
        inputs[2].cols != batch * spatial) {
        printf("algebra_conv_unpack: dimension error\n");
        return;
    }

    int total = batch * filters * spatial;
    int blockSize = 256;
    int gridSize = (total + blockSize - 1) / blockSize;
    kernel_conv_unpack<<<gridSize, blockSize>>>(inputs[0].memory, inputs[2].memory, filters, spatial, batch);
    convCheck("algebra_conv_unpack");
}

extern "C" void algebra_copy_columns(MEMORY * inputs, MEMORY * outputs) {
    (void)outputs;
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int offset = (int)inputs[2].hostScalar;
    if (rows != inputs[1].rows || offset < 0 || offset + cols > inputs[1].cols) {
        printf("algebra_copy_columns: dimension error\n");
        return;
    }
    cudaMemcpyAsync(
        inputs[1].memory + (size_t)offset * (size_t)rows,
        inputs[0].memory,
        (size_t)rows * (size_t)cols * sizeof(double),
        cudaMemcpyDeviceToDevice,
        0);
    convCheck("algebra_copy_columns");
}
