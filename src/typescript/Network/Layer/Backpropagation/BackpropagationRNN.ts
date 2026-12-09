import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { CalcMatrix2D, Calc } from "../../../Math";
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
    const dANext = new CalcMatrix2D(layer.aCache[0].rows(), layer.aCache[0].cols()).allocate();

    try {
    Calc.instance(({ setZeros, add, dot, transpose, subtract, multiply, setMax, setMin, oneMinus }) => {
      const clip = (gradient: CalcMatrix2D) => {
        const lowerBounded = setMin(gradient, -5);
        const clipped = setMax(lowerBounded, 5);
        lowerBounded.destroy();
        gradient.replace(clipped);
      };

      setZeros(dANext);
      setZeros(layer.dWax);
      setZeros(layer.dWaa);
      setZeros(layer.dWya);
      setZeros(layer.dba);
      setZeros(layer.dby);

      for (let t = input.length - 1; t >= 0; --t) {
        if (!sigma || sigma[t] == null) {
          throw new Error(`RNN backward is missing a target at timestep ${t}.`);
        }
        const x = layer.xCache.length > 0 ? layer.xCache[t] : input[t];
        const dy = isLastLayer ? subtract(layer.yCache[t], sigma[t]) : sigma[t];

        const aT = transpose(layer.aCache[t + 1]);
        const dWyaInc = dot(dy, aT);
        const dWyaNext = add(layer.dWya, dWyaInc);
        layer.dWya.replace(dWyaNext);
        aT.destroy();
        dWyaInc.destroy();

        const dbyNext = add(layer.dby, dy);
        layer.dby.replace(dbyNext);

        const wyaT = transpose(layer.Wya);
        const fromOutput = dot(wyaT, dy);
        wyaT.destroy();
        if (isLastLayer) {
          dy.destroy();
        }
        const da = add(fromOutput, dANext);
        fromOutput.destroy();

        const aSquared = multiply(layer.aCache[t + 1], layer.aCache[t + 1]);
        const oneMinusASquared = oneMinus(aSquared);
        aSquared.destroy();
        const dtanh = multiply(da, oneMinusASquared);
        da.destroy();
        oneMinusASquared.destroy();

        const aPrevT = transpose(layer.aCache[t]);
        const dWaaInc = dot(dtanh, aPrevT);
        const dWaaNext = add(layer.dWaa, dWaaInc);
        layer.dWaa.replace(dWaaNext);
        aPrevT.destroy();
        dWaaInc.destroy();

        const xT = transpose(x);
        const dWaxInc = dot(dtanh, xT);
        const dWaxNext = add(layer.dWax, dWaxInc);
        layer.dWax.replace(dWaxNext);
        xT.destroy();
        dWaxInc.destroy();

        const dbaNext = add(layer.dba, dtanh);
        layer.dba.replace(dbaNext);

        const waxT = transpose(layer.Wax);
        result[t] = dot(waxT, dtanh);
        waxT.destroy();

        const waaT = transpose(layer.Waa);
        const daPrev = dot(waaT, dtanh);
        waaT.destroy();
        dtanh.destroy();
        dANext.replace(daPrev);
      }

      clip(layer.dWax);
      clip(layer.dWya);
      clip(layer.dWaa);
      clip(layer.dba);
      clip(layer.dby);
    });
    } finally {
      dANext.destroy();
      layer.releaseCaches();
    }

    return result;
  }
}
