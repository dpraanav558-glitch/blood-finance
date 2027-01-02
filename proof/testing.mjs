// Claim: the range for an average, the tests of averages, spreads, correlations, tables, ranks and signs, and the size and
// power of a test give the p-values, statistics and critical values of their definitions, refuse what would mislead, and
// every printed line gives its result again.
//
// How the right values are worked out, from the descriptions alone:
//   averages, spreads, sums of squares   exact fractions, with the sum of all pairs of differences for the spread
//   t, chi-square, F                     curves.mjs: finite sums and areas with about 75 digits
//   critical values                      the number whose distribution gives the level back
//   ranks                                for small groups every way to deal the ranks is listed and counted; for larger ones
//                                        the counts come from Gauss' product (1 - q^(m+1)) ... / (1 - q) ... for two groups and
//                                        from (1 + q)(1 + q^2) ... for pairs. Both are compared first.
//   signs                                exact fractions from Pascal's table
//   size of a test                       the smallest count whose power is not below the wished one, tried out
//   published examples                   the sleep of 10 patients (Cushny and Peebles 1905, used by Student 1908), and examples
//                                        of well-known programs and books, to their printed places
//
//   node testing.mjs             the same cases for everybody
//   node testing.mjs 7           other cases
//   node testing.mjs --spoil     changes every 50th reply, and must find all of these
import { proof, Q, R, sum, mean, ask, catalogue } from "./kit.mjs";
import * as C from "./curves.mjs";

const t = proof("testing");
const E = (n) => Q(1n, 10n ** BigInt(n)), ONE = Q(1), HALF = Q("0.5"), HUNDRED = Q(100);
const frac = (x) => C.out(x);
const clean = (x) => String(x).replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
/** The whole text on one line. */
const said = (reply) => `${reply.text} ${reply.steps ?? ""}`.replace(/\s+/g, " ");
const num = (reply) => Q(clean(reply.value));
const close = (a, b, within = E(14)) => { const off = a.sub(b).abs(); return off.cmp(within) <= 0 || off.cmp(b.abs().mul(within)) <= 0; };

// The distributions as [below, above] in fractions, and their inverses (kept, because the same levels come often).
const T = (n) => ({ both: (x) => C.student(n, x), height: (x) => C.studentHeight(n, x), guess: (z) => { const v = Q(n).toNumber(); return z + (z ** 3 + z) / (4 * v) + (5 * z ** 5 + 16 * z ** 3 + 3 * z) / (96 * v * v); }, name: `t${Q(n)}` });
const Z = { both: C.gauss, height: C.gaussHeight, guess: () => 1, name: "z" };
const X2 = (n) => ({ both: (x) => C.chi(n, x), height: (x) => C.chiHeight(n, x), guess: (z) => n * (1 - 2 / (9 * n) + z * Math.sqrt(2 / (9 * n))) ** 3, from: 0, name: `c${n}` });
const F = (m, n) => ({ both: (x) => C.fisher(m, n, x), height: (x) => C.fisherHeight(m, n, x), guess: (z) => { const a = 2 / (9 * m), b = 2 / (9 * n), q = 1 - b, r = (1 - a) * q; return ((r + z * Math.sqrt(Math.abs((1 - a) ** 2 * b + q * q * a - z * z * a * b))) / (q * q - z * z * b)) ** 3; }, from: 0, name: `f${m}/${n}` });
const at = (d, x) => d.both(x).map(frac);
const found = new Map();
const inverse = (d, p) => { const key = `${d.name} ${Q(p)}`; if (!found.has(key)) found.set(key, C.inverse(d.both, d.height, p, guess(d, p), d.from)); return found.get(key); };
/** A first guess, from the normal distribution. What comes out does not depend on it. */
const guess = (d, p) => { const v = d.guess(d === Z ? 0 : inverse(Z, p).toNumber()); return Number.isFinite(v) && Math.abs(v) < 1e6 && (d.from === undefined || v > 1e-6) ? Q(v.toFixed(12)) : 1; };
/** The p-value in percent of a statistic x, for a side. */
const pValue = (d, x, side = "two-sided") => { const [below, above] = at(d, x); return (side === "less" ? below : side === "greater" ? above : below.min(above).mul(2).min(1)).mul(100); };

// Samples -------------------------------------------------------------------------------------------------------------
/** Numbers with up to 6 decimals as whole numbers, a million times as large. */
const UNIT = 1000000n, scaled = (list) => list.map((x) => { const v = Q(x).mul(UNIT); if (v.bottom !== 1n) throw new Error("more than 6 decimals"); return v.top; });
/** The sum of squares around the average, from all pairs: sum of (a - b)^2 / n. */
const squares = (list) => { const v = scaled(list); let all = 0n; for (let i = 0; i < v.length; i++) for (let k = 0; k < i; k++) { const d = v[i] - v[k]; all += d * d; } return Q(all, UNIT * UNIT).div(list.length); };
const variance = (list) => squares(list).div(list.length - 1);
const numbers = (n, middle, spread, places) => Array.from({ length: n }, () => Q(middle).add(Q(t.decimal(-1, 1, 6)).mul(spread)).round(places).text(places));
const counts = () => t.one([() => t.pick(2, 12), () => t.pick(2, 12), () => t.pick(2, 40)])();
const level = () => t.one([undefined, undefined, "1", "10", "0.1", "5", "2.5", "1", "5", t.one(["0.000001", "0.001", "49.9999"]), t.decimal("0.01", "49.9", 2)]);
const side = () => t.one([undefined, "two-sided", "less", "greater"]);
/** A sample, as values or as its numbers; suffix is "", "_a" or "_b". */
function sample(name, middle, spread, withMean = true) {
  const suffix = name === "values" ? "" : `_${name}`;
  if (t.chance(65)) {
    const places = t.pick(0, 3); let v = numbers(counts(), middle, spread, places);
    if (v.every((x) => x === v[0])) v[0] = Q(v[0]).add(1).text();
    const q = v.map((x) => Q(x)); return { given: { [name]: v.join(t.one([" ", ";", "; "])) }, n: q.length, mean: mean(q), variance: variance(q) };
  }
  const m = t.decimal(Q(middle).sub(spread), Q(middle).add(spread), 2), s = Q(t.decimal("0.05", "1.2", 2)).mul(spread).text(4), n = t.one([t.pick(2, 30), t.pick(20, 400), t.pick(1000, 100000), t.pick(2, 500000)]);
  return { given: { ...(withMean ? { [`mean${suffix}`]: m } : {}), [`deviation${suffix}`]: s, [`count${suffix}`]: n }, n, mean: Q(m), variance: Q(s).pow(2) };
}
/** Has the p-value all its digits, and is the sentence about more than chance right? It must be there, and fit to the p-value and the level. */
const told = (p, lev) => (reply) => {
  const digits = C.promised(reply, p, 4); if (digits) return digits;
const text = said(reply), yes = /More than chance: the p-value/.test(text), no = /could well be chance: the p-value/.test(text), want = p.cmp(Q(lev ?? 5)) <= 0;
  if (yes === no) return "it does not say whether this is more than chance";
  return yes === want ? "" : `p is ${p.text(6)} and the level ${lev ?? 5}, and it says that it is ${yes ? "" : "not "}more than chance`;
};
/** The critical value for a symmetric distribution: what has the level beyond it, on the side that is asked. */
function critical(d, lev, sd) {
  const c = inverse(d, ONE.sub(Q(lev ?? 5).div(sd === undefined || sd === "two-sided" ? 200 : 100)));
  return sd === "less" ? c.neg() : c;
}
/** Low and high for two sides, one value otherwise. */
function criticals(d, lev, sd) {
  const l = Q(lev ?? 5).div(100);
  if (sd === "less") return { "critical value": inverse(d, l) };
  if (sd === "greater") return { "critical value": inverse(d, ONE.sub(l)) };
  return { "critical value, low": inverse(d, l.div(2)), "critical value, high": inverse(d, ONE.sub(l.div(2))) };
}

// A range for an average, and the test of one average ---------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const s = sample("values", t.pick(-100, 1000), t.one([1, 10, 100])), known = t.chance(25) ? t.decimal("0.1", 50, 2) : undefined, confidence = t.one([undefined, "90", "99", "95", "99.9", t.one(["1", "99.999999"]), t.decimal(1, "99.99", 2)]);
  const d = known ? Z : T(s.n - 1), error = R.sqrt((known ? Q(known).pow(2) : s.variance).div(s.n)), margin = inverse(d, ONE.add(Q(confidence ?? 95).div(100)).div(2)).mul(error);
  t.check("confidence_interval", { ...s.given, known, confidence }, { value: margin, steps: { low: s.mean.sub(margin), high: s.mean.add(margin) } });
}
for (let i = 0; i < 220; i++) {
  const middle = t.pick(-100, 1000), wide = t.one([1, 10, 100]), s = sample("values", middle, wide), known = t.chance(25) ? Q(t.decimal("0.2", "1.5", 2)).mul(wide).text(3) : undefined, sd = side(), lev = level();
  const compare = t.chance(5) ? s.mean.round(6).text(6) : Q(middle).add(Q(t.decimal("-0.9", "0.9", 3)).mul(wide)).text(3);
  const d = known ? Z : T(s.n - 1), error = R.sqrt((known ? Q(known).pow(2) : s.variance).div(s.n)), x = R.trim(s.mean.sub(compare).div(error)), p = pValue(d, x, sd);
  t.check("test_mean", { compare, ...s.given, known, side: sd, level: lev }, { value: p, steps: { "standard error": error, [known ? "z" : "t"]: x, ...(known ? {} : { "degrees of freedom": Q(s.n - 1) }), "critical value": critical(d, lev, sd) }, test: told(p, lev) });
}

// Two averages ----------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 220; i++) {
  const middle = t.pick(-100, 1000), wide = t.one([1, 10, 100]), a = sample("a", middle, wide), b = sample("b", Q(middle).add(Q(t.decimal(-1, 1, 2)).mul(wide)), t.one([wide, wide * 3])), spreads = t.one(["equal", "unequal"]), sd = side(), lev = level(), difference = t.chance(25) ? t.decimal(-5, 5, 2) : undefined;
  const va = a.variance.div(a.n), vb = b.variance.div(b.n);
  const pooled = a.variance.mul(a.n - 1).add(b.variance.mul(b.n - 1)).div(a.n + b.n - 2);
  const error = R.sqrt(spreads === "equal" ? pooled.mul(Q(1n, BigInt(a.n)).add(Q(1n, BigInt(b.n)))) : va.add(vb));
  const free = spreads === "equal" ? Q(a.n + b.n - 2) : R.trim(va.add(vb).pow(2).div(va.pow(2).div(a.n - 1).add(vb.pow(2).div(b.n - 1))));
  const d = T(free), x = R.trim(a.mean.sub(b.mean).sub(difference ?? 0).div(error)), p = pValue(d, x, sd);
  t.check("test_two_means", { spreads, ...a.given, ...b.given, difference, side: sd, level: lev }, { value: p, steps: { "standard error": error, t: x, "degrees of freedom": free, "critical value": critical(d, lev, sd) }, test: told(p, lev) });
}

// Spreads ------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const wide = t.one([1, 10, 100]), s = sample("values", t.pick(-100, 1000), wide, false), compare = Q(t.decimal("0.2", "1.3", 2)).mul(wide).text(3), sd = side(), lev = level(), d = X2(s.n - 1);
  const x = s.variance.mul(s.n - 1).div(Q(compare).pow(2)), p = pValue(d, x, sd);
  t.check("test_variance", { compare, ...s.given, side: sd, level: lev }, { value: p, steps: { "chi-square": x, "degrees of freedom": Q(s.n - 1), ...criticals(d, lev, sd) }, test: told(p, lev) });
}
for (let i = 0; i < 180; i++) {
  const wide = t.one([1, 10, 100]), a = sample("a", t.pick(-100, 1000), wide, false), b = sample("b", t.pick(-100, 1000), Q(wide).mul(t.decimal("0.5", 2, 1)), false), sd = side(), lev = level(), d = F(a.n - 1, b.n - 1);
  const x = a.variance.div(b.variance), p = pValue(d, x, sd);
  t.check("test_two_variances", { ...a.given, ...b.given, side: sd, level: lev }, { value: p, steps: { F: x, "degrees of freedom 1": Q(a.n - 1), "degrees of freedom 2": Q(b.n - 1), ...criticals(d, lev, sd) }, test: told(p, lev) });
}

// A correlation --------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const sd = side(), lev = level(); let given, r, n, r2;
  if (t.chance(65)) {
    n = t.one([t.pick(3, 12), t.pick(3, 30)]); const a = numbers(n, 0, 10, t.pick(0, 2)), pull = t.pick(-3, 3), b = a.map((x) => Q(x).mul(pull).div(3).add(t.decimal(-8, 8, 2)).text(2));
    const qa = a.map((x) => Q(x)), qb = b.map((x) => Q(x)), ma = mean(qa), mb = mean(qb), sa = squares(qa), sb = squares(qb), both = sum(qa.map((x, k) => x.sub(ma).mul(qb[k].sub(mb))));
    if (!sa.sign || !sb.sign) continue;
    r2 = both.pow(2).div(sa.mul(sb)); r = R.sqrt(r2); if (both.sign < 0) r = r.neg(); if (r2.eq(1)) continue;
    given = { a: a.join(" "), b: b.join(" ") };
  } else { const c = t.decimal("-0.99", "0.99", 3); n = t.one([t.pick(3, 40), t.pick(3, 2000), t.pick(3, 500000)]); r = Q(c); r2 = r.mul(r); given = { correlation: c, count: n }; }
  const x = R.trim(r.mul(R.sqrt(Q(n - 2).div(ONE.sub(r2))))), d = T(n - 2), p = pValue(d, x, sd);
  t.check("test_correlation", { ...given, side: sd, level: lev }, { value: p, steps: { ...(given.a ? { correlation: r } : {}), t: x, "degrees of freedom": Q(n - 2), "critical value": critical(d, lev, sd) }, test: told(p, lev) });
}

// A table of counts -------------------------------------------------------------------------------------------------------------------
function independence(table, yates, lev) {
  const rows = table.map((r) => r.reduce((a, b) => a + b, 0)), columns = table[0].map((_, k) => table.reduce((a, r) => a + r[k], 0)), all = rows.reduce((a, b) => a + b, 0);
  let x = Q(0), few = false;
  table.forEach((r, i) => r.forEach((o, k) => { const e = Q(BigInt(rows[i]) * BigInt(columns[k]), BigInt(all)); let off = e.sub(o).abs(); if (yates === "yes") off = off.sub(HALF.min(off)); x = x.add(off.mul(off).div(e)); if (e.lt(5)) few = true; }));
  const n = (rows.length - 1) * (columns.length - 1), d = X2(n), p = at(d, x)[1].mul(100);
  return { right: { value: p, steps: { "chi-square": x, "degrees of freedom": Q(n), "critical value": inverse(d, ONE.sub(Q(lev ?? 5).div(100))) } }, few, p };
}
for (let i = 0; i < 220; i++) {
  const r = t.chance(50) ? 2 : t.pick(2, 6), c = r === 2 && t.chance(60) ? 2 : t.pick(2, 6), high = t.one([10, 50, 1000]), table = Array.from({ length: r }, () => Array.from({ length: c }, () => t.pick(0, high)));
  if (table.some((x) => x.every((v) => !v)) || table[0].some((_, k) => table.every((x) => !x[k]))) continue;
  const yates = r === 2 && c === 2 ? t.one([undefined, "no", "yes", "yes"]) : t.one([undefined, "no"]), lev = level(), { right, few, p } = independence(table, yates, lev);
  t.check("test_independence", { table: table.map((x) => x.join(" ")).join(t.one([";", "; "])), yates, level: lev }, { ...right, test: (reply) => told(p, lev)(reply) || (/fewer than 5 are expected/.test(said(reply)) === few ? "" : `fewer than 5 expected: ${few}, and the note does not fit`) });
}
{ // 50 rows and columns, the largest table.
  const table = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => t.pick(1, 30)));
  t.check("test_independence", { table: table.map((x) => x.join(" ")).join(";") }, independence(table).right);
}

// Ranks ---------------------------------------------------------------------------------------------------------------------------------
/** The rank of each value among all, equal ones with the average, and the sum of t^3 - t over equal values. */
function ranks(list) {
  const v = scaled(list); let ties = 0;
  const r = v.map((x) => { let less = 0, same = 0; for (const y of v) if (y < x) less += 1; else if (y === x) same += 1; ties += same * same - 1; return Q(2 * less + same + 1).div(2); });
  return { r, ties: Q(ties) };
}
/** How often each U comes among all ways to deal the ranks: by listing them, or from Gauss' product. */
function listedU(m, n) {
  const all = new Array(m * n + 1).fill(0n);
  const go = (i, left, u) => { if (!left) { all[u - (m * (m + 1)) / 2] += 1n; return; } for (let k = i; k <= m + n - left + 1; k++) go(k + 1, left - 1, u + k); };
  go(1, m, 0); return all;
}
const gaussU = new Map();
function productU(m, n) {
  const key = `${m} ${n}`; if (gaussU.has(key)) return gaussU.get(key);
  const size = m * n + 1; let p = new Array(size).fill(0n); p[0] = 1n;
  for (let i = 1; i <= m; i++) {
    for (let k = size - 1; k >= n + i; k--) p[k] -= p[k - n - i]; // times 1 - q^(n+i)
    for (let k = i; k < size; k++) p[k] += p[k - i]; // divided by 1 - q^i
  }
  gaussU.set(key, p); return p;
}
function listedW(n) { const all = new Array((n * (n + 1)) / 2 + 1).fill(0n); for (let mask = 0; mask < 2 ** n; mask++) { let w = 0; for (let k = 0; k < n; k++) if (mask & (1 << k)) w += k + 1; all[w] += 1n; } return all; }
function productW(n) { let p = [1n]; for (let i = 1; i <= n; i++) { const q = new Array(p.length + i).fill(0n); p.forEach((v, k) => { q[k] += v; q[k + i] += v; }); p = q; } return p; }
for (const [m, n] of [[1, 1], [2, 3], [5, 4], [6, 6], [3, 9]]) t.holds("own ways, ranks", { m, n }, listedU(m, n).join() === productU(m, n).join(), "the two ways of this proof do not agree");
for (const n of [1, 4, 9]) t.holds("own ways, pairs", { n }, listedW(n).join() === productW(n).join(), "the two ways of this proof do not agree");
/** The exact p-value in percent of a statistic x in a list of counts. */
function exactP(all, x, sd) {
  let below = 0n, above = 0n, total = 0n; all.forEach((v, k) => { total += v; if (k <= x) below += v; if (k >= x) above += v; });
  const part = sd === "less" ? below : sd === "greater" ? above : 2n * (below < above ? below : above);
  return Q(part, total).min(1).mul(100);
}
/** With the normal distribution. Two-sided: nearer to the middle by 0.5, and not beyond it. One side: the 0.5 belongs to the found number. */
function normalP(x, middle, s2, sd, corrected) {
  const s = R.sqrt(s2); let off = x.sub(middle);
  if (corrected) off = sd === "less" ? off.add(HALF) : sd === "greater" ? off.sub(HALF) : off.sub(HALF.min(off.abs()).mul(off.sign));
  const z = R.trim(off.div(s)); return { z, p: pValue(Z, z, sd), s };
}
function ranked(of, a, b, { method, continuity, sd, lev }) {
  const qa = a.map((x) => Q(x)), qb = b.map((x) => Q(x)), want = method ?? "usual", corrected = (continuity ?? "yes") === "yes"; let x, middle, s2, lines, exact, all;
  if (of === "apart") {
    const m = BigInt(a.length), n = BigInt(b.length), N = a.length + b.length, { r, ties } = ranks([...qa, ...qb]), sumA = sum(r.slice(0, a.length));
    x = sumA.sub(Q(m * (m + 1n), 2n)); middle = Q(m * n, 2n); s2 = Q(m * n, 12n).mul(Q(N + 1).sub(N > 1 ? ties.div(N * (N - 1)) : 0));
    lines = { "rank sum": sumA, U: x }; exact = ties.sign === 0 && m <= 25n && n <= 25n; all = () => (N <= 12 ? listedU(a.length, b.length) : productU(a.length, b.length));
  } else {
    const d = qa.map((v, k) => v.sub(qb[k])).filter((v) => v.sign), n = d.length; if (!n) return null;
    const { r, ties } = ranks(d.map((v) => v.abs())); x = sum(r.filter((_, k) => d[k].sign > 0));
    middle = Q(n * (n + 1)).div(4); s2 = Q(n * (n + 1) * (2 * n + 1)).div(24).sub(ties.div(48)); lines = { W: x }; exact = ties.sign === 0 && n <= 25; all = () => (n <= 10 ? listedW(n) : productW(n));
  }
  if (want === "exact" && !exact) return null;
  if (exact && want !== "normal") { const p = exactP(all(), Number(x.text()), sd); return { right: { value: p, steps: lines, test: told(p, lev) }, exact: true }; }
  if (!s2.sign) return null;
  const { z, p, s } = normalP(x, middle, s2, sd, corrected);
  return { right: { value: p, steps: { ...lines, middle, "standard deviation": s, z, "critical value": critical(Z, lev, sd) }, test: told(p, lev) }, exact: false };
}
for (let i = 0; i < 420; i++) {
  const of = t.one(["apart", "pairs"]), n = t.one([t.pick(1, 8), t.pick(3, 12), t.pick(8, 25), t.pick(20, 40)]), m = of === "pairs" ? n : t.one([t.pick(1, 8), t.pick(3, 12), t.pick(8, 25), t.pick(20, 40)]), places = t.one([0, 1, 4, 4, 4]), shift = t.one([0, 0, 2, -3, 5, -6]);
  const a = numbers(n, shift, 10, places), b = numbers(m, 0, 10, places), o = { method: t.one([undefined, "usual", "normal", "normal", "exact"]), continuity: t.one([undefined, "yes", "no"]), sd: side(), lev: level() };
  const inputs = { of, a: a.join(" "), b: b.join(" "), method: o.method, continuity: o.continuity, side: o.sd, level: o.lev }, r = ranked(of, a, b, o);
  if (r) t.check("test_ranks", inputs, r.right); else t.refuses("test_ranks", inputs);
}
{ // The largest lists.
  const a = numbers(1000, 0, 10, 2), b = numbers(1000, 1, 10, 2), o = {};
  for (const of of ["apart", "pairs"]) t.check("test_ranks", { of, a: a.join(" "), b: b.join(" ") }, ranked(of, a, b, o).right);
}

// Signs -----------------------------------------------------------------------------------------------------------------------------------
const pascal = [[1n]];
const ways = (n, k) => { while (pascal.length <= n) { const a = pascal.at(-1); pascal.push([1n, ...a.slice(1).map((v, i) => v + a[i]), 1n]); } return pascal[n][k]; };
for (let i = 0; i < 180; i++) {
  const n = t.one([t.pick(1, 12), t.pick(1, 40), t.pick(50, 300)]), v = numbers(n, t.one([0, 0, 1, -2, 4]), 10, t.pick(0, 2)), compare = t.chance(40) ? t.pick(-3, 3).toString() : undefined, sd = side(), lev = level();
  const more = v.filter((x) => Q(x).gt(compare ?? 0)).length, less = v.filter((x) => Q(x).lt(compare ?? 0)).length, all = more + less, inputs = { values: v.join(" "), compare, side: sd, level: lev };
  if (!all) { t.refuses("test_signs", inputs); continue; }
  const p = exactP(Array.from({ length: all + 1 }, (_, k) => ways(all, k)), more, sd);
  t.check("test_signs", inputs, { value: p, steps: { above: Q(more), below: Q(less) }, test: told(p, lev) });
}

// Size and power ----------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 260; i++) {
  const of = t.one(["size", "power"]), means = t.one(["one", "two"]), deviation = t.decimal("0.5", 50, 1), ratio = t.one([() => t.decimal("0.1", 2, 2), () => t.decimal("0.02", "0.3", 3), () => t.decimal(1, 4, 1)])(), difference = Q(deviation).mul(ratio).mul(t.one([1, -1])).text(4), sd = t.one([undefined, "two-sided", "one-sided"]), lev = level();
  const two = (sd ?? "two-sided") === "two-sided", z = inverse(Z, ONE.sub(Q(lev ?? 5).div(two ? 200 : 100))), per = Q(difference).abs().div(deviation), inputs = { of, means, difference, deviation, side: sd, level: lev };
  const powerAt = (n) => at(Z, R.trim(per.mul(R.sqrt(means === "two" ? Q(n).div(2) : n)).sub(z)))[0].mul(100);
  if (of === "power") { inputs.count = t.one([t.pick(1, 50), t.pick(2, 1000), t.pick(1, 1000000)]); t.check("test_power", inputs, { value: powerAt(inputs.count), test: (reply) => C.promised(reply, powerAt(inputs.count)) }); continue; }
  inputs.power = t.one(["80", "90", "95", "99", "99.999999", t.decimal(55, "99.9", 1), t.decimal(Q(lev ?? 5).add("0.01"), "99.9", 2)]);
  // The smallest count whose power is enough, by doubling and halving.
  let low = 0, high = 1; while (powerAt(high).lt(inputs.power)) { low = high; high *= 2; }
  while (high - low > 1) { const mid = Math.floor((low + high) / 2); if (powerAt(mid).lt(inputs.power)) low = mid; else high = mid; }
  t.check("test_power", inputs, { value: Q(high), exact: true });
}

// Published examples, to their printed places --------------------------------------------------------------------------------------------------
const printed = (name, inputs, text, steps = {}) => { const unit = (x) => Q(1n, 2n * 10n ** BigInt((x.split(".")[1] ?? "").length)), places = (x) => (x.split(".")[1] ?? "").length;
  t.check(name, inputs, { value: Q(text), within: unit(text).add(E(12)), test: (r) => { if (!num(r).round(places(text)).eq(text)) return `${r.value} is not printed as ${text}`; for (const [k, v] of Object.entries(steps)) { const s = (r.answer?.steps ?? []).find((x) => x.name === k); if (!s) return `there is no line ${k}`; if (!Q(clean(s.value)).round(places(v)).eq(v)) return `${k} is ${s.value}, and not ${v}`; } return ""; } }); };
// The extra hours of sleep of 10 patients with two drugs.
const sleepA = "0.7 -1.6 -0.2 -1.2 -0.1 3.4 3.7 0.8 0 2", sleepB = "1.9 0.8 1.1 0.1 -0.1 4.4 5.5 1.6 4.6 3.4", sleep = sleepA.split(" ").map((x, k) => Q(x).sub(sleepB.split(" ")[k]).text()).join(" ");
printed("test_mean", { values: sleep, compare: 0 }, "0.2833", { t: "-4.0621", "degrees of freedom": "9" });
printed("test_two_means", { spreads: "unequal", a: sleepA, b: sleepB }, "7.939", { t: "-1.8608", "degrees of freedom": "17.776" });
printed("test_two_means", { spreads: "equal", a: sleepA, b: sleepB }, "7.919", { t: "-1.8608", "degrees of freedom": "18" });
t.check("confidence_interval", { values: sleep }, { value: Q("0.87988585"), within: E(7), steps: { low: Q("-2.4598858"), high: Q("-0.7001142") } });
// Hollander and Wolfe, Nonparametric Statistical Methods: 9 patients before and after, and water through a membrane.
printed("test_ranks", { of: "pairs", a: "1.83 0.50 1.62 2.48 1.68 1.88 1.55 3.06 1.30", b: "0.878 0.647 0.598 2.05 1.06 1.29 1.06 3.14 1.29", side: "greater" }, "1.953", { W: "40" });
printed("test_ranks", { of: "apart", a: "0.80 0.83 1.89 1.04 1.45 1.38 1.91 1.64 0.73 1.46", b: "1.15 0.88 0.90 0.74 1.21", side: "greater" }, "12.72", { U: "35" });
// Agresti, Categorical Data Analysis: sex and party of 2757 people.
printed("test_independence", { table: "762 327 468;484 239 477" }, "0.00002954", { "chi-square": "30.070", "degrees of freedom": "2" });
// Tables of critical values. Mann-Whitney, 5% two-sided: 5 and 5 values U = 2. Wilcoxon: 10 pairs W = 8, 6 pairs W = 0.
const order = (m, n, u) => { const all = productU(m, n); return exactP(all, u, "two-sided"); };
t.holds("own ways, tables", {}, order(5, 5, 2).lt(5) && order(5, 5, 3).gt(5) && order(10, 10, 23).lt(5) && order(10, 10, 24).gt(5) && exactP(productW(10), 8, "two-sided").lt(5) && exactP(productW(10), 9, "two-sided").gt(5) && exactP(productW(6), 0, "two-sided").lt(5), "the tables of critical values are not met");
t.check("test_ranks", { of: "apart", a: "1 2 3 5 6", b: "4 7 8 9 10" }, { value: Q(8n, 252n).mul(100), steps: { U: Q(2) } });
t.check("test_ranks", { of: "pairs", a: "1 2 3 4 5 6", b: "0 0 0 0 0 0" }, { value: Q("3.125"), steps: { W: Q(21) } });
// 63 in each group: half a standard deviation, 5% two-sided, a power of 80%, by the normal distribution. 32 for one average.
t.check("test_power", { of: "size", means: "two", difference: 5, deviation: 10, power: 80 }, { value: Q(63), exact: true });
t.check("test_power", { of: "size", means: "one", difference: 5, deviation: 10, power: 80 }, { value: Q(32), exact: true });

// Between two replies ------------------------------------------------------------------------------------------------------------------------------
const both = (name, one, two, true_, why, other = name) => { const a = ask(name, one), b = ask(other, two); t.holds(name, { one, two }, a.ok && b.ok && true_(num(a), num(b), a, b), `${why}: ${a.value ?? a.error} and ${b.value ?? b.error}`); };
const same = (a, b) => close(a, b), hundred = (a, b) => close(a.add(b), HUNDRED);
for (let i = 0; i < 30; i++) {
  const v = numbers(t.pick(3, 15), 50, 10, 1), w = numbers(t.pick(3, 15), 55, 20, 1); if (new Set(v).size < 2 || new Set(w).size < 2) continue;
  const A = v.join(" "), B = w.join(" "), q = v.map((x) => Q(x)), compare = t.decimal(45, 60, 2);
  both("test_mean", { values: A, compare, side: "less" }, { values: A, compare, side: "greater" }, hundred, "less and greater are not 100 together");
  // At the end of a 95% range the p-value is 5.
  const range = ask("confidence_interval", { values: A }), low = range.ok && range.answer?.steps?.find((s) => s.name === "low"), edge = low && ask("test_mean", { values: A, compare: clean(low.value) });
  t.holds("confidence_interval", { values: A }, edge && edge.ok && close(num(edge), Q(5), E(11)), `the test at the end of the range gives ${edge && (edge.value ?? edge.error)}, not 5`);
  for (const spreads of ["equal", "unequal"]) {
    both("test_two_means", { spreads, a: A, b: B }, { spreads, a: B, b: A }, same, "the groups the other way round");
    both("test_two_means", { spreads, a: A, b: B, side: "less" }, { spreads, a: B, b: A, side: "greater" }, same, "the groups and the side the other way round");
  }
  both("test_two_variances", { a: A, b: B }, { a: B, b: A }, same, "the groups the other way round");
  both("test_variance", { values: A, compare: 7, side: "less" }, { values: A, compare: 7, side: "greater" }, hundred, "less and greater are not 100 together");
  both("test_ranks", { of: "apart", a: A, b: B, side: "less" }, { of: "apart", a: B, b: A, side: "greater" }, same, "the groups and the side the other way round");
  const pair = w.slice(0, v.length), other = v.slice(0, pair.length);
  if (pair.length > 2 && new Set(pair).size > 1 && new Set(other).size > 1) {
    both("test_correlation", { a: other.join(" "), b: pair.join(" ") }, { a: pair.join(" "), b: other.join(" ") }, same, "a and b the other way round");
    const diff = other.map((x, k) => Q(x).sub(pair[k]).text());
    if (diff.some((x) => x !== "0")) both("test_ranks", { of: "pairs", a: other.join(" "), b: pair.join(" "), side: "less" }, { of: "pairs", a: pair.join(" "), b: other.join(" "), side: "greater" }, same, "the pairs and the side the other way round");
  }
  // A 2 by 2 table turned around, and its chi-square is the square of a z.
  const [x, y, z, u] = [1, 2, 3, 4].map(() => t.pick(3, 60));
  both("test_independence", { table: `${x} ${y};${z} ${u}` }, { table: `${x} ${z};${y} ${u}` }, same, "rows and columns the other way round");
  const ms = q.map((k) => k.sub(compare)); both("test_signs", { values: A, compare }, { values: ms.map((k) => k.text()).join(" ") }, same, "compared with a number, or the differences with 0");
  // The size for a power has this power, and one fewer has not.
  const power = { means: t.one(["one", "two"]), difference: t.decimal(1, 9, 1), deviation: 10 }, size = ask("test_power", { ...power, of: "size", power: 85 });
  if (size.ok && num(size).gt(1)) both("test_power", { ...power, of: "power", count: size.value }, { ...power, of: "power", count: num(size).sub(1).text() }, (a, b) => a.cmp(85) >= 0 && b.lt(85), "the size does not fit to its power"); else t.holds("test_power", power, size.ok, `refused: ${size.error}`);
}

// What must be refused ------------------------------------------------------------------------------------------------------------------------------
const many = (n) => Array.from({ length: n }, (_, i) => i % 7).join(" "), V = "48 52 51 47 55 49", W = "58 54 60 42 57 61";
const levels = (name, good) => { for (const lev of ["0", "50", "-1", "60", "x"]) t.refuses(name, { ...good, level: lev }, /level/); };
const sides = (name, good) => t.refuses(name, { ...good, side: "left" }, /side/);
for (const inputs of [{}, { values: "5" }, { values: "" }, { values: "5 a" }, { values: many(10001) }, { mean: 5 }, { mean: 5, deviation: 2 }, { mean: 5, count: 10 }, { mean: 5, deviation: 2, count: 1 }, { mean: 5, deviation: -2, count: 10 }, { values: V, confidence: 0 }, { values: V, confidence: 100 }, { values: V, known: 0 }, { values: V, known: -1 }]) t.refuses("confidence_interval", inputs);
for (const inputs of [{}, { values: "5" }, { values: many(10001) }, { mean: 5, deviation: 2 }, { mean: 5, deviation: 2, count: 1 }, { mean: 5, deviation: -2, count: 10 }, { values: V, known: 0 }, { values: V, compare: undefined }]) t.refuses("test_mean", { compare: 50, ...inputs });
// All values are equal: there is no spread, and no t.
t.refuses("test_mean", { compare: 4, values: "5 5 5" }); t.refuses("test_mean", { compare: 5, values: "5 5 5" });
for (const inputs of [{}, { a: V }, { a: V, b: "5" }, { a: "5", b: V }, { spreads: undefined, a: V, b: W }, { a: "5 5 5", b: "6 6 6" }, { a: V, mean_b: 5, deviation_b: 2 }, { mean_a: 5, deviation_a: 1, count_a: 1, b: V }]) t.refuses("test_two_means", { spreads: "equal", ...inputs });
for (const inputs of [{}, { values: "5" }, { values: V, compare: 0 }, { values: V, compare: -2 }, { deviation: 2 }, { deviation: 2, count: 1 }]) t.refuses("test_variance", { compare: 2, ...inputs });
for (const inputs of [{}, { a: V }, { a: V, b: "5" }, { a: V, b: "5 5 5" }, { deviation_a: 2, b: V }]) t.refuses("test_two_variances", inputs);
for (const inputs of [{}, { a: "1 2" , b: "1 3" }, { a: "1 2 3", b: "1 2" }, { a: "1 2 3", b: "5 5 5" }, { correlation: "1", count: 5 }, { correlation: "-1", count: 5 }, { correlation: "0.5", count: 2 }, { correlation: "0.5" }, { correlation: "1.2", count: 9 }, { a: "1 2 3", b: "2 4 6" }]) t.refuses("test_correlation", inputs);
for (const table of ["", "30 10", "30;20", "30 10;20", "30 10;20 -1", "30 10;20 1.5", "0 0;20 40", "0 10;0 40", "30 x;20 40", Array(51).fill("1 1").join(";")]) t.refuses("test_independence", { table });
t.refuses("test_independence", { table: "30 10 5;20 40 5", yates: "yes" });
for (const inputs of [{ a: "" }, { b: "" }, { of: undefined }, { of: "pairs", b: "1 2" }, { a: many(1001) }, { a: "1 2 2", b: "2 3", method: "exact" }, { a: many(26), b: "100 101", method: "exact" }, { a: "5 5 5", b: "5 5", of: "apart" }, { a: "5 5 5", b: "5 5 5", of: "pairs" }, { method: "best" }, { continuity: "perhaps" }]) t.refuses("test_ranks", { of: "apart", a: V, b: W, ...inputs });
for (const inputs of [{ values: "" }, { values: "0 0 0" }, { values: "5 5", compare: 5 }, { values: many(10001) }]) t.refuses("test_signs", inputs);
for (const inputs of [{ difference: 0 }, { deviation: 0 }, { deviation: -1 }, { power: undefined }, { power: 100 }, { power: 5 }, { power: 3 }, { of: "power" }, { of: "power", count: 0 }, { means: "three" }, { side: "less" }, { of: undefined }]) t.refuses("test_power", { of: "size", means: "two", difference: 5, deviation: 10, power: 80, ...inputs });
for (const [name, good] of [["test_mean", { values: V, compare: 50 }], ["test_two_means", { spreads: "equal", a: V, b: W }], ["test_variance", { values: V, compare: 2 }], ["test_two_variances", { a: V, b: W }], ["test_correlation", { a: V, b: W }], ["test_ranks", { of: "apart", a: V, b: "58 54 60 42.5 57 61" }], ["test_signs", { values: "1 2 -3" }], ["test_independence", { table: "30 10;20 40" }], ["test_power", { of: "size", means: "two", difference: 5, deviation: 10, power: 80 }]]) { levels(name, good); if (name !== "test_independence") sides(name, good); }

// A p-value that is just the level counts as more than chance: 2 of 20 ways, and 2 of 32.
for (const [name, inputs, p, lev] of [["test_ranks", { of: "apart", a: "1 2 3", b: "4 5 6" }, Q(10), "10"], ["test_signs", { values: "1 2 3 4 5" }, Q("6.25"), "6.25"]]) for (const l of [lev, Q(lev).sub("0.000001").text()]) t.check(name, { ...inputs, level: l }, { value: p, test: told(p, l) });
// The short names that people know give the same.
for (const f of catalogue().filter((f) => f.group === "Tests")) for (const name of f.also ?? []) { const a = ask(f.name, f.example), b = ask(name, f.example); t.holds(f.name, { name }, a.ok && b.ok && a.value === b.value, `${name} gives ${b.value ?? b.error}, and ${f.name} ${a.value ?? a.error}`); }
// The examples of the descriptions ------------------------------------------------------------------------------------------------------------------
for (const f of catalogue().filter((f) => f.group === "Tests")) { const r = ask(f.name, f.example); t.holds(f.name, f.example, r.ok && clean(r.value) === clean(f.example_value), `its example gives ${r.value ?? r.error}, and the description says ${f.example_value}`); }
t.end();
