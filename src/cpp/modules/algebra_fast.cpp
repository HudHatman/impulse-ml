// Fused kernels for the character-level LSTM path. Each call replaces a long
// chain of tiny GEMMs so the cost is the arithmetic, not another dlopen.

#include "../memory_struct.h"

#include <eigen3/Eigen/Core>
#include <eigen3/Eigen/Dense>

#include <algorithm>
#include <cmath>
#include <cstring>
#include <limits>
#include <vector>

namespace {

Eigen::Map<Eigen::MatrixXd> mat(MEMORY &memory) {
    return Eigen::Map<Eigen::MatrixXd>(memory.memory, memory.rows, memory.cols);
}

Eigen::Map<Eigen::VectorXd> vec(MEMORY &memory) {
    return Eigen::Map<Eigen::VectorXd>(memory.memory, static_cast<Eigen::Index>(memory.rows) * memory.cols);
}

int asCount(const MEMORY &memory) {
    return static_cast<int>(memory.memory[0]);
}

double sigmoid(double value) {
    return 1.0 / (1.0 + std::exp(-value));
}

constexpr double kGeluScale = 0.7978845608028654;  // sqrt(2/pi)
constexpr double kGeluCubic = 0.044715;

double gelu(double value) {
    const double inner = kGeluScale * (value + kGeluCubic * value * value * value);
    return 0.5 * value * (1.0 + std::tanh(inner));
}

double geluDerivative(double value) {
    const double square = value * value;
    const double inner = kGeluScale * (value + kGeluCubic * value * square);
    const double th = std::tanh(inner);
    const double left = 0.5 * (1.0 + th);
    const double right = 0.5 * value * (1.0 - th * th) * kGeluScale * (1.0 + 3.0 * kGeluCubic * square);
    return left + right;
}

// Same scale as the embedding init, so token identity and order start at a similar size.
constexpr double kPositionScale = 0.02;

void addPosition(Eigen::Ref<Eigen::VectorXd> out, int position) {
    const int width = static_cast<int>(out.size());
    if (width <= 0) {
        return;
    }
    const double widthValue = static_cast<double>(width);
    for (int index = 0; index < width; index += 1) {
        const double frequency = std::pow(10000.0, (2.0 * static_cast<double>(index / 2)) / widthValue);
        const double angle = static_cast<double>(position) / frequency;
        const double wave = (index % 2 == 0) ? std::sin(angle) : std::cos(angle);
        out[index] += kPositionScale * wave;
    }
}

struct AttentionTape {
    std::vector<Eigen::VectorXd> query;
    std::vector<Eigen::VectorXd> key;
    std::vector<Eigen::VectorXd> value;
    std::vector<Eigen::VectorXd> context;
    std::vector<Eigen::MatrixXd> probability;
};

std::vector<Eigen::VectorXd> readColumns(MEMORY *first, int count) {
    std::vector<Eigen::VectorXd> columns(count);
    for (int index = 0; index < count; index += 1) {
        columns[index] = vec(first[index]);
    }
    return columns;
}

// Causal scaled dot-product. probability[head](query, key) is zero when key > query.
AttentionTape causalMultiHead(
    const Eigen::MatrixXd &weightQ,
    const Eigen::VectorXd &biasQ,
    const Eigen::MatrixXd &weightK,
    const Eigen::VectorXd &biasK,
    const Eigen::MatrixXd &weightV,
    const Eigen::VectorXd &biasV,
    int heads,
    const std::vector<Eigen::VectorXd> &tokens
) {
    const int steps = static_cast<int>(tokens.size());
    const int width = static_cast<int>(tokens[0].size());
    const int headWidth = width / heads;
    const double scale = 1.0 / std::sqrt(static_cast<double>(headWidth));

    AttentionTape tape;
    tape.query.resize(steps);
    tape.key.resize(steps);
    tape.value.resize(steps);
    tape.context.resize(steps);
    tape.probability.assign(heads, Eigen::MatrixXd::Zero(steps, steps));

    for (int step = 0; step < steps; step += 1) {
        tape.query[step] = weightQ * tokens[step] + biasQ;
        tape.key[step] = weightK * tokens[step] + biasK;
        tape.value[step] = weightV * tokens[step] + biasV;
    }

    for (int step = 0; step < steps; step += 1) {
        Eigen::VectorXd mixed = Eigen::VectorXd::Zero(width);
        for (int head = 0; head < heads; head += 1) {
            const int offset = head * headWidth;
            const Eigen::VectorXd query = tape.query[step].segment(offset, headWidth);
            Eigen::VectorXd weights(step + 1);
            double maxScore = -std::numeric_limits<double>::infinity();
            for (int source = 0; source <= step; source += 1) {
                const double score = scale * query.dot(tape.key[source].segment(offset, headWidth));
                weights[source] = score;
                maxScore = std::max(maxScore, score);
            }
            double normalizer = 0.0;
            for (int source = 0; source <= step; source += 1) {
                const double value = std::exp(weights[source] - maxScore);
                weights[source] = value;
                normalizer += value;
            }
            if (normalizer == 0.0) {
                normalizer = 1.0;
            }
            Eigen::VectorXd mixedHead = Eigen::VectorXd::Zero(headWidth);
            for (int source = 0; source <= step; source += 1) {
                const double probability = weights[source] / normalizer;
                tape.probability[head](step, source) = probability;
                mixedHead.noalias() += probability * tape.value[source].segment(offset, headWidth);
            }
            mixed.segment(offset, headWidth) = mixedHead;
        }
        tape.context[step] = mixed;
    }
    return tape;
}

void activateGate(
    MEMORY &weightX,
    MEMORY &input,
    MEMORY &weightA,
    MEMORY &hidden,
    MEMORY &bias,
    MEMORY &destination,
    bool useTanh
) {
    Eigen::VectorXd pre = mat(weightX) * vec(input);
    pre.noalias() += mat(weightA) * vec(hidden);
    pre.noalias() += vec(bias);
    Eigen::Map<Eigen::VectorXd> out = vec(destination);
    if (useTanh) {
        out = pre.array().tanh();
    } else {
        out = pre.unaryExpr(&sigmoid);
    }
}

void accumulateGate(
    const Eigen::VectorXd &dz,
    const Eigen::VectorXd &input,
    const Eigen::VectorXd &hidden,
    const Eigen::Ref<const Eigen::MatrixXd> &weightX,
    const Eigen::Ref<const Eigen::MatrixXd> &weightA,
    Eigen::Ref<Eigen::MatrixXd> gradX,
    Eigen::Ref<Eigen::MatrixXd> gradA,
    Eigen::Ref<Eigen::VectorXd> gradB,
    Eigen::VectorXd &dx,
    Eigen::VectorXd &dHidden
) {
    gradX.noalias() += dz * input.transpose();
    gradA.noalias() += dz * hidden.transpose();
    gradB.noalias() += dz;
    dx.noalias() += weightX.transpose() * dz;
    dHidden.noalias() += weightA.transpose() * dz;
}

void lstmBackwardBody(
    MEMORY *inputs,
    MEMORY *outputs,
    const Eigen::VectorXd &da
) {
    Eigen::VectorXd dCNext = vec(inputs[2]);
    const Eigen::VectorXd input = vec(inputs[3]);
    const Eigen::VectorXd hidden = vec(inputs[4]);
    const Eigen::VectorXd cPrev = vec(inputs[5]);
    const Eigen::VectorXd forget = vec(inputs[6]);
    const Eigen::VectorXd inputGate = vec(inputs[7]);
    const Eigen::VectorXd candidate = vec(inputs[8]);
    const Eigen::VectorXd outputGate = vec(inputs[9]);
    const Eigen::VectorXd tanhC = vec(inputs[10]);

    const Eigen::VectorXd dzo = da.array() * tanhC.array() * outputGate.array() * (1.0 - outputGate.array());
    const Eigen::VectorXd dc = (da.array() * outputGate.array() * (1.0 - tanhC.array().square())).matrix() + dCNext;
    const Eigen::VectorXd dzf = dc.array() * cPrev.array() * forget.array() * (1.0 - forget.array());
    const Eigen::VectorXd dzi = dc.array() * candidate.array() * inputGate.array() * (1.0 - inputGate.array());
    const Eigen::VectorXd dzg = dc.array() * inputGate.array() * (1.0 - candidate.array().square());

    vec(inputs[2]) = dc.array() * forget.array();

    Eigen::VectorXd dx = Eigen::VectorXd::Zero(input.size());
    Eigen::VectorXd dHidden = Eigen::VectorXd::Zero(hidden.size());

    accumulateGate(dzf, input, hidden, mat(inputs[11]), mat(inputs[12]), mat(inputs[19]), mat(inputs[20]), vec(inputs[21]), dx, dHidden);
    accumulateGate(dzi, input, hidden, mat(inputs[13]), mat(inputs[14]), mat(inputs[22]), mat(inputs[23]), vec(inputs[24]), dx, dHidden);
    accumulateGate(dzg, input, hidden, mat(inputs[15]), mat(inputs[16]), mat(inputs[25]), mat(inputs[26]), vec(inputs[27]), dx, dHidden);
    accumulateGate(dzo, input, hidden, mat(inputs[17]), mat(inputs[18]), mat(inputs[28]), mat(inputs[29]), vec(inputs[30]), dx, dHidden);

    vec(inputs[1]) = dHidden;
    vec(outputs[0]) = dx;
}

}  // namespace

extern "C" {

void algebra_lstm_forward(MEMORY *inputs, MEMORY *outputs) {
    activateGate(inputs[3], inputs[0], inputs[4], inputs[1], inputs[5], outputs[0], false);
    activateGate(inputs[6], inputs[0], inputs[7], inputs[1], inputs[8], outputs[1], false);
    activateGate(inputs[9], inputs[0], inputs[10], inputs[1], inputs[11], outputs[2], true);
    activateGate(inputs[12], inputs[0], inputs[13], inputs[1], inputs[14], outputs[3], false);

    const Eigen::VectorXd forget = vec(outputs[0]);
    const Eigen::VectorXd inputGate = vec(outputs[1]);
    const Eigen::VectorXd candidate = vec(outputs[2]);
    const Eigen::VectorXd outputGate = vec(outputs[3]);
    const Eigen::VectorXd cPrev = vec(inputs[2]);

    Eigen::Map<Eigen::VectorXd> cell = vec(outputs[4]);
    Eigen::Map<Eigen::VectorXd> tanhC = vec(outputs[6]);
    Eigen::Map<Eigen::VectorXd> hidden = vec(outputs[5]);
    cell = forget.array() * cPrev.array() + inputGate.array() * candidate.array();
    tanhC = cell.array().tanh();
    hidden = outputGate.array() * tanhC.array();
}

// inputs: sigma, dANext, dCNext, x, aPrev, cPrev, f, i, g, o, tanhC,
//         Wfx, Wfa, Wix, Wia, Wcx, Wca, Wox, Woa,
//         dWfx, dWfa, dbf, dWix, dWia, dbi, dWcx, dWca, dbc, dWox, dWoa, dbo
// outputs: dx. dANext and dCNext are updated in place.
void algebra_lstm_backward(MEMORY *inputs, MEMORY *outputs) {
    const Eigen::VectorXd da = vec(inputs[0]) + vec(inputs[1]);
    lstmBackwardBody(inputs, outputs, da);
}

// Same tape as algebra_lstm_backward, then y, a, Wya, dWya, dby.
// da comes from the output projection instead of the incoming hidden gradient.
void algebra_lstm_backward_output(MEMORY *inputs, MEMORY *outputs) {
    const Eigen::VectorXd dy = vec(inputs[31]) - vec(inputs[0]);
    const Eigen::VectorXd hidden = vec(inputs[32]);
    mat(inputs[34]).noalias() += dy * hidden.transpose();
    vec(inputs[35]).noalias() += dy;
    const Eigen::VectorXd da = mat(inputs[33]).transpose() * dy + vec(inputs[1]);
    lstmBackwardBody(inputs, outputs, da);
}

void algebra_fill(MEMORY *inputs, MEMORY * /*outputs*/) {
    const double value = inputs[0].memory[0];
    const int count = asCount(inputs[1]);
    for (int index = 0; index < count; index += 1) {
        vec(inputs[2 + index]).setConstant(value);
    }
}

void algebra_clip(MEMORY *inputs, MEMORY * /*outputs*/) {
    const double low = inputs[0].memory[0];
    const double high = inputs[1].memory[0];
    const int count = asCount(inputs[2]);
    for (int index = 0; index < count; index += 1) {
        Eigen::Map<Eigen::ArrayXd> values(
            inputs[3 + index].memory,
            static_cast<Eigen::Index>(inputs[3 + index].rows) * inputs[3 + index].cols
        );
        values = values.max(low).min(high);
    }
}

// inputs: learningRate, pairCount, then (parameter, gradient) pairs. Writes parameter -= rate * gradient.
void algebra_sgd(MEMORY *inputs, MEMORY * /*outputs*/) {
    const double rate = inputs[0].memory[0];
    const int pairs = asCount(inputs[1]);
    for (int index = 0; index < pairs; index += 1) {
        Eigen::Map<Eigen::ArrayXd> parameter(
            inputs[2 + 2 * index].memory,
            static_cast<Eigen::Index>(inputs[2 + 2 * index].rows) * inputs[2 + 2 * index].cols
        );
        Eigen::Map<const Eigen::ArrayXd> gradient(
            inputs[3 + 2 * index].memory,
            static_cast<Eigen::Index>(inputs[3 + 2 * index].rows) * inputs[3 + 2 * index].cols
        );
        parameter -= rate * gradient;
    }
}

// inputs: W (features, vocab), count, one-hots. outputs: one column per token.
void algebra_embedding_forward(MEMORY *inputs, MEMORY *outputs) {
    const auto weights = mat(inputs[0]);
    const int steps = asCount(inputs[1]);
    for (int step = 0; step < steps; step += 1) {
        Eigen::Map<Eigen::VectorXd> out = vec(outputs[step]);
        out.noalias() = weights * vec(inputs[2 + step]);
        addPosition(out, step);
    }
}

// inputs: W, dW, count, then (one-hot, sigma) pairs. outputs: dx per token. dW is replaced.
void algebra_embedding_backward(MEMORY *inputs, MEMORY *outputs) {
    const auto weights = mat(inputs[0]);
    Eigen::MatrixXd gradient = Eigen::MatrixXd::Zero(inputs[1].rows, inputs[1].cols);
    const int steps = asCount(inputs[2]);
    for (int step = 0; step < steps; step += 1) {
        const Eigen::VectorXd token = vec(inputs[3 + 2 * step]);
        const Eigen::VectorXd sigma = vec(inputs[4 + 2 * step]);
        gradient.noalias() += sigma * token.transpose();
        vec(outputs[step]).noalias() = weights.transpose() * sigma;
    }
    mat(inputs[1]) = gradient;
}

// inputs: W (features, 1), recency (1), count, tokens.
// outputs: context (features, 1), weights (steps, 1).
// score_t = w · x_t - recency * (T - 1 - t), so the latest token starts ahead.
void algebra_attention_forward(MEMORY *inputs, MEMORY *outputs) {
    const Eigen::VectorXd direction = vec(inputs[0]);
    const double recency = vec(inputs[1])[0];
    const int steps = asCount(inputs[2]);
    Eigen::VectorXd scores(steps);
    double maxScore = -std::numeric_limits<double>::infinity();
    for (int step = 0; step < steps; step += 1) {
        const double distance = static_cast<double>((steps - 1) - step);
        scores[step] = direction.dot(vec(inputs[3 + step])) - recency * distance;
        maxScore = std::max(maxScore, scores[step]);
    }

    double normalizer = 1e-7;
    for (int step = 0; step < steps; step += 1) {
        scores[step] = std::exp(scores[step] - maxScore);
        normalizer += scores[step];
    }

    Eigen::VectorXd context = Eigen::VectorXd::Zero(direction.size());
    Eigen::Map<Eigen::VectorXd> weights = vec(outputs[1]);
    for (int step = 0; step < steps; step += 1) {
        const double weight = scores[step] / normalizer;
        weights[step] = weight;
        context.noalias() += weight * vec(inputs[3 + step]);
    }
    vec(outputs[0]) = context;
}

// inputs: W, dW, dRecency, sigma, weights, count, tokens. outputs: dx per token.
// dW and dRecency are replaced. score_t = w · x_t - recency * distance_t.
void algebra_attention_backward(MEMORY *inputs, MEMORY *outputs) {
    const Eigen::VectorXd direction = vec(inputs[0]);
    const Eigen::VectorXd sigma = vec(inputs[3]);
    const Eigen::VectorXd weights = vec(inputs[4]);
    const int steps = asCount(inputs[5]);

    Eigen::VectorXd upstream(steps);
    double expected = 0.0;
    for (int step = 0; step < steps; step += 1) {
        upstream[step] = sigma.dot(vec(inputs[6 + step]));
        expected += weights[step] * upstream[step];
    }

    Eigen::VectorXd gradient = Eigen::VectorXd::Zero(direction.size());
    double dRecency = 0.0;
    for (int step = 0; step < steps; step += 1) {
        const Eigen::VectorXd token = vec(inputs[6 + step]);
        const double distance = static_cast<double>((steps - 1) - step);
        const double dz = weights[step] * (upstream[step] - expected);
        gradient.noalias() += dz * token;
        dRecency -= dz * distance;
        vec(outputs[step]) = weights[step] * sigma + dz * direction;
    }
    vec(inputs[1]) = gradient;
    vec(inputs[2])[0] = dRecency;
}

// inputs: partCount, stepCount, then tokens in step-major order. outputs: one concatenated column per step.
void algebra_concat(MEMORY *inputs, MEMORY *outputs) {
    const int parts = asCount(inputs[0]);
    const int steps = asCount(inputs[1]);
    for (int step = 0; step < steps; step += 1) {
        double *destination = outputs[step].memory;
        int offset = 0;
        for (int part = 0; part < parts; part += 1) {
            MEMORY &source = inputs[2 + step * parts + part];
            const int length = source.rows * source.cols;
            std::memcpy(destination + offset, source.memory, static_cast<size_t>(length) * sizeof(double));
            offset += length;
        }
    }
}

// inputs: partCount, stepCount, offsets, heights, sigmas.
// outputs: source-major, index = source * steps + step.
void algebra_split(MEMORY *inputs, MEMORY *outputs) {
    const int parts = asCount(inputs[0]);
    const int steps = asCount(inputs[1]);
    const double *offsets = inputs[2].memory;
    const double *heights = inputs[3].memory;
    for (int source = 0; source < parts; source += 1) {
        const int offset = static_cast<int>(offsets[source]);
        const int height = static_cast<int>(heights[source]);
        for (int step = 0; step < steps; step += 1) {
            const double *sourceColumn = inputs[4 + step].memory;
            double *destination = outputs[source * steps + step].memory;
            std::memcpy(destination, sourceColumn + offset, static_cast<size_t>(height) * sizeof(double));
        }
    }
}

void algebra_one_hot_nll(MEMORY *inputs, MEMORY *outputs) {
    const double *prediction = inputs[0].memory;
    const double *target = inputs[1].memory;
    const int length = inputs[1].rows * inputs[1].cols;
    int index = -1;
    double best = 0.5;
    for (int row = 0; row < length; row += 1) {
        if (target[row] > best) {
            best = target[row];
            index = row;
        }
    }
    if (index < 0) {
        outputs[0].memory[0] = 0.0;
        return;
    }
    const double probability = std::max(prediction[index], 1e-12);
    outputs[0].memory[0] = -std::log(probability);
}

// inputs: gamma, beta, eps, steps, tokens. outputs: one normalized column per token.
void algebra_layernorm_forward(MEMORY *inputs, MEMORY *outputs) {
    const Eigen::VectorXd gamma = vec(inputs[0]);
    const Eigen::VectorXd beta = vec(inputs[1]);
    const double eps = inputs[2].memory[0];
    const int steps = asCount(inputs[3]);
    const double width = static_cast<double>(gamma.size());
    for (int step = 0; step < steps; step += 1) {
        const Eigen::VectorXd token = vec(inputs[4 + step]);
        const double mean = token.mean();
        const double variance = (token.array() - mean).square().sum() / width;
        const double invStd = 1.0 / std::sqrt(variance + eps);
        const Eigen::ArrayXd normalized = (token.array() - mean) * invStd;
        vec(outputs[step]) = (gamma.array() * normalized + beta.array()).matrix();
    }
}

// inputs: gamma, dGamma, dBeta, eps, steps, then (token, sigma) pairs. outputs: dx.
void algebra_layernorm_backward(MEMORY *inputs, MEMORY *outputs) {
    const Eigen::VectorXd gamma = vec(inputs[0]);
    const double eps = inputs[3].memory[0];
    const int steps = asCount(inputs[4]);
    const int width = static_cast<int>(gamma.size());
    const double count = static_cast<double>(width);
    Eigen::VectorXd dGamma = Eigen::VectorXd::Zero(width);
    Eigen::VectorXd dBeta = Eigen::VectorXd::Zero(width);

    for (int step = 0; step < steps; step += 1) {
        const Eigen::VectorXd token = vec(inputs[5 + 2 * step]);
        const Eigen::VectorXd sigma = vec(inputs[6 + 2 * step]);
        const double mean = token.mean();
        const double variance = (token.array() - mean).square().sum() / count;
        const double invStd = 1.0 / std::sqrt(variance + eps);
        const Eigen::ArrayXd normalized = (token.array() - mean) * invStd;
        dGamma.array() += sigma.array() * normalized;
        dBeta += sigma;

        const Eigen::ArrayXd dNormalized = sigma.array() * gamma.array();
        const double sumD = dNormalized.sum();
        const double sumDNormalized = (dNormalized * normalized).sum();
        vec(outputs[step]) = (invStd * (dNormalized - sumD / count - normalized * sumDNormalized / count)).matrix();
    }

    vec(inputs[1]) = dGamma;
    vec(inputs[2]) = dBeta;
}

// inputs: steps, tokens. outputs: GELU(token). GPT-2 tanh approximation.
void algebra_gelu_forward(MEMORY *inputs, MEMORY *outputs) {
    const int steps = asCount(inputs[0]);
    for (int step = 0; step < steps; step += 1) {
        const int length = inputs[1 + step].rows * inputs[1 + step].cols;
        for (int index = 0; index < length; index += 1) {
            outputs[step].memory[index] = gelu(inputs[1 + step].memory[index]);
        }
    }
}

// inputs: steps, then (token, sigma) pairs. outputs: dx.
void algebra_gelu_backward(MEMORY *inputs, MEMORY *outputs) {
    const int steps = asCount(inputs[0]);
    for (int step = 0; step < steps; step += 1) {
        MEMORY &token = inputs[1 + 2 * step];
        MEMORY &sigma = inputs[2 + 2 * step];
        const int length = token.rows * token.cols;
        for (int index = 0; index < length; index += 1) {
            outputs[step].memory[index] = sigma.memory[index] * geluDerivative(token.memory[index]);
        }
    }
}

// inputs: W (out, in), b (out, 1), steps, tokens. outputs: W x + b per token.
void algebra_token_linear_forward(MEMORY *inputs, MEMORY *outputs) {
    const auto weights = mat(inputs[0]);
    const Eigen::VectorXd bias = vec(inputs[1]);
    const int steps = asCount(inputs[2]);
    for (int step = 0; step < steps; step += 1) {
        vec(outputs[step]) = weights * vec(inputs[3 + step]) + bias;
    }
}

// inputs: W, dW, db, steps, then (token, sigma) pairs. outputs: dx. dW and db are replaced.
void algebra_token_linear_backward(MEMORY *inputs, MEMORY *outputs) {
    const auto weights = mat(inputs[0]);
    Eigen::MatrixXd dW = Eigen::MatrixXd::Zero(inputs[1].rows, inputs[1].cols);
    Eigen::VectorXd db = Eigen::VectorXd::Zero(inputs[2].rows);
    const int steps = asCount(inputs[3]);
    for (int step = 0; step < steps; step += 1) {
        const Eigen::VectorXd token = vec(inputs[4 + 2 * step]);
        const Eigen::VectorXd sigma = vec(inputs[5 + 2 * step]);
        dW.noalias() += sigma * token.transpose();
        db.noalias() += sigma;
        vec(outputs[step]).noalias() = weights.transpose() * sigma;
    }
    mat(inputs[1]) = dW;
    vec(inputs[2]) = db;
}

// inputs: steps, sequence A, sequence B. outputs: A + B per token.
void algebra_residual_forward(MEMORY *inputs, MEMORY *outputs) {
    const int steps = asCount(inputs[0]);
    for (int step = 0; step < steps; step += 1) {
        vec(outputs[step]) = vec(inputs[1 + step]) + vec(inputs[1 + steps + step]);
    }
}

// inputs: Wq, bq, Wk, bk, Wv, bv, Wo, bo, heads, steps, tokens.
// outputs: one projected column per token.
void algebra_mha_forward(MEMORY *inputs, MEMORY *outputs) {
    const int heads = asCount(inputs[8]);
    const int steps = asCount(inputs[9]);
    if (steps == 0 || heads <= 0) {
        return;
    }
    const std::vector<Eigen::VectorXd> tokens = readColumns(inputs + 10, steps);
    const AttentionTape tape = causalMultiHead(
        mat(inputs[0]), vec(inputs[1]), mat(inputs[2]), vec(inputs[3]),
        mat(inputs[4]), vec(inputs[5]), heads, tokens
    );
    const auto weightO = mat(inputs[6]);
    const Eigen::VectorXd biasO = vec(inputs[7]);
    for (int step = 0; step < steps; step += 1) {
        vec(outputs[step]) = weightO * tape.context[step] + biasO;
    }
}

// inputs: Wq, bq, Wk, bk, Wv, bv, Wo, dWq, dbq, dWk, dbk, dWv, dbv, dWo, dbo,
// heads, steps, then (token, sigma) pairs. outputs: dx. Gradients are replaced.
void algebra_mha_backward(MEMORY *inputs, MEMORY *outputs) {
    const int heads = asCount(inputs[15]);
    const int steps = asCount(inputs[16]);
    const int width = inputs[8].rows;
    mat(inputs[7]).setZero();
    vec(inputs[8]).setZero();
    mat(inputs[9]).setZero();
    vec(inputs[10]).setZero();
    mat(inputs[11]).setZero();
    vec(inputs[12]).setZero();
    mat(inputs[13]).setZero();
    vec(inputs[14]).setZero();
    if (steps == 0 || heads <= 0) {
        return;
    }

    std::vector<Eigen::VectorXd> tokens(steps);
    std::vector<Eigen::VectorXd> sigma(steps);
    for (int step = 0; step < steps; step += 1) {
        tokens[step] = vec(inputs[17 + 2 * step]);
        sigma[step] = vec(inputs[18 + 2 * step]);
    }

    const AttentionTape tape = causalMultiHead(
        mat(inputs[0]), vec(inputs[1]), mat(inputs[2]), vec(inputs[3]),
        mat(inputs[4]), vec(inputs[5]), heads, tokens
    );
    const int headWidth = width / heads;
    const double scale = 1.0 / std::sqrt(static_cast<double>(headWidth));
    const auto weightO = mat(inputs[6]);

    std::vector<Eigen::VectorXd> dQuery(steps, Eigen::VectorXd::Zero(width));
    std::vector<Eigen::VectorXd> dKey(steps, Eigen::VectorXd::Zero(width));
    std::vector<Eigen::VectorXd> dValue(steps, Eigen::VectorXd::Zero(width));
    Eigen::MatrixXd dWo = Eigen::MatrixXd::Zero(width, width);
    Eigen::VectorXd dBo = Eigen::VectorXd::Zero(width);

    for (int step = 0; step < steps; step += 1) {
        dWo.noalias() += sigma[step] * tape.context[step].transpose();
        dBo.noalias() += sigma[step];
        const Eigen::VectorXd dContext = weightO.transpose() * sigma[step];
        for (int head = 0; head < heads; head += 1) {
            const int offset = head * headWidth;
            const Eigen::VectorXd dOut = dContext.segment(offset, headWidth);
            for (int source = 0; source <= step; source += 1) {
                dValue[source].segment(offset, headWidth).noalias() += tape.probability[head](step, source) * dOut;
            }

            Eigen::VectorXd dWeight(step + 1);
            double expected = 0.0;
            for (int source = 0; source <= step; source += 1) {
                dWeight[source] = dOut.dot(tape.value[source].segment(offset, headWidth));
                expected += tape.probability[head](step, source) * dWeight[source];
            }
            const Eigen::VectorXd query = tape.query[step].segment(offset, headWidth);
            for (int source = 0; source <= step; source += 1) {
                const double dLogit = tape.probability[head](step, source) * (dWeight[source] - expected) * scale;
                dQuery[step].segment(offset, headWidth).noalias() += dLogit * tape.key[source].segment(offset, headWidth);
                dKey[source].segment(offset, headWidth).noalias() += dLogit * query;
            }
        }
    }

    Eigen::MatrixXd dWq = Eigen::MatrixXd::Zero(width, width);
    Eigen::MatrixXd dWk = Eigen::MatrixXd::Zero(width, width);
    Eigen::MatrixXd dWv = Eigen::MatrixXd::Zero(width, width);
    Eigen::VectorXd dBq = Eigen::VectorXd::Zero(width);
    Eigen::VectorXd dBk = Eigen::VectorXd::Zero(width);
    Eigen::VectorXd dBv = Eigen::VectorXd::Zero(width);
    const auto weightQ = mat(inputs[0]);
    const auto weightK = mat(inputs[2]);
    const auto weightV = mat(inputs[4]);
    for (int step = 0; step < steps; step += 1) {
        dWq.noalias() += dQuery[step] * tokens[step].transpose();
        dWk.noalias() += dKey[step] * tokens[step].transpose();
        dWv.noalias() += dValue[step] * tokens[step].transpose();
        dBq.noalias() += dQuery[step];
        dBk.noalias() += dKey[step];
        dBv.noalias() += dValue[step];
        vec(outputs[step]) = weightQ.transpose() * dQuery[step]
            + weightK.transpose() * dKey[step]
            + weightV.transpose() * dValue[step];
    }

    mat(inputs[7]) = dWq;
    vec(inputs[8]) = dBq;
    mat(inputs[9]) = dWk;
    vec(inputs[10]) = dBk;
    mat(inputs[11]) = dWv;
    vec(inputs[12]) = dBv;
    mat(inputs[13]) = dWo;
    vec(inputs[14]) = dBo;
}

}  // extern "C"
