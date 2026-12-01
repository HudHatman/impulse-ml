import { Layers } from "../types";
import { Calc, CalcMatrix2D } from "../Math";
import * as fs from "fs";
import { LSTMLayer } from "./Layer";
import { DatasetVocabulary } from "../Dataset/DatasetVocabulary";
import { AbstractNetwork } from "./AbstractNetwork";

class NetworkLSTM extends AbstractNetwork {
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
    const layer = this.layers[0] as LSTMLayer;
    const chars = inputDataset.getChars();
    const vocabSize = inputDataset.getCharsLength();
    const newlineIndex = chars.indexOf("\n");

    const x = new CalcMatrix2D(vocabSize, 1).allocate();
    const start = new Array(vocabSize).fill(0);
    if (newlineIndex >= 0) {
      start[newlineIndex] = 1;
    }
    x.set(start);

    let a = new CalcMatrix2D(layer.Wfa.rows(), 1).allocate();
    let c = new CalcMatrix2D(layer.Wfa.rows(), 1).allocate();
    Calc.instance(({ setZeros }) => {
      setZeros(a);
      setZeros(c);
    });

    let generated = "";

    for (let count = 0; count < maxSize; count++) {
      const step = layer.predict(x, a, c);
      a.destroy();
      c.destroy();
      a = step.a;
      c = step.c;

      const index = this.chooseIndex(step.probabilities);
      const char = chars[index];
      if (char === "\n") {
        break;
      }
      generated += char;

      const next = new Array(vocabSize).fill(0);
      next[index] = 1;
      x.set(next);
    }

    x.destroy();
    a.destroy();
    c.destroy();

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

    this.layers.forEach((layer: LSTMLayer) => {
      const matrix = (value: CalcMatrix2D) => {
        return { data: [...value.get()], rows: value.rows(), cols: value.cols() };
      };

      resultJSON.layers.push({
        type: layer.getType(),
        size: layer.getSize(),
        weights: {
          Wfx: matrix(layer.Wfx),
          Wfa: matrix(layer.Wfa),
          bf: matrix(layer.bf),
          Wix: matrix(layer.Wix),
          Wia: matrix(layer.Wia),
          bi: matrix(layer.bi),
          Wcx: matrix(layer.Wcx),
          Wca: matrix(layer.Wca),
          bc: matrix(layer.bc),
          Wox: matrix(layer.Wox),
          Woa: matrix(layer.Woa),
          bo: matrix(layer.bo),
          Wya: matrix(layer.Wya),
          by: matrix(layer.by),
        },
      });
    });

    const result = JSON.stringify(resultJSON);

    return new Promise((resolve, reject) => {
      fs.writeFile(path, result, (err) => {
        if (err) {
          console.error(err);
          reject(err);
          return;
        }
        resolve(result);
      });
    });
  }
}

export { NetworkLSTM };
export default NetworkLSTM;
