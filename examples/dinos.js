const {
  NetworkBuilder: { NetworkBuilderRNN },
  Layer: { RNNLayer },
  Optimizer: { OptimizerGradientDescent, OptimizerMomentum, OptimizerAdagrad, OptimizerRMSProp, OptimizerAdam },
  Trainer: { BatchTrainer },
  Cost: { MeanSquaredErrorCost, CrossEntropyCost },
  DatasetBuilder: { DatasetVocabularyBuilder },
  DatasetBuilderSource: { DatasetVocabularyBuilderSourceTextFile },
  DatasetModifier: { MinMaxScalingDatasetModifier, MissingDataScalingDatasetModifier, ShuffleDatasetModifier },
  Math: {
    Calc
  },
} = require("../dist/impulse-ml.dev.js");
const path = require("path");

/*const builder = new NetworkBuilder1D([784]);
builder
  .createLayer(ReluLayer, (layer) => {
    layer.setSize(128);
  })
  .createLayer(ReluLayer, (layer) => {
    layer.setSize(64);
  })
  .createLayer(SoftmaxLayer, (layer) => {
    layer.setSize(10);
  });

const network = builder.getNetwork();*/

const mem = () => {
  for (const [key, value] of Object.entries(process.memoryUsage())) {
    console.log(`Memory usage by ${key}, ${value / 1000000}MB `);
  }
};

DatasetVocabularyBuilder.fromSource(
  DatasetVocabularyBuilderSourceTextFile.fromLocalFile(path.resolve(__dirname, "../data/dinos.txt")),
).then(async (inputDataset) => {
  console.log("Loaded dinos.txt.");

  console.log("getVocabularySize", inputDataset.getVocabularySize());

  const builder = new NetworkBuilderRNN([inputDataset.getVocabularySize()]);
  builder.createLayer(RNNLayer, (layer) => {
    layer.setSize(128);
  });
  const network = builder.getNetwork();
  const iterations = 10;
  const learningRate = 0.001;
  const data = inputDataset.buildData(40, 10);
  console.log("Data built.");

  for (let i = 0; i < iterations; i++) {
    console.log(`Iteration: ${i}`);
    for (let j = 0; j < data.length - 1; j++) {
      network.forward(data[j]);
      network.backward(data[j], data[j + 1]);

      const layer = network.getLayers()[0];

      // Update weights using Calc.instance for GPU operations
      Calc.instance(({ multiply, subtract }) => {
        layer.Wax.replace(subtract(layer.Wax, multiply(layer.dWax, learningRate)));
        layer.Waa.replace(subtract(layer.Waa, multiply(layer.dWaa, learningRate)));
        layer.Wya.replace(subtract(layer.Wya, multiply(layer.dWya, learningRate)));
        layer.ba.replace(subtract(layer.ba, multiply(layer.dba, learningRate)));
        layer.by.replace(subtract(layer.by, multiply(layer.dby, learningRate)));
      });

      if (j % 50 === 0) {
        console.log(`SAMPLE at iteration ${j}: ${network.sample(inputDataset).replace(/\n/g, "")}\n---END SAMPLE.`);
      }
    }
    console.log(network.sample(inputDataset));
    network.save("dinos.json");
  }

  const o = network.forward(inputDataset.getExamples()[0]);
  network.backward(inputDataset.getExamples()[0]);

  console.log(network.sample(inputDataset));

  //
});
