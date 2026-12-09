import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { CalcMatrix2D } from "../../../Math";
import { ResidualAddLayer } from "../ResidualAdd";

export class BackpropagationResidual extends AbstractBackPropagation {
  propagate(
    _input: Array<CalcMatrix2D>,
    _numberOfExamples: number,
    layer: ResidualAddLayer,
    sigma: Array<CalcMatrix2D>,
    _isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    if (!Array.isArray(sigma)) {
      throw new Error("ResidualAdd backward expected a sequence gradient.");
    }
    const sources = layer.getSources();
    const previous = sources.find((source) => source === layer.previousLayer);
    if (!previous) {
      throw new Error("ResidualAddLayer did not find the previous layer among its sources.");
    }

    // The network destroys the returned sequence. Both branches need their own copy.
    let returned: Array<CalcMatrix2D> | null = null;
    sources.forEach((source) => {
      const copy = sigma.map((matrix) => matrix.clone());
      if (source === previous) {
        returned = copy;
        return;
      }
      source.extraSigma = copy;
    });
    layer.releaseOutputs();
    return returned;
  }
}
