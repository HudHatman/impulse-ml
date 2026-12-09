import { Dimension } from "../../types";

export interface JSONLayerData {
  type: string;
  size: Dimension | number;
  returnHidden?: boolean;
  sources?: number[];
  heads?: number;
  kernel?: number;
  stride?: number;
  padding?: number;
}
