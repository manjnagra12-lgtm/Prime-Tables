const readline = require("readline");
const { validateCount, buildGrid, formatGrid } = require("./prime");

/**
 * Print the prime list and multiplication table to standard output.
 * @param {number} count The number of primes to include.
 * @returns {void}
 */
function printTable(count) {
  const grid = buildGrid(count);
  const primes = grid[0].slice(1);

  // The first row of the grid also contains the primes used as labels.
  console.log(`First ${primes.length} prime numbers: ${primes.join(", ")}`);
  console.log(formatGrid(grid));
}

/**
 * Prompt for a count interactively and print the table when supplied.
 * @returns {void}
 */
function promptForCount() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question("Enter N (a whole number at least 1): ", (answer) => {
    rl.close();

    try {
      // Convert and validate the user's text before calculation.
      printTable(validateCount(answer));
    } catch (error) {
      // Surface invalid input without displaying a stack trace.
      console.error(`Error: ${error.message}`);
      process.exitCode = 1;
    }
  });
}

// Run the CLI only when this file is executed, not when imported as a module.
if (require.main === module) {
  const argument = process.argv[2];

  if (argument === undefined) {
    // No positional argument: use interactive input.
    promptForCount();
  } else {
    try {
      printTable(validateCount(argument));
    } catch (error) {
      console.error(`Error: ${error.message}`);
      process.exitCode = 1;
    }
  }
}
