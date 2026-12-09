import { AbstractModifier } from "./AbstractModifier";
import { Dataset } from "../Dataset";
import { Calc } from "../../Math";

export class MinMaxScalingDatasetModifier extends AbstractModifier {
  apply(dataset: Dataset): Dataset {
    Calc.instance(({minMax}) => {
      dataset.data.replace(minMax(dataset.data));
    })
    return dataset;
  }
}
