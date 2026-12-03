import { Layers } from "../types";
import { CalcMatrix2D } from "../Math";
import * as fs from "fs";
import { AbstractNetwork } from "./AbstractNetwork";

class Network extends AbstractNetwork {
  forward(input: CalcMatrix2D): CalcMatrix2D {
    let output = input;

    this.layers.forEach((layer: Layers) => {
      output = layer.forward(output);
    });

    return output;
  }

  backward(X: CalcMatrix2D | Array<CalcMatrix2D>, sigma: CalcMatrix2D | Array<CalcMatrix2D>, _regularization = 0): void {
    if (Array.isArray(X)) {
      this.backwardSequence(X, sigma as Array<CalcMatrix2D>);
      return;
    }

    const m = X.cols();
    let currentSigma = sigma as CalcMatrix2D;

    for (let i = this.layers.length - 1; i >= 0; i -= 1) {
      const layer = this.layers[i];
      const isLastLayer = i === this.layers.length - 1;
      currentSigma = layer.getBackPropagation().propagate(X, m, layer, currentSigma, isLastLayer) as CalcMatrix2D;
    }
  }

  private backwardSequence(X: Array<CalcMatrix2D>, sigma: Array<CalcMatrix2D>): void {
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

  save(path: string): Promise<string> {
    const resultJSON = {
      dimensions: this.dimensions,
      layers: [],
    };

    this.layers.forEach((layer: Layers) => {
      const matrix = (value: CalcMatrix2D) => {
        if (!value) {
          return null;
        }
        return { data: [...value.get()], rows: value.rows(), cols: value.cols() };
      };

      resultJSON.layers.push({
        type: layer.getType(),
        size: layer.getSize(),
        weights: {
          W: matrix(layer.W),
          b: matrix(layer.b),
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
          Wax: matrix(layer.Wax),
          Waa: matrix(layer.Waa),
          ba: matrix(layer.ba),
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

export { Network };
export default Network;
