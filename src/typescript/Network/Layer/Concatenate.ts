import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class ConcatenateLayer extends AbstractLayer {
  private sources: AbstractLayer[] = [];
  private offsets: number[] = [];

  setSources(sources: AbstractLayer[]): ConcatenateLayer {
    this.sources = sources;
    return this;
  }

  getSources(): AbstractLayer[] {
    return this.sources;
  }

  getSourceIndices(layers: Layers[]): number[] {
    return this.sources.map((source) => layers.indexOf(source as Layers));
  }

  setSize(value: number): ConcatenateLayer {
    this.setHeight(value);
    return this;
  }

  configure(): void {
    if (this.sources.length === 0) {
      throw new Error("ConcatenateLayer requires setSources before configure.");
    }

    let offset = 0;
    this.offsets = [];
    this.sources.forEach((source) => {
      const features = source.getOutputFeatureCount();
      if (features <= 0) {
        throw new Error("ConcatenateLayer source has no output features.");
      }
      this.offsets.push(offset);
      offset += features;
    });
    this.setHeight(offset);
  }

  getSourceOffset(index: number): number {
    return this.offsets[index];
  }

  forward(_input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.release(this.outputSequence);
    this.outputSequence = [];

    const sequences = this.sources.map((source) => source.getOutputSequence());
    const steps = sequences[0].length;
    sequences.forEach((sequence) => {
      if (sequence.length !== steps) {
        throw new Error("ConcatenateLayer sources produced different sequence lengths.");
      }
    });

    if (steps === 0) {
      return this.outputSequence;
    }

    const width = this.getHeight();
    const flat: Array<CalcMatrix2D> = [];
    for (let t = 0; t < steps; t += 1) {
      this.outputSequence.push(new CalcMatrix2D(width, 1).allocate());
      sequences.forEach((sequence) => flat.push(sequence[t]));
    }

    Calc.usingNumbers([sequences.length, steps], ([partCount, stepCount]) => {
      Calc.run("algebra", "algebra_concat", [partCount, stepCount, ...flat], this.outputSequence);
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
    return LayerType.concatenate;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  penalty(): CalcScalar {
    return new CalcScalar().allocate().set([0]);
  }

  applyGradients(_learningRate: number): void {}

  // Concatenated columns are copies. Backward reads the incoming gradient, not this sequence.
  releaseOutputs(): void {
    this.release(this.outputSequence);
    this.outputSequence = [];
  }

  build(_weights: any): void {}

  private release(cache: Array<CalcMatrix2D>): void {
    cache.forEach((matrix) => matrix.destroy());
  }
}

export { ConcatenateLayer };
