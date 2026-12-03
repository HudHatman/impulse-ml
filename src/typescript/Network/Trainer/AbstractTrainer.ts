import { Network } from "../index";
import { AbstractOptimizer } from "./Optimizer/AbstractOptimizer";
import { Dataset } from "../../Dataset";
import { DatasetVocabulary } from "../../Dataset/DatasetVocabulary";
import { Calc, CalcMatrix2D } from "../../Math";
import { AbstractCost } from "./Cost/AbstractCost";

export interface CostResult {
  cost: number;
  accuracy: number;
}

export interface StepCallbackParameters {
  iteration: number;
  loss: number;
}

export abstract class AbstractTrainer {
  network: Network;
  optimizer: AbstractOptimizer;
  costFunction: AbstractCost;
  regularization = 1e-4;
  iterations = 1000;
  learningRate = 0.001;
  verbose = true;
  verboseStep = 1;
  stepCallback = (data: StepCallbackParameters): void => undefined;

  constructor(network: Network, optimizer: AbstractOptimizer, costFunction: AbstractCost) {
    this.network = network;
    this.optimizer = optimizer;
    this.costFunction = costFunction;
  }

  abstract train(inputDataset: Dataset | DatasetVocabulary, outputDataset?: Dataset): AbstractTrainer;

  setRegularization(regularization: number): AbstractTrainer {
    this.regularization = regularization;
    return this;
  }

  setIterations(iterations: number): AbstractTrainer {
    this.iterations = iterations;
    return this;
  }

  setLearningRate(learningRate: number): AbstractTrainer {
    this.learningRate = learningRate;
    return this;
  }

  setVerbose(verbose: boolean): AbstractTrainer {
    this.verbose = verbose;
    return this;
  }

  setVerboseStep(verboseStep: number): AbstractTrainer {
    this.verboseStep = verboseStep;
    return this;
  }

  setStepCallback(stepCallback: (data: StepCallbackParameters) => void): AbstractTrainer {
    this.stepCallback = stepCallback;
    return this;
  }

  cost(predictions: CalcMatrix2D, correctOutput: CalcMatrix2D): CostResult {
    const miniBatchSize = correctOutput.cols();
    let cost = this.costFunction.loss(correctOutput, predictions).get()[0];

    if (this.regularization > 0) {
      let penalty = 0;
      this.network.getLayers().forEach((layer) => {
        const p = layer.penalty();
        penalty += p.get()[0];
        p.destroy();
      });
      cost += (this.regularization / (2 * miniBatchSize)) * penalty;
    }

    let correctPredictions = 0;
    for (let i = 0; i < miniBatchSize; i += 1) {
      Calc.instance(({ col, maxCoeff }) => {
        const predictionCol = col(predictions, i);
        const outputCol = col(correctOutput, i);
        const predictionIndex = maxCoeff(predictionCol);
        const outputIndex = maxCoeff(outputCol);

        if (predictionIndex.get()[0] === outputIndex.get()[0]) {
          correctPredictions++;
        }

        predictionCol.destroy();
        outputCol.destroy();
        predictionIndex.destroy();
        outputIndex.destroy();
      });
    }

    const accuracy = (correctPredictions / miniBatchSize) * 100.0;

    return {
      cost,
      accuracy,
    };
  }
}
