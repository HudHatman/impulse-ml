import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class LayerNormLayer extends AbstractLayer {
  public gamma: CalcMatrix2D = new CalcMatrix2D();
  public beta: CalcMatrix2D = new CalcMatrix2D();
  public dGamma: CalcMatrix2D = new CalcMatrix2D();
  public dBeta: CalcMatrix2D = new CalcMatrix2D();
  public xCache: Array<CalcMatrix2D> = [];
  private readonly eps = 1e-5;

  transition(previousLayer: Layers): LayerNormLayer {
    super.transition(previousLayer);
    const features = previousLayer.getOutputFeatureCount();
    this.setWidth(features);
    this.setHeight(features);
    return this;
  }

  configure(): void {
    const features = this.getHeight();
    if (features <= 0) {
      throw new Error("LayerNormLayer requires a sequence with features.");
    }

    this.gamma.resize(features, 1);
    this.beta.resize(features, 1);
    this.dGamma.resize(features, 1);
    this.dBeta.resize(features, 1);
    Calc.usingNumbers([1, 1], ([one, count]) => {
      Calc.run("algebra", "algebra_fill", [one, count, this.gamma]);
    });
    Calc.instance(({ setZeros }) => {
      setZeros(this.beta);
      setZeros(this.dGamma);
      setZeros(this.dBeta);
    });
  }

  getEps(): number {
    return this.eps;
  }

  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.releaseOutputs();
    this.xCache = input.slice();
    this.outputSequence = input.map(() => new CalcMatrix2D(this.getHeight(), 1).allocate());
    if (input.length === 0) {
      return this.outputSequence;
    }

    Calc.usingNumbers([input.length, this.eps], ([count, eps]) => {
      Calc.run(
        "algebra",
        "algebra_layernorm_forward",
        [this.gamma, this.beta, eps, count, ...input],
        this.outputSequence,
      );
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
    return LayerType.layernorm;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  penalty(): CalcScalar {
    return new CalcScalar().allocate().set([0]);
  }

  applyGradients(learningRate: number): void {
    Calc.usingNumbers([learningRate, 2], ([rate, count]) => {
      Calc.run("algebra", "algebra_sgd", [rate, count, this.gamma, this.dGamma, this.beta, this.dBeta]);
    });
  }

  // xCache points at the previous sequence. Only this layer's columns are owned.
  releaseOutputs(): void {
    this.outputSequence.forEach((matrix) => matrix.destroy());
    this.outputSequence = [];
    this.xCache = [];
  }

  build(weights: any): void {
    if (!weights || !weights.gamma || !weights.beta) {
      return;
    }
    this.gamma.destroy();
    this.beta.destroy();
    this.gamma = new CalcMatrix2D(weights.gamma.rows, weights.gamma.cols).allocate().set(weights.gamma.data);
    this.beta = new CalcMatrix2D(weights.beta.rows, weights.beta.cols).allocate().set(weights.beta.data);
  }
}

export { LayerNormLayer };
