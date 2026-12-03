import { AbstractNetworkBuilder } from "./AbstractNetworkBuilder";
import { Dimension, Layers } from "../../types";
import { Network } from "../index";
import * as fs from "fs";
import { LogisticLayer, LSTMLayer, ReluLayer, RNNLayer, SoftmaxLayer, TanhLayer } from "../Layer";
import { CalcMatrix2D } from "../../Math";
import { JSONLayerData } from "./types";

class NetworkBuilder1D extends AbstractNetworkBuilder {
  configure(dimension: Dimension): void {
    this.dimensions = dimension;
    this.network = new Network(this.dimensions);
  }

  firstLayerTransition(layer: Layers): void {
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

        const builder = new NetworkBuilder1D(json["dimensions"]);

        json["layers"].forEach((layerData: JSONLayerData) => {
          let layerClass = null;

          if (layerData["type"] === "logistic") {
            layerClass = LogisticLayer;
          } else if (layerData["type"] === "softmax") {
            layerClass = SoftmaxLayer;
          } else if (layerData["type"] === "relu") {
            layerClass = ReluLayer;
          } else if (layerData["type"] === "tanh") {
            layerClass = TanhLayer;
          } else if (layerData["type"] === "lstm") {
            layerClass = LSTMLayer;
          } else if (layerData["type"] === "rnn") {
            layerClass = RNNLayer;
          }

          builder.createLayer(layerClass, (layer) => {
            // @ts-ignore
            layer.setSize(layerData["size"] as number);
          });
        });

        const network = builder.getNetwork();

        network.getLayers().forEach((layer, i) => {
          layer.build(json["layers"][i]["weights"])
        });

        resolve(network);
      });
    });
  }
}

export { NetworkBuilder1D };
