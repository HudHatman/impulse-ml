import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class AttentionWeightedAverageLayer extends AbstractLayer {
  public W: CalcMatrix2D = new CalcMatrix2D();
  public dW: CalcMatrix2D = new CalcMatrix2D();
  public A: CalcMatrix2D = new CalcMatrix2D();
  public attentionWeights: number[] = [];
  public inputSequence: Array<CalcMatrix2D> = [];

  setSize(value: number): AttentionWeightedAverageLayer {
    this.setHeight(value);
    return this;
  }

  transition(previousLayer: Layers): AttentionWeightedAverageLayer {
    super.transition(previousLayer);
    const features = previousLayer.getOutputFeatureCount();
    this.setWidth(features);
    this.setHeight(features);
    return this;
  }

  configure(): void {
    const features = this.getWidth();
    if (features <= 0) {
      throw new Error("AttentionWeightedAverageLayer requires a concatenated sequence.");
    }

    this.W.resize(features, 1);
    this.dW.resize(features, 1);
    Calc.instance(({ setRandom, setZeros }) => {
      setRandom(this.W, 0.05);
      setZeros(this.dW);
    });
  }

  forward(input: Array<CalcMatrix2D>): CalcMatrix2D {
    if (input.length === 0) {
      throw new Error("AttentionWeightedAverageLayer received an empty sequence.");
    }

    this.inputSequence = input;
    const logits = Calc.instance(({ dot, transpose }) => {
      return input.map((token) => {
        const weightT = transpose(this.W);
        const logit = dot(weightT, token);
        const value = logit.get()[0];
        weightT.destroy();
        logit.destroy();
        return value;
      });
    });

    const maxLogit = Math.max(...logits);
    const shifted = logits.map((logit) => Math.exp(logit - maxLogit));
    const normalizer = shifted.reduce((sum, value) => sum + value, 0) + 1e-7;
    this.attentionWeights = shifted.map((value) => value / normalizer);

    this.A.destroy();
    let accumulated: CalcMatrix2D | null = null;
    Calc.instance(({ add, multiply }) => {
      input.forEach((token, t) => {
        const weighted = multiply(token, this.attentionWeights[t]);
        if (accumulated === null) {
          accumulated = weighted;
          return;
        }
        const next = add(accumulated, weighted);
        accumulated.destroy();
        weighted.destroy();
        accumulated = next;
      });
    });

    if (accumulated === null) {
      throw new Error("AttentionWeightedAverageLayer received an empty sequence.");
    }
    this.A = accumulated;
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
    return LayerType.attention;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  penalty(): CalcScalar {
    return new CalcScalar().allocate().set([0]);
  }

  // Context vector is consumed by the following dense layer before this backward runs.
  // inputSequence belongs to the previous layer, so only the reference is dropped.
  releaseActivations(): void {
    this.A.destroy();
    this.inputSequence = [];
  }

  applyGradients(learningRate: number): void {
    Calc.instance(({ multiply, subtract }) => {
      const scaled = multiply(this.dW, learningRate);
      const updated = subtract(this.W, scaled);
      scaled.destroy();
      this.W.replace(updated);
    });
  }

  build(weights: any): void {
    if (!weights || !weights.W) {
      return;
    }
    this.W.destroy();
    this.W = new CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
  }
}

export { AttentionWeightedAverageLayer };
