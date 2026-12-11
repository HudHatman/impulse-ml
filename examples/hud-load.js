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
  NetworkBuilder.fromJSON("./hud.json").then((network) => {
    console.log(
      network.generateText(inputDataset, {
        n: 1,
        prefix: "HUD",
        temperature: 0.5,
        maxGenLength: 100,
        maxLength: 100,
        returnAsList: true,
      }),
    );
  })
});
