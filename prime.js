/*
 * Generates and formats prime multiplication tables.
 *
 * The implementation uses the UMD pattern so the same module works in Node.js
 * and directly in a browser.
 */
(function (root, factory) {
  const api = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.PrimeTables = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  /**
   * Normalize and validate a requested prime count.
   * @param {number|string} value The user-supplied count.
   * @returns {number} The validated positive integer.
   * @throws {RangeError} If value is not a positive whole number.
   */
  function validateCount(value) {
    const count = Number(value);

    // Number.isInteger rejects decimals, while count < 1 rejects zero and negatives.
    if (!Number.isInteger(count) || count < 1) {
      throw new RangeError("N must be a whole number greater than or equal to 1.");
    }

    return count;
  }

  /**
   * Generate the first count prime numbers with a sieve of Eratosthenes.
   * @param {number|string} count The number of primes to generate.
   * @returns {number[]} The ordered prime numbers.
   * @throws {RangeError} If count is invalid or cannot be generated safely.
   */
  function generatePrimes(count) {
    count = validateCount(count);

    // Handle the smallest case directly.
    if (count === 1) {
      return [2];
    }

    let upperBound = 16;

    while (upperBound < 1000000) {
      // Start with an estimate based on the prime-number theorem, then grow if needed.
      upperBound = Math.max(upperBound, Math.ceil(
        count * (Math.log(count) + Math.log(Math.log(count)))
      ));

      // Uint8Array is an efficient boolean representation: 0 is prime, 1 is composite.
      const sieve = new Uint8Array(upperBound + 1);
      const primes = [];

      for (let candidate = 2; candidate <= upperBound; candidate++) {
        // An unmarked candidate has not been struck out by an earlier prime.
        if (sieve[candidate] === 0) {
          primes.push(candidate);

          // Stop as soon as the requested quantity has been collected.
          if (primes.length === count) {
            return primes;
          }

          // Starting at the candidate squared avoids marking already-processed multiples.
          for (let multiple = candidate * candidate; multiple <= upperBound; multiple += candidate) {
            sieve[multiple] = 1;
          }
        }
      }

      upperBound *= 2;
    }

    // This guard prevents the search from growing without a practical upper limit.
    throw new RangeError("Unable to generate the requested number of primes.");
  }

  /**
   * Build an (N+1) by (N+1) multiplication grid.
   * @param {number|string} count The number of primes to include.
   * @returns {(number|null)[][]} The header row and multiplication rows.
   */
  function buildGrid(count) {
    count = validateCount(count);
    const primes = generatePrimes(count);

    // null represents the empty corner above the first row header.
    const grid = [new Array(count + 1).fill(null)];

    primes.forEach((prime, index) => {
      // Populate this prime across the top header and down the left header.
      grid[0][index + 1] = prime;
      grid[index + 1] = [prime];

      // Multiply the row prime by every column prime.
      for (let column = 0; column < count; column++) {
        grid[index + 1].push(prime * primes[column]);
      }
    });

    return grid;
  }

  /**
   * Format a grid as an aligned, pipe-separated text table.
   * @param {(number|null)[][]} grid The grid to format.
   * @returns {string} The formatted table.
   * @throws {TypeError} If grid is not a non-empty array.
   */
  function formatGrid(grid) {
    // Reject malformed input before accessing its rows.
    if (!Array.isArray(grid) || grid.length === 0) {
      throw new TypeError("Grid must be a non-empty array.");
    }

    const widths = [];

    // Calculate each column's widest value so every row aligns.
    grid.forEach((row) => {
      row.forEach((value, columnIndex) => {
        const width = value === null ? 0 : String(value).length;
        widths[columnIndex] = Math.max(widths[columnIndex] || 0, width);
      });
    });

    // Right-align and join cells with pipe delimiters.
    return grid.map((row) => {
      const cells = row.map((value, columnIndex) => {
        const text = value === null ? "" : String(value);
        return text.padStart(widths[columnIndex]);
      });
      return `| ${cells.join(" | ")} |`;
    }).join("\n");
  }

  // Export only the public API for Node.js and browser consumers.
  return {
    validateCount,
    generatePrimes,
    buildGrid,
    formatGrid
  };
});
