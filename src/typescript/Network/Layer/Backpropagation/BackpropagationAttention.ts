import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { Calc, CalcMatrix2D } from "../../../Math";
import { AttentionWeightedAverageLayer } from "../AttentionWeightedAverage";

export class BackpropagationAttention extends AbstractBackPropagation {
  propagate(
    _input: Array<CalcMatrix2D>,
    _numberOfExamples: number,
    layer: AttentionWeightedAverageLayer,
    sigma: CalcMatrix2D,
    _isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    const steps = layer.inputSequence.length;
    const result = layer.inputSequence.map((token) => new CalcMatrix2D(token.rows(), 1).allocate());
    if (steps === 0) {
      layer.releaseActivations();
      return result;
    }

    Calc.usingNumbers([steps], ([count]) => {
      Calc.run(
        "algebra",
        "algebra_attention_backward",
        [layer.W, layer.dW, layer.dRecency, sigma, layer.attentionWeightColumn, count, ...layer.inputSequence],
        result,
      );
    });

    layer.releaseActivations();
    return result;
  }
}
