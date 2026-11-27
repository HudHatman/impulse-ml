# RNN Backpropagation Math Fix Design

## Overview

The BackpropagationRNN.ts implementation contains four critical mathematical errors in the BPTT (Backpropagation Through Time) algorithm that prevent proper gradient calculation for RNN training. This design document formalizes the correct BPTT mathematical formulation and provides a precise mapping to the required code changes. The fix ensures mathematically correct gradient computation while preserving the existing forward pass, initialization logic, and gradient clipping functionality.

## Glossary

- **Bug_Condition (C)**: Any gradient computation step in the backward pass that uses incorrect mathematical operations (wrong operand order, incorrect derivative application, misplaced transposition, or premature gradient clipping)
- **Property (P)**: The correct BPTT gradient computation following standard equations: dy = y - target, dtanh = da ⊙ (1 - a²), dW = gradient × input^T, with gradient clipping applied once after accumulation
- **Preservation**: The forward pass computation (a[t] = tanh(Waa·a[t-1] + Wax·x[t] + ba)), gradient initialization (zeros), backward iteration order (T-1 to 0), and clipping range ([-5, 5]) must remain unchanged
- **BPTT**: Backpropagation Through Time - the algorithm for computing gradients in recurrent neural networks by unrolling the network through time
- **Softmax Cross-Entropy Loss**: The loss function L = -log(ŷ[y]) where ŷ is the softmax output and y is the target class; its gradient is dy = ŷ - y_one_hot
- **Tanh Derivative**: The derivative of tanh activation: tanh'(z) = 1 - tanh²(z), computed as element-wise (1 - a²)
- **Gradient Accumulation**: The process of summing gradients across all time steps before updating weights
- **Element-wise Multiplication (⊙)**: Hadamard product - multiplying corresponding elements of two matrices
- **Wax**: Weight matrix mapping input x to hidden state (dimensions: hidden_size × vocab_size)
- **Waa**: Recurrent weight matrix mapping previous hidden state to current hidden state (dimensions: hidden_size × hidden_size)
- **Wya**: Output weight matrix mapping hidden state to output (dimensions: vocab_size × hidden_size)
- **ba**: Bias vector for hidden state (dimensions: hidden_size × 1)
- **by**: Bias vector for output (dimensions: vocab_size × 1)

## Bug Details

### Bug Condition

The bug manifests when the backward pass computes gradients at any time step t. The BackpropagationRNN class applies incorrect mathematical operations in four distinct locations within the propagate method, specifically:

1. **Output gradient computation** (line 25): Uses wrong operand order and unnecessary transposition
2. **Activation gradient computation** (line 32): Applies tanh derivative incorrectly by multiplying before the derivative
3. **Input weight gradient computation** (line 40): Missing transpose on the input matrix
4. **Gradient clipping placement** (lines 50-54): Clips gradients inside the time loop instead of after accumulation

**Formal Specification:**
```
FUNCTION isBugCondition(operation, timeStep)
  INPUT: operation of type GradientOperation, timeStep of type Integer
  OUTPUT: boolean
  
  RETURN (operation.type == OUTPUT_GRADIENT 
          AND operation.usesTranspose(input) 
          AND operation.operandOrder == REVERSED)
         OR (operation.type == ACTIVATION_GRADIENT 
             AND operation.appliesDerivativeAfterMultiplication)
         OR (operation.type == INPUT_WEIGHT_GRADIENT 
             AND NOT operation.usesTranspose(input))
         OR (operation.type == GRADIENT_CLIPPING 
             AND operation.appliedInsideLoop 
             AND timeStep < maxTimeSteps - 1)
END FUNCTION
```

### Examples

**Example 1: Output Gradient Error**
- **Input**: `y[t] = softmax([0.2, 0.3, 0.5])`, `target[t] = [0, 1, 0]` (one-hot encoded)
- **Current (Incorrect)**: `dy = subtract(layer.yCache[t], transpose(input[t]))` → performs subtraction in wrong order and unnecessarily transposes the target
- **Expected (Correct)**: `dy = subtract(layer.yCache[t], input[t])` → `dy = [0.2, -0.7, 0.5]`

**Example 2: Tanh Derivative Error**
- **Input**: `da = [0.5, -0.3, 0.8]`, `a[t] = [0.6, 0.4, -0.2]`
- **Current (Incorrect)**: `dza = tanhDerivative(da.multiply(a[t]))` → `tanhDerivative([0.3, -0.12, -0.16])` → computes derivative of wrong values
- **Expected (Correct)**: `dtanh = multiply(da, subtract(1, multiply(a[t], a[t])))` → `da ⊙ [0.64, 0.84, 0.96] = [0.32, -0.252, 0.768]`

**Example 3: Input Weight Gradient Error**
- **Input**: `dza` has shape (100, 1), `input[t]` has shape (27, 1)
- **Current (Incorrect)**: `dot(dza, input[t])` → attempts (100×1) · (27×1) → dimension mismatch error
- **Expected (Correct)**: `dot(dza, transpose(input[t]))` → (100×1) · (1×27) = (100×27) ✓

**Example 4: Gradient Clipping Placement Error**
- **Input**: Processing 7 time steps in character-level RNN
- **Current (Incorrect)**: Clips dWax after each time step → intermediate gradient at t=5 gets clipped, losing information for accumulation at t=4,3,2,1,0
- **Expected (Correct)**: Accumulate all gradients from t=6 down to t=0, then clip once → preserves gradient flow information across all time steps

## Expected Behavior

### Correct BPTT Mathematical Formulation

The standard BPTT algorithm for an RNN with softmax output follows these equations:

**Forward Pass (unchanged):**
```
a[t] = tanh(Waa · a[t-1] + Wax · x[t] + ba)
z_y[t] = Wya · a[t] + by
y[t] = softmax(z_y[t])
```

**Backward Pass (corrected):**
```
dy[t] = y[t] - target[t]                           // Softmax cross-entropy gradient
dWya += dy[t] · a[t]^T                             // Output weight gradient
dby += dy[t]                                       // Output bias gradient
da[t] = Wya^T · dy[t] + da_next[t]                // Hidden state gradient
dtanh[t] = da[t] ⊙ (1 - a[t]²)                    // Tanh derivative (element-wise)
dWaa += dtanh[t] · a[t-1]^T                        // Recurrent weight gradient
dWax += dtanh[t] · x[t]^T                          // Input weight gradient
dba += dtanh[t]                                    // Hidden bias gradient
da_next[t-1] = Waa^T · dtanh[t]                   // Propagate to previous time step
```

**After Backward Pass Loop:**
```
dWax = clip(dWax, -5, 5)
dWaa = clip(dWaa, -5, 5)
dWya = clip(dWya, -5, 5)
dba = clip(dba, -5, 5)
dby = clip(dby, -5, 5)
```

### Preservation Requirements

**Unchanged Behaviors:**
- **Forward pass computation**: The RNN.ts forward method must continue computing `a[t] = tanh(Waa · a[t-1] + Wax · x[t] + ba)` and caching states in `aCache` and `yCache`
- **Gradient initialization**: All gradient matrices (dWax, dWaa, dWya, dba, dby) must be initialized to zeros before the backward loop
- **Backward iteration order**: The loop must iterate from `t = input.length - 1` down to `t = 0`
- **Gradient clipping range**: Gradients must be clipped to the range [-5, 5] (not changed)
- **Weight matrix dimensions**: Wax (hidden_size × vocab_size), Waa (hidden_size × hidden_size), Wya (vocab_size × hidden_size) remain unchanged
- **Calc API usage**: All matrix operations must use the Calc.instance() API with existing functions (setZeros, add, dot, transpose, subtract, multiply, setMin, setMax)

**Scope:**
All computations that do NOT involve the four specific gradient calculation errors should be completely unaffected by this fix. This includes:
- Forward pass computations in RNN.ts
- Weight initialization and configuration
- Loss computation and cost functions
- Other layer types (Backpropagation1Dto1D, etc.)
- Training loop and optimizer logic

## Hypothesized Root Cause

Based on the bug description and code analysis, the root causes are:

1. **Misunderstanding of Softmax Cross-Entropy Gradient**: The developer may have confused the gradient formula, thinking that target should be transposed or that operand order doesn't matter. The correct gradient for softmax cross-entropy loss is simply `dy = ŷ - y`, where both are column vectors of the same shape.

2. **Incorrect Tanh Derivative Application**: The code applies `tanhDerivative(da * a[t])` which suggests confusion about when to apply the derivative. The tanh derivative should be applied to the pre-activation values, but since we only have post-activation values `a[t]`, we must use the identity `tanh'(z) = 1 - tanh²(z)`, making it `da ⊙ (1 - a[t]²)`.

3. **Missing Transpose in Gradient Computation**: The gradient formula `dW = gradient · input^T` requires the input to be transposed to match dimensions. Without the transpose, `dot(dza, input[t])` attempts to multiply (hidden_size × 1) · (vocab_size × 1), which is dimensionally invalid.

4. **Premature Gradient Clipping**: Applying gradient clipping inside the time loop clips intermediate gradient values before they finish accumulating across all time steps. This disrupts the gradient flow and can cause vanishing gradients. Clipping should only be applied to the final accumulated gradients.

## Correctness Properties

Property 1: Bug Condition - Correct BPTT Gradient Computation

_For any_ time step t where gradients are computed during the backward pass, the fixed propagate method SHALL compute gradients using the correct mathematical operations: (1) dy[t] = y[t] - target[t] without transposition, (2) dtanh[t] = da[t] ⊙ (1 - a[t]²) using element-wise multiplication, (3) dWax += dtanh[t] · x[t]^T with input transpose, and (4) gradient clipping applied once after the backward loop completes.

**Validates: Requirements 2.1, 2.2, 2.3, 2.4**

Property 2: Preservation - Non-Gradient Computation Behavior

_For any_ computation that is NOT one of the four identified gradient calculation errors (forward pass, initialization, iteration order, clipping range, weight dimensions), the fixed code SHALL produce exactly the same behavior as the original code, preserving all existing functionality for forward propagation, caching, and API interactions.

**Validates: Requirements 3.1, 3.2, 3.3, 3.4**

## Fix Implementation

### Changes Required

All changes are in the file: `src/typescript/Network/Layer/Backpropagation/BackpropagationRNN.ts`

The fix requires modifying the `propagate` method with four specific mathematical corrections:

#### Change 1: Fix Output Gradient Computation (Line 25)

**Current (Incorrect):**
```typescript
const dy = subtract(layer.yCache[t], transpose(input[t]));
```

**Corrected:**
```typescript
const dy = subtract(layer.yCache[t], input[t]);
```

**Rationale**: The softmax cross-entropy gradient is `dy = ŷ - y`. Both `layer.yCache[t]` (predictions) and `input[t]` (targets) are already column vectors of shape (vocab_size × 1). No transpose is needed, and the operand order is correct (predictions - targets).

**Dimensions**: If vocab_size = 27:
- `layer.yCache[t]`: (27 × 1) - softmax predictions
- `input[t]`: (27 × 1) - one-hot encoded target
- `dy`: (27 × 1) - gradient

#### Change 2: Fix Tanh Derivative Application (Line 32)

**Current (Incorrect):**
```typescript
const dza = tanhDerivative(da.multiply(layer.aCache[t + 1]));
```

**Corrected:**
```typescript
const aSquared = multiply(layer.aCache[t + 1], layer.aCache[t + 1]);
const oneMinusASquared = subtract(1, aSquared);
const dtanh = multiply(da, oneMinusASquared);
```

**Rationale**: The tanh derivative is `tanh'(z) = 1 - tanh²(z)`. Since we have `a[t] = tanh(z)`, we compute `1 - a²` and then element-wise multiply with the incoming gradient `da`. The current code incorrectly multiplies first then applies derivative, which computes the derivative of the wrong values.

**Dimensions**: If hidden_size = 100:
- `layer.aCache[t + 1]`: (100 × 1) - hidden state
- `aSquared`: (100 × 1) - element-wise a²
- `oneMinusASquared`: (100 × 1) - element-wise 1 - a²
- `da`: (100 × 1) - incoming gradient
- `dtanh`: (100 × 1) - gradient through tanh

**Note**: Replace all occurrences of `dza` with `dtanh` in the subsequent code for clarity.

#### Change 3: Fix Input Weight Gradient (Line 40)

**Current (Incorrect):**
```typescript
layer.dWax.replace(add(dWax, dot(dza, input[t])));
```

**Corrected:**
```typescript
layer.dWax.replace(add(dWax, dot(dtanh, transpose(input[t]))));
```

**Rationale**: The gradient formula is `dWax = dtanh · x^T`. To compute this matrix product, we need `transpose(input[t])` to convert the input from (vocab_size × 1) to (1 × vocab_size), producing a gradient matrix of the correct shape (hidden_size × vocab_size).

**Dimensions**: If hidden_size = 100 and vocab_size = 27:
- `dtanh`: (100 × 1)
- `input[t]`: (27 × 1)
- `transpose(input[t])`: (1 × 27)
- `dot(dtanh, transpose(input[t]))`: (100 × 1) · (1 × 27) = (100 × 27) ✓
- Matches `dWax` dimensions: (100 × 27) ✓

#### Change 4: Fix Recurrent Weight Gradient (Line 35)

**Current (Correct operation, but needs variable rename):**
```typescript
layer.dWaa.replace(add(dWaa, dot(dza, transpose(layer.aCache[t]))));
```

**Corrected (variable rename only):**
```typescript
layer.dWaa.replace(add(dWaa, dot(dtanh, transpose(layer.aCache[t]))));
```

**Rationale**: This line is mathematically correct but uses the old variable name `dza`. Rename to `dtanh` for consistency with Change 2.

#### Change 5: Fix da_next Propagation (Line 46)

**Current (Correct operation, but needs variable rename):**
```typescript
const r = dot(transpose(layer.Waa), dza);
```

**Corrected (variable rename only):**
```typescript
const r = dot(transpose(layer.Waa), dtanh);
```

**Rationale**: This line is mathematically correct but uses the old variable name `dza`. Rename to `dtanh` for consistency with Change 2.

#### Change 6: Move Gradient Clipping Outside Loop (Lines 50-54)

**Current (Incorrect):**
```typescript
for (let t = input.length - 1; t >= 0; --t) {
  // ... gradient computations ...
  
  // INCORRECT: Clipping inside loop
  layer.dWax.replace(setMax(setMin(layer.dWax, -5), 5));
  layer.dWya.replace(setMax(setMin(layer.dWya, -5), 5));
  layer.dWaa.replace(setMax(setMin(layer.dWaa, -5), 5));
  layer.dba.replace(setMax(setMin(layer.dba, -5), 5));
  layer.dby.replace(setMax(setMin(layer.dby, -5), 5));
}
```

**Corrected:**
```typescript
for (let t = input.length - 1; t >= 0; --t) {
  // ... gradient computations ...
  // NO clipping here
}

// CORRECT: Clipping after loop
layer.dWax.replace(setMax(setMin(layer.dWax, -5), 5));
layer.dWya.replace(setMax(setMin(layer.dWya, -5), 5));
layer.dWaa.replace(setMax(setMin(layer.dWaa, -5), 5));
layer.dba.replace(setMax(setMin(layer.dba, -5), 5));
layer.dby.replace(setMax(setMin(layer.dby, -5), 5));
```

**Rationale**: Gradient clipping prevents exploding gradients by limiting the magnitude of gradient values. However, it should only be applied to the final accumulated gradients, not to intermediate values during the backward pass. Clipping inside the loop disrupts the gradient flow across time steps and can cause vanishing gradients.

### Complete Corrected Method

Here is the full corrected `propagate` method with all changes applied:

```typescript
propagate(
  input: Array<CalcMatrix2D>,
  numberOfExamples: number,
  layer: RNNLayer,
  sigma: Array<CalcMatrix2D>,
  isLastLayer: boolean,
): Array<CalcMatrix2D> {
  const result: Array<CalcMatrix2D> = [];
  let dANext = new CalcMatrix2D(layer.aCache[0].rows(), layer.aCache[0].cols()).allocate();

  Calc.instance(({ setZeros, add, dot, transpose, subtract, multiply, setMax, setMin }) => {
    setZeros(dANext);
    setZeros(layer.dWax);
    setZeros(layer.dWaa);
    setZeros(layer.dWya);
    setZeros(layer.dba);
    setZeros(layer.dby);
    
    for (let t = input.length - 1; t >= 0; --t) {
      // Change 1: Fix output gradient (remove transpose, correct operand order)
      const dy = subtract(layer.yCache[t], input[t]);
      
      const dWya = layer.dWya.clone();
      layer.dWya.replace(add(dWya, dot(dy, transpose(layer.aCache[t + 1]))));

      const dby = layer.dby.clone();
      layer.dby.replace(add(dby, dy));
      
      const da = add(dot(transpose(layer.Wya), dy), dANext);

      // Change 2: Fix tanh derivative (use 1 - a²)
      const aSquared = multiply(layer.aCache[t + 1], layer.aCache[t + 1]);
      const oneMinusASquared = subtract(1, aSquared);
      const dtanh = multiply(da, oneMinusASquared);

      // Change 4: Use dtanh variable name
      const dWaa = layer.dWaa.clone();
      layer.dWaa.replace(add(dWaa, dot(dtanh, transpose(layer.aCache[t]))));

      // Change 3: Fix input weight gradient (add transpose)
      const dWax = layer.dWax.clone();
      layer.dWax.replace(add(dWax, dot(dtanh, transpose(input[t]))));

      const dba = layer.dba.clone();
      layer.dba.replace(add(dba, dtanh));

      // Change 5: Use dtanh variable name
      const r = dot(transpose(layer.Waa), dtanh);
      dANext.replace(r);

      result.push(r);

      // Change 6: NO gradient clipping inside loop
    }
    
    // Change 6: Gradient clipping AFTER loop
    layer.dWax.replace(setMax(setMin(layer.dWax, -5), 5));
    layer.dWya.replace(setMax(setMin(layer.dWya, -5), 5));
    layer.dWaa.replace(setMax(setMin(layer.dWaa, -5), 5));
    layer.dba.replace(setMax(setMin(layer.dba, -5), 5));
    layer.dby.replace(setMax(setMin(layer.dby, -5), 5));
  });

  return result;
}
```

### Integration with Calc API

All matrix operations use the existing Calc API:

| Operation | Calc API Method | Signature |
|-----------|----------------|-----------|
| Matrix addition | `add(m, n)` | Returns new matrix (m + n) |
| Matrix subtraction | `subtract(m, n)` | Returns new matrix (m - n) |
| Scalar subtraction | `subtract(scalar, m)` | Returns new matrix (scalar - m) |
| Element-wise multiply | `multiply(m, n)` | Returns new matrix (m ⊙ n) |
| Matrix multiplication | `dot(m, n)` | Returns new matrix (m · n) |
| Transpose | `transpose(m)` | Returns new matrix (m^T) |
| Set to zeros | `setZeros(m)` | Modifies m in place |
| Clipping | `setMax(setMin(m, min), max)` | Returns clipped matrix |

**Key Observations:**
- `subtract(1, m)` performs scalar subtraction: creates a matrix where each element is (1 - m[i,j])
- `multiply(m, n)` performs element-wise (Hadamard) product, not matrix multiplication
- Most operations return new matrices; only `setZeros` modifies in place
- Clipping is done by chaining `setMin` then `setMax`

## Testing Strategy

### Validation Approach

The testing strategy follows a three-phase approach: first, demonstrate the bug on unfixed code using exploratory tests that expose gradient computation errors; second, verify the fix produces mathematically correct gradients matching reference implementations; third, ensure preservation of non-gradient behaviors through regression tests.

### Exploratory Bug Condition Checking

**Goal**: Surface counterexamples that demonstrate the mathematical bugs BEFORE implementing the fix. Confirm the root cause analysis by showing that gradient computations produce incorrect values on unfixed code.

**Test Plan**: Create unit tests that compute gradients on simple RNN configurations with known inputs and manually calculated expected gradients. Run these tests on the UNFIXED code to observe failures that demonstrate each of the four mathematical errors.

**Test Cases**:

1. **Output Gradient Dimension Test** (will fail on unfixed code)
   - Setup: Create RNN with vocab_size=27, hidden_size=100
   - Input: `y[t] = softmax([0.2, 0.3, 0.5])`, `target[t] = [0, 1, 0]^T`
   - Expected failure: Unfixed code uses `transpose(input[t])` causing shape mismatch or incorrect gradient
   - Manual calculation: `dy = [0.2, -0.7, 0.5]^T`
   - Verification: Check that unfixed gradient does NOT match manual calculation

2. **Tanh Derivative Test** (will fail on unfixed code)
   - Setup: Create RNN with hidden_size=3 (small for manual verification)
   - Input: `a[t] = [0.6, 0.4, -0.2]^T`, `da = [0.5, -0.3, 0.8]^T`
   - Expected failure: Unfixed code computes `tanhDerivative(da * a[t])` instead of `da ⊙ (1 - a²)`
   - Manual calculation: `dtanh = da ⊙ (1 - a²) = [0.5, -0.3, 0.8] ⊙ [0.64, 0.84, 0.96] = [0.32, -0.252, 0.768]`
   - Verification: Check that unfixed dtanh does NOT match manual calculation

3. **Input Weight Gradient Dimension Test** (will fail or crash on unfixed code)
   - Setup: Create RNN with vocab_size=27, hidden_size=100
   - Input: `dtanh` shape (100×1), `input[t]` shape (27×1)
   - Expected failure: Unfixed code attempts `dot(dtanh, input[t])` → (100×1)·(27×1) dimension error
   - Verification: Check that unfixed code either throws dimension error or produces wrong shape

4. **Gradient Clipping Timing Test** (will produce incorrect behavior on unfixed code)
   - Setup: Create RNN with sequence length = 5, inject large gradients at t=4
   - Input: Sequence where gradients should accumulate to value > 5 by t=0
   - Expected failure: Unfixed code clips at each time step, preventing proper accumulation
   - Manual calculation: If raw gradient at each step is 2.0, after 5 steps: 2+2+2+2+2=10, clipped to 5
   - With premature clipping: Gets clipped to 5 at t=4, t=3, etc., losing accumulation information
   - Verification: Show that unfixed code produces different final gradients than correct accumulation-then-clip

**Expected Counterexamples**:
- Output gradients will have wrong values or shapes due to transpose and operand order
- Tanh derivative values will be mathematically incorrect (derivative applied to wrong quantity)
- Input weight gradients will have dimension mismatches or wrong shapes
- Accumulated gradients will differ when clipping is applied inside vs. outside the loop

### Fix Checking

**Goal**: Verify that for all inputs where the bug condition holds, the fixed function produces the expected mathematically correct behavior.

**Pseudocode:**
```
FOR ALL timeStep t IN [0, sequenceLength) DO
  FOR ALL gradientOperation IN [outputGrad, tanhDeriv, inputWeightGrad] DO
    IF isBugCondition(gradientOperation, t) THEN
      result := propagate_fixed(inputs, layer, targets)
      ASSERT expectedCorrectGradient(result, gradientOperation, t)
    END IF
  END FOR
END FOR

// Also verify gradient clipping placement
result := propagate_fixed(inputs, layer, targets)
ASSERT gradientClippingAppliedAfterAccumulation(result)
```

**Test Cases**:

1. **Correct Output Gradient Test**
   - Verify: `dy = y[t] - target[t]` produces correct numerical values
   - Compare against reference implementation (e.g., NumPy/PyTorch gradient)

2. **Correct Tanh Derivative Test**
   - Verify: `dtanh = da ⊙ (1 - a²)` produces correct numerical values
   - Compare against manual calculation: `1 - np.tanh(z)**2`

3. **Correct Input Weight Gradient Shape Test**
   - Verify: `dWax = dtanh · x^T` has correct shape (hidden_size × vocab_size)
   - Verify: Numerical values match reference implementation

4. **Correct Gradient Clipping Test**
   - Verify: Gradients accumulate fully before clipping
   - Inject controlled large gradients across multiple time steps
   - Verify: Final clipped gradients match expected accumulated-then-clipped values

5. **End-to-End Training Test**
   - Train small RNN on simple sequence prediction task (e.g., predict next character in "hello")
   - Verify: Loss decreases monotonically over iterations
   - Verify: RNN eventually learns the pattern (validation accuracy improves)

### Preservation Checking

**Goal**: Verify that for all computations where the bug condition does NOT hold, the fixed function produces the same result as the original function.

**Pseudocode:**
```
FOR ALL operation IN [forwardPass, initialization, dimensionSetup, cachingLogic] DO
  IF NOT isBugCondition(operation) THEN
    ASSERT originalBehavior(operation) = fixedBehavior(operation)
  END IF
END FOR
```

**Testing Approach**: Property-based testing is recommended for preservation checking because:
- It generates many test cases automatically across the input domain
- It catches edge cases that manual unit tests might miss
- It provides strong guarantees that behavior is unchanged for all non-buggy operations

**Test Plan**: First observe and document behavior on UNFIXED code for forward pass, initialization, and caching. Then write tests that capture these exact behaviors and verify they remain unchanged after the fix.

**Test Cases**:

1. **Forward Pass Preservation Test**
   - Observe: Run forward pass on unfixed code, capture `aCache` and `yCache` values
   - Write test: Run forward pass on fixed code with same inputs
   - Assert: `aCache` and `yCache` values are identical (within floating point tolerance)
   - Rationale: Forward pass should be completely unaffected by backward pass changes

2. **Gradient Initialization Preservation Test**
   - Observe: Check that unfixed code initializes all gradient matrices to zeros
   - Write test: Verify fixed code still initializes all gradient matrices to zeros
   - Assert: All gradient matrices contain only zeros before backward pass
   - Rationale: Initialization logic should be unchanged

3. **Backward Iteration Order Preservation Test**
   - Observe: Unfixed code iterates from `t = input.length - 1` to `t = 0`
   - Write test: Instrument fixed code to log iteration order
   - Assert: Iteration order remains `[T-1, T-2, ..., 1, 0]`
   - Rationale: BPTT requires backward time iteration, should be preserved

4. **Gradient Clipping Range Preservation Test**
   - Observe: Unfixed code clips to [-5, 5]
   - Write test: Inject gradients with values outside [-5, 5]
   - Assert: Fixed code still clips to exactly [-5, 5] (not changed to different range)
   - Rationale: Clipping range is a hyperparameter, should not change with fix

5. **Weight Dimension Preservation Test**
   - Observe: Document dimensions of Wax, Waa, Wya, ba, by on unfixed code
   - Write test: Check dimensions on fixed code
   - Assert: All weight matrices have identical dimensions
   - Rationale: Weight matrix shapes are determined by architecture, must be preserved

### Unit Tests

**Files to Create**: `src/typescript/Network/Layer/Backpropagation/__tests__/BackpropagationRNN.test.ts`

**Test Structure**:
```typescript
describe('BackpropagationRNN', () => {
  describe('Bug Exploration (on unfixed code)', () => {
    it('should demonstrate output gradient transpose error', () => { ... });
    it('should demonstrate tanh derivative application error', () => { ... });
    it('should demonstrate input gradient dimension error', () => { ... });
    it('should demonstrate premature gradient clipping error', () => { ... });
  });

  describe('Fix Verification (on fixed code)', () => {
    it('should compute correct output gradients', () => { ... });
    it('should compute correct tanh derivatives', () => { ... });
    it('should compute correct input weight gradients with proper dimensions', () => { ... });
    it('should clip gradients only after full accumulation', () => { ... });
  });

  describe('Preservation Tests', () => {
    it('should preserve forward pass behavior', () => { ... });
    it('should preserve gradient initialization', () => { ... });
    it('should preserve backward iteration order', () => { ... });
    it('should preserve clipping range [-5, 5]', () => { ... });
    it('should preserve weight matrix dimensions', () => { ... });
  });
});
```

**Key Test Utilities**:
- `createTestRNN(vocabSize, hiddenSize)`: Factory for test RNN instances
- `manualGradientCalculation(inputs, targets)`: Reference implementation for comparison
- `assertMatrixEqual(actual, expected, tolerance)`: Floating point comparison helper
- `assertMatrixShape(matrix, expectedRows, expectedCols)`: Shape validation helper

### Property-Based Tests

**Recommended Library**: `fast-check` (JavaScript property-based testing library)

**Property Test Cases**:

1. **Gradient Accumulation Property**
   ```typescript
   fc.property(
     fc.array(fc.float(), { minLength: 1, maxLength: 20 }), // sequence length
     fc.nat(50), // vocab_size
     fc.nat(100), // hidden_size
     (sequence, vocabSize, hiddenSize) => {
       // Property: Sum of per-timestep gradients equals accumulated gradient
       const gradients = computeGradientsPerTimestep(sequence);
       const accumulated = computeAccumulatedGradient(sequence);
       return matricesEqual(sum(gradients), accumulated);
     }
   );
   ```

2. **Dimension Consistency Property**
   ```typescript
   fc.property(
     fc.nat(100), // vocab_size
     fc.nat(200), // hidden_size
     (vocabSize, hiddenSize) => {
       const rnn = createRNN(vocabSize, hiddenSize);
       const inputs = generateRandomInputs(vocabSize);
       const gradients = rnn.propagate(inputs);
       
       // Property: All gradient dimensions match weight dimensions
       return (
         gradients.dWax.shape === [hiddenSize, vocabSize] &&
         gradients.dWaa.shape === [hiddenSize, hiddenSize] &&
         gradients.dWya.shape === [vocabSize, hiddenSize]
       );
     }
   );
   ```

3. **Gradient Clipping Property**
   ```typescript
   fc.property(
     fc.array(fc.float({ min: -100, max: 100 })), // potentially large gradients
     (gradientValues) => {
       const clipped = applyGradientClipping(gradientValues, -5, 5);
       
       // Property: All clipped values are in range [-5, 5]
       return clipped.every(v => v >= -5 && v <= 5);
     }
   );
   ```

### Integration Tests

**Goal**: Test the full training loop with the fixed backpropagation to ensure end-to-end correctness.

**Test Cases**:

1. **Character-Level Language Model Training**
   - Dataset: Small vocabulary (e.g., "hello world" with 8 unique characters)
   - Architecture: RNN with hidden_size=100
   - Training: 100 iterations with learning rate 0.01
   - Assertions:
     - Loss decreases over time (monotonically for first 50 iterations)
     - Final loss < initial loss * 0.5
     - Generated samples show some learned structure

2. **Gradient Flow Test**
   - Setup: RNN with sequence length = 10
   - Inject known error at timestep t=0
   - Assertions:
     - Gradients at t=9 are non-zero (gradient flows backward)
     - Gradient magnitudes decrease as we go back in time (expected behavior)
     - No NaN or Infinity values in gradients

3. **Comparison with Reference Implementation**
   - Use same architecture, initialization, and inputs as PyTorch/TensorFlow RNN
   - Run one forward-backward pass
   - Assertions:
     - All gradients match reference implementation within tolerance (1e-5)
     - Loss values match reference implementation
     - Weight updates match reference implementation

4. **Overfitting Test (Sanity Check)**
   - Dataset: Single sequence repeated multiple times
   - Training: Until convergence
   - Assertions:
     - RNN should perfectly memorize the sequence (loss → 0)
     - Predictions on training sequence should be 100% accurate
     - This confirms the gradient computations enable learning
