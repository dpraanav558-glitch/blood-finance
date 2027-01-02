// A small calculator for the proofs. It reads a formula as a person would type it: numbers, + - x / ^ and brackets, and
// ln(...), e^(...) and N(...), the part of the normal distribution below a number.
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

// ln, e^ and the normal distribution are worked out with 100 decimals and handed back with 60. -----------------------
//   e^x     x is halved until it is below 2^-20, the series is added up, and the result is squared as often.
//   ln x    x is halved or doubled into 1 to 2, and ln x = k ln 2 + 2 atanh((x - 1) / (x + 1)).
//   N(x)    1/2 + n(x) (x + x^3/3 + x^5/(3x5) + ...), with n(x) = e^(-x^2/2) / (2 pi)^(1/2). All terms have one sign.
//           pi comes from Machin's formula. Beyond 21 the tail is below 10^-96, and N is 0 or 1.
const FINE = 100, W = 10n ** BigInt(FINE), DOWN = 10n ** BigInt(FINE - DECIMALS);
/** atanh x or atan x by its series; `turn` is 1 for atanh and -1 for atan. */
function arc(x, turn) {
  const square = (x * x) / W * BigInt(turn);
  let term = x, total = x;
  for (let n = 3n; term !== 0n; n += 2n) {
    term = (term * square) / W;
    total += term / n;
  }
  return total;
}
const LN2 = 2n * arc(W / 3n, 1);
const PI = 16n * arc(W / 5n, -1) - 4n * arc(W / 239n, -1);
function wholeSquareRoot(x) {
  let guess = 1n << BigInt(Math.ceil(x.toString(2).length / 2));
  for (;;) {
    const next = (guess + x / guess) >> 1n;
    if (next >= guess) return guess;
    guess = next;
  }
}
const ROOT_TWO_PI = wholeSquareRoot(2n * PI * W);
function fineExp(x) {
  if (x < 0n) return x < -300n * W ? 0n : (W * W) / fineExp(-x);
  if (x > 300n * W) throw new Error("e to more than 300");
  const halvings = BigInt((x / W).toString(2).length + 20), small = x >> halvings;
  let term = W, total = W;
  for (let n = 1n; term !== 0n; n += 1n) {
    term = (term * small) / W / n;
    total += term;
  }
  for (let k = 0n; k < halvings; k += 1n) total = (total * total) / W;
  return total;
}
function fineLn(x) {
  if (x <= 0n) throw new Error("no logarithm of 0 or less");
  let k = 0n, m = x;
  const far = BigInt(m.toString(2).length - W.toString(2).length);
  if (far > 0n) [m, k] = [m >> far, far];
  else if (far < 0n) [m, k] = [m << -far, far];
  while (m >= 2n * W) [m, k] = [m >> 1n, k + 1n];
  while (m < W) [m, k] = [m << 1n, k - 1n];
  return k * LN2 + 2n * arc(((m - W) * W) / (m + W), 1);
}
const known = new Map();
function fineNormal(x) {
  if (abs(x) > 21n * W) return x > 0n ? W : 0n;
  if (!known.has(x)) {
    const square = (x * x) / W;
    let term = x, total = x;
    for (let n = 3n; term !== 0n; n += 2n) {
      term = (term * square) / W / n;
      total += term;
    }
    // e^(x^2/2) is large, so all its digits are good, and the series is divided by it. e^(-x^2/2) would be small.
    const under = (fineExp(square / 2n) * ROOT_TWO_PI) / W;
    if (known.size > 10000) known.clear();
    known.set(x, W / 2n + (total * W) / under);
  }
  return known.get(x);
}
/** e^x, ln x and N(x) for numbers scaled by 10^60. */
export const exp = (x) => fineExp(x * DOWN) / DOWN;
export const ln = (x) => fineLn(x * DOWN) / DOWN;
export const normal = (x) => fineNormal(x * DOWN) / DOWN;
export const pi = PI / DOWN;

/** The value of a formula, to 40 decimals. An error that starts with "words" means: this is no formula. */
export function evaluate(formula) {
  const tokens = formula.replace(/(\d),(?=\d)/g, "$1").match(/\d+(?:\.\d+)?|ln|\S/g) ?? [];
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
    if ((tokens[at] === "ln" || tokens[at] === "N") && tokens[at + 1] === "(") {
      const f = tokens[at] === "ln" ? ln : normal;
      at += 1;
      return f(single());
    }
    if (tokens[at] === "e" && tokens[at + 1] === "^" && tokens[at + 2] === "(") {
      at += 2;
      return exp(single());
    }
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
