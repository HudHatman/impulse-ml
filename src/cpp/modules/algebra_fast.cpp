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
        vec(outputs[step]).noalias() = weights * vec(inputs[2 + step]);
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

// inputs: W (features, 1), count, tokens. outputs: context (features, 1), weights (steps, 1).
void algebra_attention_forward(MEMORY *inputs, MEMORY *outputs) {
    const Eigen::VectorXd direction = vec(inputs[0]);
    const int steps = asCount(inputs[1]);
    Eigen::VectorXd scores(steps);
    double maxScore = -std::numeric_limits<double>::infinity();
    for (int step = 0; step < steps; step += 1) {
        scores[step] = direction.dot(vec(inputs[2 + step]));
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
        context.noalias() += weight * vec(inputs[2 + step]);
    }
    vec(outputs[0]) = context;
}

// inputs: W, dW, sigma, weights, count, tokens. outputs: dx per token. dW is replaced.
void algebra_attention_backward(MEMORY *inputs, MEMORY *outputs) {
    const Eigen::VectorXd direction = vec(inputs[0]);
    const Eigen::VectorXd sigma = vec(inputs[2]);
    const Eigen::VectorXd weights = vec(inputs[3]);
    const int steps = asCount(inputs[4]);

    Eigen::VectorXd upstream(steps);
    double expected = 0.0;
    for (int step = 0; step < steps; step += 1) {
        upstream[step] = sigma.dot(vec(inputs[5 + step]));
        expected += weights[step] * upstream[step];
    }

    Eigen::VectorXd gradient = Eigen::VectorXd::Zero(direction.size());
    for (int step = 0; step < steps; step += 1) {
        const Eigen::VectorXd token = vec(inputs[5 + step]);
        const double dz = weights[step] * (upstream[step] - expected);
        gradient.noalias() += dz * token;
        vec(outputs[step]) = weights[step] * sigma + dz * direction;
    }
    vec(inputs[1]) = gradient;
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

}  // extern "C"
