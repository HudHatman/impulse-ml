import { AbstractBackPropagation } from "./AbstractBackpropagation";
import { CalcMatrix2D } from "../../../Math";
import { ConvolutionLayer } from "../Convolution";

export class BackpropagationConvolution extends AbstractBackPropagation {
  propagate(
    input: CalcMatrix2D | Array<CalcMatrix2D>,
    numberOfExamples: number,
    layer: ConvolutionLayer,
    sigma: CalcMatrix2D | Array<CalcMatrix2D>,
    isLastLayer: boolean,
  ): CalcMatrix2D {
    if (Array.isArray(input) || Array.isArray(sigma)) {
      throw new Error("ConvolutionLayer expects a batch matrix.");
    }
    const source = this.previousLayer !== null ? this.previousLayer.A : input;
    return layer.backwardPass(source, sigma, numberOfExamples, isLastLayer);
  }
}
