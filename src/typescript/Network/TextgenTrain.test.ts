import { DatasetVocabulary } from "../Dataset/DatasetVocabulary";
import { CalcMatrix2D } from "../Math";
import { NetworkBuilder } from "./Builder/NetworkBuilder";
import {
  AttentionWeightedAverageLayer,
  ConcatenateLayer,
  DenseLayer,
  EmbeddingLayer,
  LSTMLayer,
} from "./Layer";
import { Network } from "./Network";
import { CrossEntropyCost } from "./Trainer/Cost/CrossEntropyCost";
import { OptimizerGradientDescent } from "./Trainer/Optimizer/OptimizerGradientDescent";
import { VocabularyTrainer } from "./Trainer/VocabularyTrainer";

function tokenOf(dataset: DatasetVocabulary, matrix: CalcMatrix2D): string {
  const chars = dataset.getChars();
  const values = matrix.get();
  let best = 0;
  for (let i = 1; i < values.length; i += 1) {
    if (values[i] > values[best]) {
      best = i;
    }
  }
  return values[best] > 0.5 ? chars[best] : "?";
}

describe("textgenrnn training portions", () => {
  it("keeps case and yields one line at a time, including a one-token prefix and the end token", () => {
    const dataset = new DatasetVocabulary("Ab\nC", { lowercase: false, metaToken: "<s>" });
    expect(dataset.getChars()).toEqual(expect.arrayContaining(["A", "b", "C", "<s>"]));
    expect(dataset.getChars()).not.toContain("\n");
    expect(dataset.getChars()).not.toContain("a");

    const plain = new DatasetVocabulary("Ab");
    expect(plain.getChars()).toContain("a");
    expect(plain.getChars()).not.toContain("A");
    expect(plain.metaToken).toBe("");

    const seen: string[] = [];
    dataset.loopLines((example, next) => {
      seen.push(`${example.map((matrix) => tokenOf(dataset, matrix)).join("|")} => ${tokenOf(dataset, next)}`);
      example.forEach((matrix) => matrix.destroy());
      next.destroy();
    }, 2, 1, false);

    expect(seen).toEqual(["<s> => A", "<s>|A => b", "A|b => <s>", "<s> => C", "<s>|C => <s>"]);
  });

  it("updates embedding weights from short lines when the context cap is longer than the text", () => {
    const dataset = new DatasetVocabulary("ab\n", { lowercase: false, metaToken: "<s>" });
    const vocabularySize = dataset.getVocabularySize();
    const builder = new NetworkBuilder([vocabularySize]);
    let embedding: EmbeddingLayer;
    const recurrent: LSTMLayer[] = [];

    builder.createLayer(EmbeddingLayer, (layer) => {
      embedding = layer as EmbeddingLayer;
      embedding.setSize(2);
    });
    builder.createLayer(LSTMLayer, (layer) => {
      const lstm = layer as LSTMLayer;
      lstm.setSize(2);
      lstm.setReturnHidden(true);
      recurrent.push(lstm);
    });
    builder.createLayer(ConcatenateLayer, (layer) => {
      (layer as ConcatenateLayer).setSources([embedding, ...recurrent]);
    });
    builder.createLayer(AttentionWeightedAverageLayer);
    builder.createLayer(DenseLayer, (layer) => {
      (layer as DenseLayer).setSize(vocabularySize);
    });

    const before = embedding.W.get().slice();
    let steps = 0;
    const trainer = new VocabularyTrainer(
      builder.getNetwork() as Network,
      new OptimizerGradientDescent(),
      new CrossEntropyCost(),
    );
    trainer.setIterations(1);
    trainer.setLearningRate(0.5);
    trainer.setVerboseStep(1);
    trainer.setStepCallback(() => {
      steps += 1;
    });
    trainer.train(dataset, 100, 1);

    const after = embedding.W.get();
    expect(steps).toBe(4);
    expect(before.some((value, index) => value !== after[index])).toBe(true);
  });
});
