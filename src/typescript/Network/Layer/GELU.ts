import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class GELULayer extends AbstractLayer {
  public xCache: Array<CalcMatrix2D> = [];

  transition(previousLayer: Layers): GELULayer {
    super.transition(previousLayer);
    const features = previousLayer.getOutputFeatureCount();
    this.setWidth(features);
    this.setHeight(features);
    return this;
  }

  configure(): void {
    if (this.getHeight() <= 0) {
      throw new Error("GELULayer requires a sequence with features.");
    }
  }

  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.releaseOutputs();
    this.xCache = input.slice();
    this.outputSequence = input.map(() => new CalcMatrix2D(this.getHeight(), 1).allocate());
    if (input.length === 0) {
      return this.outputSequence;
    }

    Calc.usingNumbers([input.length], ([count]) => {
      Calc.run("algebra", "algebra_gelu_forward", [count, ...input], this.outputSequence);
    });
    return this.outputSequence;
  }

  is1D(): boolean {
    return false;
  }

  is3D(): boolean {
    return false;
  }

  getSize(): Dimension | number {
    return this.getHeight();
  }

  getOutputWidth(): number {
    return 1;
  }

  getOutputHeight(): number {
    return this.getHeight();
  }

  getOutputDepth(): number {
    return 1;
  }

  activation(value: CalcMatrix2D): CalcMatrix2D {
    return value;
  }

  getType(): LayerType {
    return LayerType.gelu;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  penalty(): CalcScalar {
    return new CalcScalar().allocate().set([0]);
  }

  applyGradients(_learningRate: number): void {}

  releaseOutputs(): void {
    this.outputSequence.forEach((matrix) => matrix.destroy());
    this.outputSequence = [];
    this.xCache = [];
  }

  build(_weights: any): void {}
}

export { GELULayer };
