const {
  NetworkBuilder: { NetworkBuilder },
  DatasetBuilder: { DatasetVocabularyBuilder },
  DatasetBuilderSource: { DatasetVocabularyBuilderSourceTextFile },
} = require("../dist/impulse-ml.dev.js");
const path = require("path");

DatasetVocabularyBuilder.fromSource(
  DatasetVocabularyBuilderSourceTextFile.fromLocalFile(path.resolve(__dirname, "../data/shakespeare.txt")),
  { lowercase: false, metaToken: "<s>" },
).then(async (inputDataset) => {
  console.log("Loaded shakespeare.txt.");
  console.log("getVocabularySize", inputDataset.getVocabularySize());

  const vocabularySize = inputDataset.getVocabularySize();
  NetworkBuilder.fromJSON("./shakespeare.json").then((network) => {
    DatasetVocabularyBuilder.fromSource(
      DatasetVocabularyBuilderSourceTextFile.fromLocalFile(path.resolve(__dirname, "../data/shakespeare.txt")),
    ).then(async (inputDataset) => {
      console.log(
        `SAMPLE: ${network.generateText(inputDataset, {
          n: 1,
          prefix: "When",
          temperature: 0.5,
          maxGenLength: 100,
          maxLength: 100,
          returnAsList: true,
        })}`,
      );
    });
  });
});
