// What the proofs of everyday money share (everyday.mjs, life_plans.mjs, abroad.mjs and late_money.mjs): numbers with 60 decimals that walk quickly through
// thousands of months, the rate of a period, and the numbers that people have in their purse. It is no proof itself.
//
//   const { purse, checkWhole } = purseTools(t, tableTools(t));
import { Q, R } from "./kit.mjs";
import { evaluate, ONE } from "./calculator.mjs";

/** 1, with 60 decimals. A walk takes whole numbers in units of 10^-60, and turns them into fractions at its end. */
export const UNIT = 10n ** 60n;
export const fix = (x) => { x = Q(x); return (x.top * UNIT) / x.bottom; };
export const back = (n) => Q(n, UNIT);
export const times = (a, b) => (a * b) / UNIT;
export const over = (a, b) => (a * UNIT) / b;
export const biggest = (a, b) => (a > b ? a : b);
export const least = (a, b) => (a < b ? a : b);

export const PERIODS = { week: 52, fortnight: 26, month: 12, quarter: 4, "half-year": 2, year: 1 };
const known = new Map();
/** The rate of a period, as a part of 1 in units of 10^-60. For root it is the number whose power is the growth of a year. */
export const periodRate = (percent, count, split) => {
  const key = `${percent} ${count} ${split}`;
  if (!known.has(key)) {
    const year = Q(1).add(Q(percent).div(100));
    known.set(key, split === "divided" ? fix(Q(percent).div(100).div(count)) : count === 1 ? fix(year) - UNIT : fix(R.pow(year, Q(1n, BigInt(count)))) - UNIT);
  }
  return known.get(key);
};
/** What is there after `count` periods: a start, and a payment in each of them, added one after the other. */
export const walkSavings = (start, payment, rate, count, when) => {
  let have = start;
  for (let k = 0; k < count; k++) have = when === "beginning" ? have + payment + times(have + payment, rate) : have + times(have, rate) + payment;
  return have;
};
/** A number with more than 18 digits gets a last one far behind, so that it is not compared to its last digit. */
export const openEnd = (x) => { const short = x.round(45), digits = short.text(45).replace(/[-.]/g, "").replace(/^0+/, "").length; return digits > 18 ? short.add(Q(1n, 10n ** 45n)) : short; };
/** The same growth many times, one step after the other. */
export const walkGrowth = (rate, count) => walkSavings(UNIT, 0n, rate, count, "end");
/** The payment that brings a loan to 0: what the loan has grown to, divided by what payments of 1 have grown to. */
export const loanPayment = (loan, percent, months) => {
  const rate = fix(Q(percent).div(1200));
  return over(times(loan, walkGrowth(rate, months)), walkSavings(0n, UNIT, rate, months, "end"));
};
/** Whole units shared by parts: cut, and the units that are left go to those who lost most, then to the first ones. */
export const shareUnits = (units, parts) => {
  const all = parts.reduce((a, b) => a.add(b), Q(0));
  const exact = parts.map((p) => Q(units).mul(p).div(all)), cut = exact.map((x) => x.floor());
  let rest = Q(units).sub(cut.reduce((a, b) => a.add(b), Q(0))).toNumber();
  const order = exact.map((x, i) => [x.sub(cut[i]), i]).sort((a, b) => b[0].cmp(a[0]) || a[1] - b[1]);
  for (const [, i] of order) { if (rest <= 0) break; cut[i] = cut[i].add(1); rest -= 1; }
  return cut;
};

/** The smallest number of payments: everybody who is not even, less the most groups that are even among themselves. */
export const fewestPayments = (units) => {
  const open = units.filter((x) => x !== 0n), n = open.length, all = new Array(1 << n).fill(0n), groups = new Int8Array(1 << n);
  for (let set = 1; set < 1 << n; set++) {
    const low = 31 - Math.clz32(set & -set); all[set] = all[set & (set - 1)] + open[low]; let best = 0;
    for (let k = 0; k < n; k++) if (set >> k & 1) best = Math.max(best, groups[set ^ (1 << k)]);
    groups[set] = best + (all[set] === 0n ? 1 : 0);
  }
  return n - groups[(1 << n) - 1];
};

export function purseTools(t, tables_) {
  const { stepsDiffer, tablesDiffer, linesDiffer, ends, isFraction } = tables_;
  /** Without rounding a number is cut after 15 decimals, and sums are made of such numbers: no number is compared to its last digit. */
  const open = (x) => (isFraction(x) ? x.add(Q(1n, 10n ** 45n)) : x);
  const openTables = (all) => Object.fromEntries(Object.entries(all).map(([name, x]) => [name, { ...x, rows: x.rows.map((r) => r.map(open)) }]));
  /** A printed formula gives what is printed, or the number that the note says it was before it was rounded. */
  const lineDiffers = (reply, round) => {
    const rest = reply.answer.steps.filter((s) => {
      if (!t.line(s)) return false;
      const was = /before that it is (-?[\d,]+(?:\.\d+)?)/.exec(s.note)?.[1]?.replace(/,/g, "");
      if (!was) return true;
      const typed = Q(evaluate(s.formula), ONE), unit = Q(1n, 10n ** BigInt((s.shown.split(".")[1] ?? "").length));
      return !(typed.round((was.split(".")[1] ?? "").length).eq(was) && Q(was).sub(s.shown.replace(/,/g, "")).abs().cmp(unit) <= 0);
    });
    return rest.length ? linesDiffer({ answer: { steps: rest } }, round) : "";
  };
  /** Asks and compares the value, the lines by name, whole tables, and every printed formula. */
  const checkWhole = (name, inputs, { value, steps = {}, tables, test }) => {
    const free = inputs.round === "none", lines = free ? Object.fromEntries(Object.entries(steps).map(([name, x]) => [name, open(x)])) : steps, whole = tables && free ? openTables(tables) : tables;
    return t.check(name, inputs, { value, exact: !free && ends(Q(value)), lines: false, test: (r) => stepsDiffer(r, lines) || (whole ? tablesDiffer(r, whole) : "") || (test ? test(r) : "") || lineDiffers(r, inputs.round) });
  };
  /** Money of a usual size, now and then 0, tiny, or with many decimals. */
  const purse = (top = 100000, zero = false) => {
    const how = t.pick(1, 20);
    if (how === 1 && zero) return "0";
    const x = how === 2 ? t.decimal("0.01", 2, 4) : how < 11 ? String(t.pick(1, top)) : t.decimal(1, top, t.pick(1, how > 17 ? 5 : 2));
    return Q(x).sign ? x : "1";
  };
  /** A rate in percent: often of a usual size, sometimes 0, sometimes below it, sometimes very high. */
  const rate = (low = 0, high = 24) => {
    const how = t.pick(1, 20);
    return how <= 2 && low <= 0 ? "0" : how === 3 && high > 12 ? t.decimal(high, high * 4, 1) : how < 9 ? String(t.pick(Math.ceil(low), high)) : t.decimal(low, high, t.pick(1, 3));
  };
  const maybe = (percent, make) => (t.chance(percent) ? make() : undefined);
  /** Names that are all different. */
  const names = (n, words) => Array.from({ length: n }, (_, i) => `${words[i % words.length]}${i >= words.length ? ` ${i}` : ""}`);
  return { checkWhole, purse, rate, maybe, names, split: () => t.one(["divided", "root"]), every: () => t.one([undefined, undefined, ...Object.keys(PERIODS)]) };
}
