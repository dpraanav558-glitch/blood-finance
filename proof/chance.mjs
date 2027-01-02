// Claim: the distributions (normal inverse, lognormal, Student t, chi-square, F, binomial, Poisson, negative binomial,
// geometric, exponential, gamma, Pareto, Weibull), expected values, Bayes, chance trees, numbers of ways and sample sizes
// give the numbers of their definitions, refuse what would mislead, and every printed line gives its result again.
//
// How the right values are worked out, from the descriptions alone:
//   t, chi-square, F, gamma   in curves.mjs with about 75 digits: finite sums for whole degrees of freedom, the area under the
//                             curve for all others. Before anything is asked, both ways are compared with each other.
//   inverses                  the number whose distribution gives the chance back, found with the distribution of this proof.
//   counts                    for few trials every chance is an exact fraction with exact numbers of ways, added one by one.
//                             For many, each term from the one before it, divided by the sum of all terms.
//   ways                      whole numbers of any length: a table of Pascal for the small ones, products for the others.
//   trees                     every way from the root to an end, walked name by name, with exact fractions.
//   tables of textbooks       the printed values, to their printed places.
// Cross-checks between two replies: below and above are 100 together; exactly is at-most less the one before; a value goes
// back to its chance; an F with 1 and n is a t squared; a gamma is a chi-square; an exponential is a Weibull with shape 1.
//
//   node chance.mjs             the same cases for everybody
//   node chance.mjs 7           other cases
//   node chance.mjs --spoil     changes every 50th reply, and must find all of these
import { proof, Q, R, sum, ask, catalogue } from "./kit.mjs";
import * as C from "./curves.mjs";

const t = proof("chance");
const E = (n) => Q(1n, 10n ** BigInt(n));
const BIG = Q(10n ** 26n), HUNDRED = Q(100), ONE = Q(1);
/** A number of curves.mjs as a percent. */
const percent = (x) => C.out(x).mul(100);
const clean = (x) => String(x).replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
/** The whole text on one line. */
const said = (reply) => `${reply.text} ${reply.steps ?? ""}`.replace(/\s+/g, " ");
const num = (reply) => Q(clean(reply.value));
/** Near enough to each other: 10^-14, or 10^-14 of the size. */
const close = (a, b, within = E(14)) => { const off = a.sub(b).abs(); return off.cmp(within) <= 0 || off.cmp(b.abs().mul(within)) <= 0; };

const promised = C.promised;

// The two ways of curves.mjs agree ------------------------------------------------------------------------------------
{
  const same = (name, a, b) => t.holds(name, {}, C.out(a[0]).sub(C.out(b[0])).abs().cmp(E(40)) < 0 && C.out(a[1]).sub(C.out(b[1])).abs().cmp(E(40)) < 0, "the two ways of this proof do not agree");
  for (let i = 0; i < 20; i++) {
    const far = i % 2 ? 60 : 9000, n = t.pick(1, far), m = t.pick(1, far), x = t.decimal(0, i % 3 ? 4 : 40, 3);
    same("own ways, chi-square", C.chi(n, Q(x).mul(n)), C.chi(n, Q(x).mul(n), "area"));
    same("own ways, t", C.student(n, x), C.student(n, x, "area"));
    same("own ways, F", C.fisher(m, n, x), C.fisher(m, n, x, "area"));
  }
  t.holds("own ways, Gamma", {}, C.out(C.lnGamma(C.fix(21)) - C.ln(C.fix(2432902008176640000n))).abs().cmp(E(60)) < 0, "ln Gamma(21) is not ln 20!");
}

// Curves --------------------------------------------------------------------------------------------------------------
/** An x beyond this is refused. */
const FAR = Q(10n ** 12n);
/**
 * One call of a distribution with a curve. d: { name, given, both(x), height(x), from, mean, variance }; mean and variance
 * are null when there is none. `xs` makes a number on the scale of the distribution.
 */
function curve(d, xs, chances) {
  const of = t.one(["below", "above", "density", "value"]), inputs = { ...d.given, of };
  let value;
  if (of === "value") {
    inputs.chance = chances();
    const first = ask(d.name, inputs);
    value = C.inverse(d.both, d.height, Q(inputs.chance).div(100), first.ok ? clean(first.value) : d.guess, d.from);
  } else {
    inputs.x = xs();
    const x = Q(inputs.x); if (x.abs().gt(FAR)) return;
    const inside = d.from === undefined || x.gt(d.from);
    if (of === "density" && d.from !== undefined && x.eq(d.from)) return;
    value = of === "density" ? (inside ? C.out(d.height(x)) : Q(0)) : percent(inside ? d.both(x)[of === "below" ? 0 : 1] : of === "below" ? 0n : C.fix(1));
  }
  if (beyond(d, inputs, value)) return;
  t.check(d.name, inputs, { value, ...moments(d, value, of) });
}
/** An inverse below 10^-24, or with more than 20 digits before the point, must be refused, and then for this reason. */
function beyond(d, inputs, value) {
  const size = value.abs();
  if (inputs.of !== "value" || value.sign < 0 || (value.sign === 0 && d.from === undefined) || (size.gt(E(24).mul("0.999")) && size.lt(LARGE.mul("1.001")))) return false;
  t.refuses(d.name, inputs, /so close to 0|more than (20|28) digits/); return true;
}
/** The lines mean and variance: with their value, or not there. From 10^20 on a sentence may stand there instead of 20 digits. */
const LARGE = Q(10n ** 20n);
const moments = (d, value, of) => ({
  steps: Object.fromEntries([["mean", d.mean], ["variance", d.variance]].filter(([, v]) => v && v.lt(LARGE))),
  test: (reply) => {
    for (const k of ["mean", "variance"]) {
      const line = (reply.answer?.steps ?? []).find((s) => s.name === k && /\d/.test(s.value));
      if (d[k] === null && line) return `there is no ${k}, and a line gives one`;
      if (d[k] === null && !new RegExp(`there is (no|a mean only|a variance only)|no mean|no variance`).test(said(reply))) return `it does not say that there is no ${k}`;
      if (d[k] && !d[k].lt(LARGE) && !(line ? close(Q(clean(line.value)), d[k]) : /too many digits/.test(said(reply)))) return `the ${k} is ${d[k]}, and the line says ${line?.value}`;
    }
    return promised(reply, value, of === "density" ? ONE.div(d.scale ?? 1).max(1) : of === "value" ? Q(d.scale ?? 1).max(1) : ONE, of === "value" || of === "density" ? 16 : 18);
  },
});
/** Chances for an inverse: everyday ones, and the far ends. */
const chances = () => t.one([() => t.one(["0.5", "1", "2.5", "5", "10", "25", "50", "75", "90", "95", "97.5", "99", "99.5"]), () => t.decimal("0.01", "99.99", 2), () => t.decimal("0.01", "99.99", 6), () => t.one(["0.0000000001", "99.9999999999", "0.00001", "99.99999", "0.001", "99.9"])])();
const degrees = () => t.one([() => t.pick(1, 30), () => t.pick(1, 300), () => t.decimal(1, 40, t.pick(1, 4)), () => t.decimal(1, 3, 2), () => t.pick(1000, 100000), () => t.decimal(300, 20000, 1), () => t.one([1, 2, 3, 4, 1000000, "999999.5"])])().toString();

const student = (n) => ({ name: "student_t", given: { degrees: n }, both: (x) => C.student(n, x), height: (x) => C.studentHeight(n, x), mean: Q(n).gt(1) ? Q(0) : null, variance: Q(n).gt(2) ? Q(n).div(Q(n).sub(2)) : null });
const chi = (n) => ({ name: "chi_square", given: { degrees: n }, both: (x) => C.chi(n, x), height: (x) => C.chiHeight(n, x), from: 0, guess: n, mean: Q(n), variance: Q(n).mul(2) });
const fisher = (m, n) => {
  const a = Q(m), b = Q(n);
  return { name: "f_distribution", given: { degrees_1: m, degrees_2: n }, both: (x) => C.fisher(m, n, x), height: (x) => C.fisherHeight(m, n, x), from: 0, mean: b.gt(2) ? b.div(b.sub(2)) : null,
    variance: b.gt(4) ? b.mul(b).mul(2).mul(a.add(b).sub(2)).div(a.mul(b.sub(2).pow(2)).mul(b.sub(4))) : null };
};
const gamma = (k, s) => ({ name: "gamma_distribution", scale: s, given: { shape: k, scale: s }, both: (x) => C.gamma(k, Q(x).div(s)), height: (x) => (C.gammaHeight(k, Q(x).div(s)) * C.fix(1)) / C.fix(s), from: 0, guess: Q(k).mul(s), mean: Q(k).mul(s), variance: Q(k).mul(s).mul(s) });

/** A number near the middle of a distribution, in its tails, or outside. */
const around = (mean, spread) => () => t.one([() => C.trim(Q(mean).add(Q(t.decimal(-3, 3, 4)).mul(spread))).text(t.pick(0, 6)), () => C.trim(Q(mean).add(Q(t.decimal(-12, 30, 2)).mul(spread))).text(3), () => t.one(["0", "-1", "0.000001", "1000000000"])])();
for (let i = 0; i < 260; i++) curve(student(degrees()), around(0, 1), chances);
for (let i = 0; i < 260; i++) { const n = degrees(); curve(chi(n), around(n, R.sqrt(Q(n).mul(2))), chances); }
for (let i = 0; i < 260; i++) { const m = degrees(), n = degrees(); curve(fisher(m, n), around(1, R.sqrt(Q(2).div(m).add(Q(2).div(n)))), chances); }
for (let i = 0; i < 260; i++) {
  const k = t.one([() => t.pick(1, 20), () => t.decimal("0.01", 1, 2), () => t.decimal("0.5", 30, 3), () => Q(t.pick(1, 99)).div(2).text(1), () => t.pick(1000, 1000000), () => t.decimal(100, 10000, 2)])().toString();
  const s = t.one([() => "1", () => t.decimal("0.01", 10, 2), () => t.pick(1, 10000).toString(), () => "0.0001", () => t.one(["0.000001", "1000000000000"])])();
  curve(gamma(k, s), around(Q(k).mul(s), R.sqrt(k).mul(s)), chances);
}

// Curves with a formula of their own: the chance, its height and its opposite are written down here. -----------------------
/**
 * Of a result below 10^-12 the printed line has only noise in its last digits, and where the curve is very narrow, so has z.
 * d: { name, given, below(x), above(x), height(x), value(p), least, mean, variance }, all with fractions.
 */
function plain(d, xs) {
  const of = t.one(["below", "above", "density", "value"]), inputs = { ...d.given, of };
  let value;
  if (of === "value") { inputs.chance = chances(); value = d.value(Q(inputs.chance).div(100)); }
  else {
    inputs.x = xs();
    const x = Q(inputs.x);
    if (of === "density" && x.eq(d.least)) return;
    if (x.gt(FAR)) return;
    const inside = x.gt(d.least);
    value = of === "density" ? (inside ? d.height(x) : Q(0)) : of === "below" ? (inside ? d.below(x).mul(100) : Q(0)) : inside ? d.above(x).mul(100) : HUNDRED;
    if (value.gt(BIG)) return;
  }
  if (beyond(d, inputs, value)) return;
  t.check(d.name, inputs, { value, lines: !d.narrow && (value.sign === 0 || value.gt(E(12))), ...moments(d, value, of) });
}
const e = (x) => C.out(C.exp(C.fix(x))), ln = (x) => C.out(C.lnQ(x));
const gammaOf = (x) => e(C.out(C.lnGamma(C.fix(x))));
const inverseNormal = (p, guess) => C.inverse(C.gauss, C.gaussHeight, p, guess);

const lognormal = (m, s) => {
  const z = (x) => ln(x).sub(m).div(s), v = Q(s).mul(s);
  return { name: "lognormal", narrow: Q(s).lt("0.0001"), given: { mean_log: m, deviation_log: s }, below: (x) => C.out(C.gauss(z(x))[0]), above: (x) => C.out(C.gauss(z(x))[1]), height: (x) => C.out(C.gaussHeight(z(x))).div(Q(s).mul(x)), value: (p) => e(Q(m).add(inverseNormal(p, 0).mul(s))), least: 0,
    mean: e(Q(m).add(v.div(2))), variance: e(v).sub(1).mul(e(Q(m).mul(2).add(v))) };
};
for (let i = 0; i < 200; i++) {
  const m = t.one([() => "0", () => t.decimal(-3, 8, 3), () => t.decimal(-30, 30, 1)])(), s = t.one([() => t.decimal("0.01", 1, 3), () => t.decimal("0.1", 5, 2), () => "5", () => "0.25", () => "0.000001"])();
  plain(lognormal(m, s), () => t.one([() => C.trim(e(Q(m).add(Q(t.decimal(-4, 4, 3)).mul(s)))).text(8), () => C.trim(e(m)).text(6), () => "0", () => "-5", () => t.decimal("0.001", 100, 3)])());
}
const exponential = (m) => ({ name: "exponential", scale: m, given: { mean: m }, below: (x) => ONE.sub(e(x.div(m).neg())), above: (x) => e(x.div(m).neg()), height: (x) => e(x.div(m).neg()).div(m), value: (p) => ln(ONE.sub(p)).mul(m).neg(), least: 0, mean: Q(m), variance: Q(m).mul(m) });
for (let i = 0; i < 150; i++) {
  const m = t.one([() => t.pick(1, 1000).toString(), () => t.decimal("0.01", 5, 2), () => t.decimal(1, 100000, 2), () => "0.0001", () => t.one(["0.000001", "1000000000000"])])();
  plain(exponential(m), () => t.one([() => Q(m).mul(t.decimal(0, 5, 3)).text(8), () => Q(m).mul(t.decimal(0, 80, 1)).text(6), () => t.one(["0", "-2", "1"])])());
}
const pareto = (a, least) => ({ name: "pareto", scale: Q(least).div(a), given: { shape: a, least }, below: (x) => ONE.sub(R.pow(Q(least).div(x), a)), above: (x) => R.pow(Q(least).div(x), a), height: (x) => R.pow(Q(least).div(x), a).mul(a).div(x), value: (p) => e(ln(least).sub(ln(ONE.sub(p)).div(a))), least: Q(least),
  mean: Q(a).gt(1) ? Q(a).mul(least).div(Q(a).sub(1)) : null, variance: Q(a).gt(2) ? Q(a).mul(least).mul(least).div(Q(a).sub(1).pow(2).mul(Q(a).sub(2))) : null });
for (let i = 0; i < 200; i++) {
  const a = t.one([() => t.pick(1, 8).toString(), () => t.decimal("0.3", 5, 2), () => t.decimal(1, 3, 3), () => t.decimal(5, 1000, 1), () => "1.16", () => "0.01"])(), least = t.one([() => t.pick(1, 100000).toString(), () => t.decimal("0.01", 10, 2), () => t.one(["0.000001", "1000000000"])])();
  plain(pareto(a, least), () => t.one([() => Q(least).mul(t.decimal(1, 10, 3)).text(8), () => Q(least).mul(t.decimal(1, 2, 4)).text(8), () => Q(least).mul(t.decimal(0, 1, 2)).text(8), () => Q(least).mul(t.pick(100, 1000000)).text(4), () => least])());
}
const weibull = (k, s) => {
  const h = (x) => e(ln(x.div(s)).mul(k)), g1 = gammaOf(ONE.div(k).add(1)), g2 = gammaOf(Q(2).div(k).add(1));
  return { name: "weibull", scale: Q(s).div(k), given: { shape: k, scale: s }, below: (x) => ONE.sub(e(h(x).neg())), above: (x) => e(h(x).neg()), height: (x) => h(x).div(x).mul(k).mul(e(h(x).neg())), value: (p) => e(ln(ln(ONE.sub(p)).neg()).div(k)).mul(s), least: 0, mean: g1.mul(s), variance: g2.sub(g1.mul(g1)).mul(s).mul(s) };
};
for (let i = 0; i < 200; i++) {
  const k = t.one([() => t.pick(1, 6).toString(), () => t.decimal("0.3", 5, 2), () => t.decimal("0.05", 1, 2), () => t.decimal(5, 1000, 1), () => t.one(["0.5", "1", "1.5", "2", "3.44", "0.05", "1000"])])(), s = t.one([() => t.pick(1, 10000).toString(), () => t.decimal("0.1", 10, 2), () => "1", () => t.one(["0.000001", "1000000000000"])])();
  plain(weibull(k, s), () => t.one([() => Q(s).mul(t.decimal(0, 3, 3)).text(8), () => Q(s).mul(t.decimal("0.95", "1.05", 4)).text(8), () => s, () => t.one(["0", "-1", "1"])])());
}
for (let i = 0; i < 150; i++) {
  const part = t.one([() => t.decimal("0.001", "0.999", 3), () => t.decimal("0.00001", "0.99999", t.pick(5, 15)), () => t.one(["0.5", "0.975", "0.95", "0.000000000001", "0.999999999999", "0.0000000000000001", "0.9999999999999999"])])();
  const first = ask("normal_inverse", { part }), value = inverseNormal(part, first.ok ? clean(first.value) : 0);
  const reply = t.check("normal_inverse", { part }, { value });
  const other = reply && ask("normal_inverse", { part: ONE.sub(part).text(20) });
  if (reply) t.holds("normal_inverse", { part }, other.ok && close(num(other), num(reply).neg()), "the part above has not the same number with the other sign");
  if (reply) { const back = ask("normal", { x: reply.value }); t.holds("normal_inverse", { part }, back.ok && close(num(back), Q(part)), `normal gives ${back.value} back`); }
}

/** A chance of counts. Of a chance below 10^-12 the printed line has only noise in its last digits. */
const counts15 = (value) => ({ value, lines: value.sign === 0 || value.gt(E(12)), test: (reply) => promised(reply, value, 10) });

// Counts --------------------------------------------------------------------------------------------------------------
/** Pascal's table. */
const pascal = [[1n]];
const ways = (n, k) => { while (pascal.length <= n) { const a = pascal.at(-1); pascal.push([1n, ...a.slice(1).map((v, i) => v + a[i]), 1n]); } return pascal[n][k] ?? 0n; };
const whole = (q) => q.floor().top, least = (a, b) => (a < b ? a : b);
/** `of`, the counts that are asked, and from where to where they go. `low`, `high` : around here it is interesting. */
function asked(low, high, first) {
  const of = t.one(["exactly", "at-most", "at-least", "between"]), a = Math.max(first, t.pick(low, high));
  const inputs = { of, count: a };
  if (of === "between") inputs.up_to = t.pick(a, Math.max(a, high));
  return { inputs, from: of === "at-most" ? first : a, to: of === "at-least" ? null : of === "between" ? inputs.up_to : a };
}
const chancePercent = () => t.one([() => t.pick(1, 99).toString(), () => t.decimal("0.01", "99.99", 2), () => t.one(["50", "20", "0.1", "99.9", "12.5", "33.3333"])])();
const addUp = (from, to, term) => { let all = Q(0); for (let k = from; k <= to; k++) all = all.add(term(k)); return all; };
/** Starting at the largest term, or at the nearest one that there is. */
function binomialBig(n, p, from, to) {
  const P = Q(p).div(100);
  return C.counted(least(whole(P.mul(n + 1)), BigInt(n)), 0n, BigInt(n), (k) => [(BigInt(n) - k) * P.top, (k + 1n) * (P.bottom - P.top)], BigInt(from), to === null ? null : BigInt(to));
}
for (let i = 0; i < 300; i++) {
  const small = t.chance(60), n = small ? t.pick(1, 60) : t.one([() => t.pick(61, 3000), () => t.pick(3000, 60000), () => t.one([1000000, 250000])])(), chance = t.chance(4) ? t.one(["0", "100"]) : chancePercent(), P = Q(chance).div(100), N = ONE.sub(P);
  const middle = Number(whole(P.mul(n))), wide = 2 + Math.ceil(4 * Math.sqrt(n * P.toNumber() * N.toNumber()));
  const { inputs, from, to } = small ? asked(0, n, 0) : asked(Math.max(0, middle - wide), Math.min(n, middle + wide), 0);
  const value = small || P.sign === 0 || N.sign === 0 ? (small ? addUp(from, Math.min(n, to ?? n), (k) => P.pow(k).mul(N.pow(n - k)).mul(ways(n, k))) : Q(from <= middle && (to === null || to >= middle) ? 1 : 0)) : binomialBig(n, chance, from, to);
  t.check("binomial", { trials: n, chance, ...inputs }, { ...counts15(value.mul(100)), steps: { mean: P.mul(n), variance: P.mul(n).mul(N) } });
}
for (let i = 0; i < 250; i++) {
  const mean = t.one([() => t.decimal("0.01", 12, 2), () => t.pick(1, 40).toString(), () => t.decimal(10, 2000, 1), () => t.decimal(1000, 100000, 2), () => t.one(["100000", "0.000001", "0.001", "2.5"])])(), m = Q(mean);
  const middle = Number(whole(m)), wide = 3 + Math.ceil(4 * Math.sqrt(m.toNumber()));
  const { inputs, from, to } = asked(Math.max(0, middle - wide), middle + wide, 0);
  const value = C.counted(whole(m), 0n, null, (k) => [m.top, m.bottom * (k + 1n)], BigInt(from), to === null ? null : BigInt(to));
  t.check("poisson", { mean, ...inputs }, { ...counts15(value.mul(100)), steps: { mean: m, variance: m } });
}
for (let i = 0; i < 250; i++) {
  const r = t.one([() => t.pick(1, 12), () => t.pick(1, 12), () => t.pick(10, 400), () => t.pick(1000, 50000)])(), chance = t.chance(4) ? "100" : r > 999 ? t.pick(20, 95).toString() : t.one([() => t.pick(2, 99).toString(), () => t.decimal(1, 99, 2)])(), P = Q(chance).div(100), N = ONE.sub(P);
  const counts = t.one(["failures", "trials"]), by = counts === "trials" ? r : 0, mean = N.mul(r).div(P);
  const middle = Number(whole(mean)) + by, wide = 3 + Math.ceil(3 * Math.sqrt(mean.div(P).toNumber()));
  const { inputs, from, to } = asked(Math.max(by, middle - wide), middle + wide, by), a = from - by, b = to === null ? null : to - by;
  let value;
  if (N.sign === 0) value = Q(a <= 0 ? 1 : 0);
  else if (r <= 12 && b !== null && b < 60) value = addUp(a, b, (k) => P.pow(r).mul(N.pow(k)).mul(ways(k + r - 1, k)));
  else if (r <= 12 && b === null && a < 60) value = ONE.sub(addUp(0, a - 1, (k) => P.pow(r).mul(N.pow(k)).mul(ways(k + r - 1, k))));
  else value = C.counted(whole(N.mul(r - 1).div(P)), 0n, null, (k) => [N.top * (k + BigInt(r)), N.bottom * (k + 1n)], BigInt(a), b === null ? null : BigInt(b));
  t.check("negative_binomial", { successes: r, chance, counts, ...inputs }, { ...counts15(value.mul(100)), steps: { mean: mean.add(by), variance: mean.div(P) } });
}
for (let i = 0; i < 150; i++) {
  const chance = t.chance(4) ? "100" : chancePercent(), P = Q(chance).div(100), N = ONE.sub(P), counts = t.one(["failures", "trials"]), by = counts === "trials" ? 1 : 0;
  const { inputs, from, to } = asked(by, Math.min(1500, by + Math.ceil(4 / P.toNumber())), by);
  // At least k failures: the first k trials all fail.
  const more = (k) => R.trim(N.pow(k)), value = more(from - by).sub(to === null ? 0 : more(to - by + 1));
  t.check("geometric", { chance, counts, ...inputs }, { ...counts15(value.mul(100)), steps: { mean: N.div(P).add(by), variance: N.div(P).div(P) } });
}

// What comes, news, trees -------------------------------------------------------------------------------------------------
/** Parts that give exactly 100 together. */
function parts(n, places = 2) {
  const all = 100 * 10 ** places, cuts = Array.from({ length: n - 1 }, () => t.pick(0, all)).sort((a, b) => a - b), ends = [...cuts, all];
  return ends.map((v, i) => Q(BigInt(v - (i ? ends[i - 1] : 0)), 10n ** BigInt(places)).text(places));
}
for (let i = 0; i < 150; i++) {
  const n = t.one([1, 2, 3, 5, t.pick(1, 30)]), p = parts(n, t.pick(0, 4)), v = p.map(() => t.one([() => t.decimal(-1000, 1000, 2), () => t.pick(-5, 5).toString(), () => t.decimal(0, 10000000, 2)])());
  const mean = sum(v.map((x, k) => Q(x).mul(p[k]).div(100))), variance = sum(v.map((x, k) => Q(x).sub(mean).pow(2).mul(p[k]).div(100)));
  t.check("expected_value", { outcomes: v.map((x, k) => `${x}=${p[k]}`).join(";") }, { value: mean, steps: { variance, "standard deviation": R.sqrt(variance) } });
}
for (let i = 0; i < 200; i++) {
  const some = () => t.one([() => t.pick(0, 100).toString(), () => t.decimal(0, 100, 2), () => t.decimal(0, 1, 4)])(), before = some(), yes = some(), no = some(), b = Q(before).div(100), y = Q(yes).div(100), f = Q(no).div(100);
  const news = b.mul(y).add(ONE.sub(b).mul(f)), none = ONE.sub(news), inputs = { before, if_true: yes, if_false: no };
  if (news.sign === 0) t.refuses("bayes", inputs);
  else t.check("bayes", inputs, { value: b.mul(y).div(news).mul(100), steps: none.sign === 0 ? {} : { "without the news": b.mul(ONE.sub(y)).div(none).mul(100) } });
}
for (let i = 0; i < 150; i++) {
  const rows = [], valued = t.chance(60), ends = [], names = "ABCDEFGH";
  const grow = (path, chance, depth) => {
    const n = t.pick(1, 4), p = parts(n, t.pick(0, 2));
    p.forEach((c, k) => {
      const here = [...path, t.chance(50) ? `${names[k]} ${depth}` : names[k]], all = chance.mul(c).div(100);
      if (depth < t.pick(1, 4) && rows.length < 200) { rows.push([here.join(" > "), c]); grow(here, all, depth + 1); }
      else { const v = t.decimal(-500, 1000, t.pick(0, 2)); rows.push(valued ? [here.join(" > "), c, v] : [here.join(" > "), c]); ends.push([here.join(" > "), all, Q(v)]); }
    });
  };
  grow([], ONE, 1);
  if (t.chance(50)) for (let k = rows.length - 1; k > 0; k--) { const j = t.pick(0, k); [rows[k], rows[j]] = [rows[j], rows[k]]; }
  tree(rows, ends, valued);
}
function tree(rows, ends, valued) {
  const inputs = { branches: rows.map((r) => r.join("=")).join(";") };
  t.check("chance_tree", inputs, {
    ...(valued ? { value: sum(ends.map(([, p, v]) => p.mul(v))) } : {}),
    test: (reply) => {
      if (!valued && reply.value !== null) return `there are no values, and it gives ${reply.value}`;
      const given = new Map((reply.answer?.steps ?? []).map((s) => [s.name, s.value]));
      for (const [path, p] of ends) { const g = given.get(path); if (g === undefined) return `the end "${path}" has no line`; if (!close(Q(clean(g)), p.mul(100))) return `the end "${path}" has ${g}, not ${p.mul(100)}`; }
      return "";
    },
  });
}

// Numbers of ways -----------------------------------------------------------------------------------------------------------
const falling = (n, k) => { let all = 1n; for (let i = 0n; i < k; i += 1n) all *= BigInt(n) - i; return all; };
const factorial = (n) => falling(n, BigInt(n));
/** Numbers with more than 24 digits are refused. */
const fits = (x) => x < 10n ** 24n;
for (let i = 0; i < 250; i++) {
  const n = t.one([() => t.pick(1, 20), () => t.pick(1, 90), () => t.pick(100, 1000000)])(), k = n > 90 ? t.pick(0, 4) : t.pick(0, t.chance(80) ? Math.min(n, 15) : n), again = t.one([undefined, "no", "yes"]);
  const orders = again === "yes" ? BigInt(n) ** BigInt(k) : falling(n, BigInt(k));
  const chosen = again === "yes" ? (n === 0 ? (k ? 0n : 1n) : falling(n + k - 1, BigInt(k)) / factorial(k)) : n <= 90 ? ways(n, k) : falling(n, BigInt(k)) / factorial(k);
  if (fits(orders)) t.check("permutations", { things: n, taken: k, again }, { value: Q(orders, 1n), exact: true }); else t.refuses("permutations", { things: n, taken: k, again }, /24 digits/);
  if (fits(chosen)) t.check("combinations", { things: n, taken: k, again }, { value: Q(chosen, 1n), exact: true }); else t.refuses("combinations", { things: n, taken: k, again }, /24 digits/);
}

// How large a sample must be -------------------------------------------------------------------------------------------------
const zs = new Map();
const zOf = (p) => { const k = Q(p).text(30); if (!zs.has(k)) zs.set(k, inverseNormal(k, 2)); return zs.get(k); };
for (let i = 0; i < 250; i++) {
  const of = t.one(["mean", "share"]), confidence = t.one([undefined, undefined, "90", "99", t.decimal(50, "99.99", 2), t.decimal(1, 50, 1), "99.9"]), population = t.chance(40) ? t.one([t.pick(1, 50), t.pick(50, 5000), t.pick(1000, 100000000)]) : undefined;
  const inputs = { of, margin: of === "share" ? t.one([() => t.pick(1, 20).toString(), () => t.decimal("0.1", 10, 2)])() : t.decimal("0.1", 50, 2), confidence, population };
  let spread;
  if (of === "share") { inputs.share = t.one([() => "50", () => t.pick(1, 99).toString(), () => t.decimal("0.1", "99.9", 1)])(); spread = Q(inputs.share).mul(HUNDRED.sub(inputs.share)); }
  else { inputs.deviation = t.decimal("0.1", 200, 2); spread = Q(inputs.deviation).pow(2); }
  const z = zOf(ONE.add(Q(confidence ?? 95).div(100)).div(2)), n = z.mul(z).mul(spread).div(Q(inputs.margin).pow(2));
  const right = population ? n.div(n.sub(1).div(population).add(1)) : n;
  t.check("sample_size", inputs, { value: right.ceil(), exact: true });
}

// Tables of textbooks, to their printed places ----------------------------------------------------------------------------------
const printed = (name, inputs, text) => { const places = (text.split(".")[1] ?? "").length; t.check(name, inputs, { value: Q(text), within: Q(1n, 2n * 10n ** BigInt(places)).add(E(12)), test: (r) => (num(r).round(places).eq(text) ? "" : `${r.value} is not printed as ${text}`) }); };
const column = (name, chance, rows) => { for (const [n, text] of rows) printed(name, { degrees: n, of: "value", chance }, text); };
// Student t: 5%, 2.5% and 0.5% above it.
column("student_t", 95, [[1, "6.314"], [2, "2.920"], [3, "2.353"], [4, "2.132"], [5, "2.015"], [6, "1.943"], [7, "1.895"], [8, "1.860"], [9, "1.833"], [10, "1.812"], [20, "1.725"], [30, "1.697"]]);
column("student_t", "97.5", [[1, "12.706"], [2, "4.303"], [3, "3.182"], [4, "2.776"], [5, "2.571"], [6, "2.447"], [7, "2.365"], [8, "2.306"], [9, "2.262"], [10, "2.228"], [15, "2.131"], [20, "2.086"], [25, "2.060"], [30, "2.042"], [40, "2.021"], [60, "2.000"], [120, "1.980"]]);
column("student_t", "99.5", [[1, "63.657"], [2, "9.925"], [3, "5.841"], [4, "4.604"], [5, "4.032"], [6, "3.707"], [7, "3.499"], [8, "3.355"], [9, "3.250"], [10, "3.169"]]);
// Chi-square: 5% and 1% above it, and 5% below it.
column("chi_square", 95, [[1, "3.841"], [2, "5.991"], [3, "7.815"], [4, "9.488"], [5, "11.070"], [6, "12.592"], [7, "14.067"], [8, "15.507"], [9, "16.919"], [10, "18.307"], [20, "31.410"], [30, "43.773"], [100, "124.342"]]);
column("chi_square", 99, [[1, "6.635"], [2, "9.210"], [3, "11.345"], [4, "13.277"], [5, "15.086"], [6, "16.812"], [7, "18.475"], [8, "20.090"], [9, "21.666"], [10, "23.209"]]);
column("chi_square", 5, [[2, "0.103"], [3, "0.352"], [4, "0.711"], [5, "1.145"], [6, "1.635"], [7, "2.167"], [8, "2.733"], [9, "3.325"], [10, "3.940"]]);
// F: 5% and 1% above it.
for (const [chance, m, n, text] of [[95, 1, 1, "161.4"], [95, 1, 5, "6.61"], [95, 2, 5, "5.79"], [95, 3, 5, "5.41"], [95, 5, 5, "5.05"], [95, 1, 10, "4.96"], [95, 2, 10, "4.10"], [95, 3, 10, "3.71"], [95, 4, 10, "3.48"], [95, 5, 10, "3.33"], [95, 10, 10, "2.98"], [95, 1, 20, "4.35"], [95, 2, 20, "3.49"], [95, 3, 20, "3.10"], [95, 5, 20, "2.71"], [99, 1, 10, "10.04"], [99, 2, 10, "7.56"], [99, 3, 10, "6.55"], [99, 5, 10, "5.64"], [99, 5, 5, "10.97"], [99, 1, 20, "8.10"]])
  printed("f_distribution", { degrees_1: m, degrees_2: n, of: "value", chance }, text);
for (const [part, text] of [["0.9", "1.282"], ["0.95", "1.645"], ["0.975", "1.960"], ["0.99", "2.326"], ["0.995", "2.576"], ["0.999", "3.090"], ["0.25", "-0.674"]]) printed("normal_inverse", { part }, text);
// Tables of the binomial and of the Poisson distribution, here in percent.
printed("binomial", { trials: 10, chance: 50, of: "at-most", count: 5 }, "62.30");
printed("binomial", { trials: 10, chance: 20, of: "exactly", count: 3 }, "20.13");
printed("binomial", { trials: 20, chance: 50, of: "at-most", count: 5 }, "2.07");
printed("poisson", { mean: "2.5", of: "at-most", count: 4 }, "89.12");
printed("poisson", { mean: 2, of: "exactly", count: 0 }, "13.53");
printed("weibull", { shape: "2.2", scale: 500, of: "below", x: 500 }, "63.2");
// The test for a rare illness that is taught everywhere: 1 in 100 is ill, 80% of these are found, 9.6% of the others too.
printed("bayes", { before: 1, if_true: 80, if_false: "9.6" }, "7.8");
// 23 people: one birthday twice has a chance above a half. 365 x 364 x 363, and the hands of cards with 5 of 52.
t.check("permutations", { things: 365, taken: 3 }, { value: Q(365 * 364 * 363), exact: true });
t.check("combinations", { things: 52, taken: 5 }, { value: Q(2598960), exact: true });
t.check("combinations", { things: 49, taken: 6 }, { value: Q(13983816), exact: true });
t.check("combinations", { things: 52, taken: 13 }, { value: Q(635013559600), exact: true });
// The sizes that every guide for surveys prints for 95%.
for (const [margin, n] of [[5, 385], [3, 1068], [10, 97], [1, 9604]]) t.check("sample_size", { of: "share", margin, share: 50 }, { value: Q(n), exact: true });

// Between two replies -----------------------------------------------------------------------------------------------------------
/** Both are answered, and a x factor is b. */
const equal = (name, one, two, factor = ONE, other = name, within = E(14)) => { const a = ask(name, one), b = ask(other, two); t.holds(name, { one, two }, a.ok && b.ok && close(num(a).mul(factor), num(b), within), `${a.value ?? a.error} and ${b.value ?? b.error} do not go together`); };
for (let i = 0; i < 25; i++) {
  const n = degrees(), m = degrees(), x = t.decimal("0.01", 5, 3), both = (name, given) => { const a = ask(name, { ...given, of: "below", x }), b = ask(name, { ...given, of: "above", x }); t.holds(name, { ...given, x }, a.ok && b.ok && close(num(a).add(num(b)), HUNDRED), `below ${a.value} and above ${b.value} are not 100 together`); };
  both("student_t", { degrees: n }); both("chi_square", { degrees: n }); both("f_distribution", { degrees_1: m, degrees_2: n }); both("gamma_distribution", { shape: m, scale: 2 }); both("weibull", { shape: 2, scale: n }); both("exponential", { mean: n }); both("pareto", { shape: 2, least: "0.01" }); both("lognormal", { mean_log: 0, deviation_log: 1 });
  // (t with n) squared is F with 1 and n: two tails are one.
  equal("student_t", { degrees: n, of: "above", x }, { degrees_1: 1, degrees_2: n, of: "above", x: Q(x).mul(x) }, Q(2), "f_distribution");
  equal("f_distribution", { degrees_1: m, degrees_2: n, of: "above", x: "2" }, { degrees_1: n, degrees_2: m, of: "below", x: "0.5" });
  equal("chi_square", { degrees: n, of: "below", x }, { shape: Q(n).div(2), scale: 2, of: "below", x }, ONE, "gamma_distribution");
  equal("exponential", { mean: n, of: "below", x }, { shape: 1, scale: n, of: "below", x }, ONE, "weibull");
  equal("exponential", { mean: n, of: "density", x }, { shape: 1, scale: n, of: "density", x }, ONE, "gamma_distribution");
  const k = t.pick(1, 30), mean = t.decimal(1, 30, 1), chance = t.pick(1, 99);
  // k events or more in this time: the wait for the k-th is shorter.
  equal("poisson", { mean, of: "at-least", count: k }, { shape: k, scale: 1, of: "below", x: mean }, ONE, "gamma_distribution");
  // The r-th success within n trials: at least r successes in n trials.
  const r = t.pick(1, k); equal("negative_binomial", { successes: r, chance, counts: "trials", of: "at-most", count: k }, { trials: k, chance, of: "at-least", count: r }, ONE, "binomial");
  equal("geometric", { chance, counts: "failures", of: "exactly", count: k }, { successes: 1, chance, counts: "failures", of: "exactly", count: k }, ONE, "negative_binomial");
  const c = t.decimal(1, 99, 2);
  for (const [name, given] of [["student_t", { degrees: n }], ["chi_square", { degrees: n }], ["f_distribution", { degrees_1: m, degrees_2: n }], ["gamma_distribution", { shape: m, scale: 3 }], ["weibull", { shape: "1.5", scale: 3 }], ["lognormal", { mean_log: 1, deviation_log: "0.5" }], ["pareto", { shape: 3, least: 2 }], ["exponential", { mean: 7 }]]) {
    const v = ask(name, { ...given, of: "value", chance: c }), back = v.ok && ask(name, { ...given, of: "below", x: clean(v.value) });
    t.holds(name, { ...given, chance: c }, v.ok && back.ok && close(num(back), Q(c), E(12)), `the value ${v.value ?? v.error} gives ${back && (back.value ?? back.error)} back`);
  }
}
for (let n = 1; n < 40; n += 6) for (let k = 1; k < n; k += 5) { const a = ask("combinations", { things: n, taken: k }), b = ask("combinations", { things: n, taken: n - k }), c = ask("combinations", { things: n + 1, taken: k }), d = ask("combinations", { things: n, taken: k - 1 }); t.holds("combinations", { n, k }, a.ok && b.ok && c.ok && d.ok && a.value === b.value && num(a).add(num(d)).eq(num(c)), "Pascal's rule does not hold"); }

// What must be refused ------------------------------------------------------------------------------------------------------------
const curves = [["student_t", { degrees: 5 }], ["chi_square", { degrees: 5 }], ["f_distribution", { degrees_1: 3, degrees_2: 5 }], ["lognormal", { mean_log: 0, deviation_log: 1 }], ["exponential", { mean: 2 }], ["gamma_distribution", { shape: 2, scale: 2 }], ["pareto", { shape: 2, least: 1 }], ["weibull", { shape: 2, scale: 1 }]];
for (const [name, given] of curves) {
  for (const of of ["below", "above", "density"]) t.refuses(name, { ...given, of }, /x/);
  t.refuses(name, { ...given, of: "value" }, /chance/);
  for (const chance of ["0", "100", "-1", "101", "0.00000000001", "99.99999999999"]) t.refuses(name, { ...given, of: "value", chance }, /chance|0\.0000000001/);
  t.refuses(name, { ...given, of: "middle", x: 1 }, /of/); t.refuses(name, { ...given, x: 1 }, /of/); t.refuses(name, { ...given, of: "below", x: "one" }, /x/);
  for (const k of Object.keys(given)) { t.refuses(name, { ...given, [k]: undefined, of: "below", x: 2 }); t.refuses(name, { ...given, [k]: "", of: "below", x: 2 }); if (k !== "mean_log") { t.refuses(name, { ...given, [k]: 0, of: "below", x: 2 }); t.refuses(name, { ...given, [k]: -1, of: "below", x: 2 }); } }
}
for (const [name, inputs] of [["student_t", { degrees: "0.5" }], ["student_t", { degrees: 1000001 }], ["chi_square", { degrees: "0.99" }], ["chi_square", { degrees: 1000001 }], ["f_distribution", { degrees_1: "0.5", degrees_2: 5 }], ["f_distribution", { degrees_1: 5, degrees_2: 1000001 }], ["lognormal", { mean_log: 31, deviation_log: 1 }], ["lognormal", { mean_log: "-30.5", deviation_log: 1 }], ["lognormal", { mean_log: 0, deviation_log: "5.1" }], ["gamma_distribution", { shape: "0.009", scale: 1 }], ["gamma_distribution", { shape: 1000001, scale: 1 }], ["pareto", { shape: "0.009", least: 1 }], ["pareto", { shape: 1001, least: 1 }], ["weibull", { shape: "0.04", scale: 1 }], ["weibull", { shape: 1001, scale: 1 }]])
  t.refuses(name, { ...inputs, of: "below", x: 1 });
for (const part of ["0", "1", "-0.1", "1.5", "97.5", ""]) t.refuses("normal_inverse", { part });
// A curve that goes up without end at its beginning has no height there.
t.refuses("chi_square", { degrees: 1, of: "density", x: 0 }); t.refuses("gamma_distribution", { shape: "0.5", scale: 1, of: "density", x: 0 }); t.refuses("weibull", { shape: "0.5", scale: 1, of: "density", x: 0 }); t.refuses("f_distribution", { degrees_1: 1, degrees_2: 5, of: "density", x: 0 });
t.check("chi_square", { degrees: 2, of: "density", x: 0 }, { value: Q("0.5") }); t.check("f_distribution", { degrees_1: 2, degrees_2: 9, of: "density", x: 0 }, { value: Q(1) }); t.check("exponential", { mean: 4, of: "density", x: 0 }, { value: Q("0.25") }); t.check("chi_square", { degrees: 3, of: "density", x: 0 }, { value: Q(0) }); t.check("weibull", { shape: 1, scale: 5, of: "density", x: 0 }, { value: Q("0.2") });
for (const inputs of [{ trials: 10, count: 11 }, { trials: 0, count: 0 }, { trials: 10, count: -1 }, { trials: 10, count: "2.5" }, { trials: 1000001, count: 1 }, { trials: 10, count: 2, chance: 101 }, { trials: 10, count: 2, chance: -1 }, { trials: 10, count: 2, of: "between" }, { trials: 10, count: 5, of: "between", up_to: 4 }, { trials: 10, count: 5, of: "between", up_to: 11 }, { trials: 10, count: 5, of: "about" }]) t.refuses("binomial", { chance: 20, of: "exactly", ...inputs });
for (const inputs of [{ mean: 0 }, { mean: -1 }, { mean: 100001 }, { mean: "0.0000001" }, { count: 1000001 }, { count: -1 }, { count: "1.5" }, { of: "between" }, { of: "between", up_to: 1 }]) t.refuses("poisson", { mean: 2, of: "exactly", count: 3, ...inputs });
for (const inputs of [{ successes: 0 }, { successes: 100001 }, { chance: "0.0000001" }, { count: 1000001 }, { chance: 0 }, { chance: 101 }, { counts: "trials", count: 2 }, { counts: undefined }, { of: "between" }, { of: "between", up_to: 3 }]) t.refuses("negative_binomial", { successes: 3, chance: 40, counts: "failures", of: "exactly", count: 4, ...inputs });
for (const inputs of [{ chance: 0 }, { chance: 101 }, { counts: "trials", count: 0 }, { counts: undefined }, { of: "between" }, { of: "between", up_to: 3 }]) t.refuses("geometric", { chance: 40, counts: "failures", of: "exactly", count: 4, ...inputs });
for (const outcomes of ["", "5=50;6=49", "5=50;6=51", "5=-10;6=110", "5=x", "5"]) t.refuses("expected_value", { outcomes });
t.refuses("expected_value", { outcomes: Array.from({ length: 1001 }, (_, i) => `${i}=${i ? 0 : 100}`).join(";") }, /1000/);
for (const inputs of [{ before: 101 }, { before: -1 }, { if_true: 101 }, { if_false: -1 }, { before: undefined }, { before: 0, if_false: 0 }, { before: 100, if_true: 0 }]) t.refuses("bayes", { before: 1, if_true: 90, if_false: 5, ...inputs });
for (const branches of ["", "up=60;down=41", "up=60;down=39", "up=60", "up=60=5;down=40", "up=100=1;up=0=1", "up=60;down=40;left > a=100", "up=60=5;down=40=3;up > a=100=5", "up=-10;down=110", "up=100;up > up=50;up > down=40", " > up=100", "up=50=1;down=50;down > =100=1"]) t.refuses("chance_tree", { branches });
t.refuses("chance_tree", { branches: Array.from({ length: 21 }, (_, i) => `${Array.from({ length: i + 1 }, (_, k) => `n${k}`).join(" > ")}=100`).join(";") }, /20/);
for (const name of ["permutations", "combinations"]) { for (const inputs of [{ things: 5, taken: 6 }, { things: 0, taken: 1 }, { things: -1, taken: 0 }, { things: 5, taken: "1.5" }, { things: 1000001, taken: 1 }, { things: 5, taken: 1000001, again: "yes" }, { things: 5 }, { taken: 5 }, { things: 5, taken: 2, again: "perhaps" }]) t.refuses(name, inputs); }
for (const inputs of [{ of: "share" }, { of: "share", margin: 0 }, { of: "share", margin: -1 }, { of: "mean", margin: 5 }, { of: "mean", margin: 5, deviation: 0 }, { of: "mean", margin: 5, deviation: -2 }, { of: "share", margin: 5, confidence: 0 }, { of: "share", margin: 5, confidence: 100 }, { of: "share", margin: 5, share: 101 }, { of: "share", margin: 5, share: 0 }, { of: "share", margin: 5, share: 100 }, { of: "share", margin: 100 }, { of: "share", margin: 5, deviation: 3 }, { of: "mean", margin: 5, deviation: 3, share: 50 }, { of: "share", margin: 5, population: 0 }, { margin: 5 }]) t.refuses("sample_size", { share: inputs.of === "share" ? 50 : undefined, ...inputs });

// The short names that people know give the same.
for (const f of catalogue().filter((f) => f.group === "Chance")) for (const name of f.also ?? []) { const a = ask(f.name, f.example), b = ask(name, f.example); t.holds(f.name, { name }, a.ok && b.ok && a.value === b.value, `${name} gives ${b.value ?? b.error}, and ${f.name} ${a.value ?? a.error}`); }
// The examples of the descriptions ---------------------------------------------------------------------------------------------------
for (const f of catalogue().filter((f) => f.group === "Chance" && f.name !== "normal")) { const r = ask(f.name, f.example), one = r.ok && f.example_value !== undefined && f.example_value !== null; t.holds(f.name, f.example, r.ok && (!one || clean(r.value) === clean(f.example_value)), `its example gives ${r.value ?? r.error}, and the description says ${f.example_value}`); }
t.end();
