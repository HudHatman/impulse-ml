#include "../memory_struct.h"
#include <cuda_runtime.h>

// Eigen stores matrices column-major. These kernels use the same layout.

__global__ void matrix_transpose_kernel(const double *input, double *output, int rows, int cols) {
    int row = blockIdx.y * blockDim.y + threadIdx.y;
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    if (row >= cols || col >= rows) {
        return;
    }
    // output is cols x rows. output(row, col) = input(col, row).
    output[col * cols + row] = input[row * rows + col];
}

extern "C" void matrix_transpose(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    dim3 block(16, 16);
    dim3 grid((rows + 15) / 16, (cols + 15) / 16);
    matrix_transpose_kernel<<<grid, block>>>(inputs[0].memory, inputs[1].memory, rows, cols);
}

__global__ void matrix_set_zeros_kernel(double *data, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        data[idx] = 0.0;
    }
}

extern "C" void matrix_set_zeros(MEMORY *inputs, MEMORY *outputs) {
    int size = inputs[0].rows * inputs[0].cols;
    if (size <= 0) {
        return;
    }
    int blockSize = 256;
    matrix_set_zeros_kernel<<<(size + blockSize - 1) / blockSize, blockSize>>>(inputs[0].memory, size);
}

__global__ void matrix_set_random_kernel(double *data, int n, double parameter) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        unsigned long long seed = (unsigned long long)idx * 6364136223846793005ULL + 1442695040888963407ULL;
        seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
        double val = ((double)(seed >> 33) / (double)(1ULL << 31)) - 1.0;
        data[idx] = val * parameter;
    }
}

extern "C" void matrix_set_random(MEMORY *inputs, MEMORY *outputs) {
    int size = inputs[0].rows * inputs[0].cols;
    if (size <= 0) {
        return;
    }
    double parameter = inputs[1].hostScalar;
    int blockSize = 256;
    matrix_set_random_kernel<<<(size + blockSize - 1) / blockSize, blockSize>>>(inputs[0].memory, size, parameter);
}

// Result is 1 x cols, so element j lives at index j.
__global__ void matrix_row_kernel(const double *source, double *result, int rows, int cols, int rowIdx) {
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    if (col < cols) {
        result[col] = source[col * rows + rowIdx];
    }
}

extern "C" void matrix_row(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int rowIdx = (int)inputs[1].hostScalar;
    if (cols <= 0) {
        return;
    }
    int blockSize = 256;
    matrix_row_kernel<<<(cols + blockSize - 1) / blockSize, blockSize>>>(inputs[0].memory, inputs[2].memory, rows, cols, rowIdx);
}

extern "C" void matrix_col(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int colIdx = (int)inputs[1].hostScalar;
    if (rows <= 0) {
        return;
    }
    cudaMemcpyAsync(
        inputs[2].memory,
        inputs[0].memory + (size_t)colIdx * rows,
        (size_t)rows * sizeof(double),
        cudaMemcpyDeviceToDevice,
        0
    );
}

__global__ void matrix_block_kernel(
    const double *source,
    double *result,
    int srcRows,
    int startRow,
    int startCol,
    int blockRows,
    int blockCols
) {
    int col = blockIdx.x * blockDim.x + threadIdx.x;
    int row = blockIdx.y * blockDim.y + threadIdx.y;
    if (row >= blockRows || col >= blockCols) {
        return;
    }
    result[col * blockRows + row] = source[(startCol + col) * srcRows + (startRow + row)];
}

extern "C" void matrix_block(MEMORY *inputs, MEMORY *outputs) {
    int srcRows = inputs[0].rows;
    int startRow = (int)inputs[1].hostScalar;
    int startCol = (int)inputs[2].hostScalar;
    int blockRows = (int)inputs[3].hostScalar;
    int blockCols = (int)inputs[4].hostScalar;
    if (blockRows <= 0 || blockCols <= 0) {
        return;
    }
    dim3 block(16, 16);
    dim3 grid((blockCols + 15) / 16, (blockRows + 15) / 16);
    matrix_block_kernel<<<grid, block>>>(inputs[0].memory, inputs[5].memory, srcRows, startRow, startCol, blockRows, blockCols);
}

__global__ void matrix_set_max_kernel(const double *source, double *result, int n, double maxVal) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = fmin(source[idx], maxVal);
    }
}

extern "C" void matrix_set_max(MEMORY *inputs, MEMORY *outputs) {
    int size = inputs[0].rows * inputs[0].cols;
    if (size <= 0) {
        return;
    }
    double maxVal = inputs[1].hostScalar;
    int blockSize = 256;
    matrix_set_max_kernel<<<(size + blockSize - 1) / blockSize, blockSize>>>(inputs[0].memory, inputs[2].memory, size, maxVal);
}

__global__ void matrix_set_min_kernel(const double *source, double *result, int n, double minVal) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = fmax(source[idx], minVal);
    }
}

extern "C" void matrix_set_min(MEMORY *inputs, MEMORY *outputs) {
    int size = inputs[0].rows * inputs[0].cols;
    if (size <= 0) {
        return;
    }
    double minVal = inputs[1].hostScalar;
    int blockSize = 256;
    matrix_set_min_kernel<<<(size + blockSize - 1) / blockSize, blockSize>>>(inputs[0].memory, inputs[2].memory, size, minVal);
}
