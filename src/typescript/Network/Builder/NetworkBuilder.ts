import { AbstractNetworkBuilder } from "./AbstractNetworkBuilder";
import { Dimension, Layers } from "../../types";
import { Calc } from "../../Math/Calc";
import { Network } from "../index";
import * as fs from "fs";
import {
  AttentionWeightedAverageLayer,
  ConcatenateLayer,
  DenseLayer,
  EmbeddingLayer,
  GELULayer,
  LastTokenLayer,
  LayerNormLayer,
  LogisticLayer,
  LSTMLayer,
  MultiHeadAttentionLayer,
  PurelinLayer,
  ReluLayer,
  ResidualAddLayer,
  RNNLayer,
  SoftmaxLayer,
  TanhLayer,
  TokenLinearLayer,
  ConvolutionLayer,
} from "../Layer";
import { JSONLayerData } from "./types";

class NetworkBuilder extends AbstractNetworkBuilder {
  configure(dimension: Dimension): void {
    this.dimensions = dimension;
    this.network = new Network(this.dimensions);
  }

  firstLayerTransition(layer: Layers): void {
    if (this.dimensions.length === 3 && layer.is3D()) {
      layer.setWidth(this.dimensions[0]);
      layer.setHeight(this.dimensions[1]);
      layer.setDepth(this.dimensions[2]);
      return;
    }
    layer.setWidth(this.dimensions[0]);
  }

  static fromJSON(jsonPath: string): Promise<Network> {
    return new Promise((resolve, reject) => {
      fs.readFile(jsonPath, (err, data) => {
        if (err) {
          reject(err);
          return;
        }
        const json = JSON.parse(data.toString());

        const builder = new NetworkBuilder(json["dimensions"]);

        json["layers"].forEach((layerData: JSONLayerData) => {
          let layerClass = null;

          if (layerData["type"] === "logistic") {
            layerClass = LogisticLayer;
          } else if (layerData["type"] === "softmax") {
            layerClass = SoftmaxLayer;
          } else if (layerData["type"] === "relu") {
            layerClass = ReluLayer;
          } else if (layerData["type"] === "purelin") {
            layerClass = PurelinLayer;
          } else if (layerData["type"] === "tanh") {
            layerClass = TanhLayer;
          } else if (layerData["type"] === "lstm") {
            layerClass = LSTMLayer;
          } else if (layerData["type"] === "rnn") {
            layerClass = RNNLayer;
          } else if (layerData["type"] === "embedding") {
            layerClass = EmbeddingLayer;
          } else if (layerData["type"] === "concatenate") {
            layerClass = ConcatenateLayer;
          } else if (layerData["type"] === "attention") {
            layerClass = AttentionWeightedAverageLayer;
          } else if (layerData["type"] === "multihead") {
            layerClass = MultiHeadAttentionLayer;
          } else if (layerData["type"] === "layernorm") {
            layerClass = LayerNormLayer;
          } else if (layerData["type"] === "gelu") {
            layerClass = GELULayer;
          } else if (layerData["type"] === "linear") {
            layerClass = TokenLinearLayer;
          } else if (layerData["type"] === "residual") {
            layerClass = ResidualAddLayer;
          } else if (layerData["type"] === "last") {
            layerClass = LastTokenLayer;
          } else if (layerData["type"] === "dense") {
            layerClass = DenseLayer;
          } else if (layerData["type"] === "convolution") {
            layerClass = ConvolutionLayer;
          }

          builder.createLayer(layerClass, (layer) => {
            const tunable = layer as Layers & {
              setReturnHidden?: (value: boolean) => void;
              setSources?: (sources: Layers[]) => void;
              setSize?: (value: number) => void;
              setHeads?: (value: number) => void;
              setKernelSize?: (value: number) => void;
              setStride?: (value: number) => void;
              setPadding?: (value: number) => void;
            };
            if (layerData.heads && tunable.setHeads) {
              tunable.setHeads(layerData.heads);
            }
            if (typeof layerData.kernel === "number" && tunable.setKernelSize) {
              tunable.setKernelSize(layerData.kernel);
            }
            if (typeof layerData.stride === "number" && tunable.setStride) {
              tunable.setStride(layerData.stride);
            }
            if (typeof layerData.padding === "number" && tunable.setPadding) {
              tunable.setPadding(layerData.padding);
            }
            if (layerData.returnHidden && tunable.setReturnHidden) {
              tunable.setReturnHidden(true);
            }
            if (layerData.sources && tunable.setSources) {
              const created = builder.getNetwork().getLayers();
              tunable.setSources(layerData.sources.map((index) => created[index]));
            }
            if (tunable.setSize) {
              tunable.setSize(layerData.size as number);
            }
          });
        });

        const network = builder.getNetwork();

        network.getLayers().forEach((layer, i) => {
          layer.build(json["layers"][i]["weights"])
          Calc.reside(layer);
        });

        resolve(network);
      });
    });
  }
}

export { NetworkBuilder };
