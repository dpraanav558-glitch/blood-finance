// Claim: lines and curves through points, their errors and chances, trends, averages that move, smoothing, seasons,
// forecasts from the own past and the measures of forecast errors give the numbers of their definitions, refuse what
// has no answer, and every printed line gives its result again.
//
// How the right values are worked out, from the descriptions alone:
//   least squares   the normal equations X'X b = X'y are solved with exact fractions (Gauss). The errors come from the
//                   inverse of X'X, and the rest is added up point by point: y less the line, squared.
//   chances         Student's t and F are finite sums for whole degrees of freedom, with 80 decimals (see chance.mjs).
//   curves          the logarithms have 60 decimals, and then it is a straight line again.
//   seasons         a centred average is the sum over a round with half of the two ends.
//   smoothing       the formulas of the description, step by step, with exact fractions.
// Cross-checks need no formula: F of a line with one cause is t^2; a cause more never explains less; anova of a line is
// the regression; two groups give the same F as a line through 0 and 1; a trend is the regression on 1, 2, 3, ...;
// alpha 1 repeats the last number; the weights of an index add up.
//
//   node forecasts.mjs             the same cases for everybody
//   node forecasts.mjs 7           other cases
//   node forecasts.mjs --spoil     changes a number in some replies, and must find all of these
import { proof, ask, Q, R, sum, mean } from "./kit.mjs";
import { tables, solve, tChance, tPlace, fChance } from "./draws.mjs";

const t = tables(proof("forecasts"));
const QS = (list) => list.map((x) => Q(x));
const maybe = (object, key, value, standard) => { if (value !== standard || t.chance(50)) object[key] = value; return object; };
const asList = (list) => (t.chance(50) ? list.join(" ") : list);
const FINE = "0.0000000000001", LOOSE = "0.000000000001";

/** The library has 28 digits. Where a right number is so large that they are not enough, it may say no. */
const LARGE = "1000000000000000";
const table = (name, inputs, right, numbers) => {
  if (!numbers.some((x) => x.abs().gt(LARGE))) return t.table(name, inputs, right);
  const reply = ask(name, inputs);
  t.holds(name, inputs, reply.ok || /28 digits/.test(reply.error), `it says ${reply.error}`);
  return reply.ok ? t.table(name, inputs, right) : null;
};

/** e^x. Beyond e^200 it is only known that it is too large. */
const up = (x) => (x.gt(200) ? Q(10).pow(87) : R.exp(x));

// Least squares ------------------------------------------------------------------------------------------------------------
/** The best equation through these points. `rows` has the causes of each point, with the 1 for the constant. */
function fit(rows, y) {
  const k = rows[0].length, n = y.length, times = (i, j) => sum(rows.map((r) => r[i].mul(r[j])));
  const square = Array.from({ length: k }, (_, i) => Array.from({ length: k }, (_, j) => times(i, j)));
  const right = Array.from({ length: k }, (_, i) => [sum(rows.map((r, p) => r[i].mul(y[p]))), ...Array.from({ length: k }, (_, j) => Q(i === j ? 1 : 0))]);
  const found = solve(square, right);
  if (!found) return null;
  const b = found.map((r) => r[0]), line = (x) => sum(x.map((v, i) => v.mul(b[i])));
  const rest = sum(rows.map((r, p) => y[p].sub(line(r)).pow(2))), m = mean(y), total = sum(y.map((v) => v.sub(m).pow(2)));
  return { b, line, rest, total, free: n - k, inverse: found.map((r) => r.slice(1)), R2: total.sign ? Q(1).sub(rest.div(total)) : Q(0), k: k - 1, n };
}
const withOne = (x) => x.map((v) => [Q(1), ...[v].flat().map((w) => Q(w))]);

/** Points near a line, or anywhere, or exactly on it; sometimes y never changes. */
function points(least, most) {
  const n = t.pick(least, t.chance(15) ? least + 1 : most), how = t.pick(1, 8), places = t.pick(0, 2), wide = t.one([10, 100, 10000]);
  let x = Array.from({ length: n }, () => t.decimal(-wide, wide, places));
  if (how === 1) x = x.map((_, i) => String(i + 1));
  if (how === 2) x = x.map(() => String(t.pick(1, 4)));
  if (x.every((v) => Q(v).eq(x[0]))) x[0] = Q(x[0]).add(1).text();
  const a = Q(t.decimal(-100, 100, 1)), b = Q(t.decimal(-5, 5, 2)), exact = how === 3, flat = how === 4;
  const y = x.map((v) => (flat ? a : a.add(b.mul(v)).add(exact ? 0 : t.decimal(-wide, wide, 1))).round(4).text());
  return [x, y];
}

for (let i = 0; i < 180; i++) {
  const [x, y] = points(2, 25), qx = QS(x), qy = QS(y), f = fit(withOne(qx), qy), n = x.length;
  // One line.
  const steps = { slope: f.b[1], intercept: f.b[0], R2: f.R2 }, none = [];
  const more = ["t of the slope", "t of the intercept", "p of the slope", "p of the intercept"], errors = ["standard error", "standard error of the slope", "standard error of the intercept"];
  if (n < 3) none.push(...more, ...errors);
  else {
    const s2 = f.rest.div(f.free);
    steps["standard error"] = R.sqrt(s2);
    for (const [j, name] of [[1, "slope"], [0, "intercept"]]) {
      const e2 = s2.mul(f.inverse[j][j]);
      steps[`standard error of the ${name}`] = R.sqrt(e2);
      if (f.rest.sign === 0) none.push(`t of the ${name}`, `p of the ${name}`);
      else { steps[`t of the ${name}`] = f.b[j].div(R.sqrt(e2)); steps[`p of the ${name}`] = tChance(f.b[j].pow(2).div(e2), f.free); }
    }
  }
  t.table("regression", { x: asList(x), y: asList(y) }, { value: f.b[1], steps, none, within: FINE });

  // The same line in the table of anova.
  const rows = x.map((v, p) => `${y[p]} ${v}`).join(t.chance(50) ? ";" : "; ");
  if (n >= 3 && f.rest.sign) {
    const F = f.total.sub(f.rest).div(f.rest.div(f.free));
    t.table("anova", { rows, of: "line" }, { value: F, steps: { R2: f.R2 }, within: FINE, tables: { ANOVA: { columns: ["source", "sum of squares", "degrees of freedom", "mean square", "F", "p"], rows: [
      ["line", f.total.sub(f.rest), Q(1), f.total.sub(f.rest), F, fChance(F, 1, f.free)], ["rest", f.rest, Q(f.free), f.rest.div(f.free), null, null], ["total", f.total, Q(n - 1), null, null, null]] } } });
  } else t.refuses("anova", { rows, of: "line" });

  // The range of a forecast.
  const at = Q(t.decimal(-200, 200, 1)), confidence = t.one(["95", "95", "90", "99", "50", "99.9", t.decimal(1, 99, 1)]), whom = t.one(["one", "average"]);
  const given = maybe(maybe({ x: asList(x), y: asList(y), at }, "confidence", confidence, "95"), "range_for", whom, "one");
  if (n < 3) t.refuses("prediction_range", given, /3|three/);
  else {
    const here = [Q(1), at], spread = sum([0, 1].flatMap((a) => [0, 1].map((b) => here[a].mul(f.inverse[a][b]).mul(here[b])))).add(whom === "one" ? 1 : 0);
    const reach = tPlace(Q(confidence).div(100), f.free).mul(R.sqrt(spread.mul(f.rest).div(f.free))), y0 = f.line(here);
    t.table("prediction_range", given, { value: y0, steps: { low: y0.sub(reach), high: y0.add(reach) }, within: FINE });
  }
}

// Several causes ---------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const k = t.pick(1, t.chance(20) ? 10 : 4), n = k + t.pick(2, 15), places = t.pick(0, 2), wide = t.one([5, 50, 1000]);
  const causes = Array.from({ length: n }, () => Array.from({ length: k }, () => t.decimal(-wide, wide, places)));
  const how = t.pick(1, 12), true_ = Array.from({ length: k + 1 }, () => Q(t.decimal(-9, 9, 1)));
  if (how === 1 && k > 1) causes.forEach((r) => { r[k - 1] = Q(r[0]).mul(3).add(2).text(); }); // one cause is made of another
  const y = causes.map((r) => (how === 2 ? Q(7) : sum(r.map((v, j) => true_[j + 1].mul(v))).add(true_[0]).add(how === 3 ? 0 : t.decimal(-wide, wide, 1))).text());
  const f = fit(withOne(causes), QS(y)), inputs = { y: asList(y), causes: causes.map((r) => r.join(" ")).join(";") };
  if (!f) { t.refuses("multiple_regression", inputs, /cause/); continue; }
  const s2 = f.rest.div(f.free), exact = f.rest.sign === 0;
  const rows = f.b.map((b, j) => {
    const e2 = s2.mul(f.inverse[j][j]);
    return [j ? `cause ${j}` : "constant", b, R.sqrt(e2), exact ? null : b.div(R.sqrt(e2)), exact ? null : tChance(b.pow(2).div(e2), f.free)];
  });
  const F = exact ? null : f.total.sub(f.rest).div(k).div(s2);
  const flat = f.total.sign === 0;
  t.table("multiple_regression", inputs, { value: f.R2, within: LOOSE, tables: {
    Causes: { columns: ["cause", "coefficient", "standard error", "t", "p"], rows },
    Fit: { columns: ["measure", "value"], rows: [["R2", f.R2], ["adjusted R2", flat ? null : Q(1).sub(Q(1).sub(f.R2).mul(n - 1).div(f.free))], ["standard error", R.sqrt(s2)], ["F", F], ["p of F", F && fChance(F, k, f.free)], ["observations", Q(n)]] },
  } });
  if (!exact) {
    const reply = t.table("anova", { rows: causes.map((r, p) => [y[p], ...r].join(" ")).join(";"), of: "line" }, { value: F, steps: { R2: f.R2 }, within: LOOSE, tables: { ANOVA: { columns: ["source", "sum of squares", "degrees of freedom", "mean square", "F", "p"], rows: [
      ["line", f.total.sub(f.rest), Q(k), f.total.sub(f.rest).div(k), F, fChance(F, k, f.free)], ["rest", f.rest, Q(f.free), s2, null, null], ["total", f.total, Q(n - 1), null, null, null]] } } });
    void reply;
  }
  if (k > 1) { // a cause less never explains more
    const less = t.check("multiple_regression", { y: inputs.y, causes: causes.map((r) => r.slice(0, -1).join(" ")).join(";") }, {});
    if (less) t.holds("multiple_regression", inputs, Q(less.value).cmp(f.R2.add(LOOSE)) <= 0, `without the last cause R2 is ${less.value}, and with it ${f.R2}`);
  }
}

// Groups ------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 130; i++) {
  const same = t.chance(8), groups = t.list(2, 6, () => { const mid = t.pick(-50, 50), fixed = String(mid); return t.list(t.chance(15) ? 1 : 2, 8, () => (same ? fixed : t.decimal(mid - 20, mid + 20, 1))); });
  const q = groups.map(QS), all = q.flat(), N = all.length, k = groups.length, inputs = { rows: groups.map((g) => g.join(" ")).join(";"), of: "groups" };
  // Between: all pairs of numbers, less the pairs within one group; no average is used.
  const pairs = (list) => { let s = Q(0); for (let a = 0; a < list.length; a++) for (let b = 0; b < a; b++) s = s.add(list[a].sub(list[b]).pow(2)); return s.div(list.length); };
  const total = pairs(all), within_ = sum(q.map(pairs)), between = total.sub(within_);
  if (N - k < 1 || within_.sign === 0) { t.refuses("anova", inputs); continue; }
  const F = between.div(k - 1).div(within_.div(N - k));
  t.table("anova", inputs, { value: F, steps: { R2: between.div(total) }, within: LOOSE, tables: { ANOVA: { columns: ["source", "sum of squares", "degrees of freedom", "mean square", "F", "p"], rows: [
    ["between groups", between, Q(k - 1), between.div(k - 1), F, fChance(F, k - 1, N - k)], ["within groups", within_, Q(N - k), within_.div(N - k), null, null], ["total", total, Q(N - 1), null, null, null]] } } });
  if (k === 2) t.check("anova", { rows: groups.flatMap((g, j) => g.map((v) => `${v} ${j}`)).join(";"), of: "line" }, { value: F, within: LOOSE });
}

// Curves --------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const curve = t.one(["logarithmic", "exponential", "power"]), n = t.pick(2, 15), wide = t.one([10, 50, 1000]);
  const above = (make) => Q(make()).max("0.1").text();
  let x = Array.from({ length: n }, () => (curve === "exponential" ? t.decimal(-20, 20, 1) : above(() => t.decimal("0.1", wide, 1))));
  if (x.every((v) => Q(v).eq(x[0]))) x[0] = Q(x[0]).add(2).text();
  const y = x.map(() => (curve === "logarithmic" ? t.decimal(-wide, wide, 1) : above(() => t.decimal("0.1", wide, 1))));
  if (t.chance(5)) y.fill(y[0]);
  const ln = (v) => R.ln(Q(v)), u = x.map((v) => (curve === "exponential" ? Q(v) : ln(v))), w = y.map((v) => (curve === "logarithmic" ? Q(v) : ln(v)));
  const f = fit(withOne(u), w), b = R.trim(f.b[1]), a = curve === "logarithmic" ? R.trim(f.b[0]) : up(f.b[0]), inputs = { x: asList(x), y: asList(y), curve };
  const flat = y.every((v) => Q(v).eq(y[0])), steps = { a, b, R2: flat ? Q(0) : R.trim(f.R2) };
  if (t.chance(60)) {
    const at = curve === "exponential" ? t.decimal(-25, 25, 1) : above(() => t.decimal("0.1", wide * 2, 1)); inputs.at = at;
    steps[`y at ${Q(at)}`] = curve === "logarithmic" ? a.add(b.mul(ln(at))) : curve === "exponential" ? up(f.b[0].add(b.mul(at))) : up(f.b[0].add(b.mul(ln(at))));
  }
  const none = []; // a note stands in the place of an a that needs more than 28 digits
  if (a.abs().gt(Q(2).pow(96))) { delete steps.a; none.push("a"); }
  table("curve_fit", inputs, { value: b, steps, none, within: FINE }, Object.values(steps));
}

// Years as x: then ln(a) is far from 0, and a has more zeros or digits than a number can have. b and y are plain numbers.
for (let i = 0; i < 40; i++) {
  const curve = t.one(["exponential", "power"]), from = t.pick(1990, 2030), n = t.pick(3, 8), growth = t.one(["0.9", "0.8", "0.97", "1.05", "1.1", "1.3"]), x = Array.from({ length: n }, (_, j) => String(from + j));
  const y = x.map((_, j) => Q(growth).pow(j).mul(t.pick(95, 105)).round(1).text()), u = x.map((v) => (curve === "power" ? R.ln(Q(v)) : Q(v))), f = fit(withOne(u), y.map((v) => R.ln(Q(v)))), at = from + n + 1;
  t.table("curve_fit", { x: x.join(" "), y: y.join(" "), curve, at }, { value: R.trim(f.b[1]), within: "0.000000001", steps: { b: R.trim(f.b[1]), R2: R.trim(f.R2), [`y at ${at}`]: R.exp(R.trim(f.b[0].add(f.b[1].mul(curve === "power" ? R.ln(Q(at)) : Q(at))))) } });
}

// Trends -----------------------------------------------------------------------------------------------------------------------------
/** Numbers of the past: few or many, around a line, sometimes all alike. */
const past = (least, most, above0) => {
  const low = above0 ? "0.5" : -1000, kind = t.pick(1, 6), up = t.pick(0, 9), list = t.list(least, t.chance(15) ? least + 1 : most, (i) =>
    kind === 1 ? Q(t.decimal(50, 60, 1)).add(up * i).text() : kind === 2 ? t.decimal(1, 9, 0) : t.decimal(low, 1000, t.pick(0, 2)));
  if (t.chance(5)) list.fill(list[0]);
  return above0 ? list.map((v) => (Q(v).sign > 0 ? v : "1")) : list;
};
for (let i = 0; i < 150; i++) {
  const ahead = t.one([1, 1, 2, 3, 5, 12, 100]), list = past(2, 24), n = list.length, time = list.map((_, j) => Q(j + 1)), f = fit(withOne(time), QS(list));
  const inputs = maybe({ values: asList(list) }, "ahead", ahead, 1), line = (p) => f.line([Q(1), Q(p)]);
  const reply = t.table("trend", inputs, { value: line(n + ahead), steps: { slope: f.b[1], intercept: f.b[0] }, within: FINE, tables: { Forecast: { columns: ["period", "forecast"], rows: Array.from({ length: ahead }, (_, j) => [Q(n + 1 + j), line(n + 1 + j)]) } } });
  const same = t.check("regression", { x: time, y: list }, {});
  const slope = reply?.answer.steps.find((s) => s.name === "slope")?.value;
  if (same && slope !== undefined) t.holds("trend", inputs, Q(same.value).sub(slope).abs().lt(FINE), `the slope is ${slope}, and regression on 1, 2, 3 gives ${same.value}`);

  const grow = past(2, 24, true), m = grow.length, g = fit(withOne(grow.map((_, j) => Q(j + 1))), grow.map((v) => R.ln(Q(v)))), curve = (p) => up(R.trim(g.line([Q(1), Q(p)])));
  table("growth_trend", maybe({ values: asList(grow) }, "ahead", ahead, 1), { value: curve(m + ahead), steps: { growth: R.exp(R.trim(g.b[1])).sub(1).mul(100), start: R.exp(R.trim(g.b[0])) }, within: LOOSE,
    tables: { Forecast: { columns: ["period", "forecast"], rows: Array.from({ length: ahead }, (_, j) => [Q(m + 1 + j), curve(m + 1 + j)]) } } }, [curve(m + ahead)]);
}

// Averages that move --------------------------------------------------------------------------------------------------------------------
/** The average of a round around period p (from 1): for an even count the two outer ones count half. Null where one is missing. */
function centred(q, p, count) {
  const half = count / 2, reach = Math.floor(half);
  if (p - reach < 1 || p + reach > q.length) return null;
  let total = Q(0);
  for (let j = p - reach; j <= p + reach; j++) total = total.add(count % 2 === 0 && Math.abs(j - p) === half ? q[j - 1].div(2) : q[j - 1]);
  return total.div(count);
}
for (let i = 0; i < 150; i++) {
  const list = past(1, 24), q = QS(list), n = list.length, rule = t.one(["trailing", "centred"]), periods = t.chance(15) ? n : t.pick(1, n), inputs = maybe({ values: asList(list), periods }, "rule", rule, "trailing");
  let weights = q.slice(0, periods).map(() => Q(1));
  if (rule === "trailing" && t.chance(40)) {
    weights = weights.map(() => Q(t.decimal(0, 9, 1)));
    if (sum(weights).sign === 0) weights[periods - 1] = Q(1);
    inputs.weights = asList(weights.map(String));
  }
  const all = sum(weights), averages = q.map((_, j) => rule === "centred" ? centred(q, j + 1, periods) : j + 1 < periods ? null : sum(weights.map((w, k) => w.mul(q[j - periods + 1 + k]))).div(all));
  const last = averages.filter((x) => x).at(-1);
  if (!last) { t.refuses("moving_average", inputs); continue; }
  t.table("moving_average", inputs, { value: last, tables: { Averages: { columns: ["period", "value", "average"], rows: q.map((v, j) => [Q(j + 1), v, averages[j]]) } } });
}

// Smoothing ------------------------------------------------------------------------------------------------------------------------------------
const trim = (x) => R.trim(x);
for (let i = 0; i < 220; i++) {
  const kind = t.one(["simple", "trend", "additive", "multiplicative"]), seasons = kind === "additive" || kind === "multiplicative", s = seasons ? t.pick(2, t.chance(20) ? 12 : 5) : 0;
  const list = past(seasons ? 2 * s : kind === "trend" ? 2 : 1, seasons ? 4 * s : 20, kind === "multiplicative"), y = QS(list), n = y.length, ahead = t.one([1, 1, 2, 3, 7, 30]);
  const part = () => t.one(["0", "1", "0.3", "0.5", t.decimal(0, 1, 2), t.decimal(0, 1, 3)]), alpha = Q(part()), beta = Q(part()), gamma = Q(part()), one = Q(1);
  const inputs = maybe({ values: asList(list), kind, alpha }, "ahead", ahead, 1);
  let first;
  if (kind !== "simple") inputs.beta = beta; else if (t.chance(40)) inputs.first = first = t.decimal(-100, 1000, 1);
  if (seasons) Object.assign(inputs, { gamma, season: s });
  const rows = [], S = []; // S[p] is the season of period p + 1
  let L, T = kind === "simple" ? null : undefined, strange = false;
  const times = kind === "multiplicative";
  if (seasons) { L = mean(y.slice(0, s)); T = mean(y.slice(s, 2 * s)).sub(L).div(s); for (let p = 0; p < s; p++) S.push(times ? y[p].div(L) : y[p].sub(L)); }
  for (let p = 0; p < n; p++) {
    let forecast = null;
    if (seasons && p < s) { rows.push([Q(p + 1), y[p], null, null, p === s - 1 ? L : null, p === s - 1 ? T : null, S[p]]); continue; }
    if (p === 0) {
      if (first !== undefined) { forecast = Q(first); L = alpha.mul(y[0]).add(one.sub(alpha).mul(first)); } else L = y[0];
      if (kind === "trend") T = y[1].sub(y[0]);
    } else {
      const old = L, base = T ? L.add(T) : L, season = seasons ? S[p - s] : null;
      forecast = !seasons ? base : times ? base.mul(season) : base.add(season);
      if (times && season.sign === 0) { strange = true; break; }
      const bare = !seasons ? y[p] : times ? y[p].div(season) : y[p].sub(season);
      L = trim(alpha.mul(bare).add(one.sub(alpha).mul(base)));
      if (T) T = trim(beta.mul(L.sub(old)).add(one.sub(beta).mul(T)));
      if (seasons) { if (times && L.sign <= 0) { strange = true; break; } // seasons are not multiplied with a level below 0
        S.push(trim(gamma.mul(times ? y[p].div(L) : y[p].sub(L)).add(one.sub(gamma).mul(season)))); }
    }
    rows.push([Q(p + 1), y[p], forecast, forecast && y[p].sub(forecast), L, T ?? null, seasons ? S[p] : null]);
  }
  if (strange) { t.refuses("smoothing", inputs); continue; }
  const future = (m) => { const base = T ? L.add(T.mul(m)) : L; if (!seasons) return base; const k = S[n - s + ((m - 1) % s)]; return times ? base.mul(k) : base.add(k); };
  // Where nearly all of a level is lost in a difference, the last digits are noise: numbers far larger than the result count.
  t.table("smoothing", inputs, { value: future(ahead), within: LOOSE, tables: { Past: { columns: ["period", "value", "forecast", "error", "level", "trend", "season"], rows }, Forecast: { columns: ["period", "forecast"], rows: Array.from({ length: ahead }, (_, j) => [Q(n + 1 + j), future(j + 1)]) } } });
}

// Seasons -----------------------------------------------------------------------------------------------------------------------------------------
function seasonal(q, s, rule) {
  const own = Array.from({ length: s }, () => []);
  for (const [p, v] of q.entries()) {
    if (rule === "simple") { own[p % s].push(v); continue; }
    const around = centred(q, p + 1, s);
    if (around) own[p % s].push(v.mul(100).div(around));
  }
  const averages = own.map((l) => trim(mean(l))), all = mean(averages);
  return all.sign <= 0 ? null : // nothing can lie 10% above an average of 0 or below
    averages.map((a) => [a, trim(a.mul(100).div(all))]);
}
for (let i = 0; i < 150; i++) {
  const s = t.pick(2, t.chance(25) ? 12 : 6), rule = t.one(["ratio", "simple"]), ahead = t.one([1, 1, 2, 3, 9, 25]), list = past(2 * s, 4 * s, rule === "ratio" || t.chance(70)), q = QS(list), n = q.length;
  const inputs = maybe({ values: asList(list), season: s }, "rule", rule, "ratio"), index = seasonal(q, s, rule);
  if (!index) t.refuses("seasonal_index", inputs);
  else t.table("seasonal_index", inputs, { tables: { Index: { columns: ["season", "average", "index"], rows: index.map(([a, b], j) => [Q(j + 1), a, b]) } }, within: LOOSE });
  if (q.some((v) => v.sign <= 0)) { t.refuses("seasonal_forecast", inputs, /above 0/); continue; }
  const bare = q.map((v, p) => trim(v.mul(100).div(index[p % s][1]))), f = fit(withOne(q.map((_, p) => Q(p + 1))), bare);
  const rows = Array.from({ length: ahead }, (_, j) => { const p = n + 1 + j, line = f.line([Q(1), Q(p)]), k = index[(p - 1) % s][1]; return [Q(p), Q(((p - 1) % s) + 1), line, k, line.mul(k).div(100)]; });
  t.table("seasonal_forecast", maybe(inputs, "ahead", ahead, 1), { value: rows.at(-1)[4], within: LOOSE, tables: { Forecast: { columns: ["period", "season", "trend", "index", "forecast"], rows } } });
}

// From the own past -------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 170; i++) {
  const lags = t.one([1, 1, 2, 2, 3, 4, t.pick(5, 10)]), ahead = t.one([1, 1, 2, 3, 10]), list = past(2 * lags + 1, 2 * lags + 15), q = QS(list), n = q.length;
  const inputs = maybe(maybe({ values: asList(list) }, "lags", lags, 1), "ahead", ahead, 1);
  const rows = [], y = [];
  for (let p = lags; p < n; p++) { rows.push([Q(1), ...Array.from({ length: lags }, (_, j) => q[p - 1 - j])]); y.push(q[p]); }
  const f = fit(rows, y);
  if (!f) { t.refuses("autoregression", inputs); continue; }
  const all = [...q], b = f.b;
  for (let m = 0; m < ahead; m++) all.push(trim(b[0].add(sum(b.slice(1).map((c, j) => c.mul(all[all.length - 1 - j]))))));
  const size = b.reduce((a, c) => a.max(c.abs()), Q(1));
  // With as many equations as unknowns a small difference of the past can become a large number. Then fewer digits are right.
  t.table("autoregression", inputs, { value: all.at(-1), within: size.gt(1000) ? "0.00000001" : "0.0000000001", tables: { Equation: { columns: ["part", "coefficient"], rows: b.map((c, j) => [j ? `lag ${j}` : "constant", c]) },
    Forecast: { columns: ["period", "forecast"], rows: all.slice(n).map((v, j) => [Q(n + 1 + j), v]) } } });
}

// The errors of forecasts ---------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const actual = past(1, 25, t.chance(50)), a = QS(actual), kind = t.pick(1, 12), forecast = actual.map((v) => (kind === 1 ? v : kind === 2 ? "0" : Q(v).add(t.decimal(-50, 50, 1)).text())), f = QS(forecast), n = a.length;
  if (kind === 3) { a.fill(Q(0)); actual.fill("0"); }
  const e = a.map((v, j) => v.sub(f[j])), mse = mean(e.map((x) => x.pow(2))), mae = mean(e.map((x) => x.abs())), rmse = R.sqrt(mse), zero = a.some((v) => v.sign === 0);
  const roots = R.sqrt(mean(a.map((x) => x.pow(2)))).add(R.sqrt(mean(f.map((x) => x.pow(2)))));
  const later = a.slice(1), before = a.slice(0, -1), bad = !later.length || before.some((v) => v.sign === 0);
  const top = bad ? null : sum(later.map((v, j) => f[j + 1].sub(v).div(before[j]).pow(2))), bottom = bad ? null : sum(later.map((v, j) => v.sub(before[j]).div(before[j]).pow(2)));
  const inputs = { actual: asList(actual), forecast: asList(forecast) };
  t.table("forecast_errors", inputs, { value: rmse, within: LOOSE, tables: { Errors: { columns: ["measure", "value"], rows: [["ME", mean(e)], ["MAE", mae], ["MSE", mse], ["RMSE", rmse],
    ["MPE", zero ? null : mean(e.map((x, j) => x.div(a[j]))).mul(100)], ["MAPE", zero ? null : mean(e.map((x, j) => x.div(a[j]).abs())).mul(100)],
    ["U1", roots.sign ? rmse.div(roots) : null], ["U2", bad || !bottom.sign ? null : R.sqrt(top.div(bottom))], ["tracking signal", mae.sign ? sum(e).div(mae) : null]] } } });
}

// What must hold between two results ---------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 100; i++) {
  const list = past(4, 15), n = list.length, last = Q(list.at(-1));
  t.check("smoothing", { values: list, kind: "simple", alpha: "1" }, { value: last }); // only the newest counts
  t.check("smoothing", { values: list, kind: "simple", alpha: "0" }, { value: Q(list[0]) }); // nothing new counts
  const line = Array.from({ length: n }, (_, j) => Q(last).add(j * 3).text()); // a straight line goes on in every rule
  for (const inputs of [{ kind: "trend", alpha: "0.4", beta: "0.3" }, { kind: "additive", alpha: "0.4", beta: "0.3", gamma: "0.2", season: 2 }]) if (inputs.kind === "trend") t.check("smoothing", { values: line, ...inputs, ahead: 4 }, { value: last.add((n + 3) * 3) });
  t.check("trend", { values: line, ahead: 4 }, { value: last.add((n + 3) * 3) });
  t.check("moving_average", { values: list, periods: n }, { value: mean(QS(list)) });
  t.check("moving_average", { values: list, periods: 1, rule: t.one(["trailing", "centred"]) }, { value: last });
  const [x, y] = points(3, 12), r = t.check("regression", { x, y }, {}), m = t.check("multiple_regression", { y, causes: x.join(";") }, {}), p = t.check("prediction_range", { x, y, at: "0" }, {});
  const step = (reply, name) => Q(reply.answer.steps.find((s) => s.name === name).value);
  if (r && m) t.holds("multiple_regression", { x, y }, Q(m.value).sub(step(r, "R2")).abs().lt(FINE), `with one cause R2 is ${m.value}, and in regression ${step(r, "R2")}`);
  if (r && p) t.holds("prediction_range", { x, y }, Q(p.value).sub(step(r, "intercept")).abs().cmp(Q(p.value).abs().max(1).mul(FINE)) <= 0, `at 0 it is ${p.value}, and the intercept is ${step(r, "intercept")}`);
}

// 10000 numbers are allowed, and no more.
{
  const many = Array.from({ length: 10000 }, (_, j) => Q(((j * 7919) % 10007) + 1)), time = many.map((_, j) => Q(j + 1)), f = fit(withOne(time), many), text = many.join(" "), other = many.map((_, j) => Q((j * 31) % 97));
  t.table("trend", { values: text }, { value: f.line([Q(1), Q(10001)]), within: LOOSE });
  t.table("regression", { x: time.join(" "), y: text }, { value: f.b[1], steps: { R2: f.R2, "standard error": R.sqrt(f.rest.div(f.free)) }, within: "0.00000000001" });
  t.check("moving_average", { values: text, periods: 5000 }, { value: mean(many.slice(5000)) });
  t.check("forecast_errors", { actual: text, forecast: other.join(" ") }, { value: R.sqrt(mean(many.map((v, j) => v.sub(other[j]).pow(2)))) });
  for (const [name, more] of [["trend", {}], ["growth_trend", {}], ["moving_average", { periods: 2 }], ["smoothing", { kind: "simple", alpha: "0.5" }], ["seasonal_index", { season: 2 }], ["seasonal_forecast", { season: 2 }], ["autoregression", {}]]) t.refuses(name, { values: `${text} 1`, ...more }, /10,?000/);
}

// The edges and the refusals -------------------------------------------------------------------------------------------------------------------------------------
for (const name of ["regression", "prediction_range", "curve_fit"]) {
  const more = { prediction_range: { at: "3" }, curve_fit: { curve: "power" } }[name] ?? {};
  t.refuses(name, { x: "1 2 3", y: "1 2", ...more });
  t.refuses(name, { x: "5 5 5", y: "1 2 3", ...more }, /x never changes/);
  t.refuses(name, { x: "1", y: "2", ...more });
  t.refuses(name, { x: "", y: "", ...more });
}
for (const confidence of ["0", "100", "-5", "101"]) t.refuses("prediction_range", { x: "1 2 3 4", y: "1 3 2 5", at: "5", confidence }, /confidence/);
for (const [curve, x, y] of [["logarithmic", "0 1 2", "1 2 3"], ["power", "-1 1 2", "1 2 3"], ["power", "1 2 3", "1 0 3"], ["exponential", "1 2 3", "1 -2 3"]]) t.refuses("curve_fit", { x, y, curve }, /above 0/);
t.refuses("curve_fit", { x: "1 2 3", y: "1 2 3", curve: "power", at: "0" }, /above 0/);
t.refuses("curve_fit", { x: "1 2 3", y: "1 2 3", curve: "round" }, /curve/);
t.refuses("curve_fit", { x: "1 2 3", y: "1 2 3" }, /curve/);
t.refuses("multiple_regression", { y: "1 2 3", causes: "1 2;2 1;3 4" }); // 2 rows more than causes are needed
t.refuses("multiple_regression", { y: "1 2 3 4 5", causes: "1 2;2 1;3 4;1 1" });
t.refuses("multiple_regression", { y: "1 2 3 4 5", causes: "1 2;2 1;3;1 1;5 5" });
t.refuses("multiple_regression", { y: "1 2 3 4 5", causes: "1;1;1;1;1" }); // a cause that never changes
t.refuses("multiple_regression", { y: Array(14).fill(1).map((_, j) => j * j).join(" "), causes: Array.from({ length: 14 }, (_, j) => Array.from({ length: 11 }, (_, k) => (j * 7 + k * k * 3) % 11 + k).join(" ")).join(";") }, /10/);
t.refuses("multiple_regression", { y: Array.from({ length: 1001 }, (_, j) => j % 7).join(" "), causes: Array.from({ length: 1001 }, (_, j) => j % 13).join(";") }, /1,?000/);
{ // 1000 rows are allowed
  const y = Array.from({ length: 1000 }, (_, j) => String((j * 37) % 101)), x = Array.from({ length: 1000 }, (_, j) => [String((j * 11) % 17), String((j * 5) % 23)]), f = fit(withOne(x), QS(y));
  t.check("multiple_regression", { y: y.join(" "), causes: x.map((r) => r.join(" ")).join(";") }, { value: f.R2, within: LOOSE });
}
t.refuses("anova", { rows: "1 2 3", of: "groups" }); // one group is no comparison
t.refuses("anova", { rows: "1 2;3 4" }, /of/);
t.refuses("anova", { rows: "1;2;3", of: "groups" });
t.refuses("anova", { rows: "", of: "groups" });
for (const [name, more] of [["trend", {}], ["growth_trend", {}], ["autoregression", {}], ["smoothing", { kind: "simple", alpha: "0.5" }], ["seasonal_forecast", { season: 2 }]]) {
  for (const ahead of ["0", "101", "-1", "1.5"]) t.refuses(name, { values: "1 2 4 7 9 8", ahead, ...more }, /ahead/);
  t.refuses(name, { values: "", ...more });
}
t.refuses("trend", { values: "5" });
t.refuses("growth_trend", { values: "5 0 6" }, /above 0/);
t.refuses("growth_trend", { values: "5 -1 6" }, /above 0/);
t.refuses("growth_trend", { values: "5" });
for (const periods of ["0", "4", "-1"]) t.refuses("moving_average", { values: "1 2 3", periods }, /period/);
t.refuses("moving_average", { values: "1 2 3", periods: 2, weights: "1" }, /weight/);
t.refuses("moving_average", { values: "1 2 3", periods: 2, weights: "0 0" }, /weight/);
t.refuses("moving_average", { values: "1 2 3", periods: 2, weights: "1 -1" }, /weight/);
t.refuses("moving_average", { values: "1 2 3", periods: 2, weights: "1 1", rule: "centred" }, /weight/);
for (const alpha of ["-0.1", "1.1"]) t.refuses("smoothing", { values: "1 2 3", kind: "simple", alpha }, /alpha/);
t.refuses("smoothing", { values: "1 2 3", kind: "trend", alpha: "0.5" }, /beta/);
t.refuses("smoothing", { values: "1 2 3", kind: "trend", alpha: "0.5", beta: "2" }, /beta/);
t.refuses("smoothing", { values: "1", kind: "trend", alpha: "0.5", beta: "0.5" });
t.refuses("smoothing", { values: "1 2 3 4", kind: "additive", alpha: "0.5", beta: "0.5", season: 2 }, /gamma/);
t.refuses("smoothing", { values: "1 2 3 4", kind: "additive", alpha: "0.5", beta: "0.5", gamma: "0.5" }, /season/);
t.refuses("smoothing", { values: "1 2 3", kind: "additive", alpha: "0.5", beta: "0.5", gamma: "0.5", season: 2 }, /round|4/);
t.refuses("smoothing", { values: "1 2 3 0", kind: "multiplicative", alpha: "0.5", beta: "0.5", gamma: "0.5", season: 2 }, /above 0/);
t.refuses("smoothing", { values: "1 2 3 4", kind: "additive", alpha: "0.5", beta: "0.5", gamma: "0.5", season: 1 }, /season/);
for (const name of ["seasonal_index", "seasonal_forecast"]) {
  t.refuses(name, { values: "1 2 3", season: 2 }, /round|4/);
  t.refuses(name, { values: "1 2 3 4", season: 1 }, /season/);
  t.refuses(name, { values: "1 2 3 4", season: 367 }, /366/);
  t.refuses(name, { values: "1 2 0 4", season: 2, rule: "ratio" }, /above 0/);
}
for (const lags of ["0", "11"]) t.refuses("autoregression", { values: "1 2 4 3 5 8 7 9", lags }, /from 1 to 10/);
t.refuses("autoregression", { values: "1 2" });
t.refuses("autoregression", { values: "1 2 4 7", lags: 2 }, /5/);
t.refuses("autoregression", { values: "3 3 3 3" });
t.refuses("forecast_errors", { actual: "1 2", forecast: "1" });
t.refuses("forecast_errors", { actual: "", forecast: "" });

// Found by other seeds: a 0 that came out as -0.0000000000000000000000000001.
t.table("trend", { values: "7 2 5 3 2 6 1", ahead: 5 }, { value: Q(0), tables: { Forecast: { columns: ["period", "forecast"], rows: [8, 9, 10, 11, 12].map((p) => [Q(p), Q(12 - p).mul(Q(13n, 28n))]) } } });
{
  const y = QS("0.5 22 28.8 25 17.4 9.7 41.6".split(" ")), causes = "-3 1 -3 -4;0 -3 4 0;3 -2 -3 1;2 1 0 -4;2 0 4 0;1 -2 -4 4;4 -3 3 0", f = fit(withOne(causes.split(";").map((r) => r.split(" "))), y);
  const reply = t.check("multiple_regression", { y: y.join(" "), causes }, { value: f.R2 });
  if (reply) t.holds("multiple_regression", { causes }, f.b.every((b, j) => b.sign !== 0 || Q(reply.answer.tables[0].rows[j][1]).sign === 0), `the coefficients are ${reply.answer.tables[0].rows.map((r) => r[1]).join(", ")}, and right is ${f.b.join(", ")}`);
}

// Printed numbers ---------------------------------------------------------------------------------------------------------------------------------------------------
const half = (text) => Q(1n, 10n ** BigInt((text.split(".")[1] ?? "").length));
// The first set of Anscombe (1973): slope 0.500, intercept 3.00, R2 0.67, standard error of the slope 0.118, t 4.24.
{
  const r = t.check("regression", { x: "10 8 13 9 11 14 6 4 12 7 5", y: "8.04 6.95 7.58 8.81 8.33 9.96 7.24 4.26 10.84 4.82 5.68" }, { value: Q("0.5001"), within: "0.0001", has: /R2/ });
  const step = (name) => Q(r?.answer.steps.find((s) => s.name === name)?.value ?? 0);
  for (const [name, right] of [["intercept", "3.0001"], ["R2", "0.6665"], ["standard error of the slope", "0.1179"], ["t of the slope", "4.241"], ["p of the slope", "0.00217"], ["standard error", "1.237"]]) if (r) t.holds("regression", { name }, step(name).sub(right).abs().cmp(half(right)) <= 0, `Anscombe has ${right} as ${name}, and here it is ${step(name)}`);
}
// The known example of the one-way ANOVA with 3 groups of 6: F(2, 15) = 9.3, p = 0.0024, between 84, within 68.
t.table("anova", { rows: "6 8 4 5 3 4;8 12 9 11 6 8;13 9 11 8 7 12", of: "groups" }, { value: Q("9.3"), within: "0.05", tables: { ANOVA: { columns: ["source", "sum of squares", "degrees of freedom", "mean square", "F", "p"], rows: [
  ["between groups", Q(84), Q(2), Q(42), Q("9.3"), Q("0.0024")], ["within groups", Q(68), Q(15), Q("4.5"), null, null], ["total", Q(152), Q(17), null, null, null]] } } });
// Help of Excel, SLOPE and INTERCEPT: slope 0.305556 of y 2 3 9 1 8 7 5 and x 6 5 11 7 5 4 4; RSQ of the same 0.05795.
t.check("regression", { y: "2 3 9 1 8 7 5", x: "6 5 11 7 5 4 4" }, { value: Q("0.305556"), within: "0.000001", steps: { R2: Q("0.05795") }, });
// Help of Excel, GROWTH and LOGEST: units sold in the months 11 to 16; growth 46.3276% a month, and 320196.72 in month 17.
t.check("growth_trend", { values: "33100 47300 69000 102000 150000 220000" }, { value: Q("320196.72"), within: "0.00000002", lines: false, test: (r) => (Q(r.answer.steps.find((s) => s.name === "growth").value).sub("46.3276").abs().lt("0.0001") ? "" : "the growth is not 46.3276%") });

t.described("Lines and forecasts");

t.end();
