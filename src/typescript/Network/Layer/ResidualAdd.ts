import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class ResidualAddLayer extends AbstractLayer {
  private sources: AbstractLayer[] = [];

  setSources(sources: AbstractLayer[]): ResidualAddLayer {
    this.sources = sources;
    return this;
  }

  getSources(): AbstractLayer[] {
    return this.sources;
  }

  getSourceIndices(layers: Layers[]): number[] {
    return this.sources.map((source) => layers.indexOf(source as Layers));
  }

  transition(previousLayer: Layers): ResidualAddLayer {
    super.transition(previousLayer);
    const features = previousLayer.getOutputFeatureCount();
    this.setWidth(features);
    this.setHeight(features);
    return this;
  }

  configure(): void {
    if (this.sources.length !== 2) {
      throw new Error("ResidualAddLayer requires two sources.");
    }
    const features = this.sources[0].getOutputFeatureCount();
    if (features <= 0 || this.sources[1].getOutputFeatureCount() !== features) {
      throw new Error("ResidualAddLayer sources must share one feature count.");
    }
    this.setWidth(features);
    this.setHeight(features);
  }

  forward(_input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.releaseOutputs();
    const sequences = this.sources.map((source) => source.getOutputSequence());
    const steps = sequences[0].length;
    if (sequences[1].length !== steps) {
      throw new Error("ResidualAddLayer sources produced different sequence lengths.");
    }

    this.outputSequence = Array.from({ length: steps }, () => new CalcMatrix2D(this.getHeight(), 1).allocate());
    if (steps === 0) {
      return this.outputSequence;
    }

    Calc.usingNumbers([steps], ([count]) => {
      Calc.run(
        "algebra",
        "algebra_residual_forward",
        [count, ...sequences[0], ...sequences[1]],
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
    return LayerType.residual;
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
  }

  build(_weights: any): void {}
}

export { ResidualAddLayer };
