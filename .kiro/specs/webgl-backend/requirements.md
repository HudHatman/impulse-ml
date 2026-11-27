# Requirements Document

## Introduction

This feature adds a WebGL-based alternative computation backend to the impulse-ml math library. The WebGL backend operates alongside the existing native C++ addon, providing GPU-accelerated matrix operations via headless OpenGL in Node.js. All 25 operations currently exposed through `Calc.instance()` must be supported. The WebGL path uses Float32Array (32-bit) instead of Float64Array (64-bit) for compatibility with GPU shader precision limitations.

## Glossary

- **WebGL_Device**: A device implementation that executes math kernels using WebGL fragment shaders via the headless-gl package in Node.js
- **Native_Device**: The existing C++ addon device that executes math operations using node-gyp compiled native code
- **Calc**: The static computation dispatcher class that routes operations through the active device
- **CalcMatrix2D**: A 2D matrix element class that holds memory allocated on the active device
- **Device_Registry**: The module-level mechanism (`setDevice`/`getDevice`) that determines which computation backend is active
- **GLSL_Kernel**: A WebGL fragment shader program that implements a single math operation
- **Framebuffer**: A WebGL off-screen render target used to capture GPU computation output into a texture
- **Float32Array**: A JavaScript typed array of 32-bit floating-point values, used by the WebGL path
- **Float64Array**: A JavaScript typed array of 64-bit floating-point values, used by the Native_Device path
- **headless-gl**: An npm package (`gl`) that provides a WebGL context without requiring a display or browser

## Requirements

### Requirement 1: WebGL Device Registration

**User Story:** As a developer, I want to select the WebGL computation backend at runtime, so that I can leverage GPU acceleration without changing my application code.

#### Acceptance Criteria

1. WHEN a developer calls `setDevice()` with a WebGL_Device instance, THE Device_Registry SHALL set the active device to the WebGL_Device
2. WHEN `getDevice()` is called after setting a WebGL_Device, THE Device_Registry SHALL return the WebGL_Device instance
3. WHEN a developer calls `setDevice()` with the Native_Device, THE Device_Registry SHALL restore native computation without affecting previously created WebGL allocations
4. THE WebGL_Device SHALL implement the same interface as Native_Device (loadModule, loadFunction, execute pattern)
5. IF the WebGL context cannot be created (headless-gl unavailable), THEN THE WebGL_Device SHALL throw a descriptive error during construction

### Requirement 2: Memory Management with Float32Array

**User Story:** As a developer, I want the WebGL backend to automatically handle Float32Array conversion, so that I can use the same CalcMatrix2D API regardless of the active backend.

#### Acceptance Criteria

1. WHEN a CalcMatrix2D is allocated on the WebGL_Device, THE WebGL_Device SHALL store data internally as Float32Array
2. WHEN `set()` is called on a WebGL-allocated CalcMatrix2D with Float64Array input, THE WebGL_Device SHALL convert the data to Float32Array before storing
3. WHEN `get()` is called on a WebGL-allocated CalcMatrix2D, THE WebGL_Device SHALL return the data as Float32Array
4. THE WebGL_Device memory allocation SHALL support width, height, and depth dimensions identical to the Native_Device
5. WHEN `free()` is called on WebGL-allocated memory, THE WebGL_Device SHALL release the associated WebGL texture and framebuffer resources
6. WHEN `copyFrom()` is called between two WebGL-allocated elements, THE WebGL_Device SHALL copy texture data without intermediate CPU conversion

### Requirement 3: Element-wise Arithmetic Operations

**User Story:** As a developer, I want element-wise arithmetic operations to work on the WebGL backend, so that I can perform basic matrix math using GPU shaders.

#### Acceptance Criteria

1. WHEN `add(m, n)` is called with two matrices of equal dimensions, THE WebGL_Device SHALL compute element-wise addition and return a result with values within Float32 precision tolerance of the expected values
2. WHEN `add(m, number)` is called with a matrix and scalar, THE WebGL_Device SHALL add the scalar to each element
3. WHEN `subtract(m, n)` is called, THE WebGL_Device SHALL compute element-wise subtraction and return a new matrix
4. WHEN `multiply(m, n)` is called with two matrices, THE WebGL_Device SHALL compute element-wise multiplication and return a new matrix
5. WHEN `multiply(m, number)` is called with a matrix and scalar, THE WebGL_Device SHALL multiply each element by the scalar
6. WHEN `divide(m, n)` is called with two matrices, THE WebGL_Device SHALL compute element-wise division
7. WHEN `divide(m, number)` is called with a matrix and scalar, THE WebGL_Device SHALL divide each element by the scalar
8. WHEN `pow(m, p)` is called, THE WebGL_Device SHALL raise each element to the power p
9. WHEN `setMin(m, number)` is called, THE WebGL_Device SHALL clamp each element to be at least the specified minimum
10. WHEN `setMax(m, number)` is called, THE WebGL_Device SHALL clamp each element to be at most the specified maximum

### Requirement 4: Matrix Operations

**User Story:** As a developer, I want matrix structural operations to work on the WebGL backend, so that I can reshape, transpose, and extract sub-matrices using the GPU.

#### Acceptance Criteria

1. WHEN `dot(m, n)` is called with compatible matrices (m.cols == n.rows), THE WebGL_Device SHALL compute matrix multiplication and return the correct result matrix of dimensions (m.rows × n.cols)
2. WHEN `transpose(m)` is called, THE WebGL_Device SHALL return a new matrix with rows and columns swapped
3. WHEN `row(m, index)` is called, THE WebGL_Device SHALL extract the specified row as a 1×cols matrix
4. WHEN `col(m, index)` is called, THE WebGL_Device SHALL extract the specified column as a rows×1 matrix
5. WHEN `block(m, rowOffset, colOffset, numRows, numCols)` is called, THE WebGL_Device SHALL extract the specified sub-matrix
6. WHEN `rowwiseSum(m)` is called, THE WebGL_Device SHALL sum each row and return a rows×1 column vector
7. WHEN `clone(m)` is called, THE WebGL_Device SHALL return a new matrix with identical dimensions and data
8. WHEN `newInstance(width, height)` is called, THE WebGL_Device SHALL return a new allocated matrix of the specified dimensions

### Requirement 5: Reduction and Aggregation Operations

**User Story:** As a developer, I want reduction operations (sum, max) to work on the WebGL backend, so that I can compute scalar aggregates from matrices.

#### Acceptance Criteria

1. WHEN `sum(m)` is called, THE WebGL_Device SHALL compute the sum of all elements and return a CalcScalar with the result
2. WHEN `maxCoeff(m)` is called, THE WebGL_Device SHALL find the maximum element and return a CalcScalar with the result
3. WHEN reduction operations are performed on large matrices, THE WebGL_Device SHALL use multi-pass reduction shaders to handle textures exceeding single-pass limits

### Requirement 6: Initialization Operations

**User Story:** As a developer, I want initialization operations to work on the WebGL backend, so that I can set up matrices with zeros or random values.

#### Acceptance Criteria

1. WHEN `setZeros(m)` is called, THE WebGL_Device SHALL set all elements of the matrix to zero
2. WHEN `setRandom(m, number)` is called, THE WebGL_Device SHALL fill the matrix with pseudo-random values scaled by the given number

### Requirement 7: Activation Functions

**User Story:** As a developer, I want neural network activation functions to work on the WebGL backend, so that I can run forward and backward propagation on the GPU.

#### Acceptance Criteria

1. WHEN `leakyRelu(m, alpha)` is called, THE WebGL_Device SHALL apply the leaky ReLU function (max(alpha*x, x)) element-wise
2. WHEN `leakyReluBackPropagation(m, alpha)` is called, THE WebGL_Device SHALL compute the leaky ReLU derivative (1 if x > 0, alpha otherwise) element-wise
3. WHEN `softmax(m)` is called, THE WebGL_Device SHALL compute column-wise softmax normalization
4. WHEN `forwardPropagation(input, W, b)` is called, THE WebGL_Device SHALL compute W×input + b (matrix multiply then bias add)

### Requirement 8: Loss and Optimization Operations

**User Story:** As a developer, I want loss computation and optimizer steps to work on the WebGL backend, so that I can train neural networks entirely on the GPU.

#### Acceptance Criteria

1. WHEN `crossEntropyLoss(correctOutput, predictions, epsilon)` is called, THE WebGL_Device SHALL compute the cross-entropy loss scalar
2. WHEN `adamOptimize(W, b, gW, gb, vW, vb, sW, sb, learningRate, beta1, beta2, epsilon, t)` is called, THE WebGL_Device SHALL execute one step of the Adam optimizer and return updated parameters (W, b, vW, vb, sW, sb)

### Requirement 9: Numerical Precision Tolerance

**User Story:** As a developer, I want clearly defined precision behavior for the WebGL backend, so that I can understand when results may differ from the native backend.

#### Acceptance Criteria

1. THE WebGL_Device SHALL produce results within Float32 representable precision (approximately 7 significant decimal digits)
2. WHEN comparing WebGL results to Native_Device results for the same input, THE WebGL_Device results SHALL be within a relative tolerance of 1e-5 for element-wise operations
3. WHEN comparing WebGL results for operations involving accumulation (sum, dot, softmax), THE WebGL_Device results SHALL be within a relative tolerance of 1e-3 due to floating-point accumulation differences
4. THE WebGL_Device SHALL document precision limitations in its public API documentation

### Requirement 10: WebGL Context and Resource Lifecycle

**User Story:** As a developer, I want the WebGL backend to manage GPU resources cleanly, so that my application does not leak memory or exhaust GPU texture slots.

#### Acceptance Criteria

1. THE WebGL_Device SHALL create a single WebGL context upon construction and reuse it for all operations
2. WHEN a WebGL-allocated memory object is freed, THE WebGL_Device SHALL delete the associated texture and framebuffer from the WebGL context
3. WHEN the WebGL_Device is destroyed, THE WebGL_Device SHALL release all GPU resources and invalidate the WebGL context
4. IF the maximum number of textures is exceeded, THEN THE WebGL_Device SHALL throw a descriptive error indicating resource exhaustion
