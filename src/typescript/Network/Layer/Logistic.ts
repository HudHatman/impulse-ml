import { Calc, CalcMatrix2D } from "../../Math";
import { LayerType } from "../../types";
import { AbstractLayer1D } from "./AbstractLayer1D";

class LogisticLayer extends AbstractLayer1D {
  activation(m: CalcMatrix2D): CalcMatrix2D {
    return Calc.instance(({ logistic }) => logistic(m));
  }

  getType(): LayerType {
    return LayerType.logistic;
  }

  derivative(preActivation: CalcMatrix2D): CalcMatrix2D {
    const result = new CalcMatrix2D(preActivation.rows(), preActivation.cols()).allocate();
    Calc.run("algebra", "algebra_logistic_backward_propagation", [preActivation, result]);
    return result;
  }
}

export { LogisticLayer };
