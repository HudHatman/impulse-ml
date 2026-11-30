import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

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

  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.aCache.forEach((c: CalcMatrix2D) => {
      c.destroy();
    });
    this.aCache = [];

    this.yCache.forEach((c: CalcMatrix2D) => {
      c.destroy();
    });
    this.yCache = [];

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
      }
    });

    return this.yCache;
  }

  activation(m: CalcMatrix2D): CalcMatrix2D {
    Calc.instance(({ tanh }) => {
      m = tanh(m);
    });

    return m;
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
}

export { RNNLayer };
