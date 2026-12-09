import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Dimension, Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class MultiHeadAttentionLayer extends AbstractLayer {
  private heads = 0;
  public Wq: CalcMatrix2D = new CalcMatrix2D();
  public bq: CalcMatrix2D = new CalcMatrix2D();
  public Wk: CalcMatrix2D = new CalcMatrix2D();
  public bk: CalcMatrix2D = new CalcMatrix2D();
  public Wv: CalcMatrix2D = new CalcMatrix2D();
  public bv: CalcMatrix2D = new CalcMatrix2D();
  public Wo: CalcMatrix2D = new CalcMatrix2D();
  public bo: CalcMatrix2D = new CalcMatrix2D();
  public dWq: CalcMatrix2D = new CalcMatrix2D();
  public dbq: CalcMatrix2D = new CalcMatrix2D();
  public dWk: CalcMatrix2D = new CalcMatrix2D();
  public dbk: CalcMatrix2D = new CalcMatrix2D();
  public dWv: CalcMatrix2D = new CalcMatrix2D();
  public dbv: CalcMatrix2D = new CalcMatrix2D();
  public dWo: CalcMatrix2D = new CalcMatrix2D();
  public dbo: CalcMatrix2D = new CalcMatrix2D();
  public xCache: Array<CalcMatrix2D> = [];

  setHeads(value: number): MultiHeadAttentionLayer {
    this.heads = value;
    return this;
  }

  getHeads(): number {
    return this.heads;
  }

  transition(previousLayer: Layers): MultiHeadAttentionLayer {
    super.transition(previousLayer);
    const features = previousLayer.getOutputFeatureCount();
    this.setWidth(features);
    this.setHeight(features);
    return this;
  }

  configure(): void {
    const features = this.getHeight();
    if (features <= 0) {
      throw new Error("MultiHeadAttentionLayer requires a sequence with features.");
    }
    if (this.heads <= 0 || features % this.heads !== 0) {
      throw new Error("MultiHeadAttentionLayer heads must divide the model width.");
    }

    const matrices = [this.Wq, this.Wk, this.Wv, this.Wo, this.dWq, this.dWk, this.dWv, this.dWo];
    matrices.forEach((matrix) => matrix.resize(features, features));
    const vectors = [this.bq, this.bk, this.bv, this.bo, this.dbq, this.dbk, this.dbv, this.dbo];
    vectors.forEach((matrix) => matrix.resize(features, 1));
    Calc.instance(({ setRandom, setZeros }) => {
      setRandom(this.Wq, 0.02);
      setRandom(this.Wk, 0.02);
      setRandom(this.Wv, 0.02);
      setRandom(this.Wo, 0.02);
      vectors.forEach((matrix) => setZeros(matrix));
      setZeros(this.dWq);
      setZeros(this.dWk);
      setZeros(this.dWv);
      setZeros(this.dWo);
    });
  }

  forward(input: Array<CalcMatrix2D>): Array<CalcMatrix2D> {
    this.releaseOutputs();
    this.xCache = input.slice();
    this.outputSequence = input.map(() => new CalcMatrix2D(this.getHeight(), 1).allocate());
    if (input.length === 0) {
      return this.outputSequence;
    }

    Calc.usingNumbers([this.heads, input.length], ([heads, count]) => {
      Calc.run(
        "algebra",
        "algebra_mha_forward",
        [this.Wq, this.bq, this.Wk, this.bk, this.Wv, this.bv, this.Wo, this.bo, heads, count, ...input],
        this.outputSequence,
      );
    });
    return this.outputSequence;
  }

  is1D(): boolean {
    return false;
  }

  is3D(): boolean {
    return false;
  }

  getSize(): Dimension | number {
    return this.getHeight();
  }

  getOutputWidth(): number {
    return 1;
  }

  getOutputHeight(): number {
    return this.getHeight();
  }

  getOutputDepth(): number {
    return 1;
  }

  activation(value: CalcMatrix2D): CalcMatrix2D {
    return value;
  }

  getType(): LayerType {
    return LayerType.multihead;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  penalty(): CalcScalar {
    return new CalcScalar().allocate().set([0]);
  }

  applyGradients(learningRate: number): void {
    Calc.usingNumbers([learningRate, 8], ([rate, count]) => {
      Calc.run("algebra", "algebra_sgd", [
        rate,
        count,
        this.Wq,
        this.dWq,
        this.bq,
        this.dbq,
        this.Wk,
        this.dWk,
        this.bk,
        this.dbk,
        this.Wv,
        this.dWv,
        this.bv,
        this.dbv,
        this.Wo,
        this.dWo,
        this.bo,
        this.dbo,
      ]);
    });
  }

  releaseOutputs(): void {
    this.outputSequence.forEach((matrix) => matrix.destroy());
    this.outputSequence = [];
    this.xCache = [];
  }

  build(weights: any): void {
    if (!weights || !weights.Wq || !weights.Wo) {
      return;
    }
    const load = (name: string): CalcMatrix2D => {
      const encoded = weights[name];
      return new CalcMatrix2D(encoded.rows, encoded.cols).allocate().set(encoded.data);
    };
    this.Wq.destroy();
    this.bq.destroy();
    this.Wk.destroy();
    this.bk.destroy();
    this.Wv.destroy();
    this.bv.destroy();
    this.Wo.destroy();
    this.Wq = load("Wq");
    this.bq = load("bq");
    this.Wk = load("Wk");
    this.bk = load("bk");
    this.Wv = load("Wv");
    this.bv = load("bv");
    this.Wo = load("Wo");
    if (weights.bo) {
      this.bo.destroy();
      this.bo = load("bo");
    }
  }
}

export { MultiHeadAttentionLayer };
