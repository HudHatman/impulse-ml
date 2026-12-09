#include <string>
#include <cstring>
#include <iostream>
#include <cstdlib>

#include <v8.h>
#include <node.h>
#include <node_buffer.h>
#include <node_object_wrap.h>

#include <cuda_runtime.h>

#include "native_memory.hpp"

size_t Native::Memory::getSize() {
    return this->_size;
}

Native::Memory * Native::Memory::setSize(size_t size) {
    this->_size = size;
    return this;
}

void Native::Memory::wrap(v8::Local<v8::Object> instance) {
    this->Wrap(instance);
}

void Native::Memory::cudaAlloc(size_t size) {
    this->_devicePointer = nullptr;
    this->_size = size;
    if (size == 0) {
        this->_alloc = true;
        return;
    }
    // Same pool as cudaFreeAsync. cudaMalloc ignores that pool, so every
    // training step reserved a fresh driver block until the card was full.
    cudaError_t err = cudaMallocAsync(reinterpret_cast<void **>(&this->_devicePointer), sizeof(double) * size, 0);
    if (err != cudaSuccess) {
        this->_devicePointer = nullptr;
        this->_alloc = false;
        std::cerr << "cudaMallocAsync: " << cudaGetErrorString(err) << std::endl;
        cudaGetLastError();
        return;
    }
    this->_alloc = true;
}

void Native::Memory::cudaSet(double * input, bool) {
    if (this->_size == 1 && input != nullptr) {
        this->_hostScalar = input[0];
    } else {
        this->_hostScalar = 0;
    }
    if (this->_size == 0 || this->_devicePointer == nullptr || input == nullptr) {
        return;
    }
    // Synchronous: the JS buffer may be released as soon as set() returns.
    cudaError_t err = cudaMemcpy(this->_devicePointer, input, this->_size * sizeof(double), cudaMemcpyHostToDevice);
    if (err != cudaSuccess) {
        std::cerr << "cudaMemcpy HtoD: " << cudaGetErrorString(err) << std::endl;
    }
}

void Native::Memory::cudaFree() {
    if (this->_devicePointer != nullptr) {
        cudaError_t err = cudaFreeAsync(this->_devicePointer, 0);
        if (err != cudaSuccess) {
            cudaGetLastError();
            ::cudaFree(this->_devicePointer);
        }
        this->_devicePointer = nullptr;
    }
    this->_alloc = false;
    this->_size = 0;
    this->_hostScalar = 0;
}

void Native::Memory::cudaGet(void * input, bool) {
    if (this->_size == 0 || this->_devicePointer == nullptr || input == nullptr) {
        return;
    }
    cudaError_t err = cudaMemcpy(input, this->_devicePointer, this->_size * sizeof(double), cudaMemcpyDeviceToHost);
    if (err != cudaSuccess) {
        std::cerr << "cudaMemcpy DtoH: " << cudaGetErrorString(err) << std::endl;
        return;
    }
    if (this->_size == 1) {
        this->_hostScalar = static_cast<double *>(input)[0];
    }
}

void Native::Memory::setIsGPU(bool value) {
    this->_isGPU = value;
}

void Native::Memory::copyFrom(Native::Memory * other) {
    this->_hostScalar = other->getHostScalar();
    this->setRows(other->getRows());
    this->setCols(other->getCols());
    this->setDepth(other->getDepth());
    const size_t bytes = other->getSize() * sizeof(double);
    if (bytes == 0) {
        this->_alloc = true;
        return;
    }
    double * dst = this->getPointer();
    double * src = other->getPointer();
    if (dst == nullptr || src == nullptr) {
        return;
    }
    if (!this->_isGPU && !other->_isGPU) {
        std::memcpy(dst, src, bytes);
    } else {
        cudaMemcpyKind kind = cudaMemcpyHostToHost;
        if (this->_isGPU && other->_isGPU) kind = cudaMemcpyDeviceToDevice;
        else if (this->_isGPU) kind = cudaMemcpyHostToDevice;
        else kind = cudaMemcpyDeviceToHost;
        cudaError_t err = cudaMemcpy(dst, src, bytes, kind);
        if (err != cudaSuccess) {
            std::cerr << "cudaMemcpy copyFrom: " << cudaGetErrorString(err) << std::endl;
        }
    }
    this->_alloc = true;
}

void Native::Memory::reside(bool gpu) {
    if (gpu == this->_isGPU) {
        return;
    }
    if (!this->_alloc) {
        this->_isGPU = gpu;
        this->_isCPU = !gpu;
        return;
    }
    const size_t bytes = this->_size * sizeof(double);
    if (gpu) {
        double * device = nullptr;
        if (this->_size > 0) {
            cudaError_t err = cudaMallocAsync(reinterpret_cast<void **>(&device), bytes, 0);
            if (err != cudaSuccess) {
                std::cerr << "cudaMallocAsync reside: " << cudaGetErrorString(err) << std::endl;
                return;
            }
            if (this->_RAMPointer != nullptr) {
                err = cudaMemcpy(device, this->_RAMPointer, bytes, cudaMemcpyHostToDevice);
                if (err != cudaSuccess) {
                    std::cerr << "cudaMemcpy reside HtoD: " << cudaGetErrorString(err) << std::endl;
                }
            }
        }
        if (this->_RAMPointer != nullptr) {
            std::free(this->_RAMPointer);
            this->_RAMPointer = nullptr;
        }
        this->_devicePointer = device;
        this->_isGPU = true;
        this->_isCPU = false;
        return;
    }

    double * host = nullptr;
    if (this->_size > 0) {
        host = static_cast<double *>(std::malloc(bytes));
        if (this->_devicePointer != nullptr && host != nullptr) {
            cudaError_t err = cudaMemcpy(host, this->_devicePointer, bytes, cudaMemcpyDeviceToHost);
            if (err != cudaSuccess) {
                std::cerr << "cudaMemcpy reside DtoH: " << cudaGetErrorString(err) << std::endl;
            } else if (this->_size == 1) {
                this->_hostScalar = host[0];
            }
        }
    }
    if (this->_devicePointer != nullptr) {
        ::cudaFree(this->_devicePointer);
        this->_devicePointer = nullptr;
    }
    this->_RAMPointer = host;
    this->_isGPU = false;
    this->_isCPU = true;
}

void Native::Memory::setIsCPU(bool value) {
    this->_isCPU = value;
}

void Native::Memory::alloc(size_t size) {
    if (this->_isGPU) {
        this->cudaAlloc(size);
    } else {
        this->ramAlloc(size);
    }
}

void Native::Memory::set(double * input, bool async) {
    if (this->_isGPU) {
        this->cudaSet(input, async);
    } else {
        this->ramSet(input, async);
    }
}

void Native::Memory::get(void * input, bool async) {
    if (this->_isGPU) {
        this->cudaGet(input, async);
    } else {
        this->ramGet(input, async);
    }
}

void Native::Memory::free() {
    if (this->_isGPU) {
        this->cudaFree();
    } else {
        this->ramFree();
    }
}

void Native::Memory::ramAlloc(size_t size) {
   this->_RAMPointer = static_cast<double *>(malloc(sizeof(double) * size));
   this->_alloc = true;
   this->_size = size;
}

void Native::Memory::ramSet(double * input, bool) {
    std::memcpy(static_cast<void *>(this->_RAMPointer), static_cast<void *>(input), this->getSize() * sizeof(double));
    if (this->_size == 1 && input != nullptr) {
        this->_hostScalar = input[0];
    } else {
        this->_hostScalar = 0;
    }
}

void Native::Memory::ramFree() {
    if (this->_RAMPointer) {
        std::free(this->_RAMPointer);
        this->_RAMPointer = nullptr;
        this->_alloc = false;
        this->_size = 0;
    }
}

void Native::Memory::ramGet(void * input, bool async) {
    std::memcpy(input, static_cast<void*>(this->_RAMPointer), this->getSize() * sizeof(double));
}

Native::Memory * Native::Memory::clone() {
    Native::Memory * result = new Native::Memory(this->_deviceId);
    result->setIsGPU(this->_isGPU);
    result->setIsCPU(this->_isCPU);
    result->alloc(this->getSize());
    result->copyFrom(this);
    return result;
}
/*CUdeviceptr * Native::Memory::getDevicePtr() {
    return &this->cudeviceptr;
}*/

