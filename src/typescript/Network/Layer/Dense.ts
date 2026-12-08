import { Calc, CalcMatrix2D } from "../../Math";
import { LayerType } from "../../types";
import { AbstractLayer1D } from "./AbstractLayer1D";

class DenseLayer extends AbstractLayer1D {
  activation(Z: CalcMatrix2D): CalcMatrix2D {
    return Calc.instance(({ softmax, clone }) => {
      return softmax(clone(Z));
    });
  }

  getType(): LayerType {
    return LayerType.dense;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  build(weights: any): void {
    if (!weights || !weights.W || !weights.b) {
      return;
    }
    this.W.destroy();
    this.b.destroy();
    this.W = new CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
    this.b = new CalcMatrix2D(weights.b.rows, weights.b.cols).allocate().set(weights.b.data);
  }
}

export { DenseLayer };
