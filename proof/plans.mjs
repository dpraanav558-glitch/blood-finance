// Claim: payments for every period, due dates, plans with dates, early payments between two due dates and the amount
// that closes a loan are right to the last digit.
//
// How the right values are worked out, with whole numbers (BigInt) only:
//   payments         (loan x g^n - balloon) x i / (g^n - 1), divided by g when they are made at the beginning, with
//                    g = 1 + i. This is one exact fraction, and only its end is rounded, in all seven ways.
//   due dates        always counted from the first one. A month that is too short gives its last day.
//   plans            row by row: interest for a period, or for the days by one of the seven rules, rounded. The rest of
//                    the payment makes the loan smaller.
//   early payments   the whole debt for the days before, what is left for the days after, rounded once. The days after
//                    are the days of the whole period less the days before, so both parts always give the whole period.
// Every row and all totals are compared, and what must be refused has to be refused for the right reason.
//
//   node plans.mjs             the same cases for everybody
//   node plans.mjs 7           other cases
//   node plans.mjs --spoil     changes a digit or a word in every 50th reply, and must find all of these
import { call } from "./lab.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];

/** A whole number with `places` places as text: write(12345n) is "123.45". And back: read("123.4") is 12340n. */
const write = (x, places = 2) => {
  const digits = String(x < 0n ? -x : x).padStart(places + 1, "0"), at = digits.length - places;
  return (x < 0n ? "-" : "") + digits.slice(0, at) + (places ? `.${digits.slice(at)}` : "");
};
const read = (text, places = 2) => {
  const [whole, part = ""] = text.split(".");
  if (/[1-9]/.test(part.slice(places))) return `${text} has too many places`;
  return BigInt(whole + part.slice(0, places).padEnd(places, "0"));
};
const WAYS = [..."ehztacf"]; // half to even, half up, half down, cut off, away from 0, up, down
/** top / bottom as a whole number. Nothing is below 0 here, so "cut off" is "down", and "away from 0" is "up". */
function round(top, bottom, way) {
  const whole = top / bottom, rest = top % bottom, half = 2n * rest === bottom, more = 2n * rest > bottom;
  const up = { t: false, f: false, a: rest, c: rest, z: more, h: more || half, e: more || half && whole % 2n === 1n };
  return up[way] ? whole + 1n : whole;
}

// Dates are [year, month, day]. `at` is the number of a day, and `date` the day with this number.
const A_YEAR = { week: 52, fortnight: 26, month: 12, quarter: 4, "half-year": 2, year: 1 };
const PERIODS = Object.keys(A_YEAR), RULES = ["act365", "act360", "actact", "bond", "us", "euro", "isda"];
const isLeap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const length = (y, m) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
const at = ([y, m, d]) => new Date(0).setUTCFullYear(y, m - 1, d) / 86400000;
const date = (n) => { const t = new Date(n * 86400000); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };
const text = ([y, m, d]) => `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const monthEnd = ([y, m, d]) => d === length(y, m);
/** The due date `k` periods after the first one. */
function due(first, every, k, day) {
  if (every === "week" || every === "fortnight") return date(at(first) + k * (every === "week" ? 7 : 14));
  const months = first[0] * 12 + first[1] - 1 + k * 12 / A_YEAR[every], y = Math.floor(months / 12), m = months % 12 + 1;
  return [y, m, day === "last" ? length(y, m) : Math.min(first[2], length(y, m))];
}
/** Days by a rule, and the part of a year as top / bottom. */
function count(from, to, rule, maturity) {
  const real = at(to) - at(from);
  if (rule === "act365" || rule === "act360") return { days: real, top: BigInt(real), bottom: rule === "act365" ? 365n : 360n };
  if (rule === "actact") {
    let leap = 0;
    for (let y = from[0]; y <= to[0]; y += 1) {
      if (isLeap(y)) leap += Math.min(at(to), at([y + 1, 1, 1])) - Math.max(at(from), at([y, 1, 1]));
    }
    return { days: real, top: BigInt((real - leap) * 366 + leap * 365), bottom: 365n * 366n };
  }
  let first = from[2], last = to[2];
  const february = (day) => day[1] === 2 && monthEnd(day);
  if (rule === "bond") { first = Math.min(first, 30); if (first === 30) last = Math.min(last, 30); }
  if (rule === "euro") [first, last] = [Math.min(first, 30), Math.min(last, 30)];
  if (rule === "us") {
    if (february(from) && february(to)) last = 30;
    if (february(from)) first = 30;
    if (first >= 30) [first, last] = [30, Math.min(last, 30)];
  }
  if (rule === "isda") {
    if (monthEnd(from)) first = 30;
    if (monthEnd(to) && !(february(to) && text(to) === text(maturity))) last = 30;
  }
  const days = real === 0 ? 0 : 360 * (to[0] - from[0]) + 30 * (to[1] - from[1]) + last - first;
  return { days, top: BigInt(days), bottom: 360n };
}

// Money is in units of 0.0001 here, and a rate in units of 0.0001%. `places` are the places of the rounding.
const UNIT = 4, RATE = 1_000_000n;
/** A sum of [amount, days] with a yearly rate, rounded once. `parts` all have the same bottom. */
function interest(parts, rate, places, way) {
  const top = parts.reduce((all, [amount, part]) => all + amount * part.top, 0n) * rate, step = 10n ** BigInt(UNIT - places);
  return round(top, parts[0][1].bottom * RATE * step, way) * step;
}
/** The whole period cut in two at the day `on`: the days before it, and what they leave of the period. */
function cutAt(on, from, to, rule, maturity) {
  const whole = count(from, to, rule, maturity), before = count(from, on, rule, maturity);
  return [before, { days: whole.days - before.days, top: whole.top - before.top, bottom: whole.bottom }];
}
/** The plan with dates, or { refused: "words of the reason" }. */
function plan(o) {
  const { loan, rate, pays, out, first, every, day, by, rule, extra, ends, maturity, early, places, way } = o;
  const last = ends === "paid" ? 100 * A_YEAR[every] : ends, normal = due(first, every, -1, day), rows = [];
  if (last > 100 * A_YEAR[every]) return { refused: "100 years are the longest time" };
  let owed = loan, since = out, before = 0n, seen = !early;
  if (at(out) < at(normal)) {
    before = interest([[loan, count(out, normal, rule, maturity)]], rate, places, way);
    since = normal;
    if (extra === "loan") owed += before;
  }
  for (let number = 1; owed > 0n; number += 1) {
    if (number > last) return { refused: "is not paid after 100 years" };
    const on = due(first, every, number - 1, day), whole = count(since, on, rule, maturity), opening = owed;
    const wholePeriod = number > 1 || at(since) === at(normal);
    let grown, paidEarly = 0n;
    if (early && at(early.on) >= at(since) && at(early.on) < at(on)) {
      if (early.amount > owed) return { refused: "is still owed on" };
      paidEarly = early.amount;
      seen = true;
      const [a, b] = cutAt(early.on, since, on, rule, maturity);
      grown = interest([[owed, a], [owed - paidEarly, b]], rate, places, way);
    } else if (by === "period" && wholePeriod) {
      grown = interest([[owed, { top: 1n, bottom: BigInt(A_YEAR[every]) }]], rate, places, way);
    } else grown = interest([[owed, whole]], rate, places, way);
    const left = owed - paidEarly, isLast = left + grown <= pays || (ends !== "paid" && number === last);
    if (!isLast && (pays < grown || (ends === "paid" && pays === grown))) return { refused: "never get smaller" };
    const principal = isLast ? left : pays - grown;
    rows.push({ number, due: text(on), days: whole.days, opening, early: paidEarly, interest: grown, principal,
      payment: principal + grown, balance: left - principal });
    [owed, since] = [left - principal, on];
  }
  if (!seen) return { refused: "is already paid on" };
  if (extra === "first") { rows[0].interest += before; rows[0].payment += before; }
  const sum = (name) => rows.reduce((all, row) => all + row[name], 0n);
  return { rows, extra: before, interest: sum("interest") + (extra === "first" ? 0n : before),
    paid: sum("payment") + sum("early") + (extra === "apart" ? before : 0n) };
}
const MONEY = ["opening", "early", "interest", "principal", "payment", "balance"];
const line = (row) => `${row.number}, ${row.due}, ${row.days} days: ${MONEY.map((name) => `${name} ${row[name]}`).join(", ")}`;
const lines = ({ rows, extra, interest, paid }) => [...rows.map(line), `extra ${extra}, interest ${interest}, paid ${paid}`];
const itsPlan = ({ rows, extra, interest, paid }) => lines({
  rows: rows.map((row) => ({ ...row, ...Object.fromEntries(MONEY.map((name) => [name, read(row[name], UNIT)])) })),
  extra: read(extra, UNIT), interest: read(interest, UNIT), paid: read(paid, UNIT) });

const cases = {};
let total = 0, wrong = 0, spoiled = 0, found = 0;
/** Sends a request and compares lines of text. `right` can also be { refused: "words that the reason must have" }. */
function check(kind, request, right, take) {
  const reply = call(request), failed = reply.error ?? reply.trap;
  const wanted = right.refused ? [right.refused] : right;
  const got = failed ? [right.refused && failed.includes(right.refused) ? right.refused : failed]
    : right.refused ? ["it was not refused"] : take(reply);
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  const spoil = SPOIL && total % 50 === 0;
  if (spoil) {
    const which = total / 50 % got.length; // the last digit of some line, or a word
    got[which] = /\d(?=\D*$)/.test(got[which])
      ? got[which].replace(/\d(?=\D*$)/, (old) => (Number(old) + 1) % 10) : `not ${got[which]}`;
    spoiled += 1;
  }
  const where = [...wanted, ""].findIndex((words, i) => words !== (got[i] ?? ""));
  if (where < 0 && got.length === wanted.length) return;
  wrong += 1;
  found += spoil;
  if (wrong > 5) return;
  console.log(`WRONG   ${request}\n  reply  ${got[where] ?? "ends here"}\n  right  ${wanted[where] ?? "ends here"}`);
}

/** The payment in units of the last place. The loan and the balloon are in paise, the rate in 0.0001%. */
function payment(loan, rate, every, n, when, balloon, places, way) {
  const unit = 10n ** BigInt(places), one = RATE * BigInt(A_YEAR[every]), g = one + rate;
  if (rate === 0n) return round((loan - balloon) * unit, BigInt(n) * 100n, way);
  const grown = g ** BigInt(n), start = one ** BigInt(n);
  return round((loan * grown - balloon * start) * rate * unit,
    (grown - start) * (when === "beginning" ? g : one) * 100n, way);
}
// Microsoft's examples for PMT: https://support.microsoft.com/en-us/office/pmt-function-0214da64-9a63-4996-bc20-214433fa6441
for (const [when, printed] of [["end", 103703n], ["beginning", 103016n]]) {
  if (payment(1000000n, 80000n, "month", 10, when, 0n, 2, "h") !== printed) throw new Error("the payment in this file is wrong");
  check("published payments", `P|payment|10000|8|month|10|${when}|0|2h`, [`${printed}`], (r) => [`${read(r.json.value)}`]);
}
for (let n = 0; n < 4200; n += 1) {
  const way = WAYS[n % 7], places = one([2, 2, 0, 1, 3, 4]), every = one(PERIODS), when = one(["end", "beginning"]);
  const times = one([1, 2, 3, pick(1, 60), pick(1, 400), pick(1, 40 * A_YEAR[every])]), many = Math.min(times, 100 * A_YEAR[every]);
  const loan = BigInt(pick(1, 9e8)) * one([1n, 100n]), rate = one([0n, 90000n, BigInt(pick(100, 360000)), BigInt(pick(1, 3600)) * 100n]);
  const balloon = one([0n, 0n, loan, loan * BigInt(pick(1, 99)) / 100n]);
  check("payments for every period", `P|payment|${write(loan)}|${write(rate, 4)}|${every}|${many}|${when}|${write(balloon)}|${places}${way}`,
    [`${payment(loan, rate, every, many, when, balloon, places, way)}`], (r) => [`${read(r.json.value, places)}`]);
}

/** Mostly dates at the end of a month and in February, where the rules differ. */
function anyDate(low, high) {
  const y = pick(low, high), m = one([2, pick(1, 12), pick(1, 12)]);
  return [y, m, one([length(y, m), length(y, m) - pick(0, 2), pick(1, length(y, m))])];
}
// India's Negotiable Instruments Act of 1881, section 23, has these examples. Its days of grace are left out.
for (const [first, months, day] of [[[1878, 1, 29], 1, "1878-02-28"], [[1878, 8, 30], 3, "1878-11-30"], [[1878, 8, 31], 3, "1878-11-30"]]) {
  if (text(due(first, "month", months, "same")) !== day) throw new Error("the due dates in this file are wrong");
  check("published due dates", `P|due_dates|${text(first)}|month|${months + 1}|same`, [day], (r) => [r.dates.at(-1)]);
}
for (let n = 0; n < 1500; n += 1) {
  const every = one(PERIODS), day = one(["same", "last"]), many = one([1, 2, pick(1, 40), pick(1, 100 * A_YEAR[every])]);
  const first = n % 15 ? anyDate(1950, 2150) : anyDate(9990, 9999), weeks = A_YEAR[every] > 12;
  const right = day === "last" && weeks ? { refused: "weeks know no last day" }
    : day === "last" && !monthEnd(first) ? { refused: "is not the last day of its month" }
      : at(due(first, every, many - 1, day)) > at([9999, 12, 31]) ? { refused: "outside the calendar" }
        : Array.from({ length: many }, (_, k) => text(due(first, every, k, day)));
  check(right.refused ? "due dates to refuse" : "due dates", `P|due_dates|${text(first)}|${every}|${many}|${day}`, right, (r) => r.dates);
}

// The calendar ends with the year 9999, and a plan that runs over its end is refused.
for (let n = 0; n < 20; n += 1) {
  const last = pick(5, 9), pays = write(BigInt(pick(150000, 170000)) * 100n);
  check("plans to refuse", `P|plan_dates|1000000|9|${pays}|9999-10-05 9999-${pick(11, 12)}-05 month same ${one(["days", "period"])} act365 apart ${last}|2h|2|0`,
    { refused: "outside the calendar" });
}
const word = (rule, maturity) => (rule === "isda" ? ` ${text(maturity)}` : "");
for (let n = 0; n < 2400; n += 1) {
  const every = one(PERIODS), first = anyDate(2020, 2040), months = A_YEAR[every] <= 12;
  const day = months && monthEnd(first) && pick(0, 2) ? "last" : "same", period = at(first) - at(due(first, every, -1, day));
  const places = one([2, 2, 2, 0, 3, 4]), way = WAYS[n % 7], times = one([1, 2, 3, pick(1, 24), pick(1, 60), pick(1, 240)]);
  const o = { every, first, day, places, way, rule: RULES[n % 7], by: one(["days", "period"]), extra: one(["apart", "first", "loan"]),
    out: date(at(first) - one([0, 1, period - 1, period, period, period + 1, pick(0, period), pick(period, 2 * period + 40)])),
    loan: BigInt(pick(1e5, 9e8)) * 100n, rate: one([0n, 90000n, BigInt(pick(1, 3000)) * 100n]),
    ends: one(["paid", times, times, times + 1]), maturity: one([due(first, every, times - 1, day), anyDate(2041, 2060)]) };
  // The payment that belongs to the loan, or more, or less.
  const usual = payment(o.loan, o.rate, every, times, "end", 0n, 2, "h") / 100n; // the loan has two more places here
  o.pays = (usual * one([100n, 100n, 101n, 130n, 200n, 99n, 70n, 20n]) / 100n || 1n) * 100n;
  const request = (kind, more = "") => `P|${kind}|${write(o.loan, UNIT)}|${write(o.rate, 4)}|${write(o.pays, UNIT)}|`
    + `${text(o.out)} ${text(first)} ${every} ${day} ${o.by} ${o.rule} ${o.extra} ${o.ends}${word(o.rule, o.maturity)}${more}|${places}${way}`;
  const right = plan(o);
  check(right.refused ? "plans to refuse" : "plans with dates", `${request("plan_dates")}|2|0`, right.refused ? right : lines(right), (r) => itsPlan(r.json));
  if (right.refused) continue;
  const row = one(right.rows);
  check("one payment explained", `${request("plan_dates_explain")}|${row.number}`,
    [`owed ${row.balance}`, `principal ${row.principal}`],
    ({ json }) => [`owed ${read(json.value, UNIT)}`, `principal ${read(json.steps.find((s) => s.name === "principal")?.value ?? json.steps.at(-1).value, UNIT)}`]);

  // An early payment some days after a due date, on it, or shortly before the next one.
  o.by = "days";
  const base = plan(o);
  if (base.refused) continue;
  const near = one(base.rows), from = near.due.split("-").map(Number), next = at(due(first, every, near.number, day)) - at(from);
  o.early = { on: date(at(from) + one([0, 1, next - 1, pick(0, next - 1), pick(0, next - 1)])),
    amount: one([near.balance, near.balance - 100n, 100n, near.balance * BigInt(pick(1, 99)) / 10000n * 100n, near.balance + 100n]) };
  if (o.early.amount <= 0n) o.early.amount = 100n;
  const early = plan(o), paid = `|${write(o.early.amount, UNIT)}@${text(o.early.on)}`;
  check(early.refused ? "early payments to refuse" : "plans with an early payment", `${request("plan_dates_early", paid)}|2|0`,
    early.refused ? early : lines(early), (r) => itsPlan(r.json));
  if (early.refused) continue;
  const which = early.rows.find((r) => r.early > 0n);
  check("one payment explained", `${request("plan_dates_explain")}|${which.number}${paid}`, [`owed ${which.balance}`],
    ({ json }) => [`owed ${read(json.value, UNIT)}`]);
}

for (let n = 0; n < 4200; n += 1) {
  const rule = RULES[n % 7], way = WAYS[(n / 7 | 0) % 7], places = one([2, 2, 0, 3, 4]), rounding = `${places}${way}`;
  const a = anyDate(1990, 2060), b = date(at(a) + one([0, 1, pick(1, 40), pick(1, 400)])), c = date(at(b) + one([1, pick(1, 40), pick(1, 400)]));
  const owed = BigInt(pick(1, 9e8)) * 100n, rate = one([0n, 90000n, BigInt(pick(1, 3600)) * 100n]), end = one([b, c, anyDate(2061, 2070)]);
  const start = `${write(owed, UNIT)}|${write(rate, 4)}|${text(a)}|${text(b)}`, tail = `${rule}|${rounding}${rule === "isda" ? `|${text(end)}` : ""}`;
  const now = interest([[owed, count(a, b, rule, end)]], rate, places, way), value = (r) => [`${read(r.json.value, UNIT)}`];
  check("interest for a broken period", `P|broken_interest|${start}|${tail}`, [`${now}`], value);
  check("closing a loan", `P|close_on|${start}|${tail}`, [`${owed + now}`], value);
  const extra = one([owed, 100n, (owed * BigInt(pick(1, 99)) / 10000n || 1n) * 100n]), parts = cutAt(b, a, c, rule, end);
  const less = extra > owed ? { refused: "is still owed" } : at(a) === at(b) ? { refused: "does not lie between the due dates" }
    : [`${interest([[owed, parts[0]], [owed - extra, parts[1]]], rate, places, way)}`];
  check(less.refused ? "early payments to refuse" : "interest with an early payment",
    `P|prepay_between|${start}|${text(c)}|${write(extra, UNIT)}|${tail}`, less, value);
}
for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(34), String(n).padStart(6));
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong ? 1 : 0);
