// Proof for the seven day rules and for simple interest.
//
// Claim: days, part of a year and interest are right between any two dates from the year 1 to 9999, the interest is
// rounded right in all seven ways, and an end before the start or a date that does not exist is refused.
//
// The right value: a calendar is walked through one day at a time, so real days and days in leap years are simply
// counted. The rules with months of 30 days are written again from their definition, and first have to give the days
// of ISDA's own example pairs. Interest is one fraction of whole numbers (BigInt), rounded once. No doubles.
//
//   node days.mjs            the same cases for everybody
//   node days.mjs 7          other cases, with 7 or any other number
//   node days.mjs --spoil    changes every 50th reply of the library a little: all of these must be found
import { call } from "./lab.mjs";

const spoil = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 2026) % 2147483646 + 1;
/** A whole number from 0 up to n - 1. */
const below = (n) => { state = state * 48271 % 2147483647; return state % n; };
const pick = (list) => list[below(list.length)];

// The calendar: for each date the days before it, and how many of those lie in leap years.
const isLeap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const length = (y, m) => [31, isLeap(y) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
const place = ([y, m, d]) => (y * 12 + m) * 31 + d;
const before = new Int32Array(place([10000, 1, 1])), leapBefore = new Int32Array(before.length);
for (let y = 1, day = 0, leapDays = 0; y <= 9999; y += 1) {
  for (let m = 1; m <= 12; m += 1) for (let d = 1; d <= length(y, m); d += 1) {
    before[place([y, m, d])] = day;
    leapBefore[place([y, m, d])] = leapDays;
    day += 1;
    if (isLeap(y)) leapDays += 1;
  }
}
const text = ([y, m, d]) => `${String(y).padStart(4, "0")}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

/** Days by a rule, and the part of a year: as it is printed, and as the fraction top / bottom. */
function count(from, to, rule, maturity) {
  const real = before[place(to)] - before[place(from)], leap = leapBefore[place(to)] - leapBefore[place(from)];
  const over = (n, year) => ({ days: String(n), printed: `${n} / ${year}`, top: BigInt(n), bottom: BigInt(year) });
  if (rule === "act365") return over(real, 365);
  if (rule === "act360") return over(real, 360);
  if (rule === "actact" && (leap === 0 || leap === real)) return over(real, leap ? 366 : 365);
  if (rule === "actact") {
    const top = BigInt((real - leap) * 366 + leap * 365), printed = `${real - leap} / 365 + ${leap} / 366`;
    return { days: String(real), printed, top, bottom: 365n * 366n };
  }
  // From a day to the same day there are 0 days by every rule, also where ISDA's formula alone would give -2.
  if (real === 0) return over(0, 360);
  const monthEnd = ([y, m, d]) => d === length(y, m), februaryEnd = (date) => date[1] === 2 && monthEnd(date);
  let first = from[2], last = to[2];
  if (rule === "bond") { if (first === 31) first = 30; if (last === 31 && first === 30) last = 30; }
  if (rule === "euro") { if (first === 31) first = 30; if (last === 31) last = 30; }
  if (rule === "us") {
    if (februaryEnd(from) && februaryEnd(to)) last = 30;
    if (februaryEnd(from)) first = 30;
    if (last === 31 && first >= 30) last = 30;
    if (first === 31) first = 30;
  }
  if (rule === "isda") {
    if (monthEnd(from)) first = 30;
    if (monthEnd(to) && !(februaryEnd(to) && text(to) === text(maturity))) last = 30;
  }
  return over(360 * (to[0] - from[0]) + 30 * (to[1] - from[1]) + last - first, 360);
}

/** The fraction top / bottom as text with this many places. The seven ways are the letters of the requests. */
function rounded(top, bottom, places, how) {
  const minus = top < 0n, all = (minus ? -top : top) * 10n ** BigInt(places);
  const rest = all % bottom, twice = 2n * rest, whole = all / bottom;
  const up = { e: twice > bottom || (twice === bottom && whole % 2n === 1n), h: twice >= bottom, z: twice > bottom,
    t: false, a: rest > 0n, c: rest > 0n && !minus, f: rest > 0n && minus }[how];
  const digits = String(up ? whole + 1n : whole).padStart(places + 1, "0"), at = digits.length - places;
  return (minus && /[1-9]/.test(digits) ? "-" : "") + digits.slice(0, at) + (places ? "." + digits.slice(at) : "");
}
const placesOf = (x) => (x.split(".")[1] ?? "").length;
/** A decimal number as a fraction. */
const fraction = (x) => [BigInt(x.replace(".", "")), 10n ** BigInt(placesOf(x))];

let cases = 0, wrong = 0, spoiled = 0, missed = 0;
/** Sends the request and compares. `read` takes out of the reply what has to be the same as in `right`. */
function test(request, right, read) {
  const reply = call(request), found = reply.json ? read(reply.json) : { refused: reply.error ? "yes" : "crashed" };
  cases += 1;
  const change = spoil && cases % 50 === 0;
  if (change) {
    const name = pick(Object.keys(found)), old = found[name], at = pick([...old.matchAll(/\d/g)])?.index;
    found[name] = at === undefined ? "no" : old.slice(0, at) + (Number(old[at]) + 1) % 10 + old.slice(at + 1);
    spoiled += 1;
  }
  const same = Object.keys({ ...right, ...found }).every((name) => found[name] === right[name]);
  if (same) { if (change) missed += 1; return; }
  wrong += 1;
  if (wrong <= 5) console.log(`wrong: ${request}\n  reply ${JSON.stringify(found)}\n  right ${JSON.stringify(right)}`);
}

/** Mostly dates close to the end of a month and in February, where the rules differ. */
function anyDate(low, high) {
  const y = low + below(high - low + 1), m = below(3) ? 1 + below(12) : 2;
  return [y, m, below(2) ? length(y, m) - below(3) : 1 + below(length(y, m))];
}
function anyPair() {
  const years = below(10) ? [1950, 2100] : [1, 9999], a = anyDate(...years), y = Math.min(a[0] + below(3), 9999);
  const b = pick([a, anyDate(y, y), anyDate(y, y), anyDate(...years)]);
  return before[place(a)] <= before[place(b)] ? [a, b] : [b, a];
}
const rules = ["act365", "act360", "actact", "bond", "us", "euro", "isda"], ways = [..."ehztacf"];
const say = (what, n) => console.log(what.padEnd(66), String(n).padStart(6));

// ISDA's example pairs, as the tests of QuantLib list them. First the rules above and then the library must agree.
const published = `2006-08-20 2007-02-20 bond 180 us 180 euro 180, 2006-08-31 2007-02-28 bond 178 us 178 euro 178,
  2007-02-28 2007-08-31 bond 183 us 180 euro 182, 2008-02-29 2008-08-31 bond 182 us 180 euro 181,
  2006-02-28 2006-03-03 bond 5 us 3 euro 5, 2008-02-29 2009-02-28 bond 359 us 360 euro 359,
  2006-08-31 2007-02-28 isda 180, 2011-08-31 2012-02-29 isda 179`;
for (const [a, b, ...list] of published.split(",").map((line) => line.trim().split(" "))) {
  for (let i = 0; i < list.length; i += 2) {
    const [first, last, end] = [a, b, "2012-02-29"].map((date) => date.split("-").map(Number));
    const [rule, days] = list.slice(i);
    if (count(first, last, rule, end).days !== days) throw new Error(`the rule ${rule} in this file is wrong`);
    test(`P|year_fraction|${a}|${b}|${rule}|2012-02-29`, { days }, (reply) => ({ days: reply.steps[0].shown }));
  }
}
say("ISDA's published example pairs", cases);

for (let i = 0; i < 49000; i += 1) {
  const rule = rules[i % 7], [a, b] = anyPair(), end = pick([a, b, b, anyDate(1950, 2100)]);
  const { days, printed, top, bottom } = count(a, b, rule, end), right = { days, printed };
  test(`P|year_fraction|${text(a)}|${text(b)}|${rule}|${text(end)}`, right, ({ value, steps }) => {
    // The nearest number with as many places as the library gives, and with at least 20 when the division does not end.
    const places = placesOf(value), ends = top * 10n ** BigInt(places) % bottom === 0n;
    right.value = rounded(top, bottom, ends ? places : Math.max(places, 20), "h");
    return { days: steps[0].shown, printed: steps[1].formula, value };
  });
}
say("days and part of a year, 7000 pairs of dates for each rule", 49000);

let halves = 0;
const cents = (n) => rounded(BigInt(n), 100n, 2, "t");
for (let i = 0; i < 49000; i += 1) {
  const rule = rules[i % 7], how = ways[(i / 7 | 0) % 7], [a, b] = anyPair(), end = pick([b, anyDate(1950, 2100)]);
  const { days, printed, top, bottom } = count(a, b, rule, end);
  let places = pick([0, 1, 2, 2, 2, 3, 4, 6]);
  let percent = pick(["0", "8", "7.25", cents(below(3000)), cents(-1 - below(500))]);
  let amount = pick(["0.01", "100000", "999999999999.99", String(below(10000000)), cents(below(2000000000))]);
  // Every third time an amount whose interest can end on exactly half a paisa.
  const half = rounded(BigInt(10 * below(2000) + 5) * bottom, 1000n, 3, "t");
  if (i % 3 === 0) [places, percent, amount] = [2, "100", half];
  if (below(4) === 0 && /[1-9]/.test(amount)) amount = `-${amount}`;
  const [p, q] = fraction(amount), [r, s] = fraction(percent), interest = p * r * top, by = q * s * 100n * bottom;
  const left = interest * 10n ** BigInt(places) % by;
  if (2n * left === by || 2n * left === -by) halves += 1;
  const value = rounded(interest, by, places, how), plain = (x) => (x.includes(".") ? x.replace(/\.?0+$/, "") : x);
  const formula = `${plain(amount)} x ${plain(percent)} / 100 x ${printed.includes("+") ? `(${printed})` : printed}`;
  // Whoever rounds the interest as it is printed must come to the same result.
  test(`P|simple|${amount}|${percent}|${text(a)}|${text(b)}|${rule}|${places}${how}|${text(end)}`,
    { days, formula, value, again: value }, ({ value, steps }) => {
      const again = rounded(...fraction(steps[1].shown), places, how);
      return { days: steps[0].shown, formula: steps[1].formula, value, again };
    });
}
say(`simple interest, 7 rules x 7 ways, ${halves} end on exactly half`, 49000);

for (let i = 0; i < 3500; i += 1) {
  const [a, b] = anyPair(), y = 1900 + below(200), m = 1 + below(12), backwards = i % 2 && text(a) !== text(b);
  const none = pick([[y, m, length(y, m) + 1], [y, 13, 1], [y, 0, 10], [y, m, 0]]);
  const [from, to] = backwards ? [b, a] : pick([[none, [2150, 1, 1]], [[1850, 1, 1], none]]);
  const request = `P|year_fraction|${text(from)}|${text(to)}|${rules[i % 7]}|2100-12-31`;
  test(request, { refused: "yes" }, () => ({ refused: "no" }));
}
say("end before the start, and dates that do not exist: refused", 3500);

if (spoil) console.log(`${spoiled} replies changed on purpose, ${spoiled - missed} of them found`);
console.log(`${cases} cases, ${wrong} wrong`);
process.exit(wrong ? 1 : 0);
