import { Dimension, Layers } from "../../types";
import { Calc } from "../../Math/Calc";
import { Network, Networks } from "../index";
import { BackpropagationFactory } from "../Layer/Backpropagation/BackpropagationFactory";

abstract class AbstractNetworkBuilder {
  protected dimensions: Dimension | null = null;
  protected lastLayer: Layers | null = null;
  protected network: Networks | null = null;

  constructor(dimension: Dimension) {
    this.configure(dimension);
  }

  abstract configure(dimension: Dimension): void;

  createLayer(layerClass: Layers, callback: (layer: Layers) => void | null = null): AbstractNetworkBuilder {
    const layer: Layers = new layerClass();

    if (typeof callback === "function") {
      callback(layer);
    }

    if (this.lastLayer === null) {
      this.firstLayerTransition(layer);
    } else {
      layer.transition(this.lastLayer);
    }

    layer.configure();
    layer.setBackPropagation(BackpropagationFactory.create(this.lastLayer, layer));
    Calc.reside(layer);

    this.network.addLayer(layer);
    this.lastLayer = layer;

    return this;
  }

  getNetwork(): Networks | null {
    return this.network;
  }

  abstract firstLayerTransition(layer: Layers): void;
}

export { AbstractNetworkBuilder };
