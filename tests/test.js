// Task 2 – test table.  Run: node tests/test.js
const { getShippingCharge } = require("../src/parcelrate");

const tests = [
  { id: 1, desc: "Exact boundary 0.5 kg", args: [0.5, "LOCAL"], expected: 40 },
  { id: 2, desc: "Just over 0.5 kg", args: [0.6, "LOCAL"], expected: 60 },
  { id: 3, desc: "Exact boundary 1.0 kg", args: [1.0, "STATE"], expected: 90 },
  { id: 4, desc: "Just over 1.0 kg", args: [1.1, "STATE"], expected: 120 },
  { id: 5, desc: "Express service", args: [1.2, "NATIONAL", null, true], expected: 270 },
  { id: 6, desc: "Volumetric weight higher", args: [0.8, "LOCAL", { l: 40, b: 30, h: 20 }], expected: 220 },
  { id: 7, desc: "Unknown zone", args: [1.0, "INTERNATIONAL"], expected: "Error" },
  { id: 8, desc: "Negative weight", args: [-2, "LOCAL"], expected: "Error" },
];

const rows = tests.map((t) => {
  let actual;
  try {
    actual = getShippingCharge(...t.args);
  } catch (err) {
    actual = "Error";
  }
  return {
    Case: t.desc,
    Input: JSON.stringify(t.args),
    Expected: t.expected,
    Actual: actual,
    Result: actual === t.expected ? "PASS" : "FAIL",
  };
});

console.table(rows);
