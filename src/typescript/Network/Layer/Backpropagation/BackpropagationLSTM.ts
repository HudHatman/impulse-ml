import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { CalcMatrix2D, Calc } from "../../../Math";
import { LSTMLayer } from "../LSTM";

export class BackpropagationLSTM extends AbstractBackPropagation {
  propagate(
    input: Array<CalcMatrix2D>,
    _numberOfExamples: number,
    layer: LSTMLayer,
    sigma: Array<CalcMatrix2D>,
    _isLastLayer: boolean,
  ): Array<CalcMatrix2D> {
    const result: Array<CalcMatrix2D> = [];
    const dANext = new CalcMatrix2D(layer.aCache[0].rows(), layer.aCache[0].cols()).allocate();
    const dCNext = new CalcMatrix2D(layer.cCache[0].rows(), layer.cCache[0].cols()).allocate();

    try {
    Calc.instance(({ setZeros, add, dot, transpose, subtract, multiply, setMax, setMin, oneMinus }) => {
      const clip = (gradient: CalcMatrix2D) => {
        const lowerBounded = setMin(gradient, -5);
        const clipped = setMax(lowerBounded, 5);
        lowerBounded.destroy();
        gradient.replace(clipped);
      };

      const accumulate = (target: CalcMatrix2D, increment: CalcMatrix2D) => {
        const next = add(target, increment);
        target.replace(next);
      };

      const sumAll = (parts: Array<CalcMatrix2D>): CalcMatrix2D => {
        let acc = parts[0];
        for (let i = 1; i < parts.length; i++) {
          const next = add(acc, parts[i]);
          acc.destroy();
          parts[i].destroy();
          acc = next;
        }
        return acc;
      };

      // dz is the pre-activation gradient of one gate. Accumulates dW, db and returns dx, da_prev.
      const propagateGate = (
        dz: CalcMatrix2D,
        weightX: CalcMatrix2D,
        weightA: CalcMatrix2D,
        gradX: CalcMatrix2D,
        gradA: CalcMatrix2D,
        gradB: CalcMatrix2D,
        x: CalcMatrix2D,
        aPrev: CalcMatrix2D,
      ) => {
        const xT = transpose(x);
        const dWeightX = dot(dz, xT);
        xT.destroy();
        accumulate(gradX, dWeightX);
        dWeightX.destroy();

        const aT = transpose(aPrev);
        const dWeightA = dot(dz, aT);
        aT.destroy();
        accumulate(gradA, dWeightA);
        dWeightA.destroy();

        const updatedBias = add(gradB, dz);
        gradB.replace(updatedBias);

        const weightXT = transpose(weightX);
        const dx = dot(weightXT, dz);
        weightXT.destroy();

        const weightAT = transpose(weightA);
        const da = dot(weightAT, dz);
        weightAT.destroy();

        dz.destroy();
        return { dx, da };
      };

      setZeros(dANext);
      setZeros(dCNext);
      setZeros(layer.dWfx);
      setZeros(layer.dWfa);
      setZeros(layer.dbf);
      setZeros(layer.dWix);
      setZeros(layer.dWia);
      setZeros(layer.dbi);
      setZeros(layer.dWcx);
      setZeros(layer.dWca);
      setZeros(layer.dbc);
      setZeros(layer.dWox);
      setZeros(layer.dWoa);
      setZeros(layer.dbo);
      setZeros(layer.dWya);
      setZeros(layer.dby);

      for (let t = input.length - 1; t >= 0; --t) {
        if (!sigma || sigma[t] == null) {
          throw new Error(`LSTM backward is missing a target at timestep ${t}.`);
        }

        const x = layer.xCache.length > 0 ? layer.xCache[t] : input[t];
        let da: CalcMatrix2D;
        if (layer.returnsHiddenState()) {
          da = add(sigma[t], dANext);
        } else {
          const dy = subtract(layer.yCache[t], sigma[t]);
          const hiddenT = transpose(layer.aCache[t + 1]);
          const dWeightY = dot(dy, hiddenT);
          hiddenT.destroy();
          accumulate(layer.dWya, dWeightY);
          dWeightY.destroy();

          const dby = add(layer.dby, dy);
          layer.dby.replace(dby);

          const wyaT = transpose(layer.Wya);
          const fromOutput = dot(wyaT, dy);
          wyaT.destroy();
          dy.destroy();
          da = add(fromOutput, dANext);
          fromOutput.destroy();
        }

        const tanhC = layer.tanhCCache[t];
        const o = layer.oCache[t];
        const iGate = layer.iCache[t];
        const f = layer.fCache[t];
        const g = layer.gCache[t];
        const cPrev = layer.cCache[t];
        const aPrev = layer.aCache[t];

        const doRaw = multiply(da, tanhC);
        const oneMinusO = oneMinus(o);
        const oDeriv = multiply(o, oneMinusO);
        oneMinusO.destroy();
        const dzo = multiply(doRaw, oDeriv);
        doRaw.destroy();
        oDeriv.destroy();

        const dtanhC = multiply(da, o);
        const tanhCSq = multiply(tanhC, tanhC);
        const oneMinusTanhSq = oneMinus(tanhCSq);
        tanhCSq.destroy();
        const dcFromHidden = multiply(dtanhC, oneMinusTanhSq);
        dtanhC.destroy();
        oneMinusTanhSq.destroy();
        const dc = add(dcFromHidden, dCNext);
        dcFromHidden.destroy();
        da.destroy();

        const dfRaw = multiply(dc, cPrev);
        const oneMinusF = oneMinus(f);
        const fDeriv = multiply(f, oneMinusF);
        oneMinusF.destroy();
        const dzf = multiply(dfRaw, fDeriv);
        dfRaw.destroy();
        fDeriv.destroy();

        const diRaw = multiply(dc, g);
        const oneMinusI = oneMinus(iGate);
        const iDeriv = multiply(iGate, oneMinusI);
        oneMinusI.destroy();
        const dzi = multiply(diRaw, iDeriv);
        diRaw.destroy();
        iDeriv.destroy();

        const dgRaw = multiply(dc, iGate);
        const gSq = multiply(g, g);
        const oneMinusGSq = oneMinus(gSq);
        gSq.destroy();
        const dzg = multiply(dgRaw, oneMinusGSq);
        dgRaw.destroy();
        oneMinusGSq.destroy();

        const dcPrev = multiply(dc, f);
        dCNext.replace(dcPrev);
        dc.destroy();

        const forget = propagateGate(dzf, layer.Wfx, layer.Wfa, layer.dWfx, layer.dWfa, layer.dbf, x, aPrev);
        const inputGate = propagateGate(dzi, layer.Wix, layer.Wia, layer.dWix, layer.dWia, layer.dbi, x, aPrev);
        const candidate = propagateGate(dzg, layer.Wcx, layer.Wca, layer.dWcx, layer.dWca, layer.dbc, x, aPrev);
        const outputGate = propagateGate(dzo, layer.Wox, layer.Woa, layer.dWox, layer.dWoa, layer.dbo, x, aPrev);

        dANext.replace(sumAll([forget.da, inputGate.da, candidate.da, outputGate.da]));
        result[t] = sumAll([forget.dx, inputGate.dx, candidate.dx, outputGate.dx]);
      }

      clip(layer.dWfx);
      clip(layer.dWfa);
      clip(layer.dbf);
      clip(layer.dWix);
      clip(layer.dWia);
      clip(layer.dbi);
      clip(layer.dWcx);
      clip(layer.dWca);
      clip(layer.dbc);
      clip(layer.dWox);
      clip(layer.dWoa);
      clip(layer.dbo);
      clip(layer.dWya);
      clip(layer.dby);
    });
    } finally {
      dANext.destroy();
      dCNext.destroy();
      layer.releaseCaches();
    }

    return result;
  }
}
