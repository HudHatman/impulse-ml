import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { Calc, CalcMatrix2D } from "../../../Math";
import { ConcatenateLayer } from "../Concatenate";

export class BackpropagationConcatenate extends AbstractBackPropagation {
  propagate(
    _input: Array<CalcMatrix2D>,
    _numberOfExamples: number,
    layer: ConcatenateLayer,
    sigma: Array<CalcMatrix2D>,
    _isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    const sources = layer.getSources();
    const steps = sigma.length;
    const parts: Array<Array<CalcMatrix2D>> = sources.map(() => []);
    const outputs: Array<CalcMatrix2D> = [];
    const offsets: number[] = [];
    const heights: number[] = [];

    sources.forEach((source, sourceIndex) => {
      const rows = source.getOutputFeatureCount();
      offsets.push(layer.getSourceOffset(sourceIndex));
      heights.push(rows);
      for (let t = 0; t < steps; t += 1) {
        const piece = new CalcMatrix2D(rows, 1).allocate();
        parts[sourceIndex][t] = piece;
        outputs.push(piece);
      }
    });

    if (steps > 0 && sources.length > 0) {
      const offsetColumn = new CalcMatrix2D(sources.length, 1).allocate().set(offsets);
      const heightColumn = new CalcMatrix2D(sources.length, 1).allocate().set(heights);
      Calc.usingNumbers([sources.length, steps], ([partCount, stepCount]) => {
        Calc.run(
          "algebra",
          "algebra_split",
          [partCount, stepCount, offsetColumn, heightColumn, ...sigma],
          outputs,
        );
      });
      offsetColumn.destroy();
      heightColumn.destroy();
    }

    let previousGradient: Array<CalcMatrix2D> | null = null;
    sources.forEach((source, sourceIndex) => {
      if (source === layer.previousLayer) {
        previousGradient = parts[sourceIndex];
        return;
      }
      source.extraSigma = parts[sourceIndex];
    });

    if (previousGradient === null) {
      parts.forEach((sequence) => sequence.forEach((matrix) => matrix.destroy()));
      throw new Error("ConcatenateLayer did not find the previous layer among its sources.");
    }

    layer.releaseOutputs();
    return previousGradient;
  }
}
