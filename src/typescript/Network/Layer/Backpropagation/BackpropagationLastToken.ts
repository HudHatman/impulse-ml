import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { Calc, CalcMatrix2D } from "../../../Math";
import { LastTokenLayer } from "../LastToken";

export class BackpropagationLastToken extends AbstractBackPropagation {
  propagate(
    _input: Array<CalcMatrix2D>,
    _numberOfExamples: number,
    layer: LastTokenLayer,
    sigma: CalcMatrix2D,
    _isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    const steps = layer.steps;
    if (steps <= 0) {
      throw new Error("LastToken backward ran without a forward sequence.");
    }
    const result = Array.from({ length: steps }, () => new CalcMatrix2D(sigma.rows(), 1).allocate());
    Calc.usingNumbers([0, steps], ([zero, count]) => {
      Calc.run("algebra", "algebra_fill", [zero, count, ...result]);
    });
    result[steps - 1].copyFrom(sigma);
    layer.releaseOutputs();
    return result;
  }
}
