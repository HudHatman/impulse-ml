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
    const attention = layer.attentionWeights;
    const upstream: number[] = new Array(steps);

    const result = Calc.instance(({ dot, transpose, setZeros, multiply, add }) => {
      for (let t = 0; t < steps; t += 1) {
        const sigmaT = transpose(sigma);
        const score = dot(sigmaT, layer.inputSequence[t]);
        sigmaT.destroy();
        upstream[t] = score.get()[0];
        score.destroy();
      }

      let expected = 0;
      for (let t = 0; t < steps; t += 1) {
        expected += attention[t] * upstream[t];
      }
      const dz = attention.map((weight, t) => weight * (upstream[t] - expected));

      setZeros(layer.dW);
      for (let t = 0; t < steps; t += 1) {
        const contribution = multiply(layer.inputSequence[t], dz[t]);
        const updated = add(layer.dW, contribution);
        contribution.destroy();
        layer.dW.replace(updated);
      }

      const result: Array<CalcMatrix2D> = [];
      for (let t = 0; t < steps; t += 1) {
        const fromValue = multiply(sigma, attention[t]);
        const fromLogit = multiply(layer.W, dz[t]);
        result[t] = add(fromValue, fromLogit);
        fromValue.destroy();
        fromLogit.destroy();
      }
      return result;
    });

    layer.releaseActivations();
    return result;
  }
}
