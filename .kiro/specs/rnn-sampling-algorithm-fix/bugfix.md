# Bugfix Requirements Document

## Introduction

Metoda `sample()` w klasie `NetworkRNN` zawiera błędy w implementacji algorytmu generowania tekstu przez rekurencyjną sieć neuronową (RNN). Obecnie kod próbuje wywołać nieistniejącą metodę `maxCoeff()` na obiekcie `CalcMatrix2D`, co powoduje błąd wykonania `TypeError: p.maxCoeff is not a function`. Dodatkowo, nawet gdyby ta metoda istniała, algorytm nie implementuje poprawnego probabilistycznego samplowania z rozkładu softmax ani nie aktualizuje wektora wejściowego `x` w pętli generowania.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN metoda `sample()` jest wywoływana THEN system próbuje wywołać `p.maxCoeff()` na obiekcie `CalcMatrix2D` i wyrzuca błąd `TypeError: p.maxCoeff is not a function`

1.2 WHEN wektor prawdopodobieństw `p` jest obliczony po softmax THEN system próbuje użyć deterministycznego wyboru (`maxCoeff`) zamiast probabilistycznego samplowania z rozkładu

1.3 WHEN znak jest wygenerowany w iteracji pętli THEN system nie aktualizuje wektora wejściowego `x` na one-hot encoding wybranego znaku dla następnej iteracji

### Expected Behavior (Correct)

2.1 WHEN metoda `sample()` jest wywoływana THEN system SHALL wykonać się bez błędów wykonania i zwrócić wygenerowany ciąg znaków

2.2 WHEN wektor prawdopodobieństw `p` jest obliczony po softmax THEN system SHALL wylosować indeks znaku probabilistycznie zgodnie z rozkładem prawdopodobieństwa używając `maxCoeff()` z `Calc.instance` lub implementując samplowanie multinomialne

2.3 WHEN znak jest wygenerowany w iteracji pętli THEN system SHALL zaktualizować wektor wejściowy `x` na one-hot encoding wybranego indeksu znaku (wartość 1 na pozycji wybranego indeksu, 0 na pozostałych)

2.4 WHEN następna iteracja pętli jest wykonywana THEN system SHALL użyć zaktualizowanego wektora `x` oraz aktualnego ukrytego stanu `a` jako wejścia

### Unchanged Behavior (Regression Prevention)

3.1 WHEN metoda `forward()` jest wywoływana THEN system SHALL CONTINUE TO poprawnie propagować dane przez warstwy sieci bez zmian

3.2 WHEN metoda `backward()` jest wywoływana THEN system SHALL CONTINUE TO poprawnie propagować błąd wstecz przez warstwy sieci bez zmian

3.3 WHEN metoda `save()` jest wywoływana THEN system SHALL CONTINUE TO poprawnie zapisywać wagi sieci do pliku JSON bez zmian

3.4 WHEN trening RNN jest wykonywany (forward + backward + aktualizacja wag) THEN system SHALL CONTINUE TO poprawnie aktualizować wagi sieci bez zmian

3.5 WHEN metoda `sample()` jest wywoływana z parametrem `maxSize` THEN system SHALL CONTINUE TO generować ciąg znaków o maksymalnej długości `maxSize`

3.6 WHEN metoda `sample()` inicjalizuje ukryty stan `a` THEN system SHALL CONTINUE TO używać losowej inicjalizacji stanu ukrytego

## Bug Condition Analysis

### Bug Condition Function

Warunek błędu dotyczy sytuacji, gdy metoda `sample()` próbuje wygenerować tekst:

```pascal
FUNCTION isBugCondition(X)
  INPUT: X of type SampleInvocation (wywołanie metody sample)
  OUTPUT: boolean
  
  // Błąd występuje zawsze przy każdym wywołaniu sample()
  RETURN true
END FUNCTION
```

Wszystkie wywołania `sample()` są objęte warunkiem błędu, ponieważ:
1. Kod zawiera wywołanie nieistniejącej metody `p.maxCoeff()`
2. Brak aktualizacji wektora `x` w pętli
3. Brak probabilistycznego samplowania

### Property Specification

**Property: Fix Checking - Poprawne probabilistyczne samplowanie**

```pascal
// Właściwość 1: Wykonanie bez błędów
FOR ALL X WHERE isBugCondition(X) DO
  result ← sample'(X.inputDataset, X.maxSize)
  ASSERT no_runtime_error(result) AND is_string(result)
END FOR

// Właściwość 2: Probabilistyczne samplowanie z rozkładu
FOR ALL X WHERE isBugCondition(X) DO
  // W każdej iteracji pętli generowania:
  p ← softmax(z_y)  // wektor prawdopodobieństw
  idx ← sample_from_distribution(p)  // losowanie z rozkładu, nie deterministyczny max
  ASSERT idx is sampled according to probabilities in p
END FOR

// Właściwość 3: Aktualizacja wektora wejściowego
FOR ALL X WHERE isBugCondition(X) DO
  // Po wyborze indeksu idx:
  x_new ← one_hot_vector(idx, vocabulary_size)
  ASSERT x_new[idx] = 1 AND sum(x_new) = 1
  ASSERT x_new is used in next iteration
END FOR
```

**Preservation Goal - Zachowanie istniejącej funkcjonalności**

```pascal
// Property: Preservation Checking
FOR ALL operations NOT related to sample() DO
  ASSERT NetworkRNN'(operation) = NetworkRNN(operation)
END FOR

// Konkretnie:
ASSERT forward'(X) = forward(X)
ASSERT backward'(X, sigma) = backward(X, sigma)
ASSERT save'(path) = save(path)
```

### Kluczowe Definicje

- **F**: Oryginalna funkcja `sample()` - kod przed poprawką (z błędem `maxCoeff`)
- **F'**: Poprawiona funkcja `sample()` - kod po wprowadzeniu poprawki
- **isBugCondition(X)**: Wszystkie wywołania `sample()` (warunek zawsze prawdziwy dla tej metody)
- **Counterexample**: `network.sample(inputDataset, 50)` → `TypeError: p.maxCoeff is not a function`

### Wymagania Implementacyjne

Poprawna implementacja powinna:

1. **Użyć dostępnego API**: `maxCoeff()` z `Calc.instance` lub zaimplementować samplowanie multinomialne
2. **Pobrać wektor prawdopodobieństw**: `const probs = p.get()` zwraca Float64Array
3. **Zaimplementować samplowanie**:
   - Obliczyć skumulowane prawdopodobieństwa (CDF)
   - Wylosować liczbę z przedziału [0, 1)
   - Znaleźć indeks, gdzie losowa wartość mieści się w CDF
4. **Zaktualizować wektor x**:
   ```typescript
   x = Calc.instance((calc) => {
     const newX = new CalcMatrix2D(inputDataset.getCharsLength(), 1).allocate();
     calc.setZeros(newX);
     newX.set([...Array(idx).fill(0), 1, ...Array(inputDataset.getCharsLength() - idx - 1).fill(0)]);
     return newX;
   });
   ```
5. **Zaktualizować ukryty stan a**: Stan `a` jest już aktualizowany poprawnie w każdej iteracji
