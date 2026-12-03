import { AbstractTrainer } from "./AbstractTrainer";
import { DatasetVocabulary } from "../../Dataset/DatasetVocabulary";
import { CalcMatrix2D } from "../../Math";
import { AbstractOptimizer } from "./Optimizer/AbstractOptimizer";
import { Network } from "../index";
import { AbstractCost } from "./Cost/AbstractCost";

type SequenceNetwork = {
  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D>;
  backward(input: Array<CalcMatrix2D>, target: Array<CalcMatrix2D>, regularization?: number): void;
  sample(dataset: DatasetVocabulary, maxSize?: number): string;
  save(path: string): Promise<string>;
};

export class VocabularyTrainer extends AbstractTrainer {
  constructor(network: Network, optimizer: AbstractOptimizer, costFunction: AbstractCost) {
    super(network, optimizer, costFunction);
  }

  // Trains on the same sliding windows as DatasetVocabulary.buildData(40, 1).
  // Each step keeps only the current window and the next one.
  train(inputDataset: DatasetVocabulary): AbstractTrainer {
    const vocabulary = inputDataset as DatasetVocabulary;
    if (typeof vocabulary.loop !== "function") {
      throw new Error("VocabularyTrainer.train expects a DatasetVocabulary.");
    }
    const tx = 40;
    const stride = 1;

    const network = this.network as unknown as SequenceNetwork;
    let step = 0;
    this.optimizer.setBatchSize(1);
    this.optimizer.setLearningRate(this.learningRate);

    for (let iteration = 0; iteration < this.iterations; iteration += 1) {
      if (this.verbose) {
        console.log(`Iteration: ${iteration}`);
      }

      let smoothLoss: number | null = null;
      let previous: Array<CalcMatrix2D> | null = null;
      let stepIndex = 0;

      try {
        vocabulary.loop(
          (example) => {
            try {
              if (previous) {
                const output = network.forward(previous);
                // examples/dinos.js measures loss against the input window and backpropagates into the next window.
                const loss = this.crossEntropy(output, previous);
                smoothLoss = smoothLoss === null ? loss : smoothLoss * 0.99 + loss * 0.01;
                network.backward(previous, example, this.regularization);
                this.applyStep(++step);

                if (this.verbose && this.verboseStep > 0 && (step + 1) % this.verboseStep === 0) {
                  this.stepCallback({
                    iteration,
                    loss: smoothLoss,
                  });
                }
                stepIndex += 1;
              }
            } finally {
              if (previous) {
                previous.forEach((matrix) => matrix.destroy());
              }
              previous = example;
            }
          },
          tx,
          stride,
        );
      } finally {
        if (previous) {
          previous.forEach((matrix) => matrix.destroy());
          previous = null;
        }
      }

      if (this.verbose) {
        console.log(network.sample(vocabulary));
        network.save("dinos.json");
      }
    }

    if (this.verbose) {
      console.log(network.sample(vocabulary));
    }

    return this;
  }

  private crossEntropy(outputs: Array<CalcMatrix2D>, targets: Array<CalcMatrix2D>): number {
    let loss = 0;

    for (let t = 0; t < outputs.length; t += 1) {
      const prediction = outputs[t].get();
      const target = targets[t].get();
      for (let i = 0; i < prediction.length; i += 1) {
        if (target[i] > 0.5) {
          loss -= Math.log(Math.max(prediction[i], 1e-12));
        }
      }
    }

    return outputs.length === 0 ? 0 : loss / outputs.length;
  }

  private applyStep(step: number): void {
    this.optimizer.setT(step);
    this.network.getLayers().forEach((layer) => {
      this.optimizer.optimize(layer);
    });
  }
}
