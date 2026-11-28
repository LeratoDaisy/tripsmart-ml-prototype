// TripSmart Machine Learning Prototype
// Sections 3 and 4: simple neuron prototype
//
// The neuron calculates a weighted sum and applies a step function.
// Output 1 = show the "Book soon — prices rising" banner.
// Output 0 = do not show the banner.

function neuron(inputs, weights, bias) {
  const weightedSum =
    inputs.reduce((sum, input, index) => sum + input * weights[index], 0) +
    bias;

  return {
    weightedSum,
    output: weightedSum >= 0 ? 1 : 0
  };
}

function runTests(title, weights, bias) {
  console.log("\n" + title);
  console.log("Weights:", weights, "Bias:", bias);

  const tests = [
    { inputs: [0, 0], expected: 0, label: "No holiday season, seats available" },
    { inputs: [1, 0], expected: 1, label: "Holiday season only" },
    { inputs: [0, 1], expected: 1, label: "Few seats left only" },
    { inputs: [1, 1], expected: 1, label: "Holiday season + few seats left" }
  ];

  for (const test of tests) {
    const result = neuron(test.inputs, weights, bias);
    console.log(
      test.label,
      "| inputs =", test.inputs,
      "| weighted sum =", result.weightedSum,
      "| output =", result.output,
      "| expected =", test.expected
    );
  }
}

// SECTION 3
// Weights [1, 1] and bias -0.5 mean:
// [0,0] -> -0.5 -> 0: banner OFF
// [1,0] ->  0.5 -> 1: banner ON
// [0,1] ->  0.5 -> 1: banner ON
// [1,1] ->  1.5 -> 1: banner ON
// The sum is larger when both inputs are 1.
runTests("SECTION 3: Original neuron", [1, 1], -0.5);

// SECTION 4
// Simulated learning outcome:
// Customers ignored the banner when only holiday season = 1.
// We change only the weights and bias.
// [1,0] -> -0.5 -> 0: banner OFF
// [0,1] ->  0.5 -> 1: banner ON
// [1,1] ->  0.5 -> 1: banner ON
//
// This makes the neuron depend on fewSeatsLeft.
runTests("SECTION 4: Adjusted neuron", [0, 1], -0.5);

// In real machine learning, we would not manually choose these final
// numbers. Training starts with initial weights/biases, compares predictions
// with labelled outcomes using a loss function, and repeatedly updates the
// parameters using optimisation methods such as gradient descent.
// The learned values should then be evaluated on data the model has not seen.
