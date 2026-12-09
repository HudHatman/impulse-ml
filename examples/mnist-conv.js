const {
  NetworkBuilder: { NetworkBuilder },
  Layer: { ConvolutionLayer, ReluLayer, SoftmaxLayer },
  Optimizer: { OptimizerAdam },
  Trainer: { BatchTrainer },
  Cost: { CrossEntropyCost },
  DatasetBuilder: { DatasetBuilder },
  DatasetBuilderSource: { DatasetBuilderSourceCSV },
} = require("../dist/impulse-ml.dev.js");
const path = require("path");

// 784 features are one 28x28 image. 8 filters of 5x5 with stride 2 emit 12x12x8.
const builder = new NetworkBuilder([784]);
builder
  .createLayer(ConvolutionLayer, (layer) => {
    layer.setFilters(8);
    layer.setKernelSize(5);
    layer.setStride(2);
    layer.setPadding(0);
  })
  .createLayer(ReluLayer, (layer) => {
    layer.setSize(64);
  })
  .createLayer(SoftmaxLayer, (layer) => {
    layer.setSize(10);
  });

const network = builder.getNetwork();

const mem = () => {
  for (const [key, value] of Object.entries(process.memoryUsage())) {
    console.log(`Memory usage by ${key}, ${value / 1000000}MB `);
  }
};

DatasetBuilder.fromSource(DatasetBuilderSourceCSV.fromLocalFile(path.resolve(__dirname, "../data/mnist_train_x.csv"))).then(
  async (inputDataset) => {
    console.log("Loaded input.csv");
    DatasetBuilder.fromSource(
      DatasetBuilderSourceCSV.fromLocalFile(path.resolve(__dirname, "../data/mnist_train_y.csv")),
    ).then(async (outputDataset) => {
      const trainer = new BatchTrainer(network, new OptimizerAdam(), new CrossEntropyCost());
      trainer.setIterations(20);
      trainer.setBatchSize(128);
      trainer.setLearningRate(0.0002);
      trainer.setRegularization(0.0001);
      trainer.setVerboseStep(1);

      trainer.setStepCallback(() => {
        mem();
      });
      console.log(inputDataset.exampleAt(0));
      const start = new Date().getTime();
      trainer.train(inputDataset, outputDataset);
      const end = new Date().getTime();
      console.log(end - start);
      mem();
      network.save(path.resolve(__dirname, "mnist-conv.json"));
    });
  },
);
