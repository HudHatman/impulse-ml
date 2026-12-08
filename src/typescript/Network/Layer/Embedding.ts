import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class EmbeddingLayer extends AbstractLayer {
  public W: CalcMatrix2D = new CalcMatrix2D();
  public dW: CalcMatrix2D = new CalcMatrix2D();

  setSize(value: number): EmbeddingLayer {
    this.setHeight(value);
    return this;
  }

  configure(): void {
    if (this.getHeight() <= 0 || this.getWidth() <= 0) {
      throw new Error("EmbeddingLayer requires setSize(embeddingDim) and a vocabulary width.");
    }

    this.W.resize(this.getHeight(), this.getWidth());
    this.dW.resize(this.getHeight(), this.getWidth());
    Calc.instance(({ setRandom, setZeros }) => {
      setRandom(this.W, 0.05);
      setZeros(this.dW);
    });
  }

  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.release(this.outputSequence);
    this.outputSequence = input.map(() => new CalcMatrix2D(this.getHeight(), 1).allocate());
    if (input.length === 0) {
      return this.outputSequence;
    }

    Calc.usingNumbers([input.length], ([count]) => {
      Calc.run("algebra", "algebra_embedding_forward", [this.W, count, ...input], this.outputSequence);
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
    return this.getWidth();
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
    return LayerType.embedding;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  penalty(): CalcScalar {
    return new CalcScalar().allocate().set([0]);
  }

  applyGradients(learningRate: number): void {
    Calc.usingNumbers([learningRate, 1], ([rate, count]) => {
      Calc.run("algebra", "algebra_sgd", [rate, count, this.W, this.dW]);
    });
  }

  // The sequence is only needed until this layer's backward finishes.
  releaseOutputs(): void {
    this.release(this.outputSequence);
    this.outputSequence = [];
  }

  build(weights: any): void {
    if (!weights || !weights.W) {
      return;
    }
    this.W.destroy();
    this.W = new CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
  }

  private release(cache: Array<CalcMatrix2D>): void {
    cache.forEach((matrix) => matrix.destroy());
  }
}

export { EmbeddingLayer };
