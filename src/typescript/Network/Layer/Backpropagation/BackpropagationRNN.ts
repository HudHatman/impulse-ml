import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { CalcMatrix2D, Calc } from "../../../Math";
import { Layers } from "../../../types";
import { RNNLayer } from "../RNN";

export class BackpropagationRNN extends AbstractBackPropagation {
  propagate(
    input: Array<CalcMatrix2D>,
    numberOfExamples: number,
    layer: RNNLayer,
    sigma: Array<CalcMatrix2D>,
    isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    const result: Array<CalcMatrix2D> = [];
    let dANext = new CalcMatrix2D(layer.aCache[0].rows(), layer.aCache[0].cols()).allocate();

    Calc.instance(({ setZeros, add, dot, transpose, subtract, multiply, setMax, setMin, oneMinus, }) => {
      setZeros(dANext);
      setZeros(layer.dWax);
      setZeros(layer.dWaa);
      setZeros(layer.dWya);
      setZeros(layer.dba);
      setZeros(layer.dby);
      
      for (let t = input.length - 1; t >= 0; --t) {
        const target = sigma && sigma[t] ? sigma[t] : input[t];
        const dy = subtract(layer.yCache[t], target);

        const dWya = layer.dWya.clone();
        layer.dWya.replace(add(dWya, dot(dy, transpose(layer.aCache[t + 1]))));

        const dby = layer.dby.clone();
        layer.dby.replace(add(dby, dy));

        const da = add(dot(transpose(layer.Wya), dy), dANext);

        const aSquared = multiply(layer.aCache[t + 1], layer.aCache[t + 1]);
        const oneMinusASquared = oneMinus(aSquared);
        const dtanh = multiply(da, oneMinusASquared);

        const dWaa = layer.dWaa.clone();
        layer.dWaa.replace(add(dWaa, dot(dtanh, transpose(layer.aCache[t]))));

        const dWax = layer.dWax.clone();
        layer.dWax.replace(add(dWax, dot(dtanh, transpose(input[t]))));

        const dba = layer.dba.clone();
        layer.dba.replace(add(dba, dtanh));

        result[t] = dot(transpose(layer.Wax), dtanh);

        const daPrev = dot(transpose(layer.Waa), dtanh);
        dANext.replace(daPrev);
      }
      
      layer.dWax.replace(setMax(setMin(layer.dWax, -5), 5));
      layer.dWya.replace(setMax(setMin(layer.dWya, -5), 5));
      layer.dWaa.replace(setMax(setMin(layer.dWaa, -5), 5));
      layer.dba.replace(setMax(setMin(layer.dba, -5), 5));
      layer.dby.replace(setMax(setMin(layer.dby, -5), 5));
    })

    return result;
  }
}
