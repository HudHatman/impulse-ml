import { load } from "../../main";

type Device = any;
export type Processor = "cpu" | "gpu";

let currentDevice: Device = null;
let processor: Processor = "cpu";

export const setDevice = (device: Device): void => {
  currentDevice = device;
};

export const getProcessor = (): Processor => processor;

export const setProcessor = (value: Processor): void => {
  processor = value;
};

export const getDevice = (): Device => {
  if (!currentDevice) {
    const native = load();
    currentDevice = new native.Device.CPU();
  }
  return currentDevice;
};
