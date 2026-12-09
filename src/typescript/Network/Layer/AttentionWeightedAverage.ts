import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class AttentionWeightedAverageLayer extends AbstractLayer {
  public W: CalcMatrix2D = new CalcMatrix2D();
  public dW: CalcMatrix2D = new CalcMatrix2D();
  public recency: CalcMatrix2D = new CalcMatrix2D();
  public dRecency: CalcMatrix2D = new CalcMatrix2D();
  public A: CalcMatrix2D = new CalcMatrix2D();
  public attentionWeights: number[] = [];
  public attentionWeightColumn: CalcMatrix2D = new CalcMatrix2D();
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
    this.recency.resize(1, 1);
    this.dRecency.resize(1, 1);
    Calc.instance(({ setRandom, setZeros }) => {
      setRandom(this.W, 0.05);
      setZeros(this.dW);
      setZeros(this.dRecency);
    });
    // A step back starts 0.25 nats below the next one, so the latest tokens
    // carry the loss before the content weights have learned anything.
    this.recency.set([0.25]);
  }

  forward(input: Array<CalcMatrix2D>): CalcMatrix2D {
    if (input.length === 0) {
      throw new Error("AttentionWeightedAverageLayer received an empty sequence.");
    }

    this.inputSequence = input;
    const features = input[0].rows();
    this.A.destroy();
    this.attentionWeightColumn.destroy();
    this.A = new CalcMatrix2D(features, 1).allocate();
    this.attentionWeightColumn = new CalcMatrix2D(input.length, 1).allocate();

    Calc.usingNumbers([input.length], ([count]) => {
      Calc.run(
        "algebra",
        "algebra_attention_forward",
        [this.W, this.recency, count, ...input],
        [this.A, this.attentionWeightColumn],
      );
    });
    this.attentionWeights = Array.from(this.attentionWeightColumn.get());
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
    this.attentionWeightColumn.destroy();
    this.attentionWeights = [];
    this.inputSequence = [];
  }

  applyGradients(learningRate: number): void {
    Calc.usingNumbers([learningRate, 2], ([rate, count]) => {
      Calc.run("algebra", "algebra_sgd", [rate, count, this.W, this.dW, this.recency, this.dRecency]);
    });
  }

  build(weights: any): void {
    if (!weights || !weights.W) {
      return;
    }
    this.W.destroy();
    this.W = new CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
    if (weights.recency) {
      this.recency.destroy();
      this.recency = new CalcMatrix2D(weights.recency.rows, weights.recency.cols).allocate().set(weights.recency.data);
    }
  }
}

export { AttentionWeightedAverageLayer };
