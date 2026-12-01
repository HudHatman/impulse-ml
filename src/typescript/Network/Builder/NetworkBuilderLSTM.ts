import { AbstractNetworkBuilder } from "./AbstractNetworkBuilder";
import { Dimension, Layers } from "../../types";
import * as fs from "fs";
import { LSTMLayer } from "../Layer";
import { CalcMatrix2D } from "../../Math";
import { JSONLayerData } from "./types";
import NetworkLSTM from "../NetworkLSTM";

class NetworkBuilderLSTM extends AbstractNetworkBuilder {
  configure(dimension: Dimension): void {
    this.dimensions = dimension;
    this.network = new NetworkLSTM(this.dimensions);
  }

  firstLayerTransition(layer: Layers): void {
    layer.setWidth(this.dimensions[0]);
  }

  static fromJSON(jsonPath: string): Promise<NetworkLSTM> {
    return new Promise((resolve, reject) => {
      fs.readFile(jsonPath, (err, data) => {
        if (err) {
          reject(err);
          return;
        }
        const json = JSON.parse(data.toString());

        const builder = new NetworkBuilderLSTM(json["dimensions"]);

        json["layers"].forEach((layerData: JSONLayerData) => {
          let layerClass = null;

          if (layerData["type"] === "lstm") {
            layerClass = LSTMLayer;
          }

          builder.createLayer(layerClass, (layer) => {
            // @ts-ignore
            layer.setSize(layerData["size"] as number);
          });
        });

        const network = builder.getNetwork() as NetworkLSTM;

        network.getLayers().forEach((layer, i) => {
          const lstm = layer as LSTMLayer;
          const weights = json["layers"][i]["weights"];
          const loadMatrix = (spec) => new CalcMatrix2D(spec.rows, spec.cols).allocate().set(spec.data);

          lstm.Wfx = loadMatrix(weights.Wfx);
          lstm.Wfa = loadMatrix(weights.Wfa);
          lstm.bf = loadMatrix(weights.bf);
          lstm.Wix = loadMatrix(weights.Wix);
          lstm.Wia = loadMatrix(weights.Wia);
          lstm.bi = loadMatrix(weights.bi);
          lstm.Wcx = loadMatrix(weights.Wcx);
          lstm.Wca = loadMatrix(weights.Wca);
          lstm.bc = loadMatrix(weights.bc);
          lstm.Wox = loadMatrix(weights.Wox);
          lstm.Woa = loadMatrix(weights.Woa);
          lstm.bo = loadMatrix(weights.bo);
          lstm.Wya = loadMatrix(weights.Wya);
          lstm.by = loadMatrix(weights.by);
        });

        resolve(network);
      });
    });
  }
}

export { NetworkBuilderLSTM };
