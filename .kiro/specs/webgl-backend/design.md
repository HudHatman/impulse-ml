# Design Document: WebGL Computation Backend

## Overview

This design describes an alternative computation backend for the impulse-ml library that uses WebGL fragment shaders (via the `headless-gl` npm package) to execute matrix operations on the GPU. The WebGL backend plugs into the existing `setDevice`/`getDevice` registry and implements the same `loadModule → loadFunction → execute` interface as the native C++ device.

The core data flow is: CPU Float32Array → GPU texture upload → fragment shader execution → framebuffer readback → CPU Float32Array. Each `CalcElement` memory allocation maps to a 2D RGBA texture paired with a framebuffer object. Shader programs are compiled once per kernel name and cached for reuse across all operations on that device instance.

The backend operates under WebGL 1.0 constraints with the `OES_texture_float` extension for floating-point textures. A single WebGL context is created per `WebGLDevice` instance and shared across all allocations and kernel executions.

## Architecture

```mermaid
graph TD
    subgraph Application Layer
        CE[CalcElement / CalcMatrix2D]
        CALC[Calc.instance / Calc.exec]
    end

    subgraph Device Registry
        SD[setDevice / getDevice]
    end

    subgraph WebGL Backend
        WD[WebGLDevice]
        WM[WebGLMemory]
        MOD[WebGLModule]
        FN[WebGLFunction]
        SC[ShaderCache]
        GLSL[GLSL Kernels]
    end

    subgraph GPU Resources
        CTX[GL Context - headless-gl]
        TEX[Textures]
        FB[Framebuffers]
        PROG[Shader Programs]
    end

    CE --> SD
    CALC --> SD
    SD --> WD
    WD --> WM
    WD --> MOD
    MOD --> FN
    FN --> SC
    SC --> GLSL
    WM --> TEX
    WM --> FB
    GLSL --> PROG
    PROG --> CTX
    TEX --> CTX
    FB --> CTX
```


## Data Flow

```mermaid
sequenceDiagram
    participant App as Application Code
    participant Calc as Calc.exec()
    participant Dev as WebGLDevice
    participant Mem as WebGLMemory
    participant GL as GL Context
    participant Shader as Fragment Shader

    App->>Calc: exec("algebra", "algebra_add_matrix")
    Calc->>Dev: loadModule("algebra")
    Dev-->>Calc: WebGLModule
    Calc->>Dev: loadFunction("algebra_add_matrix")
    Dev-->>Calc: WebGLFunction
    Calc->>Dev: execute(inputs[], outputs[])
    Dev->>GL: useProgram(cachedProgram)
    Dev->>GL: bindTexture(input0.texture)
    Dev->>GL: bindTexture(input1.texture)
    Dev->>GL: bindFramebuffer(output0.framebuffer)
    Dev->>GL: drawArrays(TRIANGLE_STRIP)
    Shader->>GL: writes result to framebuffer
    GL-->>Dev: execution complete
    Dev-->>Calc: done

    App->>Mem: get()
    Mem->>GL: readPixels(framebuffer)
    GL-->>Mem: RGBA bytes
    Mem-->>App: Float32Array (decoded)
```

## Components and Interfaces

### Component 1: WebGLDevice

**Purpose**: Top-level device implementing the Device interface. Owns the GL context and shader cache.

```typescript
interface Device {
  alloc(count: number): Memory;
  loadModule(name: string): Module;
}

interface Module {
  loadFunction(name: string): KernelFunction;
}

interface KernelFunction {
  execute(inputs: Memory[], outputs: Memory[], async: boolean): void | Promise<void>;
}

class WebGLDevice {
  private gl: WebGLRenderingContext;
  private shaderCache: Map<string, WebGLProgram>;
  private quadBuffer: WebGLBuffer;

  constructor(contextWidth?: number, contextHeight?: number);
  alloc(count: number): WebGLMemory;
  loadModule(name: string): WebGLModule;
  destroy(): void;
}
```

**Responsibilities**:
- Create and own the headless-gl context (single context per instance)
- Manage the full-screen quad vertex buffer (shared across all draw calls)
- Provide shader compilation and caching
- Allocate WebGLMemory objects
- Route module/function lookups to the shader registry

### Component 2: WebGLMemory

**Purpose**: Represents a GPU-resident data buffer. Each instance owns one texture and one framebuffer.

```typescript
class WebGLMemory {
  private gl: WebGLRenderingContext;
  private texture: WebGLTexture;
  private framebuffer: WebGLFramebuffer;
  private width: number;   // matrix rows
  private height: number;  // matrix cols
  private depth: number;   // matrix depth (usually 1)
  private texWidth: number;  // texture pixel width
  private texHeight: number; // texture pixel height
  private count: number;     // total element count

  set(data: Float32Array | Float64Array): void;
  get(): Float32Array;
  free(): void;
  copyFrom(other: WebGLMemory): void;
  setWidth(w: number): void;
  setHeight(h: number): void;
  setDepth(d: number): void;
}
```

**Responsibilities**:
- Allocate a 2D RGBA float texture sized to hold `count` elements
- Attach texture to a framebuffer for render-to-texture operations
- Upload CPU data to texture via `texImage2D`
- Download GPU data to CPU via `readPixels`
- Convert Float64Array → Float32Array on `set()` when needed
- Release GL resources on `free()`

### Component 3: WebGLModule and WebGLFunction

**Purpose**: Thin routing objects that map module/kernel names to compiled shader programs.

```typescript
class WebGLModule {
  constructor(private device: WebGLDevice, private moduleName: string);
  loadFunction(kernelName: string): WebGLFunction;
}

class WebGLFunction {
  constructor(
    private device: WebGLDevice,
    private program: WebGLProgram,
    private kernelName: string,
    private executeFn: (gl: WebGLRenderingContext, inputs: WebGLMemory[], outputs: WebGLMemory[]) => void
  );
  execute(inputs: WebGLMemory[], outputs: WebGLMemory[], async: boolean): void | Promise<void>;
}
```

**Responsibilities**:
- Resolve kernel name → GLSL source → compiled program (via cache)
- Bind input textures as sampler uniforms
- Bind output framebuffer as render target
- Set dimension uniforms (texWidth, texHeight, matrixRows, matrixCols)
- Execute the draw call (full-screen quad)
- For async mode: wrap in Promise.resolve() (WebGL 1.0 is synchronous)

### Component 4: ShaderCache

**Purpose**: Compiles GLSL fragment shaders once and caches by kernel name.

```typescript
class ShaderCache {
  private cache: Map<string, WebGLProgram>;
  private gl: WebGLRenderingContext;
  private vertexShader: WebGLShader; // shared passthrough vertex shader

  getOrCompile(kernelName: string, fragmentSource: string): WebGLProgram;
  dispose(): void;
}
```


## Data Models

### Texture Encoding Strategy

Each float value occupies one pixel in the R channel of an RGBA float texture. This simplifies addressing: element index `i` maps to pixel `(i % texWidth, floor(i / texWidth))`.

```typescript
// Texture dimensions for a given element count
function computeTextureDimensions(count: number): { texWidth: number; texHeight: number } {
  // Use a width that balances GPU efficiency (power-of-2 friendly)
  // Max texture size in headless-gl is typically 4096
  const maxWidth = 4096;
  const texWidth = Math.min(count, maxWidth);
  const texHeight = Math.ceil(count / texWidth);
  return { texWidth, texHeight };
}

// Element index to texture coordinate (used in shaders)
// vec2 texCoord = vec2((float(index % texWidth) + 0.5) / float(texWidth),
//                      (float(index / texWidth) + 0.5) / float(texHeight));
```

**Why 1 float per pixel (R channel only)**:
- Simplest addressing: index → (x, y) is direct
- Avoids complex RGBA packing/unpacking logic in every shader
- OES_texture_float gives full 32-bit precision in R channel
- No alignment issues for non-multiple-of-4 element counts
- Cost: 4× texture memory usage (RGBA allocated but only R used)

### Matrix Dimension Mapping

```typescript
// Matrix logical dimensions vs texture physical dimensions
interface DimensionMapping {
  // Logical (math)
  matrixRows: number;    // CalcElement width
  matrixCols: number;    // CalcElement height
  matrixDepth: number;   // CalcElement depth
  elementCount: number;  // rows * cols * depth

  // Physical (GPU texture)
  texWidth: number;      // pixels per row in texture
  texHeight: number;     // rows in texture
}
```

### Uniform Interface for Kernels

Every shader receives these standard uniforms:

```typescript
interface KernelUniforms {
  u_texWidth: number;       // output texture width in pixels
  u_texHeight: number;      // output texture height in pixels
  u_matrixRows: number;     // logical matrix row count
  u_matrixCols: number;     // logical matrix column count
  u_count: number;          // total element count
  // Kernel-specific uniforms added per operation
}
```


## Algorithmic Pseudocode

### Shared Vertex Shader (passthrough)

All kernels share this vertex shader that renders a full-screen quad:

```glsl
attribute vec2 a_position;
varying vec2 v_texCoord;

void main() {
  v_texCoord = (a_position + 1.0) * 0.5;
  gl_Position = vec4(a_position, 0.0, 1.0);
}
```

### Element-wise Operation Pattern

All element-wise operations (add, subtract, multiply, divide, pow, etc.) follow this template:

```glsl
precision highp float;

uniform sampler2D u_inputA;
uniform sampler2D u_inputB;  // or uniform float u_scalar for scalar ops
uniform float u_texWidth;
uniform float u_texHeight;
uniform float u_count;

varying vec2 v_texCoord;

void main() {
  // Current pixel index
  float x = floor(v_texCoord.x * u_texWidth);
  float y = floor(v_texCoord.y * u_texHeight);
  float index = y * u_texWidth + x;

  // Bounds check (texture may be larger than element count)
  if (index >= u_count) {
    gl_FragColor = vec4(0.0);
    return;
  }

  // Sample inputs at same coordinate
  float a = texture2D(u_inputA, v_texCoord).r;
  float b = texture2D(u_inputB, v_texCoord).r;  // or u_scalar

  // Operation (varies per kernel)
  float result = a + b;  // algebra_add_matrix
  // float result = a - b;  // algebra_subtract
  // float result = a * b;  // algebra_multiply
  // float result = a / b;  // algebra_divide_matrix

  gl_FragColor = vec4(result, 0.0, 0.0, 1.0);
}
```


### Dot Product (Matrix Multiplication) Strategy

Matrix multiplication `C = A × B` where A is (M×K) and B is (K×N), result C is (M×N).

Each output pixel `C[row][col]` computes: `sum(A[row][k] * B[k][col])` for k=0..K-1.

The shader iterates over the shared dimension K in a loop:

```glsl
precision highp float;

uniform sampler2D u_inputA;      // M×K matrix
uniform sampler2D u_inputB;      // K×N matrix
uniform float u_texWidthA;
uniform float u_texHeightA;
uniform float u_texWidthB;
uniform float u_texHeightB;
uniform float u_texWidthOut;
uniform float u_texHeightOut;
uniform float u_M;               // rows of A / rows of result
uniform float u_K;               // cols of A / rows of B
uniform float u_N;               // cols of B / cols of result

varying vec2 v_texCoord;

vec2 indexToCoord(float idx, float texW, float texH) {
  float y = floor(idx / texW);
  float x = idx - y * texW;
  return vec2((x + 0.5) / texW, (y + 0.5) / texH);
}

void main() {
  float x = floor(v_texCoord.x * u_texWidthOut);
  float y = floor(v_texCoord.y * u_texHeightOut);
  float outIndex = y * u_texWidthOut + x;

  float row = floor(outIndex / u_N);
  float col = outIndex - row * u_N;

  if (row >= u_M || col >= u_N) {
    gl_FragColor = vec4(0.0);
    return;
  }

  float sum = 0.0;
  for (float k = 0.0; k < 4096.0; k += 1.0) {
    if (k >= u_K) break;
    // A[row][k]
    float aIdx = row * u_K + k;
    vec2 aCoord = indexToCoord(aIdx, u_texWidthA, u_texHeightA);
    float aVal = texture2D(u_inputA, aCoord).r;
    // B[k][col]
    float bIdx = k * u_N + col;
    vec2 bCoord = indexToCoord(bIdx, u_texWidthB, u_texHeightB);
    float bVal = texture2D(u_inputB, bCoord).r;
    sum += aVal * bVal;
  }

  gl_FragColor = vec4(sum, 0.0, 0.0, 1.0);
}
```

**Note**: WebGL 1.0 requires constant loop bounds. The loop upper bound (4096) is set to the max texture width. The `if (k >= u_K) break;` handles early termination.


### Multi-Pass Reduction (sum, maxCoeff)

Reductions that produce a scalar from a matrix cannot be done in a single pass (each fragment only writes to its own pixel). Strategy: iterative halving passes.

```typescript
// Pseudocode for multi-pass sum reduction
function reductionSum(gl: WebGLRenderingContext, input: WebGLMemory): WebGLMemory {
  let current = input;
  let currentCount = input.count;

  while (currentCount > 1) {
    const nextCount = Math.ceil(currentCount / 2);
    const temp = allocateTemp(nextCount);

    // Each pixel i in output reads pixels [2i] and [2i+1] from input
    // and writes their sum (or max)
    executeReductionPass(gl, current, temp, currentCount);

    if (current !== input) freeTemp(current);
    current = temp;
    currentCount = nextCount;
  }

  // Result is a single-pixel texture
  return current;
}
```

Reduction fragment shader (sum variant):

```glsl
precision highp float;

uniform sampler2D u_input;
uniform float u_inputTexWidth;
uniform float u_inputTexHeight;
uniform float u_inputCount;
uniform float u_outputTexWidth;
uniform float u_outputTexHeight;

varying vec2 v_texCoord;

vec2 indexToCoord(float idx, float texW, float texH) {
  float y = floor(idx / texW);
  float x = idx - y * texW;
  return vec2((x + 0.5) / texW, (y + 0.5) / texH);
}

void main() {
  float x = floor(v_texCoord.x * u_outputTexWidth);
  float y = floor(v_texCoord.y * u_outputTexHeight);
  float outIdx = y * u_outputTexWidth + x;

  float leftIdx = outIdx * 2.0;
  float rightIdx = leftIdx + 1.0;

  float left = texture2D(u_input, indexToCoord(leftIdx, u_inputTexWidth, u_inputTexHeight)).r;
  float right = 0.0;
  if (rightIdx < u_inputCount) {
    right = texture2D(u_input, indexToCoord(rightIdx, u_inputTexWidth, u_inputTexHeight)).r;
  }

  gl_FragColor = vec4(left + right, 0.0, 0.0, 1.0);  // or max(left, right) for maxCoeff
}
```

**Pass count**: `ceil(log2(elementCount))` passes. For a 1024-element matrix = 10 passes.


### Softmax Strategy

Softmax requires: `exp(x_i - max(x)) / sum(exp(x_i - max(x)))` computed column-wise.

Three passes:
1. **Pass 1** — find max per column (reduction within each column)
2. **Pass 2** — compute `exp(x_i - max_col)` element-wise
3. **Pass 3** — compute column sums (reduction per column), then divide each element

For simplicity in the initial implementation, steps requiring column-wise reduction use CPU readback for intermediate values, then re-upload. This can be optimized later with custom column-reduction shaders.

### Adam Optimizer Strategy

Adam updates 6 output matrices from 13 inputs. To avoid 6 separate draw calls, use a multi-output strategy:

```typescript
// Option A: Sequential draws (simple, correct)
// 6 separate shader passes, each writing one output
function adamOptimize(inputs: WebGLMemory[], outputs: WebGLMemory[]): void {
  // Pass 1: vW = beta1 * vW + (1 - beta1) * gW
  executeKernel('adam_update_v', [vW, gW, beta1Scalar], [updatedVW]);
  // Pass 2: sW = beta2 * sW + (1 - beta2) * gW^2
  executeKernel('adam_update_s', [sW, gW, beta2Scalar], [updatedSW]);
  // Pass 3: W = W - lr * vW_corrected / (sqrt(sW_corrected) + epsilon)
  executeKernel('adam_update_param', [W, updatedVW, updatedSW, lrScalar, beta1Scalar, beta2Scalar, epsilonScalar, tScalar], [updatedW]);
  // Pass 4-6: Same for b, vb, sb
  executeKernel('adam_update_v', [vb, gb, beta1Scalar], [updatedVB]);
  executeKernel('adam_update_s', [sb, gb, beta2Scalar], [updatedSB]);
  executeKernel('adam_update_param', [b, updatedVB, updatedSB, lrScalar, beta1Scalar, beta2Scalar, epsilonScalar, tScalar], [updatedB]);
}
```

### Random Number Generation

WebGL has no built-in RNG. Strategy: generate random Float32Array on CPU, upload via `set()`.

```typescript
function setRandom(memory: WebGLMemory, scale: number): void {
  const count = memory.count;
  const data = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    data[i] = (Math.random() * 2 - 1) * scale;
  }
  memory.set(data);
}
```

This avoids GPU RNG complexity while being adequate for weight initialization (done once).


### Kernel Execution Flow

```typescript
// Core execution pattern for every kernel
function executeKernel(
  gl: WebGLRenderingContext,
  program: WebGLProgram,
  inputs: WebGLMemory[],
  outputs: WebGLMemory[],
  uniforms: Record<string, number>
): void {
  gl.useProgram(program);

  // Bind input textures as samplers
  for (let i = 0; i < inputs.length; i++) {
    gl.activeTexture(gl.TEXTURE0 + i);
    gl.bindTexture(gl.TEXTURE_2D, inputs[i].texture);
    gl.uniform1i(gl.getUniformLocation(program, `u_input${i}`), i);
  }

  // Set uniforms
  for (const [name, value] of Object.entries(uniforms)) {
    gl.uniform1f(gl.getUniformLocation(program, name), value);
  }

  // Bind output framebuffer
  gl.bindFramebuffer(gl.FRAMEBUFFER, outputs[0].framebuffer);
  gl.viewport(0, 0, outputs[0].texWidth, outputs[0].texHeight);

  // Draw full-screen quad
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

  // Unbind
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
```

## Key Functions with Formal Specifications

### Function: WebGLDevice.alloc(count)

```typescript
function alloc(count: number): WebGLMemory
```

**Preconditions:**
- `count > 0`
- `count` fits within texture size limits (`count <= maxTextureSize^2`)
- GL context is valid and not destroyed

**Postconditions:**
- Returns a WebGLMemory with a valid texture and framebuffer
- `memory.count === count`
- Texture is initialized to zeros
- Framebuffer status is FRAMEBUFFER_COMPLETE


### Function: WebGLMemory.set(data)

```typescript
function set(data: Float32Array | Float64Array): void
```

**Preconditions:**
- `data.length === this.count`
- Texture and framebuffer are valid (not freed)

**Postconditions:**
- GPU texture contains the Float32-converted values from `data`
- If input was Float64Array, values are narrowed to Float32 precision
- Subsequent `get()` returns values equal to `new Float32Array(data)` within precision

### Function: WebGLMemory.get()

```typescript
function get(): Float32Array
```

**Preconditions:**
- Texture and framebuffer are valid (not freed)

**Postconditions:**
- Returns Float32Array of length `this.count`
- Values reflect the last written state (via `set()` or shader execution)

### Function: WebGLFunction.execute(inputs, outputs, async)

```typescript
function execute(inputs: WebGLMemory[], outputs: WebGLMemory[], async: boolean): void | Promise<void>
```

**Preconditions:**
- All input/output memories are valid (not freed)
- Input dimensions are compatible with the kernel (e.g., for dot: inputs[0].cols === inputs[1].rows)
- Output dimensions match expected result size

**Postconditions:**
- Output texture(s) contain the computed result
- Input textures are unmodified
- If async=true, returns a resolved Promise (WebGL 1.0 is inherently synchronous)

**Loop Invariants:**
- For multi-pass reductions: after pass `p`, element count is `ceil(originalCount / 2^p)`
- For dot product inner loop: partial sum accumulates products for indices 0..k-1

## Example Usage

```typescript
import { setDevice, getDevice } from "./Math/Computation";
import { WebGLDevice } from "./Math/Computation/WebGL/WebGLDevice";
import { Calc, CalcMatrix2D, CalcScalar } from "./Math";

// Switch to WebGL backend
const webglDevice = new WebGLDevice();
setDevice(webglDevice);

// Allocate matrices (internally creates Float32 textures)
const A = new CalcMatrix2D(3, 3).allocate().set([1, 2, 3, 4, 5, 6, 7, 8, 9]);
const B = new CalcMatrix2D(3, 3).allocate().set([9, 8, 7, 6, 5, 4, 3, 2, 1]);
const C = new CalcMatrix2D(3, 3).allocate();

// Matrix multiplication via GPU shader
new Calc().exec("algebra", "algebra_dot", false)([A, B, C]);
const result = C.get(); // Float32Array with dot product result

// Reduction (sum)
const sumResult = new CalcScalar().allocate().set([0]);
new Calc().exec("algebra", "algebra_sum", false)([A, sumResult]);
const total = sumResult.get(); // Float32Array([45])

// Cleanup
A.destroy();
B.destroy();
C.destroy();
sumResult.destroy();
webglDevice.destroy();
```

## Error Handling

### Error Scenario 1: GL Context Creation Failure

**Condition**: `headless-gl` package not available or cannot create context
**Response**: `WebGLDevice` constructor throws `Error("WebGL context creation failed: headless-gl not available")`
**Recovery**: Application falls back to Native_Device

### Error Scenario 2: OES_texture_float Extension Unavailable

**Condition**: GL context does not support float textures
**Response**: Constructor throws `Error("WebGL requires OES_texture_float extension")`
**Recovery**: Application uses Native_Device

### Error Scenario 3: Texture Size Exceeded

**Condition**: `alloc()` called with count exceeding `MAX_TEXTURE_SIZE^2`
**Response**: Throws `Error("Allocation exceeds maximum texture size (${maxSize}x${maxSize})")`
**Recovery**: Caller must split data into smaller matrices

### Error Scenario 4: Shader Compilation Failure

**Condition**: Invalid GLSL source (development-time bug)
**Response**: Throws with shader compilation log: `Error("Shader compile error [kernelName]: ${infoLog}")`
**Recovery**: Fix GLSL source


### Error Scenario 5: Operation on Freed Memory

**Condition**: `execute()`, `get()`, or `set()` called on memory after `free()`
**Response**: Throws `Error("Operation on freed WebGL memory")`
**Recovery**: Caller must allocate new memory

### Error Scenario 6: Dimension Mismatch

**Condition**: Kernel receives inputs with incompatible dimensions (e.g., dot product where A.cols ≠ B.rows)
**Response**: Throws `Error("Dimension mismatch: [operation details]")`
**Recovery**: Caller corrects dimensions

## Testing Strategy

### Unit Testing Approach

Each kernel is tested by comparing WebGL output against a known-correct CPU computation:

1. Create small matrices (2×2, 3×3, 4×4) with known values
2. Compute expected result using CPU arithmetic
3. Execute WebGL kernel
4. Compare with tolerance (1e-5 for element-wise, 1e-3 for accumulation ops)

Focus areas:
- Boundary elements (first/last pixels in texture)
- Non-power-of-2 matrix dimensions
- Single-element matrices (scalar edge case)
- Operations with zero, negative, and very large values

### Property-Based Testing Approach

**Property Test Library**: fast-check (TypeScript)

Properties verified through random matrix generation:
- Arithmetic identities (add zero, multiply by one)
- Commutativity (where applicable)
- Round-trip consistency (set/get)
- Dimension preservation for element-wise operations

### Integration Testing Approach

End-to-end test: run a small neural network training loop (2-3 iterations of forward/backward propagation + Adam optimizer) on both Native_Device and WebGL_Device, verify loss values converge similarly within Float32 tolerance.


## Performance Considerations

1. **Texture upload/download is the bottleneck** — Minimize `get()` calls; keep data on GPU between operations
2. **Single context** — All operations share one GL context to avoid context-switch overhead
3. **Shader cache** — Programs compiled once; subsequent executions are draw-call-only
4. **Reduction passes** — `log2(N)` passes for sum/max; acceptable for moderate matrix sizes
5. **Dot product** — O(K) texture lookups per output pixel; for large K (>1024), performance may degrade due to fragment shader loop length
6. **Quad vertex buffer** — Shared single VBO for all draw calls avoids repeated buffer creation
7. **Float packing** — 1 float per pixel wastes 75% of RGBA bandwidth but simplifies all shaders; can optimize later with 4-float-per-pixel packing

## Security Considerations

1. **No network access** — WebGL context is headless and local-only
2. **Resource limits** — Texture count and size bounded by GL implementation; errors surfaced to caller
3. **No shared state** — Each WebGLDevice instance owns its own GL context; no cross-device data leakage
4. **Input validation** — All public APIs validate dimensions and state before GL calls

## Module/Kernel Registry

Operations grouped by module, mapping to the existing native kernel naming convention:

### Module: "algebra"

| Kernel Name | Type | Inputs | Outputs |
|---|---|---|---|
| algebra_add_matrix | element-wise | A, B | (in-place B) |
| algebra_add_number | element-wise + scalar | A, scalar | (in-place A) |
| algebra_subtract | element-wise | A, B | result |
| algebra_multiply | element-wise | A, B | result |
| algebra_multiply_number | element-wise + scalar | A, scalar | result |
| algebra_divide_matrix | element-wise | A, B | (in-place A) |
| algebra_divide_number | element-wise + scalar | A, scalar | (in-place A) |
| algebra_pow | element-wise + scalar | A, pow | (in-place A) |
| algebra_dot | matrix multiply | A, B | result |
| algebra_sum | reduction | A | scalar |
| algebra_max_coeff | reduction | A | scalar |
| algebra_rowwise_sum | row reduction | A | col_vector |
| algebra_softmax | multi-pass | A | (in-place A) |
| algebra_leaky_relu | element-wise | A, alpha | (in-place A) |
| algebra_leaky_reluBackpropagation | element-wise | A, alpha | (in-place A) |
| algebra_forward_propagation | dot + add | W, input, b, result | result |
| algebra_cross_entropy_loss | reduction | correct, pred, eps | scalar |
| algebra_adam_optimize | multi-pass | W,b,gW,gb,vW,vb,sW,sb,lr,β1,β2,ε,t | W,b,vW,vb,sW,sb |


### Module: "matrix"

| Kernel Name | Type | Inputs | Outputs |
|---|---|---|---|
| matrix_set_zeros | fill | A | (in-place A) |
| matrix_set_random | CPU upload | A, scale | (in-place A) |
| matrix_transpose | remap | A | result |
| matrix_row | extract | A, index | result |
| matrix_col | extract | A, index | result |
| matrix_block | extract | A, rowOff, colOff, nRows, nCols | result |
| matrix_set_min | element-wise + scalar | A, min | result |
| matrix_set_max | element-wise + scalar | A, max | result |

## File Structure

New files to be created within the existing project structure:

```
src/typescript/Math/Computation/
├── index.ts                      (existing — add WebGL exports)
├── utils.ts                      (existing — unchanged)
└── WebGL/
    ├── index.ts                  (barrel export)
    ├── WebGLDevice.ts            (Device implementation)
    ├── WebGLMemory.ts            (Texture/framebuffer memory)
    ├── WebGLModule.ts            (Module routing)
    ├── WebGLFunction.ts          (Kernel execution)
    ├── ShaderCache.ts            (Compile + cache programs)
    ├── shaders/
    │   ├── vertex.glsl           (shared passthrough vertex shader)
    │   ├── elementwise.glsl      (template for element-wise ops)
    │   ├── dot.glsl              (matrix multiplication)
    │   ├── reduction.glsl        (sum/max multi-pass)
    │   ├── transpose.glsl        (matrix transpose)
    │   ├── softmax.glsl          (multi-pass softmax)
    │   ├── adam.glsl             (Adam optimizer passes)
    │   ├── extract.glsl          (row/col/block extraction)
    │   └── activation.glsl       (leakyRelu, forward prop)
    └── kernelRegistry.ts         (maps kernel names → shader sources + execution fns)
```

## Dependencies

| Package | Purpose | Version |
|---|---|---|
| `gl` | headless-gl — provides WebGL context in Node.js without display | ^6.0.2 |
| `fast-check` | Property-based testing library (dev dependency) | ^3.x |


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Memory Round-Trip Consistency

For any Float32Array `data` of length N, if `memory.set(data)` is called followed by `memory.get()`, the returned array SHALL be identical to `data` element-for-element.

**Validates: Requirements 2.1, 2.2, 2.3**

### Property 2: Element-wise Addition Identity

For any matrix A, computing `add(A, zeros)` where zeros is a matrix of all zeros with the same dimensions SHALL produce a result identical to A within Float32 precision.

**Validates: Requirements 3.1, 9.1**

### Property 3: Element-wise Multiplication Identity

For any matrix A, computing `multiply(A, ones)` where ones is a matrix of all ones with the same dimensions SHALL produce a result identical to A within Float32 precision.

**Validates: Requirements 3.4, 9.1**

### Property 4: Dot Product Dimension Correctness

For any matrix A of dimensions (M×K) and matrix B of dimensions (K×N), `dot(A, B)` SHALL produce a result with exactly M×N elements.

**Validates: Requirements 4.1**

### Property 5: Transpose Involution

For any matrix A, `transpose(transpose(A))` SHALL produce a result identical to A.

**Validates: Requirements 4.2**

### Property 6: Sum Correctness Against CPU

For any matrix A, the WebGL `sum(A)` result SHALL be within relative tolerance 1e-3 of the CPU-computed sum of all elements in A.

**Validates: Requirements 5.1, 9.3**

### Property 7: Set Zeros Invariant

For any allocated matrix A, after calling `setZeros(A)`, all elements retrieved by `get()` SHALL be exactly 0.0.

**Validates: Requirements 6.1**


### Property 8: Float64 to Float32 Narrowing on Set

For any Float64Array `data`, calling `memory.set(data)` followed by `memory.get()` SHALL return values equal to `new Float32Array(data)` — i.e., the same narrowing JavaScript applies when constructing a Float32Array from Float64Array source.

**Validates: Requirements 2.2, 2.3, 9.1**

### Property 9: Element-wise Operation Commutativity (Addition)

For any two matrices A and B of equal dimensions, `add(A, B)` and `add(B, A)` SHALL produce identical results within Float32 precision.

**Validates: Requirements 3.1**

### Property 10: Dot Product Associativity with Scalar

For any matrix A (M×K), matrix B (K×N), and scalar s, `dot(A, multiply(B, s))` SHALL produce results within tolerance 1e-3 of `multiply(dot(A, B), s)`.

**Validates: Requirements 3.5, 4.1, 9.3**

### Property 11: Reduction Max is an Upper Bound

For any matrix A, the result of `maxCoeff(A)` SHALL be greater than or equal to every element in A.

**Validates: Requirements 5.2**

### Property 12: Resource Cleanup Completeness

For any sequence of `alloc()` and `free()` operations, after all allocated memories are freed, the WebGL context SHALL have zero active textures and zero active framebuffers.

**Validates: Requirements 10.2, 10.3**

### Property 13: Device Interface Equivalence

For any operation available through `Calc.instance()`, calling it with the WebGL_Device active SHALL produce results within the documented tolerance (1e-5 element-wise, 1e-3 accumulation) of the same operation with Native_Device, given the same input narrowed to Float32.

**Validates: Requirements 1.4, 9.2, 9.3**
