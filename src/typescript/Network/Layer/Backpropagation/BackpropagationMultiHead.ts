import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { Calc, CalcMatrix2D } from "../../../Math";
import { MultiHeadAttentionLayer } from "../MultiHeadAttention";

export class BackpropagationMultiHead extends AbstractBackPropagation {
  propagate(
    _input: Array<CalcMatrix2D>,
    _numberOfExamples: number,
    layer: MultiHeadAttentionLayer,
    sigma: Array<CalcMatrix2D>,
    _isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    const steps = layer.xCache.length;
    if (steps === 0) {
      layer.releaseOutputs();
      return [];
    }
    if (!Array.isArray(sigma) || sigma.length !== steps) {
      throw new Error("MultiHeadAttention backward received a gradient with a different length.");
    }

    const result = layer.xCache.map((token) => new CalcMatrix2D(token.rows(), 1).allocate());
    const pairs: Array<CalcMatrix2D> = [];
    layer.xCache.forEach((token, index) => {
      pairs.push(token, sigma[index]);
    });
    Calc.usingNumbers([layer.getHeads(), steps], ([heads, count]) => {
      Calc.run(
        "algebra",
        "algebra_mha_backward",
        [
          layer.Wq,
          layer.bq,
          layer.Wk,
          layer.bk,
          layer.Wv,
          layer.bv,
          layer.Wo,
          layer.dWq,
          layer.dbq,
          layer.dWk,
          layer.dbk,
          layer.dWv,
          layer.dbv,
          layer.dWo,
          layer.dbo,
          heads,
          count,
          ...pairs,
        ],
        result,
      );
    });
    layer.releaseOutputs();
    return result;
  }
}
