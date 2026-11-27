# Implementation Plan

## Overview

This task list follows the bugfix workflow for correcting mathematical errors in the RNN backpropagation implementation. The tasks are ordered to: (1) write exploration tests that expose the bugs on unfixed code, (2) write preservation tests that capture non-buggy behavior, (3) implement the fix with all 6 code changes, and (4) validate that tests now pass.

---

## Tasks

- [x] 1. Write bug condition exploration tests (BEFORE implementing fix)
  - **Property 1: Bug Condition** - BPTT Mathematical Correctness
  - **CRITICAL**: Write these tests BEFORE implementing the fix
  - **GOAL**: Surface counterexamples that demonstrate the four mathematical errors exist in unfixed code
  - **EXPECTED OUTCOME**: All 4 tests FAIL on unfixed code (this confirms the bugs exist)
  - Create test file: `src/typescript/Network/Layer/Backpropagation/__tests__/BackpropagationRNN.test.ts`
  - **Test 1.1: Output Gradient Error** - Test that dy = y[t] - target[t] without transpose
    - Setup: Create RNN with vocab_size=27, hidden_size=100
    - Input: y[t] = softmax([0.2, 0.3, 0.5]), target[t] = [0, 1, 0]^T
    - Manually calculate expected: dy = [0.2, -0.7, 0.5]^T
    - Run on UNFIXED code: expect gradient does NOT match (uses wrong transpose/operand order)
    - Document counterexample showing the incorrect gradient computation
  - **Test 1.2: Tanh Derivative Error** - Test that dtanh = da ⊙ (1 - a²)
    - Setup: Create RNN with hidden_size=3
    - Input: a[t] = [0.6, 0.4, -0.2]^T, da = [0.5, -0.3, 0.8]^T
    - Manually calculate expected: dtanh = [0.32, -0.252, 0.768]
    - Run on UNFIXED code: expect derivative does NOT match (applies tanhDerivative incorrectly)
    - Document counterexample showing incorrect derivative application
  - **Test 1.3: Input Weight Gradient Dimension Error** - Test that dWax requires transpose(input[t])
    - Setup: Create RNN with vocab_size=27, hidden_size=100
    - Input: dtanh shape (100×1), input[t] shape (27×1)
    - Expected dWax shape: (100×27)
    - Run on UNFIXED code: expect dimension mismatch error or wrong shape
    - Document counterexample showing dimension error
  - **Test 1.4: Gradient Clipping Timing Error** - Test that clipping occurs after accumulation
    - Setup: Create RNN with sequence length=5, inject gradients that accumulate to >5
    - Expected: Raw sum = 10 (2+2+2+2+2), clipped to 5 after accumulation
    - Run on UNFIXED code: expect premature clipping produces different result
    - Document counterexample showing incorrect gradient accumulation
  - Add helper functions: createTestRNN(), manualGradientCalculation(), assertMatrixEqual()
  - Run all tests and document failures
  - **Mark task complete when all 4 tests are written, run, and failures documented**
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 2.4_

- [x] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - Non-Gradient Computation Behavior
  - **IMPORTANT**: Follow observation-first methodology
  - **EXPECTED OUTCOME**: All preservation tests PASS on unfixed code (confirms baseline behavior)
  - Observe behavior on UNFIXED code for operations that should NOT change
  - **Test 2.1: Forward Pass Preservation** - Verify forward pass remains unchanged
    - Observe: Run forward pass on unfixed code with known inputs
    - Capture: aCache and yCache values for sequence of length 5
    - Write property-based test: For all valid input sequences, forward pass produces same aCache/yCache
    - Verify test PASSES on UNFIXED code
    - Property: ∀ input sequences, forwardPass(input) = expectedCachedStates
  - **Test 2.2: Gradient Initialization Preservation** - Verify zeros initialization
    - Observe: Check that unfixed code sets dWax, dWaa, dWya, dba, dby to zeros
    - Write property-based test: Before backward pass, all gradient matrices contain only zeros
    - Verify test PASSES on UNFIXED code
    - Property: ∀ RNN instances, beforeBackward → allGradients = zeros
  - **Test 2.3: Backward Iteration Order Preservation** - Verify t goes from T-1 to 0
    - Observe: Unfixed code iterates backwards through time
    - Write property-based test: Gradient computation order is [T-1, T-2, ..., 1, 0]
    - Verify test PASSES on UNFIXED code
    - Property: ∀ sequences, backwardPass iteration order = reversed(timeSteps)
  - **Test 2.4: Gradient Clipping Range Preservation** - Verify [-5, 5] range unchanged
    - Observe: Unfixed code clips to [-5, 5]
    - Write property-based test: For all gradient values, clipped result ∈ [-5, 5]
    - Inject test gradients with values outside [-5, 5]
    - Verify test PASSES on UNFIXED code (range is [-5, 5], not different values)
    - Property: ∀ gradients, clip(gradient) ∈ [-5, 5]
  - **Test 2.5: Weight Dimension Preservation** - Verify matrix shapes unchanged
    - Observe: Document Wax=(hidden×vocab), Waa=(hidden×hidden), Wya=(vocab×hidden)
    - Write property-based test: For all vocab_size and hidden_size, dimensions match formula
    - Verify test PASSES on UNFIXED code
    - Property: ∀ architectures, Wax.shape = (hidden, vocab) ∧ Waa.shape = (hidden, hidden) ∧ Wya.shape = (vocab, hidden)
  - Use fast-check library for property-based test generation
  - Run all preservation tests on UNFIXED code
  - **Mark task complete when all 5 tests are written, run, and passing on unfixed code**
  - _Requirements: 3.1, 3.2, 3.3, 3.4_

- [ ] 3. Fix RNN backpropagation mathematical errors

  - [x] 3.1 Implement Change 1: Fix output gradient computation (line 25)
    - File: `src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts`
    - Change: `const dy = subtract(layer.yCache[t], transpose(input[t]));`
    - To: `const dy = subtract(layer.yCache[t], input[t]);`
    - Rationale: Softmax cross-entropy gradient is dy = ŷ - y; both are column vectors, no transpose needed
    - Dimensions: (vocab_size × 1) - (vocab_size × 1) = (vocab_size × 1) ✓
    - _Bug_Condition: isBugCondition(OUTPUT_GRADIENT) where operation uses transpose(input) with reversed operand order_
    - _Expected_Behavior: dy[t] = y[t] - target[t] without transposition (Property 1 from design)_
    - _Preservation: Forward pass and other gradient computations remain unchanged (Requirements 3.1-3.4)_
    - _Requirements: 1.1, 2.1_

  - [ ] 3.2 Implement Change 2: Fix tanh derivative application (line 32)
    - File: `src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts`
    - Change: `const dza = tanhDerivative(da.multiply(layer.aCache[t + 1]));`
    - To:
      ```typescript
      const aSquared = multiply(layer.aCache[t + 1], layer.aCache[t + 1]);
      const oneMinusASquared = subtract(1, aSquared);
      const dtanh = multiply(da, oneMinusASquared);
      ```
    - Rationale: tanh'(z) = 1 - tanh²(z), so dtanh = da ⊙ (1 - a²) using element-wise multiplication
    - Dimensions: (hidden_size × 1) ⊙ (hidden_size × 1) = (hidden_size × 1) ✓
    - Note: Replace all subsequent references to `dza` with `dtanh` for clarity
    - _Bug_Condition: isBugCondition(ACTIVATION_GRADIENT) where derivative is applied after multiplication instead of element-wise (1 - a²)_
    - _Expected_Behavior: dtanh[t] = da[t] ⊙ (1 - a[t]²) using element-wise multiplication (Property 1 from design)_
    - _Preservation: Tanh activation function in forward pass remains unchanged (Requirement 3.1)_
    - _Requirements: 1.2, 2.2_

  - [x] 3.3 Implement Change 3: Fix input weight gradient computation (line 40)
    - File: `src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts`
    - Change: `layer.dWax.replace(add(dWax, dot(dza, input[t])));`
    - To: `layer.dWax.replace(add(dWax, dot(dtanh, transpose(input[t]))));`
    - Rationale: Gradient formula dWax = dtanh · x^T requires transpose for correct dimensions
    - Dimensions: (100×1) · (1×27) = (100×27) matching dWax ✓
    - _Bug_Condition: isBugCondition(INPUT_WEIGHT_GRADIENT) where transpose(input) is missing_
    - _Expected_Behavior: dWax += dtanh[t] · x[t]^T with input transpose (Property 1 from design)_
    - _Preservation: Weight matrix dimensions remain (hidden × vocab) (Requirement 3.4)_
    - _Requirements: 1.3, 2.4_

  - [x] 3.4 Implement Change 4: Rename variable in recurrent weight gradient (line 35)
    - File: `src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts`
    - Change: `layer.dWaa.replace(add(dWaa, dot(dza, transpose(layer.aCache[t]))));`
    - To: `layer.dWaa.replace(add(dWaa, dot(dtanh, transpose(layer.aCache[t]))));`
    - Rationale: Variable rename for consistency with Change 2 (dza → dtanh)
    - Mathematical operation already correct, only variable name changes
    - _Bug_Condition: N/A (variable rename only, operation is correct)_
    - _Expected_Behavior: dWaa computation remains mathematically correct_
    - _Preservation: Recurrent weight gradient computation logic unchanged (Requirement 3.3)_
    - _Requirements: 2.2_

  - [x] 3.5 Implement Change 5: Rename variable in da_next propagation (line 46)
    - File: `src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts`
    - Change: `const r = dot(transpose(layer.Waa), dza);`
    - To: `const r = dot(transpose(layer.Waa), dtanh);`
    - Rationale: Variable rename for consistency with Change 2 (dza → dtanh)
    - Mathematical operation already correct, only variable name changes
    - _Bug_Condition: N/A (variable rename only, operation is correct)_
    - _Expected_Behavior: Gradient propagation to previous timestep remains correct_
    - _Preservation: Backward iteration order remains T-1 to 0 (Requirement 3.3)_
    - _Requirements: 2.2_

  - [x] 3.6 Implement Change 6: Move gradient clipping outside loop (lines 50-54)
    - File: `src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts`
    - Remove clipping from inside the for loop (lines 50-54):
      ```typescript
      // DELETE these lines from inside the loop:
      layer.dWax.replace(setMax(setMin(layer.dWax, -5), 5));
      layer.dWya.replace(setMax(setMin(layer.dWya, -5), 5));
      layer.dWaa.replace(setMax(setMin(layer.dWaa, -5), 5));
      layer.dba.replace(setMax(setMin(layer.dba, -5), 5));
      layer.dby.replace(setMax(setMin(layer.dby, -5), 5));
      ```
    - Add clipping AFTER the for loop completes (after the closing `}` of the loop):
      ```typescript
      // Add these lines AFTER the loop:
      layer.dWax.replace(setMax(setMin(layer.dWax, -5), 5));
      layer.dWya.replace(setMax(setMin(layer.dWya, -5), 5));
      layer.dWaa.replace(setMax(setMin(layer.dWaa, -5), 5));
      layer.dba.replace(setMax(setMin(layer.dba, -5), 5));
      layer.dby.replace(setMax(setMin(layer.dby, -5), 5));
      ```
    - Rationale: Gradient clipping should be applied to final accumulated gradients, not intermediate values during BPTT
    - _Bug_Condition: isBugCondition(GRADIENT_CLIPPING) where clipping is applied inside loop at each timestep_
    - _Expected_Behavior: Accumulate all gradients across timesteps, then clip once after loop (Property 1 from design)_
    - _Preservation: Clipping range remains [-5, 5] unchanged (Requirement 3.4)_
    - _Requirements: 1.4, 2.3_

  - [ ] 3.7 Verify bug condition exploration tests now pass
    - **Property 1: Expected Behavior** - BPTT Mathematical Correctness (Fixed)
    - **IMPORTANT**: Re-run the SAME tests from task 1 - do NOT write new tests
    - Run Test 1.1 (Output Gradient): expect dy now matches manual calculation [0.2, -0.7, 0.5]^T
    - Run Test 1.2 (Tanh Derivative): expect dtanh now matches manual calculation [0.32, -0.252, 0.768]
    - Run Test 1.3 (Input Weight Gradient): expect dWax shape is now correct (100×27)
    - Run Test 1.4 (Gradient Clipping): expect gradients accumulate to 10, then clip to 5
    - **EXPECTED OUTCOME**: All 4 tests PASS (confirms bugs are fixed)
    - Document that all tests now pass with correct gradient values
    - _Requirements: 2.1, 2.2, 2.3, 2.4 (Expected Behavior Properties)_

  - [ ] 3.8 Verify preservation tests still pass
    - **Property 2: Preservation** - Non-Gradient Computation Behavior (Unchanged)
    - **IMPORTANT**: Re-run the SAME tests from task 2 - do NOT write new tests
    - Run Test 2.1 (Forward Pass): expect aCache/yCache values identical to unfixed code
    - Run Test 2.2 (Gradient Initialization): expect all gradients still initialized to zeros
    - Run Test 2.3 (Backward Iteration Order): expect iteration still [T-1, T-2, ..., 1, 0]
    - Run Test 2.4 (Gradient Clipping Range): expect clipping still to [-5, 5]
    - Run Test 2.5 (Weight Dimensions): expect dimensions still match (hidden×vocab, etc.)
    - **EXPECTED OUTCOME**: All 5 tests PASS (confirms no regressions)
    - Confirm all preservation tests still pass after fix
    - _Requirements: 3.1, 3.2, 3.3, 3.4 (Preservation Requirements)_

- [ ] 4. Add integration tests for end-to-end validation

  - [ ] 4.1 Create character-level language model training test
    - Dataset: Small vocabulary "hello world" (8 unique characters)
    - Architecture: RNN with hidden_size=100
    - Training: 100 iterations, learning rate=0.01
    - Assertions:
      - Loss decreases monotonically for first 50 iterations
      - Final loss < initial loss * 0.5
      - Generated samples show learned patterns
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [ ] 4.2 Create gradient flow test
    - Setup: RNN with sequence length=10
    - Inject known error at timestep t=0
    - Assertions:
      - Gradients at t=9 are non-zero (gradient flows backward)
      - Gradient magnitudes decrease going back in time
      - No NaN or Infinity values in gradients
    - _Requirements: 2.2, 2.3_

  - [ ] 4.3 Create overfitting sanity check test
    - Dataset: Single sequence repeated multiple times
    - Training: Until convergence
    - Assertions:
      - Loss approaches 0 (perfect memorization)
      - Training accuracy reaches 100%
      - Confirms gradient computations enable learning
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [ ] 5. Checkpoint - Ensure all tests pass
  - Run full test suite: `npm test` or equivalent
  - Verify all bug condition tests pass (exploration tests now succeed on fixed code)
  - Verify all preservation tests pass (no regressions)
  - Verify all integration tests pass (end-to-end training works)
  - Run type checking: `npm run typecheck` or `tsc --noEmit`
  - Run linting: `npm run lint`
  - If any test failures or type errors, debug and fix
  - Ask user if questions arise about test failures or unexpected behavior
