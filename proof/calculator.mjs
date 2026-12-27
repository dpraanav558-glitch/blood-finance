// A small calculator for the proofs. It reads a formula as a person would type it: numbers, + - x / ^ and brackets.
// It works with whole numbers only (BigInt), scaled by 10^60, so it keeps 60 decimals and never uses a double. The
// answer is rounded to 40 decimals, as a pocket calculator hides its last digits: 1 / 3 x 3 is 1 and not 0.999...
//
//   node calculator.mjs "1000000 x 0.0075 x 1.0938068977 / (1.0938068977 - 1)"

import { pathToFileURL } from "node:url";

const DECIMALS = 60;
export const ONE = 10n ** BigInt(DECIMALS);
const abs = (x) => (x < 0n ? -x : x);

/** "-12.5" as a whole number, scaled by 10^60. Commas between digits are skipped. */
export function parse(text) {
  const parts = /^(-?)(\d+)(?:\.(\d+))?$/.exec(text.replace(/(\d),(?=\d)/g, "$1"));
  if (!parts) throw new Error(`not a number: ${text}`);
  const x = BigInt(parts[2] + (parts[3] ?? "").padEnd(DECIMALS, "0"));
  return parts[1] ? -x : x;
}

const multiply = (a, b) => (a * b) / ONE;
const divide = (a, b) => {
  if (b === 0n) throw new Error("a division by 0");
  return (a * ONE) / b;
};

function power(base, times) {
  let result = ONE;
  for (let n = times, square = base; n > 0; n = Math.floor(n / 2), square = multiply(square, square)) {
    if (n % 2) result = multiply(result, square);
  }
  return result;
}

/** The n-th root by Newton's rule. It starts at 1 + (x - 1) / n, which is never below the root, and only goes down. */
function root(x, n) {
  if (x === 0n || n === 1) return x;
  const count = BigInt(n);
  let guess = ONE + (x - ONE) / count + 1n;
  for (;;) {
    const next = ((count - 1n) * guess + divide(x, power(guess, n - 1))) / count;
    if (next >= guess) return guess;
    guess = next;
  }
}

/** The value of a formula, to 40 decimals. An error that starts with "words" means: this is no formula. */
export function evaluate(formula) {
  const tokens = formula.replace(/(\d),(?=\d)/g, "$1").match(/\d+(?:\.\d+)?|\S/g) ?? [];
  let at = 0;
  const expect = (token) => { if (tokens[at++] !== token) throw new Error(`words: ${formula}`); };
  const whole = () => {
    const n = Number(tokens[at++]);
    if (!Number.isSafeInteger(n)) throw new Error(`words: ${formula}`);
    return n;
  };
  const single = () => {
    if (tokens[at] === "-") { at += 1; return -raised(); }
    if (tokens[at] === "(") { at += 1; const x = sum(); expect(")"); return x; }
    if (!/^\d/.test(tokens[at] ?? "")) throw new Error(`words: ${formula}`);
    return parse(tokens[at++]);
  };
  const raised = () => {
    const base = single();
    if (tokens[at] !== "^") return base;
    at += 1;
    if (tokens[at] !== "(") return power(base, whole());
    at += 1;
    const up = whole(); expect("/"); const down = whole(); expect(")");
    return power(root(base, down), up);
  };
  const product = () => {
    let x = raised();
    while (tokens[at] === "x" || tokens[at] === "/") {
      x = tokens[at++] === "x" ? multiply(x, raised()) : divide(x, raised());
    }
    return x;
  };
  const sum = () => {
    let x = product();
    while (tokens[at] === "+" || tokens[at] === "-") x = tokens[at++] === "+" ? x + product() : x - product();
    return x;
  };
  const x = sum();
  if (at !== tokens.length) throw new Error(`words: ${formula}`);
  return round(x, 40);
}

/** Rounds to `places`: h half away from 0, e half to even, z half to 0, t cut off, a away from 0, c up, f down. */
export function round(x, places, how = "h") {
  const unit = 10n ** BigInt(DECIMALS - places);
  const size = abs(x), rest = size % unit, below = size / unit;
  const up = {
    h: 2n * rest >= unit, z: 2n * rest > unit, t: false, a: rest > 0n, c: rest > 0n && x > 0n, f: rest > 0n && x < 0n,
    e: 2n * rest > unit || (2n * rest === unit && below % 2n === 1n),
  }[how];
  const result = (up ? below + 1n : below) * unit;
  return x < 0n ? -result : result;
}

export function show(x, places) {
  const digits = abs(round(x, places)).toString().padStart(DECIMALS + 1, "0");
  const text = `${digits.slice(0, -DECIMALS)}.${digits.slice(-DECIMALS).slice(0, places)}`.replace(/\.$/, "");
  return x < 0n && /[1-9]/.test(text) ? `-${text}` : text;
}

if (process.argv[2] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(show(evaluate(process.argv[2]), 20));
}
