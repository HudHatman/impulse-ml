// Jest setup file to initialize native modules before tests run
const path = require('path');
const os = require('os');
const process = require('process');
const Module = require('module');

// Initialize the native addon
const addonPath = path.resolve(__dirname, './build/Release/node_native_memory.node');
const m = new Module(addonPath, null);
m.filename = addonPath;

process.dlopen(m, addonPath, os.constants.dlopen.RTLD_NOW | os.constants.dlopen.RTLD_GLOBAL);

const native = m.exports;
// Set module path to project root - the C++ code will append '/src/cpp/modules' to this
native.setModulePath(path.resolve(__dirname, './'));

console.log('Native module initialized for tests with module path:', path.resolve(__dirname, './'));
