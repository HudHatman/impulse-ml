# Implementation Plan

## Overview

This plan breaks down the WebGL computation backend into 12 focused implementation tasks. Tasks are ordered so that foundational infrastructure (memory, shader cache, device) is built first, followed by kernels grouped by operation type, and finally integration and testing.

## Task Dependency Graph

```json
{
  "waves": [
    {
      "wave": 1,
      "tasks": [1]
    },
    {
      "wave": 2,
      "tasks": [2, 3]
    },
    {
      "wave": 3,
      "tasks": [4]
    },
    {
      "wave": 4,
      "tasks": [5, 6, 7, 8, 11]
    },
    {
      "wave": 5,
      "tasks": [9, 10]
    },
    {
      "wave": 6,
      "tasks": [12]
    }
  ]
}
```

## Tasks

- [x] 1. Project setup and dependencies
  - [x] 1.1 Install `gl` (headless-gl) as a production dependency and `fast-check` as a dev dependency
  - [x] 1.2 Create folder structure `src/typescript/Math/Computation/WebGL/` with `shaders/` subdirectory
  - [x] 1.3 Create barrel export file `src/typescript/Math/Computation/WebGL/index.ts`
  - [x] 1.4 Configure test runner (jest or vitest) with TypeScript support for WebGL tests

- [x] 2. WebGLMemory implementation
  - [x] 2.1 Implement `WebGLMemory` class with texture and framebuffer allocation using `computeTextureDimensions` logic (1 float per R channel pixel)
  - [x] 2.2 Implement `set(data)` method with Float64Array to Float32Array conversion and `texImage2D` upload
  - [x] 2.3 Implement `get()` method with `readPixels` readback returning Float32Array
  - [x] 2.4 Implement `free()` to delete texture and framebuffer resources, and `copyFrom()` for GPU-to-GPU copy
  - [x] 2.5 Implement `setWidth`, `setHeight`, `setDepth` dimension setters and freed-state guard checks

- [x] 3. ShaderCache implementation
  - [x] 3.1 Implement shared passthrough vertex shader (vertex.glsl content as string constant)
  - [x] 3.2 Implement `ShaderCache` class with `getOrCompile(kernelName, fragmentSource)` method and Map-based caching
  - [x] 3.3 Implement `dispose()` method to delete all cached programs and the shared vertex shader

- [x] 4. WebGLDevice, WebGLModule, and WebGLFunction
  - [x] 4.1 Implement `WebGLDevice` constructor — create headless-gl context, verify OES_texture_float, initialize quad buffer and ShaderCache
  - [x] 4.2 Implement `WebGLDevice.alloc(count)` returning a `WebGLMemory` instance
  - [x] 4.3 Implement `WebGLDevice.loadModule(name)` returning a `WebGLModule` and `WebGLDevice.destroy()` cleanup
  - [x] 4.4 Implement `WebGLModule.loadFunction(name)` that resolves kernel via registry and returns `WebGLFunction`
  - [x] 4.5 Implement `WebGLFunction.execute(inputs, outputs, async)` — bind textures, set uniforms, draw quad, handle async via Promise.resolve()

- [x] 5. Element-wise arithmetic kernels
  - [x] 5.1 Implement kernel registry structure (`kernelRegistry.ts`) mapping kernel names to GLSL sources and execution functions
  - [x] 5.2 Implement `algebra_add_matrix` and `algebra_add_number` fragment shaders and register them
  - [x] 5.3 Implement `algebra_subtract`, `algebra_multiply`, `algebra_multiply_number` fragment shaders
  - [x] 5.4 Implement `algebra_divide_matrix`, `algebra_divide_number`, `algebra_pow` fragment shaders
  - [x] 5.5 Implement `matrix_set_min` and `matrix_set_max` fragment shaders

- [x] 6. Matrix utility kernels
  - [x] 6.1 Implement `matrix_set_zeros` kernel (fill shader writing 0.0)
  - [x] 6.2 Implement `matrix_set_random` kernel using CPU-side Float32Array generation and upload
  - [x] 6.3 Implement `matrix_transpose` fragment shader with row/col index remapping
  - [x] 6.4 Implement `matrix_row`, `matrix_col`, and `matrix_block` extraction fragment shaders

- [x] 7. Matrix multiplication and row-wise sum kernels
  - [x] 7.1 Implement `algebra_dot` fragment shader with loop over shared dimension K (constant upper bound 4096, early break)
  - [x] 7.2 Implement `algebra_rowwise_sum` fragment shader summing columns per row
  - [x] 7.3 Implement `algebra_forward_propagation` kernel (dot plus bias add in sequence)

- [x] 8. Reduction kernels (sum, maxCoeff)
  - [x] 8.1 Implement multi-pass reduction infrastructure — temp texture allocation, iterative halving loop
  - [x] 8.2 Implement `algebra_sum` reduction fragment shader (pairwise addition per pass)
  - [x] 8.3 Implement `algebra_max_coeff` reduction fragment shader (pairwise max per pass)

- [x] 9. Activation and softmax kernels
  - [x] 9.1 Implement `algebra_leaky_relu` fragment shader (max(alpha*x, x) element-wise)
  - [x] 9.2 Implement `algebra_leaky_reluBackpropagation` fragment shader (derivative: 1 if x>0, alpha otherwise)
  - [x] 9.3 Implement `algebra_softmax` multi-pass kernel (find column max, compute exp, compute column sums, divide)

- [x] 10. Loss and optimizer kernels
  - [x] 10.1 Implement `algebra_cross_entropy_loss` kernel (element-wise log plus reduction to scalar)
  - [x] 10.2 Implement Adam optimizer sub-kernels (`adam_update_v`, `adam_update_s`, `adam_update_param`)
  - [x] 10.3 Implement `algebra_adam_optimize` orchestration executing 6 sequential passes for W, b, vW, vb, sW, sb

- [x] 11. Integration and exports
  - [x] 11.1 Export `WebGLDevice` from `src/typescript/Math/Computation/WebGL/index.ts` barrel
  - [x] 11.2 Update `src/typescript/Math/Computation/index.ts` to re-export the WebGL module
  - [x] 11.3 Verify `setDevice(new WebGLDevice())` integrates with existing `Calc.exec()` flow without changes to Calc

- [x] 12. Unit and property-based tests
  - [x] 12.1 Write memory round-trip tests — set/get with Float32Array and Float64Array, verify Property 1 and Property 8
  - [x] 12.2 Write element-wise operation tests — add, subtract, multiply, divide, pow, setMin, setMax with known values and tolerance checks
  - [x] 12.3 Write matrix operation tests — dot product dimensions, transpose involution, row/col/block extraction, clone, newInstance
  - [x] 12.4 Write reduction tests — sum and maxCoeff against CPU reference with 1e-3 tolerance
  - [x] 12.5 Write activation and loss tests — leakyRelu, softmax, crossEntropyLoss, adamOptimize against expected values

## Notes

- All kernels use Float32 precision; tolerance of 1e-5 for element-wise ops and 1e-3 for accumulation ops when comparing to CPU reference
- WebGL 1.0 requires constant loop bounds in shaders — dot product uses upper bound of 4096 with early break
- The `async` parameter in `execute()` wraps result in `Promise.resolve()` since WebGL 1.0 is inherently synchronous
- Random number generation (`matrix_set_random`) happens on CPU and is uploaded via `set()` — no GPU RNG needed
- Softmax and Adam optimizer use multi-pass execution (multiple draw calls per logical operation)
