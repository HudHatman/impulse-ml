import { Layers, LayerType } from "../types";
import { Calc, CalcMatrix2D } from "../Math";
import * as fs from "fs";
import { AbstractNetwork } from "./AbstractNetwork";
import { DatasetVocabulary } from "../Dataset/DatasetVocabulary";

export type GenerateTextOptions = {
  n?: number;
  returnAsList?: boolean;
  prefix?: string | null;
  temperature?: number | number[] | null;
  maxGenLength?: number;
  maxLength?: number;
  metaToken?: string;
  wordLevel?: boolean;
  singleText?: boolean;
  stopTokens?: string[];
  synthesize?: boolean;
};

class Network extends AbstractNetwork {
  forward(input: CalcMatrix2D | Array<CalcMatrix2D>): CalcMatrix2D | Array<CalcMatrix2D> {
    let output: CalcMatrix2D | Array<CalcMatrix2D> = input;

    this.layers.forEach((layer: Layers) => {
      output = layer.forward(output);
    });

    return output;
  }

  backward(X: CalcMatrix2D | Array<CalcMatrix2D>, sigma: CalcMatrix2D | Array<CalcMatrix2D>, _regularization = 0): void {
    if (Array.isArray(X) && !Array.isArray(sigma)) {
      this.backwardGraph(X, sigma);
      return;
    }

    if (Array.isArray(X)) {
      this.backwardSequence(X, sigma as Array<CalcMatrix2D>);
      return;
    }

    const m = X.cols();
    let currentSigma = sigma as CalcMatrix2D;

    for (let i = this.layers.length - 1; i >= 0; i -= 1) {
      const layer = this.layers[i];
      const isLastLayer = i === this.layers.length - 1;
      const next = layer.getBackPropagation().propagate(X, m, layer, currentSigma, isLastLayer) as CalcMatrix2D;
      if (currentSigma !== sigma && currentSigma !== next) {
        currentSigma.destroy();
      }
      currentSigma = next;
    }

    if (currentSigma !== sigma) {
      currentSigma.destroy();
    }
  }

  private backwardSequence(X: Array<CalcMatrix2D>, sigma: Array<CalcMatrix2D>): void {
    const m = 1;
    let currentSigma: Array<CalcMatrix2D> = sigma;

    for (let i = this.layers.length - 1; i >= 0; i -= 1) {
      const layer = this.layers[i];
      const isLastLayer = i === this.layers.length - 1;
      const next = layer.getBackPropagation().propagate(X, m, layer, currentSigma, isLastLayer) as Array<CalcMatrix2D>;
      if (currentSigma !== sigma) {
        currentSigma.forEach((matrix) => matrix.destroy());
      }
      currentSigma = next;
    }

    if (currentSigma !== sigma) {
      currentSigma.forEach((matrix) => matrix.destroy());
    }
  }

  private backwardGraph(X: Array<CalcMatrix2D>, sigma: CalcMatrix2D): void {
    let currentSigma: CalcMatrix2D | Array<CalcMatrix2D> = sigma;
    let owned = false;

    for (let i = this.layers.length - 1; i >= 0; i -= 1) {
      const layer = this.layers[i];
      const prepared = this.mergeExtra(layer, currentSigma, owned);
      currentSigma = prepared.sigma;
      owned = prepared.owned;
      const next = layer.getBackPropagation().propagate(X, 1, layer, currentSigma, i === this.layers.length - 1);
      if (owned) {
        this.destroyOwned(currentSigma);
      }
      currentSigma = next;
      owned = true;
    }

    if (owned) {
      this.destroyOwned(currentSigma);
    }
  }

  private mergeExtra(
    layer: Layers,
    sigma: CalcMatrix2D | Array<CalcMatrix2D>,
    owned: boolean,
  ): { sigma: CalcMatrix2D | Array<CalcMatrix2D>; owned: boolean } {
    const extra = layer.extraSigma;
    if (!extra) {
      return { sigma, owned };
    }
    layer.extraSigma = null;
    if (!Array.isArray(sigma) || extra.length !== sigma.length) {
      extra.forEach((matrix) => matrix.destroy());
      throw new Error(`Skip gradient for ${layer.getType()} does not match the incoming sequence.`);
    }

    const combined = Calc.instance(({ add }) => extra.map((matrix, index) => add(matrix, sigma[index])));
    extra.forEach((matrix) => matrix.destroy());
    if (owned) {
      this.destroyOwned(sigma);
    }
    return { sigma: combined, owned: true };
  }

  private destroyOwned(sigma: CalcMatrix2D | Array<CalcMatrix2D>): void {
    if (Array.isArray(sigma)) {
      sigma.forEach((matrix) => matrix.destroy());
      return;
    }
    sigma.destroy();
  }

  sample(dataset: DatasetVocabulary, maxSize = 50): string {
    const last = this.getLastLayer();
    if (!last || last.getType() !== LayerType.dense) {
      const first = this.layers[0] as { sample?: (data: DatasetVocabulary, limit?: number) => string };
      if (first && typeof first.sample === "function") {
        return first.sample(dataset, maxSize);
      }
      return "";
    }
    return this.sampleNextCharacter(dataset, maxSize);
  }

  private sampleNextCharacter(dataset: DatasetVocabulary, maxSize: number): string {
    const chars = dataset.getChars();
    const vocabularySize = chars.length;
    const newlineIndex = chars.indexOf("\n");
    const context: number[] = [];
    if (newlineIndex >= 0) {
      context.push(newlineIndex);
    } else if (vocabularySize > 0) {
      context.push(0);
    }

    let generated = "";
    const maxLength = 40;

    try {
      for (let count = 0; count < maxSize; count += 1) {
        const window = context.slice(-maxLength);
        const input = window.map((index) => this.oneHot(vocabularySize, index));
        try {
          const output = this.forward(input) as CalcMatrix2D;
          const index = this.chooseIndex(Array.from(output.get()));
          const char = chars[index];
          if (char === "\n") {
            break;
          }
          generated += char;
          context.push(index);
        } finally {
          input.forEach((matrix) => matrix.destroy());
        }
      }
    } finally {
      this.releaseForwardState();
    }

    return generated;
  }

  // Drops activations created by the last forward. Weights stay allocated.
  private releaseForwardState(): void {
    this.layers.forEach((layer) => {
      const transient = layer as Layers & {
        releaseCaches?: () => void;
        releaseOutputs?: () => void;
        releaseActivations?: () => void;
        A?: CalcMatrix2D;
        Z?: CalcMatrix2D;
      };
      if (typeof transient.releaseCaches === "function") {
        transient.releaseCaches();
      }
      if (typeof transient.releaseOutputs === "function") {
        transient.releaseOutputs();
      }
      if (typeof transient.releaseActivations === "function") {
        transient.releaseActivations();
      }
      if (transient.A) {
        transient.A.destroy();
      }
      if (transient.Z) {
        transient.Z.destroy();
      }
    });
  }

  private oneHot(size: number, index: number): CalcMatrix2D {
    const values = new Array(size).fill(0);
    if (index >= 0 && index < size) {
      values[index] = 1;
    }
    return new CalcMatrix2D(size, 1).allocate().set(values);
  }

  // Same generation procedure as textgenrnn.generate / textgenrnn_generate:
  // https://github.com/minimaxir/textgenrnn
  // Temperature may be a list and is cycled as the text grows. The run starts
  // on the boundary token and stops when that token is produced again.
  generateText(dataset: DatasetVocabulary, options: GenerateTextOptions = {}): string | string[] {
    const n = options.n ?? 1;
    const texts: string[] = [];
    for (let i = 0; i < Math.max(0, n); i += 1) {
      texts.push(this.generateOneText(dataset, options));
    }
    if (options.returnAsList || n !== 1) {
      return texts;
    }
    return texts[0] ?? "";
  }

  private generateOneText(dataset: DatasetVocabulary, options: GenerateTextOptions): string {
    const chars = dataset.getChars();
    const indices = dataset.getCharIndices() as { [token: string]: number };
    const vocabularySize = chars.length;
    const wordLevel = options.wordLevel ?? false;
    const singleText = options.singleText ?? false;
    const synthesize = options.synthesize ?? false;
    const maxLength = options.maxLength ?? 40;
    const stopTokens = options.stopTokens ?? [" ", "\n"];
    let maxGenLength = options.maxGenLength ?? 300;
    const temperatures = this.temperatureSchedule(options.temperature);
    const meta = singleText ? null : this.boundaryToken(dataset, options.metaToken ?? "<s>");
    const prefix = this.prefixTokens(options.prefix, wordLevel);

    let tokens: string[];
    if (singleText) {
      tokens = prefix.length > 0 ? prefix.slice() : [""];
      maxGenLength += maxLength;
    } else if (meta) {
      tokens = [meta.token, ...prefix];
    } else {
      tokens = prefix.length > 0 ? prefix.slice() : [chars[0] || ""];
    }

    let end = false;
    try {
      while (!end && tokens.length < maxGenLength) {
        const temperature = temperatures[(tokens.length - 1) % temperatures.length];
        const context = tokens.slice(-maxLength);
        const input = context.map((token) => this.oneHot(vocabularySize, indices[token] ?? 0));
        let nextIndex = 0;
        try {
          if (input.length === 0) {
            break;
          }
          const output = this.forward(input);
          const distribution = Array.isArray(output) ? output[output.length - 1] : output;
          nextIndex = this.samplePrediction(Array.from(distribution.get()), temperature, vocabularySize);
        } finally {
          input.forEach((matrix) => matrix.destroy());
        }

        const nextChar = chars[nextIndex] ?? "";
        tokens.push(nextChar);
        if ((meta !== null && nextChar === meta.token) || tokens.length >= maxGenLength) {
          end = true;
        }
        const reachedStop = stopTokens.indexOf(nextChar) >= 0 || wordLevel || stopTokens.length === 0;
        if (synthesize && reachedStop) {
          break;
        }
      }
    } finally {
      this.releaseForwardState();
    }

    if (singleText) {
      tokens = tokens.slice(maxLength);
    } else if (meta) {
      tokens = tokens.slice(1);
      const boundary = tokens.indexOf(meta.token);
      if (boundary >= 0) {
        tokens.splice(boundary, 1);
      }
    }

    const joined = tokens.join(wordLevel ? " " : "");
    return wordLevel ? this.cleanupWordLevel(joined) : joined;
  }

  private temperatureSchedule(temperature: GenerateTextOptions["temperature"]): Array<number | null> {
    if (temperature === undefined) {
      return [1.0, 0.5, 0.2, 0.2];
    }
    return Array.isArray(temperature) ? temperature : [temperature];
  }

  // textgenrnn inserts "<s>" as one vocabulary token. This model uses that
  // token when it was learned, and otherwise the newline that separates texts.
  private boundaryToken(dataset: DatasetVocabulary, metaToken: string): { token: string; index: number } | null {
    const indices = dataset.getCharIndices() as { [token: string]: number };
    if (indices[metaToken] !== undefined) {
      return { token: metaToken, index: indices[metaToken] };
    }
    if (metaToken !== "\n" && indices["\n"] !== undefined) {
      return { token: "\n", index: indices["\n"] };
    }
    return null;
  }

  private prefixTokens(prefix: string | null | undefined, wordLevel: boolean): string[] {
    if (!prefix) {
      return [];
    }
    if (!wordLevel) {
      return prefix.split("");
    }

    const punct = "!'#$%&()*+,-./:;<=>?@[\\]^_`{|}~";
    const spaced = prefix
      .replace(new RegExp(`([${this.characterClass(punct)}])`, "g"), " $1 ")
      .replace(/ {2,}/g, " ")
      .trim();
    if (spaced === "") {
      return [];
    }
    return spaced.split(" ").map((token) => token.toLowerCase());
  }

  private cleanupWordLevel(text: string): string {
    const leftPunct = "!'%),.:;?@\\]_}";
    const rightPunct = "$([\\{";
    return text
      .replace(new RegExp(` ([${this.characterClass(leftPunct)}])`, "g"), "$1")
      .replace(new RegExp(`([${this.characterClass(rightPunct)}]) `, "g"), "$1")
      .replace(/" (.+?) "/g, '"$1"');
  }

  private characterClass(source: string): string {
    return source.replace(/[\\\]^-]/g, "\\$&");
  }

  // textgenrnn_sample: argmax when temperature is 0, otherwise
  // log(p + eps) / temperature, exp, renormalize, then one multinomial draw.
  // Class 0 is rejected only when it is the extra padding class.
  private samplePrediction(
    probabilities: ArrayLike<number>,
    temperature: number | null,
    characterCount: number,
  ): number {
    if (temperature === null || temperature === 0) {
      return this.argmax(probabilities);
    }

    const epsilon = 1e-7;
    const adjusted = new Array<number>(probabilities.length);
    let total = 0;
    for (let i = 0; i < probabilities.length; i += 1) {
      const value = Math.exp(Math.log(probabilities[i] + epsilon) / temperature);
      adjusted[i] = value;
      total += value;
    }
    if (!(total > 0) || adjusted.length === 0) {
      return 0;
    }

    let cursor = Math.random() * total;
    let index = adjusted.length - 1;
    for (let i = 0; i < adjusted.length; i += 1) {
      cursor -= adjusted[i];
      if (cursor < 0) {
        index = i;
        break;
      }
    }

    if (index === 0 && probabilities.length > characterCount && probabilities.length > 1) {
      return this.secondBest(adjusted);
    }
    return index;
  }

  private argmax(values: ArrayLike<number>): number {
    let best = 0;
    for (let i = 1; i < values.length; i += 1) {
      if (values[i] > values[best]) {
        best = i;
      }
    }
    return best;
  }

  private secondBest(values: ArrayLike<number>): number {
    if (values.length < 2) {
      return 0;
    }
    let best = 0;
    let second = 1;
    if (values[second] > values[best]) {
      best = 1;
      second = 0;
    }
    for (let i = 2; i < values.length; i += 1) {
      if (values[i] > values[best]) {
        second = best;
        best = i;
      } else if (values[i] > values[second]) {
        second = i;
      }
    }
    return second;
  }

  private chooseIndex(probabilities: ArrayLike<number>): number {
    let total = 0;
    for (let i = 0; i < probabilities.length; i += 1) {
      if (probabilities[i] > 0) {
        total += probabilities[i];
      }
    }
    if (total <= 0) {
      return 0;
    }

    let remaining = Math.random() * total;
    for (let i = 0; i < probabilities.length; i += 1) {
      if (probabilities[i] > 0) {
        remaining -= probabilities[i];
        if (remaining <= 0) {
          return i;
        }
      }
    }
    return probabilities.length - 1;
  }

  save(path: string): Promise<string> {
    const resultJSON = {
      dimensions: this.dimensions,
      layers: [],
    };

    this.layers.forEach((layer: Layers) => {
      const matrix = (value: CalcMatrix2D) => {
        if (!value) {
          return null;
        }
        return { data: [...value.get()], rows: value.rows(), cols: value.cols() };
      };

      const described = layer as Layers & {
        returnsHiddenState?: () => boolean;
        getSourceIndices?: (layers: Layers[]) => number[];
        getHeads?: () => number;
        getKernelSize?: () => number;
        getStride?: () => number;
        getPadding?: () => number;
        gamma?: CalcMatrix2D;
        beta?: CalcMatrix2D;
        Wq?: CalcMatrix2D;
        bq?: CalcMatrix2D;
        Wk?: CalcMatrix2D;
        bk?: CalcMatrix2D;
        Wv?: CalcMatrix2D;
        bv?: CalcMatrix2D;
        Wo?: CalcMatrix2D;
        bo?: CalcMatrix2D;
        recency?: CalcMatrix2D;
      };
      const entry: {
        type: string;
        size: ReturnType<Layers["getSize"]>;
        returnHidden?: boolean;
        sources?: number[];
        heads?: number;
        kernel?: number;
        stride?: number;
        padding?: number;
        weights: Record<string, { data: number[]; rows: number; cols: number } | null>;
      } = {
        type: layer.getType(),
        size: layer.getSize(),
        weights: {
          W: matrix(layer.W),
          b: matrix(layer.b),
          Wfx: matrix(layer.Wfx),
          Wfa: matrix(layer.Wfa),
          bf: matrix(layer.bf),
          Wix: matrix(layer.Wix),
          Wia: matrix(layer.Wia),
          bi: matrix(layer.bi),
          Wcx: matrix(layer.Wcx),
          Wca: matrix(layer.Wca),
          bc: matrix(layer.bc),
          Wox: matrix(layer.Wox),
          Woa: matrix(layer.Woa),
          bo: matrix(layer.bo),
          Wya: matrix(layer.Wya),
          by: matrix(layer.by),
          Wax: matrix(layer.Wax),
          Waa: matrix(layer.Waa),
          ba: matrix(layer.ba),
          gamma: matrix(described.gamma),
          beta: matrix(described.beta),
          Wq: matrix(described.Wq),
          bq: matrix(described.bq),
          Wk: matrix(described.Wk),
          bk: matrix(described.bk),
          Wv: matrix(described.Wv),
          bv: matrix(described.bv),
          Wo: matrix(described.Wo),
          recency: matrix(described.recency),
        },
      };
      if (typeof described.getHeads === "function") {
        entry.heads = described.getHeads();
      }
      if (typeof described.getKernelSize === "function") {
        entry.kernel = described.getKernelSize();
        entry.stride = described.getStride();
        entry.padding = described.getPadding();
      }
      if (typeof described.returnsHiddenState === "function") {
        entry.returnHidden = described.returnsHiddenState();
      }
      if (typeof described.getSourceIndices === "function") {
        entry.sources = described.getSourceIndices(this.layers);
      }
      resultJSON.layers.push(entry);
    });

    const result = JSON.stringify(resultJSON);

    // The training loop is synchronous. An async write would keep every JSON
    // body alive until the loop returned to the event loop.
    try {
      fs.writeFileSync(path, result);
    } catch (err) {
      console.error(err);
      return Promise.reject(err);
    }
    return Promise.resolve(path);
  }
}

export { Network };
export default Network;
