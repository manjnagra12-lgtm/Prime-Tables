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
  function validateCount(value) {
    const count = Number(value);

    if (!Number.isInteger(count) || count < 1) {
      throw new RangeError("N must be a whole number greater than or equal to 1.");
    }

    return count;
  }

  function generatePrimes(count) {
    count = validateCount(count);

    if (count === 1) {
      return [2];
    }

    let upperBound = 16;

    while (upperBound < 1000000) {
      upperBound = Math.max(upperBound, Math.ceil(
        count * (Math.log(count) + Math.log(Math.log(count)))
      ));

      const sieve = new Uint8Array(upperBound + 1);
      const primes = [];

      for (let candidate = 2; candidate <= upperBound; candidate++) {
        if (sieve[candidate] === 0) {
          primes.push(candidate);

          if (primes.length === count) {
            return primes;
          }

          for (let multiple = candidate * candidate; multiple <= upperBound; multiple += candidate) {
            sieve[multiple] = 1;
          }
        }
      }

      upperBound *= 2;
    }

    throw new RangeError("Unable to generate the requested number of primes.");
  }

  function buildGrid(count) {
    count = validateCount(count);
    const primes = generatePrimes(count);
    const grid = [new Array(count + 1).fill(null)];

    primes.forEach((prime, index) => {
      grid[0][index + 1] = prime;
      grid[index + 1] = [prime];

      for (let column = 0; column < count; column++) {
        grid[index + 1].push(prime * primes[column]);
      }
    });

    return grid;
  }

  function formatGrid(grid) {
    if (!Array.isArray(grid) || grid.length === 0) {
      throw new TypeError("Grid must be a non-empty array.");
    }

    const widths = [];

    grid.forEach((row) => {
      row.forEach((value, columnIndex) => {
        const width = value === null ? 0 : String(value).length;
        widths[columnIndex] = Math.max(widths[columnIndex] || 0, width);
      });
    });

    return grid.map((row) => {
      const cells = row.map((value, columnIndex) => {
        const text = value === null ? "" : String(value);
        return text.padStart(widths[columnIndex]);
      });
      return `| ${cells.join(" | ")} |`;
    }).join("\n");
  }

  return {
    validateCount,
    generatePrimes,
    buildGrid,
    formatGrid
  };
});
