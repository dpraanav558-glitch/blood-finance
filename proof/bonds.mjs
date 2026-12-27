// Claim: accrued interest, price, yield, duration, convexity and the numbers of bills are right for government bonds of
// India and the United States and for bonds of your own, and they agree with published auctions and examples.
//
// How the right values are worked out, with whole numbers (BigInt) that stand for 50 decimals:
//   coupon dates     counted back from the maturity.
//   accrued          coupon / times a year x days / days of the period, as one exact fraction.
//   price            each payment is discounted on its own and then added up. The broken period is a root of the growth
//                    raised to its days (interest on interest), or 1 + rate x part of the period (simple).
//   yield            the price only falls when the yield rises. So a yield is right when the price a hair below it is
//                    too high, and the price a hair above it is too low. No second search is needed.
//   risk             duration from its definition, modified duration and convexity from the first and the second
//                    derivative of the price.
//   bills            one fraction each.
// Published numbers come first: this file has to give them itself, and only then the library is asked.
//
//   node bonds.mjs             the same cases for everybody
//   node bonds.mjs 7           other cases
//   node bonds.mjs --spoil     changes a digit in every 50th reply, and must find all of these
import { call } from "./lab.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];

const DIGITS = 50, ONE = 10n ** 50n;
/** Text as a number with 50 decimals, and back with fewer. */
const read = (text) => {
  const [whole, part = ""] = text.replace("-", "").split(".");
  const x = BigInt(whole + part.padEnd(DIGITS, "0").slice(0, DIGITS));
  return text.startsWith("-") ? -x : x;
};
const write = (x, places) => {
  const digits = String(x < 0n ? -x : x).padStart(places + 1, "0"), at = digits.length - places;
  return (x < 0n ? "-" : "") + digits.slice(0, at) + (places ? `.${digits.slice(at)}` : "");
};
const times = (a, b) => a * b / ONE, over = (a, b) => a * ONE / b, size = (x) => (x < 0n ? -x : x);
function power(x, n) {
  let out = ONE;
  for (let base = x, left = n; left > 0; left = Math.floor(left / 2), base = times(base, base)) if (left % 2) out = times(out, base);
  return out;
}
/** The n-th root by Newton's way, from the root that a double gives. */
function root(x, n) {
  let guess = BigInt(Math.round((Number(x) / 1e50) ** (1 / n) * 1e15)) * 10n ** 35n;
  for (let i = 0; i < 8; i += 1) {
    const below = power(guess, n - 1);
    guess -= over(times(below, guess) - x, below) / BigInt(n);
  }
  return guess;
}
const WAYS = [..."ehztacf"]; // half to even, half up, half down, cut off, away from 0, up, down
/** Rounds and gives text. What lies closer than 40 decimals to a round number is this number: the rest is noise. */
function rounded(x, places, way) {
  const noise = 10n ** 10n, clean = (size(x) + noise / 2n) / noise * noise, step = 10n ** BigInt(DIGITS - places);
  const whole = clean / step, rest = clean % step, twice = 2n * rest, minus = x < 0n;
  const up = { e: twice > step || twice === step && whole % 2n === 1n, h: twice >= step, z: twice > step, t: false,
    a: rest > 0n, c: rest > 0n && !minus, f: rest > 0n && minus }[way];
  const out = up ? whole + 1n : whole;
  return write(minus ? -out : out, places);
}

// Dates are [year, month, day], and `at` is the number of a day.
const length = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const at = ([y, m, d]) => Date.UTC(y, m - 1, d) / 86400000;
const date = (n) => { const t = new Date(n * 86400000); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };
const text = ([y, m, d]) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
const day = (words) => words.split("-").map(Number);
const A_YEAR = { month: 12, quarter: 4, "half-year": 2, year: 1 };

/** Where the settlement lies: `n` payments are left, and `gone` of the `whole` days of this period are over. */
function place(bond, settle) {
  const a_year = A_YEAR[bond.every], [y, m, d] = bond.maturity;
  const coupon = (k) => {
    const months = y * 12 + m - 1 - k * 12 / a_year, year = Math.floor(months / 12), month = months % 12 + 1;
    return [year, month, bond.day === "last" ? length(year, month) : Math.min(d, length(year, month))];
  };
  let n = 1;
  while (at(coupon(n)) > at(settle)) n += 1;
  const last = coupon(n);
  if (bond.days === "actual") return { a_year, n, whole: at(coupon(n - 1)) - at(last), gone: at(settle) - at(last) };
  // 30/360: a 31st counts as a 30th, at the end of the days in the bond basis only when they began on a 30th or 31st.
  const first = Math.min(last[2], 30), end = bond.days === "euro" || first === 30 ? Math.min(settle[2], 30) : settle[2];
  const gone = 360 * (settle[0] - last[0]) + 30 * (settle[1] - last[1]) + end - first, whole = 360 / a_year;
  return { a_year, n, whole, gone: Math.min(gone, whole) };
}
/** Accrued interest, rounded as the bond says it. `unrounded` keeps 15 places. */
function accrued(bond, where) {
  const { a_year, whole, gone } = where, exact = read(bond.coupon) * BigInt(gone) / BigInt(a_year * whole);
  return bond.accrued === "unrounded" ? rounded(exact, 15, "e") : rounded(exact, Number(bond.accrued[0]), bond.accrued[1]);
}
/** The price with interest and its first two derivatives for the yield, all from the payments one by one. */
function worth(bond, where, percent, all = false) {
  const { a_year, n, whole, gone } = where, times_a_year = BigInt(a_year), g = ONE + percent / (100n * times_a_year);
  const coupon = read(bond.coupon) / times_a_year, left = BigInt(whole - gone), days = BigInt(whole);
  const simple = bond.part === "simple" || bond.part === "end" && n === 1;
  // How much 1 grows until the next coupon.
  const part = simple ? ONE + (g - ONE) * left / days : gone === 0 ? g : gone === whole ? ONE : power(root(g, whole), whole - gone);
  let sum = 0n, slope = 0n, bend = 0n, weighted = 0n, discount = ONE;
  for (let k = 0n; k < BigInt(n); k += 1n) {
    const now = times(k === BigInt(n) - 1n ? coupon + 100n * ONE : coupon, discount);
    sum += now;
    if (all) {
      // The time until this payment in periods: k whole ones, and the rest of the running one.
      const time = k * ONE + ONE * left / days, t = simple ? k * ONE : time;
      weighted += times(now, time);
      slope -= over(times(now, t), g);
      bend += over(over(times(times(now, t), t + ONE), g), g);
    }
    discount = over(discount, g);
  }
  const dirty = over(sum, part);
  if (!all) return dirty;
  // With simple interest the first part 1 / (1 + (g - 1) x w) has derivatives of its own.
  const w = simple ? over(ONE * left / days, part) : 0n;
  const first = over(slope, sum) - w, second = over(bend, sum) - 2n * times(over(slope, sum), w) + 2n * times(w, w);
  const modified = -first / times_a_year;
  return { dirty, duration: over(weighted, sum) / times_a_year, modified, convexity: second / (times_a_year * times_a_year),
    per_point: times(modified, dirty) / 10000n };
}

const cases = {};
let total = 0, wrong = 0, spoiled = 0, found = 0;
/** `right` has text that must be the same, functions that say yes or no, or { refused: "words of the reason" }. */
function check(kind, request, right, take) {
  const reply = call(request), failed = reply.error ?? reply.trap;
  const got = failed ? { refused: right.refused && failed.includes(right.refused) ? right.refused : failed } : take(reply);
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  const spoil = SPOIL && total % 50 === 0;
  if (spoil) {
    const name = one(Object.keys(got)), old = got[name]; // the first digit that is not 0, or the first one
    const where = Math.max(old.search(/[1-9]/), 0);
    got[name] = /\d/.test(old) ? old.slice(0, where) + (Number(old[where]) + 1) % 10 + old.slice(where + 1) : "perhaps";
    spoiled += 1;
  }
  const bad = Object.keys({ ...right, ...got }).find((name) => {
    const want = right[name], its = got[name];
    if (want === undefined || its === undefined) return true;
    return typeof want === "function" ? !/^-?\d+(\.\d+)?$/.test(its) || !want(read(its)) : want !== its;
  });
  if (!bad) return;
  wrong += 1;
  found += spoil;
  if (wrong > 5) return;
  console.log(`WRONG   ${request}\n  ${bad}: reply ${got[bad]}, right ${typeof right[bad] === "function" ? right[bad]() : right[bad]}`);
}
/** Agrees with `x` to `digits` digits after the first one, and for small numbers to as many decimals. */
const close = (x, digits) => (its) => (its === undefined ? write(x, DIGITS)
  : size(its - x) <= (size(x) > ONE ? size(x) : ONE) / 10n ** BigInt(digits));
const same = (x) => (its) => (its === undefined ? write(x, DIGITS) : its === x);
const value = (r) => ({ value: r.json.value });

const words = (b) => {
  if (b.kind === "indian") return `indian ${text(b.maturity)} ${b.coupon} ${b.day} ${b.accrued}`;
  if (b.kind === "treasury") return `treasury ${text(b.maturity)} ${b.coupon} ${b.day} ${b.part} ${b.accrued}`;
  return `own ${text(b.maturity)} ${b.coupon} ${b.every} ${b.day} ${b.days} ${b.part} ${b.accrued}`;
};
const indian = (maturity, coupon, accrued = "unrounded") =>
  ({ kind: "indian", maturity: day(maturity), coupon, every: "half-year", day: "same", days: "euro", part: "end", accrued });
const treasury = (maturity, coupon, part, end = "same") =>
  ({ kind: "treasury", maturity: day(maturity), coupon, every: "half-year", day: end, days: "actual", part, accrued: "unrounded" });
const basis0 = (maturity, coupon) => ({ ...indian(maturity, coupon), kind: "own", days: "bond" });
/** A yield is right when the price a hair (1e-12) lower is too high, and a hair higher too low. */
const fits = (bond, where, dirty) => (its) => (its === undefined ? "a yield that gives this price"
  : worth(bond, where, its - ONE / 10n ** 12n) > dirty && worth(bond, where, its + ONE / 10n ** 12n) < dirty);

// Auctions of the Reserve Bank of India: maturity, coupon, settlement, price, yield. www.rbi.org.in/scripts/
// BS_PressReleaseDisplay.aspx?prid=60719 (first), 60897 (second and third). The fourth and the fifth were seen as an
// extract of a search only. The dates of settlement are in the notice 60695 or follow from the calendar of the auctions.
const auctions = `2035-05-05 6.33 2025-06-30 100.19 6.3024, 2035-05-05 6.33 2025-07-28 99.95 6.3352, 2028-06-30 5.91 2025-07-28 100.27 5.8061,
  2035-05-05 6.33 2025-07-28 99.97 6.3325, 2035-05-05 6.33 2025-06-02 100.97 6.1969`.split(",").map((line) => line.trim().split(" "));
const agree = (mine, printed, what) => { if (mine !== printed) throw new Error(`${what}: this file gives ${mine}, and ${printed} is printed`); };
for (const [maturity, coupon, settle, price, printed] of auctions) {
  const bond = indian(maturity, coupon), where = place(bond, day(settle)), dirty = read(price) + read(accrued(bond, where));
  // The printed yield has four places, so the true one lies within half of the last place.
  const half = read("0.00005"), y = read(printed);
  if (worth(bond, where, y - half) < dirty || worth(bond, where, y + half) > dirty) throw new Error(`${printed}: this file gives another yield`);
  check("published auctions of bonds", `P|bond_yield|${words(bond)}|${settle}|${price}`,
    { rounded: rounded(y, 4, "h"), percent: fits(bond, where, dirty) }, (r) => ({ rounded: rounded(read(r.percent), 4, "h"), percent: r.percent }));
}
// Prices: Microsoft's PRICE, example A of 31 CFR 356, Appendix B, and five notes that the US Treasury sold in December
// 2026, as TreasuryDirect shows the results. The Treasury counts simple interest in the broken period. The fifth note has
// accrued interest, and its price fits when this is rounded to six places first (unrounded it ends with 901).
// support.microsoft.com/en-us/office/price-function-3ea9deac-8dfa-436f-a7c8-17ea02c21b0a, law.cornell.edu/cfr/text/31/appendix-B_to_part_356
for (const [bond, settle, y, places, printed] of [[basis0("2017-11-15", "5.75"), "2008-02-15", "6.5", 2, "94.63"],
  [treasury("2020-05-15", "8.75", "simple"), "1990-05-15", "8.84", 6, "99.057893"],
  [treasury("2029-12-15", "4.75", "simple"), "2026-12-15", "4.819", 6, "99.809393"],
  [treasury("2033-11-30", "4.625", "simple", "last"), "2026-11-30", "4.708", 6, "99.509884"],
  [treasury("2031-11-30", "4.625", "simple", "last"), "2026-11-30", "4.719", 6, "99.585650"],
  [treasury("2028-11-30", "4.625", "simple", "last"), "2026-11-30", "4.7", 6, "99.858415"],
  [{ ...treasury("2036-11-15", "5", "simple"), accrued: "6h" }, "2026-12-15", "4.977", 6, "100.169900"]]) {
  const where = place(bond, day(settle));
  agree(rounded(worth(bond, where, read(y)) - read(accrued(bond, where)), places, "h"), printed, "price");
  check("published prices and risk", `P|bond_price|${words(bond)}|${settle}|${y}|${places}h`, { clean: printed }, (r) => ({ clean: r.clean }));
}
// Microsoft's DURATION and MDURATION, and three convexities of MathWorks: mathworks.com/help/finance/bndconvy.html
for (const [bond, settle, y, name, places, printed] of [[treasury("2048-01-01", "8", "end"), "2018-07-01", "9", "duration", 7, "10.9191453"],
  [treasury("2016-01-01", "8", "end"), "2008-01-01", "9", "modified", 3, "5.736"],
  ...[["4", "21.4825"], ["5.5", "21.0358"], ["6", "20.8885"]].map(([y, c]) => [treasury("2004-06-15", "5.5", "end"), "1999-08-02", y, "convexity", 4, c])]) {
  agree(rounded(worth(bond, place(bond, day(settle)), read(y), true)[name], places, "h"), printed, name);
  check("published prices and risk", `P|bond_risk|${words(bond)}|${settle}|${y}`, { [name]: printed }, (r) => ({ [name]: rounded(read(r[name]), places, "h") }));
}
// The primer of the Reserve Bank (www.rbi.org.in/Scripts/FAQView.aspx?Id=79) rounds the accrued interest to four places.
{
  const bond = indian("2023-11-25", "8.83", "4h");
  agree(accrued(bond, place(bond, day("2014-01-30"))), "1.5943", "accrued interest");
  check("published prices and risk", `P|accrued_interest|${words(bond)}|2014-01-30`, { value: "1.5943" }, value);
}

const bill = {
  bill_yield: (price, days) => over((100n * ONE - price) * 36500n, price * BigInt(days)),
  bill_price: (y, days) => over(100n * ONE, ONE + y * BigInt(days) / 36500n),
  bill_discount: (price, days) => (100n * ONE - price) * 360n / BigInt(days),
  bill_price_from_discount: (discount, days) => 100n * ONE - discount * BigInt(days) / 360n,
};
// Bills of India, prid=60882, and of the United States: two of Appendix B, and nine that were sold in December 2026.
// Each has what goes in, the days, the places and what is printed.
for (const [kind, x, days, places, printed] of [["bill_yield", "98.6747", 91, 4, "5.3872"], ["bill_yield", "97.3170", 182, 4, "5.5291"],
  ["bill_yield", "94.7375", 364, 4, "5.5701"], ["bill_price_from_discount", "7.61", 90, 6, "98.097500"], ["bill_discount", "95.934567", 182, 3, "8.042"],
  ...`4.165 28 99.676056, 4.295 56 99.331889, 4.435 119 98.533986, 4.22 42 99.507667, 4.515 364 95.434833, 4.345 91 98.901681,
  4.5 182 97.725000, 4.135 28 99.678389, 4.245 56 99.339667`.split(",").map((line) => line.trim().split(" "))
    .map(([discount, days, price]) => ["bill_price_from_discount", discount, Number(days), 6, price])]) {
  agree(rounded(bill[kind](read(x), days), places, "h"), printed, kind);
  const back = kind === "bill_price_from_discount" ? `|${places}h` : "";
  check("published bills", `P|${kind}|${x}|${days}${back}`, { value: printed }, (r) => ({ value: rounded(read(r.json.value), places, "h") }));
}

// With 30/360 the day before the maturity can already be the last day of the period. Then no time is left for a yield.
check("no yield on the last day", `P|bond_yield|${words(indian("2030-08-31", "7"))}|2030-08-30|100`, { refused: "no day is left" }, () => ({ refused: "it was not refused" }));
for (let i = 0; i < 1400; i += 1) {
  const [y, m] = [pick(2027, 2075), pick(1, 12)], end = one(["same", "same", "last"]);
  const maturity = [y, m, end === "last" || pick(0, 3) === 0 ? length(y, m) : pick(1, length(y, m))];
  const common = { maturity, day: end, coupon: one(["0", "6.33", "8", "0.125", write(BigInt(pick(0, 1500)), 2), write(BigInt(pick(0, 20000)), 3)]),
    accrued: one(["unrounded", "unrounded", "4h", `${pick(2, 6)}${one(WAYS)}`]) };
  const bond = [{ kind: "indian", ...common, every: "half-year", days: "euro", part: "end" },
    { kind: "treasury", ...common, every: "half-year", days: "actual", part: one(["compound", "end", "simple"]) },
    { kind: "own", ...common, every: one(Object.keys(A_YEAR)), days: one(["euro", "bond", "actual"]), part: one(["compound", "end", "simple"]) }][Math.min(i % 4, 2)];
  // Any day before the maturity, and often one at the end of a month, where the day rules differ.
  let settle = date(at(maturity) - one([pick(1, 200), pick(1, 4000), pick(1, Math.min(at(maturity) - 19800, 16000))]));
  const monthEnd = [settle[0], settle[1], length(settle[0], settle[1])];
  if (i % 3 === 0 && at(monthEnd) < at(maturity)) settle = monthEnd;
  const where = place(bond, settle), sum = accrued(bond, where), start = `${words(bond)}|${text(settle)}`;
  check("accrued interest", `P|accrued_interest|${start}`, { value: sum }, value);

  const percent = one(["0", "6.3024", "0.0001", write(BigInt(pick(-300, 2500)), 2), write(BigInt(pick(0, 150000)), 4), common.coupon]);
  const right = worth(bond, where, read(percent), true), places = pick(2, 8), way = WAYS[i % 7];
  const clean = rounded(right.dirty - read(sum), places, way);
  check("price", `P|bond_price|${start}|${percent}|${places}${way}`, { clean, accrued: sum, dirty: same(read(clean) + read(sum)) },
    ({ clean, accrued, dirty }) => ({ clean, accrued, dirty }));
  check("duration, convexity and 0.01 points", `P|bond_risk|${start}|${percent}`,
    { dirty: close(right.dirty, 20), duration: close(right.duration, 15), modified: close(right.modified, 15), convexity: close(right.convexity, 14), per_point: close(right.per_point, 15) },
    ({ dirty, duration, modified, convexity, per_point }) => ({ dirty, duration, modified, convexity, per_point }));

  // A price with four places near the one above, and the yield that gives it.
  const price = rounded(right.dirty - read(sum), 4, "h"), dirty = read(price) + read(sum);
  if (read(price) <= 0n) continue;
  if (where.n === 1 && where.gone === where.whole) {
    check("no yield on the last day", `P|bond_yield|${start}|${price}`, { refused: "no day is left" }, () => ({ refused: "it was not refused" }));
    continue;
  }
  check("yield", `P|bond_yield|${start}|${price}`, { percent: fits(bond, where, dirty), dirty: same(dirty), yearly: "agrees" }, (r) => {
    // The same yield, compounded once a year.
    const yearly = 100n * (power(ONE + read(r.percent) / BigInt(100 * where.a_year), where.a_year) - ONE);
    return { percent: r.percent, dirty: r.dirty, yearly: close(yearly, 12)(read(r.yearly)) ? "agrees" : r.yearly };
  });
}
for (let i = 0; i < 1500; i += 1) {
  const days = one([1, 7, 28, 91, 182, 364, pick(1, 400)]), way = WAYS[i % 7], places = pick(2, 8);
  const price = write(BigInt(one([pick(900000, 1000000), pick(1, 1100000)])), 4), percent = write(BigInt(pick(-20000, 200000)), 4);
  for (const kind of ["bill_yield", "bill_discount"]) check("bills", `P|${kind}|${price}|${days}`, { value: close(bill[kind](read(price), days), 14) }, value);
  for (const kind of ["bill_price", "bill_price_from_discount"]) {
    check("bills", `P|${kind}|${percent}|${days}|${places}${way}`, { value: rounded(bill[kind](read(percent), days), places, way) }, value);
  }
  const coupon = write(BigInt(pick(0, 1500)), 2);
  check("current yield", `P|current_yield|${coupon}|${price}`, { value: close(over(100n * read(coupon), read(price)), 14) }, value);
}
for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(40), String(n).padStart(6));
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong ? 1 : 0);
