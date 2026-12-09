#include <string>
#include <cstring>
#include <iostream>

#include <v8.h>
#include <node.h>
#include <node_buffer.h>
#include <node_object_wrap.h>

//#include <cuda.h>
//#include <cuda_runtime.h>

#include <cuda_runtime.h>

#include "native_device.hpp"

Native::Memory * Native::Device::alloc(size_t size) {
    Native::Memory * memory = new Native::Memory(this->getDeviceId());
    memory->setSize(size);
    memory->setIsGPU(this->_isGPU);
    memory->setIsCPU(this->_isCPU);

    memory->alloc(size);

    return memory;
}

int Native::Device::getDeviceId() { return this->_deviceId; }

void Native::Device::getComputeCapability(int * minor, int * major) {
    if (minor) *minor = this->_minor;
    if (major) *major = this->_major;
}

void Native::Device::wrap(v8::Local<v8::Object> instance) {
    this->Wrap(instance);
}

size_t Native::Device::getTotalMemory() {
    return this->_totalMemory;
}

std::string Native::Device::getDeviceName() {
    return this->_name;
}

std::string Native::Device::activate() {
    const int deviceId = this->_deviceId < 0 ? 0 : this->_deviceId;
    cudaError_t err = cudaSetDevice(deviceId);
    if (err != cudaSuccess) {
        return std::string("cudaSetDevice: ") + cudaGetErrorString(err);
    }
    err = cudaDeviceSynchronize();
    if (err != cudaSuccess) {
        return std::string("cudaDeviceSynchronize: ") + cudaGetErrorString(err);
    }
    cudaDeviceProp prop;
    err = cudaGetDeviceProperties(&prop, deviceId);
    if (err != cudaSuccess) {
        return std::string("cudaGetDeviceProperties: ") + cudaGetErrorString(err);
    }
    this->_name = prop.name;
    this->_totalMemory = prop.totalGlobalMem;
    this->_major = prop.major;
    this->_minor = prop.minor;
    return "";
}

void Native::Device::setIsGPU(bool value) {
    this->_isGPU = value;
}

void Native::Device::setIsCPU(bool value) {
    this->_isCPU = value;
}

bool Native::Device::getIsGPU() {
    return this->_isGPU;
}

bool Native::Device::getIsCPU() {
    return this->_isCPU;
}
