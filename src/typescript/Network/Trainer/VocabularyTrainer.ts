import { AbstractTrainer } from "./AbstractTrainer";
import { DatasetVocabulary } from "../../Dataset/DatasetVocabulary";
import { CalcMatrix2D } from "../../Math";
import { AbstractOptimizer } from "./Optimizer/AbstractOptimizer";
import { Network } from "../index";
import { AbstractCost } from "./Cost/AbstractCost";
import { LayerType } from "../../types";

type SequenceNetwork = {
  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> | CalcMatrix2D;
  backward(
    input: Array<CalcMatrix2D>,
    target: Array<CalcMatrix2D> | CalcMatrix2D,
    regularization?: number,
  ): void;
  sample(dataset: DatasetVocabulary, maxSize?: number): string;
  save(path: string): Promise<string>;
};

export class VocabularyTrainer extends AbstractTrainer {
  constructor(network: Network, optimizer: AbstractOptimizer, costFunction: AbstractCost) {
    super(network, optimizer, costFunction);
  }

  train(inputDataset: DatasetVocabulary, tx: number, stride: number): AbstractTrainer {
    const vocabulary = inputDataset as DatasetVocabulary;
    if (typeof vocabulary.loop !== "function") {
      throw new Error("VocabularyTrainer.train expects a DatasetVocabulary.");
    }

    const network = this.network as unknown as SequenceNetwork;
    const nextCharacter = this.network.getLastLayer().getType() === LayerType.dense;
    let step = 0;
    this.optimizer.setBatchSize(1);
    this.optimizer.setLearningRate(this.learningRate);

    for (let iteration = 0; iteration < this.iterations; iteration += 1) {
      if (this.verbose) {
        console.log(`Iteration: ${iteration}`);
      }

      if (nextCharacter) {
        step = this.trainNextCharacter(vocabulary, network, tx, stride, iteration, step);
      } else {
        step = this.trainSequence(vocabulary, network, tx, stride, iteration, step);
      }
    }

    return this;
  }

  private trainNextCharacter(
    vocabulary: DatasetVocabulary,
    network: SequenceNetwork,
    tx: number,
    stride: number,
    iteration: number,
    step: number,
  ): number {
    let smoothLoss: number | null = null;
    // A "<s>" vocabulary is the textgenrnn head: one line at a time.
    // tx is the maximum context, not a fixed window across the whole file.
    const yieldExamples = vocabulary.metaToken
      ? (
          callback: (example: Array<CalcMatrix2D>, nextChar?: CalcMatrix2D) => void,
        ) => vocabulary.loopLines(callback, tx, stride)
      : (
          callback: (example: Array<CalcMatrix2D>, nextChar?: CalcMatrix2D) => void,
        ) => vocabulary.loop(callback, tx, stride, true);

    yieldExamples((example, nextChar) => {
        let output: CalcMatrix2D | null = null;
        try {
          if (!nextChar) {
            throw new Error("VocabularyTrainer expected the character after the window.");
          }
          output = network.forward(example) as CalcMatrix2D;
          const loss = this.crossEntropyVector(output, nextChar);
          smoothLoss = smoothLoss === null ? loss : smoothLoss * 0.99 + loss * 0.01;
          network.backward(example, nextChar, this.regularization);
          output.destroy();
          output = null;
          this.applyStep(++step);

          if (this.verbose && this.verboseStep > 0 && (step + 1) % this.verboseStep === 0) {
            this.stepCallback({
              iteration,
              loss: smoothLoss,
            });
          }
        } finally {
          if (output) {
            output.destroy();
          }
          example.forEach((matrix) => matrix.destroy());
          if (nextChar) {
            nextChar.destroy();
          }
        }
      });

    return step;
  }

  private trainSequence(
    vocabulary: DatasetVocabulary,
    network: SequenceNetwork,
    tx: number,
    stride: number,
    iteration: number,
    step: number,
  ): number {
    let smoothLoss: number | null = null;
    let previous: Array<CalcMatrix2D> | null = null;

    try {
      vocabulary.loop(
        (example) => {
          if (previous) {
            const output = network.forward(previous) as Array<CalcMatrix2D>;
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
          }
          if (previous) {
            previous.forEach((matrix) => matrix.destroy());
          }
          previous = example;
        },
        tx,
        stride,
      );
    } finally {
      if (previous) {
        previous.forEach((matrix) => matrix.destroy());
      }
    }

    return step;
  }

  private crossEntropyVector(output: CalcMatrix2D, target: CalcMatrix2D): number {
    const prediction = output.get();
    const expected = target.get();
    for (let i = 0; i < prediction.length; i += 1) {
      if (expected[i] > 0.5) {
        return -Math.log(Math.max(prediction[i], 1e-12));
      }
    }
    return 0;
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
