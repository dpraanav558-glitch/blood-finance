// The distributions of statistics, worked out for the proofs in ways of their own, with about 75 digits. It is no proof
// itself: chance.mjs and testing.mjs ask it for the right values, and chance.mjs first checks that its ways agree.
//
//   numbers      whole numbers (BigInt), scaled by 2^260. Nothing here ever becomes a double, but for first guesses.
//   ln Gamma     Stirling's series with exact Bernoulli numbers, after the argument was brought above 80.
//   gamma        for a whole shape and for a half one (chi-square with whole degrees): the finite sum of the textbook,
//                added from its largest term outwards. For every other shape: the area under the curve, by the double
//                exponential rule (Takahasi and Mori), with steps halved until nothing changes.
//   beta         (t and F) the same: the finite sum when one of the two is whole, the steps from the arc tangent when both
//                are halves (Abramowitz and Stegun 26.6 and 26.7), and the area under the curve otherwise.
//   inverse      the place where the distribution gives the chance back, by Newton's rule from any first guess.
//   counts       (binomial, Poisson, negative binomial) every term from the one before it, outwards from the largest one,
//                and divided by the sum of all. So no factorial and no Gamma is needed.
import { Q, R } from "./kit.mjs";

const BITS = 260n, ONE = 1n << BITS, HALF = ONE >> 1n;
const abs = (x) => (x < 0n ? -x : x);
export const fix = (q) => { q = Q(q); return (q.top << BITS) / q.bottom; };
/** Back to a fraction, with 75 decimals. */
export const out = (x) => { const d = 10n ** 75n; return Q((x * d) >> BITS, d); };
const mul = (a, b) => (a * b) >> BITS;
const div = (a, b) => (a << BITS) / b;
const num = (x) => Number(x >> 200n) / 2 ** 60;
const fromNumber = (v) => BigInt(Math.round(v * 2 ** 50)) << (BITS - 50n);
export const root = (x) => { if (x <= 0n) return 0n; const n = x << BITS; let g = 1n << BigInt((n.toString(2).length + 1) >> 1); for (;;) { const h = (g + n / g) >> 1n; if (h >= g) return g; g = h; } };

const arc = (x, turn) => { const q = mul(x, x) * turn; let term = x, all = x; for (let n = 3n; term !== 0n && term !== -1n; n += 2n) { term = mul(term, q); all += term / n; } return all; };
const LN2 = 2n * arc(ONE / 3n, 1n), PI = 16n * arc(ONE / 5n, -1n) - 4n * arc(ONE / 239n, -1n);
export function exp(x) {
  let k = x / LN2; if (x < 0n) k -= 1n;
  if (k < -BITS - 8n) return 0n;
  const r = (x - k * LN2) >> 14n;
  let term = ONE, all = ONE;
  for (let n = 1n; term > 0n; n += 1n) { term = mul(term, r) / n; all += term; }
  for (let i = 0; i < 14; i++) all = mul(all, all);
  return k >= 0n ? all << k : all >> -k;
}
export function ln(x) {
  if (x <= 0n) throw new Error("no logarithm");
  const k = BigInt(x.toString(16).length - ONE.toString(16).length) * 4n, m = k >= 0n ? x >> k : x << -k;
  const y = fromNumber(Math.log(num(m))), d = mul(m, exp(-y)) - ONE;
  let term = d, all = 0n;
  for (let n = 1n; n < 9n; n += 1n) { all += n % 2n ? term / n : -term / n; term = mul(term, d); }
  return k * LN2 + y + all;
}
/** For an x that does not fit well into 2^-260: the logarithm of a fraction. */
export const lnQ = (q) => { q = Q(q); const k = BigInt(q.top.toString(2).length - q.bottom.toString(2).length); return ln(k >= 0n ? (q.top << BITS) / (q.bottom << k) : (q.top << (BITS - k)) / q.bottom) + k * LN2; };
const atan = (x) => { let n = 0n; while (x > ONE >> 8n) { x = div(x, ONE + root(ONE + mul(x, x))); n += 1n; } return arc(x, -1n) << n; };
export const normal = (x) => fix(R.normal(out(x)));

// B2, B4 ... B60, and ln Gamma.
const B = (() => { const b = [Q(1)]; for (let m = 1n; m <= 60n; m += 1n) { let s = Q(0), c = 1n; for (let k = 0n; k < m; k += 1n) { s = s.add(b[k].mul(c)); c = (c * (m + 1n - k)) / (k + 1n); } b.push(s.neg().div(m + 1n)); } return b; })();
const LN_ROOT_2PI = ln(2n * PI) / 2n;
const gammas = new Map();
export function lnGamma(z) {
  const known = gammas.get(z); if (known !== undefined) return known;
  let before = ONE, x = z, taken = 0n;
  while (x < 80n * ONE) { before = mul(before, x); x += ONE; if (before > ONE << 200n || before < ONE >> 60n) { taken += ln(before); before = ONE; } }
  taken += ln(before);
  let all = mul(x - HALF, ln(x)) - x + LN_ROOT_2PI, p = x; const q = mul(x, x);
  for (let k = 2; k <= 60; k += 2) { all += fix(B[k].div(k * (k - 1))) * ONE / p; p = mul(p, q); }
  if (gammas.size > 5000) gammas.clear();
  gammas.set(z, all - taken);
  return all - taken;
}

/** The area under f from 0 to infinity. `width` is about how far the largest part of it reaches. w = width e^(s - e^(-s)). */
const nodes = [];
const level = (n) => nodes[n] ??= (() => {
  const h = ONE >> BigInt(n + 2), list = [];
  for (let i = BigInt(-5 * 2 ** (n + 2)); i <= BigInt(6 * 2 ** (n + 2)); i += 1n) { if (n && i % 2n === 0n) continue; const s = i * h, e = exp(-s), w = exp(s - e); list.push([w, mul(w, ONE + e)]); }
  return list;
})();
function area(f, width) {
  let total = 0n, last = null;
  for (let n = 0; n < 9; n++) {
    let peak = 0n;
    for (const [w, d] of level(n)) { const y = mul(f(mul(w, width)), d); total += y; if (y > peak) peak = y; }
    const now = mul(total, width) >> BigInt(n + 2);
    if (last !== null && n > 2 && abs(now - last) <= (abs(now) >> 120n) + (1n << 90n)) return now;
    last = now;
  }
  throw new Error("the area does not settle");
}
const least = (a, b) => (a < b ? a : b), most = (a, b) => (a > b ? a : b);
const whole = (q) => q.bottom === 1n, halfOf = (q) => q.bottom === 2n;

// Gamma ---------------------------------------------------------------------------------------------------------------
/** x^a e^-x / Gamma(a + 1) */
const gammaTerm = (a, x, lnx) => exp(mul(a, lnx) - x - lnGamma(a + ONE));
/** The sum of x^(k + s) e^-x / Gamma(k + s + 1) for k from 0 to n - 1; s is 0 or a half. */
function gammaSum(n, s, x, lnx) {
  if (n <= 0n) return 0n;
  const at = least(n - 1n, x >> BITS), first = gammaTerm((at << BITS) + s, x, lnx);
  let all = first;
  for (let k = at, t = first; k > 0n && t > 0n; k -= 1n) { t = (t * ((k << BITS) + s)) / x; all += t; }
  for (let k = at + 1n, t = first; k < n && t > 0n; k += 1n) { t = (t * x) / ((k << BITS) + s); all += t; }
  return all;
}
/** [below, above, height] of the gamma distribution with scale 1, for a shape a (a fraction) at x (a fraction). */
export function gamma(a, x, way) {
  a = Q(a); x = Q(x);
  if (x.sign <= 0) return [0n, ONE];
  const A = fix(a), X = fix(x), lnx = lnQ(x);
  let below, above;
  if (way !== "area" && (whole(a) || halfOf(a))) {
    above = whole(a) ? gammaSum(a.top, 0n, X, lnx) : 2n * (ONE - normal(root(2n * X))) + gammaSum((a.top - 1n) / 2n, HALF, X, lnx);
    below = ONE - above;
  } else if (x.cmp(a) <= 0) {
    const c = mul(A, lnx) - X - lnGamma(A);
    below = area((w) => { const e = exp(-w); return exp(c - mul(A, w) + X - mul(X, e)); }, div(root(A) + ONE, A));
    above = ONE - below;
  } else {
    const c = mul(A - ONE, lnx) - X - lnGamma(A);
    above = area((w) => exp(c + mul(A - ONE, ln(ONE + div(w, X))) - w), root(A) + ONE);
    below = ONE - above;
  }
  return [below, above];
}
export const gammaHeight = (a, x) => { a = Q(a); x = Q(x); return exp(mul(fix(a) - ONE, lnQ(x)) - fix(x) - lnGamma(fix(a))); };

// Beta ----------------------------------------------------------------------------------------------------------------
const betaLn = (a, b) => lnGamma(a) + lnGamma(b) - lnGamma(a + b);
/**
 * y^a x the sum of Gamma(a + k) / Gamma(a) / Gamma(k + 1) z^k for n values of k: 0, 1, 2 ..., or with s a half 1/2, 3/2, 5/2 ...
 * With s = 0 this is the beta distribution with a whole second number n.
 */
function betaSum(a, n, s, lny, z, lnz) {
  if (n <= 0n) return 0n;
  const ratio = div(mul(a, z), ONE - z > 0n ? ONE - z : 1n) >> BITS, at = least(n - 1n, most(0n, ratio)), K = (at << BITS) + s;
  const first = exp(mul(a, lny) + mul(K, lnz) + lnGamma(a + K) - lnGamma(a) - lnGamma(K + ONE));
  let all = first;
  for (let k = at, t = first; k > 0n && t > 0n; k -= 1n) { t = (((t * ((k << BITS) + s)) / (a + s + ((k - 1n) << BITS))) << BITS) / z; all += t; }
  for (let k = at + 1n, t = first; k < n && t > 0n; k += 1n) { t = (mul(mul(t, a + s + ((k - 1n) << BITS)), z) << BITS) / ((k << BITS) + s); all += t; }
  return all;
}
/** [I_y(a, b), 1 - I_y(a, b)]; y and z = 1 - y are fractions. */
export function beta(a, b, y, z, way) {
  a = Q(a); b = Q(b);
  if (y.sign <= 0) return [0n, ONE]; if (z.sign <= 0) return [ONE, 0n];
  const A = fix(a), BB = fix(b), Y = fix(y), Z = fix(z), lny = lnQ(y), lnz = lnQ(z);
  const flip = ([p, q]) => [q, p];
  const few = (q) => q.cmp(2000) <= 0; // more terms than this take longer than the area
  if (way !== "area") {
    if (whole(b) && few(b) && !(whole(a) && a.cmp(b) < 0)) { const p = betaSum(A, b.top, 0n, lny, Z, lnz); return [p, ONE - p]; }
    if (whole(a) && few(a)) { const p = betaSum(BB, a.top, 0n, lnz, Y, lny); return [ONE - p, p]; }
    if (halfOf(a) && halfOf(b) && few(a) && few(b)) {
      // From I(1/2, 1/2) = 2/pi atan((y/z)^(1/2)), first a and then b in steps of 1. Each step is one term.
      let p = div(2n * atan(root(fix(y.div(z)))), PI), t = exp((lny + lnz) / 2n - lnGamma(HALF + ONE) - lnGamma(HALF));
      for (let i = HALF; i < A && t; i += ONE) { p -= t; t = (mul(t, Y) * (i + HALF)) / (i + ONE); }
      p += betaSum(A, (b.top - 1n) / 2n, HALF, lny, Z, lnz);
      return [p, ONE - p];
    }
  }
  if (y.cmp(a.div(a.add(b))) > 0) return flip(beta(b, a, z, y, "area"));
  const c = mul(A, lny) - betaLn(A, BB), width = mul(root(div(div(BB, A), A + BB)), ONE + div(ONE, root(A)));
  const p = area((w) => { const s = mul(Y, exp(-w)); return exp(c - mul(A, w) + mul(BB - ONE, ln(ONE - s))); }, width);
  return [p, ONE - p];
}

// The distributions: [below, above] at x, and the height. All take fractions, and give numbers of this file. --------------
const half = (q) => Q(q).div(2);
export const chi = (n, x, way) => gamma(half(n), half(x), way);
export const chiHeight = (n, x) => gammaHeight(half(n), half(x)) >> 1n;
export function student(n, x, way) {
  n = Q(n); x = Q(x);
  const s = x.mul(x), all = n.add(s), [two] = beta(n.div(2), Q(1n, 2n), n.div(all), s.div(all), way), tail = two >> 1n;
  return x.sign > 0 ? [ONE - tail, tail] : [tail, ONE - tail];
}
export const studentHeight = (n, x) => { n = Q(n); x = Q(x); const N = fix(n), h = (N + ONE) >> 1n; return exp(-mul(h, lnQ(x.mul(x).div(n).add(1))) + lnGamma(h) - lnGamma(N >> 1n) - ln(mul(N, PI)) / 2n); };
export function fisher(m, n, x, way) {
  m = Q(m); n = Q(n); x = Q(x); if (x.sign <= 0) return [0n, ONE];
  const u = m.mul(x), all = u.add(n); return beta(half(m), half(n), u.div(all), n.div(all), way);
}
export function fisherHeight(m, n, x) {
  m = Q(m); n = Q(n); x = Q(x); const u = m.mul(x), all = u.add(n), a = fix(half(m)), b = fix(half(n));
  return exp(mul(a, lnQ(u.div(all))) + mul(b, lnQ(n.div(all))) - lnQ(x) - betaLn(a, b));
}
export const gauss = (x) => { const p = normal(fix(x)); return [p, normal(-fix(x))]; };
export const gaussHeight = (x) => { const X = fix(x); return exp(-mul(X, X) / 2n - LN_ROOT_2PI); };

/** The x whose distribution gives p (a fraction of 1): Newton's rule on the smaller side. `least` is where the numbers begin. */
const E = (n) => Q(1n, 10n ** BigInt(n));
export const trim = (x) => R.trim(x);
export function inverse(both, height, p, guess, from) {
  p = Q(p); const P = fix(p), low = p.cmp(Q(1n, 2n)) <= 0, U = fix(Q(1).sub(p));
  const miss = (x) => { const [b, a] = both(x); return low ? b - P : U - a; };
  let x = Q(guess ?? 1);
  const newton = (rounds) => {
    for (let i = 0; i < rounds; i++) {
      if (from !== undefined && x.cmp(from) <= 0) return null;
      const h = height(x); if (h <= 0n) return null;
      const by = Q(miss(x), h); x = trim(x.sub(by));
      if (by.abs().cmp(x.abs().mul(E(13)).add(E(40))) <= 0) return x; // the next step would be about the square of this one
    }
    return null;
  };
  const quick = newton(4); if (quick) return quick;
  // Next to nothing: everything below 10^-27 is 0 here.
  if (from !== undefined && miss(Q(from).add(E(27))) >= 0n) return Q(from);
  // The guess was no good: a place on each side, halving, and Newton again.
  let a, b;
  if (from !== undefined) { a = Q(from).add(E(27)); b = Q(from).add(E(27)).mul(16); while (miss(b) < 0n) { a = b; b = b.sub(from).mul(16).add(from); } } else { a = Q(-1); b = Q(1); while (miss(a) > 0n) a = a.mul(16); while (miss(b) < 0n) b = b.mul(16); }
for (let round = 0; round < 12; round++) {
    for (let i = 0; i < 8; i++) { const m = trim(a.add(b).div(2)); if (miss(m) < 0n) a = m; else b = m; }
    x = b; const found = newton(7); if (found) return found;
  }
  throw new Error("no inverse");
}

// Counts: terms from the largest one outwards, divided by their sum. ------------------------------------------------------
/** The part of all terms from `from` to `to`. ratio(k) = [top, bottom] of term k + 1 by term k, in whole numbers. */
export function counted(mode, lowest, highest, ratio, from, to) {
  let all = ONE, part = mode >= from && (to === null || mode <= to) ? ONE : 0n;
  const inside = (k) => k >= from && (to === null || k <= to);
  for (let k = mode, t = ONE; (highest === null || k < highest) && t > 0n; k += 1n) { const [u, d] = ratio(k); t = (t * u) / d; all += t; if (inside(k + 1n)) part += t; }
  for (let k = mode, t = ONE; k > lowest && t > 0n; k -= 1n) { const [u, d] = ratio(k - 1n); t = (t * d) / u; all += t; if (inside(k - 1n)) part += t; }
  return Q(part, all);
}

// How near a reply must be ----------------------------------------------------------------------------------------------
/**
 * The descriptions promise 15 decimals, or 15 digits that count when a number is small. So a result may be off by half of
 * the last one of these, and by 10^-26, because a number has 28 decimals here and a percent is 100 times a part of 1.
 * `noise` is larger for the height of a curve on a small scale, which is divided by the scale, and for an inverse on a large one,
 * which is multiplied by it. The inverse of a far chance can be a very large number, and has its 15 digits then, but not 15
 * decimals.
 */
export const promised = (reply, right, noise = 1, large = 18) => {
  const size = right.abs(), half = Q("0.50001").mul(E(15)), off = Q(String(reply.value).replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "")).sub(right).abs();
  return off.cmp(half.min(half.mul(10).mul(size)).add(E(26).mul(noise)).add(size.mul(E(large)))) <= 0 ? "" : `${reply.value} has not 15 digits of ${right.text(30)}: it is off by ${off.text(34)}`;
};
