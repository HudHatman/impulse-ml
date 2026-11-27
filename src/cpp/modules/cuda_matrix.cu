#include "../memory_struct.h"
#include <cuda.h>
#include <cuda_runtime.h>
#include <cstdio>

#define TILE_SIZE 16

// Helper: read a scalar value from device memory
__host__ static inline double readScalar(double *devPtr) {
    double val;
    cudaMemcpy(&val, devPtr, sizeof(double), cudaMemcpyDeviceToHost);
    return val;
}

// ============================================================================
// Kernel: matrix_transpose
// Shared memory tiling with 16x17 tile to avoid bank conflicts
// ============================================================================
__global__ void matrix_transpose_kernel(double *input, double *output, int rows, int cols) {
    __shared__ double tile[TILE_SIZE][TILE_SIZE + 1]; // +1 avoids bank conflicts

    int x = blockIdx.x * TILE_SIZE + threadIdx.x;
    int y = blockIdx.y * TILE_SIZE + threadIdx.y;

    // Read from input into shared memory
    if (x < cols && y < rows) {
        tile[threadIdx.y][threadIdx.x] = input[y * cols + x];
    }

    __syncthreads();

    // Write transposed: swap block indices for output coordinates
    int new_x = blockIdx.y * TILE_SIZE + threadIdx.x;
    int new_y = blockIdx.x * TILE_SIZE + threadIdx.y;

    if (new_x < rows && new_y < cols) {
        output[new_y * rows + new_x] = tile[threadIdx.x][threadIdx.y];
    }
}

extern "C" void matrix_transpose(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;

    dim3 blockDim(TILE_SIZE, TILE_SIZE);
    dim3 gridDim((cols + TILE_SIZE - 1) / TILE_SIZE, (rows + TILE_SIZE - 1) / TILE_SIZE);

    matrix_transpose_kernel<<<gridDim, blockDim>>>(inputs[0].memory, inputs[1].memory, rows, cols);
    cudaDeviceSynchronize();
}

// ============================================================================
// Kernel: matrix_set_zeros
// Simple 1D kernel, set each element to 0.0
// ============================================================================
__global__ void matrix_set_zeros_kernel(double *data, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        data[idx] = 0.0;
    }
}

extern "C" void matrix_set_zeros(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int size = rows * cols;

    int blockSize = 256;
    int gridSize = (size + blockSize - 1) / blockSize;

    matrix_set_zeros_kernel<<<gridSize, blockSize>>>(inputs[0].memory, size);
    cudaDeviceSynchronize();
}

// ============================================================================
// Kernel: matrix_set_random
// Simple LCG per thread, scale by parameter
// ============================================================================
__global__ void matrix_set_random_kernel(double *data, int n, double parameter) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        unsigned long long seed = idx * 6364136223846793005ULL + 1442695040888963407ULL;
        seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
        double val = ((double)(seed >> 33) / (double)(1ULL << 31)) - 1.0; // range [-1, 1]
        data[idx] = val * parameter;
    }
}

extern "C" void matrix_set_random(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int size = rows * cols;
    double parameter = readScalar(inputs[1].memory);

    int blockSize = 256;
    int gridSize = (size + blockSize - 1) / blockSize;

    matrix_set_random_kernel<<<gridSize, blockSize>>>(inputs[0].memory, size, parameter);
    cudaDeviceSynchronize();
}

// ============================================================================
// Kernel: matrix_row
// Copy cols elements from row rowIdx of source matrix
// ============================================================================
__global__ void matrix_row_kernel(double *source, double *result, int cols, int rowIdx) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < cols) {
        result[idx] = source[rowIdx * cols + idx];
    }
}

extern "C" void matrix_row(MEMORY *inputs, MEMORY *outputs) {
    int cols = inputs[0].cols;
    int rowIdx = (int)readScalar(inputs[1].memory);

    int blockSize = 256;
    int gridSize = (cols + blockSize - 1) / blockSize;

    matrix_row_kernel<<<gridSize, blockSize>>>(inputs[0].memory, inputs[2].memory, cols, rowIdx);
    cudaDeviceSynchronize();
}

// ============================================================================
// Kernel: matrix_col
// Copy rows elements from column colIdx, strided access
// ============================================================================
__global__ void matrix_col_kernel(double *source, double *result, int rows, int cols, int colIdx) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < rows) {
        result[idx] = source[idx * cols + colIdx];
    }
}

extern "C" void matrix_col(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int colIdx = (int)readScalar(inputs[1].memory);

    int blockSize = 256;
    int gridSize = (rows + blockSize - 1) / blockSize;

    matrix_col_kernel<<<gridSize, blockSize>>>(inputs[0].memory, inputs[2].memory, rows, cols, colIdx);
    cudaDeviceSynchronize();
}

// ============================================================================
// Kernel: matrix_block
// Copy a sub-block from source to destination
// ============================================================================
__global__ void matrix_block_kernel(double *source, double *result, int srcCols, int startRow, int startCol, int blockRows, int blockCols) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    int totalElements = blockRows * blockCols;
    if (idx < totalElements) {
        int r = idx / blockCols;
        int c = idx % blockCols;
        result[idx] = source[(startRow + r) * srcCols + (startCol + c)];
    }
}

extern "C" void matrix_block(MEMORY *inputs, MEMORY *outputs) {
    int cols = inputs[0].cols;

    int startRow = (int)readScalar(inputs[1].memory);
    int startCol = (int)readScalar(inputs[2].memory);
    int blockRows = (int)readScalar(inputs[3].memory);
    int blockCols = (int)readScalar(inputs[4].memory);
    int resultSize = blockRows * blockCols;

    int blockSize = 256;
    int gridSize = (resultSize + blockSize - 1) / blockSize;

    matrix_block_kernel<<<gridSize, blockSize>>>(inputs[0].memory, inputs[5].memory, cols, startRow, startCol, blockRows, blockCols);
    cudaDeviceSynchronize();
}

// ============================================================================
// Kernel: matrix_set_max
// Clamp from above: result[i] = min(source[i], maxVal)
// ============================================================================
__global__ void matrix_set_max_kernel(double *source, double *result, int n, double maxVal) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = fmin(source[idx], maxVal);
    }
}

extern "C" void matrix_set_max(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int size = rows * cols;
    double maxVal = readScalar(inputs[1].memory);

    int blockSize = 256;
    int gridSize = (size + blockSize - 1) / blockSize;

    matrix_set_max_kernel<<<gridSize, blockSize>>>(inputs[0].memory, inputs[2].memory, size, maxVal);
    cudaDeviceSynchronize();
}

// ============================================================================
// Kernel: matrix_set_min
// Clamp from below: result[i] = max(source[i], minVal)
// ============================================================================
__global__ void matrix_set_min_kernel(double *source, double *result, int n, double minVal) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        result[idx] = fmax(source[idx], minVal);
    }
}

extern "C" void matrix_set_min(MEMORY *inputs, MEMORY *outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    int size = rows * cols;
    double minVal = readScalar(inputs[1].memory);

    int blockSize = 256;
    int gridSize = (size + blockSize - 1) / blockSize;

    matrix_set_min_kernel<<<gridSize, blockSize>>>(inputs[0].memory, inputs[2].memory, size, minVal);
    cudaDeviceSynchronize();
}
