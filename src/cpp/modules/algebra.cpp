#define EIGEN_NO_DEBUG
#define EIGEN_USE_BLAS

#include "algebra.h"
#include <iostream>
#include <eigen3/Eigen/Core>
#include <eigen3/Eigen/Dense>
#include <functional>
#include <algorithm>
#include <cmath>
#include <cstddef>
#include <iomanip>
#include <iostream>
#include <limits>
#include <type_traits>
#include <omp.h>
#include <dlfcn.h>
#include <cstring>

static bool initialized = false;

static void init() {
    if (initialized) return;
    initialized = true;
    Eigen::initParallel();
    omp_set_num_threads(12);
    Eigen::setNbThreads(12);
    auto setThreads = reinterpret_cast<void (*)(int)>(dlsym(RTLD_DEFAULT, "openblas_set_num_threads"));
    if (setThreads != nullptr) {
        setThreads(12);
    }
}

void algebra_cross_entropy_loss(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> correctOutput(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> predictions(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    double epsilon = inputs[2].memory[0];

    double miniBatchSize = correctOutput.cols();
    Eigen::MatrixXd logPredictions = (predictions.array().cwiseMax(epsilon)).log() + 1e-8;
    double cost = (correctOutput.array() * logPredictions.array()).sum();

    outputs[0].memory[0] = -cost / miniBatchSize;
}

void algebra_cross_entropy_derivative(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> correctOutput(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> predictions(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    double epsilon = inputs[2].memory[0];
    Eigen::Map<Eigen::MatrixXd> result(outputs[0].memory, outputs[0].rows, outputs[0].cols);

    Eigen::MatrixXd term1 = correctOutput.array() / (predictions.array() + epsilon);
    Eigen::MatrixXd oneMinusY = 1.0 - correctOutput.array();
    Eigen::MatrixXd oneMinusA = 1.0 - predictions.array();
    Eigen::MatrixXd term2 = oneMinusY.array() / (oneMinusA.array() + epsilon);

    result = term2 - term1;
}

void algebra_backward_propagation(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> dZ(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> W(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> A_prev(inputs[2].memory, inputs[2].rows, inputs[2].cols);
    double regularization = inputs[3].memory[0];
    double num_examples = inputs[4].memory[0];

    Eigen::Map<Eigen::MatrixXd> gW_map(inputs[5].memory, inputs[5].rows, inputs[5].cols);
    Eigen::Map<Eigen::MatrixXd> gb_map(inputs[6].memory, inputs[6].rows, inputs[6].cols);
    Eigen::Map<Eigen::MatrixXd> dA_prev_map(inputs[7].memory, inputs[7].rows, inputs[7].cols);

    double inv_num_examples = 1.0 / num_examples;
    gW_map.noalias() = inv_num_examples * (dZ * A_prev.transpose());
    gW_map.noalias() += (regularization * inv_num_examples) * W;
    gb_map.noalias() = dZ.rowwise().sum() * inv_num_examples;
    dA_prev_map.noalias() = W.transpose() * dZ;
}

void algebra_forward_propagation(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> w(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> x(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> b(inputs[2].memory, inputs[2].rows, inputs[2].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[3].memory, inputs[3].rows, inputs[3].cols);

    result.noalias() = w * x;
    result.colwise() += b.col(0);
}

void algebra_pow(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    double number = inputs[1].memory[0];

    m = m.unaryExpr([&number](double x) {
    	return std::pow(x, number);
    });
}

void algebra_log(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    result = m.unaryExpr([](double x) {
        return log(x);
    });
}

void algebra_one_minus(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    result = m.unaryExpr([](double x) {
        return 1.0 - x;
    });
}

void algebra_multiply(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> m2(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[2].memory, inputs[2].rows, inputs[2].cols);

    result = m.array() * m2.array();
}

void algebra_multiply_number(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> m2(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[2].memory, inputs[2].rows, inputs[2].cols);

    result = m.array() * m2(0, 0);
}

void algebra_rowwise_sum(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    result = m.rowwise().sum();
}

void algebra_subtract(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> m2(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[2].memory, inputs[2].rows, inputs[2].cols);

    result = m.array() - m2.array();
}

void algebra_divide_number(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> num(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    m = m.array() / num(0, 0);
}

void algebra_divide_matrix(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> n(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    m = m.array() / n.array();
}

void algebra_sum(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    double sum = m.sum();
	inputs[1].memory[0] = sum;
}

void algebra_reluBackpropagation(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    result = m.unaryExpr([](const double x) {
        if (x > 0.0) {
            return 1.0;
        }
        return 0.0;
    });
}

void algebra_leaky_relu(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    double alpha = inputs[1].memory[0];

    m = m.unaryExpr([&alpha](const double x) {
        return (x > 0.0) ? x : alpha * x;
    });
}

void algebra_leaky_reluBackpropagation(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    double alpha = inputs[1].memory[0];

    m = m.unaryExpr([&alpha](const double x) {
        return (x > 0.0) ? 1.0 : alpha;
    });
}

void algebra_dot(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> a(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> b(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[2].memory, inputs[2].rows, inputs[2].cols);

    result = a * b;
}

void algebra_replicate_matrix(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> w(inputs[0].memory, inputs[0].rows, inputs[0].cols);

    double num_rows = inputs[1].memory[0];
    double num_cols = inputs[2].memory[0];

    Eigen::Index result_rows = w.rows() * num_rows;
    Eigen::Index result_cols = w.cols() * num_cols;

    Eigen::Map<Eigen::MatrixXd> result(inputs[3].memory, result_rows, result_cols);

    result = w.replicate(num_rows, num_cols);
}

void algebra_add_matrix(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> m2(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[2].memory, inputs[2].rows, inputs[2].cols);

    result = m1.array() + m2.array();
}

void algebra_add_number(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    double num = inputs[1].memory[0];
    Eigen::Map<Eigen::MatrixXd> result(inputs[2].memory, inputs[2].rows, inputs[2].cols);

    result = m1.array() + num;
}

void algebra_logistic_forward_propagation(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    result = m1.unaryExpr([](const double x) {
        return 1.0 / (1.0 + std::exp(-x));
    });
}

void algebra_max_coeff(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);

    int index;
    if (m1.rows() == 1) {
        m1.row(0).maxCoeff(&index);
    } else if (m1.cols() == 1) {
        m1.col(0).maxCoeff(&index);
    }

    inputs[1].memory[0] = static_cast<double>(index);
}

void algebra_min(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    inputs[1].memory[0] = static_cast<double>(m1.minCoeff());
}

void algebra_max(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    inputs[1].memory[0] = static_cast<double>(m1.maxCoeff());
}

void algebra_min_max(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    // The data is NOT transposed here. Features are in columns.
    for (int i = 0; i < m.cols(); ++i) {
        double min = m.col(i).minCoeff();
        double max = m.col(i).maxCoeff();
        double range = max - min;

        if (range > 1e-9) { // Avoid division by zero if a feature is constant
            result.col(i) = (m.col(i).array() - min) / range;
        } else {
            // If the feature is constant, just set it to 0 (or 0.5, doesn't matter much)
            result.col(i).setZero();
        }
    }
}

void algebra_logistic_backward_propagation(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> z(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    result = z.unaryExpr([](const double x) {
        const double a = 1.0 / (1.0 + std::exp(-x));
        return a * (1.0 - a);
    });
}

void algebra_conjugate(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    result = m1.conjugate();
}

void algebra_tanh(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    result = m1.array().tanh();
}
void algebra_tanh_derivative(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> z(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    result = z.unaryExpr([](const double x) {
        return 1.0 - std::tanh(x) * std::tanh(x);
    });
}

void algebra_sqrt(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    double epsilon = 1e-8;

    result = m1.unaryExpr([&epsilon](const double x) {
        return std::sqrt(x + epsilon);
    });
}
void algebra_log_minus_one(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> result(inputs[1].memory, inputs[1].rows, inputs[1].cols);

    result = m1.unaryExpr([](const double x) {
        return log(1.0 - x);
    });
}

void algebra_softmax(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m(inputs[0].memory, inputs[0].rows, inputs[0].cols);

    Eigen::MatrixXd stabilized = m.rowwise() - m.colwise().maxCoeff();
    Eigen::MatrixXd exps = stabilized.array().exp();
    Eigen::MatrixXd divider = exps.colwise().sum().replicate(exps.rows(), 1);

    m = exps.array() / divider.array();
}

void algebra_fraction(MEMORY * inputs, MEMORY * outputs) {
    init();

    Eigen::Map<Eigen::MatrixXd> m1(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    double num = inputs[1].memory[0];
    Eigen::Map<Eigen::MatrixXd> result(inputs[2].memory, inputs[2].rows, inputs[2].cols);

    result = m1.unaryExpr([&num](const double x) {
        return num / x;
    });
}

void algebra_adam_optimize(MEMORY * inputs, MEMORY * outputs) {
    init();

    // Inputs
    Eigen::Map<Eigen::MatrixXd> W(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> b(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> gW(inputs[2].memory, inputs[2].rows, inputs[2].cols);
    Eigen::Map<Eigen::MatrixXd> gb(inputs[3].memory, inputs[3].rows, inputs[3].cols);
    Eigen::Map<Eigen::MatrixXd> vW(inputs[4].memory, inputs[4].rows, inputs[4].cols);
    Eigen::Map<Eigen::MatrixXd> vb(inputs[5].memory, inputs[5].rows, inputs[5].cols);
    Eigen::Map<Eigen::MatrixXd> sW(inputs[6].memory, inputs[6].rows, inputs[6].cols);
    Eigen::Map<Eigen::MatrixXd> sb(inputs[7].memory, inputs[7].rows, inputs[7].cols);

    double learningRate = inputs[8].memory[0];
    double beta1 = inputs[9].memory[0];
    double beta2 = inputs[10].memory[0];
    double epsilon = inputs[11].memory[0];
    double t = inputs[12].memory[0]; // iteration count

    // Outputs (updated in place)
    Eigen::Map<Eigen::MatrixXd> W_out(outputs[0].memory, outputs[0].rows, outputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> b_out(outputs[1].memory, outputs[1].rows, outputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> vW_out(outputs[2].memory, outputs[2].rows, outputs[2].cols);
    Eigen::Map<Eigen::MatrixXd> vb_out(outputs[3].memory, outputs[3].rows, outputs[3].cols);
    Eigen::Map<Eigen::MatrixXd> sW_out(outputs[4].memory, outputs[4].rows, outputs[4].cols);
    Eigen::Map<Eigen::MatrixXd> sb_out(outputs[5].memory, outputs[5].rows, outputs[5].cols);

    // v (momentum) update
    vW_out = vW.array() * beta1 + gW.array() * (1.0 - beta1);
    vb_out = vb.array() * beta1 + gb.array() * (1.0 - beta1);

    // s (RMSprop) update
    sW_out = sW.array() * beta2 + gW.array().pow(2) * (1.0 - beta2);
    sb_out = sb.array() * beta2 + gb.array().pow(2) * (1.0 - beta2);

    // Bias correction
    double beta1_pow_t = std::pow(beta1, t);
    double beta2_pow_t = std::pow(beta2, t);
    double inv_beta1_correction = 1.0 / (1.0 - beta1_pow_t);
    double inv_beta2_correction = 1.0 / (1.0 - beta2_pow_t);

    // Adam update step - compute directly without temporaries
    W_out = W.array() - learningRate * (vW_out.array() * inv_beta1_correction) / ((sW_out.array() * inv_beta2_correction).sqrt() + epsilon);
    b_out = b.array() - learningRate * (vb_out.array() * inv_beta1_correction) / ((sb_out.array() * inv_beta2_correction).sqrt() + epsilon);
}

void algebra_adagrad_optimize(MEMORY * inputs, MEMORY * outputs) {
    init();

    // Inputs
    Eigen::Map<Eigen::MatrixXd> W(inputs[0].memory, inputs[0].rows, inputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> b(inputs[1].memory, inputs[1].rows, inputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> gW(inputs[2].memory, inputs[2].rows, inputs[2].cols);
    Eigen::Map<Eigen::MatrixXd> gb(inputs[3].memory, inputs[3].rows, inputs[3].cols);
    Eigen::Map<Eigen::MatrixXd> dW(inputs[4].memory, inputs[4].rows, inputs[4].cols);
    Eigen::Map<Eigen::MatrixXd> db(inputs[5].memory, inputs[5].rows, inputs[5].cols);

    double learningRate = inputs[6].memory[0];
    double epsilon = inputs[7].memory[0];

    // Outputs
    Eigen::Map<Eigen::MatrixXd> W_out(outputs[0].memory, outputs[0].rows, outputs[0].cols);
    Eigen::Map<Eigen::MatrixXd> b_out(outputs[1].memory, outputs[1].rows, outputs[1].cols);
    Eigen::Map<Eigen::MatrixXd> dW_out(outputs[2].memory, outputs[2].rows, outputs[2].cols);
    Eigen::Map<Eigen::MatrixXd> db_out(outputs[3].memory, outputs[3].rows, outputs[3].cols);

    // Update accumulated squared gradients
    dW_out = dW.array() + gW.array().pow(2);
    db_out = db.array() + gb.array().pow(2);

    // Update weights and biases
    W_out = W.array() - (gW.array() * learningRate) / (dW_out.array().sqrt() + epsilon);
    b_out = b.array() - (gb.array() * learningRate) / (db_out.array().sqrt() + epsilon);
}

static int convSpatial(int length, int kernel, int stride, int pad) {
    if (stride < 1) {
        return 0;
    }
    return (length + 2 * pad - kernel) / stride + 1;
}

static bool convArgs(int height, int width, int channels, int kernel, int stride, int outH, int outW) {
    return height > 0 && width > 0 && channels > 0 && kernel > 0 && stride > 0 && outH > 0 && outW > 0;
}

// inputs: image (C*H*W, N), height, width, channels, kernel, stride, padding, columns (K*K*C, N*Hout*Wout)
void algebra_im2col(MEMORY * inputs, MEMORY * /*outputs*/) {
    init();

    const int height = static_cast<int>(inputs[1].memory[0]);
    const int width = static_cast<int>(inputs[2].memory[0]);
    const int channels = static_cast<int>(inputs[3].memory[0]);
    const int kernel = static_cast<int>(inputs[4].memory[0]);
    const int stride = static_cast<int>(inputs[5].memory[0]);
    const int pad = static_cast<int>(inputs[6].memory[0]);
    const int outH = convSpatial(height, kernel, stride, pad);
    const int outW = convSpatial(width, kernel, stride, pad);
    const int batch = inputs[0].cols;
    const int imageSize = channels * height * width;
    const int spatial = outH * outW;
    const int patch = kernel * kernel * channels;

    if (!convArgs(height, width, channels, kernel, stride, outH, outW) ||
        inputs[0].rows != imageSize || inputs[7].rows != patch || inputs[7].cols != batch * spatial) {
        std::cerr << "algebra_im2col: dimension error" << std::endl;
        return;
    }

    const double * image = inputs[0].memory;
    double * columns = inputs[7].memory;

    #pragma omp parallel for schedule(static)
    for (int n = 0; n < batch; ++n) {
        const double * src = image + static_cast<long>(n) * imageSize;
        for (int oh = 0; oh < outH; ++oh) {
            for (int ow = 0; ow < outW; ++ow) {
                double * dst = columns + (static_cast<long>(n) * spatial + oh * outW + ow) * patch;
                int row = 0;
                for (int c = 0; c < channels; ++c) {
                    for (int kh = 0; kh < kernel; ++kh) {
                        for (int kw = 0; kw < kernel; ++kw, ++row) {
                            const int ih = oh * stride + kh - pad;
                            const int iw = ow * stride + kw - pad;
                            if (ih >= 0 && ih < height && iw >= 0 && iw < width) {
                                dst[row] = src[(c * height + ih) * width + iw];
                            } else {
                                dst[row] = 0.0;
                            }
                        }
                    }
                }
            }
        }
    }
}

// inputs: columns (K*K*C, N*Hout*Wout), height, width, channels, kernel, stride, padding, image (C*H*W, N)
void algebra_col2im(MEMORY * inputs, MEMORY * /*outputs*/) {
    init();

    const int height = static_cast<int>(inputs[1].memory[0]);
    const int width = static_cast<int>(inputs[2].memory[0]);
    const int channels = static_cast<int>(inputs[3].memory[0]);
    const int kernel = static_cast<int>(inputs[4].memory[0]);
    const int stride = static_cast<int>(inputs[5].memory[0]);
    const int pad = static_cast<int>(inputs[6].memory[0]);
    const int outH = convSpatial(height, kernel, stride, pad);
    const int outW = convSpatial(width, kernel, stride, pad);
    const int batch = inputs[7].cols;
    const int imageSize = channels * height * width;
    const int spatial = outH * outW;
    const int patch = kernel * kernel * channels;

    if (!convArgs(height, width, channels, kernel, stride, outH, outW) ||
        inputs[7].rows != imageSize || inputs[0].rows != patch || inputs[0].cols != batch * spatial) {
        std::cerr << "algebra_col2im: dimension error" << std::endl;
        return;
    }

    const double * columns = inputs[0].memory;
    double * image = inputs[7].memory;

    #pragma omp parallel for schedule(static)
    for (int n = 0; n < batch; ++n) {
        double * dst = image + static_cast<long>(n) * imageSize;
        std::fill(dst, dst + imageSize, 0.0);
        for (int oh = 0; oh < outH; ++oh) {
            for (int ow = 0; ow < outW; ++ow) {
                const double * src = columns + (static_cast<long>(n) * spatial + oh * outW + ow) * patch;
                int row = 0;
                for (int c = 0; c < channels; ++c) {
                    for (int kh = 0; kh < kernel; ++kh) {
                        for (int kw = 0; kw < kernel; ++kw, ++row) {
                            const int ih = oh * stride + kh - pad;
                            const int iw = ow * stride + kw - pad;
                            if (ih >= 0 && ih < height && iw >= 0 && iw < width) {
                                dst[(c * height + ih) * width + iw] += src[row];
                            }
                        }
                    }
                }
            }
        }
    }
}

// inputs: patches (F, N*S), spatial, packed (F*S, N)
void algebra_conv_pack(MEMORY * inputs, MEMORY * /*outputs*/) {
    init();

    const int filters = inputs[0].rows;
    const int spatial = static_cast<int>(inputs[1].memory[0]);
    const int covered = inputs[0].cols;
    const int batch = spatial > 0 ? covered / spatial : 0;
    if (spatial < 1 || filters < 1 || batch < 1 || batch * spatial != covered ||
        inputs[2].rows != filters * spatial || inputs[2].cols != batch) {
        std::cerr << "algebra_conv_pack: dimension error" << std::endl;
        return;
    }

    const double * patches = inputs[0].memory;
    double * packed = inputs[2].memory;
    const int span = filters * spatial;

    #pragma omp parallel for schedule(static)
    for (int n = 0; n < batch; ++n) {
        for (int s = 0; s < spatial; ++s) {
            const double * src = patches + (static_cast<long>(n) * spatial + s) * filters;
            double * dst = packed + static_cast<long>(n) * span;
            for (int f = 0; f < filters; ++f) {
                dst[f * spatial + s] = src[f];
            }
        }
    }
}

// inputs: packed (F*S, N), spatial, patches (F, N*S)
void algebra_conv_unpack(MEMORY * inputs, MEMORY * /*outputs*/) {
    init();

    const int spatial = static_cast<int>(inputs[1].memory[0]);
    const int batch = inputs[0].cols;
    const int span = inputs[0].rows;
    const int filters = inputs[2].rows;
    if (spatial < 1 || filters < 1 || batch < 1 || span != filters * spatial ||
        inputs[2].cols != batch * spatial) {
        std::cerr << "algebra_conv_unpack: dimension error" << std::endl;
        return;
    }

    const double * packed = inputs[0].memory;
    double * patches = inputs[2].memory;

    #pragma omp parallel for schedule(static)
    for (int n = 0; n < batch; ++n) {
        const double * src = packed + static_cast<long>(n) * span;
        for (int s = 0; s < spatial; ++s) {
            double * dst = patches + (static_cast<long>(n) * spatial + s) * filters;
            for (int f = 0; f < filters; ++f) {
                dst[f] = src[f * spatial + s];
            }
        }
    }
}

// inputs: source, destination, column offset. Copies source into destination columns.
void algebra_copy_columns(MEMORY * inputs, MEMORY * /*outputs*/) {
    init();

    const int rows = inputs[0].rows;
    const int cols = inputs[0].cols;
    const int offset = static_cast<int>(inputs[2].memory[0]);
    if (rows != inputs[1].rows || rows < 0 || cols < 0 || offset < 0 || offset + cols > inputs[1].cols) {
        std::cerr << "algebra_copy_columns: dimension error" << std::endl;
        return;
    }
    if (rows == 0 || cols == 0) {
        return;
    }
    std::memcpy(
        inputs[1].memory + static_cast<long>(offset) * rows,
        inputs[0].memory,
        static_cast<size_t>(rows) * static_cast<size_t>(cols) * sizeof(double)
    );
}
