import { CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class LastTokenLayer extends AbstractLayer {
  public A: CalcMatrix2D = new CalcMatrix2D();
  public steps = 0;

  transition(previousLayer: Layers): LastTokenLayer {
    super.transition(previousLayer);
    const features = previousLayer.getOutputFeatureCount();
    this.setWidth(features);
    this.setHeight(features);
    return this;
  }

  configure(): void {
    if (this.getHeight() <= 0) {
      throw new Error("LastTokenLayer requires a sequence with features.");
    }
  }

  // Dense reads previousLayer.A. The copy stays after the sequence buffer is released.
  forward(input: Array<CalcMatrix2D>): CalcMatrix2D {
    if (input.length === 0) {
      throw new Error("LastTokenLayer received an empty sequence.");
    }
    this.releaseOutputs();
    this.steps = input.length;
    this.A = input[input.length - 1].clone();
    return this.A;
  }

  is1D(): boolean {
    return true;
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
    return LayerType.last;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  penalty(): CalcScalar {
    return new CalcScalar().allocate().set([0]);
  }

  applyGradients(_learningRate: number): void {}

  releaseOutputs(): void {
    this.A.destroy();
    this.steps = 0;
  }

  build(_weights: any): void {}
}

export { LastTokenLayer };
