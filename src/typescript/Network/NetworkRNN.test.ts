/**
 * Bug Condition Exploration Test for NetworkRNN.sample() method
 * 
 * **Validates: Requirements 1.1, 2.1**
 * 
 * CRITICAL: This test is EXPECTED TO FAIL on unfixed code.
 * Failure confirms the bug exists: TypeError: p.maxCoeff is not a function
 * 
 * This test encodes the expected behavior - it will validate the fix when it passes.
 */

import { DatasetVocabulary } from '../Dataset/DatasetVocabulary';
import { NetworkBuilderRNN } from './Builder/NetworkBuilderRNN';
import { RNNLayer } from './Layer';
import { NetworkRNN } from './NetworkRNN';
import { CalcMatrix2D } from '../Math';
import fc from 'fast-check';

describe('NetworkRNN.sample() - Bug Condition Exploration', () => {
  /**
   * Helper function to create a minimal trained RNN network for testing
   * Returns a network with initialized random weights (ready to sample)
   */
  function createMinimalTrainedRNN(vocabSize: number, hiddenSize: number): NetworkRNN {
    // Use NetworkBuilderRNN to properly create the network
    const builder = new NetworkBuilderRNN([vocabSize]);
    
    // Create a single RNN layer with the specified hidden size
    // @ts-ignore - createLayer expects a constructor reference
    builder.createLayer(RNNLayer, (layer: RNNLayer) => {
      layer.setSize(hiddenSize);
    });
    
    // Get the configured network with initialized random weights
    const network = builder.getNetwork() as NetworkRNN;
    
    return network;
  }

  /**
   * Helper function to create a minimal vocabulary dataset
   */
  function createMinimalVocabulary(text: string): DatasetVocabulary {
    // DatasetVocabulary requires a string input containing all characters
    return new DatasetVocabulary(text);
  }

  /**
   * Property 1: Bug Condition - RNN Sample Method Runtime Error
   * 
   * This property tests that sample() executes without throwing TypeError
   * for any valid maxSize value with a trained network and vocabulary.
   * 
   * EXPECTED OUTCOME ON UNFIXED CODE: Test FAILS with TypeError: p.maxCoeff is not a function
   * This failure is CORRECT - it proves the bug exists.
   * 
   * EXPECTED OUTCOME ON FIXED CODE: Test PASSES - sample() completes without errors
   */
  describe('Property 1: Bug Condition - RNN Sample Method Runtime Error', () => {
    test('should execute sample() without TypeError for maxSize=1', () => {
      // Arrange: Create minimal trained RNN
      const text = 'abcde';
      const vocabSize = 5;
      const hiddenSize = 10;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const vocabulary = createMinimalVocabulary(text);
      
      // Act & Assert: Call sample() - should not throw TypeError
      expect(() => {
        const result = network.sample(vocabulary, 1);
        expect(typeof result).toBe('string');
      }).not.toThrow(TypeError);
    });

    test('should execute sample() without TypeError for maxSize=10', () => {
      // Arrange
      const text = 'abcde';
      const vocabSize = 5;
      const hiddenSize = 10;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const vocabulary = createMinimalVocabulary(text);
      
      // Act & Assert
      expect(() => {
        const result = network.sample(vocabulary, 10);
        expect(typeof result).toBe('string');
        expect(result.length).toBeLessThanOrEqual(10);
      }).not.toThrow(TypeError);
    });

    test('should execute sample() without TypeError for maxSize=50 (default)', () => {
      // Arrange
      const text = 'abcde';
      const vocabSize = 5;
      const hiddenSize = 10;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const vocabulary = createMinimalVocabulary(text);
      
      // Act & Assert
      expect(() => {
        const result = network.sample(vocabulary, 50);
        expect(typeof result).toBe('string');
        expect(result.length).toBeLessThanOrEqual(50);
      }).not.toThrow(TypeError);
    });

    test('should execute sample() without TypeError for maxSize=500 (large)', () => {
      // Arrange
      const text = 'abcde';
      const vocabSize = 5;
      const hiddenSize = 10;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const vocabulary = createMinimalVocabulary(text);
      
      // Act & Assert
      expect(() => {
        const result = network.sample(vocabulary, 500);
        expect(typeof result).toBe('string');
        expect(result.length).toBeLessThanOrEqual(500);
      }).not.toThrow(TypeError);
    });

    /**
     * Property-Based Test: sample() should work for any valid maxSize
     * 
     * This test uses fast-check to generate many test cases with different maxSize values.
     * It verifies that sample() completes without throwing TypeError for any valid input.
     */
    test('property: sample() should not throw TypeError for any valid maxSize', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 1, max: 100 }), // Generate maxSize from 1 to 100
          (maxSize) => {
            // Arrange
            const text = 'abcdefghij';
            const vocabSize = 10;
            const hiddenSize = 15;
            
            const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
            const vocabulary = createMinimalVocabulary(text);
            
            // Act
            const result = network.sample(vocabulary, maxSize);
            
            // Assert
            expect(typeof result).toBe('string');
            expect(result.length).toBeLessThanOrEqual(maxSize);
            
            // All characters should be from the vocabulary
            const chars = vocabulary.getChars();
            for (const char of result) {
              expect(chars).toContain(char);
            }
          }
        ),
        { numRuns: 20 } // Run 20 test cases with different maxSize values
      );
    });
  });
});

/**
 * Preservation Property Tests for NetworkRNN
 * 
 * **Validates: Requirements 3.1, 3.2, 3.3, 3.4, 3.5, 3.6**
 * 
 * CRITICAL: These tests should PASS on UNFIXED code.
 * They establish a baseline of current behavior that must be preserved after the fix.
 * 
 * These tests follow the observation-first methodology:
 * 1. Observe behavior on UNFIXED code
 * 2. Record the actual behavior patterns
 * 3. Write tests that capture those patterns
 * 4. Verify tests PASS on unfixed code
 * 5. After fix, verify tests still PASS (preservation confirmed)
 */
describe('NetworkRNN Preservation Properties', () => {
  /**
   * Helper function to create a minimal trained RNN network for testing
   */
  function createMinimalTrainedRNN(vocabSize: number, hiddenSize: number): NetworkRNN {
    const builder = new NetworkBuilderRNN([vocabSize]);
    
    // @ts-ignore - createLayer expects a constructor reference
    builder.createLayer(RNNLayer, (layer: RNNLayer) => {
      layer.setSize(hiddenSize);
    });
    
    const network = builder.getNetwork() as NetworkRNN;
    return network;
  }

  /**
   * Helper function to create a minimal vocabulary dataset
   */
  function createMinimalVocabulary(text: string): DatasetVocabulary {
    return new DatasetVocabulary(text);
  }

  /**
   * Helper function to create input sequence as array of one-hot encoded vectors
   */
  function createInputSequence(vocabulary: DatasetVocabulary, text: string): Array<any> {
    const chars = vocabulary.getChars();
    const charIndices = vocabulary.getCharIndices();
    const vocabSize = chars.length;
    
    const sequence: Array<any> = [];
    for (const char of text.toLowerCase()) {
      const oneHot = new Array(vocabSize).fill(0);
      const idx = charIndices[char];
      if (idx !== undefined) {
        oneHot[idx] = 1;
      }
      // Create CalcMatrix2D column vector
      const vector = new CalcMatrix2D(vocabSize, 1).allocate().set(oneHot);
      sequence.push(vector);
    }
    
    return sequence;
  }

  /**
   * Property 2.1: Forward Propagation Preservation
   * 
   * Forward propagation must continue to work exactly as before the fix.
   * This test observes that forward() produces valid output with correct dimensions.
   * 
   * EXPECTED OUTCOME: Test PASSES on unfixed code (establishes baseline)
   */
  describe('Property 2.1: Forward Propagation Preservation', () => {
    test('forward() should produce valid output for single character input', () => {
      // Arrange
      const text = 'abc';
      const vocabSize = 3;
      const hiddenSize = 5;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const vocabulary = createMinimalVocabulary(text);
      const inputSequence = createInputSequence(vocabulary, 'a');
      
      // Act
      const output = network.forward(inputSequence);
      
      // Assert - Observe baseline behavior
      expect(output).toBeDefined();
      expect(Array.isArray(output)).toBe(true);
      expect(output.length).toBe(1); // One output for one input
      expect(output[0]).toBeDefined();
      expect(output[0].rows()).toBe(vocabSize); // Output should be vocab-sized
      expect(output[0].cols()).toBe(1); // Column vector
    });

    test('forward() should produce valid output for multi-character input', () => {
      // Arrange
      const text = 'abcde';
      const vocabSize = 5;
      const hiddenSize = 10;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const vocabulary = createMinimalVocabulary(text);
      const inputSequence = createInputSequence(vocabulary, 'abc');
      
      // Act
      const output = network.forward(inputSequence);
      
      // Assert - Observe baseline behavior
      expect(output).toBeDefined();
      expect(Array.isArray(output)).toBe(true);
      expect(output.length).toBe(3); // Three outputs for three inputs
      
      // Each output should have correct dimensions
      output.forEach((out) => {
        expect(out).toBeDefined();
        expect(out.rows()).toBe(vocabSize);
        expect(out.cols()).toBe(1);
      });
    });

    test('property: forward() should work for various input lengths and network sizes', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 3, max: 10 }), // vocabSize
          fc.integer({ min: 5, max: 20 }), // hiddenSize
          fc.integer({ min: 1, max: 10 }), // sequenceLength
          (vocabSize, hiddenSize, sequenceLength) => {
            // Arrange
            const chars = 'abcdefghijklmnopqrstuvwxyz'.substring(0, vocabSize);
            const vocabulary = createMinimalVocabulary(chars);
            const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
            const inputText = chars.substring(0, Math.min(sequenceLength, vocabSize));
            const inputSequence = createInputSequence(vocabulary, inputText);
            
            // Act
            const output = network.forward(inputSequence);
            
            // Assert - Forward propagation should produce valid output
            expect(output).toBeDefined();
            expect(Array.isArray(output)).toBe(true);
            expect(output.length).toBe(inputText.length);
            
            // Each output should have correct dimensions
            output.forEach((out) => {
              expect(out.rows()).toBe(vocabSize);
              expect(out.cols()).toBe(1);
            });
          }
        ),
        { numRuns: 10 } // Run 10 test cases
      );
    });
  });

  /**
   * Property 2.2: Backward Propagation Preservation
   * 
   * Backward propagation must continue to work exactly as before the fix.
   * This test observes that backward() executes without errors.
   * 
   * EXPECTED OUTCOME: Test PASSES on unfixed code (establishes baseline)
   */
  describe('Property 2.2: Backward Propagation Preservation', () => {
    test('backward() should execute without errors for single character', () => {
      // Arrange
      const text = 'abc';
      const vocabSize = 3;
      const hiddenSize = 5;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const vocabulary = createMinimalVocabulary(text);
      const inputSequence = createInputSequence(vocabulary, 'a');
      
      // Forward pass to populate caches
      const output = network.forward(inputSequence);
      
      // Create error signal (sigma) with same dimensions as output
      const sigma = output.map((out) => {
        const errorVector = new CalcMatrix2D(out.rows(), out.cols()).allocate();
        const randomErrors = new Array(out.rows()).fill(0).map(() => Math.random() * 0.1);
        errorVector.set(randomErrors);
        return errorVector;
      });
      
      // Act & Assert - Should not throw
      expect(() => {
        network.backward(inputSequence, sigma, 0);
      }).not.toThrow();
    });

    test('backward() should execute without errors for multi-character sequence', () => {
      // Arrange
      const text = 'abcde';
      const vocabSize = 5;
      const hiddenSize = 10;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const vocabulary = createMinimalVocabulary(text);
      const inputSequence = createInputSequence(vocabulary, 'abc');
      
      // Forward pass
      const output = network.forward(inputSequence);
      
      // Create error signal
      const sigma = output.map((out) => {
        const errorVector = new CalcMatrix2D(out.rows(), out.cols()).allocate();
        const randomErrors = new Array(out.rows()).fill(0).map(() => Math.random() * 0.1);
        errorVector.set(randomErrors);
        return errorVector;
      });
      
      // Act & Assert
      expect(() => {
        network.backward(inputSequence, sigma, 0);
      }).not.toThrow();
    });

    test('property: backward() should work for various configurations', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 3, max: 8 }), // vocabSize
          fc.integer({ min: 5, max: 15 }), // hiddenSize
          fc.integer({ min: 1, max: 5 }), // sequenceLength
          (vocabSize, hiddenSize, sequenceLength) => {
            // Arrange
            const chars = 'abcdefghijklmnopqrstuvwxyz'.substring(0, vocabSize);
            const vocabulary = createMinimalVocabulary(chars);
            const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
            const inputText = chars.substring(0, Math.min(sequenceLength, vocabSize));
            const inputSequence = createInputSequence(vocabulary, inputText);
            
            // Forward pass
            const output = network.forward(inputSequence);
            
            // Create error signal
            const sigma = output.map((out) => {
              const errorVector = new CalcMatrix2D(out.rows(), out.cols()).allocate();
              const randomErrors = new Array(out.rows()).fill(0).map(() => Math.random() * 0.1);
              errorVector.set(randomErrors);
              return errorVector;
            });
            
            // Act & Assert - Backward should execute without errors
            expect(() => {
              network.backward(inputSequence, sigma, 0);
            }).not.toThrow();
          }
        ),
        { numRuns: 10 }
      );
    });
  });

  /**
   * Property 2.3: Weight Saving Preservation
   * 
   * Weight saving via save() must continue to work exactly as before the fix.
   * This test observes that save() produces valid JSON with correct structure.
   * 
   * EXPECTED OUTCOME: Test PASSES on unfixed code (establishes baseline)
   */
  describe('Property 2.3: Weight Saving Preservation', () => {
    test('save() should produce valid JSON with correct structure', async () => {
      // Arrange
      const text = 'abc';
      const vocabSize = 3;
      const hiddenSize = 5;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const tempPath = '/tmp/test-network-rnn-save.json';
      
      // Act
      const result = await network.save(tempPath);
      
      // Assert - Observe baseline behavior
      expect(result).toBeDefined();
      expect(typeof result).toBe('string');
      
      // Parse JSON to verify structure
      const parsed = JSON.parse(result);
      expect(parsed).toBeDefined();
      expect(parsed.dimensions).toBeDefined();
      expect(parsed.layers).toBeDefined();
      expect(Array.isArray(parsed.layers)).toBe(true);
      expect(parsed.layers.length).toBe(1);
      
      // Verify layer structure
      const layer = parsed.layers[0];
      expect(layer.type).toBe('rnn');
      expect(layer.size).toBe(hiddenSize);
      expect(layer.weights).toBeDefined();
      expect(layer.weights.Wax).toBeDefined();
      expect(layer.weights.Waa).toBeDefined();
      expect(layer.weights.Wya).toBeDefined();
      expect(layer.weights.ba).toBeDefined();
      expect(layer.weights.by).toBeDefined();
      
      // Each weight should have data, rows, and cols
      ['Wax', 'Waa', 'Wya', 'ba', 'by'].forEach((weightName) => {
        const weight = layer.weights[weightName];
        expect(weight.data).toBeDefined();
        expect(Array.isArray(weight.data)).toBe(true);
        expect(typeof weight.rows).toBe('number');
        expect(typeof weight.cols).toBe('number');
      });
      
      // Cleanup
      const fs = require('fs');
      if (fs.existsSync(tempPath)) {
        fs.unlinkSync(tempPath);
      }
    });

    test('property: save() should work for various network configurations', async () => {
      await fc.assert(
        fc.asyncProperty(
          fc.integer({ min: 3, max: 10 }), // vocabSize
          fc.integer({ min: 5, max: 20 }), // hiddenSize
          async (vocabSize, hiddenSize) => {
            // Arrange
            const chars = 'abcdefghijklmnopqrstuvwxyz'.substring(0, vocabSize);
            const vocabulary = createMinimalVocabulary(chars);
            const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
            const tempPath = `/tmp/test-network-rnn-save-${vocabSize}-${hiddenSize}.json`;
            
            // Act
            const result = await network.save(tempPath);
            
            // Assert - Save should produce valid JSON
            expect(result).toBeDefined();
            const parsed = JSON.parse(result);
            expect(parsed.layers).toBeDefined();
            expect(parsed.layers.length).toBe(1);
            expect(parsed.layers[0].size).toBe(hiddenSize);
            
            // Cleanup
            const fs = require('fs');
            if (fs.existsSync(tempPath)) {
              fs.unlinkSync(tempPath);
            }
          }
        ),
        { numRuns: 5 }
      );
    });
  });

  /**
   * Property 2.4: Training Operation Preservation
   * 
   * Training operations (forward + backward + weight updates) must continue
   * to work exactly as before the fix.
   * 
   * This test observes that weights remain structurally consistent after training iteration.
   * 
   * EXPECTED OUTCOME: Test PASSES on unfixed code (establishes baseline)
   */
  describe('Property 2.4: Training Operation Preservation', () => {
    test('training iteration should maintain weight structure', () => {
      // Arrange
      const text = 'abc';
      const vocabSize = 3;
      const hiddenSize = 5;
      
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      const vocabulary = createMinimalVocabulary(text);
      const inputSequence = createInputSequence(vocabulary, 'ab');
      
      // Record initial weights
      const layer = network.getLayers()[0] as RNNLayer;
      const initialWax = [...layer.Wax.get()];
      
      // Act - Perform one training iteration
      const output = network.forward(inputSequence);
      
      const sigma = output.map((out) => {
        const errorVector = new CalcMatrix2D(out.rows(), out.cols()).allocate();
        const randomErrors = new Array(out.rows()).fill(0).map(() => Math.random() * 0.1);
        errorVector.set(randomErrors);
        return errorVector;
      });
      
      network.backward(inputSequence, sigma, 0);
      
      // Assert - Weights should remain consistent (backward doesn't update weights directly)
      // This establishes that the backward pass completes correctly
      const afterWax = [...layer.Wax.get()];
      
      // Weights should still be defined and have same structure
      expect(afterWax).toBeDefined();
      expect(afterWax.length).toBe(initialWax.length);
    });

    test('property: training should work for various configurations', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 3, max: 8 }), // vocabSize
          fc.integer({ min: 5, max: 15 }), // hiddenSize
          (vocabSize, hiddenSize) => {
            // Arrange
            const chars = 'abcdefghijklmnopqrstuvwxyz'.substring(0, vocabSize);
            const vocabulary = createMinimalVocabulary(chars);
            const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
            const inputText = chars.substring(0, Math.min(3, vocabSize));
            const inputSequence = createInputSequence(vocabulary, inputText);
            
            // Act - Training iteration
            const output = network.forward(inputSequence);
            
            const sigma = output.map((out) => {
              const errorVector = new CalcMatrix2D(out.rows(), out.cols()).allocate();
              const randomErrors = new Array(out.rows()).fill(0).map(() => Math.random() * 0.1);
              errorVector.set(randomErrors);
              return errorVector;
            });
            
            // Assert - Training iteration should complete without errors
            expect(() => {
              network.backward(inputSequence, sigma, 0);
            }).not.toThrow();
          }
        ),
        { numRuns: 10 }
      );
    });
  });

  /**
   * Property 2.5: maxSize Parameter Preservation
   * 
   * Note: Since sample() is currently broken on unfixed code, we cannot test
   * the maxSize parameter directly. This test is a placeholder that will be
   * validated after the fix is implemented.
   * 
   * EXPECTED OUTCOME: Test is skipped on unfixed code (sample() throws error)
   */
  describe('Property 2.5: maxSize Parameter Preservation', () => {
    test.skip('maxSize parameter should be preserved after fix', () => {
      // This test will be enabled after the fix
      // It will verify that maxSize parameter continues to work as expected
    });
  });

  /**
   * Property 2.6: Random Initialization Preservation
   * 
   * Random initialization of hidden state must remain unchanged.
   * 
   * Note: Since sample() is currently broken on unfixed code, we test that
   * the network initializes correctly with random weights.
   * 
   * EXPECTED OUTCOME: Test PASSES on unfixed code (establishes baseline)
   */
  describe('Property 2.6: Random Initialization Preservation', () => {
    test('network should initialize with random weights', () => {
      // Arrange & Act
      const vocabSize = 5;
      const hiddenSize = 10;
      const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
      
      // Assert - Weights should be initialized and non-zero
      const layer = network.getLayers()[0] as RNNLayer;
      
      expect(layer.Wax).toBeDefined();
      expect(layer.Waa).toBeDefined();
      expect(layer.Wya).toBeDefined();
      
      const waxData = layer.Wax.get();
      const waaData = layer.Waa.get();
      const wyaData = layer.Wya.get();
      
      // Check that weights are not all zeros (random initialization)
      const waxSum = waxData.reduce((sum, val) => sum + Math.abs(val), 0);
      const waaSum = waaData.reduce((sum, val) => sum + Math.abs(val), 0);
      const wyaSum = wyaData.reduce((sum, val) => sum + Math.abs(val), 0);
      
      expect(waxSum).toBeGreaterThan(0);
      expect(waaSum).toBeGreaterThan(0);
      expect(wyaSum).toBeGreaterThan(0);
    });

    test('property: random initialization should work for various configurations', () => {
      fc.assert(
        fc.property(
          fc.integer({ min: 3, max: 15 }), // vocabSize
          fc.integer({ min: 5, max: 25 }), // hiddenSize
          (vocabSize, hiddenSize) => {
            // Act
            const network = createMinimalTrainedRNN(vocabSize, hiddenSize);
            const layer = network.getLayers()[0] as RNNLayer;
            
            // Assert - All weights should be initialized
            expect(layer.Wax).toBeDefined();
            expect(layer.Waa).toBeDefined();
            expect(layer.Wya).toBeDefined();
            expect(layer.ba).toBeDefined();
            expect(layer.by).toBeDefined();
            
            // Weights should have correct dimensions
            expect(layer.Wax.rows()).toBe(hiddenSize);
            expect(layer.Wax.cols()).toBe(vocabSize);
            expect(layer.Waa.rows()).toBe(hiddenSize);
            expect(layer.Waa.cols()).toBe(hiddenSize);
            expect(layer.Wya.rows()).toBe(vocabSize);
            expect(layer.Wya.cols()).toBe(hiddenSize);
          }
        ),
        { numRuns: 10 }
      );
    });
  });
});
