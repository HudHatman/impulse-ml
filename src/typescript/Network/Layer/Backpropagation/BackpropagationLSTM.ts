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
    const gradients = [
      layer.dWfx, layer.dWfa, layer.dbf,
      layer.dWix, layer.dWia, layer.dbi,
      layer.dWcx, layer.dWca, layer.dbc,
      layer.dWox, layer.dWoa, layer.dbo,
      layer.dWya, layer.dby,
    ];

    try {
      Calc.usingNumbers([0, gradients.length], ([zero, count]) => {
        Calc.run("algebra", "algebra_fill", [zero, count, ...gradients]);
      });
      Calc.usingNumbers([0, 2], ([zero, count]) => {
        Calc.run("algebra", "algebra_fill", [zero, count, dANext, dCNext]);
      });

      for (let t = input.length - 1; t >= 0; --t) {
        if (!sigma || sigma[t] == null) {
          throw new Error(`LSTM backward is missing a target at timestep ${t}.`);
        }

        const x = layer.xCache.length > 0 ? layer.xCache[t] : input[t];
        const dx = new CalcMatrix2D(x.rows(), 1).allocate();
        const tape = [
          sigma[t],
          dANext,
          dCNext,
          x,
          layer.aCache[t],
          layer.cCache[t],
          layer.fCache[t],
          layer.iCache[t],
          layer.gCache[t],
          layer.oCache[t],
          layer.tanhCCache[t],
          layer.Wfx,
          layer.Wfa,
          layer.Wix,
          layer.Wia,
          layer.Wcx,
          layer.Wca,
          layer.Wox,
          layer.Woa,
          layer.dWfx,
          layer.dWfa,
          layer.dbf,
          layer.dWix,
          layer.dWia,
          layer.dbi,
          layer.dWcx,
          layer.dWca,
          layer.dbc,
          layer.dWox,
          layer.dWoa,
          layer.dbo,
        ];

        if (layer.returnsHiddenState()) {
          Calc.run("algebra", "algebra_lstm_backward", tape, [dx]);
        } else {
          Calc.run(
            "algebra",
            "algebra_lstm_backward_output",
            [...tape, layer.yCache[t], layer.aCache[t + 1], layer.Wya, layer.dWya, layer.dby],
            [dx],
          );
        }
        result[t] = dx;
      }

      Calc.usingNumbers([-5, 5, gradients.length], ([low, high, count]) => {
        Calc.run("algebra", "algebra_clip", [low, high, count, ...gradients]);
      });
    } finally {
      dANext.destroy();
      dCNext.destroy();
      layer.releaseCaches();
    }

    return result;
  }
}
