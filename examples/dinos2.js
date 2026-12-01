const {
  NetworkBuilder: { NetworkBuilderLSTM },
  Layer: { LSTMLayer },
  Optimizer: { OptimizerGradientDescent, OptimizerMomentum, OptimizerAdagrad, OptimizerRMSProp, OptimizerAdam },
  Trainer: { BatchTrainer },
  Cost: { MeanSquaredErrorCost, CrossEntropyCost },
  DatasetBuilder: { DatasetVocabularyBuilder },
  DatasetBuilderSource: { DatasetVocabularyBuilderSourceTextFile },
  DatasetModifier: { MinMaxScalingDatasetModifier, MissingDataScalingDatasetModifier, ShuffleDatasetModifier },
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

  const builder = new NetworkBuilderLSTM([inputDataset.getVocabularySize()]);
  builder.createLayer(LSTMLayer, (layer) => {
    layer.setSize(128);
  });
  const network = builder.getNetwork();
  const iterations = 10;
  const learningRate = 0.001;
  const examples = inputDataset.buildNameExamples();
  console.log(examples);
  console.log(`Data built. ${examples.length} names.`);

  const crossEntropy = (outputs, targets) => {
    let loss = 0;
    for (let t = 0; t < outputs.length; t++) {
      const prediction = outputs[t].get();
      const target = targets[t].get();
      for (let i = 0; i < prediction.length; i++) {
        if (target[i] > 0.5) {
          loss -= Math.log(Math.max(prediction[i], 1e-12));
        }
      }
    }
    return loss / outputs.length;
  };

  for (let i = 0; i < iterations; i++) {
    console.log(`Iteration: ${i}`);
    for (let n = examples.length - 1; n > 0; n--) {
      const swap = Math.floor(Math.random() * (n + 1));
      const tmp = examples[n];
      examples[n] = examples[swap];
      examples[swap] = tmp;
    }

    let smoothLoss = null;
    for (let j = 0; j < examples.length; j++) {
      const { input, target } = examples[j];
      const output = network.forward(input);
      const loss = crossEntropy(output, target);
      smoothLoss = smoothLoss === null ? loss : smoothLoss * 0.99 + loss * 0.01;
      network.backward(input, target);
      network.getLayers()[0].applyGradients(learningRate);

      if (j % 50 === 0) {
        console.log(
          `step ${j} loss ${smoothLoss.toFixed(3)} SAMPLE: ${network.sample(inputDataset)}\n---END SAMPLE.`,
        );
      }
    }
    console.log(network.sample(inputDataset));
    network.save("dinos.json");
  }

  console.log(network.sample(inputDataset));

  //
});
