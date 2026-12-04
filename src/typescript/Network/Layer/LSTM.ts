import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";
import { DatasetVocabulary } from "../../Dataset/DatasetVocabulary";

type LstmStep = {
  a: CalcMatrix2D;
  c: CalcMatrix2D;
  y: CalcMatrix2D | null;
  f: CalcMatrix2D;
  i: CalcMatrix2D;
  g: CalcMatrix2D;
  o: CalcMatrix2D;
  tanhC: CalcMatrix2D;
};

class LSTMLayer extends AbstractLayer {
  public Wfx: CalcMatrix2D;
  public Wfa: CalcMatrix2D;
  public bf: CalcMatrix2D;
  public Wix: CalcMatrix2D;
  public Wia: CalcMatrix2D;
  public bi: CalcMatrix2D;
  public Wcx: CalcMatrix2D;
  public Wca: CalcMatrix2D;
  public bc: CalcMatrix2D;
  public Wox: CalcMatrix2D;
  public Woa: CalcMatrix2D;
  public bo: CalcMatrix2D;
  public Wya: CalcMatrix2D;
  public by: CalcMatrix2D;

  public aCache: Array<CalcMatrix2D> = [];
  public cCache: Array<CalcMatrix2D> = [];
  public fCache: Array<CalcMatrix2D> = [];
  public iCache: Array<CalcMatrix2D> = [];
  public gCache: Array<CalcMatrix2D> = [];
  public oCache: Array<CalcMatrix2D> = [];
  public tanhCCache: Array<CalcMatrix2D> = [];
  public yCache: Array<CalcMatrix2D> = [];
  public xCache: Array<CalcMatrix2D> = [];
  private returnHidden = false;

  public dWfx: CalcMatrix2D;
  public dWfa: CalcMatrix2D;
  public dbf: CalcMatrix2D;
  public dWix: CalcMatrix2D;
  public dWia: CalcMatrix2D;
  public dbi: CalcMatrix2D;
  public dWcx: CalcMatrix2D;
  public dWca: CalcMatrix2D;
  public dbc: CalcMatrix2D;
  public dWox: CalcMatrix2D;
  public dWoa: CalcMatrix2D;
  public dbo: CalcMatrix2D;
  public dWya: CalcMatrix2D;
  public dby: CalcMatrix2D;

  constructor() {
    super();
    const fresh = () => new CalcMatrix2D();

    this.Wfx = fresh();
    this.Wfa = fresh();
    this.bf = fresh();
    this.Wix = fresh();
    this.Wia = fresh();
    this.bi = fresh();
    this.Wcx = fresh();
    this.Wca = fresh();
    this.bc = fresh();
    this.Wox = fresh();
    this.Woa = fresh();
    this.bo = fresh();
    this.Wya = fresh();
    this.by = fresh();

    this.dWfx = fresh();
    this.dWfa = fresh();
    this.dbf = fresh();
    this.dWix = fresh();
    this.dWia = fresh();
    this.dbi = fresh();
    this.dWcx = fresh();
    this.dWca = fresh();
    this.dbc = fresh();
    this.dWox = fresh();
    this.dWoa = fresh();
    this.dbo = fresh();
    this.dWya = fresh();
    this.dby = fresh();
  }

  configure(): void {
    const hidden = this.getHeight();
    const input = this.getWidth();
    const resize = (parameter: CalcMatrix2D, gradient: CalcMatrix2D, rows: number, cols: number) => {
      parameter.resize(rows, cols);
      gradient.resize(rows, cols);
    };

    resize(this.Wfx, this.dWfx, hidden, input);
    resize(this.Wfa, this.dWfa, hidden, hidden);
    resize(this.bf, this.dbf, hidden, 1);
    resize(this.Wix, this.dWix, hidden, input);
    resize(this.Wia, this.dWia, hidden, hidden);
    resize(this.bi, this.dbi, hidden, 1);
    resize(this.Wcx, this.dWcx, hidden, input);
    resize(this.Wca, this.dWca, hidden, hidden);
    resize(this.bc, this.dbc, hidden, 1);
    resize(this.Wox, this.dWox, hidden, input);
    resize(this.Woa, this.dWoa, hidden, hidden);
    resize(this.bo, this.dbo, hidden, 1);
    resize(this.Wya, this.dWya, input, hidden);
    resize(this.by, this.dby, input, 1);

    const scale = Math.sqrt(2 / hidden);
    Calc.instance(({ setZeros, setRandom }) => {
      const initWeight = (parameter: CalcMatrix2D, gradient: CalcMatrix2D) => {
        setZeros(gradient);
        setRandom(parameter, scale);
      };
      const initBias = (parameter: CalcMatrix2D, gradient: CalcMatrix2D) => {
        setZeros(parameter);
        setZeros(gradient);
      };

      initWeight(this.Wfx, this.dWfx);
      initWeight(this.Wfa, this.dWfa);
      initBias(this.bf, this.dbf);
      initWeight(this.Wix, this.dWix);
      initWeight(this.Wia, this.dWia);
      initBias(this.bi, this.dbi);
      initWeight(this.Wcx, this.dWcx);
      initWeight(this.Wca, this.dWca);
      initBias(this.bc, this.dbc);
      initWeight(this.Wox, this.dWox);
      initWeight(this.Woa, this.dWoa);
      initBias(this.bo, this.dbo);
      initWeight(this.Wya, this.dWya);
      initBias(this.by, this.dby);
    });

    // An open forget gate at the start lets the cell carry state before the weights have learned to.
    this.bf.set(new Array(hidden).fill(1));
  }

  is1D(): boolean {
    return false;
  }

  is2D(): boolean {
    return false;
  }

  is3D(): boolean {
    return false;
  }

  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.releaseCaches();
    this.xCache = input;

    Calc.instance((ops) => {
      this.aCache[0] = new CalcMatrix2D(this.getHeight(), 1).allocate();
      this.cCache[0] = new CalcMatrix2D(this.getHeight(), 1).allocate();
      ops.setZeros(this.aCache[0]);
      ops.setZeros(this.cCache[0]);

      for (let t = 0; t < input.length; t++) {
        const step = this.computeStep(ops, input[t], this.aCache[t], this.cCache[t]);
        this.fCache[t] = step.f;
        this.iCache[t] = step.i;
        this.gCache[t] = step.g;
        this.oCache[t] = step.o;
        this.tanhCCache[t] = step.tanhC;
        this.cCache[t + 1] = step.c;
        this.aCache[t + 1] = step.a;
        if (!this.returnHidden && step.y) {
          this.yCache[t] = step.y;
        } else if (step.y) {
          step.y.destroy();
        }
      }
    });

    this.outputSequence = this.returnHidden ? this.aCache.slice(1) : this.yCache;
    return this.outputSequence;
  }

  // Single step used by sampling. The caller owns x, aPrev and cPrev.
  predict(
    x: CalcMatrix2D,
    aPrev: CalcMatrix2D,
    cPrev: CalcMatrix2D,
  ): { probabilities: Array<number>; a: CalcMatrix2D; c: CalcMatrix2D } {
    return Calc.instance((ops) => {
      const step = this.computeStep(ops, x, aPrev, cPrev);
      const probabilities = step.y ? Array.from(step.y.get()) : [];
      if (step.y) {
        step.y.destroy();
      }
      step.f.destroy();
      step.i.destroy();
      step.g.destroy();
      step.o.destroy();
      step.tanhC.destroy();
      return { probabilities, a: step.a, c: step.c };
    });
  }

  activation(m: CalcMatrix2D): CalcMatrix2D {
    return Calc.instance(({ tanh }) => tanh(m));
  }

  getType(): LayerType {
    return LayerType.lstm;
  }

  derivative(sigma: CalcMatrix2D): CalcMatrix2D {
    return Calc.instance(({ tanhDerivative }) => tanhDerivative(sigma));
  }

  setSize(value: number): AbstractLayer {
    this.setHeight(value as number);

    return this;
  }

  setReturnHidden(value: boolean): LSTMLayer {
    this.returnHidden = value;
    return this;
  }

  returnsHiddenState(): boolean {
    return this.returnHidden;
  }

  transition(previousLayer: Layers): LSTMLayer {
    super.transition(previousLayer);
    this.setWidth(previousLayer.getOutputFeatureCount());
    return this;
  }

  getOutputFeatureCount(): number {
    return this.returnHidden ? this.getHeight() : this.getWidth();
  }

  getOutputWidth(): number {
    throw new Error("Method not implemented.");
  }

  getOutputHeight(): number {
    throw new Error("Method not implemented.");
  }

  getOutputDepth(): number {
    throw new Error("Method not implemented.");
  }

  getSize(): Dimension | number {
    return this.getHeight();
  }

  penalty(): CalcScalar {
    return new CalcScalar().allocate().set([0.0]);
  }

  applyGradients(learningRate: number): void {
    Calc.instance(({ multiply, subtract }) => {
      const descend = (parameter: CalcMatrix2D, gradient: CalcMatrix2D) => {
        const scaled = multiply(gradient, learningRate);
        const updated = subtract(parameter, scaled);
        scaled.destroy();
        parameter.replace(updated);
      };

      descend(this.Wfx, this.dWfx);
      descend(this.Wfa, this.dWfa);
      descend(this.bf, this.dbf);
      descend(this.Wix, this.dWix);
      descend(this.Wia, this.dWia);
      descend(this.bi, this.dbi);
      descend(this.Wcx, this.dWcx);
      descend(this.Wca, this.dWca);
      descend(this.bc, this.dbc);
      descend(this.Wox, this.dWox);
      descend(this.Woa, this.dWoa);
      descend(this.bo, this.dbo);
      if (!this.returnHidden) {
        descend(this.Wya, this.dWya);
        descend(this.by, this.dby);
      }
    });
  }

  private computeStep(ops, x: CalcMatrix2D, aPrev: CalcMatrix2D, cPrev: CalcMatrix2D): LstmStep {
    const { dot, add, tanh, logistic, multiply, softmax } = ops;
    const activateGate = (weightX: CalcMatrix2D, weightA: CalcMatrix2D, bias: CalcMatrix2D, activate) => {
      const fromX = dot(weightX, x);
      const fromA = dot(weightA, aPrev);
      const summed = add(fromX, fromA);
      fromX.destroy();
      fromA.destroy();
      const pre = add(summed, bias);
      summed.destroy();
      const activated = activate(pre);
      pre.destroy();
      return activated;
    };

    const f = activateGate(this.Wfx, this.Wfa, this.bf, logistic);
    const i = activateGate(this.Wix, this.Wia, this.bi, logistic);
    const g = activateGate(this.Wcx, this.Wca, this.bc, tanh);
    const o = activateGate(this.Wox, this.Woa, this.bo, logistic);

    const forgetCell = multiply(f, cPrev);
    const writeCell = multiply(i, g);
    const c = add(forgetCell, writeCell);
    forgetCell.destroy();
    writeCell.destroy();

    const tanhC = tanh(c);
    const a = multiply(o, tanhC);

    let y: CalcMatrix2D | null = null;
    if (!this.returnHidden) {
      const projected = dot(this.Wya, a);
      const logits = add(projected, this.by);
      projected.destroy();
      y = softmax(logits);
    }

    return { a, c, y, f, i, g, o, tanhC };
  }

  // Drops the sequence kept for backward. xCache is only a reference to the caller input.
  releaseCaches(): void {
    this.aCache = this.release(this.aCache);
    this.cCache = this.release(this.cCache);
    this.fCache = this.release(this.fCache);
    this.iCache = this.release(this.iCache);
    this.gCache = this.release(this.gCache);
    this.oCache = this.release(this.oCache);
    this.tanhCCache = this.release(this.tanhCCache);
    this.yCache = this.release(this.yCache);
    this.outputSequence = [];
    this.xCache = [];
  }

  private release(cache: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    cache.forEach((matrix) => matrix.destroy());
    return [];
  }

  sample(inputDataset: DatasetVocabulary, maxSize = 50) {
    const chars = inputDataset.getChars();
    const vocabSize = inputDataset.getCharsLength();
    const newlineIndex = chars.indexOf("\n");
    const hidden = this.getHeight();

    const x = new CalcMatrix2D(vocabSize, 1).allocate();
    const start = new Array(vocabSize).fill(0);
    if (newlineIndex >= 0) {
      start[newlineIndex] = 1;
    }
    x.set(start);

    let a = new CalcMatrix2D(hidden, 1).allocate();
    let c = new CalcMatrix2D(hidden, 1).allocate();
    Calc.instance(({ setZeros }) => {
      setZeros(a);
      setZeros(c);
    });

    let generated = "";

    try {
      for (let count = 0; count < maxSize; count++) {
        const step = this.predict(x, a, c);
        if (a !== step.a) {
          a.destroy();
        }
        if (c !== step.c) {
          c.destroy();
        }
        a = step.a;
        c = step.c;

        const index = this.chooseIndex(step.probabilities);
        const char = chars[index];
        if (char === "\n") {
          break;
        }
        generated += char;

        const next = new Array(vocabSize).fill(0);
        next[index] = 1;
        x.set(next);
      }
    } finally {
      x.destroy();
      a.destroy();
      c.destroy();
    }

    return generated;
  }

  private chooseIndex(probabilities: ArrayLike<number>): number {
    let total = 0;
    for (let i = 0; i < probabilities.length; i++) {
      if (probabilities[i] > 0) {
        total += probabilities[i];
      }
    }
    if (total <= 0) {
      return 0;
    }

    let remaining = Math.random() * total;
    for (let i = 0; i < probabilities.length; i++) {
      if (probabilities[i] > 0) {
        remaining -= probabilities[i];
        if (remaining <= 0) {
          return i;
        }
      }
    }
    return probabilities.length - 1;
  }

  public build(weights: any): void {
    if (!weights) {
      return;
    }
    const assign = (key: string) => {
      const spec = weights[key];
      if (!spec) {
        return;
      }
      if (this[key]) {
        this[key].destroy();
      }
      this[key] = new CalcMatrix2D(spec.rows, spec.cols).allocate().set(spec.data);
    };

    [
      "Wfx",
      "Wfa",
      "bf",
      "Wix",
      "Wia",
      "bi",
      "Wcx",
      "Wca",
      "bc",
      "Wox",
      "Woa",
      "bo",
      "Wya",
      "by",
    ].forEach(assign);
  }
}

export { LSTMLayer };
