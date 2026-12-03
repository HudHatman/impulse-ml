import { CalcMatrix2D } from "../Math";

export class DatasetVocabulary {
  public vocabularySize = 0;
  public dataSize = 0;
  public data: string = "";
  public chars: string[];
  protected _examples: Array<Array<CalcMatrix2D>> = [];

  constructor(str: string) {
    this.data = str.toLowerCase();
    const chars = [...new Set(this.data.split("").sort())];

    this.chars = chars;
    this.dataSize = this.data.length;
    this.vocabularySize = chars.length;
  }

  getVocabularySize(): number {
    return this.vocabularySize;
  }

  getCharsLength(): number {
    return this.chars.length;
  }

  getCharIndices(): Object {
    const result = {};
    this.chars.forEach((char, i) => {
      result[char] = i;
    });
    return result;
  }

  buildData(tx: number = 40, stride: number = 3) {
    const X: Array<Array<CalcMatrix2D>> = [];

    this.loop(
      (example) => {
        X.push(example);
      },
      tx,
      stride,
    );

    return X;
  }

  // Same windows as buildData. The callback owns each example and destroys it after the step.
  loop(step: (example: Array<CalcMatrix2D>) => void, tx: number = 40, stride: number = 3): void {
    const starts: number[] = [];

    for (let i = 0; i < this.data.length - tx; i += stride) {
      starts.push(i);
    }

    starts.forEach((start) => {
      step(this._createExampleMatrix(this.data.substr(start, tx)));
    });
  }

  vectorization(X: string[], Y: string[], nx: number = 40): [CalcMatrix2D[], CalcMatrix2D] {
    const m = X.length;
    const x = new Array(m);
    const chars = this.getCharIndices();
    const y = new CalcMatrix2D(m, this.chars.length).setZeros();
    let xIndex = 0;
    let rowIndex = 0;

    X.forEach((sentence: string, _m) => {
      x[_m] = new CalcMatrix2D(sentence.length, this.chars.length).setZeros();
      sentence.split("").forEach((char, t) => {
        x[_m].data[t][chars[char]] = 1;
        rowIndex++;
      });
      xIndex++;
      rowIndex = 0;

      y.data[_m][chars[Y[_m]]] = 1;
    });

    return [x, y];
  }

  getChars(): string[] {
    return this.chars;
  }

  protected _createExampleMatrix(example: string): Array<CalcMatrix2D> {
    const data: Array<CalcMatrix2D> = [];
    const charIndices = this.getCharIndices() as { [char: string]: number };
    const width = this.chars.length;

    example.split("").forEach((ch, row) => {
      const newArr: Array<number> = new Array(width).fill(0);
      newArr[charIndices[ch]] = 1;
      // Create column vector (vocabSize, 1) instead of row vector (1, vocabSize)
      data[row] = new CalcMatrix2D(width, 1).allocate().set(newArr);
    });
    return data;
  }

  getExamples(): Array<CalcMatrix2D> {
    if (this._examples.length > 0) {
      return this._examples;
    }

    const examples = this.data
      .replace(/\n+/, "\n")
      .split("\n")
      .map((example: string) => {
        return example + "\n";
      });
    const result: Array<Array<CalcMatrix2D>> = [];

    examples.forEach((example, index) => {
      result[index] = this._createExampleMatrix(example);
    });

    return (this._examples = result);
  }
}
