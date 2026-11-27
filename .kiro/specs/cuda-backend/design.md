# Dokument Projektowy: CUDA Backend

## Overview

Projekt dodaje pełne wsparcie GPU do biblioteki impulse-ml poprzez:
1. Aktywację zakomentowanego kodu CUDA Driver API w warstwie natywnej (native_device, native_memory, native_module, native_function, bindings)
2. Implementację kerneli CUDA w plikach `.cu` dla wszystkich operacji algebraicznych i macierzowych
3. Rozszerzenie skryptu kompilacji o budowanie `.cu` → `.cubin`

Architektura zakłada, że obiekt `MEMORY` przechowuje wskaźnik `double*` wskazujący na pamięć GPU (pole `memory` to `CUdeviceptr` rzutowany na `double*`). Kernele operują bezpośrednio na tych wskaźnikach bez dodatkowego kopiowania.

## Architecture

### Diagram przepływu danych

```mermaid
graph TD
    JS[JavaScript / TypeScript] -->|N-API| BINDINGS[bindings.cpp<br/>cuInit, cuDriverGetVersion]
    BINDINGS --> DEVICE[native_device.cpp<br/>cuDeviceGet, cuCtxCreate]
    DEVICE --> MEMORY[native_memory.cpp<br/>cuMemAlloc, cuMemcpy*]
    DEVICE --> MODULE[native_module.cpp<br/>cuModuleLoad .cubin]
    MODULE --> FUNCTION[native_function.cpp<br/>cuModuleGetFunction, cuLaunchKernel]
    FUNCTION --> KERNEL_ALG[cuda_algebra.cu<br/>kernele algebraiczne]
    FUNCTION --> KERNEL_MAT[cuda_matrix.cu<br/>kernele macierzowe]
    MEMORY --> KERNEL_ALG
    MEMORY --> KERNEL_MAT
```

### Struktura plików CUDA

```
src/cpp/
├── bindings.cpp              ← cuInit(0), cuDriverGetVersion, cuDeviceGetCount
├── native/
│   ├── native_device.cpp     ← cuDeviceGet, cuCtxCreate, info queries
│   ├── native_memory.cpp     ← cuMemAlloc, cuMemcpyHtoD/DtoH, cuMemFree
│   ├── native_module.cpp     ← cuModuleLoad (dla .cubin na GPU)
│   └── native_function.cpp   ← cuModuleGetFunction, cuLaunchKernel
├── modules/
│   ├── algebra.cpp           ← CPU backend (bez zmian)
│   ├── matrix.cpp            ← CPU backend (bez zmian)
│   ├── cuda_algebra.cu       ← kernele GPU: element-wise, redukcje, dot, propagacja, optymalizatory
│   ├── cuda_matrix.cu        ← kernele GPU: transpose, set_zeros, set_random, row, col, block
│   └── compile.sh            ← rozszerzone o nvcc kompilację
└── memory_struct.h           ← MEMORY struct (bez zmian)
```

### Schemat warstw

```mermaid
graph LR
    subgraph "Warstwa JavaScript"
        A[Device.GPU] --> B[device.loadModule]
        B --> C[module.loadFunction]
        C --> D[function.run]
    end
    subgraph "Warstwa Natywna C++"
        E[Native::Device] --> F[Native::Module]
        F --> G[Native::Function]
        G --> H[cuLaunchKernel]
    end
    subgraph "Warstwa GPU"
        I[cuda_algebra.cubin]
        J[cuda_matrix.cubin]
    end
    D --> G
    H --> I
    H --> J
```

## Components and Interfaces

### 1. bindings.cpp — Inicjalizacja CUDA

Aktywacja zakomentowanych wywołań:

```cpp
void Addon::Initialize(...) {
  cuInit(0);  // odkomentować
  // reszta bez zmian
}

void Addon::GetDriverVersion(...) {
  int driverVersion = 0;
  cuDriverGetVersion(&driverVersion);  // odkomentować
  args.GetReturnValue().Set(v8::Number::New(isolate, driverVersion));
}

void Addon::GetDeviceCount(...) {
  int count = 0;
  cuDeviceGetCount(&count);  // odkomentować
  args.GetReturnValue().Set(v8::Number::New(isolate, count));
}
```

### 2. native_device.cpp — Zarządzanie urządzeniem GPU

Odkomentowanie wywołań CUDA Driver API:

```cpp
void Native::Device::getComputeCapability(int * minor, int * major) {
    cuDeviceComputeCapability(major, minor, this->getDeviceId());
}

size_t Native::Device::getTotalMemory() {
    size_t totalMemory;
    CUdevice cudevice;
    cuDeviceGet(&cudevice, this->getDeviceId());
    cuDeviceTotalMem(&totalMemory, cudevice);
    return totalMemory;
}

std::string Native::Device::getDeviceName() {
    char deviceName[256];
    CUdevice cudevice;
    cuDeviceGet(&cudevice, this->getDeviceId());
    cuDeviceGetName(deviceName, 256, cudevice);
    return std::string(deviceName);
}
```

### 3. native_memory.cpp — Pamięć GPU

Aktywacja metod CUDA:

```cpp
void Native::Memory::cudaAlloc(size_t size) {
    cuDeviceGet(&this->cudevice, this->_deviceId);
    unsigned int flags = 0;
    cuCtxCreate(&this->cucontext, flags, this->cudevice);
    cuCtxSetCurrent(this->cucontext);
    cuMemAlloc(&this->cudeviceptr, sizeof(double) * size);
    this->_alloc = true;
}

void Native::Memory::cudaSet(double * input, bool async) {
    cuCtxSetCurrent(this->cucontext);
    if (async) {
        cuMemcpyHtoDAsync(this->cudeviceptr, input, this->getSize() * sizeof(double), 0);
    } else {
        cuMemcpyHtoD(this->cudeviceptr, input, this->getSize() * sizeof(double));
    }
}

void Native::Memory::cudaGet(void * input, bool async) {
    cuCtxSetCurrent(this->cucontext);
    if (async) {
        cuMemcpyDtoHAsync(input, this->cudeviceptr, sizeof(double) * this->getSize(), 0);
    } else {
        cuMemcpyDtoH(input, this->cudeviceptr, sizeof(double) * this->getSize());
    }
}

void Native::Memory::cudaFree() {
    cuCtxSetCurrent(this->cucontext);
    cuMemFree(this->cudeviceptr);
    this->cudeviceptr = 0;
    this->_alloc = false;
    this->setSize(0);
}
```

**Ważna decyzja**: Pole `memory` w strukturze MEMORY dla GPU wskazuje na pamięć urządzenia. Host wrapper w `.cu` otrzymuje `MEMORY*` z polem `memory` będącym wskaźnikiem GPU (`CUdeviceptr` rzutowany na `double*`). Kernel operuje na tym wskaźniku bezpośrednio.

### 4. native_module.cpp — Ładowanie modułów .cubin

Rozróżnienie GPU/CPU w metodzie `load`:

```cpp
Native::Module * Native::Module::load(int deviceId, const char * moduleName) {
    if (this->_isGPU) {
        // Ścieżka do pliku .cubin
        char path[1024];
        snprintf(path, sizeof(path), "%s/src/cpp/modules/%s.cubin", modulePath.c_str(), moduleName);
        strcpy(this->path, path);
        strcpy(this->name, moduleName);

        CUresult error = cuModuleLoad(&this->_cumodule, path);
        if (error != CUDA_SUCCESS) {
            std::cerr << "cuModuleLoad error: " << error << std::endl;
        }
    } else {
        // Istniejąca ścieżka CPU z dlopen
        char path[1024];
        snprintf(path, sizeof(path), "%s/src/cpp/modules/%s.so", modulePath.c_str(), moduleName);
        strcpy(this->path, path);
        strcpy(this->name, moduleName);

        this->_handle = dlopen(this->path, RTLD_NOW | RTLD_GLOBAL);
        if (!this->_handle) {
            std::cerr << dlerror() << std::endl;
        }
    }
    return this;
}
```

**Wymagana zmiana w nagłówku**: Dodanie flagi `_isGPU` do klasy Module (ustawianej przy ładowaniu).

### 5. native_function.cpp — Uruchamianie kerneli

Rozróżnienie GPU/CPU w `createInstance` i dodanie metody `launch`:

```cpp
Native::Function * Native::Function::createInstance(Native::Module * module, const char *functionName) {
    Native::Function * result = new Native::Function();
    result->_module = module;

    if (module->isGPU()) {
        // Uzyskanie wskaźnika do funkcji kernela
        cuModuleGetFunction(&result->_cufunction, module->getCudaModule(), functionName);
    } else {
        // Istniejąca ścieżka CPU z dlsym
        result->_function = reinterpret_cast<FUNCTION_TYPE>(dlsym(module->getHandle(), functionName));
    }
    strcpy(result->_name, functionName);
    return result;
}
```

### 6. cuda_algebra.cu — Kernele algebraiczne

Każdy kernel jest funkcją `__global__` z host wrapperem `extern "C"`:

```cuda
#include "../memory_struct.h"

// === Element-wise kernel (wzorzec 1D) ===
__global__ void kernel_pow(double * data, double exponent, int n) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx < n) {
        data[idx] = pow(data[idx], exponent);
    }
}

extern "C" void algebra_pow(MEMORY * inputs, MEMORY * outputs) {
    int n = inputs[0].rows * inputs[0].cols;
    double exponent = inputs[1].memory[0];

    int blockSize = 256;
    int gridSize = (n + blockSize - 1) / blockSize;

    kernel_pow<<<gridSize, blockSize>>>(inputs[0].memory, exponent, n);
    cudaDeviceSynchronize();
}

// === Redukcja (wzorzec ze shared memory) ===
__global__ void kernel_sum(double * data, double * result, int n) {
    extern __shared__ double sdata[];
    int tid = threadIdx.x;
    int idx = blockIdx.x * blockDim.x + threadIdx.x;

    sdata[tid] = (idx < n) ? data[idx] : 0.0;
    __syncthreads();

    // Tree reduction
    for (int s = blockDim.x / 2; s > 0; s >>= 1) {
        if (tid < s) sdata[tid] += sdata[tid + s];
        __syncthreads();
    }

    if (tid == 0) atomicAdd(result, sdata[0]);
}

// === Mnożenie macierzy (wzorzec 2D ze shared memory tiling) ===
#define TILE_SIZE 16

__global__ void kernel_dot(double * A, double * B, double * C,
                           int M, int K, int N) {
    __shared__ double tileA[TILE_SIZE][TILE_SIZE];
    __shared__ double tileB[TILE_SIZE][TILE_SIZE];

    int row = blockIdx.y * TILE_SIZE + threadIdx.y;
    int col = blockIdx.x * TILE_SIZE + threadIdx.x;
    double sum = 0.0;

    for (int t = 0; t < (K + TILE_SIZE - 1) / TILE_SIZE; t++) {
        int aCol = t * TILE_SIZE + threadIdx.x;
        int bRow = t * TILE_SIZE + threadIdx.y;

        tileA[threadIdx.y][threadIdx.x] = (row < M && aCol < K) ? A[row * K + aCol] : 0.0;
        tileB[threadIdx.y][threadIdx.x] = (bRow < K && col < N) ? B[bRow * N + col] : 0.0;
        __syncthreads();

        for (int k = 0; k < TILE_SIZE; k++)
            sum += tileA[threadIdx.y][k] * tileB[k][threadIdx.x];
        __syncthreads();
    }

    if (row < M && col < N)
        C[row * N + col] = sum;
}
```

### 7. cuda_matrix.cu — Kernele macierzowe

```cuda
#include "../memory_struct.h"

#define TILE_SIZE 16

// Transpozycja z shared memory (unikanie bank conflicts)
__global__ void kernel_transpose(double * input, double * output, int rows, int cols) {
    __shared__ double tile[TILE_SIZE][TILE_SIZE + 1]; // +1 unika bank conflicts

    int x = blockIdx.x * TILE_SIZE + threadIdx.x;
    int y = blockIdx.y * TILE_SIZE + threadIdx.y;

    if (x < cols && y < rows)
        tile[threadIdx.y][threadIdx.x] = input[y * cols + x];
    __syncthreads();

    x = blockIdx.y * TILE_SIZE + threadIdx.x;
    y = blockIdx.x * TILE_SIZE + threadIdx.y;

    if (x < rows && y < cols)
        output[y * rows + x] = tile[threadIdx.x][threadIdx.y];
}

extern "C" void matrix_transpose(MEMORY * inputs, MEMORY * outputs) {
    int rows = inputs[0].rows;
    int cols = inputs[0].cols;
    dim3 blockDim(TILE_SIZE, TILE_SIZE);
    dim3 gridDim((cols + TILE_SIZE - 1) / TILE_SIZE, (rows + TILE_SIZE - 1) / TILE_SIZE);

    kernel_transpose<<<gridDim, blockDim>>>(inputs[0].memory, inputs[1].memory, rows, cols);
    cudaDeviceSynchronize();
}
```

### 8. Konfiguracja wątków — Wzorce

| Typ operacji | blockDim | gridDim | Shared Memory |
|---|---|---|---|
| Element-wise 1D | 256 | ceil(N/256) | brak |
| Operacje 2D (dot, transpose) | (16, 16) | (ceil(cols/16), ceil(rows/16)) | 16×16 tile |
| Redukcje (sum, min, max) | 256 | ceil(N/256) | 256 × sizeof(double) |
| Rowwise sum | 256 | rows | 256 × sizeof(double) |

## Data Models

### Struktura MEMORY (bez zmian)

```c
typedef struct {
    double * memory;  // wskaźnik na dane (RAM lub GPU)
    int rows;
    int cols;
    int depth;
} MEMORY;
```

Dla GPU: pole `memory` to `CUdeviceptr` rzutowany na `double*`. Kernel po prostu dereferencjonuje ten wskaźnik — CUDA automatycznie rozpoznaje go jako adres pamięci urządzenia.

### Rozszerzenie Native::Memory (native_memory.hpp)

Odkomentować pola CUDA:

```cpp
class Memory : public node::ObjectWrap {
    protected:
        CUdevice cudevice;
        CUcontext cucontext;
        CUdeviceptr cudeviceptr;
        // ... reszta bez zmian
};
```

### Rozszerzenie Native::Module (native_module.hpp)

```cpp
class Module : public node::ObjectWrap {
    private:
        CUmodule _cumodule;   // odkomentować
        bool _isGPU = false;  // dodać
        // ... reszta bez zmian
    public:
        bool isGPU() { return _isGPU; }
        void setIsGPU(bool v) { _isGPU = v; }
        CUmodule getCudaModule() { return _cumodule; }
};
```

### Rozszerzenie Native::Function (native_function.hpp)

```cpp
class Function : public node::ObjectWrap {
    private:
        CUfunction _cufunction;  // dodać
        // ... reszta bez zmian
    public:
        CUfunction getCudaFunction() { return _cufunction; }
};
```

## Correctness Properties

*Właściwość to cecha lub zachowanie, które powinno być prawdziwe dla wszystkich poprawnych wykonań systemu — formalnie jest to stwierdzenie o tym, co system powinien robić. Właściwości stanowią pomost między specyfikacjami czytelnymi dla człowieka a gwarancjami poprawności weryfikowalnymi maszynowo.*

### Property 1: Round-trip pamięci GPU

*Dla dowolnej* tablicy wartości double o rozmiarze N, skopiowanie danych z hosta na GPU (cuMemcpyHtoD) a następnie z GPU na hosta (cuMemcpyDtoH) powinno zwrócić identyczne dane wejściowe.

**Validates: Requirements 2.2, 2.4**

### Property 2: Równoważność kerneli element-wise z implementacją CPU

*Dla dowolnej* losowej macierzy o wymiarach R×C i dowolnego kernela element-wise (pow, log, minus_one, multiply, subtract, add, divide, sqrt, logistic, tanh, relu, leaky_relu, conjugate, fraction, log_minus_one), wynik GPU powinien być równy wynikowi odpowiedniej funkcji CPU (Eigen) z dokładnością do tolerancji zmiennoprzecinkowej 1e-10.

**Validates: Requirements 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 4.10, 4.11, 4.12, 4.13, 4.14, 4.15, 4.16, 4.17, 4.18, 4.19, 4.20, 4.21**

### Property 3: Równoważność kerneli redukcji z implementacją CPU

*Dla dowolnej* losowej macierzy o wymiarach R×C, wynik kernela redukcji GPU (sum, rowwise_sum, min, max, max_coeff) powinien być równy wynikowi odpowiedniej operacji CPU z dokładnością do tolerancji 1e-10.

**Validates: Requirements 5.1, 5.2, 5.3, 5.4, 5.5**

### Property 4: Mnożenie macierzy — GPU vs CPU

*Dla dowolnych* dwóch losowych macierzy A(M×K) i B(K×N), wynik `algebra_dot` na GPU powinien być równy wynikowi mnożenia macierzy Eigen na CPU z dokładnością do tolerancji 1e-8.

**Validates: Requirements 6.1**

### Property 5: Forward propagation — GPU vs CPU

*Dla dowolnych* losowych macierzy W(M×K), X(K×N), b(M×1), wynik `algebra_forward_propagation` (W*X + b) na GPU powinien być równy wynikowi CPU z dokładnością do tolerancji 1e-8.

**Validates: Requirements 6.2**

### Property 6: Backward propagation — GPU vs CPU

*Dla dowolnych* losowych macierzy dZ, W, A_prev i parametrów (regularization, num_examples), wynik `algebra_backward_propagation` (gW, gb, dA_prev) na GPU powinien być równy wynikowi CPU z dokładnością do tolerancji 1e-8.

**Validates: Requirements 6.3**

### Property 7: Softmax — GPU vs CPU

*Dla dowolnej* losowej macierzy, wynik `algebra_softmax` na GPU powinien być równy wynikowi CPU z dokładnością do tolerancji 1e-10. Dodatkowo, sumy kolumn wyniku powinny wynosić 1.0.

**Validates: Requirements 7.1**

### Property 8: Optymalizatory — GPU vs CPU

*Dla dowolnego* losowego stanu optymalizatora (wagi, biasy, gradienty, momenty, hiperparametry), wynik kroku Adam/Adagrad na GPU powinien być równy wynikowi CPU z dokładnością do tolerancji 1e-8.

**Validates: Requirements 7.4, 7.5**

### Property 9: Transpozycja — inwolucja

*Dla dowolnej* losowej macierzy A o wymiarach R×C, `transpose(transpose(A))` powinno zwrócić macierz identyczną z A (do precyzji bitowej).

**Validates: Requirements 8.1**

### Property 10: Operacje macierzowe — GPU vs CPU

*Dla dowolnej* losowej macierzy i parametrów, wynik operacji macierzowych GPU (set_zeros, row, col, block, set_max, set_min) powinien być identyczny z wynikiem odpowiedniej operacji CPU.

**Validates: Requirements 8.2, 8.3, 8.4, 8.5, 8.6, 8.7, 8.8**

### Property 11: Pokrycie wątków

*Dla dowolnego* rozmiaru danych N > 0, obliczona konfiguracja wątków (blockSize × gridSize) powinna pokrywać co najmniej N elementów, czyli `blockSize * gridSize >= N`. Dla operacji 2D z wymiarami (rows, cols): `blockDim.x * gridDim.x >= cols` i `blockDim.y * gridDim.y >= rows`.

**Validates: Requirements 9.2, 9.3, 9.4, 11.1, 11.2, 11.3**

## Error Handling

### Strategia obsługi błędów CUDA

1. **Inicjalizacja (cuInit)**: Jeśli `cuInit(0)` zwróci błąd, system loguje ostrzeżenie i wyłącza backend GPU (GPU device count = 0).

2. **Alokacja pamięci (cuMemAlloc)**: Jeśli alokacja się nie powiedzie (np. brak pamięci), system loguje błąd i zwraca nullptr. Warstwa JavaScript otrzymuje wyjątek.

3. **Transfer danych (cuMemcpyHtoD/DtoH)**: Jeśli kopiowanie się nie powiedzie, system loguje błąd. Flaga `_alloc` pozostaje bez zmian, aby zapobiec wyciekom pamięci.

4. **Ładowanie modułu (cuModuleLoad)**: Jeśli nie znajdzie pliku `.cubin` lub plik jest uszkodzony, system loguje błąd i zwraca nullptr.

5. **Uruchomienie kernela (cuLaunchKernel)**: Jeśli konfiguracja jest nieprawidłowa, CUDA zwraca błąd. System loguje i propaguje wyjątek.

6. **Sprawdzenie granic w kernelach**: Każdy kernel sprawdza `if (idx < n)` przed zapisem, zapobiegając dostępowi poza granicami bufora.

### Wzorzec obsługi błędów

```cpp
CUresult error = cuMemAlloc(&this->cudeviceptr, sizeof(double) * size);
if (error != CUDA_SUCCESS) {
    const char* errorName;
    cuGetErrorName(error, &errorName);
    std::cerr << "cuMemAlloc failed: " << errorName << std::endl;
    this->_alloc = false;
    return;
}
this->_alloc = true;
```

## Testing Strategy

### Podejście dwutorowe

1. **Testy właściwościowe (property-based)**: Weryfikacja poprawności GPU vs CPU dla losowych danych wejściowych
2. **Testy integracyjne**: Weryfikacja wiring'u CUDA Driver API (ładowanie modułów, uruchamianie kerneli)

### Testy właściwościowe (PBT)

- Biblioteka: **fast-check** (JavaScript/TypeScript, integracja z istniejącym projektem Node.js)
- Minimum 100 iteracji na test
- Generator: losowe macierze o wymiarach 1-128 × 1-128 z wartościami double
- Tolerancja: 1e-10 dla operacji element-wise, 1e-8 dla operacji macierzowych (akumulacja błędu)
- Każdy test oznaczony komentarzem: `// Feature: cuda-backend, Property N: <opis>`

### Testy integracyjne

- Weryfikacja inicjalizacji CUDA (cuInit, cuDriverGetVersion > 0, cuDeviceGetCount >= 1)
- Weryfikacja ładowania .cubin i uzyskiwania funkcji
- Weryfikacja kompilacji (compile.sh produkuje .cubin)

### Testy smoke

- Uruchomienie compile.sh — weryfikacja że .cubin i .so są wygenerowane
- Proste uruchomienie addona — weryfikacja że cuInit nie crashuje

### Konfiguracja testów

```
Dla każdego property test:
  - fc.assert(fc.property(...), { numRuns: 100 })
  - Tag: Feature: cuda-backend, Property {N}: {title}
```

### Decyzje wydajnościowe

| Parametr | Wartość | Uzasadnienie |
|---|---|---|
| Typ danych | double (float64) | Zgodność z istniejącym kodem Eigen |
| Tile size (shared memory) | 16×16 | Optymalny dla compute capability 5.0+ |
| Block size (1D) | 256 | Dobry balans occupancy vs registers |
| Target arch | sm_50 | Minimalna obsługiwana architektura (Maxwell) |
| Synchronizacja | cudaDeviceSynchronize() po każdym kernelu | Prostota, poprawność; async w przyszłości |

### Kompilacja — rozszerzenie compile.sh

```bash
#!/bin/bash

# Kompilacja CPU (istniejąca)
g++ -c -fPIC -O3 -march=native -ffast-math -fopenmp -lopenblas -lpthread -lgomp \
    -I/usr/local/include algebra.cpp -I/usr/include/node -rdynamic -o algebra.o
g++ -shared -O3 -fopenmp -lpthread -lgomp algebra.o -o algebra.so -lopenblas

g++ -c -fPIC -O3 -march=native -ffast-math -fopenmp -lopenblas -lpthread -lgomp \
    -I/usr/local/include matrix.cpp -I/usr/include/node -rdynamic -o matrix.o
g++ -shared -O3 -fopenmp -lpthread -lgomp matrix.o -o matrix.so -lopenblas

# Kompilacja CUDA (.cu → .cubin)
nvcc -cubin -arch=sm_50 cuda_algebra.cu -o cuda_algebra.cubin -I..
nvcc -cubin -arch=sm_50 cuda_matrix.cu -o cuda_matrix.cubin -I..
```
