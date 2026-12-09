import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class TokenLinearLayer extends AbstractLayer {
  public W: CalcMatrix2D = new CalcMatrix2D();
  public b: CalcMatrix2D = new CalcMatrix2D();
  public dW: CalcMatrix2D = new CalcMatrix2D();
  public db: CalcMatrix2D = new CalcMatrix2D();
  public xCache: Array<CalcMatrix2D> = [];

  setSize(value: number): TokenLinearLayer {
    this.setHeight(value);
    return this;
  }

  transition(previousLayer: Layers): TokenLinearLayer {
    super.transition(previousLayer);
    this.setWidth(previousLayer.getOutputFeatureCount());
    return this;
  }

  configure(): void {
    if (this.getHeight() <= 0 || this.getWidth() <= 0) {
      throw new Error("TokenLinearLayer requires setSize(outputFeatures) after a sequence.");
    }

    this.W.resize(this.getHeight(), this.getWidth());
    this.b.resize(this.getHeight(), 1);
    this.dW.resize(this.getHeight(), this.getWidth());
    this.db.resize(this.getHeight(), 1);
    Calc.instance(({ setRandom, setZeros }) => {
      setRandom(this.W, 0.02);
      setZeros(this.b);
      setZeros(this.dW);
      setZeros(this.db);
    });
  }

  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.releaseOutputs();
    this.xCache = input.slice();
    this.outputSequence = input.map(() => new CalcMatrix2D(this.getHeight(), 1).allocate());
    if (input.length === 0) {
      return this.outputSequence;
    }

    Calc.usingNumbers([input.length], ([count]) => {
      Calc.run("algebra", "algebra_token_linear_forward", [this.W, this.b, count, ...input], this.outputSequence);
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

  getOutputFeatureCount(): number {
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
    return LayerType.linear;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  penalty(): CalcScalar {
    return new CalcScalar().allocate().set([0]);
  }

  applyGradients(learningRate: number): void {
    Calc.usingNumbers([learningRate, 2], ([rate, count]) => {
      Calc.run("algebra", "algebra_sgd", [rate, count, this.W, this.dW, this.b, this.db]);
    });
  }

  releaseOutputs(): void {
    this.outputSequence.forEach((matrix) => matrix.destroy());
    this.outputSequence = [];
    this.xCache = [];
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

export { TokenLinearLayer };
