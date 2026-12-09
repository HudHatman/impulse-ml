import { Layers, LayerType } from "../../../types";
import { BackpropagationRNN } from "./BackpropagationRNN";
import { BackpropagationLSTM } from "./BackpropagationLSTM";
import { Backpropagation1Dto1D } from "./Backpropagation1Dto1D";
import { BackpropagationEmbedding } from "./BackpropagationEmbedding";
import { BackpropagationConcatenate } from "./BackpropagationConcatenate";
import { BackpropagationAttention } from "./BackpropagationAttention";
import { BackpropagationLayerNorm } from "./BackpropagationLayerNorm";
import { BackpropagationMultiHead } from "./BackpropagationMultiHead";
import { BackpropagationGELU } from "./BackpropagationGELU";
import { BackpropagationTokenLinear } from "./BackpropagationTokenLinear";
import { BackpropagationResidual } from "./BackpropagationResidual";
import { BackpropagationLastToken } from "./BackpropagationLastToken";
import { BackpropagationConvolution } from "./BackpropagationConvolution";
import { AbstractBackPropagation } from "./AbstractBackpropagation";

export class BackpropagationFactory {
  static create(previousLayer: Layers, layer: Layers): AbstractBackPropagation | null {
    if (layer.getType() === LayerType.rnn) {
      return new BackpropagationRNN(layer, previousLayer);
    } else if (layer.getType() === LayerType.lstm) {
      return new BackpropagationLSTM(layer, previousLayer);
    } else if (layer.getType() === LayerType.embedding) {
      return new BackpropagationEmbedding(layer, previousLayer);
    } else if (layer.getType() === LayerType.concatenate) {
      return new BackpropagationConcatenate(layer, previousLayer);
    } else if (layer.getType() === LayerType.attention) {
      return new BackpropagationAttention(layer, previousLayer);
    } else if (layer.getType() === LayerType.layernorm) {
      return new BackpropagationLayerNorm(layer, previousLayer);
    } else if (layer.getType() === LayerType.multihead) {
      return new BackpropagationMultiHead(layer, previousLayer);
    } else if (layer.getType() === LayerType.gelu) {
      return new BackpropagationGELU(layer, previousLayer);
    } else if (layer.getType() === LayerType.linear) {
      return new BackpropagationTokenLinear(layer, previousLayer);
    } else if (layer.getType() === LayerType.residual) {
      return new BackpropagationResidual(layer, previousLayer);
    } else if (layer.getType() === LayerType.last) {
      return new BackpropagationLastToken(layer, previousLayer);
    } else if (layer.getType() === LayerType.convolution) {
      return new BackpropagationConvolution(layer, previousLayer);
    } else {
      return new Backpropagation1Dto1D(layer, previousLayer);
    }
  }
}
