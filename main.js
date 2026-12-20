const readline = require("readline");
const { validateCount, buildGrid, formatGrid } = require("./prime");

function printTable(count) {
  const grid = buildGrid(count);
  const primes = grid[0].slice(1);

  console.log(`First ${primes.length} prime numbers: ${primes.join(", ")}`);
  console.log(formatGrid(grid));
}

function promptForCount() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question("Enter N (a whole number at least 1): ", (answer) => {
    rl.close();

    try {
      printTable(validateCount(answer));
    } catch (error) {
      console.error(`Error: ${error.message}`);
      process.exitCode = 1;
    }
  });
}

if (require.main === module) {
  const argument = process.argv[2];

  if (argument === undefined) {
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
