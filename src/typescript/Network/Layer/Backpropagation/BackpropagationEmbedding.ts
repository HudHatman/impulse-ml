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
    const result: Array<CalcMatrix2D> = [];

    Calc.instance(({ setZeros, dot, transpose, add }) => {
      setZeros(layer.dW);

      for (let t = 0; t < input.length; t += 1) {
        if (!sigma || sigma[t] == null) {
          throw new Error(`Embedding backward is missing a gradient at timestep ${t}.`);
        }

        const tokenT = transpose(input[t]);
        const increment = dot(sigma[t], tokenT);
        tokenT.destroy();
        const updated = add(layer.dW, increment);
        increment.destroy();
        layer.dW.replace(updated);

        const weightT = transpose(layer.W);
        result[t] = dot(weightT, sigma[t]);
        weightT.destroy();
      }
    });

    layer.releaseOutputs();
    return result;
  }
}
