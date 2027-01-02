// Tools for the proofs of statistics, forecasts and tools.mjs: chances of Student's t and of F, the number below which a
// part of the normal distribution lies, the random numbers of the library, equations with exact fractions, and comparing
// whole tables. Nothing here comes from the code of the library. Each is worked out from its definition:
//
//   t and F     for whole degrees of freedom both are finite sums (Abramowitz and Stegun, 26.7.3 and 26.7.4, and the
//               steps of the incomplete beta function for a and b one higher). They are added up with 80 decimals.
//   quantile    a start with 9 digits, and one step of Halley with the 60-digit normal distribution of calculator.mjs.
//   SplitMix64  written from the words of the description, with BigInt. Known from the original program: with seed 0
//               the first number is 0xE220A8397B1DCDAF.
//   equations   the elimination of Gauss with exact fractions, so nothing is lost.
import * as fine from "./calculator.mjs";
import { Q, ask, catalogue } from "./kit.mjs";

// 80 decimals ---------------------------------------------------------------------------------------------------------
const ONE = 10n ** 80n;
const mul = (a, b) => (a * b) / ONE, div = (a, b) => (a * ONE) / b;
const whole = (n) => BigInt(n) * ONE;
const scaled = (x) => { x = Q(x); return (x.top * ONE) / x.bottom; };
const back = (n) => Q(n, ONE);
function wholeRoot(n) {
  if (n < 2n) return n;
  let g = 1n << BigInt((n.toString(2).length + 1) >> 1);
  for (;;) { const h = (g + n / g) >> 1n; if (h >= g) return g; g = h; }
}
const root = (a) => wholeRoot(a * ONE);
function atan(x) {
  let times = 1n;
  while (x > ONE / 1000n) { x = div(x, ONE + root(ONE + mul(x, x))); times *= 2n; }
  const square = mul(x, x);
  let term = x, total = 0n;
  for (let n = 1n; term !== 0n; n += 2n) { total += (n % 4n === 1n ? term : -term) / n; term = mul(term, square); }
  return total * times;
}
const PI = 4n * atan(ONE);

/** The part of Student's t between -t and t, for whole degrees of freedom. */
function inside(t, free) {
  const square = mul(t, t), below = whole(free) + square;
  const cos2 = div(whole(free), below), sin = div(t, root(below));
  let term, total;
  if (free % 2 === 0) {
    term = ONE; total = ONE;
    for (let k = 2; k <= free - 2; k += 2) { term = (mul(term, cos2) * BigInt(k - 1)) / BigInt(k); total += term; }
    return mul(sin, total);
  }
  const angle = atan(div(t, root(whole(free)))), cos = root(cos2);
  total = 0n; term = cos;
  if (free > 1) { total = cos; for (let k = 3; k <= free - 2; k += 2) { term = (mul(term, cos2) * BigInt(k - 1)) / BigInt(k); total += term; } }
  return div(2n * (angle + mul(sin, total)), PI);
}
/** The chance that a t with these degrees of freedom is at least as far from 0. `square` is t^2. */
export const tChance = (square, free) => back(ONE - inside(root(scaled(square)), free));
/** The density of t at a place, 80 decimals. */
function density(t, free) {
  // Gamma((n + 1) / 2) / (sqrt(n pi) Gamma(n / 2)): 1 / pi for 1, 1 / sqrt(8) for 2, and then two at a time.
  let c = free % 2 ? div(ONE, PI) : div(ONE, root(whole(8)));
  for (let n = free % 2 ? 1 : 2; n < free; n += 2) c = mul((c * BigInt(n + 1)) / BigInt(n), root(div(whole(n), whole(n + 2))));
  const bottom = ONE + mul(t, t) / BigInt(free);
  let p = ONE;
  for (let i = 0; i < free + 1; i++) p = mul(p, bottom);
  return div(c, root(p));
}
/** The t that has this part (a fraction from 0 to 1) between -t and t. */
export function tPlace(part, free) {
  const want = scaled(part);
  let high = ONE;
  while (inside(high, free) < want) high *= 2n;
  let low = 0n;
  for (let i = 0; i < 50; i++) { const mid = (low + high) / 2n; if (inside(mid, free) < want) low = mid; else high = mid; }
  let t = (low + high) / 2n;
  for (let i = 0; i < 3; i++) t -= div(inside(t, free) - want, 2n * density(t, free));
  return back(t);
}
/** The chance that an F with these degrees of freedom is at least this large: I_x(below / 2, above / 2). */
export function fChance(f, above, below) {
  const x = scaled(Q(below).div(Q(f).mul(above).add(below))), y = ONE - x;
  const half = (base, n) => { let p = n % 2 ? root(base) : ONE; for (let i = 0; i < n >> 1; i++) p = mul(p, base); return p; };
  const added = (base, first, other, times) => { // the sum of (other)_j / j! x base^j
    let term = ONE, total = 0n;
    for (let j = 0; j < times; j++) { total += term; term = (mul(term, base) * BigInt(first + 2 * j)) / BigInt(2 * (j + 1)); }
    return total;
  };
  if (above % 2 === 0) return back(mul(half(x, below), added(y, below, above, above / 2)));
  if (below % 2 === 0) return back(ONE - mul(half(y, above), added(x, above, below, below / 2)));
  if (y === 0n) return Q(1);
  let total = x === 0n ? 0n : div(2n * atan(root(div(x, y))), PI);
  let a = 1, b = 1, piece = div(mul(root(x), root(y)), PI); // x^a y^b / B(a, b), with a and b in halves
  while (a < below) { total -= (piece * 2n) / BigInt(a); piece = (mul(piece, x) * BigInt(a + b)) / BigInt(a); a += 2; }
  while (b < above) { total += (piece * 2n) / BigInt(b); piece = (mul(piece, y) * BigInt(a + b)) / BigInt(b); b += 2; }
  return back(total);
}

// The normal distribution, the other way round --------------------------------------------------------------------------
const A = [-3.969683028665376e1, 2.209460984245205e2, -2.759285104469687e2, 1.38357751867269e2, -3.066479806614716e1, 2.506628277459239];
const B = [-5.447609879822406e1, 1.615858368580409e2, -1.556989798598866e2, 6.680131188771972e1, -1.328068155288572e1];
const C = [-7.784894002430293e-3, -3.223964580411365e-1, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
const D = [7.784695709041462e-3, 3.224671290700398e-1, 2.445134137142996, 3.754408661907416];
function start(p) { // Acklam's rule, right to about 9 digits
  if (p > 0.5) return -start(1 - p);
  if (p < 0.02425) { const q = Math.sqrt(-2 * Math.log(p)); return (((((C[0] * q + C[1]) * q + C[2]) * q + C[3]) * q + C[4]) * q + C[5]) / ((((D[0] * q + D[1]) * q + D[2]) * q + D[3]) * q + 1); }
  const q = p - 0.5, r = q * q;
  return ((((((A[0] * r + A[1]) * r + A[2]) * r + A[3]) * r + A[4]) * r + A[5]) * q) / (((((B[0] * r + B[1]) * r + B[2]) * r + B[3]) * r + B[4]) * r + 1);
}
const F1 = fine.ONE, rootOfTwoPi = wholeRoot(2n * fine.pi * F1);
/** The number below which the part `p` (a fraction) of the normal distribution lies, right to about 20 places. */
export function normalPlace(p) {
  p = Q(p);
  const want = (p.top * F1) / p.bottom, near = Number(p.top) / Number(p.bottom);
  const x = BigInt(Math.round(start(near) * 1e15)) * (F1 / 10n ** 15n);
  const dense = (fine.exp(-(x * x) / F1 / 2n) * F1) / rootOfTwoPi;
  const d = ((fine.normal(x) - want) * F1) / dense;
  return Q(x - (d * F1) / (F1 + (x * d) / F1 / 2n), F1);
}

// Random numbers --------------------------------------------------------------------------------------------------------
const WORD = (1n << 64n) - 1n, MILLION2 = 10n ** 12n;
export class Draws {
  constructor(seed) { this.state = BigInt(seed); }
  /** The next whole number of 64 bits. */
  z() {
    this.state = (this.state + 0x9e3779b97f4a7c15n) & WORD;
    let z = this.state;
    z = ((z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n) & WORD;
    z = ((z ^ (z >> 27n)) * 0x94d049bb133111ebn) & WORD;
    return z ^ (z >> 31n);
  }
  /** The next u, between 0 and 1. */
  u() { return Q(2n * (this.z() % MILLION2) + 1n, 2n * MILLION2); }
}
if (new Draws(0).z() !== 0xe220a8397b1dcdafn) throw new Error("the generator of the proof is wrong");

// Equations -------------------------------------------------------------------------------------------------------------
/** Solves rows x unknowns = right with exact fractions; null when there is no single solution. `right` has rows of any width. */
export function solve(rows, right) {
  const n = rows.length, all = rows.map((r, i) => [...r.map((x) => Q(x)), ...right[i].map((x) => Q(x))]);
  for (let c = 0; c < n; c++) {
    const p = all.findIndex((r, i) => i >= c && r[c].sign !== 0);
    if (p < 0) return null;
    [all[c], all[p]] = [all[p], all[c]];
    for (let i = 0; i < n; i++) if (i !== c && all[i][c].sign !== 0) {
      const times = all[i][c].div(all[c][c]);
      for (let j = c; j < all[i].length; j++) all[i][j] = all[i][j].sub(times.mul(all[c][j]));
    }
  }
  return all.map((r, i) => r.slice(n).map((x) => x.div(r[i])));
}
/** The determinant by its definition with the first row (small ones), or by steps that stay whole (Bareiss). */
export function determinant(rows) {
  const n = rows.length, a = rows.map((r) => r.map((x) => Q(x)));
  let sign = 1, before = Q(1);
  for (let k = 0; k < n - 1; k++) {
    const p = a.findIndex((r, i) => i >= k && r[k].sign !== 0);
    if (p < 0) return Q(0);
    if (p !== k) { [a[k], a[p]] = [a[p], a[k]]; sign = -sign; }
    for (let i = k + 1; i < n; i++) for (let j = k + 1; j < n; j++) a[i][j] = a[i][j].mul(a[k][k]).sub(a[i][k].mul(a[k][j])).div(before);
    before = a[k][k];
  }
  return sign < 0 ? a[n - 1][n - 1].neg() : a[n - 1][n - 1];
}

// Whole tables ------------------------------------------------------------------------------------------------------------
const plain = (text) => String(text).replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
const numeric = (x) => x !== null && x !== undefined && /^-?\d+(\.\d+)?$/.test(plain(x));
const isQ = (x) => x !== null && typeof x === "object" && typeof x.top === "bigint";
/** Is this cell right? A fraction must be near, a text the same, and null is an empty cell. */
function cell(given, want, within) {
  if (want === null) return given === null || given === undefined || given === "";
  if (!isQ(want)) return String(given) === String(want);
  if (!numeric(given)) return false;
  if (want.sign === 0) return Q(plain(given)).sign === 0; // 0 is 0, and not the noise of the last digits
  const off = Q(plain(given)).sub(want).abs();
  return off.cmp(within) <= 0 || off.cmp(want.abs().mul(within)) <= 0;
}
/**
 * Adds to a proof:
 *   t.table(name, inputs, right)   as t.check, and `right.tables` has whole tables: { Name: { columns, rows } }. Every
 *                                  column, every row and every cell must be there, and nothing else. `right.none` has
 *                                  names of lines that must not be there.
 * With --spoil one number of every 10th reply is changed, in any cell of any table and in any line that is claimed.
 */
export function tables(t) {
  const SPOIL = process.argv.includes("--spoil");
  let seen = 0, changed = 0, missed = 0;
  t.table = (name, inputs, right) => {
    const within = Q(right.within ?? Q(1n, 10n ** 14n));
    const test = (reply) => {
      const given = reply.answer?.tables ?? [];
      for (const [title, want] of Object.entries(right.tables ?? {})) {
        const at = given.find((x) => x.name === title);
        if (!at) return `there is no table "${title}" (${given.map((x) => x.name).join(", ")})`;
        if (at.columns.join("|") !== want.columns.join("|")) return `the table "${title}" has the columns ${at.columns.join(", ")}, not ${want.columns.join(", ")}`;
        if (at.rows.length !== want.rows.length) return `the table "${title}" has ${at.rows.length} rows, not ${want.rows.length}`;
        for (const [r, row] of want.rows.entries()) for (const [c, w] of row.entries())
          if (!cell(at.rows[r][c], w, right.exact ? Q(0) : within)) return `${title}, row ${r + 1}, ${want.columns[c]} is ${at.rows[r][c]}, not ${isQ(w) ? w.text(18) : w}`;
      }
      const lines = reply.answer?.steps ?? [];
      if (right.value && isQ(right.value) && right.value.sign === 0 && Q(plain(reply.value)).sign !== 0) return `the value is ${reply.value}, and not 0`;
      for (const [name, want] of Object.entries(right.steps ?? {})) if (want.sign === 0 && lines.some((s) => s.name === name && Q(plain(s.value)).sign !== 0)) return `the line "${name}" has ${lines.find((s) => s.name === name).value}, and not 0`;
      for (const line of right.none ?? []) if (lines.some((s) => s.name === line)) return `there is a line "${line}", and it should not be there`;
      return right.more ? right.more(reply) : "";
    };
    const all = { ...right, test };
    const reply = t.check(name, inputs, all);
    if (!SPOIL || !reply || ++seen % 10) return reply;
    const places = [];
    for (const title of Object.keys(right.tables ?? {})) for (const row of reply.answer.tables.find((x) => x.name === title).rows) row.forEach((x, i) => { if (numeric(x)) places.push([row, i]); });
    for (const s of reply.answer?.steps ?? []) if (right.steps && Object.keys(right.steps).includes(s.name) && numeric(s.value)) places.push([s, "value"]);
    if (!places.length) return reply;
    const [where, key] = t.one(places), old = where[key];
    where[key] = Q(plain(old)).mul("1.0001").add("0.01").text(12);
    changed += 1;
    if (!t.judge(reply, all)) { missed += 1; t.fault(name, inputs, `a number was changed on purpose from ${old} to ${where[key]}, and nobody saw it`); }
    return null;
  };
  /** Every example of a group gives the value that its description says, and every short name answers as the main name. */
  t.described = (group) => {
    for (const f of catalogue().filter((x) => x.group === group)) {
      const main = ask(f.name, f.example);
      t.holds(f.name, f.example, main.ok && main.value === (f.example_value ?? null), `the description says ${f.example_value}, and it gives ${main.value ?? main.error}`);
      for (const short of f.also ?? []) { const same = ask(short, f.example); t.holds(short, f.example, same.ok && same.value === main.value && same.text === main.text, `${short} gives ${same.value ?? same.error}, and ${f.name} gives ${main.value}`); }
    }
  };
  // A value such as -0.6109375 lies exactly between two numbers with 6 places. The printed formula has rounded numbers in
  // it, so it may end a hair on the other side. Only then the other one of the two is right as well.
  const strict = t.line;
  t.line = (step) => {
    const why = strict(step);
    if (!why || !numeric(step.shown) || !numeric(step.value)) return why;
    const places = (plain(step.shown).split(".")[1] ?? "").length, twice = Q(plain(step.value)).mul(2n * 10n ** BigInt(places));
    if (twice.bottom !== 1n || twice.top % 2n === 0n) return why;
    return strict({ ...step, shown: Q(plain(step.value)).round(places, plain(step.shown) === Q(plain(step.value)).round(places).text(places) ? "down" : "half-up").text(places) });
  };
  const end = t.end;
  t.end = () => {
    if (SPOIL) console.log(`${changed} numbers in tables and lines were changed on purpose, and ${changed - missed} of these were found`);
    if (SPOIL && missed) process.exit(0); // the run must fail when it finds them, so a miss may not
    end();
  };
  return t;
}
