// What the proofs of everyday money share (everyday.mjs and life_plans.mjs): numbers with 60 decimals that walk quickly through
// thousands of months, the rate of a period, and the numbers that people have in their purse. It is no proof itself.
//
//   const { purse, rnd } = purseTools(t);
import { Q, R } from "./kit.mjs";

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

export function purseTools(t) {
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
  return { purse, rate, maybe, names, split: () => t.one(["divided", "root"]), every: () => t.one([undefined, undefined, ...Object.keys(PERIODS)]) };
}
