import { CalcMatrix2D } from "../Math";

export type DatasetVocabularyOptions = {
  lowercase?: boolean;
  metaToken?: string;
};

export class DatasetVocabulary {
  public vocabularySize = 0;
  public dataSize = 0;
  public data: string = "";
  public chars: string[];
  public metaToken = "";
  protected _examples: Array<Array<CalcMatrix2D>> = [];

  constructor(str: string, options: DatasetVocabularyOptions = {}) {
    const lowercase = options.lowercase !== false;
    this.data = lowercase ? str.toLowerCase() : str;
    this.metaToken = options.metaToken ?? "";
    // A meta token replaces the line break, the same way textgenrnn does.
    // The raw text still contains newlines so lines can be split later.
    const vocabularySource = this.metaToken ? this.data.replace(/\n/g, "") : this.data;
    const chars = [...new Set(vocabularySource.split("").sort())];
    if (this.metaToken && chars.indexOf(this.metaToken) < 0) {
      chars.push(this.metaToken);
    }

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
  // withNext also yields the one-hot of the character immediately after the window.
  loop(
    step: (example: Array<CalcMatrix2D>, nextChar?: CalcMatrix2D) => void,
    tx: number = 40,
    stride: number = 3,
    withNext = false,
  ): void {
    const starts: number[] = [];

    for (let i = 0; i < this.data.length - tx; i += stride) {
      starts.push(i);
    }

    const charIndices = withNext ? (this.getCharIndices() as { [char: string]: number }) : null;
    starts.forEach((start) => {
      const example = this._createExampleMatrix(this.data.substr(start, tx));
      if (!withNext) {
        step(example);
        return;
      }
      step(example, this._oneHot(this.data[start + tx], charIndices, this.chars.length));
    });
  }

  // Same next-token pairs as textgenrnn.generate_sequences_from_texts.
  // Each line is wrapped as [<s>, ...chars, <s>]. end runs through 0..line.length.
  // The context is the tokens before the target, capped at maxLength. Keras drops
  // the leftmost token when that prefix is longer; there is no padding class here,
  // so a short prefix is a short sequence. The callback owns both matrices.
  loopLines(
    step: (example: Array<CalcMatrix2D>, nextChar: CalcMatrix2D) => void,
    maxLength = 40,
    stride = 1,
  ): void {
    const indices = this.getCharIndices() as { [token: string]: number };
    const width = this.chars.length;
    const contextLength = maxLength > 0 ? maxLength : 1;
    const stepSize = stride > 0 ? stride : 1;
    const lines = this.data.split("\n").map((line) => this.wrapLine(line));
    const jobs: Array<{ line: number; end: number }> = [];

    lines.forEach((tokens, line) => {
      if (this.metaToken && tokens.length <= 2 && tokens.every((token) => token === this.metaToken)) {
        return;
      }
      const lastEnd = this.metaToken ? tokens.length - 2 : Math.max(0, tokens.length - 1);
      for (let end = 0; end <= lastEnd; end += stepSize) {
        const target = tokens[end + 1];
        if (target === undefined || indices[target] === undefined) {
          continue;
        }
        jobs.push({ line, end });
      }
    });

    for (let i = jobs.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const swap = jobs[i];
      jobs[i] = jobs[j];
      jobs[j] = swap;
    }

    jobs.forEach(({ line, end }) => {
      const tokens = lines[line];
      const start = Math.max(0, end - contextLength + 1);
      const context = tokens.slice(start, end + 1);
      step(
        context.map((token) => this._oneHot(token, indices, width)),
        this._oneHot(tokens[end + 1], indices, width),
      );
    });
  }

  protected wrapLine(line: string): string[] {
    const chars = line.split("");
    if (!this.metaToken) {
      return chars;
    }
    return [this.metaToken, ...chars, this.metaToken];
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
    const charIndices = this.getCharIndices() as { [char: string]: number };
    const width = this.chars.length;
    return example.split("").map((ch) => this._oneHot(ch, charIndices, width));
  }

  protected _oneHot(
    char: string,
    charIndices: { [char: string]: number } = this.getCharIndices() as { [char: string]: number },
    width: number = this.chars.length,
  ): CalcMatrix2D {
    const values = new Array(width).fill(0);
    const index = charIndices[char];
    if (index !== undefined) {
      values[index] = 1;
    }
    return new CalcMatrix2D(width, 1).allocate().set(values);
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
