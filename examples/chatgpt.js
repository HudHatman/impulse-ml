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

// The first ChatGPT (November 2022) is a decoder-only GPT-3.5 model.
// GPT-3 175B is 96 pre-norm blocks, width 12288, 96 heads and a context of 2048 tokens.
// One block here is that same decoder at a size this library can train:
// layer norm, causal multi-head attention, residual add,
// layer norm, position-wise linear, GELU, linear, residual add.
// A final layer norm, the last token and a dense softmax read the next character.
const dModel = 32;
const nHeads = 4;
const feedForward = dModel * 4;
const blocks = 1;
const context = 64;

DatasetVocabularyBuilder.fromSource(
  DatasetVocabularyBuilderSourceTextFile.fromLocalFile(path.resolve(__dirname, "../data/shakespeare.txt")),
  { lowercase: false, metaToken: "<s>" },
).then(async (inputDataset) => {
  console.log("Loaded shakespeare.txt.");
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
  console.log(network.getLayers().map((layer) => layer.getType()).join(" -> "));
  network.save("chatgpt.json");

  const trainer = new VocabularyTrainer(network, new OptimizerGradientDescent(), new CrossEntropyCost());
  trainer.setIterations(5);
  trainer.setLearningRate(0.001);
  trainer.setVerboseStep(50);
  let reported = 0;
  trainer.setStepCallback(({ loss }) => {
    reported += 1;
    if (reported % 20 !== 0) {
      console.log(`loss: ${loss}`);
      return;
    }
    console.log(`loss: ${loss} SAMPLE: ${network.generateText(inputDataset, {
      n: 1,
      prefix: "When",
      temperature: 0.5,
      maxGenLength: 100,
      maxLength: context,
      returnAsList: true,
    })}`);
  });
  trainer.train(inputDataset, context, 1);
  network.save("chatgpt.json");
});
