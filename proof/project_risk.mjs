// Claim: the functions of the group "Projects" about chance and risk - scenarios, what moves the result most, the simulation,
// certain amounts for uncertain ones, the rate for a risk, the decision tree, the spread of a project, and the rights to wait,
// to grow and to stop - give the right numbers, tables and refusals.
//
// How the right values are worked out, from the descriptions alone:
//   the project        its cash is written down year by year and each year is discounted by itself, without an annuity factor
//   break-even         two points of a straight line; the rate of return by halving on exact fractions
//   simulation         the generator is written a second time from its words (draws.mjs), and every run is made again with
//                      exact fractions; the percentiles are counted in the sorted list
//   decision tree      every strategy of every part of the tree is listed with all its ends; the best one is looked for
//   spread             independent years: every way through the years is listed, with its chance and its money today
//                      (small ones); the variance of the whole is that of this list. Linked years: the deviations added
//   rights             the formula of Black, Scholes and Merton and the tree of Cox, Ross and Rubinstein with 60 decimals;
//                      option_price and option_tree must say the same
//
//   node proof/project_risk.mjs [seed] [--spoil]
import { Q, R, ask, sum } from "./kit.mjs";
import { money, examples } from "./rounding.mjs";
import { Draws, normalPlace } from "./draws.mjs";
import { ONE as FINE, exp } from "./calculator.mjs";
import { project, coin, typed, growth, left, worth, inOrder, zeros } from "./project_tools.mjs";

const t = project("project_risk");
const N = (n) => Q(n), HUNDRED = Q(100);
const line = (reply, name) => reply?.answer.steps.find((s) => s.name === name)?.value;
const root = (x) => R.sqrt(R.trim(x));

// A project with the same cash in each year --------------------------------------------------------------------------------------
const PARTS = ["units", "price", "variable", "fixed", "investment", "end_value", "working", "percent"];
/** All flows, year by year: the book value goes down in equal parts to 0. */
function flowsOf(p) {
  const tax = Q(p.tax_percent).div(100), years = Number(p.years), out = [Q(p.investment).add(p.working).neg()];
  for (let y = 1; y <= years; y++) {
    const off = Q(p.investment).div(years), before = Q(p.units).mul(p.price).sub(Q(p.units).mul(p.variable)).sub(p.fixed), profit = before.sub(off);
    let x = before.sub(profit.mul(tax));
    if (y === years) x = x.add(p.end_value).sub(Q(p.end_value).mul(tax)).add(p.working); // the book value is 0, so the whole sale is a gain
    out.push(x);
  }
  return out;
}
const npvOf = (p, F) => { const f = F ?? left(p.percent, Number(p.years)); return sum(flowsOf(p).map((x, y) => x.mul(f[y]))); };
/** The cash of a year without the last payments. */
const cashOf = (p) => flowsOf({ ...p, years: p.years, end_value: "0", working: "0" })[1];
function someProject(longest = 8) {
  const units = t.one([() => String(t.pick(0, 9000)), () => t.decimal(0, 500, 1), () => String(t.pick(1, 90) * 100), () => "0"].slice(0, t.chance(10) ? 4 : 3))(), price = t.one([t.decimal(0, 200), String(t.pick(1, 100)), t.decimal(0, 5, 4)]), variable = t.chance(85) ? Q(price).percent(t.pick(0, 95)).round(2).text() : t.decimal(0, 200), years = String(t.chance(4) ? t.pick(30, 100) : t.pick(1, longest));
  const margin = Q(units).mul(Q(price).sub(variable)), fixed = t.one(["0", margin.max(0).percent(t.pick(0, 80)).round(0).text(), t.cash()]);
  const investment = t.chance(80) ? margin.sub(fixed).max(1).mul(years).percent(t.pick(20, 130)).round(0, "up").text() : t.more();
  return { investment, units, price, variable, fixed, years, percent: t.rate(), tax_percent: t.taxed(), end_value: t.chance(50) ? "0" : Q(investment).percent(t.pick(0, 60)).round(0).text(), working: t.chance(50) ? "0" : Q(investment).percent(t.pick(0, 30)).round(0).text() };
}
const asked = (p) => ({ investment: p.investment, units: p.units, price: p.price, variable: p.variable, fixed: p.fixed, years: p.years, percent: p.percent, ...t.maybe("tax_percent", p.tax_percent, "0"), ...t.maybe("end_value", p.end_value, "0"), ...t.maybe("working", p.working, "0") });
const factorOf = (p) => sum(left(p.percent, Number(p.years)).slice(1));

// Scenarios ------------------------------------------------------------------------------------------------------------------------
/** Chances in percent that are exactly 100 together. */
function chances(n) {
  const places = t.pick(0, 2), unit = 10 ** places, cuts = Array.from({ length: n - 1 }, () => t.pick(0, 100 * unit)).sort((a, b) => a - b);
  return [...cuts, 100 * unit].map((x, i) => Q(BigInt(x - (cuts[i - 1] ?? 0)), BigInt(unit)).text());
}
for (let n = 0; n < 180; n++) {
  const p = someProject(), round = t.way(), count = t.chance(5) ? 40 : t.pick(1, 5), with_ = t.chance(65), chance = with_ ? chances(count) : [], F = left(p.percent, Number(p.years)), keys = ["units", "price", "variable", "fixed", "investment", "end_value"];
  const list = Array.from({ length: count }, (_, i) => { const row = { name: `Case ${i + 1}`, chance: chance[i] }; for (const k of keys) if (t.chance(40)) { const x = Q(p[k]).percent(t.pick(40, 160)).round(2).text(); row[k] = k === "investment" && !Q(x).sign ? "1" : x; } return row; });
  const given = Q(npvOf(p, F)), all = list.map((row) => { const own = { ...p }; for (const k of keys) if (row[k] !== undefined) own[k] = row[k]; return { npv: npvOf(own, F), cash: cashOf(own) }; });
  const steps = { "annuity factor": factorOf(p), "cash a year": cashOf(p), "as given": coin(given, round) }; list.forEach((row, i) => { steps[row.name] = coin(all[i].npv, round); });
  let value, none;
  if (with_) {
    value = sum(all.map((x, i) => x.npv.mul(chance[i]).div(100)));
    // the mean of the squares less the square of the mean
    const spread = sum(all.map((x, i) => x.npv.mul(x.npv).mul(chance[i]).div(100))).sub(value.mul(value));
    Object.assign(steps, { "standard deviation": coin(root(spread), round), "chance below 0": sum(all.map((x, i) => (x.npv.sign < 0 ? Q(chance[i]) : Q(0)))), "expected net present value": coin(value, round) }); none = ["highest", "lowest"];
  } else {
    const every = [given, ...all.map((x) => x.npv)], high = every.reduce((a, b) => a.max(b)); value = every.reduce((a, b) => a.min(b));
    Object.assign(steps, { highest: coin(high, round), lowest: coin(value, round) }); none = ["standard deviation", "chance below 0", "expected net present value"];
  }
  t.ask("project_scenarios", { ...asked(p), scenarios: t.rows(["name", "chance", ...keys], list), ...t.maybe("round", round, "2") }, { value, round, steps, none, within: Q(1n, 10n ** 12n),
    tables: { Scenarios: { columns: ["scenario", "chance", "cash a year", "net present value"], rows: [["as given", null, coin(cashOf(p), round), coin(given, round)], ...list.map((row, i) => [row.name, with_ ? Q(chance[i]) : null, coin(all[i].cash, round), coin(all[i].npv, round)])] } } });
}
const PLAIN = { investment: "100", units: "10", price: "8", variable: "3", fixed: "5", years: "3", percent: "10" };
const BAD = [{ investment: "0" }, { investment: "-1" }, { units: "-1" }, { price: "-1" }, { variable: "-1" }, { fixed: "-1" }, { years: "0" }, { years: "101" }, { years: "2.5" }, { percent: "-1" }, { percent: "1001" }, { tax_percent: "-1" }, { tax_percent: "101" }, { end_value: "-1" }, { working: "-1" }];
for (const bad of [...BAD, { scenarios: "" }, { scenarios: "A=50;B=40" }, { scenarios: "A=50;B" }, { scenarios: "A=60;B=50" }, { scenarios: "A=-10;B=110" }, { scenarios: "A==5;A==6" }, { scenarios: "as given==5" }, { scenarios: "A==-5" }, { scenarios: "A===-5" }, { scenarios: "A=====" + "=-1" }, { scenarios: "A======0" }, { scenarios: Array.from({ length: 101 }, (_, i) => `S${i}==5`).join(";") }]) t.refuses("project_scenarios", { ...PLAIN, scenarios: "A==5", ...bad });

// What moves the result most -----------------------------------------------------------------------------------------------------------
for (let n = 0; n < 180; n++) {
  const p = someProject(), round = t.way(), change = t.one(["10", "10", "20", "5", "1", "100", "50", t.decimal(1, 100)]);
  if (Q(p.percent).mul(Q(100).add(change)).div(100).gt(1000)) p.percent = "400";
  const now = npvOf(p), rows = [];
  for (const part of PARTS) {
    if (Q(p[part]).sign === 0) continue;
    const at = (x) => npvOf({ ...p, [part]: x }), less = Q(p[part]).mul(Q(100).sub(change)).div(100), more = Q(p[part]).mul(Q(100).add(change)).div(100), low = at(less), high = at(more);
    let even = null;
    if (part === "percent") { const all = zeros(flowsOf(p).map((x) => x.round(40))); if (all.length === 1) even = all[0].round(30); }
    else { const zero = at(Q(0)), one = at(Q(1)); if (!one.eq(zero)) even = zero.div(zero.sub(one)); } // the line through the results at 0 and at 1
    if (even !== null && even.sign < 0) even = null;
    if (even !== null && even.gt("1000000000000000")) even = undefined; // larger than any amount that can be typed in: not judged
    rows.push({ part, low, high, range: high.sub(low).abs(), even, away: even == null ? even : even.sub(p[part]).div(p[part]).mul(100) });
  }
  const order = rows.map((r, i) => ({ ...r, i })).sort((a, b) => b.range.cmp(a.range) || a.i - b.i), top = order[0];
  t.ask("project_sensitivity", { ...asked(p), ...t.maybe("change", change, "10"), ...t.maybe("round", round, "2") }, { value: top.range, round, within: Q(1n, 10n ** 11n), steps: { "annuity factor": factorOf(p), "cash a year": cashOf(p), "as given": coin(now, round), [`${top.part} moves it by`]: coin(top.range, round) },
    tables: { Inputs: { columns: ["input", "now", "lower", "higher", "range", "break-even", "away in percent"], rows: order.map((r) => [r.part, Q(p[r.part]), coin(r.low, round), coin(r.high, round), coin(r.range, round), r.part === "percent" && r.even ? { rate: r.even } : r.even, r.part === "percent" && r.away !== null ? undefined : r.away]) } } });
}
for (const bad of [...BAD, { change: "0" }, { change: "-5" }, { change: "100.1" }]) t.refuses("project_sensitivity", { ...PLAIN, ...bad });

// The simulation -----------------------------------------------------------------------------------------------------------------------
const made = {
  fixed: (u, a) => Q(a), uniform: (u, a, b) => Q(a).add(Q(b).sub(a).mul(u())), whole: (u, a, b) => Q(a).add(u().mul(Q(b).sub(a).add(1)).floor()),
  normal: (u, a, b) => Q(a).add(Q(b).mul(normalPlace(u()).round(12))),
  triangular: (u, a, b, c) => { const d = Q(c).sub(a), x = u(); if (!d.sign) return Q(a); return !x.gt(Q(b).sub(a).div(d)) ? Q(a).add(R.sqrt(x.mul(d).mul(Q(b).sub(a)))) : Q(c).sub(R.sqrt(Q(1).sub(x).mul(d).mul(Q(c).sub(b)))); },
};
function uncertain(name, base) {
  const kind = t.one(["fixed", "uniform", "whole", "triangular", "normal", "normal", "data"]), low = Q(base).percent(t.pick(60, 100)).round(1), high = Q(base).percent(t.pick(100, 150)).round(1).max(low), one = name === "investment" ? Q(1) : Q(0);
  const a = low.max(one), c = high.max(a), mid = a.add(c).div(2).round(1, "down").max(a);
  if (kind === "fixed") return { row: { name, kind, first: a.text() }, draw: () => a };
  if (kind === "uniform") return { row: { name, kind, first: a.text(), second: c.text() }, draw: (u) => made.uniform(u, a, c) };
  if (kind === "whole") { const x = a.ceil(), y = c.ceil(); return { row: { name, kind, first: x.text(), second: y.text() }, draw: (u) => made.whole(u, x, y) }; }
  if (kind === "triangular") { const m = t.one([a, mid, c]); return { row: { name, kind, first: a.text(), second: m.text(), third: c.text() }, draw: (u) => made.triangular(u, a, m, c) }; }
  if (kind === "normal") { const s = c.percent(t.pick(0, name === "investment" ? 4 : 30)).round(1); return { row: { name, kind, first: a.text(), second: s.text() }, draw: (u) => made.normal(u, a, s) }; }
  const data = t.list(1, 7, () => a.add(t.pick(0, 20)).text()); return { row: { name, kind, data: t.list_(data) }, draw: (u) => Q(data[u().mul(data.length).floor().toNumber()]) };
}
for (let n = 0; n < 130; n++) {
  const p = { ...someProject(), percent: t.one(["0", "10", "12", "8.5", t.decimal(0, 30)]) }, chosen = ["units", "price", "variable", "fixed", "investment", "end_value", "working"].filter(() => t.chance(35)); if (!chosen.length) chosen.push("units");
  for (let i = chosen.length - 1; i > 0; i--) { const j = t.pick(0, i); [chosen[i], chosen[j]] = [chosen[j], chosen[i]]; }
  const list = chosen.map((name) => uncertain(name, p[name])), runs = t.chance(3) ? 900 : t.pick(2, 60), seed = t.one([0, 7, 1000000000, t.pick(0, 1000000000)]), F = left(p.percent, Number(p.years)), limit = t.chance(50) ? "0" : npvOf(p, F).percent(t.pick(20, 150)).round(0).text(), groups = t.one([10, 1, 2, 5, t.pick(1, 100)]);
  const draws = new Draws(seed), got = [];
  for (let r = 0; r < runs; r++) { const own = { ...p }; for (const x of list) own[x.row.name] = x.draw(() => draws.u()); got.push(npvOf(own, F).round(45)); }
  const sorted = [...got].sort((a, b) => a.cmp(b)), size = Q(runs), total = sum(got), average = total.div(size), low = sorted[0], high = sorted.at(-1), deviation = root(sum(got.map((x) => { const d = x.sub(average); return R.trim(d.mul(d)); })).div(runs - 1));
  const at = (part) => { const place = Q(part).mul(runs - 1).div(100), k = place.floor().toNumber(), rest = place.sub(k); return rest.sign ? sorted[k].add(rest.mul(sorted[k + 1].sub(sorted[k]))) : sorted[k]; }, under = (x) => Q(got.filter((v) => v.sub(x).lt("-0.00000000000000000001")).length).mul(100).div(runs);
  const same = high.sub(low).lt("0.00000000000000000001"), many = same ? 1 : groups, width = high.sub(low).div(many), count = Array(many).fill(0);
  for (const v of sorted) count[same ? 0 : Math.min(many - 1, v.sub(low).add(Q(1n, 10n ** 25n)).div(width).floor().toNumber())] += 1;
  const largest = low.abs().max(high.abs()).max(1), sure = (x) => ({ near: x, by: largest.div(10n ** 15n).max("0.0000000000001") });
  const given = { ...asked(p), unknown: t.chance(50) && !list.some((x) => x.row.data) ? t.rows(["name", "kind", "first", "second", "third"], list.map((x) => x.row)) : list.map((x) => x.row), runs, seed, ...t.maybe("limit", limit, "0"), ...t.maybe("groups", groups, 10) };
  t.ask("project_simulation", given, { value: sure(average), steps: { sum: { near: total, by: largest.mul(runs).div(10n ** 15n).max("0.00000000001") }, "standard deviation": sure(deviation), "chance below 0": under(0), average: sure(average) },
    tables: { Results: { columns: ["measure", "value"], rows: [["average", sure(average)], ["standard deviation", sure(deviation)], ["standard error", sure(deviation.div(R.sqrt(size)))], ["lowest", sure(low)], ...[5, 10, 25, 50, 75, 90, 95].map((x) => [`${x}%`, sure(at(x))]), ["highest", sure(high)], ["chance below 0", under(0)], ["chance below the limit", under(limit)]] },
      Groups: { columns: ["group", "from", "to", "count", "percent"], rows: count.map((c, g) => [N(g + 1), sure(low.add(width.mul(g))), sure(low.add(width.mul(g + 1))), N(c), Q(c).mul(100).div(runs)]) },
      "As given": { columns: ["measure", "value"], rows: [["net present value", sure(npvOf(p, F))]] } } });
}
for (const bad of [...BAD, { unknown: "" }, { unknown: "tax=uniform=1=2" }, { unknown: "units=uniform=5=2" }, { unknown: "units=uniform=5" }, { unknown: "units=normal=5=-1" }, { unknown: "units=triangular=1=5=4" }, { unknown: "units=triangular=3=2=4" }, { unknown: "units=whole=1.5=3" }, { unknown: "units=data" }, { unknown: "units=uniform=1=2;units=uniform=1=3" }, { unknown: "units=dice=1=2" }, { runs: "1" }, { runs: "100001" }, { runs: "2.5" }, { seed: "-1" }, { seed: "1000000001" }, { groups: "0" }, { groups: "101" }, { investment: "1000000000001" }]) t.refuses("project_simulation", { ...PLAIN, unknown: "units=uniform=5=15", runs: "5", seed: "1", ...bad });

// Certain amounts for uncertain ones ---------------------------------------------------------------------------------------------------
for (let n = 0; n < 140; n++) {
  // A factor above 10^13 has more digits than the library can hold beside an amount, and it refuses; so long times have near rates.
  const flows = t.chance(4) ? t.flows(60, 201) : t.flows(2, 9), percent = t.rate(), round = t.way(), by = t.one(["factors", "risk"]), F = left(percent, flows.length), m = (x) => coin(x, round), risk_percent = by === "risk" ? t.one([percent, flows.length > 40 ? Q(percent).mul(t.pick(95, 110)).div(100).round(4).min(1000).text() : t.rate(), percent]) : undefined, G = by === "risk" ? left(risk_percent, flows.length) : null;
  const factors = by === "factors" ? flows.map((_, i) => t.one([i ? Q(1).sub(Q(i).mul(7).div(100)).max(0).text() : "1", t.decimal(0, 1, 3), "1", t.chance(10) ? "10" : "0.9"])) : undefined;
  const today = flows.map((x, y) => (by === "risk" ? Q(x).mul(G[y]) : Q(x).mul(factors[y]).mul(F[y]))), f = flows.map((_, y) => (by === "risk" ? G[y].div(F[y].sign ? F[y] : 1) : Q(factors[y]))), sureOne = sum(flows.map((x, y) => Q(x).mul(F[y]))), npv = sum(today);
  const long = flows.length > 40;
  t.ask("certainty_equivalent", { flows: t.list_(flows), percent, factors: factors && t.list_(factors), risk_percent, ...t.maybe("round", round, "2") }, { value: npv, round, steps: { "without any doubt": m(sureOne), "taken off for risk": m(sureOne.sub(npv)), "net present value": m(npv) },
    tables: { Periods: { columns: ["period", "expected", "factor", "certain", "discount", "today"], rows: [...flows.map((x, y) => [N(y), typed(x, round), long ? undefined : f[y], long ? undefined : m(Q(x).mul(f[y])), F[y], m(today[y])]), ["total", null, null, null, null, m(npv)]] } } });
}
for (const bad of [{ flows: "5" }, { percent: "-1" }, { percent: "1001" }, { factors: "1 1" }, { factors: "1 1 1 1" }, { factors: "1 1 -0.1" }, { factors: "1 1 10.1" }, { risk_percent: "5" }, { factors: undefined }, { factors: undefined, risk_percent: "-1" }, { factors: undefined, risk_percent: "1001" }]) t.refuses("certainty_equivalent", { flows: "-10 5 8", percent: "5", factors: "1 0.9 0.8", ...bad });
for (let n = 0; n < 30; n++) { const flows = t.flows(2, 8), risk_percent = t.rate(), given = { flows, percent: t.rate(), risk_percent }, a = ask("npv", { flows, percent: risk_percent }), b = ask("certainty_equivalent", given); t.holds("certainty_equivalent", given, a.ok && b.ok && a.value === b.value, `npv at the rate with risk says ${a.value ?? a.error}, and here it is ${b.value ?? b.error}`); }

// The rate for a risk ----------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 130; n++) {
  const risk_free = t.one(["6", "0", "-1", t.decimal(-2, 12)]), beta = t.one(["1", "0", "1.2", "-0.4", "100", t.decimal(-1, 3)]), premium = t.one(["7", "0", "5.5", t.decimal(0, 12)]), debt_there = t.one(["0", "0", "50", t.decimal(0, 300), "100000"]), debt_here = t.one(["0", "0", "25", debt_there, t.decimal(0, 300)]), tax_percent = t.taxed(), extra = t.one(["0", "2", t.decimal(0, 9)]);
  // Equity E and debt D of 100 E: the risk of the whole is carried by the equity and the debt after tax, and then shared again
  const keeps = Q(100).sub(tax_percent).div(100), whole = Q(beta).mul(100).div(Q(100).add(keeps.mul(debt_there))), own = whole.mul(Q(100).add(keeps.mul(debt_here))).div(100), risk = own.mul(premium), rate = risk.add(risk_free).add(extra), debts = Q(debt_there).sign || Q(debt_here).sign;
  t.ask("risk_adjusted_rate", { risk_free, beta, premium, ...t.maybe("debt_there", debt_there, "0"), ...t.maybe("debt_here", debt_here, "0"), ...t.maybe("tax_percent", tax_percent, "0"), ...t.maybe("extra", extra, "0") }, { value: rate, steps: { ...(debts ? { "beta without debt": whole, "beta of the project": own } : {}), "for the risk": risk, rate }, none: debts ? [] : ["beta without debt", "beta of the project"] });
}
for (const bad of [{ risk_free: "-100" }, { risk_free: "1001" }, { beta: "101" }, { beta: "-101" }, { beta: undefined }, { premium: "-1" }, { premium: "1001" }, { debt_there: "-1" }, { debt_there: "100001" }, { debt_here: "-1" }, { debt_here: "100001" }, { tax_percent: "101" }, { tax_percent: "-1" }, { extra: "-1" }, { extra: "1001" }]) t.refuses("risk_adjusted_rate", { risk_free: "5", beta: "1", premium: "6", ...bad });

// The decision tree ---------------------------------------------------------------------------------------------------------------------------
function plant(most, deep) {
  const rows = []; let left_ = most;
  const grow = (parent, level, chance, year) => {
    const k = rows.length, kind = level >= deep || left_ < 2 || (level > 0 && t.chance(25)) ? "end" : t.one(["decision", "chance"]), row = { name: `Place ${k + 1}`, parent, kind, chance };
    if (t.chance(75)) row.money = t.one([() => t.decimal(-500, 1000), () => String(t.pick(-9, 20) * 10), () => String(t.pick(-3, 5))])();
    let at = year; if (t.chance(35)) { at = year + t.pick(0, 3); row.year = String(at); }
    rows.push(row); row.at = at; row.kids = [];
    if (kind !== "end") { const n = Math.min(Math.max(1, left_), t.one([1, 2, 2, 3, 4])); left_ -= n; const parts = kind === "chance" ? chances(n) : []; for (let i = 0; i < n; i++) row.kids.push(grow(row.name, level + 1, parts[i], at)); }
    return row;
  };
  grow(undefined, 0, undefined, 0);
  return rows;
}
for (let n = 0; n < 220; n++) {
  const big = t.chance(6), rows = big ? plant(t.pick(100, 900), 9) : plant(t.pick(0, 11), 4), percent = t.one(["0", "0", "10", "8", t.decimal(0, 40)]), goal = t.one(["highest", "highest", "lowest"]), round = t.way(), F = left(percent, 200), better = goal === "highest" ? 1 : -1;
  const today = (r) => Q(r.money ?? 0).mul(F[r.at]), cash = new Map(rows.map((r) => [r, today(r)])), best = new Map();
  /** All strategies of a part of the tree: each one is the list of its ends with chance and money. */
  const all = (r) => {
    if (r.kind === "end") return [[[Q(1), cash.get(r)]]];
    const kids = r.kids.map(all), mine = (way) => way.map(([c, x]) => [c, x.add(cash.get(r))]);
    if (r.kind === "decision") return kids.flat().map(mine);
    return kids.reduce((ways, kid, i) => ways.flatMap((w) => kid.map((k) => [...w, ...k.map(([c, x]) => [c.mul(r.kids[i].chance).div(100), x])])), [[]]).map(mine);
  };
  const meanOf = (way) => sum(way.map(([c, x]) => c.mul(x))), top = (list) => list.reduce((a, b) => (b.cmp(a) * better > 0 ? b : a));
  const judge = (r) => { // the worth of a place, from its strategies (small trees) or from its branches (large ones)
    for (const k of r.kids) judge(k);
    const branch = r.kids.map((k) => best.get(k));
    if (!big) best.set(r, top(all(r).map(meanOf)));
    else best.set(r, cash.get(r).add(r.kind === "end" ? 0 : r.kind === "decision" ? top(branch) : sum(branch.map((x, i) => x.mul(r.kids[i].chance).div(100)))));
    if (r.kind === "decision") { const want = top(branch); r.choose = r.kids[branch.findIndex((x) => x.eq(want))]; }
  };
  judge(rows[0]);
  const reached = new Map(rows.map((r) => [r, Q(0)])), ends = new Map(), led = new Set();
  const walk = (r, c, x) => { reached.set(r, c); led.add(r); const now = x.add(cash.get(r)); if (r.kind === "end") ends.set(r, now); if (r.kind === "decision") walk(r.choose, c, now); if (r.kind === "chance") for (const k of r.kids) walk(k, c.mul(k.chance).div(100), now); };
  walk(rows[0], Q(1), Q(0));
  // the rows in any order, as long as the branches of a place keep theirs: the order of the rows decides between equals
  const order = t.chance(60) ? rows : [...rows].reverse(), m = (x) => coin(x, round);
  if (order !== rows) for (const r of rows) if (r.kind === "decision") { const want = best.get(r.choose); r.choose = [...r.kids].reverse().find((k) => best.get(k).eq(want)); }
  if (order !== rows) { for (const r of rows) reached.set(r, Q(0)); ends.clear(); led.clear(); walk(rows[0], Q(1), Q(0)); }
  const below = sum([...ends].map(([r, x]) => (x.sign < 0 ? reached.get(r) : Q(0)))).mul(100), text = order.map((r) => ({ name: r.name, parent: r.parent, kind: r.kind, chance: r.chance, money: r.money, year: r.year }));
  const way = [rows[0].name]; for (let r = rows[0]; r.kind === "decision";) { r = r.choose; way.push(r.name); }
  const reply = t.ask("decision_tree", { places: t.rows(["name", "parent", "kind", "chance", "money", "year"], text), ...t.maybe("percent", percent, "0"), ...t.maybe("goal", goal, "highest"), ...t.maybe("round", round, "2") },
    { value: best.get(rows[0]), round, steps: { ...(goal === "highest" ? { "chance below 0": below } : {}), "expected value": m(best.get(rows[0])) }, none: goal === "highest" ? [] : ["chance below 0"],
      tables: { Places: { columns: ["place", "kind", "worth", "choose", "reached"], rows: order.map((r) => [r.name, r.kind, m(best.get(r)), r.kind === "decision" ? r.choose.name : null, reached.get(r).mul(100)]) },
        Ends: { columns: ["end", "chance", "money"], rows: order.filter((r) => r.kind === "end" && led.has(r)).map((r) => [r.name, reached.get(r).mul(100), m(ends.get(r))]) } },
      more: (r) => {
        const lines = r.answer.steps, place = new Map(lines.map((s, i) => [s.name, i])), inner = rows.filter((x) => x.kind !== "end");
        for (const x of inner) {
          const i = place.get(`worth at ${x.name}`); if (i === undefined) return `there is no line for ${x.name}`;
          if (Q(lines[i].value).sub(best.get(x)).abs().gt(best.get(x).abs().max(1).div(10n ** 13n))) return `worth at ${x.name} is ${lines[i].value}, not ${best.get(x)}`;
          for (const k of x.kids) if (k.kind !== "end" && !(place.get(`worth at ${k.name}`) < i)) return `the line of ${k.name} comes after that of ${x.name}`;
          if (x.kind === "decision" && !lines[i].note.includes(x.choose.name)) return `the note of ${x.name} does not name ${x.choose.name}: ${lines[i].note}`;
        }
        if (lines.filter((s) => s.name.startsWith("worth at ")).length !== inner.length) return "there are lines for places that have none";
        return lines.at(-1).note.includes(way.join(" > ")) ? "" : `the best way is ${way.join(" > ")}, and the note says: ${lines.at(-1).note}`;
      } });
}
const TREE = "S==decision;A=S=chance==-10;B=S=end==1;G=A=end=50=30;H=A=end=50=5";
for (const places of ["", TREE.replace("S==decision", "S=B=decision"), `${TREE};T==decision;U=T=end`, TREE.replace("A=S", "A=X"), TREE.replace("50=5", "40=5"), TREE.replace("50=5", "51=5"), TREE.replace("G=A=end=50=30", "G=A=end==30"), TREE.replace("B=S=end==1", "B=S=end=50=1"), `${TREE};A=S=end==3`, `${TREE};C=S=decision`, `${TREE};C=S=chance`, `${TREE};C=B=end`, TREE.replace("end==1", "stop==1"), TREE.replace("end==1", "end==1=201"), TREE.replace("end==1", "end==1=-1"), "S==end==5=3;A=S=end", "S==decision===5;A=S=end==1=4", "S==decision;A=S=end==1;X=Y=decision;Y=X=decision", TREE.replace("50=30", "-50=30").replace("50=5", "150=5"), Array.from({ length: 1001 }, (_, i) => (i ? `P${i}=P0=end` : "P0==decision")).join(";")]) t.refuses("decision_tree", { places });
for (const bad of [{ percent: "-1" }, { percent: "1001" }, { goal: "best" }]) t.refuses("decision_tree", { places: TREE, ...bad });
t.ask("decision_tree", { places: TREE }, { value: Q("7.5"), round: "2", steps: { "worth at A": Q("7.5"), "worth at S": Q("7.5"), "chance below 0": Q(50) } });

// The spread of a project --------------------------------------------------------------------------------------------------------------------
const chanceUnder = (mean_, deviation) => R.normal(mean_.neg().div(deviation)).mul(100);
for (let n = 0; n < 170; n++) {
  const count = t.chance(5) ? t.pick(20, 60) : t.pick(1, 5), years = [...new Set(Array.from({ length: count }, (_, i) => (t.chance(85) ? i : t.pick(0, 30))))].sort((a, b) => a - b), percent = t.rate(), F = left(percent, 60), how = t.one(["independent", "linked"]), round = t.way(), m = (x) => coin(x, round), calm = t.chance(10);
  const groups = years.map((year, i) => { const k = calm ? 1 : t.pick(1, 4), parts = chances(k); return { year, list: parts.map((chance) => ({ year: String(year), amount: i === 0 && t.chance(80) ? `-${t.more()}` : t.chance(80) ? t.decimal(0, 1000) : t.decimal(-1000, 1000), chance: k === 1 && t.chance(50) ? undefined : chance })) }; });
  const rows = groups.flatMap((g) => g.list), mix = t.chance(50) ? rows : [...rows].reverse();
  const each = groups.map((g) => { const mean_ = sum(g.list.map((x) => Q(x.amount).mul(x.chance ?? 100).div(100))), spread = sum(g.list.map((x) => Q(x.amount).mul(x.amount).mul(x.chance ?? 100).div(100))).sub(mean_.mul(mean_)), sd = root(spread); return { year: g.year, mean: mean_, spread, sd, f: F[g.year] }; });
  const npv = sum(each.map((x) => x.mean.mul(x.f)));
  let all; // the variance of the whole
  if (how === "linked") { const d = sum(each.map((x) => x.sd.mul(x.f))); all = d; }
  else if (groups.reduce((a, g) => a * g.list.length, 1) <= 300) { // every way through the years
    let ways = [[Q(1), Q(0)]]; for (const g of groups) ways = ways.flatMap(([c, x]) => g.list.map((k) => [c.mul(k.chance ?? 100).div(100), x.add(Q(k.amount).mul(F[g.year]))]));
    if (!sum(ways.map(([c, x]) => c.mul(x))).eq(npv)) throw new Error("the proof itself is wrong: two ways of the mean differ");
    all = root(sum(ways.map(([c, x]) => { const d = x.sub(npv); return c.mul(d).mul(d); })));
  } else all = root(sum(each.map((x) => x.spread.mul(x.f).mul(x.f))));
  const none = []; if (npv.sign <= 0) none.push("deviation for each 1"); if (!all.sign) none.push("chance below 0");
  t.ask("expected_project_value", { flows: t.rows(["year", "amount", "chance"], mix), percent, years: how, ...t.maybe("round", round, "2") }, { value: npv, round, within: Q(1n, 10n ** 11n), none, steps: { "standard deviation": m(all), ...(npv.sign > 0 ? { "deviation for each 1": all.div(npv) } : {}), ...(all.sign ? { "chance below 0": { near: chanceUnder(npv, all), by: Q("0.00000000001").add(Q("0.00000000000000000001").div(all)) } } : {}), "expected net present value": m(npv) },
    tables: { Years: { columns: ["year", "expected", "standard deviation", "factor", "today", "deviation today"], rows: [...each.map((x) => [N(x.year), m(x.mean), m(x.sd), x.f, m(x.mean.mul(x.f)), m(x.sd.mul(x.f))]), ["total", null, null, null, m(npv), undefined]] } } });
}
for (const bad of [{ flows: "" }, { flows: "0=-5;1=5=50" }, { flows: "0=-5;1=5=50;1=6=51" }, { flows: "-1=5" }, { flows: "201=5" }, { flows: "0.5=5" }, { flows: "1=5;1=6" }, { flows: "1=5=-10;1=6=110" }, { percent: "-1" }, { percent: "1001" }, { years: "some" }, { years: undefined }]) t.refuses("expected_project_value", { flows: "0=-5;1=5=50;1=8=50", percent: "5", years: "linked", ...bad });

// The rights to wait, to grow and to stop -------------------------------------------------------------------------------------------------------
const fine = (x) => (Q(x).top * FINE) / Q(x).bottom, times = (a, b) => (a * b) / FINE;
/** The price of a call (+1) or put (-1) that can be used on the last day, and by a tree at every step. */
function last(side, s, k, years, r, q, v) {
  const T = Q(years), rate = Q(r).div(100), lost = Q(q).div(100), vol = Q(v).div(100), w = vol.mul(R.sqrt(T)), d1 = R.ln(Q(s).div(k)).add(rate.sub(lost).add(vol.mul(vol).div(2)).mul(T)).div(w), d2 = d1.sub(w);
  const a = Q(s).mul(R.exp(lost.mul(T).neg())).mul(R.normal(d1.mul(side))), b = Q(k).mul(R.exp(rate.mul(T).neg())).mul(R.normal(d2.mul(side)));
  return a.sub(b).mul(side);
}
function byTree(side, s, k, years, r, q, v, steps) {
  const dt = Q(years).div(steps), up = fine(R.exp(Q(v).div(100).mul(R.sqrt(dt)))), down = (FINE * FINE) / up, grow = fine(R.exp(Q(r).sub(q).div(100).mul(dt))), keep = fine(R.exp(Q(r).div(100).mul(dt).neg())), p = ((grow - down) * FINE) / (up - down);
  if (p < 0n || p > FINE) return null;
  const S = fine(s), K = fine(k), pay = (x) => { const y = side > 0 ? x - K : K - x; return y > 0n ? y : 0n; }, power = [FINE]; for (let i = 1; i <= steps; i++) power.push(times(power[i - 1], up)); const under = [FINE]; for (let i = 1; i <= steps; i++) under.push(times(under[i - 1], down));
  const price = (n) => times(S, n >= 0 ? power[n] : under[-n]);
  let row = Array.from({ length: steps + 1 }, (_, i) => pay(price(2 * i - steps)));
  for (let n = steps - 1; n >= 0; n--) row = Array.from({ length: n + 1 }, (_, i) => { const wait = times(keep, times(p, row[i + 1]) + times(FINE - p, row[i])), now = pay(price(2 * i - n)); return wait > now ? wait : now; });
  return Q(row[0], FINE);
}
for (let n = 0; n < 330; n++) {
  const name = t.one(["option_to_wait", "option_to_grow", "option_to_stop"]), side = name === "option_to_stop" ? -1 : 1, s = t.one([String(t.pick(50, 150)), t.more(), t.decimal(1, 100000)]), worth_ = Q(s).sign ? s : "5", k = t.one([worth_, Q(worth_).percent(t.pick(50, 160)).round(2, "up").text(), t.chance(20) ? t.more() : "100"]), years = t.one(["1", "2", "0.5", "3", "10", t.decimal(0.1, 6)]), percent = t.one(["5", "0", "8", "-1", t.decimal(-1, 15)]), volatility = t.one(["30", "20", "45", t.decimal(5, 100)]), lost_percent = t.one(["0", "0", "4", percent, t.decimal(0, 12)]), by = t.one(["last", "any"]), steps = by === "any" ? t.one(["100", "1", "2", "50", String(t.pick(1, 150)), t.chance(10) ? "500" : "20"]) : undefined, round = t.way(), npv = t.chance(40) ? "0" : t.decimal(-1000, 1000);
  const price = by === "last" ? last(side, worth_, k, years, percent, lost_percent, volatility) : byTree(side, worth_, k, years, percent, lost_percent, volatility, Number(steps));
  const given = { worth: worth_, [side > 0 ? "cost" : "sale"]: k, years, percent, volatility, ...(name === "option_to_wait" ? {} : t.maybe("npv", npv, "0")), ...t.maybe("lost_percent", lost_percent, "0"), ...t.maybe("by", by, "last"), ...(steps === undefined ? {} : t.maybe("steps", steps, "100")), ...t.maybe("round", round, "2") };
  if (price === null) { t.refuses(name, given); continue; }
  const begin = Q(worth_).sub(k), hair = Q(worth_).max(k).div(10n ** 17n).max("0.000000000000002"), m = (x) => coin(x, round, hair), tight = { near: price, by: Q(worth_).max(k).div(10n ** 17n).max("0.00000000000001") };
  const value = name === "option_to_wait" ? price.sub(begin.max(0)) : price, own = name === "option_to_wait" ? { "with the right to wait": tight, "beginning today": begin, "worth of waiting": m(value) } : name === "option_to_grow" ? { "worth of the right": tight, "both together": m(price.add(npv)), "worth of growing": m(value) } : { "worth of the right": tight, "project with this right": m(price.add(npv)), "worth of stopping": m(value) };
  const reply = t.ask(name, given, { value: round === "none" ? { near: value, by: tight.by } : value, ...(round === "none" ? {} : { round, hair }), steps: own });
  if (reply && t.chance(40)) { const kind = side > 0 ? "call" : "put", same = { kind, spot: worth_, strike: k, years, percent, volatility, dividend: lost_percent, round: "none" }, other = by === "last" ? ask("option_price", same) : ask("option_tree", { ...same, early: "yes", count: steps }), here = line(reply, name === "option_to_wait" ? "with the right to wait" : "worth of the right"); t.holds(name, given, other.ok && Q(other.value).sub(here).abs().cmp(tight.by.mul(2)) <= 0, `option_price or option_tree says ${other.value ?? other.error}, and here it is ${here}`); }
}
for (const name of ["option_to_wait", "option_to_grow", "option_to_stop"]) {
  const k = name === "option_to_stop" ? "sale" : "cost", base = { worth: "100", [k]: "90", years: "2", percent: "5", volatility: "30" };
  for (const bad of [{ worth: "0" }, { worth: "-1" }, { [k]: "0" }, { [k]: "-1" }, { years: "0" }, { years: "101" }, { percent: "-100" }, { percent: "1001" }, { volatility: "0" }, { volatility: "1001" }, { lost_percent: "-100" }, { lost_percent: "1001" }, { by: "first" }, { by: "any", steps: "0" }, { by: "any", steps: "501" }, { by: "any", steps: "2.5" }, { worth: "1000000000000001" }]) t.refuses(name, { ...base, ...bad });
}
// Hull, Options, Futures and Other Derivatives: a call on 42 at 40, half a year, 10%, 20%, is 4.76, and the put 0.81
t.ask("option_to_grow", { worth: "42", cost: "40", years: "0.5", percent: "10", volatility: "20" }, { value: Q("4.76"), round: "2" });
t.ask("option_to_stop", { worth: "42", sale: "40", years: "0.5", percent: "10", volatility: "20" }, { value: Q("0.81"), round: "2" });

const MINE = ["project_scenarios", "project_sensitivity", "project_simulation", "certainty_equivalent", "risk_adjusted_rate", "decision_tree", "expected_project_value", "option_to_wait", "option_to_grow", "option_to_stop"];
examples(t, (f) => MINE.includes(f.name));
t.end();
