const {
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
  DatasetVocabularyBuilderSourceTextFile.fromLocalFile(path.resolve(__dirname, "../data/dinos.txt")),
).then(async (inputDataset) => {
  console.log("Loaded dinos.txt.");
  console.log("getVocabularySize", inputDataset.getVocabularySize());

  const vocabularySize = inputDataset.getVocabularySize();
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
  trainer.setLearningRate(0.001);
  trainer.setVerboseStep(1);
  trainer.setStepCallback(({ loss }) => {
    console.log(`loss: ${loss} SAMPLE: ${network.generateText(inputDataset, {
      n: 3,
      prefix: "saur",
      temperature: 0.5,
      maxGenLength: 40,
      returnAsList: true,
    })}\n---END SAMPLE.`);
  });
  trainer.train(inputDataset);
});
