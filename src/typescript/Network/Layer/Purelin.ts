import { Calc, CalcMatrix2D } from "../../Math";
import { LayerType } from "../../types";
import { AbstractLayer1D } from "./AbstractLayer1D";

class PurelinLayer extends AbstractLayer1D {
  activation(m: CalcMatrix2D): CalcMatrix2D {
    return m;
  }

  getType(): LayerType {
    return LayerType.purelin;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    const ones = new CalcMatrix2D(delta.rows(), delta.cols()).allocate();
    Calc.usingNumbers([1, 1], ([value, count]) => {
      Calc.run("algebra", "algebra_fill", [value, count, ones]);
    });
    return ones;
  }
}

export { PurelinLayer };
