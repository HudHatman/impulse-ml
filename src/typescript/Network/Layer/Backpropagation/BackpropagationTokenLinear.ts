import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { Calc, CalcMatrix2D } from "../../../Math";
import { TokenLinearLayer } from "../TokenLinear";

export class BackpropagationTokenLinear extends AbstractBackPropagation {
  propagate(
    _input: Array<CalcMatrix2D>,
    _numberOfExamples: number,
    layer: TokenLinearLayer,
    sigma: Array<CalcMatrix2D>,
    _isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    const steps = layer.xCache.length;
    if (steps === 0) {
      layer.releaseOutputs();
      return [];
    }
    if (!Array.isArray(sigma) || sigma.length !== steps) {
      throw new Error("TokenLinear backward received a gradient with a different length.");
    }

    const result = layer.xCache.map(() => new CalcMatrix2D(layer.getWidth(), 1).allocate());
    const pairs: Array<CalcMatrix2D> = [];
    layer.xCache.forEach((token, index) => {
      pairs.push(token, sigma[index]);
    });
    Calc.usingNumbers([steps], ([count]) => {
      Calc.run("algebra", "algebra_token_linear_backward", [layer.W, layer.dW, layer.db, count, ...pairs], result);
    });
    layer.releaseOutputs();
    return result;
  }
}
