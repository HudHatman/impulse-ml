import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";
import { DatasetVocabulary } from "../../Dataset/DatasetVocabulary";

class RNNLayer extends AbstractLayer {
  public Wax: CalcMatrix2D;
  public Waa: CalcMatrix2D;
  public Wya: CalcMatrix2D;
  public ba: CalcMatrix2D;
  public by: CalcMatrix2D;
  public aCache: Array<CalcMatrix2D> = [];
  public yCache: Array<CalcMatrix2D> = [];
  public dWax: CalcMatrix2D;
  public dWaa: CalcMatrix2D;
  public dWya: CalcMatrix2D;
  public dba: CalcMatrix2D;
  public dby: CalcMatrix2D;
  public xCache: Array<CalcMatrix2D> = [];

  constructor() {
    super();
    this.Wax = new CalcMatrix2D();
    this.Waa = new CalcMatrix2D();
    this.Wya = new CalcMatrix2D();

    this.ba = new CalcMatrix2D();
    this.by = new CalcMatrix2D();

    this.dWax = new CalcMatrix2D();
    this.dWaa = new CalcMatrix2D();
    this.dWya = new CalcMatrix2D();
    this.dba = new CalcMatrix2D();
    this.dby = new CalcMatrix2D();
  }

  configure(): void {
    this.Wax.resize(this.getHeight(), this.getWidth());
    this.dWax.resize(this.getHeight(), this.getWidth());

    this.Waa.resize(this.getHeight(), this.getHeight());
    this.dWaa.resize(this.getHeight(), this.getHeight());

    this.Wya.resize(this.getWidth(), this.getHeight());
    this.dWya.resize(this.getWidth(), this.getHeight());

    this.ba.resize(this.getHeight(), 1);
    this.dba.resize(this.getHeight(), 1);

    this.by.resize(this.getWidth(), 1);
    this.dby.resize(this.getWidth(), 1);

    Calc.instance(({ setZeros, setRandom }) => {
      setZeros(this.dWax);
      setRandom(this.Wax, Math.sqrt(2 / this.getHeight()));
      setRandom(this.Waa, Math.sqrt(2 / this.getHeight()));
      setRandom(this.Wya, Math.sqrt(2 / this.getHeight()));

      setZeros(this.ba);
      setZeros(this.by);
      setZeros(this.dba);
      setZeros(this.dby);
    });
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

  transition(previousLayer: Layers): RNNLayer {
    super.transition(previousLayer);
    this.setWidth(previousLayer.getOutputFeatureCount());
    return this;
  }

  // The published sequence is the softmax over the input width, not the hidden state.
  getOutputFeatureCount(): number {
    return this.getWidth();
  }

  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.releaseCaches();
    this.xCache = input;

    Calc.instance(({ setZeros, dot, add, tanh, softmax }) => {
      this.aCache[0] = new CalcMatrix2D(this.getHeight(), 1).allocate();

      setZeros(this.aCache[0]);

      for (let row = 0, aCacheIndex = 1; row < input.length; row++, aCacheIndex++) {
        const recurrent = dot(this.Waa, this.aCache[aCacheIndex - 1]);
        const current = dot(this.Wax, input[row]);
        const biased = add(current, this.ba);
        const z = add(recurrent, biased);

        this.aCache[aCacheIndex] = tanh(z);

        const projected = dot(this.Wya, this.aCache[aCacheIndex]);
        const logits = add(projected, this.by);
        this.yCache[row] = softmax(logits);

        recurrent.destroy();
        current.destroy();
        biased.destroy();
        z.destroy();
        projected.destroy();
      }
    });

    this.outputSequence = this.yCache;
    return this.yCache;
  }

  releaseCaches(): void {
    this.aCache.forEach((matrix) => matrix.destroy());
    this.aCache = [];
    this.yCache.forEach((matrix) => matrix.destroy());
    this.yCache = [];
    this.outputSequence = [];
    this.xCache = [];
  }

  activation(m: CalcMatrix2D): CalcMatrix2D {
    return Calc.instance(({ tanh }) => tanh(m));
  }

  getType(): LayerType {
    return LayerType.rnn;
  }

  derivative(sigma: CalcMatrix2D): CalcMatrix2D {
    return sigma.tanhDerivative();
  }

  setSize(value: number): AbstractLayer {
    this.setHeight(value as number);

    return this;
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

      descend(this.Wax, this.dWax);
      descend(this.Waa, this.dWaa);
      descend(this.Wya, this.dWya);
      descend(this.ba, this.dba);
      descend(this.by, this.dby);
    });
  }

  sample(inputDataset: DatasetVocabulary, maxSize = 50) {
    const chars = inputDataset.getChars();
    const vocabSize = inputDataset.getCharsLength();
    const newlineIndex = chars.indexOf("\n");

    let x = new CalcMatrix2D(vocabSize, 1).allocate();
    const start = new Array(vocabSize).fill(0);
    if (newlineIndex >= 0) {
      start[newlineIndex] = 1;
    }
    x.set(start);

    let a = new CalcMatrix2D(this.Waa.rows(), 1).allocate();
    a = Calc.instance((calc) => calc.setZeros(a));

    let generated = "";

    try {
      for (let count = 0; count < maxSize; count++) {
        const probabilities = Calc.instance(({ dot, add, tanh, softmax }) => {
          const recurrent = dot(this.Waa, a);
          const current = dot(this.Wax, x);
          const summed = add(recurrent, current);
          recurrent.destroy();
          current.destroy();
          const z = add(summed, this.ba);
          summed.destroy();
          const nextA = tanh(z);
          z.destroy();

          const projected = dot(this.Wya, nextA);
          const logits = add(projected, this.by);
          projected.destroy();
          const distribution = softmax(logits);
          const values = Array.from(distribution.get());
          distribution.destroy();

          a.destroy();
          a = nextA;

          return values;
        });

        const index = this.chooseIndex(probabilities);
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

  public build(weights: any) {
    this.Wax.destroy();
    this.Waa.destroy();
    this.Wya.destroy();
    this.ba.destroy();
    this.by.destroy();
    this.Wax = new CalcMatrix2D(
      weights["Wax"].rows,
      weights["Wax"].cols,
    )
      .allocate()
      .set(weights["Wax"].data);
    this.Waa = new CalcMatrix2D(
      weights["Waa"].rows,
      weights["Waa"].cols,
    )
      .allocate()
      .set(weights["Waa"].data);
    this.Wya = new CalcMatrix2D(
      weights["Wya"].rows,
      weights["Wya"].cols,
    )
      .allocate()
      .set(weights["Wya"].data);
    this.ba = new CalcMatrix2D(weights["ba"].rows, weights["ba"].cols)
      .allocate()
      .set(weights["ba"].data);
    this.by = new CalcMatrix2D(weights["by"].rows, weights["by"].cols)
      .allocate()
      .set(weights["by"].data);
  }
}

export { RNNLayer };
