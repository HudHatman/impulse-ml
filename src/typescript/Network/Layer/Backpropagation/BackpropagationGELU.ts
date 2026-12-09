import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { Calc, CalcMatrix2D } from "../../../Math";
import { GELULayer } from "../GELU";

export class BackpropagationGELU extends AbstractBackPropagation {
  propagate(
    _input: Array<CalcMatrix2D>,
    _numberOfExamples: number,
    layer: GELULayer,
    sigma: Array<CalcMatrix2D>,
    _isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    const steps = layer.xCache.length;
    if (steps === 0) {
      layer.releaseOutputs();
      return [];
    }
    if (!Array.isArray(sigma) || sigma.length !== steps) {
      throw new Error("GELU backward received a gradient with a different length.");
    }

    const result = layer.xCache.map((token) => new CalcMatrix2D(token.rows(), 1).allocate());
    const pairs: Array<CalcMatrix2D> = [];
    layer.xCache.forEach((token, index) => {
      pairs.push(token, sigma[index]);
    });
    Calc.usingNumbers([steps], ([count]) => {
      Calc.run("algebra", "algebra_gelu_backward", [count, ...pairs], result);
    });
    layer.releaseOutputs();
    return result;
  }
}
