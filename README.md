# Prime-Tables

A JavaScript application that takes a whole number `N` and prints an `(N + 1) x (N + 1)` multiplication table for the first `N` prime numbers.

## Run from the console

Requires Node.js 18 or newer.

```powershell
npm start -- 3
```

Running without an argument prompts for `N`:

```powershell
npm start
```

Example output for `N = 3`:

```text
|   |  2 |  3 |  5 |
| 2 |  4 |  6 | 10 |
| 3 |  6 |  9 | 15 |
| 5 | 10 | 15 | 25 |
```

The browser version can be opened by opening `prime-tables.html` in a browser.

## Tests

```powershell
npm test
```

The tests cover input validation, prime generation, a 10,000-prime performance case, table construction, and formatting.

## What I am pleased with

- I used Copilot to help research and implement the sieve of Eratosthenes. I chose this approach because it efficiently marks composite numbers by finding and removing multiples of discovered primes, rather than repeatedly dividing every candidate number. This made the prime generation performant for the required table sizes while keeping the algorithm readable.
- Input, prime generation, grid construction, and formatting are separate functions, making each part easy to test and maintain.
- The algorithm module can run in both Node.js and the browser.
- Invalid input is handled clearly, and the table formatting adapts to larger numbers.

## With more time

- Add an interactive input with replay and export controls to the browser page.
- Cache repeated calculations and show progress for very large requests.
- Add benchmarks and property-based tests across more input sizes.
- Improve accessibility and responsive presentation for very large tables.
