const {
  NetworkBuilder: { NetworkBuilder },
  Layer: { },
  DatasetBuilder: { DatasetVocabularyBuilder },
  DatasetBuilderSource: { DatasetVocabularyBuilderSourceTextFile },
} = require("../dist/impulse-ml.dev.js");
const path = require("path");

const mem = () => {
  for (const [key,value] of Object.entries(process.memoryUsage())){
    console.log(`Memory usage by ${key}, ${value/1000000}MB `)
  }
}

NetworkBuilder.fromJSON("./dinos.json").then((network) => {
  DatasetVocabularyBuilder.fromSource(
    DatasetVocabularyBuilderSourceTextFile.fromLocalFile(path.resolve(__dirname, "../data/dinos.txt")),
  ).then(async (inputDataset) => {
    console.log(network.getLayers()[0].sample(inputDataset));
  });
})

