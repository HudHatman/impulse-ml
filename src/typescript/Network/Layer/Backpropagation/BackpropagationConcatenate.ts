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
    const parts: Array<Array<CalcMatrix2D>> = sources.map(() => []);

    Calc.instance(({ block }) => {
      sources.forEach((source, sourceIndex) => {
        const rows = source.getOutputFeatureCount();
        const offset = layer.getSourceOffset(sourceIndex);
        sigma.forEach((step, t) => {
          parts[sourceIndex][t] = block(step, offset, 0, rows, 1);
        });
      });
    });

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
