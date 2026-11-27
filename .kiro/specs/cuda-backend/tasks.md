# Implementation Plan: CUDA Backend

## Overview

Implementacja backendu CUDA dla impulse-ml w 11 krokach. Kolejność zapewnia, że każdy krok buduje na poprzednim — od inicjalizacji sterownika, przez pamięć i moduły, aż po konkretne kernele.

## Task Dependency Graph

```json
{
  "waves": [
    {
      "wave": 1,
      "tasks": [1]
    },
    {
      "wave": 2,
      "tasks": [2, 3]
    },
    {
      "wave": 3,
      "tasks": [4]
    },
    {
      "wave": 4,
      "tasks": [5]
    },
    {
      "wave": 5,
      "tasks": [6]
    },
    {
      "wave": 6,
      "tasks": [7, 8, 9, 10, 11]
    },
    {
      "wave": 7,
      "tasks": [12]
    },
    {
      "wave": 8,
      "tasks": [13]
    }
  ]
}
```

## Tasks

- [x] 1. Aktywacja CUDA Driver API w bindings.cpp
  - [x] 1.1 Odkomentować `#include <cuda.h>` i `#include <cuda_runtime.h>` w bindings.cpp
  - [x] 1.2 Odkomentować `cuInit(0)` w `Addon::Initialize`
  - [x] 1.3 Odkomentować `cuDriverGetVersion(&driverVersion)` w `Addon::GetDriverVersion`
  - [x] 1.4 Odkomentować `cuDeviceGetCount(&count)` w `Addon::GetDeviceCount`
  - [x] 1.5 Zaktualizować binding.gyp o linkowanie z libcuda
  - _Wymagania: 1.1, 1.4, 1.5_

- [x] 2. Aktywacja CUDA w native_device.cpp
  - [x] 2.1 Odkomentować `#include <cuda.h>` w native_device.hpp i native_device.cpp
  - [x] 2.2 Aktywować `cuDeviceComputeCapability` w `getComputeCapability`
  - [x] 2.3 Aktywować `cuDeviceTotalMem` w `getTotalMemory` (z `cuDeviceGet` do uzyskania uchwytu)
  - [x] 2.4 Aktywować `cuDeviceGetName` w `getDeviceName`
  - _Wymagania: 1.2, 1.3_

- [x] 3. Aktywacja CUDA w native_memory.cpp
  - [x] 3.1 Odkomentować `#include <cuda.h>` w native_memory.hpp
  - [x] 3.2 Odkomentować pola `CUdevice cudevice`, `CUcontext cucontext`, `CUdeviceptr cudeviceptr` w klasie Memory
  - [x] 3.3 Aktywować `cudaAlloc` — `cuDeviceGet`, `cuCtxCreate`, `cuCtxSetCurrent`, `cuMemAlloc`
  - [x] 3.4 Aktywować `cudaSet` — `cuCtxSetCurrent`, `cuMemcpyHtoD` / `cuMemcpyHtoDAsync`
  - [x] 3.5 Aktywować `cudaGet` — `cuCtxSetCurrent`, `cuMemcpyDtoH` / `cuMemcpyDtoHAsync`
  - [x] 3.6 Aktywować `cudaFree` — `cuCtxSetCurrent`, `cuMemFree`, wyzerowanie wskaźnika
  - [x] 3.7 Odkomentować metodę `getDevicePtr()` zwracającą `&this->cudeviceptr`
  - [x] 3.8 Dodać obsługę błędów z logowaniem (wzorzec cuGetErrorName)
  - [ ]* 3.9 Napisać test właściwościowy dla round-trip pamięci GPU
    - **Właściwość 1: Round-trip pamięci GPU**
    - **Waliduje: Wymagania 2.2, 2.4**
  - _Wymagania: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7_

- [x] 4. Aktywacja CUDA w native_module.cpp
  - [x] 4.1 Odkomentować `#include <cuda.h>` w native_module.hpp
  - [x] 4.2 Odkomentować pole `CUmodule _cumodule` w klasie Module
  - [x] 4.3 Dodać pole `bool _isGPU` z getterem/setterem do klasy Module
  - [x] 4.4 Zmodyfikować `load()` — dodać rozgałęzienie: jeśli `_isGPU` to `cuModuleLoad` z ścieżką `.cubin`, inaczej istniejący `dlopen` z `.so`
  - [x] 4.5 Przekazać flagę `_isGPU` z Device do Module w `Addon::Device::loadModule` (device.cpp)
  - [x] 4.6 Dodać metodę `getCudaModule()` zwracającą `_cumodule`
  - _Wymagania: 3.1, 3.4_

- [x] 5. Aktywacja CUDA w native_function.cpp
  - [x] 5.1 Odkomentować `#include <cuda.h>` w native_function.hpp
  - [x] 5.2 Dodać pole `CUfunction _cufunction` do klasy Function
  - [x] 5.3 Zmodyfikować `createInstance` — jeśli moduł jest GPU: `cuModuleGetFunction`, inaczej `dlsym`
  - [x] 5.4 Dodać metodę `launch(MEMORY* inputs, MEMORY* outputs, int gridX, int gridY, int gridZ, int blockX, int blockY, int blockZ)` uruchamiającą `cuLaunchKernel`
  - [x] 5.5 Zmodyfikować logikę wywołania w warstwie Addon — rozgałęzienie GPU/CPU przy uruchamianiu funkcji
  - _Wymagania: 3.2, 3.3_

- [x] 6. Checkpoint — Weryfikacja warstwy natywnej
  - Upewnić się, że projekt się kompiluje z linkowaną libcuda
  - Zweryfikować, że `cuInit`, `cuDeviceGetCount`, `cuDriverGetVersion` działają poprawnie
  - Zapytać użytkownika w razie pytań

- [x] 7. Implementacja cuda_algebra.cu — kernele element-wise
  - [x] 7.1 Utworzyć plik `src/cpp/modules/cuda_algebra.cu` z `#include "../memory_struct.h"`
  - [x] 7.2 Zaimplementować kernele: `algebra_pow`, `algebra_log`, `algebra_minus_one`
  - [x] 7.3 Zaimplementować kernele: `algebra_multiply`, `algebra_multiply_number`, `algebra_subtract`
  - [x] 7.4 Zaimplementować kernele: `algebra_add_matrix`, `algebra_add_number`, `algebra_divide_number`, `algebra_divide_matrix`
  - [x] 7.5 Zaimplementować kernele: `algebra_sqrt`, `algebra_logistic_forward_propagation`, `algebra_logistic_backward_propagation`
  - [x] 7.6 Zaimplementować kernele: `algebra_tanh`, `algebra_tanh_derivative`, `algebra_reluBackpropagation`
  - [x] 7.7 Zaimplementować kernele: `algebra_leaky_relu`, `algebra_leaky_reluBackpropagation`
  - [x] 7.8 Zaimplementować kernele: `algebra_conjugate`, `algebra_log_minus_one`, `algebra_fraction`
  - [x] 7.9 Każdy kernel z host wrapperem `extern "C" void fn(MEMORY*, MEMORY*)` i konfiguracją 1D: blockSize=256, gridSize=ceil(N/256)
  - [ ]* 7.10 Napisać test właściwościowy dla kerneli element-wise (GPU vs CPU)
    - **Właściwość 2: Równoważność kerneli element-wise z implementacją CPU**
    - **Waliduje: Wymagania 4.1–4.21**
  - _Wymagania: 4.1–4.21, 9.1, 9.2, 9.3, 9.4, 9.5, 9.6_

- [x] 8. Implementacja cuda_algebra.cu — redukcje i agregacje
  - [x] 8.1 Zaimplementować kernel `algebra_sum` z redukcją równoległą (shared memory + tree reduction + atomicAdd)
  - [x] 8.2 Zaimplementować kernel `algebra_rowwise_sum` z redukcją per wiersz
  - [x] 8.3 Zaimplementować kernel `algebra_min` z redukcją równoległą
  - [x] 8.4 Zaimplementować kernel `algebra_max` z redukcją równoległą
  - [x] 8.5 Zaimplementować kernel `algebra_max_coeff` zwracający indeks max elementu
  - [x] 8.6 Każdy kernel z host wrapperem i shared memory: `blockSize * sizeof(double)`
  - [ ]* 8.7 Napisać test właściwościowy dla kerneli redukcji (GPU vs CPU)
    - **Właściwość 3: Równoważność kerneli redukcji z implementacją CPU**
    - **Waliduje: Wymagania 5.1–5.5**
  - _Wymagania: 5.1–5.5_

- [x] 9. Implementacja cuda_algebra.cu — dot, forward/backward propagation, replicate
  - [x] 9.1 Zaimplementować kernel `algebra_dot` z shared memory tiling (TILE_SIZE=16), wzorzec 2D: blockDim(16,16), gridDim(ceil(N/16), ceil(M/16))
  - [x] 9.2 Zaimplementować kernel `algebra_forward_propagation` (W*X + b z bias dodawanym kolumnowo)
  - [x] 9.3 Zaimplementować kernel `algebra_backward_propagation` (gW, gb, dA_prev)
  - [x] 9.4 Zaimplementować kernel `algebra_replicate_matrix`
  - [ ]* 9.5 Napisać testy właściwościowe dla dot, forward, backward propagation
    - **Właściwość 4: Mnożenie macierzy — GPU vs CPU**
    - **Właściwość 5: Forward propagation — GPU vs CPU**
    - **Właściwość 6: Backward propagation — GPU vs CPU**
    - **Waliduje: Wymagania 6.1, 6.2, 6.3, 6.4**
  - _Wymagania: 6.1–6.4, 11.1, 11.2, 11.3_

- [x] 10. Implementacja cuda_algebra.cu — softmax, cross-entropy, optymalizatory, min_max
  - [x] 10.1 Zaimplementować kernel `algebra_softmax` (numerycznie stabilny: odejmowanie max kolumnowego, exp, dzielenie przez sumę)
  - [x] 10.2 Zaimplementować kernel `algebra_cross_entropy_loss`
  - [x] 10.3 Zaimplementować kernel `algebra_cross_entropy_derivative`
  - [x] 10.4 Zaimplementować kernel `algebra_adam_optimize` (momentum, RMSprop, bias correction, aktualizacja wag)
  - [x] 10.5 Zaimplementować kernel `algebra_adagrad_optimize`
  - [x] 10.6 Zaimplementować kernel `algebra_min_max` (normalizacja min-max kolumnowo)
  - [ ]* 10.7 Napisać testy właściwościowe dla softmax i optymalizatorów
    - **Właściwość 7: Softmax — GPU vs CPU**
    - **Właściwość 8: Optymalizatory — GPU vs CPU**
    - **Waliduje: Wymagania 7.1–7.6**
  - _Wymagania: 7.1–7.6_

- [x] 11. Implementacja cuda_matrix.cu
  - [x] 11.1 Utworzyć plik `src/cpp/modules/cuda_matrix.cu` z `#include "../memory_struct.h"`
  - [x] 11.2 Zaimplementować kernel `matrix_transpose` z shared memory tiling (16×17 tile dla unikania bank conflicts), wzorzec 2D
  - [x] 11.3 Zaimplementować kernel `matrix_set_zeros` (wzorzec 1D)
  - [x] 11.4 Zaimplementować kernel `matrix_set_random` z cuRAND lub prosty LCG per wątek (skalowanie parametrem)
  - [x] 11.5 Zaimplementować kernel `matrix_row` (kopiowanie wiersza)
  - [x] 11.6 Zaimplementować kernel `matrix_col` (kopiowanie kolumny)
  - [x] 11.7 Zaimplementować kernel `matrix_block` (kopiowanie bloku)
  - [x] 11.8 Zaimplementować kernel `matrix_set_max` (clamp z góry)
  - [x] 11.9 Zaimplementować kernel `matrix_set_min` (clamp z dołu)
  - [ ]* 11.10 Napisać testy właściwościowe dla operacji macierzowych
    - **Właściwość 9: Transpozycja — inwolucja**
    - **Właściwość 10: Operacje macierzowe — GPU vs CPU**
    - **Waliduje: Wymagania 8.1–8.8**
  - _Wymagania: 8.1–8.8, 11.1, 11.2, 11.3_

- [x] 12. Rozszerzenie compile.sh o kompilację CUDA
  - [x] 12.1 Dodać linie kompilacji nvcc: `nvcc -cubin -arch=sm_50 cuda_algebra.cu -o cuda_algebra.cubin -I..`
  - [x] 12.2 Dodać linię kompilacji nvcc: `nvcc -cubin -arch=sm_50 cuda_matrix.cu -o cuda_matrix.cubin -I..`
  - [x] 12.3 Zachować istniejącą kompilację CPU (algebra.cpp → algebra.so, matrix.cpp → matrix.so)
  - [x] 12.4 Zweryfikować, że compile.sh produkuje zarówno .so jak i .cubin
  - _Wymagania: 10.1–10.4_

- [x] 13. Checkpoint końcowy
  - Uruchomić compile.sh — zweryfikować generację cuda_algebra.cubin i cuda_matrix.cubin
  - Upewnić się, że projekt Node.js się kompiluje i testy przechodzą
  - Zapytać użytkownika w razie pytań

## Notes

- Zadania oznaczone `*` są opcjonalne (testy właściwościowe) i mogą być pominięte dla szybszego MVP
- Zależności: Zadania 7-11 wymagają ukończenia zadania 5 (launch kernel)
- Zadania 4-5 wymagają ukończenia zadania 3 (pamięć GPU)
- Zadanie 3 wymaga ukończenia zadania 1 (inicjalizacja CUDA)
- Wszystkie testy właściwościowe wymagają działającego GPU i skompilowanych .cubin
- Tolerancja porównań GPU vs CPU: 1e-10 (element-wise), 1e-8 (operacje macierzowe)
