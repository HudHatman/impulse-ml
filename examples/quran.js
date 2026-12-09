const {
  Math: { Calc },
  NetworkBuilder: { NetworkBuilder },
  Layer: {
    EmbeddingLayer,
    LayerNormLayer,
    MultiHeadAttentionLayer,
    ResidualAddLayer,
    TokenLinearLayer,
    GELULayer,
    LastTokenLayer,
    DenseLayer,
  },
  Optimizer: { OptimizerGradientDescent },
  Trainer: { VocabularyTrainer },
  Cost: { CrossEntropyCost },
  DatasetBuilder: { DatasetVocabularyBuilder },
  DatasetBuilderSource: { DatasetVocabularyBuilderSourceTextFile },
} = require("../dist/impulse-ml.dev.js");
const path = require("path");

const dModel = 64;
const nHeads = 8;
const feedForward = dModel * 4;
const blocks = 3;
const context = 200;

DatasetVocabularyBuilder.fromSource(
  DatasetVocabularyBuilderSourceTextFile.fromLocalFile(path.resolve(__dirname, "../data/hud.txt")),
  { lowercase: false, metaToken: "<s>" },
).then(async (inputDataset) => {
  console.log("Loaded hud.txt.");
  console.log("getVocabularySize", inputDataset.getVocabularySize());

  const vocabularySize = inputDataset.getVocabularySize();
  Calc.useGPU();
  const builder = new NetworkBuilder([vocabularySize]);
  let stream;

  builder.createLayer(EmbeddingLayer, (layer) => {
    stream = layer;
    layer.setSize(dModel);
  });

  for (let block = 0; block < blocks; block += 1) {
    const attentionSkip = stream;
    let attention;
    builder.createLayer(LayerNormLayer);
    builder.createLayer(MultiHeadAttentionLayer, (layer) => {
      attention = layer;
      layer.setHeads(nHeads);
    });
    builder.createLayer(ResidualAddLayer, (layer) => {
      layer.setSources([attentionSkip, attention]);
      stream = layer;
    });

    const feedForwardSkip = stream;
    let projected;
    builder.createLayer(LayerNormLayer);
    builder.createLayer(TokenLinearLayer, (layer) => {
      layer.setSize(feedForward);
    });
    builder.createLayer(GELULayer);
    builder.createLayer(TokenLinearLayer, (layer) => {
      projected = layer;
      layer.setSize(dModel);
    });
    builder.createLayer(ResidualAddLayer, (layer) => {
      layer.setSources([feedForwardSkip, projected]);
      stream = layer;
    });
  }

  builder.createLayer(LayerNormLayer);
  builder.createLayer(LastTokenLayer);
  builder.createLayer(DenseLayer, (layer) => {
    layer.setSize(vocabularySize);
  });

  const network = builder.getNetwork();
  console.log(
    network
      .getLayers()
      .map((layer) => layer.getType())
      .join(" -> "),
  );

  const trainer = new VocabularyTrainer(network, new OptimizerGradientDescent(), new CrossEntropyCost());
  trainer.setIterations(5);
  trainer.setLearningRate(0.001);
  trainer.setVerboseStep(50);
  let reported = 0;
  trainer.setStepCallback(({ loss }) => {
    reported += 1;
    if (reported % 5 !== 0) {
      console.log(`loss: ${loss}`); network.save("chatgpt.json");
      return;
    }
    console.log(
      `loss: ${loss} SAMPLE: ${network.generateText(inputDataset, {
        n: 1,
        prefix: "HUD",
        temperature: 0.5,
        maxGenLength: 200,
        maxLength: 200,
        returnAsList: true,
      })}`,
    );
  });
  trainer.train(inputDataset, context, 1);

});
