const {
  NetworkBuilder: { NetworkBuilder },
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
