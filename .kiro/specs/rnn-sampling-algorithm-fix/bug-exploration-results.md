# Bug Condition Exploration Results

## Test Execution Summary

**Date**: Task 1 - Bug Condition Exploration Test  
**Status**: ✅ COMPLETED - Bug confirmed to exist on unfixed code  
**Test File**: `/home/anonymous/PROJEKTY/impulse-ml/test-sample-bug.js`

## Counterexamples Found

All test cases confirmed the bug exists. Every invocation of `network.sample(inputDataset, maxSize)` throws a `TypeError`.

### Test Case 1: maxSize=1
- **Input**: `network.sample(inputDataset, 1)`
- **Expected**: Generate 1 character
- **Actual**: TypeError: p.maxCoeff is not a function
- **Status**: FAILED (as expected)

### Test Case 2: maxSize=10
- **Input**: `network.sample(inputDataset, 10)`
- **Expected**: Generate up to 10 characters
- **Actual**: TypeError: p.maxCoeff is not a function
- **Status**: FAILED (as expected)

### Test Case 3: maxSize=50
- **Input**: `network.sample(inputDataset, 50)`
- **Expected**: Generate up to 50 characters (default)
- **Actual**: TypeError: p.maxCoeff is not a function
- **Status**: FAILED (as expected)

### Test Case 4: maxSize=500
- **Input**: `network.sample(inputDataset, 500)`
- **Expected**: Generate up to 500 characters (large)
- **Actual**: TypeError: p.maxCoeff is not a function
- **Status**: FAILED (as expected)

## Root Cause Confirmation

The bug is confirmed to be in the `sample()` method at this line:
```javascript
const char = inputDataset.getChars()[p.maxCoeff().get()[0]];
```

**Problem**: The variable `p` is a `CalcMatrix2D` object returned from `softmax(z_y)`. The code attempts to call `p.maxCoeff()` as an instance method, but `CalcMatrix2D` objects do not have a `maxCoeff()` method.

**Evidence from Test Output**:
- Float64Array containing NaN values is printed before the error (the probability vector `p`)
- The error message is explicit: "p.maxCoeff is not a function"
- This occurs on the first iteration of the generation loop for all maxSize values

## Bug Condition Function Validation

The bug condition function specified in the design is confirmed:

```
FUNCTION isBugCondition(input)
  INPUT: input of type SampleInvocation (call to sample() method)
  OUTPUT: boolean
  
  RETURN true  // Bug occurs on every invocation of sample()
END FUNCTION
```

**Validation**: ✅ Confirmed - ALL invocations of `sample()` trigger the bug, regardless of:
- maxSize value (tested: 1, 10, 50, 500)
- Vocabulary size (27 characters in dinos.txt)
- Hidden layer size (10 units)

## Next Steps

The exploration test confirms the root cause analysis in the design document is correct:

1. ✅ **Confirmed**: `CalcMatrix2D` does not have `maxCoeff()` as an instance method
2. ✅ **Confirmed**: The bug occurs on every call to `sample()`
3. ✅ **Confirmed**: The error prevents any text generation

**Ready for implementation**: Task 2 can now proceed to implement the fix as specified in the design document:
- Implement multinomial sampling function
- Extract probabilities using `p.get()`
- Sample character index from the probability distribution
- Update input vector `x` with one-hot encoding of sampled character

## Test Files Created

1. **JavaScript Exploration Test**: `/home/anonymous/PROJEKTY/impulse-ml/test-sample-bug.js`
   - Standalone test that runs against the compiled dist/impulse-ml.dev.js
   - 4 specific test cases covering different maxSize values
   - Clear output showing expected failures on unfixed code

2. **TypeScript Test File**: `/home/anonymous/PROJEKTY/impulse-ml/src/typescript/Network/NetworkRNN.test.ts`
   - Jest test suite for NetworkRNN.sample() method
   - Includes property-based tests using fast-check
   - Will be used to validate the fix once implemented

## Running the Tests

To re-run the bug exploration test:
```bash
cd /home/anonymous/PROJEKTY/impulse-ml
node test-sample-bug.js
```

Expected output on **unfixed code**:
- All 4 tests fail with "TypeError: p.maxCoeff is not a function"
- Summary shows counterexample identified

Expected output on **fixed code**:
- All 4 tests pass without TypeError
- Generated text strings are returned
- Summary shows "All tests PASSED"
