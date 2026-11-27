# Dokument Wymagań

## Wprowadzenie

Funkcjonalność backendu CUDA dla projektu impulse-ml. Celem jest dodanie pełnego wsparcia GPU poprzez implementację kerneli CUDA (`.cu`) odpowiadających wszystkim operacjom CPU (algebra + matrix), aktywację zakomentowanego kodu CUDA Driver API w warstwie natywnej oraz rozszerzenie skryptu kompilacji o kompilację `.cu` → `.cubin`.

## Słownik

- **CUDA_Backend**: Moduł odpowiedzialny za wykonywanie operacji matematycznych na GPU za pośrednictwem kerneli CUDA
- **Kernel**: Funkcja CUDA uruchamiana na GPU (oznaczona `__global__`)
- **Host_Wrapper**: Funkcja opakowująca kernel CUDA, zgodna z interfejsem `void fn(MEMORY * inputs, MEMORY * outputs)`, zarządzająca transferem danych i uruchamianiem kernela
- **MEMORY**: Struktura danych `{ double * memory; int rows; int cols; int depth; }` używana jako interfejs wejścia/wyjścia operacji
- **Cubin**: Skompilowany plik binarny CUDA (`.cubin`) ładowany przez CUDA Driver API
- **Native_Layer**: Warstwa C++ Node.js addon odpowiedzialna za zarządzanie urządzeniem GPU, pamięcią i modułami (pliki native_device, native_memory, native_module, native_function)
- **Compile_Script**: Skrypt shell (`compile.sh`) odpowiedzialny za kompilację modułów do bibliotek współdzielonych i plików cubin
- **Thread_Block_Config**: Konfiguracja wymiarów wątków i bloków CUDA dostosowana do rozmiaru danych wejściowych

## Wymagania

### Wymaganie 1: Aktywacja CUDA Driver API w warstwie natywnej

**User Story:** Jako deweloper, chcę aktywować zakomentowany kod CUDA Driver API w warstwie natywnej, aby system mógł komunikować się z GPU.

#### Kryteria Akceptacji

1. WHEN system jest inicjalizowany, THE Native_Layer SHALL wywołać `cuInit(0)` w funkcji `Addon::Initialize`
2. WHEN użytkownik tworzy GPUDevice, THE Native_Layer SHALL wywołać `cuDeviceGet` z podanym identyfikatorem urządzenia i zwrócić prawidłowy obiekt urządzenia
3. WHEN użytkownik żąda informacji o urządzeniu GPU, THE Native_Layer SHALL zwrócić nazwę urządzenia, compute capability i całkowitą pamięć przez odpowiednie wywołania CUDA Driver API
4. WHEN użytkownik wywołuje `cudaDriverVersion`, THE Native_Layer SHALL zwrócić wersję sterownika CUDA z `cuDriverGetVersion`
5. WHEN użytkownik wywołuje `cudaDeviceCount`, THE Native_Layer SHALL zwrócić liczbę dostępnych urządzeń GPU z `cuDeviceGetCount`

### Wymaganie 2: Zarządzanie pamięcią GPU

**User Story:** Jako deweloper, chcę alokować, zapisywać, odczytywać i zwalniać pamięć GPU, aby kernele CUDA mogły operować na danych w pamięci urządzenia.

#### Kryteria Akceptacji

1. WHEN użytkownik alokuje pamięć GPU o rozmiarze N elementów double, THE Native_Layer SHALL wywołać `cuMemAlloc` z rozmiarem `N * sizeof(double)` i przechować wskaźnik `CUdeviceptr`
2. WHEN użytkownik ustawia dane w pamięci GPU, THE Native_Layer SHALL skopiować dane z hosta na urządzenie za pomocą `cuMemcpyHtoD`
3. WHEN użytkownik ustawia dane asynchronicznie, THE Native_Layer SHALL skopiować dane za pomocą `cuMemcpyHtoDAsync`
4. WHEN użytkownik odczytuje dane z pamięci GPU, THE Native_Layer SHALL skopiować dane z urządzenia na hosta za pomocą `cuMemcpyDtoH`
5. WHEN użytkownik odczytuje dane asynchronicznie, THE Native_Layer SHALL skopiować dane za pomocą `cuMemcpyDtoHAsync`
6. WHEN użytkownik zwalnia pamięć GPU, THE Native_Layer SHALL wywołać `cuMemFree` i wyzerować wskaźnik urządzenia
7. IF operacja pamięci GPU zakończy się błędem, THEN THE Native_Layer SHALL zalogować komunikat błędu i nie dopuścić do wycieku pamięci

### Wymaganie 3: Ładowanie modułów CUDA i uruchamianie funkcji

**User Story:** Jako deweloper, chcę ładować skompilowane pliki `.cubin` i uruchamiać z nich funkcje, aby system mógł wykonywać kernele GPU.

#### Kryteria Akceptacji

1. WHEN użytkownik ładuje moduł GPU, THE Native_Layer SHALL załadować plik `.cubin` za pomocą `cuModuleLoad` zamiast `dlopen`
2. WHEN użytkownik żąda funkcji z modułu GPU, THE Native_Layer SHALL uzyskać wskaźnik do funkcji za pomocą `cuModuleGetFunction`
3. WHEN użytkownik wywołuje funkcję GPU, THE Native_Layer SHALL uruchomić kernel za pomocą `cuLaunchKernel` z odpowiednią konfiguracją bloków i wątków
4. WHEN moduł jest ładowany dla urządzenia GPU, THE Native_Layer SHALL rozróżniać ścieżki `.cubin` od `.so` na podstawie flagi `_isGPU` urządzenia

### Wymaganie 4: Kernele CUDA dla operacji algebraicznych element-wise

**User Story:** Jako deweloper, chcę mieć kernele CUDA dla operacji element-wise (pow, log, minus_one, multiply, subtract, add, divide, sqrt, tanh, logistic, relu, leaky_relu), aby te operacje wykonywały się na GPU.

#### Kryteria Akceptacji

1. THE CUDA_Backend SHALL implementować kernel `algebra_pow` operujący na każdym elemencie macierzy, podnoszący go do zadanej potęgi
2. THE CUDA_Backend SHALL implementować kernel `algebra_log` obliczający logarytm naturalny każdego elementu macierzy wejściowej i zapisujący wynik do macierzy wyjściowej
3. THE CUDA_Backend SHALL implementować kernel `algebra_minus_one` obliczający `1.0 - x` dla każdego elementu
4. THE CUDA_Backend SHALL implementować kernel `algebra_multiply` wykonujący mnożenie element-wise dwóch macierzy
5. THE CUDA_Backend SHALL implementować kernel `algebra_multiply_number` mnożący każdy element macierzy przez skalar
6. THE CUDA_Backend SHALL implementować kernel `algebra_subtract` odejmujący elementy dwóch macierzy element-wise
7. THE CUDA_Backend SHALL implementować kernel `algebra_divide_number` dzielący każdy element macierzy przez skalar
8. THE CUDA_Backend SHALL implementować kernel `algebra_divide_matrix` dzielący elementy dwóch macierzy element-wise
9. THE CUDA_Backend SHALL implementować kernel `algebra_add_matrix` dodający elementy dwóch macierzy element-wise
10. THE CUDA_Backend SHALL implementować kernel `algebra_add_number` dodający skalar do każdego elementu macierzy
11. THE CUDA_Backend SHALL implementować kernel `algebra_sqrt` obliczający `sqrt(x + epsilon)` dla każdego elementu
12. THE CUDA_Backend SHALL implementować kernel `algebra_logistic_forward_propagation` obliczający `1 / (1 + exp(-x))` dla każdego elementu
13. THE CUDA_Backend SHALL implementować kernel `algebra_logistic_backward_propagation` obliczający pochodną sigmoidy `a * (1 - a)` dla każdego elementu
14. THE CUDA_Backend SHALL implementować kernel `algebra_tanh` obliczający tangens hiperboliczny każdego elementu
15. THE CUDA_Backend SHALL implementować kernel `algebra_tanh_derivative` obliczający `1 - tanh(x)^2` dla każdego elementu
16. THE CUDA_Backend SHALL implementować kernel `algebra_reluBackpropagation` zwracający 1.0 dla elementów > 0, inaczej 0.0
17. THE CUDA_Backend SHALL implementować kernel `algebra_leaky_relu` obliczający `x > 0 ? x : alpha * x`
18. THE CUDA_Backend SHALL implementować kernel `algebra_leaky_reluBackpropagation` obliczający `x > 0 ? 1.0 : alpha`
19. THE CUDA_Backend SHALL implementować kernel `algebra_conjugate` obliczający sprzężenie macierzy (dla wartości rzeczywistych: kopię)
20. THE CUDA_Backend SHALL implementować kernel `algebra_log_minus_one` obliczający `log(1.0 - x)` dla każdego elementu
21. THE CUDA_Backend SHALL implementować kernel `algebra_fraction` obliczający `num / x` dla każdego elementu

### Wymaganie 5: Kernele CUDA dla operacji redukcji i agregacji

**User Story:** Jako deweloper, chcę mieć kernele CUDA dla operacji redukcji (sum, rowwise_sum, min, max, max_coeff), aby mogły być wykonywane na GPU.

#### Kryteria Akceptacji

1. THE CUDA_Backend SHALL implementować kernel `algebra_sum` obliczający sumę wszystkich elementów macierzy z użyciem redukcji równoległej
2. THE CUDA_Backend SHALL implementować kernel `algebra_rowwise_sum` obliczający sumę elementów w każdym wierszu macierzy
3. THE CUDA_Backend SHALL implementować kernel `algebra_min` zwracający minimalną wartość w macierzy
4. THE CUDA_Backend SHALL implementować kernel `algebra_max` zwracający maksymalną wartość w macierzy
5. THE CUDA_Backend SHALL implementować kernel `algebra_max_coeff` zwracający indeks elementu o maksymalnej wartości w wektorze

### Wymaganie 6: Kernele CUDA dla mnożenia macierzy i operacji propagacji

**User Story:** Jako deweloper, chcę mieć kernele CUDA dla mnożenia macierzy (dot) i operacji propagacji (forward/backward), aby te kosztowne operacje korzystały z równoległości GPU.

#### Kryteria Akceptacji

1. THE CUDA_Backend SHALL implementować kernel `algebra_dot` wykonujący mnożenie macierzy z użyciem pamięci współdzielonej (shared memory) dla optymalnej wydajności
2. THE CUDA_Backend SHALL implementować kernel `algebra_forward_propagation` obliczający `W * X + b` (bias dodawany kolumnowo) na GPU
3. THE CUDA_Backend SHALL implementować kernel `algebra_backward_propagation` obliczający gradienty `gW`, `gb` i `dA_prev` na GPU
4. THE CUDA_Backend SHALL implementować kernel `algebra_replicate_matrix` replikujący macierz określoną liczbę razy w wierszach i kolumnach

### Wymaganie 7: Kernele CUDA dla softmax, cross-entropy i optymalizatorów

**User Story:** Jako deweloper, chcę mieć kernele CUDA dla softmax, cross-entropy i optymalizatorów (Adam, Adagrad), aby pełen cykl treningu sieci neuronowej mógł działać na GPU.

#### Kryteria Akceptacji

1. THE CUDA_Backend SHALL implementować kernel `algebra_softmax` obliczający softmax kolumnowo z numerycznie stabilną implementacją (odejmowanie max)
2. THE CUDA_Backend SHALL implementować kernel `algebra_cross_entropy_loss` obliczający koszt cross-entropy
3. THE CUDA_Backend SHALL implementować kernel `algebra_cross_entropy_derivative` obliczający pochodną cross-entropy
4. THE CUDA_Backend SHALL implementować kernel `algebra_adam_optimize` wykonujący pełny krok optymalizacji Adam (momentum, RMSprop, bias correction, aktualizacja wag)
5. THE CUDA_Backend SHALL implementować kernel `algebra_adagrad_optimize` wykonujący krok optymalizacji Adagrad
6. THE CUDA_Backend SHALL implementować kernel `algebra_min_max` wykonujący normalizację min-max kolumnowo

### Wymaganie 8: Kernele CUDA dla operacji macierzowych

**User Story:** Jako deweloper, chcę mieć kernele CUDA dla operacji macierzowych (transpose, set_zeros, set_random, row, col, block, set_max, set_min), aby pełen zestaw operacji macierzowych był dostępny na GPU.

#### Kryteria Akceptacji

1. THE CUDA_Backend SHALL implementować kernel `matrix_transpose` wykonujący transpozycję macierzy z użyciem pamięci współdzielonej
2. THE CUDA_Backend SHALL implementować kernel `matrix_set_zeros` zerujący wszystkie elementy macierzy
3. THE CUDA_Backend SHALL implementować kernel `matrix_set_random` wypełniający macierz losowymi wartościami skalowanymi parametrem
4. THE CUDA_Backend SHALL implementować kernel `matrix_row` kopiujący wybrany wiersz macierzy do bufora wyjściowego
5. THE CUDA_Backend SHALL implementować kernel `matrix_col` kopiujący wybraną kolumnę macierzy do bufora wyjściowego
6. THE CUDA_Backend SHALL implementować kernel `matrix_block` kopiujący blok macierzy (startRow, startCol, blockRows, blockCols) do bufora wyjściowego
7. THE CUDA_Backend SHALL implementować kernel `matrix_set_max` ograniczający wartości macierzy z góry (clamp do podanej wartości maksymalnej)
8. THE CUDA_Backend SHALL implementować kernel `matrix_set_min` ograniczający wartości macierzy z dołu (clamp do podanej wartości minimalnej)

### Wymaganie 9: Interfejs Host Wrapper zgodny z CPU

**User Story:** Jako deweloper, chcę aby każdy kernel CUDA posiadał funkcję opakowującą (host wrapper) o identycznym interfejsie jak operacje CPU, aby przełączanie między backendem CPU i GPU było przezroczyste.

#### Kryteria Akceptacji

1. THE Host_Wrapper SHALL eksponować każdą operację CUDA jako funkcję `extern "C" void fn(MEMORY * inputs, MEMORY * outputs)`
2. THE Host_Wrapper SHALL obliczać optymalną konfigurację bloków i wątków na podstawie rozmiaru danych wejściowych
3. WHEN rozmiar danych jest mniejszy niż 256, THE Thread_Block_Config SHALL używać jednego bloku z liczbą wątków równą rozmiarowi danych
4. WHEN rozmiar danych jest większy lub równy 256, THE Thread_Block_Config SHALL używać 256 wątków na blok i `ceil(N/256)` bloków
5. THE Host_Wrapper SHALL operować na wskaźnikach `double *` ze struktury MEMORY, przekazując je bezpośrednio do kerneli (zakładając, że pamięć jest już na GPU)
6. THE CUDA_Backend SHALL używać typu `double` (float64) we wszystkich operacjach, zgodnie z typem danych projektu

### Wymaganie 10: Rozszerzenie skryptu kompilacji

**User Story:** Jako deweloper, chcę aby skrypt kompilacji obsługiwał kompilację plików `.cu` do `.cubin`, abym mógł budować moduły CUDA.

#### Kryteria Akceptacji

1. WHEN skrypt kompilacji jest uruchamiany, THE Compile_Script SHALL kompilować pliki `.cu` za pomocą `nvcc` z flagami `-cubin`, `-arch=sm_50` i obsługą double precision
2. WHEN plik `.cu` zawiera zależność od `memory_struct.h`, THE Compile_Script SHALL przekazać odpowiednie ścieżki include do `nvcc`
3. THE Compile_Script SHALL generować pliki `.cubin` w tym samym katalogu co pliki źródłowe `.cu`
4. THE Compile_Script SHALL zachować istniejącą kompilację CPU (`.cpp` → `.so`) bez zmian

### Wymaganie 11: Konfiguracja wątków dla operacji 2D

**User Story:** Jako deweloper, chcę aby operacje macierzowe 2D (dot, transpose, forward_propagation) używały dwuwymiarowej konfiguracji bloków i wątków, aby optymalnie wykorzystać architekturę GPU.

#### Kryteria Akceptacji

1. WHEN operacja wymaga przetwarzania 2D (mnożenie macierzy, transpozycja), THE Thread_Block_Config SHALL używać bloków 16x16 wątków
2. WHEN operacja wymaga przetwarzania 2D, THE Thread_Block_Config SHALL obliczać siatki bloków jako `ceil(cols/16) x ceil(rows/16)`
3. WHEN indeks wątku wykracza poza wymiary macierzy, THE Kernel SHALL sprawdzić granice i nie wykonywać operacji zapisu
