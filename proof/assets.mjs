// Claim: fixed assets and intangible assets stand in the books as IAS 16, 20, 23, 36, 38, 40, 41, IFRS 1, 5 and 6 say, and
// the methods that Excel has too (DB, DDB, VDB, SYD, AMORLINC, AMORDEGRC) give what their published definitions give.
//
// How the right values are worked out, with exact fractions, from the descriptions and the standards alone:
//   DB             the rate is not found with a root. It is the number k / 1000 for which (1 - k / 1000)^life lies around
//                  residual / cost, so whole powers are enough. The value is a power, not a walk.
//   DDB            the smaller one of two closed forms: cost x (1 - rate)^k, and the residual value.
//   VDB            a table of all periods; a part of a period takes the same part. All periods together are cost - residual.
//   SYD            what is left is a triangle: (cost - residual) x k(k + 1) / (n(n + 1)). A charge is the difference of two.
//   French         the running total is cut at cost - residual, and a charge is the difference of two totals.
//   shared losses  the loss of each asset is the smaller one of its room and w x its value. w is solved by sorting the
//                  assets by the w at which each one is full, and not by sharing again and again.
//   the register   for each asset the depreciation until a day, from its first day on. The days are counted from dates.
// Tables are compared cell by cell, and their sums across and down.
//
//   node proof/assets.mjs             the same cases for everybody
//   node proof/assets.mjs 7           other cases
//   node proof/assets.mjs --spoil     changes every 50th reply, and must find all of these
import { Q, R, sum, day, dayText } from "./kit.mjs";
import { books, ZERO, rows, names } from "./posting.mjs";

const t = books("assets"), { way, money } = t;
/** A cost and a residual value: most of the time a part of it, sometimes 0, sometimes the same. */
const pair = () => { const cost = money(1, t.one([100, 10000, 5000000])); return [cost, t.chance(25) ? "0" : t.chance(8) ? cost : Q(cost).mul(t.pick(0, 1000)).div(1000).round(2, "down").text(2)]; };
/** A long power, cut to 60 decimals on the way. */
const pow = (x, n) => { let out = Q(1), sq = Q(x); for (; n > 0; n >>= 1) { if (n & 1) out = R.trim(out.mul(sq)); if (n > 1) sq = R.trim(sq.mul(sq)); } return out; };

// Fixed percentage (DB) -----------------------------------------------------------------------------------------------
function db(cost, residual, life, period, months = 12) {
  const ratio = Q(residual).div(cost);
  let k = 0;
  // 1 - ratio^(1/life) is at least (k + 1/2) / 1000 when ratio is at most (1 - (k + 1/2) / 1000)^life
  while (k < 1000 && ratio.cmp(Q(BigInt(2000 - 2 * k - 1), 2000n).pow(life)) <= 0) k += 1;
  const rate = Q(BigInt(k), 1000n), first = Q(cost).mul(rate).mul(months).div(12);
  if (period === 1) return { rate, charge: first };
  const before = Q(cost).sub(first).mul(Q(1).sub(rate).pow(period - 2)), part = period > life ? Q(BigInt(12 - months), 12n) : Q(1);
  return { rate, charge: before.mul(rate).mul(part) };
}
// Microsoft's page of DB
["186083.33", "259639.42", "176814.44", "120410.64", "81999.64", "55841.76", "15845.10"].forEach((x, i) =>
  t.check("fixed_declining", { cost: 1000000, residual: 100000, life: 6, period: i + 1, months: 7 }, { value: Q(x), exact: true }));
for (let i = 0; i < 260; i++) {
  const [cost, residual] = pair(), life = t.one([1, 2, 3, t.pick(1, 30), t.pick(1, 200)]), months = t.chance(50) ? undefined : t.pick(1, 12);
  const last = (months ?? 12) < 12 ? life + 1 : life, period = t.chance(20) ? last : t.pick(1, last), w = way(), its = db(cost, residual, life, period, months);
  t.check(t.chance(20) ? "db" : "fixed_declining", { cost, residual, life, period, months, round: w.round }, { value: w.r(its.charge), exact: w.exact, steps: { rate: its.rate } });
}
t.refuses("fixed_declining", { cost: 0, residual: 0, life: 5, period: 1 });
t.refuses("fixed_declining", { cost: 100, residual: 101, life: 5, period: 1 });
t.refuses("fixed_declining", { cost: 100, residual: -1, life: 5, period: 1 });
t.refuses("fixed_declining", { cost: 100, residual: 10, life: 0, period: 1 });
t.refuses("fixed_declining", { cost: 100, residual: 10, life: 201, period: 1 });
t.refuses("fixed_declining", { cost: 100, residual: 10, life: 5, period: 0 });
t.refuses("fixed_declining", { cost: 100, residual: 10, life: 5, period: 6 }, /period/);
t.refuses("fixed_declining", { cost: 100, residual: 10, life: 5, period: 7, months: 3 }, /period/);
t.refuses("fixed_declining", { cost: 100, residual: 10, life: 5, period: 1, months: 13 });
t.refuses("fixed_declining", { cost: 100, residual: 10, life: 5, period: 1, months: 0 });

// Double declining (DDB) ----------------------------------------------------------------------------------------------
const rateOf = (factor, life) => Q(factor).div(life).min(1);
/** The value after k periods, never below the residual value. */
const ddbLeft = (cost, residual, life, k, factor) => pow(Q(1).sub(rateOf(factor, life)), k).mul(cost).max(residual);
const ddb = (cost, residual, life, k, factor = 2) => ddbLeft(cost, residual, life, k - 1, factor).sub(ddbLeft(cost, residual, life, k, factor));
// Microsoft's page of DDB
for (const [life, period, factor, x] of [[3650, 1, undefined, "1.32"], [120, 1, 2, "40.00"], [10, 1, 2, "480.00"], [10, 2, "1.5", "306.00"], [10, 10, undefined, "22.12"]])
  t.check("double_declining", { cost: 2400, residual: 300, life, period, factor }, { value: Q(x), exact: true });
for (let i = 0; i < 260; i++) {
  const [cost, residual] = pair(), life = t.one([1, 2, t.pick(1, 12), t.pick(1, 60), t.pick(1, 400)]), period = t.chance(20) ? life : t.pick(1, life), w = way();
  const factor = t.chance(50) ? undefined : t.one(["1", "1.5", "2.5", "3", "0.5", t.decimal(0.1, 8, 2)]);
  const right = ddb(cost, residual, life, period, factor);
  t.check(t.chance(20) ? "ddb" : "double_declining", { cost, residual, life, period, factor, round: w.round }, { value: w.r(right), exact: w.exact, steps: { rate: rateOf(factor ?? 2, life), "value at the start": ddbLeft(cost, residual, life, period - 1, factor ?? 2) } });
}
t.check("double_declining", { cost: 1000000, residual: 1, life: 10000, period: 10000 }, { value: ddb(1000000, 1, 10000, 10000).round(2), exact: true });
for (let i = 0; i < 12; i++) { // all periods together never go below the residual value
  const [cost, residual] = pair(), life = t.pick(1, 15), all = [];
  for (let period = 1; period <= life; period++) all.push(t.check("double_declining", { cost, residual, life, period, round: 4 }, { value: ddb(cost, residual, life, period).round(4), exact: true }));
  if (all.every(Boolean)) t.holds("double_declining", { cost, residual, life }, sum(all.map((x) => Q(x.value))).cmp(Q(cost).sub(residual).add(Q(life).div(20000))) <= 0, "all periods together take more than cost - residual");
}
t.refuses("double_declining", { cost: 100, residual: 10, life: 5, period: 6 }, /period/);
t.refuses("double_declining", { cost: 100, residual: 10, life: 5, period: 0 });
t.refuses("double_declining", { cost: 100, residual: 10, life: 5, period: 1, factor: 0 }, /factor/);
t.refuses("double_declining", { cost: 100, residual: 110, life: 5, period: 1 });
t.refuses("double_declining", { cost: 0, residual: 0, life: 5, period: 1 });
t.refuses("double_declining", { cost: 100, residual: 10, life: 10001, period: 1 });

// Declining with a change to equal parts (VDB) ------------------------------------------------------------------------
/** The charge of every period. */
function vdbTable(cost, residual, life, factor, change) {
  if (!change) return Array.from({ length: life }, (_, i) => ddb(cost, residual, life, i + 1, factor));
  const rate = Q(factor).div(life), out = [];
  let value = Q(cost);
  for (let k = 0; k < life; k++) {
    const room = value.sub(residual), take = R.trim(value.mul(rate)).min(room).max(R.trim(room.div(life - k)));
    out.push(take); value = value.sub(take);
  }
  return out;
}
/** What falls between two times: every period with the part of it that lies between them. */
const between = (table, start, end) => sum(table.map((x, k) => x.mul(Q(end).min(k + 1).sub(Q(start).max(k)).max(0))));
// Microsoft's page of VDB
for (const [life, start, end, factor, x] of [[3650, 0, 1, undefined, "1.32"], [120, 0, 1, undefined, "40.00"], [10, 0, 1, undefined, "480.00"], [120, 6, 18, undefined, "396.31"], [120, 6, 18, "1.5", "311.81"], [10, 0, "0.875", "1.5", "315.00"]])
  t.check("variable_declining", { cost: 2400, residual: 300, life, start, end, factor }, { value: Q(x), exact: true });
for (let i = 0; i < 260; i++) {
  const [cost, residual] = pair(), life = t.one([1, 2, t.pick(1, 12), t.pick(1, 40), t.pick(1, 120)]), w = way(), change = t.chance(75);
  const factor = t.chance(50) ? undefined : t.one(["1", "1.5", "3", "0.5", t.decimal(0.1, 8, 2)]);
  const time = () => (t.chance(60) ? String(t.pick(0, life)) : t.decimal(0, life, t.pick(1, 3)));
  const [start, end] = t.chance(15) ? ["0", String(life)] : [time(), time()].sort((a, b) => Q(a).cmp(b)), right = between(vdbTable(cost, residual, life, factor ?? 2, change), start, end);
  const reply = t.check(t.chance(20) ? "vdb" : "variable_declining", { cost, residual, life, start, end, factor, switch: change ? t.one([undefined, "yes"]) : "no", round: w.round }, { value: w.r(right), exact: w.exact });
  if (reply && change && start === "0" && end === String(life)) t.holds("variable_declining", { cost, residual, life, factor }, Q(reply.value).sub(w.r(Q(cost).sub(residual))).abs().cmp(Q("0.0000000001")) < 0, "the whole life does not take cost - residual");
}
t.refuses("variable_declining", { cost: 100, residual: 10, life: 5, start: 2, end: 6 }, /end/);
t.refuses("variable_declining", { cost: 100, residual: 10, life: 5, start: 3, end: 2 }, /end/);
t.refuses("variable_declining", { cost: 100, residual: 10, life: 5, start: -1, end: 2 });
t.refuses("variable_declining", { cost: 100, residual: 10, life: 5, start: 0, end: 2, factor: -1 }, /factor/);
t.refuses("variable_declining", { cost: 100, residual: 200, life: 5, start: 0, end: 2 });

// Sum of the digits (SYD) ---------------------------------------------------------------------------------------------
const triangle = (k, n) => Q(BigInt(k) * BigInt(k + 1), BigInt(n) * BigInt(n + 1));
const syd = (cost, residual, n, k) => Q(cost).sub(residual).mul(triangle(n - k + 1, n).sub(triangle(n - k, n)));
t.check("sum_of_years", { cost: 30000, residual: 7500, life: 10, period: 1 }, { value: Q("4090.91"), exact: true }); // Microsoft's page of SYD
t.check("sum_of_years", { cost: 30000, residual: 7500, life: 10, period: 10 }, { value: Q("409.09"), exact: true });
for (let i = 0; i < 160; i++) {
  const [cost, residual] = pair(), life = t.one([1, 2, t.pick(1, 30), t.pick(1, 10000)]), period = t.chance(20) ? life : t.pick(1, life), w = way();
  t.check(t.chance(20) ? "syd" : "sum_of_years", { cost, residual, life, period, round: w.round }, { value: w.r(syd(cost, residual, life, period)), exact: w.exact });
}
t.refuses("sum_of_years", { cost: 100, residual: 10, life: 5, period: 6 }, /period/);
t.refuses("sum_of_years", { cost: 100, residual: 10, life: 0, period: 0 });
t.refuses("sum_of_years", { cost: 100, residual: 110, life: 5, period: 1 });

// By units ------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const [cost, residual] = pair(), w = way(), total = t.one([money(1, 100000), String(t.pick(1, 20) * 100)]);
  const units = t.list(1, 10, () => (t.chance(10) ? "0" : Q(total).mul(t.pick(1, 400)).div(1000).round(2).text(2))), room = Q(cost).sub(residual), cells = {};
  let made = ZERO, left = room, charge;
  units.forEach((u, k) => {
    made = made.add(u);
    const all = made.cmp(total) >= 0;
    charge = all ? left : w.r(room.mul(u).div(total)).min(left);
    cells[`Periods / ${k + 1} / value at the start`] = left.add(residual);
    left = left.sub(charge);
    Object.assign(cells, { [`Periods / ${k + 1} / depreciation`]: charge, [`Periods / ${k + 1} / value at the end`]: left.add(residual), [`Periods / ${k + 1} / units`]: Q(u) });
  });
  const reply = t.check("units_of_production", { cost, residual, total_units: total, units: units.join(" "), round: w.round }, { value: charge, exact: w.exact, cells, within: Q("0.000000000001"),
    test: (r) => (r.answer.tables[0].rows.some((x) => Q(x[4]).lt(residual)) ? "the value falls below the residual value" : "") });
  if (reply && made.cmp(total) >= 0) t.holds("units_of_production", { cost, residual }, Q(reply.answer.tables[0].rows.at(-1)[4]).sub(residual).abs().lt("0.000000000001"), "all units made, and something is left");
}
t.refuses("units_of_production", { cost: 100, residual: 10, total_units: 0, units: "1" }, /total_units|units/);
t.refuses("units_of_production", { cost: 100, residual: 10, total_units: 10, units: "1 -1" }, /units|below/);
t.refuses("units_of_production", { cost: 100, residual: 10, total_units: 10, units: "" }, /units|periods/);
t.refuses("units_of_production", { cost: 100, residual: 110, total_units: 10, units: "1" });

// The French methods --------------------------------------------------------------------------------------------------
const ymd = (x) => x.split("-").map(Number), leap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
const monthEnd = (x) => ymd(dayText(day(x) + 1))[2] === 1;
/** The part of a year from a to b by each rule. */
function part(a, b, rule, matures) {
  const real = day(b) - day(a), [y1, m1, da] = ymd(a), [y2, m2, db_] = ymd(b);
  if (rule === "act365") return Q(BigInt(real), 365n);
  if (rule === "act360") return Q(BigInt(real), 360n);
  if (rule === "actact") { let all = ZERO; for (let d = day(a); d < day(b); d++) { const y = Number(dayText(d).slice(0, 4)); all = y === 0 ? all : all.add(Q(1n, leap(y) ? 366n : 365n)); } return all; }
  let d1 = da, d2 = db_;
  const feb = (x, m) => m === 2 && monthEnd(x);
  if (rule === "bond") { if (d1 === 31) d1 = 30; if (d2 === 31 && d1 === 30) d2 = 30; }
  if (rule === "us") { if (feb(a, m1) && feb(b, m2)) d2 = 30; if (feb(a, m1)) d1 = 30; if (d2 === 31 && d1 >= 30) d2 = 30; if (d1 === 31) d1 = 30; }
  if (rule === "euro") { if (d1 === 31) d1 = 30; if (d2 === 31) d2 = 30; }
  if (rule === "isda") { if (monthEnd(a)) d1 = 30; if (monthEnd(b) && !(m2 === 2 && b === matures)) d2 = 30; }
  return Q(BigInt(360 * (y2 - y1) + 30 * (m2 - m1) + d2 - d1), 360n);
}
const RULES = ["act365", "act360", "actact", "bond", "us", "euro", "isda"];
/** The day of buying, the end of the first period at most a year later, and a rule. */
function bought() {
  const a = t.chance(25) ? t.one(["2024-02-29", "2023-02-28", "2024-01-31", "2023-08-30", "2023-08-31"]) : t.date("1999-01-01", "2035-12-31");
  const b = t.chance(10) ? a : t.chance(40) ? `${a.slice(0, 4)}-12-31` : dayText(day(a) + t.pick(0, 365)), rule = t.one(RULES);
  return { bought: a, first_end: b, rule, matures: rule === "isda" ? t.one(["2040-02-29", "2040-12-31", b]) : undefined };
}
t.check("french_linear", { cost: 2400, residual: 300, percent: 15, bought: "2008-08-19", first_end: "2008-12-31", period: 1, rule: "actact" }, { value: Q(360), exact: true }); // Microsoft's page of AMORLINC
for (let i = 0; i < 220; i++) {
  const [cost, residual] = pair(), dates = bought(), percent = t.one(["10", "15", "20", "25", "12.5", "33.33", "50", "100", t.decimal(1, 100, 2)]), w = way();
  const room = Q(cost).sub(residual), year = Q(cost).percent(percent), first = year.mul(part(dates.bought, dates.first_end, dates.rule, dates.matures));
  const last = Math.max(0, Math.ceil(room.sub(first).div(year).toNumber())), period = t.pick(0, Math.min(last + 2, 110));
  const until = (k) => (k === 0 ? first : first.add(year.mul(k)).min(room).max(first)), right = period === 0 ? first : until(period).sub(until(period - 1));
  t.check(t.chance(20) ? "amorlinc" : "french_linear", { cost, residual, percent, ...dates, period, round: w.round }, { value: w.r(right), exact: w.exact });
}
t.refuses("french_linear", { cost: 2400, residual: 300, percent: 0, bought: "2008-08-19", first_end: "2008-12-31", period: 1, rule: "actact" }, /percent|rate/);
t.refuses("french_linear", { cost: 2400, residual: 300, percent: 101, bought: "2008-08-19", first_end: "2008-12-31", period: 1, rule: "actact" });
t.refuses("french_linear", { cost: 2400, residual: 300, percent: 15, bought: "2008-08-19", first_end: "2008-08-18", period: 1, rule: "actact" }, /first_end|before/);
t.refuses("french_linear", { cost: 2400, residual: 300, percent: 15, bought: "2008-08-19", first_end: "2008-12-31", period: -1, rule: "actact" });
t.refuses("french_linear", { cost: 2400, residual: 300, percent: 15, bought: "2008-08-19", first_end: "2008-12-31", period: 1, rule: "isda" }, /matures/);

for (const name of ["french_linear", "french_declining"]) t.refuses(name, { cost: 2400, residual: 300, percent: 15, bought: "2008-08-19", first_end: "2012-12-31", period: 0, rule: "actact" }, /year/); // period 0 would take more than the cost

/** All charges in whole units, period 0 first. After the half there is 0. */
function degrc(cost, residual, percent, share) {
  const life = Q(100).div(percent), rate = Q(percent).div(100).mul(life.cmp(4) <= 0 ? "1.5" : life.cmp(6) <= 0 ? 2 : "2.5"), out = [Q(cost).mul(rate).mul(share).round(0)];
  for (let left = Q(cost).sub(out[0]), n = 1; n < 400; n++) {
    const take = left.mul(rate).round(0);
    if (left.sub(take).lt(residual)) { out.push(left.div(2).round(0)); break; }
    out.push(take); left = left.sub(take);
    if (take.sign === 0) break; // so little is left that it stays 0 for ever
  }
  return out;
}
t.check("french_declining", { cost: 2400, residual: 300, percent: 15, bought: "2008-08-19", first_end: "2008-12-31", period: 1, rule: "actact" }, { value: Q(776), exact: true }); // Microsoft's page of AMORDEGRC
for (let i = 0; i < 220; i++) {
  const [cost, residual] = pair(), dates = bought(), percent = t.one(["10", "15", "20", "25", "12.5", "33.33", "30", "5", "16.66", "16.67", "19.99", t.decimal(2, 20, 2), t.decimal(25, 33.33, 2)]);
  const all = degrc(cost, residual, percent, part(dates.bought, dates.first_end, dates.rule, dates.matures)), period = t.pick(0, Math.min(all.length + 1, 400));
  t.check(t.chance(20) ? "amordegrc" : "french_declining", { cost, residual, percent, ...dates, period }, { value: all[period] ?? ZERO, exact: true });
}
for (const percent of ["40", "22", "24.99", "20.01", "33.34", "100", "0"]) t.refuses("french_declining", { cost: 2400, residual: 300, percent, bought: "2008-08-19", first_end: "2008-12-31", period: 1, rule: "actact" }, percent === "0" ? /percent|rate/ : /life|years/);

// Part of a year ------------------------------------------------------------------------------------------------------
const monthOf = (x) => Number(x.slice(0, 4)) * 12 + Number(x.slice(5, 7)), dayIn = (x) => Number(x.slice(8));
for (let i = 0; i < 220; i++) {
  const from = t.chance(30) ? `${t.pick(2000, 2040)}-${String(t.pick(1, 12)).padStart(2, "0")}-${t.one(["01", "15", "16", "28"])}` : t.date("2000-01-01", "2040-12-31");
  const [y, m, d] = ymd(from), yearOn = day(`${y + 1}-${String(m).padStart(2, "0")}-${String(m === 2 && d === 29 ? 28 : d).padStart(2, "0")}`) - 1;
  const to = dayText(t.chance(20) ? yearOn : t.chance(10) ? day(from) : t.pick(day(from), yearOn)), by = t.one(["days", "days", "months", "months", "nearest", "nearest", "half-year", "whole-year"]), w = way();
  const yearly = t.chance(10) ? "0" : money(), year_days = by === "days" ? t.one([undefined, 360, 365, 366, t.pick(360, 366)]) : undefined;
  let calendar = 0, near = 0; // day by day: the months in which it was there at all, and those of which it had more than the 15th and the 16th
  for (let k = monthOf(from); k <= monthOf(to); k++) { calendar += 1; near += (k > monthOf(from) || dayIn(from) <= 15) && (k < monthOf(to) || dayIn(to) >= 16) ? 1 : 0; }
  const share = { days: Q(BigInt(day(to) - day(from) + 1), BigInt(year_days ?? 365)).min(1), months: Q(BigInt(Math.min(calendar, 12)), 12n), nearest: Q(BigInt(Math.min(near, 12)), 12n), "half-year": Q(1n, 2n), "whole-year": Q(1) }[by];
  t.check("part_year_depreciation", { yearly, from, to, by, year_days, round: w.round }, { value: w.r(Q(yearly).mul(share)), exact: w.exact });
}
t.refuses("part_year_depreciation", { yearly: 100, from: "2027-04-01", to: "2028-04-01", by: "days" }, /year/);
t.refuses("part_year_depreciation", { yearly: 100, from: "2027-04-02", to: "2027-04-01", by: "days" });
t.refuses("part_year_depreciation", { yearly: -1, from: "2027-04-01", to: "2027-05-01", by: "days" }, /yearly|depreciation of a year/);
t.refuses("part_year_depreciation", { yearly: 100, from: "2027-04-01", to: "2027-05-01", by: "days", year_days: 359 }, /year_days|days of a year/);

// Equal parts: the charge of year k is a rounded part, and the last year takes what is left -----------------------------
/** [charge, all charges until then] of a year. Rounding up can use all of it up before the end. */
function equal(room, life, year, r) {
  const each = r(Q(room).div(life)), before = each.mul(Math.min(year, life + 1) - 1).min(room);
  if (year > life) return [ZERO, Q(room)];
  const charge = year === life ? Q(room).sub(before) : each.min(Q(room).sub(before));
  return [charge, before.add(charge)];
}
for (let i = 0; i < 140; i++) {
  const parts = names(t.pick(1, 8)).map((name) => { const [cost, residual] = pair(); return { name, cost, residual, life: t.one([1, t.pick(1, 20), t.pick(1, 200)]) }; }), year = t.one([1, t.pick(1, 20), t.pick(1, 200), t.one(parts).life]), w = way(), cells = {};
  let all = ZERO, left = ZERO;
  for (const p of parts) {
    const [charge, until] = equal(Q(p.cost).sub(p.residual), p.life, year, w.r);
    all = all.add(charge); left = left.add(p.cost).sub(until);
    cells[`Parts / ${p.name} / depreciation`] = charge; cells[`Parts / ${p.name} / value at the end`] = Q(p.cost).sub(until);
  }
  Object.assign(cells, { "Parts / total / cost": sum(parts.map((p) => Q(p.cost))), "Parts / total / depreciation": all, "Parts / total / value at the end": left });
  t.check("asset_components", { parts: rows(parts.map((p) => [p.name, p.cost, p.residual, p.life])), year, round: w.round }, { value: all, exact: w.exact, cells, within: Q("0.000000000001") });
}
t.refuses("asset_components", { parts: "A=100=110=5" });
t.refuses("asset_components", { parts: "A=100=10=0" }, /life/);
t.refuses("asset_components", { parts: "" }, /parts/);
t.refuses("asset_components", { parts: "A=0=0=5" }, /cost/);
t.refuses("asset_components", { parts: "A=100=10=5", year: 0 }, /year/);

// Interest inside the cost (IAS 23) -----------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const to = t.date("2020-01-01", "2035-12-31"), list = t.list(1, 7, () => [dayText(day(to) - t.pick(1, 700)), money(1, 3000000)]), all = sum(list.map(([, x]) => Q(x))), w = way();
  const percent = t.chance(10) ? "0" : t.decimal(0, 20, 2), special_loan = t.chance(40) ? all.mul(t.pick(0, 1300)).div(1000).round(2).text(2) : undefined, special_interest = special_loan && t.chance(80) ? money(0, 50000) : undefined, year_days = t.one([undefined, 360, 365, 366]);
  // Each unit of money with its days, the earliest first; the loan takes the first ones off.
  let loan = Q(special_loan ?? 0), weight = ZERO;
  for (const [date, x] of [...list].sort((a, b) => day(a[0]) - day(b[0]))) { const from = loan.min(x); loan = loan.sub(from); weight = weight.add(Q(x).sub(from).mul(day(to) - day(date))); }
  const raw = w.r(weight.percent(percent).div(year_days ?? 365)), most = t.chance(30) ? w.r(raw.mul(t.pick(300, 1500)).div(1000)).round(2).text(2) : undefined, general = most === undefined ? raw : raw.min(most), right = general.add(special_interest ?? 0);
  t.check("capitalised_interest", { spending: list.map((x) => x.join("=")).join(" "), percent, to, special_loan, special_interest, most, year_days, round: w.round }, { value: right, exact: w.exact, steps: { "cost with interest": all.add(right) }, cells: { "Spending / total / spent": all, "Spending / total / amount x days": weight } });
}
t.refuses("capitalised_interest", { spending: "2026-04-01=100", percent: 10, to: "2026-04-01" });
t.refuses("capitalised_interest", { spending: "2026-04-01=0", percent: 10, to: "2026-05-01" });
t.refuses("capitalised_interest", { spending: "2026-04-01=100", percent: -1, to: "2026-05-01" }, /percent|rate/);

// New estimates, later spending, sale ---------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const [cost, residual] = pair(), life = t.pick(2, 50), after = t.pick(0, life - 1), years_left = t.pick(1, 60), w = way(), each = w.r(Q(cost).sub(residual).div(life));
  const book = Q(cost).sub(each.mul(after).min(Q(cost).sub(residual))), fresh = t.chance(50) ? undefined : t.chance(15) ? book.round(2).text(2) : Q(cost).mul(t.pick(0, 800)).div(1000).round(2, "down").text(2);
  t.check("changed_estimate", { cost, residual, life, after, years_left, new_residual: fresh, round: w.round }, { value: w.r(book.sub(fresh ?? residual).max(0).div(years_left)), exact: w.exact, within: Q("0.000000000001"), steps: { "value in the books": book } });
}
t.refuses("changed_estimate", { cost: 100, residual: 10, life: 5, after: 5, years_left: 3 }, /after|have passed/);
t.refuses("changed_estimate", { cost: 100, residual: 10, life: 5, after: 2, years_left: 0 }, /years_left|years left/);
t.refuses("changed_estimate", { cost: 100, residual: 101, life: 5, after: 2, years_left: 3 });
for (let i = 0; i < 130; i++) {
  const book_value = t.chance(10) ? "0" : money(), spent = money(), adds = t.chance(60), years_left = t.pick(1, 50), replaced = adds && t.chance(50) ? (t.chance(20) ? book_value : Q(book_value).mul(t.pick(0, 999)).div(1000).round(2, "down").text(2)) : undefined, w = way();
  const value = adds ? Q(book_value).add(spent).sub(replaced ?? 0) : Q(book_value), residual = t.chance(40) ? value.mul(t.pick(0, 1200)).div(1000).round(2).text(2) : undefined;
  t.check("asset_improvement", { book_value, spent, adds: adds ? "yes" : "no", years_left, replaced, residual, round: w.round }, { value, exact: true, steps: { "cost of the year": adds ? Q(replaced ?? 0) : Q(spent), "new depreciation a year": w.r(value.sub(residual ?? 0).max(0).div(years_left)) } });
}
t.refuses("asset_improvement", { book_value: 100, spent: 50, adds: "yes", years_left: 5, replaced: 101 }, /replaced|old part/);
t.refuses("asset_improvement", { book_value: 100, spent: 0, adds: "yes", years_left: 5 }, /spent/);
t.refuses("asset_improvement", { book_value: 100, spent: 50, adds: "no", years_left: 5, replaced: 10 });
for (let i = 0; i < 130; i++) {
  const cost = money(), depreciation = t.chance(15) ? cost : t.chance(10) ? "0" : Q(cost).mul(t.pick(0, 999)).div(1000).round(2, "down").text(2), price = t.chance(15) ? "0" : money(), costs = t.chance(50) ? money(0, 1000) : undefined;
  const surplus = t.chance(30) ? money(0, 5000) : undefined, gain = Q(price).add(depreciation).sub(costs ?? 0).sub(cost);
  t.check("asset_sale", { cost, depreciation, price, costs, surplus }, { value: gain, exact: true, test: (r) => (surplus && Q(surplus).sign && !r.answer.steps.some((s) => Q(s.value).eq(surplus)) ? "the surplus is no line of its own" : "") });
}
t.refuses("asset_sale", { cost: 100, depreciation: 101, price: 5 }, /depreciation/);
t.refuses("asset_sale", { cost: 0, depreciation: 0, price: 5 }, /cost/);
t.refuses("asset_sale", { cost: 100, depreciation: 10, price: -5 }, /price/);

// Grants (IAS 20) -----------------------------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const [cost, residual] = (() => { for (;;) { const p = pair(); if (Q(p[0]).sub(p[1]).cmp("0.01") > 0) return p; } })(), life = t.one([1, t.pick(1, 40), t.pick(1, 200)]), year = t.chance(20) ? life : t.pick(1, life), room = Q(cost).sub(residual), w = way();
  const grant = t.chance(10) ? room.text(2) : room.mul(t.pick(1, 999)).div(1000).round(2, "up").min(room).text(2), model = t.one(["income", "cost"]);
  if (model === "income") {
    const [charge, until] = equal(room, life, year, w.r), [income, used] = equal(Q(grant), life, year, w.r);
    t.check("government_grant", { grant, cost, residual, life, way: model, year, round: w.round }, { value: charge.sub(income), exact: w.exact, within: Q("0.000000000001"), steps: { "asset at the end": Q(cost).sub(until), "grant not yet used": Q(grant).sub(used), depreciation: charge, "income from the grant": income } });
  } else {
    const [charge, until] = equal(room.sub(grant), life, year, w.r);
    t.check("government_grant", { grant, cost, residual, life, way: model, year, round: w.round }, { value: charge, exact: w.exact, within: Q("0.000000000001"), steps: { "asset at the end": Q(cost).sub(grant).sub(until) } });
  }
}
t.refuses("government_grant", { grant: 91, cost: 100, residual: 10, life: 5, way: "cost" }, /grant/);
t.refuses("government_grant", { grant: 0, cost: 100, residual: 10, life: 5, way: "cost" }, /grant/);
t.refuses("government_grant", { grant: 10, cost: 100, residual: 10, life: 5, way: "cost", year: 6 }, /year/);

// Two books -----------------------------------------------------------------------------------------------------------
for (let i = 0; i < 130; i++) {
  const [cost, residual] = pair(), life = t.pick(1, 20), tax_percent = t.one(["40", "15", "25", "100", "33.33", t.decimal(1, 100, 2)]), tax_by = t.one(["left", "cost"]), tax_rate = t.one(["25", "30", "0", "100", t.decimal(0, 60, 2)]), years = t.pick(1, 25), w = way(), cells = {};
  let tax = Q(cost), before = ZERO, last;
  for (let y = 1; y <= years; y++) {
    const [charge, until] = equal(Q(cost).sub(residual), life, y, w.r), off = w.r((tax_by === "left" ? tax : Q(cost)).percent(tax_percent)).min(tax);
    tax = tax.sub(off);
    const book = Q(cost).sub(until); last = w.r(book.sub(tax).percent(tax_rate));
    for (const [column, x] of Object.entries({ "depreciation in the books": charge, "value in the books": book, "depreciation for tax": off, "value for tax": tax, difference: book.sub(tax), "deferred tax": last, change: last.sub(before) })) cells[`Years / ${y} / ${column}`] = x;
    before = last;
  }
  t.check("two_books", { cost, residual, life, tax_percent, tax_by, tax_rate, years, round: w.round }, { value: last, exact: w.exact, cells, within: Q("0.000000000001") });
}
t.refuses("two_books", { cost: 100, residual: 0, life: 5, tax_percent: 0, tax_by: "left", tax_rate: 25, years: 3 }, /tax_percent|for tax|tax rate/);
t.refuses("two_books", { cost: 100, residual: 0, life: 5, tax_percent: 40, tax_by: "left", tax_rate: 101, years: 3 }, /tax_rate|tax rate/);

// New values (IAS 16, 36, 40, IFRS 5) ---------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const cost = money(1, 1000000), depreciation = t.chance(20) ? "0" : Q(cost).mul(t.pick(0, 950)).div(1000).round(2, "down").text(2), book = Q(cost).sub(depreciation), new_value = t.chance(8) ? book.text(2) : t.chance(8) ? "0" : money(0, 1500000), w = way();
  const surplus_before = t.chance(50) ? money(0, 200000) : undefined, loss_before = t.chance(40) && !surplus_before ? money(0, 200000) : undefined, model = t.one([undefined, "net", "gross"]), change = Q(new_value).sub(book);
  const had = Q(surplus_before ?? 0), lost = Q(loss_before ?? 0), profit = change.sign >= 0 ? change.min(lost) : change.add(had).min(0), equity = change.sub(profit);
  const newCost = model === "gross" ? w.r(Q(cost).mul(new_value).div(book)) : Q(new_value);
  t.check("revaluation", { cost, depreciation, new_value, surplus_before, loss_before, way: model, round: w.round }, { value: equity, exact: true, steps: { "value in the books": book, change, "into the profit": profit, "surplus after it": had.add(equity), "new cost": newCost, "new depreciation": newCost.sub(new_value) },
    test: () => (had.add(equity).sign < 0 ? "the surplus is below 0" : "") });
}
t.refuses("revaluation", { cost: 100, depreciation: 100, new_value: 50 }, /depreciation/);
t.refuses("revaluation", { cost: 100, depreciation: 10, new_value: -1 }, /new_value|new value/);
for (let i = 0; i < 200; i++) {
  const book_value = t.chance(5) ? "0" : money(), near = () => Q(book_value).mul(t.pick(0, 1800)).div(1000).round(2).text(2), which = t.pick(1, 3), fair_value = which & 1 ? near() : undefined, value_in_use = which & 2 ? near() : undefined, surplus = t.chance(40) ? money(0, 300000) : undefined;
  const back = [fair_value, value_in_use].filter((x) => x !== undefined).map((x) => Q(x)).reduce((a, b) => a.max(b)), loss = Q(book_value).sub(back), without_loss = t.chance(40) ? Q(book_value).mul(t.pick(1000, 2000)).div(1000).round(2, "up").text(2) : undefined;
  if (loss.sign >= 0) { const first = loss.min(surplus ?? 0); t.check("impairment", { book_value, fair_value, value_in_use, surplus, without_loss }, { value: loss, exact: true, steps: loss.sign ? { "what can be got back": back, "from the surplus": first, "loss in the profit": loss.sub(first), "new value in the books": back } : {} }); }
  else t.check("impairment", { book_value, fair_value, value_in_use, surplus, without_loss }, { value: without_loss ? Q(book_value).sub(back.min(without_loss)) : ZERO, exact: true });
}
t.refuses("impairment", { book_value: 100 }, /fair_value|value_in_use/);
t.refuses("impairment", { book_value: -100, fair_value: 5 }, /book_value|book value/);
t.refuses("impairment", { book_value: 100, fair_value: 150, without_loss: 90 });

/** w such that the smaller ones of w x value and room together are `loss`. The assets fill up in the order of room / value. */
function level(list, loss) {
  const open = list.filter((a) => a.value.sign > 0 && a.room.sign > 0).sort((a, b) => a.room.div(a.value).cmp(b.room.div(b.value)));
  let full = ZERO, rest = sum(open.map((a) => a.value));
  for (const a of open) { const w = loss.sub(full).div(rest); if (w.cmp(a.room.div(a.value)) <= 0) return w; full = full.add(a.room); rest = rest.sub(a.value); }
  return null; // all are full
}
const unit = (goodwill, assets, recoverable, w, extra = {}) => {
  const list = assets.map((a) => ({ ...a, value: Q(a.book), room: Q(a.book).sub(a.least ?? 0).max(0) })), all = Q(goodwill).add(sum(list.map((a) => a.value))), loss = all.sub(recoverable).max(0), first = loss.min(goodwill), rest = loss.sub(first);
  const room = sum(list.map((a) => a.room)), at = rest.sign ? level(list, rest) : ZERO, off = (a) => (at === null ? a.room : at.mul(a.value).min(a.room)), written = first.add(rest.min(room)), some = Q(list.length + 1);
  t.check("impairment_of_unit", { goodwill, assets: rows(assets.map((a) => [a.name, a.book, a.least])), recoverable, round: w.round }, { value: written, exact: w.exact, ...extra, cells: { ...extra.cells, ...(loss.sign ? { "Assets / Goodwill / loss": first } : {}), "Assets / total / before": all, "Assets / total / loss": written, "Assets / total / after": all.sub(written) },
    test: (r) => {
      const table = r.answer.tables[0].rows.filter((x) => !["Goodwill", "total"].includes(x[0]));
      let got = ZERO, slack = ZERO;
      for (const [k, a] of list.entries()) {
        const x = Q(table[k][3] ?? 0), step = w.r(Q(1n, 3n)).sub(Q(1n, 3n)).abs().sign ? Q("1").div(w.round.startsWith("0") ? 1 : w.round.startsWith("1") ? 10 : 100) : Q("0.0000001");
        got = got.add(x); slack = step.mul(some);
        if (x.sign < 0 || x.gt(a.room.add("0.0000000001"))) return `${a.name} loses ${x}, and it has room for ${a.room}`;
        if (x.sub(off(a)).abs().gt(slack)) return `${a.name} loses ${x}, not about ${off(a).text(4)}`;
        if (!Q(table[k][4]).eq(a.value.sub(x))) return `${a.name}: after is not before - loss`;
      }
      return got.sub(rest.min(room)).abs().gt("0.0000000001") ? `the losses of the assets give ${got}, not ${rest.min(room)}` : "";
    } });
};
// IFRS 5, implementation guidance, example 10: a loss of 1,900 takes goodwill of 1,500, then 400 in the ratio 4,000 to 5,700
unit(1500, [{ name: "Plant revalued", book: 4000 }, { name: "Plant at cost", book: 5700 }], 9300, { round: "0", exact: true, r: (x) => x.round(0) }, { cells: { "Assets / Plant revalued / loss": Q(165), "Assets / Plant at cost / loss": Q(235) } });
for (let i = 0; i < 200; i++) {
  const assets = names(t.pick(1, 8)).map((name) => { const book = t.chance(5) ? "0" : money(); return { name, book, least: t.chance(45) ? undefined : Q(book).mul(t.pick(0, 1100)).div(1000).round(2).text(2) }; });
  const goodwill = t.chance(20) ? "0" : money(0, 300000), all = Q(goodwill).add(sum(assets.map((a) => Q(a.book))));
  unit(goodwill, assets, t.chance(5) ? "0" : all.mul(t.pick(0, 1100)).div(1000).round(2).text(2), way());
}
t.refuses("impairment_of_unit", { goodwill: -1, assets: "A=5", recoverable: 3 }, /goodwill/);
t.refuses("impairment_of_unit", { goodwill: 1, assets: "A=-5", recoverable: 3 });
t.refuses("impairment_of_unit", { goodwill: 1, assets: "A=5", recoverable: -3 }, /recoverable|can bring/);

for (let i = 0; i < 150; i++) {
  const model = t.one(["fair", "cost"]), opening = t.chance(8) ? "0" : money(), rent = money(0, 50000), costs = t.chance(60) ? money(0, 60000) : undefined, added = t.chance(50) ? money(0, 50000) : undefined, w = way(), net = Q(rent).sub(costs ?? 0), had = Q(opening).add(added ?? 0);
  if (model === "fair") { const closing = money(0, 1500000); t.check("investment_property", { model, opening, rent, costs, added, closing }, { value: net.add(closing).sub(had), exact: true, steps: { "value at the end": Q(closing) } }); }
  else { const years_left = t.pick(1, 60), residual = t.chance(50) ? had.mul(t.pick(0, 1200)).div(1000).round(2).text(2) : undefined, off = w.r(had.sub(residual ?? 0).max(0).div(years_left)); t.check("investment_property", { model, opening, rent, costs, added, years_left, residual, round: w.round }, { value: net.sub(off), exact: w.exact, steps: { "value at the end": had.sub(off) } }); }
}
t.refuses("investment_property", { model: "fair", opening: 100, rent: 5 }, /closing/);
t.refuses("investment_property", { model: "cost", opening: 100, rent: 5 }, /years_left|years left/);
for (let i = 0; i < 130; i++) {
  const book_value = money(0), fair_value = t.chance(8) ? "0" : Q(book_value).mul(t.pick(300, 1700)).div(1000).round(2).text(2), selling_costs = t.chance(60) ? Q(fair_value).mul(t.pick(0, 1000)).div(t.one([1000, 10000])).round(2, "down").text(2) : undefined, earlier_loss = t.chance(50) ? money(0, 200000) : undefined;
  const brings = Q(fair_value).sub(selling_costs ?? 0), loss = Q(book_value).sub(brings).max(Q(earlier_loss ?? 0).neg());
  t.check("held_for_sale", { book_value, fair_value, selling_costs, earlier_loss }, { value: Q(book_value).sub(loss), exact: true, steps: { "the sale brings": brings } });
}
t.refuses("held_for_sale", { book_value: 100, fair_value: 50, selling_costs: 51 }, /selling_costs|costs of selling/);
t.refuses("held_for_sale", { book_value: -1, fair_value: 50 }, /book_value|book value/);

// Animals and plants (IAS 41) -----------------------------------------------------------------------------------------
// IAS 41, illustrative example 2: a herd of 1,108 with the purchase becomes 1,400, a gain of 292
t.check("living_assets", { groups: "Two years=10=100=105=10=120;Bought=1=108=111=1=120;Born=0=0=0=1=80" }, { value: Q(292), exact: true, steps: { "value at the start": Q(1108), "value now": Q(1400) } });
for (let i = 0; i < 130; i++) {
  const groups = names(t.pick(1, 8)).map((name) => ({ name, n0: t.chance(15) ? "0" : String(t.pick(1, 500)), p0: money(0, 900), same: money(0, 900), n1: t.chance(10) ? "0" : String(t.pick(1, 500)), p1: money(0, 1200) })), taken = t.chance(50) ? money(0, 9000) : undefined, w = way(), cells = {};
  let prices = ZERO, before = ZERO, now = ZERO;
  for (const g of groups) {
    const a = Q(g.n0).mul(g.p0), b = Q(g.n1).mul(g.p1), p = Q(g.n0).mul(g.same).sub(a);
    before = before.add(a); now = now.add(b); prices = prices.add(p);
    Object.assign(cells, { [`Groups / ${g.name} / value at the start`]: a, [`Groups / ${g.name} / gain from prices`]: p, [`Groups / ${g.name} / gain from growth`]: b.sub(a).sub(p), [`Groups / ${g.name} / value now`]: b });
  }
  const gain = now.sub(before).add(taken ?? 0);
  t.check("living_assets", { groups: rows(groups.map((g) => [g.name, g.n0, g.p0, g.same, g.n1, g.p1])), taken, round: w.round }, { value: w.r(gain), exact: w.exact, cells, steps: { "gain from prices": prices, "gain from growth": gain.sub(prices) } });
}
t.refuses("living_assets", { groups: "" }, /groups/);
t.refuses("living_assets", { groups: "A=-1=5=5=1=5" });

// Pools ---------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const opening = t.chance(10) ? "0" : money(0), percent = t.one(["15", "40", "0", "100", "18", t.decimal(0, 100, 2)]), added = t.chance(60) ? money(0, 300000) : undefined, added_part = t.chance(60) ? money(0, 300000) : undefined, part_percent = added_part && t.chance(40) ? t.decimal(0, 100, 2) : undefined, w = way();
  const all = Q(opening).add(added ?? 0).add(added_part ?? 0), sold = t.chance(60) ? (t.chance(10) ? all.text(2) : all.mul(t.pick(0, 1300)).div(1000).round(2).text(2)) : undefined, empty = t.chance(15) ? "yes" : t.one([undefined, "no"]), pool = all.sub(sold ?? 0), left = pool.max(0);
  // What the late ones may carry, each unit of money with its own rate
  const low = left.min(added_part ?? 0), full = Q(percent).div(100), allowance = empty === "yes" ? ZERO : w.r(left.mul(full).sub(low.mul(full).mul(Q(100).sub(part_percent ?? 50)).div(100)));
  const gain = pool.neg().max(0), loss = empty === "yes" ? left : ZERO, next = left.sub(allowance).sub(loss);
  const reply = t.check("asset_pool", { opening, percent, added, added_part, part_percent, sold, empty, round: w.round }, { value: allowance, exact: w.exact, steps: { "carried to the next year": next, ...(gain.sign ? { gain } : {}), ...(loss.sign ? { loss } : {}) } });
  if (reply) t.holds("asset_pool", { opening }, Q(opening).add(added ?? 0).add(added_part ?? 0).sub(sold ?? 0).sub(allowance).add(gain).sub(loss).eq(next), "what goes in does not come out");
}
t.refuses("asset_pool", { opening: -1, percent: 15 }, /opening|at the start/);
t.refuses("asset_pool", { opening: 100, percent: 101 }, /percent|rate/);
t.refuses("asset_pool", { opening: 100, percent: 15, sold: -1 }, /sold|sales brought/);

// New standards (IFRS 1) ----------------------------------------------------------------------------------------------
for (let i = 0; i < 130; i++) {
  const items = names(t.pick(1, 9)).map((name) => ({ name, kind: t.one(["asset", "debt"]), old: t.chance(15) ? "0" : money(0), fresh: t.chance(15) ? "0" : money(0) })), tax_percent = t.chance(70) ? t.decimal(0, 60, 2) : undefined, w = way(), cells = {};
  // Equity = all assets less all debts, before and after
  const equity = (which) => sum(items.map((x) => (x.kind === "asset" ? Q(x[which]) : Q(x[which]).neg()))), change = equity("fresh").sub(equity("old")), tax = w.r(change.percent(tax_percent ?? 0));
  for (const x of items) cells[`Items / ${x.name} / change of equity`] = Q(x.fresh).sub(x.old).mul(x.kind === "asset" ? 1 : -1);
  t.check("first_adoption", { items: rows(items.map((x) => [x.name, x.kind, x.old, x.fresh])), tax_percent, round: w.round }, { value: change.sub(tax), exact: w.exact, cells: { ...cells, "Items / total / change of equity": change.sub(tax) }, steps: { "before tax": change } });
}
t.refuses("first_adoption", { items: "A=thing=5=6" });
t.refuses("first_adoption", { items: "A=asset=5=6", tax_percent: 101 }, /tax_percent|for tax|tax rate/);
// The register of assets ----------------------------------------------------------------------------------------------
const later = (x, years) => { const [y, m, d] = ymd(x), z = `${y + years}-${String(m).padStart(2, "0")}-`; return d === 29 && m === 2 && !leap(y + years) ? `${z}28` : z + String(d).padStart(2, "0"); };
/** All depreciation from the first day until a day, which does not count itself. */
function writtenOff(a, until, from, by, r) {
  if (a.method === "none" || day(until) <= day(a.bought)) return ZERO;
  const room = Q(a.cost).sub(a.residual ?? 0), span = (x, y) => (by === "days" ? day(y) - day(x) : monthOf(y) - monthOf(x));
  if (a.method === "line") return r(room.mul(Math.min(span(a.bought, until), span(a.bought, later(a.bought, a.life)))).div(span(a.bought, later(a.bought, a.life))));
  let start = from, left = Q(a.cost);
  while (day(start) > day(a.bought)) start = later(from, Number(start.slice(0, 4)) - Number(from.slice(0, 4)) - 1);
  for (; day(start) < day(until); ) { // the years of accounts, one after the other
    const next = later(start, 1), first = day(start) < day(a.bought) ? a.bought : start, last = day(until) < day(next) ? until : next;
    left = left.sub(r(left.percent(a.percent).mul(span(first, last)).div(span(start, next))).min(left.sub(a.residual ?? 0)));
    start = next;
  }
  return Q(a.cost).sub(left);
}
const COLUMNS = ["cost at the start", "cost added", "cost taken out", "cost at the end", "depreciation at the start", "depreciation of the year", "depreciation taken out", "depreciation at the end", "value at the start", "value at the end"];
for (let i = 0; i < 170; i++) {
  const by = t.one([undefined, "days", "months", "months"]), from = by === "months" ? `${t.pick(2018, 2030)}-${t.one(["01", "04", "07", "10"])}-01` : t.chance(70) ? `${t.pick(2018, 2030)}-${t.one(["01-01", "04-01", "04-06", "07-15"])}` : t.date("2018-01-01", "2030-02-20"), next = later(from, 1), w = way();
  const assets = names(t.pick(1, 9)).map((name) => {
    const [cost, residual] = pair(), method = t.one(["line", "line", "line", "declining", "declining", "none"]), old = t.chance(70), bought = old ? t.date(dayText(day(from) - 3000), dayText(day(from) - 1)) : t.date(from, dayText(day(next) - 1)), sold = t.chance(35) ? (t.chance(20) ? dayText(day(next) + t.pick(0, 50)) : t.date(day(bought) > day(from) ? bought : from, dayText(day(next) - 1))) : undefined;
    return { name, group: t.one(["Cars", "Machines", "Land", "Tools"]), cost, bought: t.chance(5) && old && day(from) > day("2024-03-01") ? "2024-02-29" : bought, method, life: method === "line" ? t.one([1, t.pick(1, 12), t.pick(1, 50)]) : undefined, percent: method === "declining" ? t.one(["15", "40", t.decimal(1, 99, 2)]) : undefined, residual: method === "none" || t.chance(30) ? undefined : residual, sold, price: sold && t.chance(85) ? money(0) : undefined };
  });
  const cells = {}, groups = new Map(), all = COLUMNS.map(() => ZERO);
  let gains = ZERO;
  for (const a of assets) {
    const gone = a.sold && day(a.sold) < day(next), before = day(a.bought) < day(from), end = writtenOff(a, gone ? a.sold : next, from, by ?? "days", w.r), start = before ? writtenOff(a, from, from, by ?? "days", w.r) : ZERO, cost = Q(a.cost), yes = (x, v) => (x ? v : ZERO);
    const line = [yes(before, cost), yes(!before, cost), yes(gone, cost), yes(!gone, cost), start, end.sub(start), yes(gone, end), yes(!gone, end), yes(before, cost).sub(start), yes(!gone, cost.sub(end))];
    COLUMNS.forEach((c, k) => { cells[`Assets / ${a.name} / ${c}`] = line[k]; all[k] = all[k].add(line[k]); });
    groups.set(a.group, (groups.get(a.group) ?? COLUMNS.map(() => ZERO)).map((x, k) => x.add(line[k])));
    if (gone) { const gain = Q(a.price ?? 0).sub(cost).add(end); gains = gains.add(gain); cells[`Sales / ${a.name} / gain`] = gain; cells[`Sales / ${a.name} / value in the books`] = cost.sub(end); }
  }
  for (const [g, line] of groups) COLUMNS.forEach((c, k) => { cells[`Groups / ${g} / ${c}`] = line[k]; });
  COLUMNS.forEach((c, k) => { cells[`Groups / total / ${c}`] = cells[`Assets / total / ${c}`] = all[k]; });
  t.check("asset_register", { assets: rows(assets.map((a) => [a.name, a.group, a.cost, a.bought, a.method, a.life, a.percent, a.residual, a.sold, a.price])), from, by, round: w.round }, { value: all[9], exact: w.exact, within: Q("0.000000000001"), cells,
    test: (r) => { // across: start + added - out = end, for the cost and for the depreciation
      for (const table of r.answer.tables.slice(0, 2)) for (const line of table.rows) { const x = line.slice(-10).map((c) => Q(c ?? 0)); if (x[0].add(x[1]).sub(x[2]).sub(x[3]).abs().gt("0.0000000001") || x[4].add(x[5]).sub(x[6]).sub(x[7]).abs().gt("0.0000000001") || x[3].sub(x[7]).sub(x[9]).abs().gt("0.0000000001")) return `the line of ${line[0]} does not add up across`; }
      return "";
    } });
}
t.refuses("asset_register", { assets: "A=G=100=2027-04-01=line=5", from: "2026-04-01" }, /after|have passed/);
t.refuses("asset_register", { assets: "A=G=100=2025-04-01=line=5==0=2025-03-31=50", from: "2026-04-01" }, /before/);
t.refuses("asset_register", { assets: "A=G=100=2026-04-01=line", from: "2026-04-01" }, /life/);
t.refuses("asset_register", { assets: "A=G=100=2026-04-01=declining", from: "2026-04-01" }, /percent|rate/);
t.refuses("asset_register", { assets: "A=G=100=2026-04-01=line=5;A=H=5=2026-04-01=none", from: "2026-04-01" }, /twice/);
t.refuses("asset_register", { assets: "A=G=100=2026-04-01=line=5==0==7", from: "2026-04-01" }, /sold|sale/);
t.refuses("asset_register", { assets: "A=G=100=2026-04-01=line=5==101", from: "2026-04-01" });
t.refuses("asset_register", { assets: "A=G=100=2026-04-01=line=5", from: "2026-04-15", by: "months" }, /month/);

// Intangible assets (IAS 38, IFRS 6) ----------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const [cost, residual] = pair(), life = t.chance(85) ? t.one([1, t.pick(1, 20), t.pick(1, 200)]) : undefined, legal_life = t.chance(40) ? t.pick(1, 40) : undefined, months = t.chance(50) ? undefined : t.pick(1, 12), w = way(), room = Q(cost).sub(residual), cells = {};
  const n = life === undefined ? legal_life : Math.min(life, legal_life ?? life), year = t.pick(1, n === undefined ? 5 : n + 3), all = [];
  if (n !== undefined) {
    const each = w.r(room.div(n)), first = (months ?? 12) < 12 ? w.r(room.mul(months).div(12 * n)) : each, count = (months ?? 12) < 12 ? n + 1 : n;
    for (let k = 1, left = room; k <= count; k++) { const x = k === count ? left : (k === 1 ? first : each).min(left); left = left.sub(x); all.push(x); cells[`Years / ${k} / amortisation`] = x; cells[`Years / ${k} / value at the end`] = left.add(residual); }
  }
  t.check("amortisation", { cost, life, legal_life, residual: Q(residual).sign || t.chance(50) ? residual : undefined, months, year, round: w.round }, { value: all[year - 1] ?? ZERO, exact: w.exact, within: Q("0.000000000001"), cells });
}
t.refuses("amortisation", { cost: 0, life: 5 });
t.refuses("amortisation", { cost: 10, life: 0 });
t.refuses("amortisation", { cost: 10, life: 5, residual: 11 });
t.refuses("amortisation", { cost: 10, life: 5, months: 13 });
for (let i = 0; i < 120; i++) {
  const costs = names(t.pick(1, 12)).map((name) => ({ name, date: t.date("2026-01-01", "2026-12-31"), amount: t.chance(10) ? "0" : money(0), kind: t.one(["research", "development", "development", "development", "other"]) })), ready = t.chance(85) ? t.one([t.date("2025-12-01", "2027-01-31"), t.one(costs).date]) : undefined, cells = {};
  let asset = ZERO, cost = ZERO;
  for (const c of costs) { const is = c.kind === "development" && ready !== undefined && c.date >= ready; if (is) asset = asset.add(c.amount); else cost = cost.add(c.amount); cells[`Costs / ${c.name} / asset`] = is ? Q(c.amount) : ZERO; cells[`Costs / ${c.name} / cost of the year`] = is ? ZERO : Q(c.amount); }
  t.check("development_costs", { costs: rows(costs.map((c) => [c.name, c.date, c.amount, c.kind])), ready }, { value: asset, exact: true, cells, steps: { "cost of the year": cost } });
}
t.refuses("development_costs", { costs: "" }, /costs/);
t.refuses("development_costs", { costs: "A=2026-01-01=-5=development", ready: "2026-01-01" });
// IAS 36, illustrative example 7: 80% owned, goodwill of 900 against 1,350 of other assets, and the unit can bring 1,000
t.check("goodwill_impairment", { goodwill: 900, net_assets: 1350, recoverable: 1000, owned_percent: 80 }, { value: Q(900), exact: true, steps: { "whole goodwill": Q(1125), "loss of the unit": Q(1475), "for the other assets": Q(350) } });
for (let i = 0; i < 150; i++) {
  const goodwill = t.chance(8) ? "0" : money(0), net_assets = money(0), owned_percent = t.chance(50) ? t.one(["80", "60", "51", "75", t.decimal(1, 100, 2)]) : undefined, w = way(), own = Q(owned_percent ?? 100).div(100), whole = Q(goodwill).div(own), all = whole.add(net_assets), recoverable = all.mul(t.pick(0, 1200)).div(1000).round(2).text(2);
  const rest = Q(recoverable).sub(net_assets).max(0), written = Q(goodwill).sub(own.mul(rest)).max(0); // what is left of the goodwill is the owned part of what the unit brings above its other assets
  t.check("goodwill_impairment", { goodwill, net_assets, recoverable, owned_percent, round: w.round }, { value: w.r(written), exact: w.exact, steps: { "loss of the unit": all.sub(recoverable).max(0), "for the other assets": Q(net_assets).sub(recoverable).max(0), "goodwill left": Q(goodwill).sub(w.r(written)) }, within: Q("0.000000000001") });
}
t.refuses("goodwill_impairment", { goodwill: 5, net_assets: 5, recoverable: 5, owned_percent: 0 });
t.refuses("goodwill_impairment", { goodwill: 5, net_assets: 5, recoverable: 5, owned_percent: 101 });
t.refuses("goodwill_impairment", { goodwill: -5, net_assets: 5, recoverable: 5 });
for (let i = 0; i < 120; i++) {
  const places = names(t.pick(1, 9)).map((name) => ({ name, cost: money(0), result: t.one(["found", "dry", "open", "survey"]) })), method = t.one(["successful", "full"]), taken = t.chance(60), reserves = taken ? money(1) : undefined, produced = taken ? (t.chance(10) ? reserves : Q(reserves).mul(t.pick(0, 1000)).div(1000).round(2, "down").text(2)) : undefined, w = way();
  const of = (...kinds) => sum(places.filter((p) => kinds.includes(p.result)).map((p) => Q(p.cost))), open = of("open"), sure = method === "full" ? of("found", "dry", "survey") : of("found"), off = taken ? w.r(sure.mul(produced).div(reserves)) : ZERO;
  t.check("exploration_cost", { places: rows(places.map((p) => [p.name, p.cost, p.result])), method, reserves, produced, round: w.round }, { value: sure.add(open).sub(off), exact: w.exact, steps: { "cost of the year": method === "full" ? ZERO : of("dry", "survey") } });
}
t.refuses("exploration_cost", { places: "A=5=found", method: "full", reserves: 5 }, /reserves/);
t.refuses("exploration_cost", { places: "A=5=found", method: "full", reserves: 5, produced: 6 });
for (let i = 0; i < 120; i++) {
  const costs = names(t.pick(1, 9)).map((name) => ({ name, amount: money(0), kind: t.one(["planning", "building", "setup", "tailoring", "training", "running"]) })), control = t.one(["yes", "no"]), years = t.pick(1, 30), w = way();
  const of = (...kinds) => sum(costs.filter((c) => kinds.includes(c.kind)).map((c) => Q(c.amount))), asset = control === "yes" ? of("building", "setup", "tailoring") : of("building"), ahead = control === "yes" ? ZERO : of("tailoring"), once = of("planning", "building", "setup", "tailoring", "training", "running").sub(asset).sub(ahead);
  t.check("software_cost", { costs: rows(costs.map((c) => [c.name, c.amount, c.kind])), control, years, round: w.round }, { value: asset, exact: true, steps: { "cost at once": once, "cost of the first year": once.add(w.r(asset.div(years))).add(w.r(ahead.div(years))) }, cells: { "Costs / total / asset": asset, "Costs / total / paid ahead": ahead, "Costs / total / cost of the year": once }, within: Q("0.000000000001") });
}
t.refuses("software_cost", { costs: "A=5=building", control: "yes", years: 0 });
t.refuses("software_cost", { costs: "A=-5=building", control: "yes", years: 3 });

t.end();
