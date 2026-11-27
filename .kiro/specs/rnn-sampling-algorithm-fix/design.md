# RNN Sampling Algorithm Fix - Bugfix Design

## Overview

The `sample()` method in the `NetworkRNN` class contains a critical bug that prevents probabilistic text generation from functioning correctly. The method attempts to call a non-existent `maxCoeff()` method on a `CalcMatrix2D` object, causing a runtime `TypeError`. Even if this call were corrected, the algorithm would still fail to implement proper probabilistic sampling from the softmax distribution and does not update the input vector `x` with one-hot encoding in the generation loop.

The fix will implement correct probabilistic sampling using either the `maxCoeff()` method from `Calc.instance` (which returns the index of the maximum value, not suitable for sampling) or by implementing multinomial sampling directly in TypeScript. The solution will also ensure the input vector `x` is updated with one-hot encoding of the sampled character index after each iteration.

## Glossary

- **Bug_Condition (C)**: The condition that triggers the bug - any invocation of the `sample()` method on a `NetworkRNN` instance
- **Property (P)**: The desired behavior when sampling - the method should execute without errors and generate text by probabilistically sampling from softmax distributions
- **Preservation**: Existing RNN functionality (forward propagation, backpropagation, weight saving, training) that must remain unchanged by the fix
- **sample()**: The method in `src/typescript/Network/NetworkRNN.ts` that generates text sequences by repeatedly sampling from the RNN's output distribution
- **Softmax Distribution**: The probability distribution over characters computed by applying the softmax activation function to the output logits `z_y`
- **One-Hot Encoding**: A vector representation where all elements are 0 except for a single element at the sampled character index, which is set to 1
- **Multinomial Sampling**: The process of selecting an index from a discrete probability distribution, where each index is chosen with probability proportional to its weight in the distribution
- **Calc.instance**: The GPU-accelerated computation API provided by the library for matrix operations
- **maxCoeff()**: A method in the `Calc.instance` API that returns the index of the maximum coefficient in a matrix - not suitable for probabilistic sampling as it is deterministic

## Bug Details

### Bug Condition

The bug manifests when the `sample()` method attempts to generate text from a trained RNN. The method calls `p.maxCoeff()` directly on a `CalcMatrix2D` object returned from the softmax operation, but `CalcMatrix2D` instances do not have a `maxCoeff()` method. Additionally, even if `maxCoeff()` from `Calc.instance` were used correctly, it would return the index of the maximum probability (greedy selection) rather than sampling probabilistically. Finally, the input vector `x` is never updated in the generation loop, causing the same initial input to be used repeatedly.

**Formal Specification:**
```
FUNCTION isBugCondition(input)
  INPUT: input of type SampleInvocation (call to sample() method)
  OUTPUT: boolean
  
  RETURN true  // Bug occurs on every invocation of sample()
         // Reason 1: p.maxCoeff() does not exist on CalcMatrix2D
         // Reason 2: Even if corrected, maxCoeff returns max index (deterministic), not probabilistic sample
         // Reason 3: Input vector x is not updated with one-hot encoding in loop
END FUNCTION
```

### Examples

- **Example 1**: Calling `network.sample(inputDataset, 50)` throws `TypeError: p.maxCoeff is not a function` at the line `const char = inputDataset.getChars()[p.maxCoeff().get()[0]];`
- **Example 2**: If the code were corrected to use `Calc.instance` properly with `maxCoeff`, it would always select the highest probability character deterministically (greedy decoding) instead of sampling probabilistically, resulting in repetitive and non-diverse text generation
- **Example 3**: Since `x` is never updated in the loop, even if sampling worked, the network would receive the same input (zero vector) for every character generation step, causing incorrect and non-sequential predictions
- **Edge Case**: When `maxSize` is set to a large value (e.g., 1000), the bug prevents any text from being generated at all due to the immediate runtime error

## Expected Behavior

### Preservation Requirements

**Unchanged Behaviors:**
- Forward propagation through RNN layers must continue to work exactly as before
- Backward propagation and gradient computation must remain unchanged
- Weight serialization via `save()` method must continue to work correctly
- Training loop (forward + backward + weight updates) must function identically
- Random initialization of hidden state `a` at the start of `sample()` must remain unchanged
- The `maxSize` parameter limiting generation length must continue to work as specified

**Scope:**
All operations that do NOT involve the `sample()` method should be completely unaffected by this fix. This includes:
- All training operations (forward, backward, weight updates)
- Network saving and loading
- Layer initialization and configuration
- All other methods in `NetworkRNN` and related classes

## Hypothesized Root Cause

Based on the bug description and code analysis, the root causes are:

1. **Incorrect Method Call**: The code calls `p.maxCoeff()` directly on the `CalcMatrix2D` object returned from `softmax()`, but `CalcMatrix2D` instances do not expose instance methods - all operations must go through `Calc.instance()`. The `maxCoeff()` method is only available within the `Calc.instance()` callback scope.

2. **Deterministic Selection Instead of Probabilistic Sampling**: Even if `maxCoeff()` from `Calc.instance` were used correctly, it returns the index of the maximum coefficient, which implements greedy decoding rather than probabilistic sampling. This would produce deterministic, repetitive outputs instead of diverse text generation.

3. **Missing Input Vector Update**: The input vector `x` is initialized once before the loop but never updated with the one-hot encoding of the sampled character. Without this update, the network cannot condition its next prediction on the previously generated character, breaking the sequential generation process.

4. **Lack of Multinomial Sampling Implementation**: The codebase does not provide a built-in multinomial sampling function in the `Calc` API, requiring implementation of cumulative distribution function (CDF) based sampling in TypeScript.

## Correctness Properties

Property 1: Bug Condition - Probabilistic Text Generation

_For any_ invocation of the `sample()` method on a trained `NetworkRNN` instance with valid `DatasetVocabulary` and `maxSize` parameters, the fixed method SHALL execute without runtime errors, SHALL probabilistically sample character indices from the softmax probability distribution at each generation step (not deterministically select the maximum), and SHALL return a generated text string of length up to `maxSize`.

**Validates: Requirements 2.1, 2.2, 2.3, 2.4**

Property 2: Preservation - Existing RNN Functionality

_For any_ operation that is NOT the `sample()` method (forward propagation, backward propagation, weight saving, training operations), the fixed code SHALL produce exactly the same behavior as the original code, preserving all existing RNN training and inference functionality.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 3.6**

## Fix Implementation

### Changes Required

Assuming our root cause analysis is correct:

**File**: `src/typescript/Network/NetworkRNN.ts`

**Function**: `sample(inputDataset: DatasetVocabulary, maxSize = 50)`

**Specific Changes**:

1. **Implement Multinomial Sampling Function**: Create a helper function (either as a private method or inline function) that performs multinomial sampling from a probability distribution:
   - Accept a `Float64Array` of probabilities
   - Compute cumulative distribution function (CDF)
   - Generate a random number in [0, 1)
   - Find the index where the random number falls within the CDF
   - Return the sampled index

2. **Extract Probabilities from CalcMatrix2D**: After computing `softmax(z_y)`, use `p.get()` to extract the underlying `Float64Array` containing the probability values:
   ```typescript
   const p = softmax(z_y);
   const probs = p.get();  // Float64Array
   ```

3. **Sample Character Index**: Call the multinomial sampling function with the extracted probabilities to get the character index:
   ```typescript
   const idx = sampleMultinomial(probs);
   const char = inputDataset.getChars()[idx];
   ```

4. **Update Input Vector x with One-Hot Encoding**: After sampling the character index, create a new `CalcMatrix2D` for `x` with one-hot encoding:
   ```typescript
   x = Calc.instance((calc) => {
     const newX = new CalcMatrix2D(inputDataset.getCharsLength(), 1).allocate();
     calc.setZeros(newX);
     const oneHot = new Array(inputDataset.getCharsLength()).fill(0);
     oneHot[idx] = 1;
     newX.set(oneHot);
     return newX;
   });
   ```

5. **Ensure Hidden State Continuity**: The hidden state `a` is already correctly updated in each iteration within the `Calc.instance` scope and should continue to be used in subsequent iterations (this is already working correctly).

6. **Move Character Accumulation Outside Calc.instance**: The `generated` string accumulation and `count` increment should happen outside the `Calc.instance` callback to ensure proper loop control.

### Alternative Implementation Approaches

**Approach A: Pure TypeScript Implementation (Recommended)**
- Implement multinomial sampling directly in TypeScript using `Math.random()`
- Extract probabilities using `p.get()` after softmax
- Provides full control and debugging capability
- No GPU operations needed for the sampling step itself

**Approach B: Use Calc.instance maxCoeff for Greedy Sampling (Not Recommended)**
- Could use `maxCoeff()` from `Calc.instance` for deterministic greedy decoding
- Simpler but produces lower quality, repetitive text
- Does not match the expected probabilistic behavior

**Recommended**: Approach A provides correct probabilistic sampling behavior as expected from RNN text generation.

## Testing Strategy

### Validation Approach

The testing strategy follows a two-phase approach: first, surface counterexamples that demonstrate the bug on unfixed code, then verify the fix works correctly and preserves existing behavior.

### Exploratory Bug Condition Checking

**Goal**: Surface counterexamples that demonstrate the bug BEFORE implementing the fix. Confirm or refute the root cause analysis. If we refute, we will need to re-hypothesize.

**Test Plan**: Write tests that call the `sample()` method on a trained RNN and attempt to capture the runtime error. Run these tests on the UNFIXED code to observe the `TypeError` and understand the exact failure point.

**Test Cases**:
1. **Basic Sample Call Test**: Call `network.sample(inputDataset, 50)` on a trained network (will fail on unfixed code with `TypeError: p.maxCoeff is not a function`)
2. **Short Generation Test**: Call `network.sample(inputDataset, 10)` to test with small generation length (will fail with same error)
3. **Edge Case - Single Character**: Call `network.sample(inputDataset, 1)` to test minimal generation (will fail with same error)
4. **Large Generation Test**: Call `network.sample(inputDataset, 500)` to test longer sequences (will fail immediately before any generation)

**Expected Counterexamples**:
- Runtime error: `TypeError: p.maxCoeff is not a function` at line attempting `p.maxCoeff().get()[0]`
- Possible causes confirmed: `CalcMatrix2D` does not have `maxCoeff()` as an instance method, missing input vector update, lack of probabilistic sampling

### Fix Checking

**Goal**: Verify that for all inputs where the bug condition holds (all `sample()` invocations), the fixed function produces the expected behavior.

**Pseudocode:**
```
FOR ALL input WHERE isBugCondition(input) DO
  result := sample_fixed(input.inputDataset, input.maxSize)
  ASSERT no_runtime_error(result)
  ASSERT is_string(result)
  ASSERT result.length <= input.maxSize
  ASSERT all_characters_in_vocabulary(result, input.inputDataset)
  ASSERT probabilistic_distribution_followed(result)  // Statistical test over multiple runs
END FOR
```

### Preservation Checking

**Goal**: Verify that for all operations where the bug condition does NOT hold (all non-`sample()` operations), the fixed code produces the same result as the original code.

**Pseudocode:**
```
FOR ALL operation WHERE NOT involves_sample_method(operation) DO
  ASSERT NetworkRNN_original(operation) = NetworkRNN_fixed(operation)
END FOR
```

**Testing Approach**: Property-based testing is recommended for preservation checking because:
- It generates many test cases automatically across different network configurations and inputs
- It catches edge cases that manual unit tests might miss (different layer sizes, vocabulary sizes, sequence lengths)
- It provides strong guarantees that training behavior is unchanged for all scenarios

**Test Plan**: Observe behavior on UNFIXED code first for forward propagation, backward propagation, weight updates, and saving, then write property-based tests capturing that exact behavior and verify it continues after the fix.

**Test Cases**:
1. **Forward Propagation Preservation**: Train a network on unfixed code, record forward outputs for specific inputs, verify fixed code produces identical outputs
2. **Backward Propagation Preservation**: Record gradients computed during backpropagation on unfixed code, verify fixed code computes identical gradients
3. **Weight Update Preservation**: Perform training iterations on unfixed code, record weight values, verify fixed code produces identical weight updates
4. **Save/Load Preservation**: Save a network using unfixed code, verify fixed code produces identical JSON output

### Unit Tests

- Test the multinomial sampling function with known probability distributions and verify sampled indices follow the distribution (statistical test over many samples)
- Test that `sample()` executes without errors on a trained network
- Test that generated text contains only valid vocabulary characters
- Test that generation respects the `maxSize` parameter
- Test edge cases: single character generation, empty vocabulary handling (if applicable), very small and very large `maxSize` values

### Property-Based Tests

- Generate random RNN configurations (different hidden layer sizes, vocabulary sizes) and verify `sample()` works correctly for all
- Generate random probability distributions and verify multinomial sampling follows the distribution (chi-squared goodness of fit test)
- Verify that multiple calls to `sample()` produce different outputs (non-deterministic behavior) with high probability
- Test that the fix does not alter forward/backward propagation behavior across many random weight initializations and input sequences

### Integration Tests

- Train a simple RNN on a small dataset (e.g., subset of dinos.txt) and verify that `sample()` generates plausible character sequences
- Test the full training loop with periodic sampling (as in the dinos.js example) to ensure sampling does not interfere with training
- Verify that sampled text improves in quality as training progresses (qualitative assessment or perplexity measurement)
- Test that the generated sequences show appropriate character-level dependencies (e.g., common character bigrams appear, sequences resemble training data style)
