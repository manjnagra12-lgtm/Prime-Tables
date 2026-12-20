const test = require("node:test");
const assert = require("node:assert/strict");
const {
  validateCount,
  generatePrimes,
  buildGrid,
  formatGrid
} = require("../prime");

// Verify both string and number input are normalized successfully.
test("validateCount accepts whole numbers at least one", () => {
  assert.equal(validateCount("10"), 10);
  assert.equal(validateCount(1), 1);
});

// Reject zero, negatives, decimals, non-numeric strings, empty text, and null.
test("validateCount rejects invalid input", () => {
  for (const value of [0, -1, 1.5, "abc", "", null]) {
    assert.throws(() => validateCount(value), RangeError);
  }
});

// Check the basic first-three-primes result.
test("generatePrimes returns the first three primes", () => {
  assert.deepEqual(generatePrimes(3), [2, 3, 5]);
});

// Check a useful, commonly expected list size.
test("generatePrimes returns the first ten primes", () => {
  assert.deepEqual(
    generatePrimes(10),
    [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
  );
});

// Stress the sieve with 10,000 results and verify its final prime.
test("generatePrimes efficiently handles 10,000 primes", () => {
  const primes = generatePrimes(10000);

  // 104729 is the 10,000th prime and verifies both count and final value.
  assert.equal(primes.length, 10000);
  assert.equal(primes[9999], 104729);
});

// Verify both headers and every product in the expected N=3 grid.
test("buildGrid produces an N+1 by N+1 table", () => {
  assert.deepEqual(buildGrid(3), [
    [null, 2, 3, 5],
    [2, 4, 6, 10],
    [3, 6, 9, 15],
    [5, 10, 15, 25]
  ]);
});

// Verify exact pipe formatting and right alignment for N=3.
test("formatGrid renders a pipe-separated table", () => {
  const formatted = formatGrid(buildGrid(3));

  assert.equal(
    formatted,
    "|   |  2 |  3 |  5 |\n| 2 |  4 |  6 | 10 |\n| 3 |  6 |  9 | 15 |\n| 5 | 10 | 15 | 25 |"
  );
});
