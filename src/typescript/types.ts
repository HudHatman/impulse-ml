import {
  LogisticLayer,
  ReluLayer,
  SoftmaxLayer,
  TanhLayer,
  RNNLayer,
  LSTMLayer,
  EmbeddingLayer,
  ConcatenateLayer,
  AttentionWeightedAverageLayer,
  DenseLayer,
  LayerNormLayer,
  MultiHeadAttentionLayer,
  GELULayer,
  TokenLinearLayer,
  ResidualAddLayer,
  LastTokenLayer,
  ConvolutionLayer,
} from "./Network/Layer";
import { AbstractLayer1D } from "./Network/Layer/AbstractLayer1D";

export type Dimension = [number] | [number, number, number];

export enum LayerType {
  logistic = "logistic",
  softmax = "softmax",
  tanh = "tanh",
  relu = "relu",
  purelin = "purelin",
  rnn = "rnn",
  lstm = "lstm",
  embedding = "embedding",
  concatenate = "concatenate",
  attention = "attention",
  multihead = "multihead",
  layernorm = "layernorm",
  gelu = "gelu",
  linear = "linear",
  residual = "residual",
  last = "last",
  dense = "dense",
  convolution = "convolution",
}

export type Layers =
  | LogisticLayer
  | SoftmaxLayer
  | TanhLayer
  | ReluLayer
  | RNNLayer
  | LSTMLayer
  | EmbeddingLayer
  | ConcatenateLayer
  | AttentionWeightedAverageLayer
  | LayerNormLayer
  | MultiHeadAttentionLayer
  | GELULayer
  | TokenLinearLayer
  | ResidualAddLayer
  | LastTokenLayer
  | DenseLayer
  | ConvolutionLayer
  | AbstractLayer1D;
export type Layers1D = LogisticLayer | SoftmaxLayer | TanhLayer | ReluLayer | RNNLayer | LSTMLayer | DenseLayer | LastTokenLayer;
