const {
  NetworkBuilder: { NetworkBuilder },
  Layer: { RNNLayer, LSTMLayer },
  Optimizer: { OptimizerGradientDescent },
  Trainer: { VocabularyTrainer },
  Cost: { CrossEntropyCost },
  DatasetBuilder: { DatasetVocabularyBuilder },
  DatasetBuilderSource: { DatasetVocabularyBuilderSourceTextFile },
} = require("../dist/impulse-ml.dev.js");
const path = require("path");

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

  const builder = new NetworkBuilder([inputDataset.getVocabularySize()]);
  builder.createLayer(LSTMLayer, (layer) => {
    layer.setSize(128);
  });
  const network = builder.getNetwork();

  const trainer = new VocabularyTrainer(network, new OptimizerGradientDescent(), new CrossEntropyCost());
  trainer.setIterations(5);
  trainer.setLearningRate(0.001);
  trainer.setVerboseStep(1);
  trainer.setStepCallback(({loss})=>{
    console.log(
      `loss: ${loss} SAMPLE: ${network.getLayers()[0].sample(inputDataset)}\n---END SAMPLE.`,
    );
  });
  trainer.train(inputDataset);
  network.save("dinos.json");
});
