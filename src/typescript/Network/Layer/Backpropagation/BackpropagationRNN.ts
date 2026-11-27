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
    dANext = Calc.instance((calc) => calc.setZeros(dANext));

    // Reset accumulated gradients before BPTT
    layer.dWax = Calc.instance((calc) => calc.setZeros(layer.dWax));
    layer.dWaa = Calc.instance((calc) => calc.setZeros(layer.dWaa));
    layer.dWya = Calc.instance((calc) => calc.setZeros(layer.dWya));
    layer.dba = Calc.instance((calc) => calc.setZeros(layer.dba));
    layer.dby = Calc.instance((calc) => calc.setZeros(layer.dby));

    for (let t = input.length - 1; t >= 0; --t) {
      // dy = yCache[t] - transpose(input[t])
      const inputT = Calc.instance((calc) => calc.transpose(input[t]));
      const dy = Calc.instance((calc) => calc.subtract(layer.yCache[t], inputT));
      
      // dWya += dy * transpose(aCache[t+1])
      const aCacheT = Calc.instance((calc) => calc.transpose(layer.aCache[t + 1]));
      const dyDotAcacheT = Calc.instance((calc) => calc.dot(dy, aCacheT));
      const dWya = layer.dWya.clone();
      layer.dWya.replace(Calc.instance((calc) => calc.add(dWya, dyDotAcacheT)));

      // dby += dy
      const dby = layer.dby.clone();
      layer.dby.replace(Calc.instance((calc) => calc.add(dby, dy)));

      // da = transpose(Wya) * dy + dANext
      const WyaT = Calc.instance((calc) => calc.transpose(layer.Wya));
      const WyaTdotDy = Calc.instance((calc) => calc.dot(WyaT, dy));
      const da = Calc.instance((calc) => calc.add(WyaTdotDy, dANext));

      // dza = da * tanhDerivative(aCache[t+1])
      const tanhDeriv = new CalcMatrix2D(layer.aCache[t + 1].rows(), layer.aCache[t + 1].cols()).allocate();
      tanhDeriv.copyFrom(layer.aCache[t + 1]);
      // Note: tanhDerivative needs to be implemented in Calc.instance or use existing method
      const dza = Calc.instance((calc) => calc.multiply(da, tanhDeriv));

      // dWaa += dza * transpose(aCache[t])
      const aCacheTForWaa = Calc.instance((calc) => calc.transpose(layer.aCache[t]));
      const dzaDotAcacheTForWaa = Calc.instance((calc) => calc.dot(dza, aCacheTForWaa));
      const dWaa = layer.dWaa.clone();
      layer.dWaa.replace(Calc.instance((calc) => calc.add(dWaa, dzaDotAcacheTForWaa)));

      // dWax += dza * input[t]
      const dzaDotInput = Calc.instance((calc) => calc.dot(dza, input[t]));
      const dWax = layer.dWax.clone();
      layer.dWax.replace(Calc.instance((calc) => calc.add(dWax, dzaDotInput)));

      // dba += dza
      const dba = layer.dba.clone();
      layer.dba.replace(Calc.instance((calc) => calc.add(dba, dza)));

      // dANext = transpose(Waa) * dza
      const WaaT = Calc.instance((calc) => calc.transpose(layer.Waa));
      dANext.replace(Calc.instance((calc) => calc.dot(WaaT, dza)));

      result.push(dANext.clone());

      // Gradient clipping: clip values between -5 and 5
      layer.dWax.replace(Calc.instance((calc) => calc.setMax(layer.dWax, 5)));
      layer.dWax.replace(Calc.instance((calc) => calc.setMin(layer.dWax, -5)));
      
      layer.dWya.replace(Calc.instance((calc) => calc.setMax(layer.dWya, 5)));
      layer.dWya.replace(Calc.instance((calc) => calc.setMin(layer.dWya, -5)));
      
      layer.dWaa.replace(Calc.instance((calc) => calc.setMax(layer.dWaa, 5)));
      layer.dWaa.replace(Calc.instance((calc) => calc.setMin(layer.dWaa, -5)));
      
      layer.dba.replace(Calc.instance((calc) => calc.setMax(layer.dba, 5)));
      layer.dba.replace(Calc.instance((calc) => calc.setMin(layer.dba, -5)));
      
      layer.dby.replace(Calc.instance((calc) => calc.setMax(layer.dby, 5)));
      layer.dby.replace(Calc.instance((calc) => calc.setMin(layer.dby, -5)));
    }

    return result;
  }
}
