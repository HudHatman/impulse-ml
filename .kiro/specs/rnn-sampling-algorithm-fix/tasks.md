# Implementation Plan

- [x] 1. Write bug condition exploration test
  - **Property 1: Bug Condition** - RNN Sample Method Runtime Error
  - **CRITICAL**: This test MUST FAIL on unfixed code - failure confirms the bug exists
  - **DO NOT attempt to fix the test or the code when it fails**
  - **NOTE**: This test encodes the expected behavior - it will validate the fix when it passes after implementation
  - **GOAL**: Surface counterexamples that demonstrate the bug exists (TypeError: p.maxCoeff is not a function)
  - **Scoped PBT Approach**: Scope the property to concrete failing case - any call to `sample()` with valid trained network and vocabulary
  - Test that `network.sample(inputDataset, maxSize)` executes without throwing TypeError for any maxSize value (from Bug Condition in design)
  - Test implementation: Create a minimal trained RNN, call `sample()` with various maxSize values (1, 10, 50, 500)
  - Run test on UNFIXED code
  - **EXPECTED OUTCOME**: Test FAILS with `TypeError: p.maxCoeff is not a function` (this is correct - it proves the bug exists)
  - Document counterexamples found: specific call that triggers the error (e.g., `network.sample(dataset, 50)` throws TypeError at line with `p.maxCoeff().get()[0]`)
  - Mark task complete when test is written, run, and failure is documented
  - _Requirements: 1.1, 2.1_

- [ ] 2. Write preservation property tests (BEFORE implementing fix)
  - **Property 2: Preservation** - Non-Sample Operations Remain Unchanged
  - **IMPORTANT**: Follow observation-first methodology
  - Observe behavior on UNFIXED code for forward propagation, backward propagation, weight saving, and training
  - Test forward propagation: For a given input sequence, record the output activations on unfixed code
  - Test backward propagation: For a given error signal, record the computed gradients on unfixed code
  - Test weight saving: Verify save() produces valid JSON with correct weight structure on unfixed code
  - Test training iteration: Record weight values before/after one training step on unfixed code
  - Write property-based tests capturing observed behavior patterns from Preservation Requirements
  - Property-based testing generates many test cases for stronger guarantees (different layer sizes, vocabulary sizes, input sequences)
  - Run tests on UNFIXED code
  - **EXPECTED OUTCOME**: Tests PASS (this confirms baseline behavior to preserve)
  - Mark task complete when tests are written, run, and passing on unfixed code
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_

- [ ] 3. Fix for RNN sampling algorithm

  - [ ] 3.1 Implement multinomial sampling function
    - Create helper function to perform probabilistic sampling from a discrete probability distribution
    - Input: Float64Array of probabilities (must sum to 1.0)
    - Implementation: Compute cumulative distribution function (CDF), generate random number in [0, 1), find index where random value falls within CDF
    - Output: Sampled character index according to probability distribution
    - Test the function with known distributions to verify correctness
    - _Bug_Condition: isBugCondition(input) = true for all sample() calls (from design)_
    - _Expected_Behavior: Probabilistic sampling from softmax distribution, not deterministic max selection (expectedBehavior pseudocode from design)_
    - _Preservation: Does not affect forward, backward, save, or training operations (Preservation Requirements from design)_
    - _Requirements: 2.2_

  - [ ] 3.2 Fix the sample() method implementation
    - Extract probabilities from CalcMatrix2D: Use `const probs = p.get()` after softmax to get Float64Array
    - Replace `p.maxCoeff().get()[0]` with call to multinomial sampling function: `const idx = sampleMultinomial(probs)`
    - Update input vector x with one-hot encoding after each character generation
    - Implementation: Create new CalcMatrix2D for x, set all values to 0 except position idx which is set to 1
    - Ensure hidden state a continues to be updated correctly in each iteration (already working)
    - Verify character accumulation happens outside Calc.instance callback
    - _Bug_Condition: isBugCondition(input) = true for all sample() calls (from design)_
    - _Expected_Behavior: sample() executes without errors, generates text probabilistically, updates input vector in loop (expectedBehavior from design)_
    - _Preservation: Forward, backward, save, and training operations remain unchanged (Preservation Requirements from design)_
    - _Requirements: 1.1, 2.1, 2.2, 2.3, 2.4_

  - [ ] 3.3 Verify bug condition exploration test now passes
    - **Property 1: Expected Behavior** - RNN Sample Method Executes Successfully
    - **IMPORTANT**: Re-run the SAME test from task 1 - do NOT write a new test
    - The test from task 1 encodes the expected behavior (no runtime errors)
    - When this test passes, it confirms the expected behavior is satisfied
    - Run bug condition exploration test from step 1
    - **EXPECTED OUTCOME**: Test PASSES (confirms bug is fixed - sample() executes without TypeError)
    - Verify generated text contains only valid vocabulary characters
    - Verify generated text respects maxSize parameter
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [ ] 3.4 Verify preservation tests still pass
    - **Property 2: Preservation** - Non-Sample Operations Remain Unchanged
    - **IMPORTANT**: Re-run the SAME tests from task 2 - do NOT write new tests
    - Run preservation property tests from step 2
    - **EXPECTED OUTCOME**: Tests PASS (confirms no regressions)
    - Confirm forward propagation produces identical outputs for same inputs
    - Confirm backward propagation computes identical gradients
    - Confirm save() produces identical JSON structure and weight values
    - Confirm training iterations update weights identically
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6_

- [ ] 4. Checkpoint - Ensure all tests pass
  - Run all tests: bug condition test (task 1), preservation tests (task 2)
  - Verify bug condition test now passes (sample() works without errors)
  - Verify preservation tests still pass (no regressions in other operations)
  - Test probabilistic behavior: Run sample() multiple times and verify outputs are different (non-deterministic)
  - Test generated text quality on trained network (qualitative check - does text resemble training data?)
  - If any tests fail, investigate and fix before considering task complete
  - Ensure all tests pass, ask the user if questions arise
