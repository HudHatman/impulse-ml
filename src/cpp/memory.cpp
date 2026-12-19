#include "memory.hpp"

namespace {

struct MemoryTemplates {
  v8::Global<v8::Function> constructor;
  v8::Global<v8::Function> freeFunction;
  v8::Global<v8::Function> setFunction;
  v8::Global<v8::Function> getFunction;
  v8::Global<v8::Function> setWidthFunction;
  v8::Global<v8::Function> setHeightFunction;
  v8::Global<v8::Function> setDepthFunction;
  v8::Global<v8::Function> cloneFunction;
  v8::Global<v8::Function> copyFromFunction;
  v8::Global<v8::Function> resideFunction;
};

MemoryTemplates *memoryTemplates = nullptr;

}

v8::Local<v8::Object> Addon::Memory::NewInstance(v8::Isolate *isolate, Native::Memory * mem) {
  v8::Local<v8::Context> context = isolate->GetCurrentContext();
  if (memoryTemplates == nullptr) {
    memoryTemplates = new MemoryTemplates();
    auto remember = [&](v8::FunctionCallback callback) {
      return v8::FunctionTemplate::New(isolate, callback)->GetFunction(context).ToLocalChecked();
    };
    v8::Local<v8::FunctionTemplate> tpl = v8::FunctionTemplate::New(isolate, Addon::Memory::New);
    tpl->SetClassName(v8::String::NewFromUtf8(isolate, "NativeMemory").ToLocalChecked());
    tpl->InstanceTemplate()->SetInternalFieldCount(7);
    memoryTemplates->constructor.Reset(isolate, tpl->GetFunction(context).ToLocalChecked());
    memoryTemplates->freeFunction.Reset(isolate, remember(Addon::Memory::free));
    memoryTemplates->setFunction.Reset(isolate, remember(Addon::Memory::set));
    memoryTemplates->getFunction.Reset(isolate, remember(Addon::Memory::get));
    memoryTemplates->setWidthFunction.Reset(isolate, remember(Addon::Memory::setWidth));
    memoryTemplates->setHeightFunction.Reset(isolate, remember(Addon::Memory::setHeight));
    memoryTemplates->setDepthFunction.Reset(isolate, remember(Addon::Memory::setDepth));
    memoryTemplates->cloneFunction.Reset(isolate, remember(Addon::Memory::clone));
    memoryTemplates->copyFromFunction.Reset(isolate, remember(Addon::Memory::copyFrom));
    memoryTemplates->resideFunction.Reset(isolate, remember(Addon::Memory::reside));
  }

  v8::Local<v8::Object> memoryInstance = memoryTemplates->constructor.Get(isolate)
      ->NewInstance(context)
      .ToLocalChecked();

  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "size").ToLocalChecked(), v8::Number::New(isolate, (int) mem->getSize())).ToChecked();
  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "free").ToLocalChecked(), memoryTemplates->freeFunction.Get(isolate)).ToChecked();
  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "set").ToLocalChecked(), memoryTemplates->setFunction.Get(isolate)).ToChecked();
  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "get").ToLocalChecked(), memoryTemplates->getFunction.Get(isolate)).ToChecked();
  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "setWidth").ToLocalChecked(), memoryTemplates->setWidthFunction.Get(isolate)).ToChecked();
  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "setHeight").ToLocalChecked(), memoryTemplates->setHeightFunction.Get(isolate)).ToChecked();
  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "setDepth").ToLocalChecked(), memoryTemplates->setDepthFunction.Get(isolate)).ToChecked();
  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "clone").ToLocalChecked(), memoryTemplates->cloneFunction.Get(isolate)).ToChecked();
  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "copyFrom").ToLocalChecked(), memoryTemplates->copyFromFunction.Get(isolate)).ToChecked();
  memoryInstance->Set(context, v8::String::NewFromUtf8(isolate, "reside").ToLocalChecked(), memoryTemplates->resideFunction.Get(isolate)).ToChecked();

  mem->wrap(memoryInstance);

  return memoryInstance;
}

/*
size_t NodeNativeMemory::Memory::getSize() {
  return this->size;
}

void NodeNativeMemory::Memory::_get(void * to) {
  CUresult res = cuCtxPushCurrent(this->contextPtr);
  if (res != CUDA_SUCCESS) {
    return;
  }

  res = cuMemcpyDtoH(to, this->devicePtr, this->size * sizeof(double));

  if (res != CUDA_SUCCESS) {
    return;
  }

  CUcontext originalContext;
  cuCtxPopCurrent(&originalContext);
}

NodeNativeMemory::Memory * NodeNativeMemory::Memory::_set(double * input, bool async) {
  CUresult error;

  error = cuCtxSetCurrent(this->contextPtr);
  if (error != CUDA_SUCCESS) {
    return this;
  }

  if (async) {
    error = cuMemcpyHtoDAsync(this->devicePtr, input, this->size * sizeof(double), 0);
  } else {
    error = cuMemcpyHtoD(this->devicePtr, input, this->size * sizeof(double));
  }

  if (error != CUDA_SUCCESS) {
    return this;
  }

  this->isSet = true;
  return this;
}

NodeNativeMemory::NativeMemory * NodeNativeMemory::Memory::_alloc(const size_t size) {
  CUdevice cudevice;
  CUcontext cucontext;
  CUresult cuerror;

  cuerror = cuDeviceGet(&cudevice, this->device->deviceId);
  if (cuerror != CUDA_SUCCESS) {
    return this;
  }

  unsigned int flags = 0;
  cuerror = cuCtxCreate(&cucontext, flags, cudevice);
  if (cuerror != CUDA_SUCCESS) {
    return this;
  }

  cuerror = cuCtxSetCurrent(cucontext);
  if (cuerror != CUDA_SUCCESS) {
    return this;
  }

  CUdeviceptr ptr;
  cuerror = cuMemAlloc(&ptr, sizeof(double) * size);

  if (cuerror != CUDA_SUCCESS) {
    return this;
  }

  this->size = size;
  this->devicePtr = ptr;
  this->contextPtr = cucontext;

  return this;
}

NodeNativeMemory::Memory * NodeNativeMemory::Memory::_free() {
  CUresult error = cuCtxSetCurrent(this->contextPtr);
  if (error != CUDA_SUCCESS) {
    return this;
  }

  error = cuMemFree(this->devicePtr);

  if (error != CUDA_SUCCESS) {
    return this;
  }

  this->devicePtr = 0;
  this->contextPtr = 0;
  this->size = 0;
  this->isSet = false;

  return this;
}

*/
void Addon::Memory::clone(const v8::FunctionCallbackInfo <v8::Value> &args) {
  v8::Isolate* isolate = args.GetIsolate();
  v8::Local<v8::Context> context = isolate->GetCurrentContext();
  v8::Local<v8::Object> instance = args.This();

  Native::Memory *m = Native::ObjectWrap::Unwrap<Native::Memory>(instance);
  Native::Memory * clone = m->clone();

  args.GetReturnValue().Set(Addon::Memory::NewInstance(isolate, clone));
}
void Addon::Memory::setWidth(const v8::FunctionCallbackInfo <v8::Value> &args) {
  v8::Isolate* isolate = args.GetIsolate();
  v8::Local<v8::Context> context = isolate->GetCurrentContext();
  v8::Local<v8::Object> instance = args.This();

  if (args.Length() < 1 || !args[0]->IsNumber()) {
    isolate->ThrowException(v8::Exception::TypeError(
        v8::String::NewFromUtf8(isolate, "Argument 0 must be a number.").ToLocalChecked()));
    return;
  }

  Native::Memory *m = Native::ObjectWrap::Unwrap<Native::Memory>(instance);
  int rows = args[0]->Int32Value(context).ToChecked();
  m->setRows(rows);

  args.GetReturnValue().Set(instance);
}

void Addon::Memory::setHeight(const v8::FunctionCallbackInfo <v8::Value> &args) {
  v8::Isolate* isolate = args.GetIsolate();
  v8::Local<v8::Context> context = isolate->GetCurrentContext();
  v8::Local<v8::Object> instance = args.This();

  if (args.Length() < 1 || !args[0]->IsNumber()) {
    isolate->ThrowException(v8::Exception::TypeError(
        v8::String::NewFromUtf8(isolate, "Argument 0 must be a number.").ToLocalChecked()));
    return;
  }

  Native::Memory *m = Native::ObjectWrap::Unwrap<Native::Memory>(instance);
  int cols = args[0]->Int32Value(context).ToChecked();
  m->setCols(cols);

  args.GetReturnValue().Set(instance);
}

void Addon::Memory::reside(const v8::FunctionCallbackInfo <v8::Value> &args) {
  v8::Isolate* isolate = args.GetIsolate();
  v8::Local<v8::Object> instance = args.This();
  if (args.Length() < 1 || !args[0]->IsBoolean()) {
    isolate->ThrowException(v8::Exception::TypeError(
        v8::String::NewFromUtf8(isolate, "Argument 0 must be a boolean.").ToLocalChecked()));
    return;
  }
  Native::Memory *m = Native::ObjectWrap::Unwrap<Native::Memory>(instance);
  m->reside(args[0]->BooleanValue(isolate));
  args.GetReturnValue().Set(instance);
}

void Addon::Memory::copyFrom(const v8::FunctionCallbackInfo <v8::Value> &args) {
  v8::Isolate* isolate = args.GetIsolate();
  v8::Local<v8::Context> context = isolate->GetCurrentContext();
  v8::Local<v8::Object> instance = args.This();

  if (args.Length() < 1 || !args[0]->IsObject()) {
    isolate->ThrowException(v8::Exception::TypeError(
        v8::String::NewFromUtf8(isolate, "Argument 0 must be a object.").ToLocalChecked()));
    return;
  }

  Native::Memory *m = Native::ObjectWrap::Unwrap<Native::Memory>(instance);
  v8::Local<v8::Object> _from = args[0].As<v8::Object>();
  Native::Memory *from = Native::ObjectWrap::Unwrap<Native::Memory>(_from);
  m->copyFrom(from);

  args.GetReturnValue().Set(instance);
}

void Addon::Memory::setDepth(const v8::FunctionCallbackInfo <v8::Value> &args) {
  v8::Isolate* isolate = args.GetIsolate();
  v8::Local<v8::Context> context = isolate->GetCurrentContext();
  v8::Local<v8::Object> instance = args.This();

  if (args.Length() < 1 || !args[0]->IsNumber()) {
    isolate->ThrowException(v8::Exception::TypeError(
        v8::String::NewFromUtf8(isolate, "Argument 0 must be a number.").ToLocalChecked()));
    return;
  }

  Native::Memory *m = Native::ObjectWrap::Unwrap<Native::Memory>(instance);
  int depth = args[0]->Int32Value(context).ToChecked();
  m->setDepth(depth);

  args.GetReturnValue().Set(instance);
}

void Addon::Memory::free(const v8::FunctionCallbackInfo <v8::Value> &args) {
  v8::Local<v8::Object> instance = args.This();

  Native::Memory *m = Native::ObjectWrap::Unwrap<Native::Memory>(instance);
  m->free();

  args.GetReturnValue().Set(instance);
}

void Addon::Memory::set(const v8::FunctionCallbackInfo <v8::Value> &args) {
  v8::Isolate* isolate = args.GetIsolate();
  v8::Local<v8::Object> instance = args.This();

  if (!args[0]->IsFloat64Array()) {
    isolate->ThrowException(v8::Exception::TypeError(
    v8::String::NewFromUtf8(isolate, "Argument 0 is not Float64Array").ToLocalChecked()));
    return;
  }
  bool async = args.Length() >= 2 && args[1]->IsTrue();

  v8::Local<v8::Float64Array> jsArray = args[0].As<v8::Float64Array>();
  std::shared_ptr<v8::BackingStore> backingStore = jsArray->Buffer()->GetBackingStore();
  double* hostInput = static_cast<double*>(backingStore->Data());

  Native::Memory *m = Native::ObjectWrap::Unwrap<Native::Memory>(instance);
  m->set(hostInput, async);

  args.GetReturnValue().Set(instance);
}

void Addon::Memory::get(const v8::FunctionCallbackInfo <v8::Value> &args) {
  v8::Isolate* isolate = args.GetIsolate();
  v8::Local<v8::Object> instance = args.This();

  Native::Memory *m = Native::ObjectWrap::Unwrap<Native::Memory>(instance);

  v8::Local<v8::ArrayBuffer> arrayBuffer = v8::ArrayBuffer::New(isolate, m->getSize() * sizeof(double));
  std::shared_ptr<v8::BackingStore> backingStore = arrayBuffer->GetBackingStore();

  m->get(backingStore->Data());

  v8::Local<v8::Float64Array> float64Array = v8::Float64Array::New(arrayBuffer, 0, m->getSize());
  args.GetReturnValue().Set(float64Array);
}

void Addon::Memory::New(const v8::FunctionCallbackInfo <v8::Value> &args) {

}

void Addon::Memory::Initialize(v8::Local<v8::Object> exports, v8::Local<v8::Context> context, v8::Isolate* isolate) {

}