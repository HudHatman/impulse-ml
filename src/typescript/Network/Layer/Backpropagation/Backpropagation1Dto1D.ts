import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { Calc, CalcMatrix2D } from "../../../Math";
import { Layers } from "../../../types";

export class Backpropagation1Dto1D extends AbstractBackPropagation {
  propagate(
    input: CalcMatrix2D,
    numberOfExamples: number,
    layer: Layers,
    sigma: CalcMatrix2D,
    isLastLayer: boolean,
  ): CalcMatrix2D {
    const previousActivations = this.previousLayer !== null ? this.previousLayer.A : input;

    return Calc.instance(({subtract, multiply, dot, transpose, divide, rowwiseSum}) => {
      let dZ: CalcMatrix2D;

      if (isLastLayer) {
        dZ = subtract(layer.A, sigma)
      } else {
        const deriv = layer.derivative(layer.Z);
        dZ = multiply(sigma, deriv);
        if (deriv !== layer.Z) {
          deriv.destroy();
        }
      }

      const previousT = transpose(previousActivations);
      layer.gW.replace(divide(dot(dZ, previousT), numberOfExamples));
      previousT.destroy();
      layer.gb.replace(divide(rowwiseSum(dZ), numberOfExamples));

      const weightT = transpose(layer.W);
      const dA_prev = dot(weightT, dZ);
      weightT.destroy();
      dZ.destroy();

      return dA_prev;
    })
  }
}
