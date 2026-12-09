import { AbstractTrainer } from "./AbstractTrainer";
import { DatasetVocabulary } from "../../Dataset/DatasetVocabulary";
import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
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

    vocabulary.loop(
      (example, nextChar) => {
        // The window is the input. Each step predicts the following character,
        // including the character just after the window. Stride only chooses
        // where the next window starts.
        const targets = example.slice(1);
        if (nextChar) {
          targets.push(nextChar);
        }
        try {
          if (!nextChar || targets.length !== example.length) {
            throw new Error("VocabularyTrainer expected the character after each window.");
          }
          const output = network.forward(example) as Array<CalcMatrix2D>;
          const loss = this.crossEntropy(output, targets);
          smoothLoss = smoothLoss === null ? loss : smoothLoss * 0.99 + loss * 0.01;
          network.backward(example, targets, this.regularization);
          this.applyStep(++step);

          if (this.verbose && this.verboseStep > 0 && (step + 1) % this.verboseStep === 0) {
            this.stepCallback({
              iteration,
              loss: smoothLoss,
            });
          }
        } finally {
          example.forEach((matrix) => matrix.destroy());
          if (nextChar && targets[targets.length - 1] === nextChar) {
            nextChar.destroy();
          }
        }
      },
      tx,
      stride,
      true,
    );

    return step;
  }

  private crossEntropyVector(output: CalcMatrix2D, target: CalcMatrix2D): number {
    const loss = new CalcScalar().allocate();
    Calc.run("algebra", "algebra_one_hot_nll", [output, target], [loss]);
    const value = loss.get()[0];
    loss.destroy();
    return value;
  }

  private crossEntropy(outputs: Array<CalcMatrix2D>, targets: Array<CalcMatrix2D>): number {
    if (outputs.length === 0) {
      return 0;
    }

    let loss = 0;
    for (let t = 0; t < outputs.length; t += 1) {
      loss += this.crossEntropyVector(outputs[t], targets[t]);
    }
    return loss / outputs.length;
  }

  private applyStep(step: number): void {
    this.optimizer.setT(step);
    this.network.getLayers().forEach((layer) => {
      this.optimizer.optimize(layer);
    });
  }
}
