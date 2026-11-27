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

const {
  NetworkBuilder: { NetworkBuilderRNN },
  Layer: { RNNLayer },
  DatasetBuilder: { DatasetVocabularyBuilder },
  DatasetBuilderSource: { DatasetVocabularyBuilderSourceTextFile },
} = require("./dist/impulse-ml.dev.js");
const path = require("path");

console.log("=== Bug Condition Exploration Test for NetworkRNN.sample() ===\n");
console.log("CRITICAL: This test is EXPECTED TO FAIL on unfixed code.");
console.log("Failure confirms the bug exists: TypeError: p.maxCoeff is not a function\n");

/**
 * Test 1: Minimal sample() call with maxSize=1
 */
async function test1_sampleWithMaxSize1() {
  console.log("Test 1: sample() with maxSize=1");
  
  try {
    // Load the vocabulary from dinos.txt
    const inputDataset = await DatasetVocabularyBuilder.fromSource(
      DatasetVocabularyBuilderSourceTextFile.fromLocalFile(
        path.resolve(__dirname, "./data/dinos.txt")
      )
    );
    
    // Create a minimal RNN network
    const vocabSize = inputDataset.getVocabularySize();
    const hiddenSize = 10;
    
    const builder = new NetworkBuilderRNN([vocabSize]);
    builder.createLayer(RNNLayer, (layer) => {
      layer.setSize(hiddenSize);
    });
    const network = builder.getNetwork();
    
    // Act: Call sample() - this should throw TypeError on unfixed code
    const result = network.sample(inputDataset, 1);
    
    // Assert: If we get here, the test passed (no TypeError)
    console.log("✅ PASSED: sample() executed without TypeError");
    console.log(`   Generated: "${result}"`);
    console.log(`   Result type: ${typeof result}`);
    console.log(`   Result length: ${result.length}`);
    
  } catch (error) {
    // Expected to catch TypeError on unfixed code
    if (error instanceof TypeError && error.message.includes('maxCoeff')) {
      console.log("❌ FAILED (EXPECTED): Caught TypeError - confirms bug exists");
      console.log(`   Error: ${error.message}`);
      console.log(`   This is the EXPECTED outcome on unfixed code.`);
      return { failed: true, error: error.message };
    } else {
      console.log("❌ FAILED (UNEXPECTED): Caught unexpected error");
      console.log(`   Error: ${error.message}`);
      throw error;
    }
  }
  
  return { failed: false };
}

/**
 * Test 2: sample() call with maxSize=10
 */
async function test2_sampleWithMaxSize10() {
  console.log("\nTest 2: sample() with maxSize=10");
  
  try {
    const inputDataset = await DatasetVocabularyBuilder.fromSource(
      DatasetVocabularyBuilderSourceTextFile.fromLocalFile(
        path.resolve(__dirname, "./data/dinos.txt")
      )
    );
    
    const vocabSize = inputDataset.getVocabularySize();
    const hiddenSize = 10;
    
    const builder = new NetworkBuilderRNN([vocabSize]);
    builder.createLayer(RNNLayer, (layer) => {
      layer.setSize(hiddenSize);
    });
    const network = builder.getNetwork();
    
    const result = network.sample(inputDataset, 10);
    
    console.log("✅ PASSED: sample() executed without TypeError");
    console.log(`   Generated: "${result}"`);
    console.log(`   Result length: ${result.length} (max: 10)`);
    
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('maxCoeff')) {
      console.log("❌ FAILED (EXPECTED): Caught TypeError - confirms bug exists");
      console.log(`   Error: ${error.message}`);
      return { failed: true, error: error.message };
    } else {
      console.log("❌ FAILED (UNEXPECTED): Caught unexpected error");
      console.log(`   Error: ${error.message}`);
      throw error;
    }
  }
  
  return { failed: false };
}

/**
 * Test 3: sample() call with maxSize=50 (default)
 */
async function test3_sampleWithMaxSize50() {
  console.log("\nTest 3: sample() with maxSize=50 (default)");
  
  try {
    const inputDataset = await DatasetVocabularyBuilder.fromSource(
      DatasetVocabularyBuilderSourceTextFile.fromLocalFile(
        path.resolve(__dirname, "./data/dinos.txt")
      )
    );
    
    const vocabSize = inputDataset.getVocabularySize();
    const hiddenSize = 10;
    
    const builder = new NetworkBuilderRNN([vocabSize]);
    builder.createLayer(RNNLayer, (layer) => {
      layer.setSize(hiddenSize);
    });
    const network = builder.getNetwork();
    
    const result = network.sample(inputDataset, 50);
    
    console.log("✅ PASSED: sample() executed without TypeError");
    console.log(`   Generated: "${result}"`);
    console.log(`   Result length: ${result.length} (max: 50)`);
    
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('maxCoeff')) {
      console.log("❌ FAILED (EXPECTED): Caught TypeError - confirms bug exists");
      console.log(`   Error: ${error.message}`);
      return { failed: true, error: error.message };
    } else {
      console.log("❌ FAILED (UNEXPECTED): Caught unexpected error");
      console.log(`   Error: ${error.message}`);
      throw error;
    }
  }
  
  return { failed: false };
}

/**
 * Test 4: sample() call with maxSize=500 (large)
 */
async function test4_sampleWithMaxSize500() {
  console.log("\nTest 4: sample() with maxSize=500 (large)");
  
  try {
    const inputDataset = await DatasetVocabularyBuilder.fromSource(
      DatasetVocabularyBuilderSourceTextFile.fromLocalFile(
        path.resolve(__dirname, "./data/dinos.txt")
      )
    );
    
    const vocabSize = inputDataset.getVocabularySize();
    const hiddenSize = 10;
    
    const builder = new NetworkBuilderRNN([vocabSize]);
    builder.createLayer(RNNLayer, (layer) => {
      layer.setSize(hiddenSize);
    });
    const network = builder.getNetwork();
    
    const result = network.sample(inputDataset, 500);
    
    console.log("✅ PASSED: sample() executed without TypeError");
    console.log(`   Generated (first 100 chars): "${result.substring(0, 100)}..."`);
    console.log(`   Result length: ${result.length} (max: 500)`);
    
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('maxCoeff')) {
      console.log("❌ FAILED (EXPECTED): Caught TypeError - confirms bug exists");
      console.log(`   Error: ${error.message}`);
      return { failed: true, error: error.message };
    } else {
      console.log("❌ FAILED (UNEXPECTED): Caught unexpected error");
      console.log(`   Error: ${error.message}`);
      throw error;
    }
  }
  
  return { failed: false };
}

// Run all tests
async function runAllTests() {
  const results = [];
  
  results.push(await test1_sampleWithMaxSize1());
  results.push(await test2_sampleWithMaxSize10());
  results.push(await test3_sampleWithMaxSize50());
  results.push(await test4_sampleWithMaxSize500());
  
  console.log("\n=== Test Summary ===");
  const failedTests = results.filter(r => r.failed);
  
  if (failedTests.length > 0) {
    console.log(`\n${failedTests.length} test(s) FAILED with TypeError (EXPECTED on unfixed code)`);
    console.log("\nCounterexample identified:");
    console.log(`- Any call to network.sample(inputDataset, maxSize) throws:`);
    console.log(`  TypeError: ${failedTests[0].error}`);
    console.log("\nThis confirms the bug exists: p.maxCoeff is not a function");
    console.log("The bug occurs because p (CalcMatrix2D) doesn't have maxCoeff() as an instance method.");
  } else {
    console.log("\nAll tests PASSED - no TypeError detected");
    console.log("This indicates the bug has been FIXED.");
  }
}

runAllTests().catch(err => {
  console.error("\nFatal error:", err);
  process.exit(1);
});
