// Claim: averages, percentiles, spread, lean, tails, ranks, outliers and groups give the numbers of their definitions,
// refuse what has no answer, and every printed line gives its result again.
//
// How the right values are worked out, from the descriptions alone, with exact fractions:
//   sorting      nothing is sorted. The k-th smallest number is the one with fewer than k numbers below it and at least
//                k numbers at or below it, found by counting. Ranks are counted the same way.
//   squares      the sum of squared distances is the sum over all pairs (a - b)^2 / n, and the one of products the same
//                with (a - b)(c - d). No average is needed for it. Long lists use the sum of squares less square of the sum.
//   roots        taken once, at the end, with 60 decimals.
//   tau          every pair is looked at.
//   groups       every number is put into its group by asking each group whether the number lies in it.
// Cases from books and official pages stand at the end, with their source.
//
//   node statistics.mjs             the same cases for everybody
//   node statistics.mjs 7           other cases
//   node statistics.mjs --spoil     changes a number in some replies, and must find all of these
import { proof, Q, R, sum, mean } from "./kit.mjs";
import { tables } from "./chance.mjs";

const t = tables(proof("statistics"));

// The definitions --------------------------------------------------------------------------------------------------------
const nth = (list, k) => list.find((v) => { const below = list.filter((w) => w.lt(v)).length; return below < k && k <= below + list.filter((w) => w.eq(v)).length; });
const middle = (list) => { const n = list.length; return n % 2 ? nth(list, (n + 1) / 2) : nth(list, n / 2).add(nth(list, n / 2 + 1)).div(2); };
/** The percentile, or null where the rule has none. */
function part(list, percent, rule) {
  const n = list.length, p = Q(percent).div(100);
  if (rule === "nearest") return nth(list, Math.max(1, p.mul(n).ceil().toNumber()));
  const place = rule === "exclusive" ? p.mul(n + 1) : p.mul(n - 1).add(1);
  if (place.lt(1) || place.gt(n)) return null;
  const low = place.floor().toNumber(), rest = place.sub(low), a = nth(list, low);
  return rest.sign === 0 ? a : a.add(rest.mul(nth(list, low + 1).sub(a)));
}
/** The sum of the products of the distances from the averages, over all pairs of numbers. */
function together(a, b) {
  const n = a.length;
  if (n > 60) return sum(a.map((x, i) => x.mul(b[i]))).sub(sum(a).mul(sum(b)).div(n));
  let total = Q(0);
  for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) total = total.add(a[i].sub(a[j]).mul(b[i].sub(b[j])));
  return total.div(n);
}
const square = (list, spread) => together(list, list).div(spread === "sample" ? list.length - 1 : list.length);
const ranks = (list) => list.map((v) => Q(1 + list.filter((w) => w.lt(v)).length + list.filter((w) => w.eq(v)).length).add(list.filter((w) => w.lt(v)).length).div(2));
const RULES = ["inclusive", "exclusive", "nearest"], SPREADS = ["sample", "population"];
const near = (text, want) => Q(String(text).replace(/,|%/g, "")).sub(want).abs().cmp(want.abs().max(1).mul(Q(1n, 10n ** 14n))) <= 0;

// The cases ---------------------------------------------------------------------------------------------------------------
/** A list of numbers as text: small or large, with few or many equal ones, sometimes all equal, sometimes one alone. */
function numbers(least = 1, most = 30, above0 = false) {
  const kind = t.pick(1, 9), low = above0 ? "0.01" : undefined;
  const make = {
    1: () => t.decimal(low ?? -10, 10, 0), 2: () => String(t.pick(above0 ? 1 : -3, 6)), 3: () => t.decimal(low ?? -1000, 1000, 2),
    4: () => t.decimal(low ?? -1e7, 1e7, 2), 5: () => t.decimal(above0 ? "0.000001" : -0.01, 0.01, 6), 6: () => t.decimal(100, 110, 4),
    7: () => String(t.pick(above0 ? 1 : -1e9, 1e9)), 8: () => t.decimal(low ?? -50, 50, 1), 9: () => String(t.pick(1, 3) * 5),
  }[kind];
  let list = t.list(least, t.chance(10) ? least + 1 : most, make);
  if (above0) list = list.map((x) => (Q(x).sign > 0 ? x : "1"));
  if (t.chance(4)) list = list.map(() => list[0]);
  return list;
}
const asList = (list) => (t.chance(50) ? list.join(" ") : list);
const QS = (list) => list.map((x) => Q(x));
const maybe = (object, key, value, standard) => { if (value !== standard || t.chance(50)) object[key] = value; return object; };

for (let i = 0; i < 160; i++) {
  // The harmonic average, with and without weights.
  const pos = numbers(1, 20, true), q = QS(pos);
  t.check("harmonic_mean", { values: asList(pos) }, { value: Q(pos.length).div(sum(q.map((x) => Q(1).div(x)))) });
  const heavy = pos.map(() => t.decimal("0.01", 100, 2)), hq = QS(heavy).map((x) => x.max("0.01"));
  t.check("harmonic_mean", { values: asList(pos), weights: hq }, { value: sum(hq).div(sum(hq.map((w, k) => w.div(q[k])))) });

  // The weighted average. Weights of 0 are allowed.
  const list = numbers(1, 20), lq = QS(list);
  const weights = list.map(() => (t.chance(10) ? "0" : t.decimal(0, t.one([1, 100, 1e6]), 2)));
  if (weights.every((w) => Q(w).sign === 0)) weights[0] = "3";
  const all = sum(QS(weights));
  t.check("weighted_mean", { values: asList(list), weights: asList(weights) }, { value: lq.reduce((a, x, k) => a.add(x.mul(weights[k]).div(all)), Q(0)), within: "0.0000000000001" });

  // The middle, and the most common one.
  const some = numbers(1, 31), sq = QS(some);
  t.check("median", { values: asList(some) }, { value: middle(sq) });
  const often = sq.map((x) => sq.filter((y) => y.eq(x)).length), most = Math.max(...often);
  if (most === 1 && some.length > 1) t.refuses("mode", { values: asList(some) });
  else {
    const named = sq.filter((x, k) => often[k] === most && sq.findIndex((y) => y.eq(x)) === k);
    t.check("mode", { values: asList(some) }, { value: named[0], exact: true, test: (r) => {
      // All of them are named, in the order in which they first stand there.
      const text = r.text.replace(/(\d),(?=\d)/g, "$1").split("\n").slice(1).join(" ");
      let at = -1;
      const words = [...text.matchAll(/-?\d+(\.\d+)?/g)].map((m) => m[0]);
      for (const x of named) { at = words.findIndex((w, k) => k > at && Q(w).eq(x)); if (at < 0) return `the working does not name ${named.join(", ")} in this order`; }
      return "";
    } });
  }

  // Without the ends.
  const long = numbers(1, 40), gq = QS(long), n = long.length;
  const percent = t.one(["0", "10", "20", "25", "50", "99.99", t.decimal(0, "99.9", 2), t.decimal(0, 50, 0)]);
  const k = Q(percent).mul(n).div(200).floor().toNumber(), low = nth(gq, k + 1), high = nth(gq, n - k);
  const ends = t.one(["leave", "cap"]);
  let kept = 0, total = Q(0);
  if (ends === "cap") total = sum(gq.map((x) => x.max(low).min(high)));
  else for (let j = k + 1; j <= n - k; j++) { total = total.add(nth(gq, j)); kept++; }
  t.check("trimmed_mean", maybe({ values: asList(long), percent }, "ends", ends, "leave"), { value: total.div(ends === "cap" ? n : kept), within: "0.0000000000001" });

  // Percentiles, by all three rules.
  for (const rule of RULES) {
    const p = t.one(["0", "25", "50", "75", "90", "100", t.decimal(0, 100, 1), t.decimal(0, 100, 3), String(t.pick(0, 100))]), right = part(gq, p, rule);
    const given = maybe({ values: asList(long), percent: p }, "rule", rule, "inclusive");
    if (right === null) t.refuses("percentile", given); else t.check("percentile", given, { value: right });
  }

  // Spread.
  const spread = t.one(SPREADS), two = numbers(spread === "sample" ? 2 : 1, 30), tq = QS(two);
  const v = square(tq, spread), middle_ = mean(tq), wide = R.sqrt(v);
  t.table("variance", { values: asList(two), spread }, { value: v, steps: { "standard deviation": wide } });
  const around = t.one(["mean", "median"]), from = around === "mean" ? middle_ : middle(tq);
  t.check("mean_deviation", maybe({ values: asList(two) }, "around", around, "mean"), { value: mean(tq.map((x) => x.sub(from).abs())) });
  if (middle_.sign === 0) t.refuses("variation", { values: asList(two), spread }, /average/);
  else t.check("variation", { values: asList(two), spread }, { value: wide.mul(100).div(middle_.abs()), within: "0.0000000000001" });

  // Quartiles.
  const rule = t.one(RULES), [q1, q2, q3] = ["25", "50", "75"].map((p) => part(gq, p, rule));
  const given = maybe({ values: asList(long) }, "rule", rule, "inclusive");
  if (q1 === null || q3 === null) { t.refuses("quartile_deviation", given); t.refuses("quartile_skewness", given); }
  else {
    const both = q3.add(q1);
    t.table("quartile_deviation", given, { value: q3.sub(q1).div(2), within: "0.0000000000001", ...(both.sign ? { steps: { coefficient: q3.sub(q1).div(both) } } : { none: ["coefficient"] }) });
    if (q3.eq(q1)) t.refuses("quartile_skewness", given, /quartile/);
    else t.check("quartile_skewness", given, { value: both.sub(q2.mul(2)).div(q3.sub(q1)) });
  }

  // Lean and tails.
  const shape = numbers(spread === "sample" ? 4 : 2, 30), pq = QS(shape), m = mean(pq), count = shape.length;
  const s2 = square(pq, spread), cubes = sum(pq.map((x) => x.sub(m).pow(3))), fourth = sum(pq.map((x) => x.sub(m).pow(4)));
  if (s2.sign === 0) { t.refuses("skewness", { values: asList(shape), spread }); t.refuses("kurtosis", { values: asList(shape), spread }); }
  else {
    const c = Q(count), z3 = cubes.div(s2.mul(R.sqrt(s2))), z4 = fourth.div(s2.mul(s2));
    t.check("skewness", { values: asList(shape), spread }, { value: spread === "sample" ? z3.mul(c).div((count - 1) * (count - 2)) : z3.div(c), within: "0.0000000000001" });
    t.check("kurtosis", { values: asList(shape), spread }, { value: spread === "sample"
      ? z4.mul(count * (count + 1)).div((count - 1) * (count - 2) * (count - 3)).sub(Q(3 * (count - 1) ** 2).div((count - 2) * (count - 3)))
      : z4.div(c).sub(3), within: "0.0000000000001" });
  }

  // Two lists.
  const b = shape.map((x) => (t.chance(30) ? x : t.decimal(-100, 100, 1))), bq = QS(b);
  t.check("covariance", { a: asList(shape), b: asList(b), spread }, { value: together(pq, bq).div(spread === "sample" ? count - 1 : count), within: "0.0000000000001" });
  for (const how of ["spearman", "kendall"]) {
    const inputs = maybe({ a: asList(shape), b: asList(b) }, "rule", how, "spearman");
    let top, bottom;
    if (how === "spearman") { const ra = ranks(pq), rb = ranks(bq); top = together(ra, rb); bottom = together(ra, ra).mul(together(rb, rb)); }
    else {
      let same = 0, tiesA = 0, tiesB = 0, pairs = 0;
      for (let x = 0; x < count; x++) for (let y = 0; y < x; y++) { const da = pq[x].cmp(pq[y]), db = bq[x].cmp(bq[y]); pairs++; same += da * db; tiesA += !da; tiesB += !db; }
      top = Q(same); bottom = Q((pairs - tiesA) * (pairs - tiesB));
    }
    if (bottom.sign === 0) t.refuses("rank_correlation", inputs); else t.check("rank_correlation", inputs, { value: top.div(R.sqrt(bottom)) });
  }

  // One number against the average.
  const value = t.decimal(-1000, 1000, 3), average = t.decimal(-1000, 1000, 3), deviation = Q(t.decimal("0.001", t.one([1, 100, 1000]), 3)).max("0.001");
  t.check("z_score", { value, mean: average, deviation }, { value: Q(value).sub(average).div(deviation) });

  // Outliers.
  const how = t.one(["fences", "deviations"]), times = t.chance(40) ? undefined : Q(t.decimal("0.1", 4, 1)).max("0.1").text();
  const odd = numbers(2, 30); if (t.chance(60)) odd[t.pick(0, odd.length - 1)] = t.decimal(-5000, 5000, 1);
  const oq = QS(odd), used = Q(times ?? (how === "fences" ? "1.5" : "3")), by = { values: asList(odd), times };
  maybe(by, "how", how, "fences");
  let lower, upper;
  if (how === "fences") {
    maybe(by, "rule", rule, "inclusive");
    const a = part(oq, "25", rule), c = part(oq, "75", rule);
    if (a === null || c === null) { t.refuses("outliers", by); continue; }
    lower = a.sub(used.mul(c.sub(a))); upper = c.add(used.mul(c.sub(a)));
  } else {
    maybe(by, "spread", spread, "sample");
    const d = R.sqrt(square(oq, spread)).mul(used);
    lower = mean(oq).sub(d); upper = mean(oq).add(d);
  }
  const out = oq.filter((x) => x.lt(lower) || x.gt(upper));
  t.table("outliers", by, { value: Q(out.length), exact: true, steps: { "low limit": lower, "high limit": upper }, within: "0.0000000000001", more: (r) => {
    const lines = r.answer.steps.filter((s) => s.name === "outlier").map((s) => s.value);
    return lines.length === out.length && lines.every((x, j) => Q(x).eq(out[j])) ? "" : `the lines "outlier" have ${lines.join(", ")}, not ${out.join(", ")}`;
  } });
}

// Groups: each number is asked for in each group.
for (let i = 0; i < 160; i++) {
  const list = numbers(1, 40), q = QS(list), low = q.reduce((a, b) => a.min(b)), high = q.reduce((a, b) => a.max(b));
  const space = high.sub(low), edge = t.one(["lower", "upper"]);
  let width = space.sign ? space.div(t.pick(1, 12)).round(t.one([0, 1, 2]), "up").max("0.01") : Q(t.pick(1, 5));
  if (space.div(width).gt(50)) width = space.ceil();
  // The largest multiple of the width that leaves no number out: with the upper edge the lowest number may not lie on it.
  let first = low.div(width).floor().mul(width);
  if (edge === "upper" && first.eq(low)) first = first.sub(width);
  const inputs = maybe({ values: asList(list), width }, "edge", edge, "lower");
  if (t.chance(40)) { first = low.sub(width.mul(t.pick(0, 200)).div(100)).floor(); if (edge === "upper" && first.eq(low)) first = first.sub(1); inputs.first = first; }
  const rows = [];
  let so = 0;
  for (let from = first; so < list.length; from = from.add(width)) {
    const to = from.add(width), inIt = q.filter((x) => (edge === "lower" ? !x.lt(from) && x.lt(to) : x.gt(from) && !x.gt(to))).length;
    so += inIt;
    rows.push([`${from} to ${to}`, from, to, Q(inIt), Q(inIt).mul(100).div(list.length), Q(so), Q(so).mul(100).div(list.length)]);
  }
  const reply = t.table("frequency_table", inputs, { tables: { Groups: { columns: ["group", "from", "to", "count", "percent", "count so far", "percent so far"], rows } } });
  if (reply) t.holds("frequency_table", inputs, reply.value === null, `it says it has no single value, and gives ${reply.value}`);
}

// What must hold between two results.
for (let i = 0; i < 100; i++) {
  const list = numbers(4, 25), q = QS(list), ask = (name, more = {}) => t.check(name, { values: list.join(" "), ...more }, {})?.value;
  const turned = [...list].reverse().join(" ");
  const middleOne = ask("median");
  for (const rule of ["inclusive", "exclusive"]) { const p = ask("percentile", { percent: "50", rule }); t.holds("median", { values: list, rule }, middleOne === undefined || p === undefined || near(p, Q(middleOne)), `the median is ${middleOne}, and the percentile of 50 is ${p}`); }
  const plainMean = mean(q);
  for (const ends of ["leave", "cap"]) { const a = ask("trimmed_mean", { percent: "0", ends }); t.holds("trimmed_mean", { values: list, ends }, a === undefined || near(a, plainMean), `with 0 percent it is ${a}, and the average is ${plainMean}`); }
  const ones = t.check("weighted_mean", { values: list.join(" "), weights: list.map(() => "2").join(" ") }, { value: plainMean });
  const same = t.check("covariance", { a: list.join(" "), b: list.join(" "), spread: "sample" }, {}), v = ask("variance", { spread: "sample" });
  t.holds("covariance", { a: list, b: list }, !same || v === undefined || same.value === v, `the covariance with itself is ${same?.value}, and the variance is ${v}`);
  for (const [name, more] of [["mode", {}], ["median", {}], ["skewness", { spread: "sample" }], ["kurtosis", { spread: "sample" }]]) {
    if (name === "mode" || square(q, "sample").sign === 0) continue;
    const a = ask(name, more), b = t.check(name, { values: turned, ...more }, {})?.value;
    t.holds(name, { values: list }, a === undefined || b === undefined || near(a, Q(b)), `${a} turned round is ${b}`);
  }
  void ones;
}

// The edges and the refusals. ---------------------------------------------------------------------------------------------
const plain = { harmonic_mean: {}, median: {}, mode: {}, trimmed_mean: { percent: "20" }, percentile: { percent: "50" }, variance: { spread: "population" }, mean_deviation: {},
  variation: { spread: "population" }, quartile_deviation: {}, quartile_skewness: {}, skewness: { spread: "population" }, kurtosis: { spread: "population" }, outliers: {}, frequency_table: { width: "10" } };
for (const [name, more] of Object.entries(plain)) {
  t.refuses(name, { values: "", ...more }, /numbers? (is|are) needed/);
  t.refuses(name, { ...more }, /values/);
  t.refuses(name, { values: "1 two 3", ...more }, /two|number/);
  t.refuses(name, { values: Array.from({ length: 10001 }, (_, i) => i % 97 + 1).join(" "), ...more }, /10,?000|many/);
  if (["variance", "variation", "skewness", "kurtosis"].includes(name)) t.refuses(name, { values: "1 2 3 4" }, /spread/);
}
// 10000 numbers are allowed. The right values are found with the numbers counted by value: each is from 1 to 97.
{
  const big = Array.from({ length: 10000 }, (_, i) => ((i * 7919) % 97) + 1), text = big.join(" "), counts = new Map();
  for (const x of big) counts.set(x, (counts.get(x) ?? 0) + 1);
  const at = (k) => { let so = 0; for (let v = 1; v <= 97; v++) { so += counts.get(v) ?? 0; if (so >= k) return Q(v); } };
  const all = [...counts].map(([v, c]) => [Q(v), c]), S = (f) => sum(all.map(([v, c]) => f(v).mul(c))), m = S((v) => v).div(10000), s2 = S((v) => v.sub(m).pow(2)).div(10000);
  t.check("median", { values: text }, { value: at(5000).add(at(5001)).div(2) });
  t.check("harmonic_mean", { values: text }, { value: Q(10000).div(R.trim(S((v) => Q(1).div(v)))) });
  t.check("variance", { values: text, spread: "population" }, { value: s2, within: "0.000000000001" });
  t.check("variation", { values: text, spread: "population" }, { value: R.sqrt(s2).mul(100).div(m), within: "0.000000000001" });
  t.check("kurtosis", { values: text, spread: "population" }, { value: S((v) => v.sub(m).pow(4)).div(10000).div(s2.pow(2)).sub(3), within: "0.000000000001" });
  t.check("skewness", { values: text, spread: "population" }, { value: S((v) => v.sub(m).pow(3)).div(10000).div(s2.mul(R.sqrt(s2))), within: "0.000000000001" });
  t.check("mean_deviation", { values: text }, { value: S((v) => v.sub(m).abs()).div(10000), within: "0.000000000001" });
  t.check("mode", { values: text }, { value: Q(big.find((x) => counts.get(x) === Math.max(...counts.values()))) });
  t.check("percentile", { values: text, percent: "90", rule: "nearest" }, { value: at(9000) });
  t.check("quartile_deviation", { values: text, rule: "nearest" }, { value: at(7500).sub(at(2500)).div(2) });
  t.check("trimmed_mean", { values: text, percent: "98" }, { value: sum(Array.from({ length: 200 }, (_, k) => at(4901 + k))).div(200) });
  t.check("outliers", { values: text }, { value: Q(0), exact: true });
  t.check("weighted_mean", { values: text, weights: text }, { value: S((v) => v.pow(2)).div(S((v) => v)), within: "0.000000000001" });
  t.check("covariance", { a: text, b: text, spread: "population" }, { value: s2, within: "0.000000000001" });
  t.check("rank_correlation", { a: text, b: text }, { value: Q(1) });
  const many = big.slice(0, 2001).join(" ");
  t.refuses("rank_correlation", { a: many, b: many, rule: "kendall" }, /2,?000/);
  t.check("rank_correlation", { a: big.slice(0, 2000).join(" "), b: big.slice(0, 2000).map((x) => -x).join(" "), rule: "kendall" }, { value: Q(-1) });
}
t.refuses("harmonic_mean", { values: "3 0 5" }, /above 0/);
t.refuses("harmonic_mean", { values: "3 -2 5" }, /above 0/);
t.refuses("harmonic_mean", { values: "3 2", weights: "1" }, /same length/);
t.refuses("harmonic_mean", { values: "3 2", weights: "1 0" }, /weight/);
t.refuses("weighted_mean", { values: "3 2", weights: "1" }, /same length/);
t.refuses("weighted_mean", { values: "3 2", weights: "1 2 3" }, /same length/);
t.refuses("weighted_mean", { values: "3 2", weights: "1 -1" }, /weight/);
t.refuses("weighted_mean", { values: "3 2", weights: "0 0" }, /weight/);
t.refuses("weighted_mean", { values: "3 2" }, /weight/);
t.refuses("mode", { values: "1 2 3" }, /twice|once|common/);
t.check("mode", { values: "7" }, { value: Q(7), exact: true });
t.check("mode", { values: "7 7.0 8" }, { value: Q(7), exact: true }); // the same number, written in two ways
for (const percent of ["100", "-1", "150"]) t.refuses("trimmed_mean", { values: "1 2 3", percent }, /below 100%/);
for (const percent of ["-1", "100.01"]) for (const rule of RULES) t.refuses("percentile", { values: "1 2 3", percent, rule }, /percent/);
t.refuses("percentile", { values: "1 2 3", percent: "24", rule: "exclusive" }); // the place 0.96
t.check("percentile", { values: "1 2 3", percent: "25", rule: "exclusive" }, { value: Q(1) }); // the place 1
t.check("percentile", { values: "1 2 3", percent: "75", rule: "exclusive" }, { value: Q(3) });
t.refuses("percentile", { values: "1 2 3", percent: "50", rule: "other" }, /rule/);
t.check("percentile", { values: "4", percent: "0", rule: "nearest" }, { value: Q(4) });
for (const name of ["variance", "variation"]) t.refuses(name, { values: "5", spread: "sample" }, /2|two/);
t.check("variance", { values: "5", spread: "population" }, { value: Q(0) });
t.refuses("skewness", { values: "5 6", spread: "sample" }, /3|three/);
t.refuses("kurtosis", { values: "5 6 9", spread: "sample" }, /4|four/);
t.refuses("covariance", { a: "1 2 3", b: "1 2", spread: "sample" });
t.refuses("covariance", { a: "1", b: "1", spread: "sample" }, /2|two/);
t.refuses("covariance", { a: "1 2", b: "1 2" }, /spread/);
t.refuses("rank_correlation", { a: "1 2 3", b: "1 2" });
t.refuses("rank_correlation", { a: "1 1 1", b: "1 2 3" });
t.refuses("rank_correlation", { a: "1", b: "2" });
t.refuses("z_score", { value: "1", mean: "2", deviation: "0" }, /deviation/);
t.refuses("z_score", { value: "1", mean: "2", deviation: "-1" }, /deviation/);
t.refuses("outliers", { values: "1 2 3 4", times: "0" }, /times/);
t.refuses("outliers", { values: "1 2 3 4", times: "-1" }, /times/);
t.check("outliers", { values: "0 2 2 3 4 4 10", times: "1", rule: "inclusive" }, { value: Q(1), exact: true }); // limits 0 and 6: 0 lies on one
t.refuses("frequency_table", { values: "1 2", width: "0" }, /width/);
t.refuses("frequency_table", { values: "1 2", width: "-1" }, /width/);
t.refuses("frequency_table", { values: "1 2", width: "1", first: "1.5" }, /first/);
t.refuses("frequency_table", { values: "0 1000000000", width: "0.001" }, /group|width/); // it may not run for ever
t.refuses("frequency_table", { values: "10 12", width: "5", first: "10", edge: "upper" }, /first/); // 10 is in no group

// Printed numbers -----------------------------------------------------------------------------------------------------------
// Help of Excel: TRIMMEAN, AVEDEV, SKEW, KURT, HARMEAN, PERCENTILE.EXC/INC, QUARTILE, STANDARDIZE, COVARIANCE.P and .S.
const book = (name, inputs, text) => t.check(name, inputs, { value: Q(text), within: Q(1n, 10n ** BigInt((text.split(".")[1] ?? "").length)) });
book("trimmed_mean", { values: "4 5 6 7 2 3 4 5 1 2 3", percent: "20" }, "3.778");
book("mean_deviation", { values: "4 5 6 7 5 4 3" }, "1.020408");
book("skewness", { values: "3 4 5 2 3 4 5 6 4 7", spread: "sample" }, "0.359543");
book("skewness", { values: "3 4 5 2 3 4 5 6 4 7", spread: "population" }, "0.303193");
book("kurtosis", { values: "3 4 5 2 3 4 5 6 4 7", spread: "sample" }, "-0.151799637");
book("harmonic_mean", { values: "4 5 8 7 11 4 3" }, "5.028375962");
book("percentile", { values: "1 2 3 4", percent: "30" }, "1.9");
book("percentile", { values: "1 2 4 7 8 9 10 12", percent: "25" }, "3.5");
book("percentile", { values: "6 7 15 36 39 40 41 42 43 47 49", percent: "25", rule: "exclusive" }, "15");
book("percentile", { values: "6 7 15 36 39 40 41 42 43 47 49", percent: "25", rule: "inclusive" }, "25.5");
book("z_score", { value: "42", mean: "40", deviation: "1.5" }, "1.3333");
book("covariance", { a: "3 2 4 5 6", b: "9 7 12 15 17", spread: "population" }, "5.2");
book("covariance", { a: "2 4 8", b: "5 11 12", spread: "sample" }, "9.666666667");
book("variance", { values: "1345 1301 1368 1322 1310 1370 1318 1350 1303 1299", spread: "sample" }, "754.27"); // VAR.S: 754.2667
book("variance", { values: "1345 1301 1368 1322 1310 1370 1318 1350 1303 1299", spread: "population" }, "678.84"); // VAR.P
// The well-known example of the nearest-rank percentile: 15 20 35 40 50 at 5, 30, 40, 50 and 100 percent.
for (const [percent, right] of [["5", "15"], ["30", "20"], ["40", "20"], ["50", "35"], ["100", "50"]]) book("percentile", { values: "15 20 35 40 50", percent, rule: "nearest" }, right);
// The well-known example of Spearman: intelligence and hours of television, -29/165.
t.check("rank_correlation", { a: "106 100 86 101 99 103 97 113 112 110", b: "7 27 2 50 28 29 20 12 6 17" }, { value: Q(-29n, 165n) });

t.described("Statistics");

t.end();
