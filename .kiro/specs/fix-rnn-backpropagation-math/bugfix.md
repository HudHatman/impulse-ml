# Bugfix Requirements Document

## Introduction

The BackpropagationRNN.ts file contains an incorrect implementation of the BPTT (Backpropagation Through Time) algorithm for RNN layers. The mathematical operations do not align with the standard BPTT algorithm, resulting in incorrect gradient calculations that prevent proper training of RNN networks. This affects the ability to train character-level language models and other sequential tasks using the impulse-ml library.

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN computing the output gradient at line 25 THEN the system performs `dy = subtract(layer.yCache[t], transpose(input[t]))` with incorrect operand order and unnecessary transposition

1.2 WHEN computing the activation gradient at line 32 THEN the system applies `dza = tanhDerivative(da.multiply(layer.aCache[t + 1]))` which incorrectly multiplies the gradient before applying the derivative instead of using element-wise multiplication with the derivative of tanh

1.3 WHEN computing gradients across all time steps THEN the system applies gradient clipping inside the time loop (lines 50-54) which clips intermediate gradients at each step instead of the final accumulated gradients

1.4 WHEN computing the input gradient at line 40 THEN the system uses `dot(dza, input[t])` without transposing the input, leading to incorrect gradient dimensions

### Expected Behavior (Correct)

2.1 WHEN computing the output gradient THEN the system SHALL compute `dy = y[t] - target[t]` without unnecessary transpositions, where target is the expected output at time step t

2.2 WHEN computing the activation gradient THEN the system SHALL apply the tanh derivative as `dtanh[t] = da[t] * (1 - a[t]^2)` using element-wise multiplication with the squared activation values

2.3 WHEN computing gradients across all time steps THEN the system SHALL accumulate all gradients first, then apply gradient clipping once after the backward pass loop completes

2.4 WHEN computing the input gradient THEN the system SHALL use `dot(dza, transpose(input[t]))` to produce correctly shaped gradient matrices

### Unchanged Behavior (Regression Prevention)

3.1 WHEN the forward pass is executed THEN the system SHALL CONTINUE TO compute `a[t] = tanh(Waa * a[t-1] + Wax * x[t] + ba)` and cache all intermediate states

3.2 WHEN gradients are initialized THEN the system SHALL CONTINUE TO set all gradient matrices (dWax, dWaa, dWya, dba, dby) to zeros before accumulation

3.3 WHEN the backward pass propagates gradients THEN the system SHALL CONTINUE TO iterate through time steps from the end to the beginning (t = input.length - 1 down to 0)

3.4 WHEN gradient clipping is applied THEN the system SHALL CONTINUE TO clip gradients to the range [-5, 5]
