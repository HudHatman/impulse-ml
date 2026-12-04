import { CalcMatrix2D, CalcScalar } from "../../Math";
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

    for (let t = 0; t < steps; t += 1) {
      this.outputSequence.push(this.concatColumns(sequences.map((sequence) => sequence[t])));
    }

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

  private concatColumns(parts: Array<CalcMatrix2D>): CalcMatrix2D {
    const rows = parts.reduce((sum, part) => sum + part.rows(), 0);
    const values = new Array(rows);
    let offset = 0;

    parts.forEach((part) => {
      const column = part.get();
      for (let row = 0; row < part.rows(); row += 1) {
        values[offset + row] = column[row];
      }
      offset += part.rows();
    });

    return new CalcMatrix2D(rows, 1).allocate().set(values);
  }

  private release(cache: Array<CalcMatrix2D>): void {
    cache.forEach((matrix) => matrix.destroy());
  }
}

export { ConcatenateLayer };
