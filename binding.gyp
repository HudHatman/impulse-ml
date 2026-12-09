{
  "targets": [
    {
      "target_name": "node_native_memory",
      "sources": [
        "src/cpp/native/native_device.cpp",
        "src/cpp/native/native_memory.cpp",
        "src/cpp/native/native_module.cpp",
        "src/cpp/native/native_function.cpp",
        "src/cpp/device.cpp",
        "src/cpp/memory.cpp",
        "src/cpp/function.cpp",
        "src/cpp/module.cpp",
        "src/cpp/bindings.cpp"
      ],
      'conditions': [
        [ 'OS=="linux"',
          {
             'libraries': ['-fopenmp', '-lpthread', "-lgomp", "-lcudart"],
             'include_dirs': ['/usr/local/include', "/usr/include/node", "/usr/local/cuda/include", "<!@(node -p \"require('node-addon-api').include\")"],
              'library_dirs': ['/usr/local/lib', '/usr/local/cuda/lib64'],
             "defines": [ "NAPI_VERSION=6" ],
             "cflags_cc": [
                "-O3", "-march=native", "-ffast-math", "-fopenmp", "-lpthread", "-lgomp"
             ],
             "ldflags": [
                "-fopenmp", "-lpthread", "-lgomp", "-Wl,-rpath,/usr/local/cuda/lib64"
             ],
             "cflags!": [ "-fno-exceptions" ],
             "cflags_cc!": [ "-fno-exceptions" ],
          }
        ],
      ]
    }
  ]
}
