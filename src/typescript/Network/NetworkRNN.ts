import { Dimension, Layers } from "../types";
import { Calc, CalcMatrix2D } from "../Math";
import * as fs from "fs";
import { RNNLayer } from "./Layer";
import { DatasetVocabulary } from "../Dataset/DatasetVocabulary";
import { AbstractNetwork } from "./AbstractNetwork";

class NetworkRNN extends AbstractNetwork {
  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    let output = input;

    this.layers.forEach((layer: Layers) => {
      output = layer.forward(output);
    });

    return output;
  }

  backward(X: Array<CalcMatrix2D>, sigma: Array<CalcMatrix2D>, regularization = 0): void {
    const m = 1;
    let currentSigma: Array<CalcMatrix2D> = sigma;

    for (let i = this.layers.length - 1; i >= 0; i -= 1) {
      const layer = this.layers[i];
      const isLastLayer = i === this.layers.length - 1;
      const next = layer.getBackPropagation().propagate(X, m, layer, currentSigma, isLastLayer) as Array<CalcMatrix2D>;
      if (currentSigma !== sigma) {
        currentSigma.forEach((matrix) => matrix.destroy());
      }
      currentSigma = next;
    }

    if (currentSigma !== sigma) {
      currentSigma.forEach((matrix) => matrix.destroy());
    }
  }

  sample(inputDataset: DatasetVocabulary, maxSize = 50) {
    const layer = this.layers[0] as RNNLayer;
    const chars = inputDataset.getChars();
    const vocabSize = inputDataset.getCharsLength();
    const newlineIndex = chars.indexOf("\n");

    let x = new CalcMatrix2D(vocabSize, 1).allocate();
    const start = new Array(vocabSize).fill(0);
    if (newlineIndex >= 0) {
      start[newlineIndex] = 1;
    }
    x.set(start);

    let a = new CalcMatrix2D(layer.Waa.rows(), 1).allocate();
    a = Calc.instance((calc) => calc.setZeros(a));

    let generated = "";

    for (let count = 0; count < maxSize; count++) {
      const probabilities = Calc.instance(({ dot, add, tanh, softmax }) => {
        const recurrent = dot(layer.Waa, a);
        const current = dot(layer.Wax, x);
        const summed = add(recurrent, current);
        const z = add(summed, layer.ba);

        a = tanh(z);

        const projected = dot(layer.Wya, a);
        const logits = add(projected, layer.by);
        const distribution = softmax(logits);
        const values = Array.from(distribution.get());
        return values;
      });

      const index = this.chooseIndex(probabilities);
      const char = chars[index];
      if (char === "\n") {
        break;
      }
      generated += char;

      const next = new Array(vocabSize).fill(0);
      next[index] = 1;
      x.set(next);
    }

    return generated;
  }

  private chooseIndex(probabilities: ArrayLike<number>): number {
    let total = 0;
    for (let i = 0; i < probabilities.length; i++) {
      if (probabilities[i] > 0) {
        total += probabilities[i];
      }
    }
    if (total <= 0) {
      return 0;
    }

    let remaining = Math.random() * total;
    for (let i = 0; i < probabilities.length; i++) {
      if (probabilities[i] > 0) {
        remaining -= probabilities[i];
        if (remaining <= 0) {
          return i;
        }
      }
    }
    return probabilities.length - 1;
  }

  save(path: string): Promise<string> {
    const resultJSON = {
      dimensions: this.dimensions,
      layers: [],
    };

    this.layers.forEach((layer: RNNLayer) => {
      resultJSON.layers.push({
        type: layer.getType(),
        size: layer.getSize(),
        weights: {
          Wax: { data: [...layer.Wax.get()], rows: layer.Wax.rows(), cols: layer.Wax.cols() },
          Waa: { data: [...layer.Waa.get()], rows: layer.Waa.rows(), cols: layer.Waa.cols() },
          Wya: { data: [...layer.Wya.get()], rows: layer.Wya.rows(), cols: layer.Wya.cols() },
          ba: { data: [...layer.ba.get()], rows: layer.ba.rows(), cols: layer.ba.cols() },
          by: { data: [...layer.by.get()], rows: layer.by.rows(), cols: layer.by.cols() },
        },
      });
    });

    const result = JSON.stringify(resultJSON);

    return new Promise((resolve, reject) => {
      fs.writeFile(path, result, (err) => {
        if (err) {
          console.error(err);
          reject();
        }
        resolve(result);
      });
    });
  }
}

export { NetworkRNN };
export default NetworkRNN;
