# impulse-ml

A neural network library for Node.js built with TypeScript and C++ native addons. Matrix math goes through [Eigen](https://eigen.tuxfamily.org/) (`libeigen3-dev`) and OpenMP. The Linux addon also links the CUDA runtime. The library builds, trains, and saves feed-forward and sequence networks with several layers, optimizers, and cost functions.

## Features

- **Network builder** — construct 1-D feed-forward networks with configurable layers
- **Layer types** — Logistic (Sigmoid), ReLU, Tanh, Softmax
- **Optimizers** — Gradient Descent, Momentum, Adagrad, RMSProp, Adam
- **Cost functions** — Mean Squared Error, Cross-Entropy
- **Dataset utilities** — CSV loading, Min-Max scaling, missing-data handling, shuffling
- **Batch training** with configurable learning rate, regularization, batch size, and iteration count
- **Native C++ addon** with Eigen and OpenMP for parallel math, linked against the CUDA runtime on Linux
- **Save / load** trained networks to JSON

## Requirements

| Requirement | Package / version |
|---|---|
| Node.js | >= 18 (tested with v22) |
| npm | >= 8 |
| C++ compiler | GCC or Clang with C++17 (`build-essential` on Debian / Ubuntu) |
| Python | 3.x (`python3`), required by node-gyp |
| node-gyp | installed globally (`npm install -g node-gyp`) |
| OpenMP | `libgomp1` (`libgomp.so`) |
| Eigen | `libeigen3-dev` (header-only; headers under `/usr/include/eigen3`) |
| CUDA Toolkit | `libcudart` plus headers, expected at `/usr/local/cuda` |

### Linux (Debian / Ubuntu)

System packages the native build needs:

```bash
sudo apt-get update
sudo apt-get install -y \
  build-essential \
  python3 \
  libgomp1 \
  libeigen3-dev
```

`libeigen3-dev` is the Eigen development package. There is no separate shared library to link: the addon includes the headers directly.

```cpp
#include <eigen3/Eigen/Core>
#include <eigen3/Eigen/Dense>
```

After installation this file must exist:

```text
/usr/include/eigen3/Eigen/Core
```

Check that the package is present:

```bash
dpkg -s libeigen3-dev
```

| Package | Why it is required |
|---|---|
| `build-essential` | `g++`, `make`, and the C++ standard library used by node-gyp |
| `python3` | node-gyp runs its configure step with Python 3 |
| `libgomp1` | OpenMP runtime. `binding.gyp` compiles and links with `-fopenmp` and `-lgomp` |
| `libeigen3-dev` | Eigen 3 headers. `src/cpp/bindings.cpp` and the algebra / matrix modules include `<eigen3/Eigen/Core>` and `<eigen3/Eigen/Dense>`. Eigen is header-only, so it does not show up in `ldd` |

`binding.gyp` also passes `-lcudart` and adds `/usr/local/cuda/include` and `/usr/local/cuda/lib64`. Install the NVIDIA CUDA Toolkit so `libcudart` is available there (CUDA 13.1 / package `cuda-toolkit` matches a working build). CPU math still uses Eigen and OpenMP. GPU module sources under `src/cpp/modules/` are a separate `nvcc` build (`src/cpp/modules/compile.sh`) and need the same toolkit. That script also links OpenBLAS (`libopenblas-dev`) when you compile `algebra.so` and `matrix.so` by hand. The node-gyp addon itself does not link OpenBLAS.

Install node-gyp on `PATH`. The `preinstall` and `install` scripts call it by name:

```bash
npm install -g node-gyp
```

## Installation

```bash
git clone https://github.com/HudHatman/impulse-ml.git
cd impulse-ml
npm install -g node-gyp   # once per machine, if it is not already on PATH
npm install               # installs npm packages and compiles the native addon
```

`npm install` installs the npm packages and then compiles the addon. `preinstall` runs `node-gyp clean || true; node-gyp configure build`. `install` runs `node-gyp rebuild`.

npm dependencies:

| Package | Role |
|---|---|
| `node-addon-api` | Node-API headers for the C++ addon (`binding.gyp` adds its include path) |
| `csvtojson` | CSV dataset loading |

Dev dependencies (webpack, TypeScript, Jest, TypeDoc, ESLint, Prettier, Babel) are installed with the same `npm install` because this repository is the library source, not a published consumer install.

## Build

```bash
# Production + development bundles
npm run build

# Development bundle only (also rebuilds native addon)
npm run build-dev

# Production bundle only
npm run build-prod
```

The webpack bundles are written to `dist/`:

| File | Description |
|---|---|
| `dist/impulse-ml.js` | Production bundle (main entry) |
| `dist/impulse-ml.dev.js` | Development bundle with source maps |

## Scripts

| Script | Command | Description |
|---|---|---|
| `build` | `npm run build` | Build both production and development bundles |
| `build-dev` | `npm run build-dev` | Rebuild native addon + webpack dev bundle |
| `build-prod` | `npm run build-prod` | Webpack production bundle |
| `prettier-write` | `npm run prettier-write` | Format TypeScript source with Prettier |
| `lint` | `npm run lint` | Run ESLint on TypeScript files |
| `lint-fix` | `npm run lint-fix` | Run ESLint with auto-fix |
| `docs` | `npm run docs` | Generate API docs with TypeDoc |

## Usage

```js
const {
  NetworkBuilder: { NetworkBuilder },
  Layer: { ReluLayer, SoftmaxLayer },
  Optimizer: { OptimizerAdam },
  Trainer: { BatchTrainer },
  Cost: { CrossEntropyCost },
  DatasetBuilder: { DatasetBuilder },
  DatasetBuilderSource: { DatasetBuilderSourceCSV },
  DatasetModifier: { MinMaxScalingDatasetModifier },
} = require("impulse-ml"); // or "../dist/impulse-ml.dev.js" from examples

// 1. Define network architecture
const builder = new NetworkBuilder([784]);
builder
  .createLayer(ReluLayer, (layer) => layer.setSize(128))
  .createLayer(ReluLayer, (layer) => layer.setSize(64))
  .createLayer(SoftmaxLayer, (layer) => layer.setSize(10));

const network = builder.getNetwork();

// 2. Load dataset from CSV
const inputDataset = await DatasetBuilder.fromSource(
  DatasetBuilderSourceCSV.fromLocalFile("data/input.csv"),
);
const outputDataset = await DatasetBuilder.fromSource(
  DatasetBuilderSourceCSV.fromLocalFile("data/output.csv"),
);

// 3. Pre-process
const scaledInput = new MinMaxScalingDatasetModifier().apply(inputDataset);

// 4. Train
const trainer = new BatchTrainer(network, new OptimizerAdam(), new CrossEntropyCost());
trainer.setIterations(20);
trainer.setBatchSize(128);
trainer.setLearningRate(0.001);
trainer.setRegularization(0.01);
trainer.train(scaledInput, outputDataset);

// 5. Save
network.save("model.json");
```

## Examples

Example scripts are located in the `examples/` directory:

| File | Description |
|---|---|
| `hud.js` | Train a character-level network on `data/hud.txt` and save `hud.json` |
| `hud-load.js` | Load `examples/hud.json` and generate text with the prefix `HUD` |
| `dinos.js` | Learn and save dinos names (LSTM 128) |
| `dinos-load.js` | Load learned dinos names (LSTM 128) |
| `mnist.js` | MNIST digit classification (784→128→64→10, Adam + Cross-Entropy) |
| `iris-learn-save-adam-relu-cross-entropy.js` | Iris dataset — Adam optimizer, ReLU layers |
| `iris-learn-save-adam-tanh-cross-entropy.js` | Iris dataset — Adam optimizer, Tanh layers |
| `iris-learn-save-gc-relu-cross-entropy.js` | Iris dataset — Gradient Descent, ReLU layers |
| `iris-load.js` | Load a previously saved Iris model |

Run an example from the repository root, after `npm run build-dev` so `dist/impulse-ml.dev.js` exists:

```bash
node examples/hud.js
node examples/hud-load.js
```

> **Note:** The MNIST example requires `data/input.csv` and `data/output.csv`. See `examples/mnist_train.tar.gz` for training data.

### HUD text model

`examples/hud.js` reads `data/hud.txt` into a character vocabulary (`metaToken` is `<s>`, case is kept). It then builds this network:

1. `EmbeddingLayer` of size 100
2. two `LSTMLayer`s of size 128 with hidden state returned
3. `ConcatenateLayer` over the embedding and both LSTMs
4. `AttentionWeightedAverageLayer`
5. `DenseLayer` sized to the vocabulary

Training uses `VocabularyTrainer`, gradient descent, and cross-entropy. The script runs 5 iterations at learning rate `0.01`, sequence length 100, batch size 1. On each reported step except every 20th (`reported % 20 !== 0`) it saves `hud.json` in the current working directory and prints a sample that starts with `HUD`.

`examples/hud-load.js` does not train. It loads the same vocabulary and reads `examples/hud.json` (a path next to the script, not the working directory). It generates one sample with temperature `0.5` and a maximum length of 200.

`hud.js` writes `hud.json` relative to the process working directory. `hud-load.js` always opens `examples/hud.json`. Train from the `examples/` directory, or copy the saved file there, before running the load script. A saved `examples/hud.json` is already in the repository.

`examples/hud.js`:

```js
const {
  Math: { Calc },
  NetworkBuilder: { NetworkBuilder },
  Layer: { EmbeddingLayer, LSTMLayer, ConcatenateLayer, AttentionWeightedAverageLayer, DenseLayer },
  Optimizer: { OptimizerGradientDescent },
  Trainer: { VocabularyTrainer },
  Cost: { CrossEntropyCost },
  DatasetBuilder: { DatasetVocabularyBuilder },
  DatasetBuilderSource: { DatasetVocabularyBuilderSourceTextFile },
} = require("../dist/impulse-ml.dev.js");
const path = require("path");

DatasetVocabularyBuilder.fromSource(
  DatasetVocabularyBuilderSourceTextFile.fromLocalFile(path.resolve(__dirname, "../data/hud.txt")),
  { lowercase: false, metaToken: "<s>" },
).then(async (inputDataset) => {
  console.log("Loaded hud.txt.");
  console.log("getVocabularySize", inputDataset.getVocabularySize());

  const vocabularySize = inputDataset.getVocabularySize();
  //Calc.useGPU();
  const builder = new NetworkBuilder([vocabularySize]);
  let embedding;
  const recurrent = [];

  builder.createLayer(EmbeddingLayer, (layer) => {
    embedding = layer;
    layer.setSize(100);
  });
  for (let layerIndex = 0; layerIndex < 2; layerIndex += 1) {
    builder.createLayer(LSTMLayer, (layer) => {
      layer.setSize(128);
      layer.setReturnHidden(true);
      recurrent.push(layer);
    });
  }
  builder.createLayer(ConcatenateLayer, (layer) => {
    layer.setSources([embedding, ...recurrent]);
  });
  builder.createLayer(AttentionWeightedAverageLayer);
  builder.createLayer(DenseLayer, (layer) => {
    layer.setSize(vocabularySize);
  });

  const network = builder.getNetwork();

  const trainer = new VocabularyTrainer(network, new OptimizerGradientDescent(), new CrossEntropyCost());
  trainer.setIterations(5);
  trainer.setLearningRate(0.01);
  trainer.setVerboseStep(50);
  let reported = 0;
  trainer.setStepCallback(({ loss }) => {
    reported += 1;
    if (reported % 20 !== 0) {
      network.save("hud.json");
      console.log(
        `loss: ${loss} SAMPLE: ${network.generateText(inputDataset, {
          n: 1,
          prefix: "HUD",
          temperature: 0.5,
          maxGenLength: 100,
          maxLength: 100,
          returnAsList: true,
        })}`,
      );
    }
  });
  trainer.train(inputDataset, 100, 1);
});
```

`examples/hud-load.js`:

```js
const {
  Math: { Calc },
  NetworkBuilder: { NetworkBuilder },
  Layer: { EmbeddingLayer, LSTMLayer, ConcatenateLayer, AttentionWeightedAverageLayer, DenseLayer },
  Optimizer: { OptimizerGradientDescent },
  Trainer: { VocabularyTrainer },
  Cost: { CrossEntropyCost },
  DatasetBuilder: { DatasetVocabularyBuilder },
  DatasetBuilderSource: { DatasetVocabularyBuilderSourceTextFile },
} = require("../dist/impulse-ml.dev.js");
const path = require("path");

DatasetVocabularyBuilder.fromSource(
  DatasetVocabularyBuilderSourceTextFile.fromLocalFile(path.resolve(__dirname, "../data/hud.txt")),
  { lowercase: false, metaToken: "<s>" },
).then(async (inputDataset) => {
  NetworkBuilder.fromJSON(path.resolve(__dirname, "hud.json")).then((network) => {
    console.log(
      network.generateText(inputDataset, {
        n: 1,
        prefix: "HUD",
        temperature: 0.5,
        maxGenLength: 200,
        maxLength: 200,
        returnAsList: true,
      })[0],
    );
  });
});
```

## Environment Variables

<!-- TODO: document any environment variables if applicable -->

No custom environment variables are currently required. Standard Node.js variables (`NODE_ENV`, etc.) apply.

## Tests

<!-- TODO: add test framework and test scripts -->

No test suite is configured yet. Contributions welcome.

## Project Structure

```
impulse-ml/
├── src/
│   ├── typescript/          # TypeScript source
│   │   ├── main.ts          # Library entry point (exports)
│   │   ├── types.ts         # Shared type definitions
│   │   ├── Network/         # Network, Builder, Layer, Trainer
│   │   ├── Dataset/         # Dataset, Builder, Modifier
│   │   └── Math/            # Matrix/vector math (Calc, Computation)
│   └── cpp/                 # C++ native addon source
│       ├── bindings.cpp     # Node-API bindings entry
│       ├── memory.*         # Native memory management
│       ├── device.*         # Device abstraction
│       ├── function.*       # Native math functions
│       ├── module.*         # Module management
│       └── native/          # Low-level native implementations
├── configs/
│   ├── dev.js               # Webpack development config
│   └── prod.js              # Webpack production config
├── dist/                    # Compiled bundles (output)
├── examples/                # Example scripts (HUD, MNIST, Iris, text models)
├── data/                    # Training data (CSV)
├── docs/                    # Generated TypeDoc API docs
├── binding.gyp              # node-gyp build configuration
├── build.sh                 # Shell shortcut: npm run build
├── tsconfig.json            # TypeScript compiler config
├── typedoc.json             # TypeDoc configuration
├── package.json             # npm package manifest
└── index.js                 # Native addon loader (ESM)
```

## API Documentation

Pre-generated API docs are available in the `docs/` directory. To regenerate:

```bash
npm run docs
```

## License

[MIT](LICENSE) — Copyright Michał Baniowski
