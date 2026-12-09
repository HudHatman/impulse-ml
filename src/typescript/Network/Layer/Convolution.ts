import { Calc, CalcMatrix2D, CalcScalar } from "../../Math";
import { Layers, LayerType } from "../../types";
import { AbstractLayer } from "./AbstractLayer";

class ConvolutionLayer extends AbstractLayer {
  public W: CalcMatrix2D;
  public b: CalcMatrix2D;
  public A: CalcMatrix2D;
  public Z: CalcMatrix2D;
  public gW: CalcMatrix2D;
  public gb: CalcMatrix2D;
  public vW: CalcMatrix2D;
  public vb: CalcMatrix2D;
  public sW: CalcMatrix2D;
  public sb: CalcMatrix2D;
  public dW: CalcMatrix2D;
  public db: CalcMatrix2D;

  private filters = 8;
  private kernel = 3;
  private stride = 1;
  private padding = 0;
  private inputWidth = 0;
  private inputHeight = 0;
  private inputChannels = 0;
  // The full MNIST matrix does not fit in one im2col buffer.
  private static readonly tile = 128;

  constructor() {
    super();
    const fresh = () => new CalcMatrix2D();
    this.W = fresh();
    this.b = fresh();
    this.A = fresh();
    this.Z = fresh();
    this.gW = fresh();
    this.gb = fresh();
    this.vW = fresh();
    this.vb = fresh();
    this.sW = fresh();
    this.sb = fresh();
    this.dW = fresh();
    this.db = fresh();
  }

  setFilters(value: number): ConvolutionLayer {
    this.filters = value;
    return this;
  }

  setKernelSize(value: number): ConvolutionLayer {
    this.kernel = value;
    return this;
  }

  setStride(value: number): ConvolutionLayer {
    this.stride = value;
    return this;
  }

  setPadding(value: number): ConvolutionLayer {
    this.padding = value;
    return this;
  }

  setSize(value: number): ConvolutionLayer {
    return this.setFilters(value);
  }

  getFilters(): number {
    return this.filters;
  }

  getKernelSize(): number {
    return this.kernel;
  }

  getStride(): number {
    return this.stride;
  }

  getPadding(): number {
    return this.padding;
  }

  is1D(): boolean {
    return false;
  }

  is3D(): boolean {
    return true;
  }

  getType(): LayerType {
    return LayerType.convolution;
  }

  getSize(): number {
    return this.filters;
  }

  getOutputWidth(): number {
    return this.spatial(this.inputWidth);
  }

  getOutputHeight(): number {
    return this.spatial(this.inputHeight);
  }

  getOutputDepth(): number {
    return this.filters;
  }

  getOutputFeatureCount(): number {
    return this.getOutputWidth() * this.getOutputHeight() * this.getOutputDepth();
  }

  transition(previousLayer: Layers): ConvolutionLayer {
    super.transition(previousLayer);
    if (previousLayer.is3D()) {
      this.inputWidth = previousLayer.getOutputWidth();
      this.inputHeight = previousLayer.getOutputHeight();
      this.inputChannels = previousLayer.getOutputDepth();
    } else {
      const features = previousLayer.is1D()
        ? (previousLayer.getSize() as number)
        : previousLayer.getOutputFeatureCount();
      this.readFlat(features);
    }
    return this;
  }

  configure(): void {
    if (this.inputWidth === 0 || this.inputHeight === 0) {
      if (this.getWidth() > 0 && this.getHeight() > 0 && this.getDepth() > 0) {
        this.inputWidth = this.getWidth();
        this.inputHeight = this.getHeight();
        this.inputChannels = this.getDepth();
      } else {
        this.readFlat(this.getWidth());
      }
    }

    if (this.filters < 1 || this.kernel < 1 || this.stride < 1 || this.padding < 0) {
      throw new Error("ConvolutionLayer filters, kernel, and stride must be positive.");
    }
    if (this.getOutputWidth() < 1 || this.getOutputHeight() < 1) {
      throw new Error("ConvolutionLayer kernel does not fit the input. Reduce the kernel or add padding.");
    }

    const fanIn = this.patchSize();
    const fanOut = this.filters;
    this.W.resize(fanOut, fanIn);
    this.b.resize(fanOut, 1);
    this.gW.resize(fanOut, fanIn);
    this.gb.resize(fanOut, 1);
    this.vW.resize(fanOut, fanIn);
    this.vb.resize(fanOut, 1);
    this.sW.resize(fanOut, fanIn);
    this.sb.resize(fanOut, 1);
    this.dW.resize(fanOut, fanIn);
    this.db.resize(fanOut, 1);

    Calc.instance(({ setZeros, setRandom }) => {
      setRandom(this.W, Math.sqrt(6) / fanIn);
      setZeros(this.b);
      setZeros(this.gW);
      setZeros(this.gb);
      setZeros(this.vW);
      setZeros(this.vb);
      setZeros(this.sW);
      setZeros(this.sb);
      setZeros(this.dW);
      setZeros(this.db);
    });
  }

  forward(input: CalcMatrix2D | Array<CalcMatrix2D>): CalcMatrix2D {
    if (Array.isArray(input)) {
      throw new Error("ConvolutionLayer expects a batch matrix.");
    }
    this.assertInput(input);
    this.Z.destroy();
    this.A.destroy();

    const batch = input.cols();
    const packed = new CalcMatrix2D(this.filters * this.outputSpatial(), batch).allocate();
    try {
      for (let offset = 0; offset < batch; offset += ConvolutionLayer.tile) {
        const count = Math.min(ConvolutionLayer.tile, batch - offset);
        const image = this.columns(input, offset, count);
        try {
          const tile = this.forwardTile(image);
          try {
            this.copyColumns(tile, packed, offset);
          } finally {
            tile.destroy();
          }
        } finally {
          image.destroy();
        }
      }
    } catch (error) {
      packed.destroy();
      throw error;
    }

    // The layer is linear, so the activation and the pre-activation are the same matrix.
    this.Z = packed;
    this.A = packed;
    return this.A;
  }

  backwardPass(input: CalcMatrix2D, sigma: CalcMatrix2D, numberOfExamples: number, isLastLayer: boolean): CalcMatrix2D {
    const batch = input.cols();
    const spatial = this.outputSpatial();
    if (sigma.cols() !== batch || sigma.rows() !== this.filters * spatial) {
      throw new Error("ConvolutionLayer gradient does not match the convolution output.");
    }

    let upstream = sigma;
    if (isLastLayer) {
      upstream = Calc.instance(({ subtract }) => subtract(this.A, sigma));
    }

    const dInput = new CalcMatrix2D(input.rows(), batch).allocate();
    let accW = new CalcMatrix2D(this.filters, this.patchSize()).allocate();
    let accB = new CalcMatrix2D(this.filters, 1).allocate();
    Calc.instance(({ setZeros }) => {
      setZeros(dInput);
      setZeros(accW);
      setZeros(accB);
    });

    try {
      for (let offset = 0; offset < batch; offset += ConvolutionLayer.tile) {
        const count = Math.min(ConvolutionLayer.tile, batch - offset);
        const image = this.columns(input, offset, count);
        const gradient = this.columns(upstream, offset, count);
        try {
          const part = this.backwardTile(image, gradient);
          try {
            const nextW = Calc.instance(({ add }) => add(accW, part.gradW));
            accW.destroy();
            accW = nextW;
            const nextB = Calc.instance(({ add }) => add(accB, part.gradB));
            accB.destroy();
            accB = nextB;
            this.copyColumns(part.dImage, dInput, offset);
          } finally {
            part.gradW.destroy();
            part.gradB.destroy();
            part.dImage.destroy();
          }
        } finally {
          image.destroy();
          gradient.destroy();
        }
      }

      this.gW.replace(Calc.instance(({ divide }) => divide(accW, numberOfExamples)));
      this.gb.replace(Calc.instance(({ divide }) => divide(accB, numberOfExamples)));
    } catch (error) {
      accW.destroy();
      accB.destroy();
      dInput.destroy();
      throw error;
    } finally {
      if (upstream !== sigma) {
        upstream.destroy();
      }
    }

    return dInput;
  }

  activation(value: CalcMatrix2D): CalcMatrix2D {
    return value;
  }

  derivative(delta: CalcMatrix2D): CalcMatrix2D {
    return delta;
  }

  penalty(): CalcScalar {
    return Calc.instance(({ pow, sum, clone }) => {
      const powered = pow(clone(this.W), 2);
      const result = sum(powered);
      powered.destroy();
      return result;
    });
  }

  applyGradients(learningRate: number): void {
    Calc.usingNumbers([learningRate, 2], ([rate, count]) => {
      Calc.run("algebra", "algebra_sgd", [rate, count, this.W, this.gW, this.b, this.gb]);
    });
  }

  build(weights: { W?: { rows: number; cols: number; data: number[] }; b?: { rows: number; cols: number; data: number[] } }): void {
    if (!weights || !weights.W || !weights.b) {
      return;
    }
    this.W.destroy();
    this.b.destroy();
    this.W = new CalcMatrix2D(weights.W.rows, weights.W.cols).allocate().set(weights.W.data);
    this.b = new CalcMatrix2D(weights.b.rows, weights.b.cols).allocate().set(weights.b.data);
  }

  private spatial(length: number): number {
    return Math.floor((length + 2 * this.padding - this.kernel) / this.stride) + 1;
  }

  private outputSpatial(): number {
    return this.getOutputHeight() * this.getOutputWidth();
  }

  private patchSize(): number {
    return this.kernel * this.kernel * this.inputChannels;
  }

  private readFlat(features: number): void {
    const side = Math.round(Math.sqrt(features));
    if (side * side !== features || side < 1) {
      throw new Error(
        `ConvolutionLayer cannot infer an image from ${features} features. Use dimensions [width, height, channels].`,
      );
    }
    this.inputWidth = side;
    this.inputHeight = side;
    this.inputChannels = 1;
  }

  private assertInput(input: CalcMatrix2D): void {
    const expected = this.inputChannels * this.inputHeight * this.inputWidth;
    if (input.rows() !== expected) {
      throw new Error(
        `ConvolutionLayer expected ${expected} features (${this.inputWidth}x${this.inputHeight}x${this.inputChannels}) and received ${input.rows()}.`,
      );
    }
  }

  private columns(matrix: CalcMatrix2D, offset: number, count: number): CalcMatrix2D {
    return Calc.instance(({ block }) => block(matrix, 0, offset, matrix.rows(), count));
  }

  private copyColumns(source: CalcMatrix2D, destination: CalcMatrix2D, offset: number): void {
    Calc.usingNumbers([offset], ([column]) => {
      Calc.run("algebra", "algebra_copy_columns", [source, destination, column]);
    });
  }

  private withShape(values: number[], fn: (scalars: CalcScalar[]) => void): void {
    Calc.usingNumbers(values, fn);
  }

  private im2col(image: CalcMatrix2D, columns: CalcMatrix2D): void {
    this.withShape(
      [this.inputHeight, this.inputWidth, this.inputChannels, this.kernel, this.stride, this.padding],
      ([height, width, channels, kernel, stride, padding]) => {
        Calc.run("algebra", "algebra_im2col", [image, height, width, channels, kernel, stride, padding, columns]);
      },
    );
  }

  private col2im(columns: CalcMatrix2D, image: CalcMatrix2D): void {
    this.withShape(
      [this.inputHeight, this.inputWidth, this.inputChannels, this.kernel, this.stride, this.padding],
      ([height, width, channels, kernel, stride, padding]) => {
        Calc.run("algebra", "algebra_col2im", [columns, height, width, channels, kernel, stride, padding, image]);
      },
    );
  }

  private pack(patches: CalcMatrix2D, packed: CalcMatrix2D, spatial: number): void {
    this.withShape([spatial], ([count]) => {
      Calc.run("algebra", "algebra_conv_pack", [patches, count, packed]);
    });
  }

  private unpack(packed: CalcMatrix2D, patches: CalcMatrix2D, spatial: number): void {
    this.withShape([spatial], ([count]) => {
      Calc.run("algebra", "algebra_conv_unpack", [packed, count, patches]);
    });
  }

  private forwardTile(image: CalcMatrix2D): CalcMatrix2D {
    const count = image.cols();
    const spatial = this.outputSpatial();
    const columns = new CalcMatrix2D(this.patchSize(), count * spatial).allocate();
    try {
      this.im2col(image, columns);
      const patches = Calc.instance(({ forwardPropagation }) => forwardPropagation(columns, this.W, this.b));
      try {
        const packed = new CalcMatrix2D(this.filters * spatial, count).allocate();
        this.pack(patches, packed, spatial);
        return packed;
      } finally {
        patches.destroy();
      }
    } finally {
      columns.destroy();
    }
  }

  private backwardTile(
    image: CalcMatrix2D,
    gradient: CalcMatrix2D,
  ): { gradW: CalcMatrix2D; gradB: CalcMatrix2D; dImage: CalcMatrix2D } {
    const count = image.cols();
    const spatial = this.outputSpatial();
    const columns = new CalcMatrix2D(this.patchSize(), count * spatial).allocate();
    const patches = new CalcMatrix2D(this.filters, count * spatial).allocate();
    try {
      this.im2col(image, columns);
      this.unpack(gradient, patches, spatial);
      const gradW = Calc.instance(({ dot, transpose }) => {
        const columnsT = transpose(columns);
        const product = dot(patches, columnsT);
        columnsT.destroy();
        return product;
      });
      const gradB = Calc.instance(({ rowwiseSum }) => rowwiseSum(patches));
      const spread = Calc.instance(({ dot, transpose }) => {
        const weightT = transpose(this.W);
        const product = dot(weightT, patches);
        weightT.destroy();
        return product;
      });
      const dImage = new CalcMatrix2D(image.rows(), count).allocate();
      try {
        this.col2im(spread, dImage);
      } catch (error) {
        dImage.destroy();
        gradW.destroy();
        gradB.destroy();
        throw error;
      } finally {
        spread.destroy();
      }
      return { gradW, gradB, dImage };
    } finally {
      columns.destroy();
      patches.destroy();
    }
  }
}

export { ConvolutionLayer };
