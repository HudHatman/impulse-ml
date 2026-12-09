import { CalcMatrix2D, Calc } from "../../Math";
import { LayerType } from "../../types";
import { AbstractLayer1D } from "./AbstractLayer1D";

class TanhLayer extends AbstractLayer1D {
  activation(m: CalcMatrix2D): CalcMatrix2D {
    return Calc.instance(({ tanh }) => tanh(m));
  }

  getType(): LayerType {
    return LayerType.tanh;
  }

  derivative(sigma: CalcMatrix2D): CalcMatrix2D {
    return Calc.instance(({tanhDerivative}) => {
      return tanhDerivative(sigma);
    });
  }
}

export { TanhLayer };
