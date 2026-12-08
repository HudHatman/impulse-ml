import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { Calc, CalcMatrix2D } from "../../../Math";
import { EmbeddingLayer } from "../Embedding";

export class BackpropagationEmbedding extends AbstractBackPropagation {
  propagate(
    input: Array<CalcMatrix2D>,
    _numberOfExamples: number,
    layer: EmbeddingLayer,
    sigma: Array<CalcMatrix2D>,
    _isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    const result: Array<CalcMatrix2D> = input.map((token) => new CalcMatrix2D(token.rows(), 1).allocate());
    if (input.length === 0) {
      layer.releaseOutputs();
      return result;
    }

    for (let t = 0; t < input.length; t += 1) {
      if (!sigma || sigma[t] == null) {
        result.forEach((matrix) => matrix.destroy());
        throw new Error(`Embedding backward is missing a gradient at timestep ${t}.`);
      }
    }

    const pairs: Array<CalcMatrix2D> = [];
    input.forEach((token, t) => {
      pairs.push(token, sigma[t]);
    });
    Calc.usingNumbers([input.length], ([count]) => {
      Calc.run("algebra", "algebra_embedding_backward", [layer.W, layer.dW, count, ...pairs], result);
    });

    layer.releaseOutputs();
    return result;
  }
}
