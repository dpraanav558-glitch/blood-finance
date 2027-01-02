// Claim: returns, volatility and the other measures of risk, and portfolios (version 0.5) give the numbers of their
// definitions, refuse what would mislead, and every printed line gives its result again.
//
// How the right values are worked out, from the specification alone, with fractions of whole numbers (BigInt):
//   sums            averages, squares, products and weights are exact fractions. Nothing is rounded on the way.
//   roots           a root is taken once, at the end, and is exact when there is one and has 80 decimals otherwise:
//                   the volatility of a year is the root of (variance x periods), not a product of two roots.
//   drawdown        every pair of places is tried, and the deepest fall is taken.
//   rounding        only the money of rebalance, in all seven ways. What lies behind the 21st digit is cut first, as the
//                   guide of the library says.
// A number of the reply may differ from the fraction by what a cut after 15 places can do, and by 1 in 10^10 of itself.
// A rounded number must be exactly right. Each printed formula is typed into calculator.mjs and must give the printed
// result, within one unit of the last place. In lines with squares and products of differences, 10^-18 is noise.
// Formulas in words are counted by name and listed.
// A refusal for lack of digits is accepted only outside the limits that the library names: returns more than 10^7
// apart or differences of next to nothing (their squares add up to less than 10^-16), a volatility below 10^-8, and a
// growth above 10^12 in yearly_return and time_weighted. Where almost nothing is left, a refusal is expected, and only
// there: see almostNothing below.
//
// Cross-checks need no formula: the weights add up to 100; all trades together are the new money; a market has a beta of
// 1 to itself; prices turned into returns and chained again give the last price by the first.
//
//   node risk.mjs             the same cases for everybody
//   node risk.mjs 7           other cases
//   node risk.mjs --spoil     changes a digit in every 50th reply, and must find all of these
import { call } from "./lab.mjs";
import { evaluate, parse } from "./calculator.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];

// Fractions [top, bottom] with bottom > 0. ------------------------------------------------------------------------
const abs = (x) => (x < 0n ? -x : x);
const bits = (x) => abs(x).toString(2).length;
const frac = (top, bottom = 1n) => {
  if (bottom < 0n) [top, bottom] = [-top, -bottom];
  if (top === 0n) return [0n, 1n];
  if (bits(bottom) > 1500) {
    const cut = BigInt(Math.max(0, Math.min(bits(top), bits(bottom)) - 500));
    [top, bottom] = [top >> cut, bottom >> cut];
  }
  return [top, bottom];
};
const F = (text) => frac(BigInt(String(text).replace(".", "")), 10n ** BigInt((String(text).split(".")[1] ?? "").length));
const add = ([a, b], [c, d]) => (b === d ? frac(a + c, b) : b % d === 0n ? frac(a + c * (b / d), b)
  : d % b === 0n ? frac(a * (d / b) + c, d) : frac(a * d + c * b, b * d));
const sub = (x, [c, d]) => add(x, [-c, d]);
const mul = ([a, b], [c, d]) => frac(a * c, b * d);
const div = ([a, b], [c, d]) => frac(a * d, b * c);
const sign = ([a]) => (a > 0n ? 1 : a < 0n ? -1 : 0);
const cmp = (x, y) => sign(sub(x, y));
const size = ([a, b]) => [abs(a), b];
const ZERO = [0n, 1n], ONE = [1n, 1n], HUNDRED = [100n, 1n];
const E = (power) => (power < 0 ? [1n, 10n ** BigInt(-power)] : [10n ** BigInt(power), 1n]);
function power(x, times) {
  let result = ONE;
  for (let n = times, square = x; n > 0; n >>= 1) {
    if (n & 1) result = mul(result, square);
    if (n > 1) square = mul(square, square);
  }
  return result;
}
/** The largest whole number whose n-th power is not above x. */
function wholeRoot(x, n) {
  if (x < 2n || n === 1) return x;
  const count = BigInt(n), long = bits(x), low = Math.max(0, long - 53);
  const log = (Math.log2(Number(x >> BigInt(low))) + low) / n, whole = Math.floor(log);
  let guess = BigInt(Math.ceil(2 ** (log - whole) * 2 ** 52));
  guess = (whole >= 52 ? guess << BigInt(whole - 52) : guess >> BigInt(52 - whole)) + 1n;
  const newton = (g) => ((count - 1n) * g + x / g ** (count - 1n)) / count;
  guess = newton(guess);
  for (let next = newton(guess); next < guess; next = newton(guess)) guess = next;
  return guess;
}
const roots = new Map();
/** The n-th root of a fraction above 0: exact when there is one, and with 80 decimals otherwise. */
function root([top, bottom], n) {
  if (n === 1) return [top, bottom];
  const key = `${top}/${bottom}/${n}`;
  if (!roots.has(key)) {
    let [a, b] = [top, bottom];
    while (b) [a, b] = [b, a % b];
    const t = top / a, u = bottom / a, x = wholeRoot(t, n), y = wholeRoot(u, n);
    roots.set(key, x ** BigInt(n) === t && y ** BigInt(n) === u ? [x, y]
      : [wholeRoot(t * 10n ** BigInt(80 * n) / u, n), 10n ** 80n]);
  }
  return roots.get(key);
}
/** A fraction with this many places, half away from 0. */
function fixed([top, bottom], places) {
  const all = abs(top) * 10n ** BigInt(places), n = all / bottom + (2n * (all % bottom) >= bottom ? 1n : 0n);
  const digits = String(n).padStart(places + 1, "0"), at = digits.length - places;
  return `${top < 0n && n ? "-" : ""}${digits.slice(0, at)}.${digits.slice(at)}`.replace(/\.$/, "");
}
const show = (x) => { const text = fixed(x, 20); return text.includes(".") ? text.replace(/\.?0+$/, "") : text; };
const WAYS = [..."ehztacf"]; // half to even, half up, half down, cut off, away from 0, up, down
const rounding = () => ({ places: one([2, 2, 2, 0, 1, 3, 4, 6]), way: one(WAYS) });
const word = ({ places, way }) => `${places}${way}`;
function roundedAs([top, bottom], { places, way }) {
  const unit = 10n ** BigInt(places), all = abs(top) * unit, whole = all / bottom, rest = all % bottom, twice = 2n * rest;
  const up = { e: twice > bottom || twice === bottom && whole % 2n === 1n, h: twice >= bottom, z: twice > bottom,
    t: false, a: rest > 0n, c: rest > 0n && top > 0n, f: rest > 0n && top < 0n }[way];
  return [(top < 0n ? -1n : 1n) * (up ? whole + 1n : whole), unit];
}
/** A fraction rounded to places, as a fraction. First it is cut to 21 digits (up to 23 when the places need them),
 *  because the guide of the library says that what lies behind them is noise: 0.204949999999999999999 is an exact half
 *  then. */
function rounded(exact, { places, way }) {
  const long = String(abs(exact[0]) / exact[1]).length, more = long + places <= 19 ? 21 - long : long + places <= 23 ? 24 - long : 0;
  return roundedAs(more ? roundedAs(exact, { places: more, way: "h" }) : exact, { places, way });
}

// Checking a reply. ---------------------------------------------------------------------------------------------
const cases = {}, wordsSeen = {};
let total = 0, replies = 0, wrong = 0, spoiled = 0, found = 0, lines = 0, either = 0;

/** Is the text this fraction? A cut after 15 places and 28 digits of a Decimal are allowed for, not more. */
function near(text, [top, bottom]) {
  if (!/^-?\d+(\.\d+)?$/.test(String(text))) return false;
  const [a, b] = F(text), off = abs(a * bottom - top * b), whole = b * bottom;
  return off * 10n ** 15n <= whole || off * 10n ** 10n <= abs(top) * b;
}
const digits = (text) => String(text).replace(/\D/g, "").length;
/** Exactly this number? For what is rounded. With 18 digits and more the last one may be one off: "always up" cannot see
 *  what lies behind the 21st digit. A gain is the difference of two long numbers: there `whole`, the larger of them, says
 *  where the noise begins. */
function same(text, [top, bottom], whole) {
  if (!/^-?\d+(\.\d+)?$/.test(String(text))) return false;
  const [a, b] = F(text), off = abs(a * bottom - top * b);
  return off === 0n || b > 1n && digits(text) >= 18 && off <= bottom
    || whole !== undefined && off * 10n ** 20n * whole[1] <= abs(whole[0]) * b * bottom;
}
/** How far `off`, with `bottom` under it, may be from `size`: one unit of the last place, or of place `least` when fewer
 *  are printed. Lines with more than 6 places are long inputs of later lines; there 1 in 10^11 of the number is enough.
 *  What lies behind the 20th digit counts as noise in the library. */
function within(off, bottom, whole, shown, least) {
  const printed = shown.split(".")[1]?.length ?? 0;
  return off * 10n ** BigInt(Math.max(least, printed)) <= bottom || printed > 6 && off * 10n ** 11n <= whole
    || off * 10n ** 20n <= whole;
}
const noted = (name) => {
  const key = name.replace(/^(return|difference|stretch) \d+$/, "$1 k").replace(/^weight of .*/, "weight");
  wordsSeen[key] = (wordsSeen[key] ?? 0) + 1;
};
/** The printed formula again: the fault in words, or "". Formulas in words are counted by name. */
function recalculated(step, mayBeWords, least, loose, noise) {
  const shown = String(step.shown).replace(/%$/, "");
  let value;
  try { value = evaluate(step.formula); } catch (error) {
    if (!error.message.startsWith("words")) return `${step.name}: ${step.formula}: ${error.message}`;
    noted(step.name);
    return mayBeWords ? "" : `${step.name}: "${step.formula}" are words where a formula belongs`;
  }
  lines += 1;
  let printed;
  try { printed = parse(shown); } catch { return `${step.name}: "${step.shown}" is not a number`; }
  const off = abs(value - printed);
  if (within(off, 10n ** 60n, abs(printed), shown, least) || loose && off * 10n ** 11n <= abs(printed)) return "";
  // Squares and products of differences: below 10^-18 they are what the last digits of the average leave.
  if (noise && off <= (noise === true ? 10n ** 42n : noise[0] * 10n ** 60n / noise[1])) return "";
  return `${step.name}: ${step.formula} is not ${step.shown}`;
}
/** One expected line. `places` is how many it may have at least, or "exact". */
const line = (name, value, places = 6, more = {}) => ({ name, value, places, ...more });
/** The steps of a reply against the expected ones. An optional line may be left out. */
function stepsFault(steps, right) {
  let j = 0;
  for (const step of steps) {
    while (j < right.length && right[j].name !== step.name && right[j].optional) j += 1;
    const want = right[j];
    j += 1;
    if (!want || want.name !== step.name) break;
    const values = [want.value, ...(want.also ?? [])], shown = String(step.shown).replace(/%$/, "");
    if (want.percent !== "either" && /%$/.test(step.shown) !== Boolean(want.percent)) return `${step.name}: "${step.shown}" ${want.percent ? "lacks" : "has"} a %`;
    if (!/^-?\d+(\.\d+)?$/.test(shown)) return `${step.name}: "${step.shown}" is not a number`;
    const exact = want.places === "exact", [a, b] = F(shown);
    // An exact 0 that comes out of averages and ratios may be left as next to nothing.
    if (want.noise && !want.slack && !sign(want.value)) want.slack = E(-12);
    // Numbers above 100,000 cannot always give six places again: 1 in 10^11 of them is enough. And what is 0 but for
    // noise, such as the alpha of a market against itself, may be printed as 10^-27.
    const big = !exact && cmp(size(want.value), E(5)) > 0;
    const close = (v) => !exact && (want.slack && cmp(size(sub([a, b], v)), want.slack) <= 0 || want.noise && cmp(size(sub([a, b], v)), E(-18)) <= 0 || big && cmp(size(sub([a, b], v)), mul(size(v), E(-11))) <= 0);
    const whole = want.whole;
    const slack = (v) => want.slack && cmp(size(sub(F(step.value), v)), want.slack) <= 0;
    if (!values.some((v) => slack(v) || (want.zero ? nothing(step.value, want.zero) : exact ? same(step.value, v, whole) : near(step.value, v)))) return `${step.name} has the value ${step.value}, not ${show(want.value)}`;
    if (!values.some((v) => { const [c, d] = v; return close(v) || (want.zero ? nothing(shown, want.zero) || within(abs(a * d - c * b), b * d, abs(c) * b, shown, want.places) : exact ? same(shown, v, whole) : within(abs(a * d - c * b), b * d, abs(c) * b, shown, want.places)); })) {
      return `${step.name} shows ${step.shown}, not ${show(want.value)}`;
    }
    const [c, d] = want.value;
    // A money line before its rounding may well say 0: it shows only what the rounding needs.
    if (!exact && !a && !want.money && abs(c) * 10n ** 12n > d) return `${step.name} shows 0 for a number that is not 0`;
    const fault = want.own ? want.own(step) : recalculated(step, want.words, exact ? want.least ?? 6 : want.places, want.loose || big, want.slack ?? want.noise);
    if (fault) return fault;
    if (want.note && !want.note.test(step.note)) return `${step.name}: the remark "${step.note}" does not say it`;
  }
  const missing = right.slice(j).filter((x) => !x.optional);
  const names = steps.map((x) => x.name).join(", ");
  if (missing.length || steps.some((s) => !right.some((w) => w.name === s.name)) || j > right.length) {
    return `the steps are ${names}, not ${right.map((x) => x.name).join(", ")}`;
  }
  return "";
}
const plain = (text) => String(text).replace(/(\d),(?=\d)/g, "$1");
/** Does the text show every line with its result? Long lists of steps are cut in the middle. */
function textFault(text, steps) {
  const all = plain(text), shownOnes = steps.length > 40 ? [...steps.slice(0, 20), ...steps.slice(-10)] : steps;
  const missing = shownOnes.find((s) => !all.includes(`= ${plain(s.shown)}`) || !all.includes(s.name));
  return missing ? `the text has no line "${missing.name} = ${missing.shown}"` : "";
}
/** A Worked, as every reply has one. */
function worked(reply, right) {
  const json = reply.json;
  const ok = right.zero ? nothing(json.value, right.zero) : right.exact ? same(json.value, right.value) : near(json.value, right.value);
  if (!ok) return `the value is ${json.value}, not ${show(right.value)}`;
  return stepsFault(json.steps, right.steps) || textFault(reply.text, json.steps)
    || (right.remark && !right.remark(json.steps.map((s) => s.note).join(" ")) ? "a remark is missing" : "");
}
/** Next to nothing: where the exact answer is 0 and the way to it takes a root of what the last digits leave. */
const nothing = (text, at) => /^-?\d+(\.\d+)?$/.test(String(text)) && cmp(size(sub(F(text), at.value)), at.by) <= 0;
/** The line of a holding in rebalance shows rounded money, and its formula the money before: they may be as far apart
 *  as the rounding goes, and for the largest target as far as all roundings together. */
const nearRounding = (units) => (step) => {
  let value;
  try { value = evaluate(step.formula); } catch (error) {
    noted("a holding");
    return error.message.startsWith("words") ? "" : `${step.name}: ${step.formula}: ${error.message}`;
  }
  lines += 1;
  return abs(value - parse(step.shown)) <= units ? "" : `${step.name}: ${step.formula} is not ${step.shown}`;
};
/** The share of least_risk when it was kept between 0 and 100: the line shows 0 or 100, and its remark the share that
 *  the formula gives. */
const keptShare = (raw) => (step) => {
  const noted_ = (step.note.replace(/(\d),(?=\d)/g, "$1").match(/-?\d+(\.\d+)?/g) ?? []).some((x) => cmp(size(sub(F(x), raw)), E(-4)) <= 0);
  if (!noted_) return `the remark "${step.note}" does not have the share of ${show(raw)}`;
  let value;
  try { value = evaluate(step.formula); } catch (error) {
    noted(step.name);
    return error.message.startsWith("words") ? "" : `${step.name}: ${step.formula}: ${error.message}`;
  }
  lines += 1;
  const close = (x) => abs(value - x) <= 10n ** 54n;
  return close(parse(step.shown.replace(/%$/, ""))) || close(raw[0] * 10n ** 60n / raw[1]) ? "" : `${step.name}: ${step.formula} is not ${step.shown}`;
};
/** Another first digit: this is what --spoil does. */
const other = (text) => (/[1-9]/.test(text) ? String(text).replace(/[1-9]/, (x) => (Number(x) % 9) + 1) : "1");
function spoil(reply) {
  if (reply.error) return { json: { value: "1", steps: [], trades: [] }, text: "", value: "1", values: ["1"] };
  const copy = structuredClone(reply), json = copy.json, which = spoiled % 3;
  if (copy.values) copy.values[total % copy.values.length] = other(copy.values[total % copy.values.length]);
  else if (json.trades) {
    const trade = json.trades[total % json.trades.length];
    if (which === 0) trade.trade = other(trade.trade);
    else if (which === 1) trade.wanted = other(trade.wanted);
    else json.steps.at(-1).shown = other(json.steps.at(-1).shown);
  } else if (which === 1 && json.steps.length) json.steps.at(-1).shown = json.steps.at(-1).shown.replace(/^-?/, "$&9");
  else if (which === 2 && copy.beta !== undefined) copy.alpha = other(copy.alpha);
  else if (which === 2 && copy.peak !== undefined) copy.low = Number(copy.low) + 1;
  else if (which === 2 && copy.weights) copy.weights[0] = other(copy.weights[0]);
  else json.value = other(json.value);
  return copy;
}
/** Sends a request and judges the reply. `right` is { refused } or an answer; with `either`, both may be. */
function check(kind, request, right, judge = worked) {
  let reply = call(request);
  const given = reply;
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  replies += 1;
  if (right.either) either += 1;
  const changed = SPOIL && replies % 50 === 0;
  if (changed) { reply = spoil(reply); spoiled += 1; }
  let fault;
  try {
    if (reply.trap) fault = `the program stopped: ${reply.trap}`;
    else if (reply.error !== undefined) {
      fault = /division by (zero|0)/i.test(reply.error) ? "refused only as a division by zero"
        : right.refused || right.either ? "" : `refused: ${reply.error}`;
    } else fault = right.refused ? `it was not refused; expected a reason about "${right.refused}"` : judge(reply, right);
  } catch (error) { fault = `the reply cannot be read: ${error.message}`; }
  if (!fault) return changed ? null : given;
  wrong += 1;
  found += changed;
  if (wrong - found <= 5 && (!SPOIL || !changed)) console.log(`WRONG   ${request}\n  ${fault}`);
  return null;
}
/** A cross-check between replies. */
function cross(kind, ok, what) {
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  if (ok) return;
  wrong += 1;
  if (wrong - found <= 5) console.log(`WRONG   ${kind}: ${what}`);
}
const refused = (why) => ({ refused: why });
const style = () => one(["P", "I", "W"]);
const ask = (kind, args, right, judge, label = kind) =>
  check(right.refused ? `${label}, to refuse` : label, `${style()}|${kind}|${args.join("|")}`, right, judge);
/** `good` cases from `make`, then every bad value of every argument on its own. */
function run(kind, compute, make, bad, judge, good = 220) {
  for (let done = 0, tries = 0; done < good && tries < good * 30; tries += 1) {
    const args = make(), right = compute(...args);
    if (right.refused || right.unseen) continue;
    ask(kind, args, right, judge);
    done += 1;
  }
  bad.forEach(([at, values]) => values.forEach((value) => {
    for (let n = 0; n < 2; n += 1) {
      const args = make();
      args[at] = value;
      ask(kind, args, compute(...args), judge);
    }
  }));
}

// Random inputs. ------------------------------------------------------------------------------------------------
const cents = (n) => `${n < 0 ? "-" : ""}${Math.floor(Math.abs(n) / 100)}.${String(Math.abs(n) % 100).padStart(2, "0")}`;
const positive = () => one([() => `${pick(1, 100000)}`, () => cents(pick(1, 1e8)), () => `${pick(1, 5000)}00`, () => cents(pick(1, 99)),
  () => `${pick(1, 100)}.${String(pick(1, 99999)).padStart(5, "0")}`, () => `${pick(1, 9000)}000000000`, () => cents(pick(1e8, 2e9))])();
const nonNegative = () => (pick(0, 5) === 0 ? "0" : positive());
const list = (n, make) => Array.from({ length: n }, (_, k) => make(k));
const join = (x) => x.join(" ");
const split_ = (text) => (text === "" ? [] : text.split(" ")).map(F);
const length = () => one([2, 3, 4, 5, 6, 12, pick(2, 12), pick(2, 12), pick(2, 12), pick(13, 60)]);
const single = () => one([() => `${pick(-20, 20)}`, () => cents(pick(-3000, 3000)), () => cents(pick(-500, 500))])();
const KINDS = [single, single, single, () => `${pick(-20, 20)}`, () => one(["0", "-99.99", "250", "-99", "900", "0.000001"]),
  () => `${one(["", "-"])}0.00${pick(1, 999)}`, () => one(["-1", "1", "2"])];
/** A list of returns: of one kind, now and then all the same or nearly so. */
function returns(n = length()) {
  const way = pick(0, 19);
  if (way === 0) { const x = single(); return join(list(n, () => x)); }
  if (way === 1) { const x = `${pick(1, 9)}`; return join(list(n, () => `${x}.000000${pick(0, 9)}`)); }
  const make = one(KINDS);
  return join(list(n, make));
}
const A_YEAR = () => one(["12", "12", "52", "252", "1", "4", `${pick(1, 366)}`]);
const SPREAD = () => one(["sample", "population"]);
const SPLIT = () => one(["divided", "root"]);
const freeRate = () => one(["0", "6", "5.25", "12", "0.01", "-2", "25", cents(pick(-500, 2000))]);
const BAD_RETURNS = ["-100", "5 -101", "1 2 -100.01"], BAD_A_YEAR = ["0", "367"];
const badReturns = (x) => split_(x).some((r) => cmp(r, [-100n, 1n]) <= 0) || split_(x).length > 10000;
const badYear = (a) => Number(a) < 1 || Number(a) > 366;

const sum = (x) => x.reduce(add, ZERO);
const N = (x) => [BigInt(x), 1n];
const meanOf = (x) => div(sum(x), N(x.length));
const sq = (x) => mul(x, x);
/** The root of a fraction that is 0 or more. */
const sqrt = (x) => (sign(x) ? root(x, 2) : ZERO);
/** The root of `square`, with the sign of `like`. */
const signedRoot = (like, square) => (sign(like) < 0 ? sub(ZERO, sqrt(square)) : sqrt(square));
const HUGE = E(28), LARGE = E(21);
/** An answer outside the limits of the library: a refusal is accepted, and no random case is made of it. */
function beyond(answer, outside) {
  if (outside && !answer.refused) { answer.either = true; answer.unseen = true; }
  return answer;
}
/** Too large for 28 digits: refused. */
function fits(answer, values) {
  const most = values.map(size).reduce((a, b) => (cmp(a, b) > 0 ? a : b), ZERO);
  if (cmp(most, mul(HUGE, [8n, 1n])) > 0) return refused("28 digits");
  return beyond(answer, cmp(most, LARGE) > 0);
}
/** When almost nothing is left, the library refuses: a running product of the growth factors below 10^-10, and in
 *  yearly_return a yearly growth below 10^-20. Within 1 in 10^9 of a limit either answer is accepted. A growth of
 *  exactly 0 is a loss of everything, and that is an answer. */
function almostNothing(answer, limits) {
  const margin = [1000000001n, 1000000000n];
  if (limits.some(([growth, limit]) => sign(growth) > 0 && cmp(mul(growth, margin), limit) < 0)) return refused("28 digits");
  if (limits.some(([growth, limit]) => sign(growth) > 0 && cmp(growth, mul(limit, margin)) < 0)) answer.either = answer.unseen = true;
  return answer;
}
/** Every product on the way through the list. */
const running = (factors) => factors.reduce((all, f) => [...all, mul(all.at(-1) ?? ONE, f)], []);
/** Returns more than 10^7 apart, or differences of next to nothing. */
const apart = (x) => x.length > 0 && cmp(sub(x.reduce((a, b) => (cmp(a, b) > 0 ? a : b)), x.reduce((a, b) => (cmp(a, b) < 0 ? a : b))), E(7)) > 0;
const tinySum = (total_) => sign(total_) > 0 && cmp(total_, E(-16)) < 0;
const tinyRoot = (square) => sign(square) > 0 && cmp(square, E(-16)) < 0;
const pct = (name, value, more = {}) => line(name, value, 6, { percent: true, ...more });
/** A sum or a product of more than 12 numbers may be named in words, as the specification allows for the sum. */
const long = (n) => ({ words: n > 12 });
/** A square or a product of differences, or a sum of them. */
const diff = (name, value) => line(name, value, 6, { noise: true });
const result = (steps, more = {}) => ({ value: steps.at(-1).value, steps, ...more });

// 1. Returns from prices, their average, and the return of a year. --------------------------------------------------
function returnsOf(prices) {
  const p = split_(prices);
  if (p.length < 2 || p.length > 10000 || p.some((x) => sign(x) <= 0)) return refused("price");
  const values = p.slice(1).map((x, k) => sub(mul(div(x, p[k]), HUNDRED), HUNDRED));
  return fits({ values }, values);
}
const valuesJudge = (reply, right) => (reply.values.length !== right.values.length ? `${reply.values.length} returns`
  : right.values.map((x, k) => (near(reply.values[k], x) ? "" : `return ${k + 1} is ${reply.values[k]}, not ${show(x)}`)).find(Boolean) ?? "");
const prices = (n = length()) => { const make = one([() => cents(pick(1, 100000)), () => `${pick(1, 500)}`, () => cents(pick(9000, 11000)), positive]); return join(list(n, make)); };
run("returns_of", returnsOf, () => [prices()], [[0, ["", "100", "100 0", "0 100", "100 -1"]]], valuesJudge);
for (const args of [["100 100"], ["0.01 9000000000000"], ["9000000000000 0.01"], [join(list(10000, (k) => `${100 + (k % 7)}`))]]) {
  ask("returns_of", args, returnsOf(...args), valuesJudge, "returns_of at a limit");
}

function averageReturn(text) {
  const x = split_(text);
  if (!x.length || badReturns(text)) return refused("-100");
  const total_ = sum(x), value = meanOf(x);
  return fits(result([line("sum", total_, 6, { percent: "either", words: x.length > 12 }), pct("average return", value)]), [total_]);
}
run("average_return", averageReturn, () => [returns(pick(0, 5) ? length() : 1)], [[0, ["", ...BAD_RETURNS]]], worked);
for (const args of [["1 -1"], ["0.1 0.1 0.1"], ["-99.9999999999999999"], [join(list(12, () => "-1"))], [join(list(13, () => "-1"))],
  [join(list(10000, (k) => `${(k % 5) - 2}`))], [join(list(10001, () => "1"))]]) ask("average_return", args, averageReturn(...args), worked, "average_return at a limit");

function yearlyReturn(text, aYear) {
  const x = split_(text), a = Number(aYear);
  if (!x.length || badReturns(text) || badYear(aYear)) return refused("-100");
  const growth = x.reduce((all, r) => mul(all, add(ONE, div(r, HUNDRED))), ONE);
  const grown = power(root(growth, x.length), a), value = mul(sub(grown, ONE), HUNDRED);
  // A yearly return above 100,000% cannot always give six places again; there 1 in 10^11 of it is enough.
  const answer = result([line("growth in all", growth, 6, long(x.length)), pct("yearly return", value, { loose: cmp(size(value), E(5)) > 0 })]);
  const products = running(x.map((r) => add(ONE, div(r, HUNDRED)))).map((p) => [p, E(-10)]);
  return almostNothing(beyond(answer, cmp(growth, E(12)) > 0 || cmp(grown, E(12)) > 0), [...products, [grown, E(-20)]]);
}
/** A loss of almost everything is not a loss of everything. */
const notAll = (reply, right) => worked(reply, right) || ([reply.json.value, reply.json.steps.at(-1).shown.replace("%", "")].includes("-100")
  && cmp(right.value, [-100n, 1n]) ? `-100, not ${show(right.value)}` : "");
run("yearly_return", yearlyReturn, () => [returns(pick(0, 5) ? length() : 1), A_YEAR()], [[0, ["", ...BAD_RETURNS]], [1, BAD_A_YEAR]], notAll);
for (const args of [["25", "12"], [join(list(24, (k) => (k ? "0" : "25"))), "12"], ["0", "366"], ["21", "2"], ["-19", "2"], ["100", "39"],
  ["100", "366"], ["50 50 50", "252"], [join(list(60, () => "-99")), "12"], ["-99.99", "366"],
  [join(list(10000, (k) => (k % 2 ? "1" : "-1"))), "12"], ["7", "1"], ["-99.99", "4"], ["-99.99", "5"], ["-99.99", "6"], ["-99", "12"], ["-99.99999999", "1"], ["-99.999999999", "1"],
  ["-99 -99 -99 -99 -99", "1"], ["-99 -99 -99 -99 -99 -99", "1"], ["-99.999999 -99 9900", "1"], ["-99 -99 -99 -99 -99 -99", "12"],
  [join([...list(6, () => "-99"), ...list(6, () => "9900")]), "12"]]) ask("yearly_return", args, yearlyReturn(...args), notAll, "yearly_return at a limit");

// 2. Volatility, downside risk and the ratios of return to risk. ------------------------------------------------------
/** Average, squares and variance of a list of fractions. */
function spreadOf(x, spread) {
  const average = meanOf(x), squares = x.map((r) => sq(sub(r, average))), total_ = sum(squares);
  return { average, squares, total: total_, variance: div(total_, N(x.length - (spread === "sample" ? 1 : 0))) };
}
function volatilityLines(x, aYear, spread, name, first) {
  const { average, squares, total: total_, variance } = spreadOf(x, spread), a = Number(aYear);
  const period = sqrt(variance), year = sqrt(mul(variance, N(a)));
  const steps = [pct(first, average), ...squares.map((v, k) => diff(`${name} ${k + 1}`, v)), { ...diff("sum of squares", total_), ...long(x.length) },
    diff("variance", variance), pct("volatility a period", period), ...(a > 1 ? [pct("volatility a year", year)] : [])];
  // All the same: 0, up to what the last digits of the average leave.
  const none = sign(variance) ? {} : { zero: { value: ZERO, by: E(-9) } };
  if (!sign(variance)) for (const step of steps.slice(a > 1 ? -2 : -1)) Object.assign(step, none);
  return beyond(result(steps, none), apart(x) || tinySum(total_) || tinyRoot(variance));
}
function volatility(text, aYear, spread) {
  const x = split_(text);
  if (x.length < (spread === "sample" ? 2 : 1) || x.length > 10000 || badReturns(text) || badYear(aYear)) return refused("at least");
  return volatilityLines(x, aYear, spread, "return", "average");
}
run("volatility", volatility, () => [returns(), A_YEAR(), SPREAD()], [[0, ["", "5", ...BAD_RETURNS]], [1, BAD_A_YEAR]], worked);
for (const args of [["5", "12", "population"], ["0.1 0.1 0.1", "12", "sample"], ["7 7 7 7 7 7 7", "252", "population"], ["1 3", "1", "sample"],
  ["1 3", "4", "population"], ["-99.99 100000", "366", "sample"], [join(list(10000, (k) => `${k % 3}`)), "12", "sample"],
  [join(list(10001, (k) => `${k % 3}`)), "12", "sample"], ["1.000000000000001 1.000000000000002", "12", "sample"],
  ["1.0000001 1.0000002", "12", "population"]]) {
  ask("volatility", args, volatility(...args), worked, "volatility at a limit");
}

const belowOf = (x, target) => x.map((r, k) => [k + 1, sub(r, target)]).filter(([, d]) => sign(d) < 0);
function downsideRisk(text, target, aYear) {
  const x = split_(text), a = Number(aYear);
  if (!x.length || x.length > 10000 || badReturns(text) || badYear(aYear)) return refused("at least");
  const below = belowOf(x, F(target)), total_ = sum(below.map(([, d]) => sq(d))), mean = div(total_, N(x.length));
  const period = sqrt(mean), year = sqrt(mul(mean, N(a)));
  // With none below, the lines before the last may be left out, and a remark says why the answer is 0.
  const none = below.length ? {} : { optional: true };
  const steps = [...below.map(([k, d]) => diff(`return ${k}`, sq(d))), { ...diff("sum of squares", total_), ...long(below.length), ...none },
    pct("downside a period", period, none), pct("downside a year", year)];
  return beyond({ value: year, steps, ...(below.length ? {} : { remark: (notes) => /below/i.test(notes) }) }, tinySum(total_) || tinyRoot(mean));
}
const target = () => one(["0", "0", "1", "-2", "0.5", cents(pick(-1000, 1000))]);
run("downside_risk", downsideRisk, () => [returns(pick(0, 5) ? length() : 1), target(), A_YEAR()], [[0, ["", ...BAD_RETURNS]], [2, BAD_A_YEAR]], worked);
for (const args of [["1 2 3", "0", "12"], ["1 2 3", "1", "12"], ["1 2 3", "1.000001", "12"], ["-5", "0", "1"], ["0 0", "0", "52"],
  ["5 -5", "100", "12"], [join(list(10001, () => "-1")), "0", "12"]]) ask("downside_risk", args, downsideRisk(...args), worked, "downside_risk at a limit");

/** The rate without risk for one period, in percent, or nothing when the yearly rate has no meaning. */
function periodRate(percent, aYear, how) {
  const a = Number(aYear);
  if (how === "root") return cmp(F(percent), [-100n, 1n]) > 0 ? mul(sub(root(add(ONE, div(F(percent), HUNDRED)), a), ONE), HUNDRED) : null;
  const f = div(F(percent), N(a));
  return cmp(f, [-100n, 1n]) > 0 ? f : null;
}
const ratioLine = (name, value) => line(name, value, 6, { loose: cmp(size(value), E(5)) > 0 });
function sharpe(text, riskFree, aYear, how, spread) {
  const x = split_(text);
  if (x.length < (spread === "sample" ? 2 : 1) || x.length > 10000 || badReturns(text) || badYear(aYear)) return refused("at least");
  const f = periodRate(riskFree, aYear, how), { average, variance, total: total_ } = spreadOf(x, spread);
  if (!f) return refused("-100");
  if (!sign(variance)) return refused("the returns never change, so there is no risk to compare with");
  const more = sub(average, f), value = signedRoot(more, div(mul(sq(more), N(Number(aYear))), variance));
  const answer = fits(result([pct("average", average), pct("without risk", f), pct("more than without risk", more, { noise: true }),
    pct("volatility a period", sqrt(variance), { words: true }), ratioLine("Sharpe ratio", value)]), [value]);
  return beyond(answer, apart(x) || tinySum(total_) || tinyRoot(variance));
}
run("sharpe", sharpe, () => [returns(), freeRate(), A_YEAR(), SPLIT(), SPREAD()],
  [[0, ["", "5", "3 3 3", "0.1 0.1 0.1", ...BAD_RETURNS]], [1, ["-100000"]], [2, BAD_A_YEAR]], worked);
for (const args of [["1 2 -1 3", "6", "12", "divided", "sample"], ["1 2 -1 3", "12.682503013196972", "12", "root", "sample"],
  ["1 3", "24", "12", "divided", "population"], ["5", "0", "12", "divided", "population"], ["2 4", "-100", "1", "root", "sample"]]) {
  ask("sharpe", args, sharpe(...args), worked, "sharpe at a limit");
}

function sortino(text, riskFree, aYear, how) {
  const x = split_(text);
  if (!x.length || x.length > 10000 || badReturns(text) || badYear(aYear)) return refused("at least");
  const f = periodRate(riskFree, aYear, how);
  if (!f) return refused("-100");
  const below = belowOf(x, f), total_ = sum(below.map(([, d]) => sq(d))), mean = div(total_, N(x.length));
  if (!below.length) return refused("below");
  const average = meanOf(x), more = sub(average, f), value = signedRoot(more, div(mul(sq(more), N(Number(aYear))), mean));
  const answer = fits(result([pct("average", average), pct("without risk", f), pct("more than without risk", more, { noise: true }),
    pct("downside a period", sqrt(mean), { words: true }), ratioLine("Sortino ratio", value)]), [value]);
  return beyond(answer, tinySum(total_) || tinyRoot(mean));
}
run("sortino", sortino, () => [returns(pick(0, 5) ? length() : 1), freeRate(), A_YEAR(), SPLIT()],
  [[0, ["", "50", "30 40", ...BAD_RETURNS]], [1, ["-100000"]], [2, BAD_A_YEAR]], worked);
for (const args of [["1 2 3", "12", "12", "divided"], ["0.99 2 3", "12", "12", "divided"], ["-1", "0", "12", "divided"]]) {
  ask("sortino", args, sortino(...args), worked, "sortino at a limit");
}

// 3. Two lists: correlation, tracking error and market risk. ------------------------------------------------------------
/** Sums of the products of the differences from the averages. */
function together(x, y) {
  const ax = meanOf(x), ay = meanOf(y), dx = x.map((v) => sub(v, ax)), dy = y.map((v) => sub(v, ay));
  return { ax, ay, xy: sum(dx.map((v, k) => mul(v, dy[k]))), xx: sum(dx.map(sq)), yy: sum(dy.map(sq)) };
}
const correlationOf = ({ xy, xx, yy }) => signedRoot(xy, div(sq(xy), mul(xx, yy)));
/** A second list of the same length: its own, or the first one moved, or turned and halved. */
function partner(a) {
  const x = a.split(" "), way = pick(0, 11);
  if (way === 0) return a;
  if (way === 1) return join(x.map((v) => show(add(F(v), [2n, 1n]))));
  if (way === 2) return join(x.map((v) => { const y = div(sub(ZERO, F(v)), [2n, 1n]); return cmp(y, [-100n, 1n]) > 0 ? show(y) : "1"; }));
  return returns(x.length);
}
const pair = () => { const a = returns(); return [a, partner(a)]; };
const badPair = (a, b) => badReturns(a) || badReturns(b) || split_(a).length !== split_(b).length || split_(a).length < 2;
const outsidePair = (x, y, t) => apart(x) || apart(y) || tinySum(t.xx) || tinySum(t.yy);

function correlation(a, b) {
  if (badPair(a, b)) return refused("length");
  const x = split_(a), y = split_(b), t = together(x, y);
  if (!sign(t.xx) || !sign(t.yy)) return refused("change");
  return beyond(result([pct("average of the first", t.ax), pct("average of the second", t.ay), { ...diff("together", t.xy), ...long(x.length) }, { ...diff("first alone", t.xx), ...long(x.length) },
    { ...diff("second alone", t.yy), ...long(x.length) }, line("correlation", correlationOf(t))]), outsidePair(x, y, t));
}
const inRange = (reply, right) => worked(reply, right) || (cmp(size(F(reply.json.value)), ONE) > 0 ? `a correlation of ${reply.json.value}` : "");
run("correlation", correlation, pair, [], inRange);
for (const [a, b] of [["1", "2"], ["", ""], ["1 2", "1 2 3"], ["1 2 3", "1 2"], ["1 1 1", "1 2 3"], ["1 2 3", "0.1 0.1 0.1"], ["1 -100", "1 2"],
  ["1 2", "-101 2"], [join(list(10001, (k) => `${k % 3}`)), join(list(10001, (k) => `${k % 5}`))], ["1 2", "2 1"], ["1 2 3", "3 5 7"],
  ["0.1 0.2 0.3", "0.3 0.2 0.1"], ["1.0000001 1.0000002 1.0000004", "1.0000001 1.0000002 1.0000004"]]) {
  ask("correlation", [a, b], correlation(a, b), inRange, "correlation at a limit");
}

function trackingError(a, b, aYear, spread) {
  const x = split_(a), y = split_(b);
  if (x.length !== y.length || x.length < (spread === "sample" ? 2 : 1) || x.length > 10000 || badReturns(a) || badReturns(b) || badYear(aYear)) {
    return refused("length");
  }
  return beyond(volatilityLines(x.map((v, k) => sub(v, y[k])), aYear, spread, "difference", "average difference"), apart(x) || apart(y));
}
run("tracking_error", trackingError, () => [...pair(), A_YEAR(), SPREAD()], [[2, BAD_A_YEAR]], worked);
for (const args of [["1", "2", "12", "sample"], ["1", "2", "12", "population"], ["", "", "12", "population"], ["1 2", "1", "12", "sample"],
  ["1 -100", "1 2", "12", "sample"], ["1 2", "1 -100", "12", "sample"], ["1 2 3", "1 2 3", "12", "sample"]]) {
  ask("tracking_error", args, trackingError(...args), worked, "tracking_error at a limit");
}

function marketRisk(a, market, riskFree, aYear, how) {
  if (badPair(a, market) || badYear(aYear)) return refused("length");
  const x = split_(a), y = split_(market), t = together(x, y), f = periodRate(riskFree, aYear, how);
  if (!f) return refused("-100");
  if (!sign(t.yy)) return refused("market");
  const beta = div(t.xy, t.yy), alpha = sub(t.ax, add(f, mul(beta, sub(t.ay, f)))), year = mul(alpha, N(Number(aYear)));
  const c = sign(t.xx) ? correlationOf(t) : ZERO, explained = sign(t.xx) ? mul(div(sq(t.xy), mul(t.xx, t.yy)), HUNDRED) : ZERO;
  // Alpha is what is left of much larger numbers: 10 digits of those count, not of what is left.
  const slack = mul(add(add(size(t.ax), size(mul(beta, t.ay))), size(f)), E(-11)), yearSlack = mul(slack, N(Number(aYear)));
  const answer = fits({ value: beta, fields: { beta, alpha: year, correlation: c, explained }, slacks: { alpha: yearSlack, correlation: E(-12), beta: sign(beta) ? null : E(-12) },
    ...(sign(t.xx) ? {} : { remark: (notes) => notes.trim().length > 0 }),
    steps: [pct("average of the returns", t.ax), pct("average of the market", t.ay), { ...diff("together", t.xy), ...long(x.length) }, { ...diff("market alone", t.yy), ...long(x.length) },
      line("beta", beta, 6, { noise: true }), pct("without risk", f), pct("alpha a period", alpha, { noise: true, slack }),
      pct("alpha a year", year, { noise: true, slack: yearSlack }), line("correlation", c, 6, { words: true, noise: true }), pct("explained by the market", explained)] },
  [beta, alpha, year]);
  return beyond(answer, outsidePair(x, y, t));
}
const fieldsJudge = (reply, right) => {
  for (const [name, value] of Object.entries(right.fields)) {
    const slack = right.slacks?.[name];
    if (!near(reply[name], value) && !(slack && cmp(size(sub(F(reply[name]), value)), slack) <= 0)) return `${name} is ${reply[name]}, not ${show(value)}`;
  }
  return worked(reply, right);
};
run("market_risk", marketRisk, () => [...pair(), freeRate(), A_YEAR(), SPLIT()], [[2, ["-100000"]], [3, BAD_A_YEAR]], fieldsJudge);
for (const args of [["1", "2", "6", "12", "divided"], ["1 2", "1 2 3", "6", "12", "divided"], ["1 2 3", "2 2 2", "6", "12", "divided"],
  ["1 2 3", "0.1 0.1 0.1", "6", "12", "root"], ["2 2 2", "1 2 3", "6", "12", "divided"], ["1 -100", "1 2", "6", "12", "divided"],
  ["1 2", "1 -100", "6", "12", "divided"], ["1 2 4", "1 2 4", "6", "12", "root"]]) ask("market_risk", args, marketRisk(...args), fieldsJudge, "market_risk at a limit");
// A market against itself.
for (let i = 0; i < 40; i += 1) {
  const a = returns(), args = [a, a, freeRate(), A_YEAR(), SPLIT()], right = marketRisk(...args);
  if (right.refused || right.unseen) continue;
  const reply = ask("market_risk", args, right, fieldsJudge);
  if (reply) cross("cross: a market with itself", near(reply.beta, ONE) && near(reply.alpha, ZERO) && near(reply.correlation, ONE),
    `${args.join("|")}: beta ${reply.beta}, alpha ${reply.alpha}, correlation ${reply.correlation}`);
}

// 4. Time-weighted return and drawdown. ---------------------------------------------------------------------------------
function timeWeighted(text) {
  const stretches = (text === "" ? [] : text.split(" ")).map((s) => s.split(">").map(F));
  if (!stretches.length || stretches.length > 10000 || stretches.some(([a, b]) => sign(a) <= 0 || sign(b) < 0)) return refused("start");
  const parts = stretches.map(([a, b]) => div(b, a)), growth = parts.reduce(mul, ONE), value = mul(sub(growth, ONE), HUNDRED);
  const answer = result([...parts.map((p, k) => line(`stretch ${k + 1}`, p)), pct("time-weighted return", value, { noise: true, loose: cmp(size(value), E(5)) > 0, ...long(parts.length) })]);
  const done = beyond(fits(answer, [growth, value]), cmp(growth, E(12)) > 0);
  return done.refused ? done : almostNothing(done, running(parts).map((p) => [p, E(-10)]));
}
const stretch = () => { const start = pick(1, 1000000); return `${cents(start)}>${pick(0, 19) ? cents(Math.round(start * pick(50, 180) / 100)) : "0"}`; };
run("time_weighted", timeWeighted, () => [join(list(one([1, 2, 3, pick(1, 12), pick(1, 40)]), stretch))],
  [[0, ["", "0>100", "-1>100", "100>-1", "100>110 0>5"]]], worked);
for (const args of [["100>110 150>140"], ["100>0"], ["100>100"], ["0.000001>9000000"], [join(list(39, () => "1>2"))], [join(list(60, () => "1>100"))], ["144>127 127>144"],
  // Down and up again: the whole is nothing special, although the way there is.
  [join([...list(5, () => "100>1"), ...list(5, () => "1>100")])], [join([...list(6, () => "100>1"), ...list(6, () => "1>100")])],
  ["10000000000>1"], ["100000000000>1"], ["100000000000>1 1>100000000000"], ["100>0"], ["100000000000>1 5>0"], ["5>0 100000000000>1"],
  ["10000000000>1.0000000001"], ["10000000000>0.9999999999"]]) {
  ask("time_weighted", args, timeWeighted(...args), worked, "time_weighted at a limit");
}
// Prices turned into returns, and chained again, give the last price by the first.
for (let i = 0; i < 60; i += 1) {
  const p = prices().split(" "), text = join(p.slice(1).map((x, k) => `${p[k]}>${x}`)), right = timeWeighted(text);
  if (right.refused || right.unseen) continue;
  const reply = ask("time_weighted", [text], right, worked), want = sub(mul(div(F(p.at(-1)), F(p[0])), HUNDRED), HUNDRED);
  if (reply) cross("cross: last price by the first", near(reply.json.value, want), `${text} gives ${reply.json.value}, not ${show(want)}`);
}

function drawdown(text) {
  const v = split_(text);
  if (!v.length || v.some((x) => sign(x) < 0) || sign(v[0]) <= 0 || v.length > 10000) return refused("value");
  // Every pair of places. The first low wins; its peak is the last place with the highest value before it.
  let deepest = ZERO, peak = 0, low = 0;
  for (let j = 1; j < v.length; j += 1) {
    let highest = 0;
    for (let i = 0; i < j; i += 1) if (cmp(v[i], v[highest]) >= 0) highest = i;
    for (let i = 0; i < j; i += 1) {
      if (!sign(v[i])) continue;
      const fall = div(sub(v[i], v[j]), v[i]);
      if (cmp(fall, deepest) > 0) [deepest, peak, low] = [fall, highest, j];
    }
  }
  const fell = sign(deepest) > 0, after = v.findIndex((x, k) => fell && k > low && cmp(x, v[peak]) >= 0), percent = mul(deepest, HUNDRED);
  const back = fell && sign(v[low]) ? mul(sub(div(v[peak], v[low]), ONE), HUNDRED) : null;
  return fits({ value: percent, percent, peak: peak + 1, low: low + 1, recovered: after < 0 ? null : after + 1,
    ...(fell ? {} : { remark: (notes) => notes.trim().length > 0 }),
    steps: [line("highest before", v[peak], 2, { words: true, percent: "either" }), line("lowest after", v[low], 2, { words: true, percent: "either" }),
      pct("drawdown", percent), ...(back ? [pct("to get back", back, { loose: cmp(back, E(5)) > 0 })] : [])] }, [back ?? ZERO]);
}
function fallJudge(reply, right) {
  if (!near(reply.percent, right.percent)) return `percent is ${reply.percent}, not ${show(right.percent)}`;
  for (const name of ["peak", "low", "recovered"]) {
    if ((reply[name] === null ? null : Number(reply[name])) !== right[name]) return `${name} is ${reply[name]}, not ${right[name]}`;
  }
  return worked(reply, right);
}
/** Few different values, so that falls of the same depth and peaks of the same height come often. */
const path = () => {
  const make = one([() => `${one([100, 200, 50, 25, 150, 75])}`, () => `${pick(1, 10)}`, () => cents(pick(5000, 15000)), () => `${pick(0, 5)}`, positive]);
  const values = list(one([1, 2, 3, 5, 12, pick(2, 20), pick(2, 60)]), make);
  if (values[0] === "0") values[0] = "3";
  return join(values);
};
run("drawdown", drawdown, () => [path()], [[0, ["", "0", "0 5", "-1", "5 -1"]]], fallJudge, 320);
for (const args of [["100"], ["100 100 100"], ["1 2 3"], ["100 0"], ["100 0 100"], ["100 50 100 50"], ["100 50 200 100"], ["3 2 6 4"],
  ["100 100 50 100"], ["100 75 100 50 100"], ["100 50 150 25 150"], [join(list(1000, (k) => `${100 + ((k * 37) % 91)}`))]]) {
  ask("drawdown", args, drawdown(...args), fallJudge, "drawdown at a limit");
}

// 5. Portfolios. ---------------------------------------------------------------------------------------------------------
const NAMES = ["Asha", "Bharat Steel", "3M", "Gold", "Kaveri", "Nile", "Orion 21", "Bonds", "Cash", "Delta", "Echo", "Fox"];
const namesOf = (n) => list(n, (k) => (n <= NAMES.length ? NAMES[(k + n) % NAMES.length] : `Fund ${k + 1}`));
const matrix = (text) => (text === "" ? [] : text.split(";").map((row) => row.split(" ")));
const NOISE = E(-18);
function portfolio(holdingsText, correlationsText) {
  const holdings = (holdingsText === "" ? [] : holdingsText.split(";")).map((h) => h.split("="));
  const n = holdings.length, c = matrix(correlationsText).map((row) => row.map(F));
  const [names, amounts, percents, vols] = [0, 1, 2, 3].map((at) => holdings.map((h) => (at ? F(h[at]) : h[0])));
  if (n < 1 || n > 30 || amounts.some((x) => sign(x) < 0) || !sign(sum(amounts)) || vols.some((x) => sign(x) < 0)) return refused("amount");
  if (c.length !== n || c.some((row, i) => row.length !== n || cmp(row[i], ONE) || row.some((x, j) => cmp(size(x), ONE) > 0 || cmp(x, c[j]?.[i] ?? ZERO)))) {
    return refused("correlation");
  }
  const all = sum(amounts), w = amounts.map((x) => div(x, all)), percent = sum(w.map((x, i) => mul(x, percents[i])));
  const ws = w.map((x, i) => mul(x, vols[i])), without = sum(ws);
  let variance = sum(ws.map((x, i) => sum(ws.map((y, j) => mul(mul(x, y), c[i][j])))));
  const noise = cmp(size(variance), mul(NOISE, sq(without))) <= 0;
  if (!noise && sign(variance) < 0) return refused("these correlations cannot all be true together");
  if (noise) variance = ZERO;
  const vol = sqrt(variance), saved = sub(without, vol), zero = noise ? { zero: { value: ZERO, by: E(-9) } } : {};
  const weights = w.map((x) => mul(x, HUNDRED));
  const answer = { value: vol, ...zero, weights, percent, volatility: vol, spread_gain: saved,
    steps: [line("all holdings", all, 6, long(n)), ...weights.map((x, i) => pct(`weight of ${names[i]}`, x)), pct("expected return", percent, { noise: true, ...long(n) }),
      // In percent squared, or of parts of 1.
      line("variance", variance, 6, { words: true, noise: true, also: [div(variance, N(10000))], ...(noise ? { zero: { value: ZERO, by: E(-18) } } : {}) }),
      pct("volatility", vol, zero), pct("without spreading", without, long(n)),
      pct("saved by spreading", saved, { noise: true, ...(noise ? { zero: { value: saved, by: E(-9) } } : {}) })] };
  return beyond(answer, tinyRoot(variance));
}
function portfolioJudge(reply, right) {
  if (reply.weights.length !== right.weights.length) return `${reply.weights.length} weights`;
  const off = right.weights.findIndex((x, i) => !near(reply.weights[i], x));
  if (off >= 0) return `weight ${off + 1} is ${reply.weights[off]}, not ${show(right.weights[off])}`;
  for (const name of ["percent", "volatility", "spread_gain"]) {
    const ok = right.zero && name !== "percent" ? nothing(reply[name], { value: right[name], by: E(-9) }) : near(reply[name], right[name]);
    if (!ok) return `${name} is ${reply[name]}, not ${show(right[name])}`;
  }
  return worked(reply, right);
}
/** Correlations that can be true together: each holding moves with one common thing by b, so two of them by b x b. */
function correlations(n) {
  const way = pick(0, 5), b = list(n, () => (way === 0 ? 10 : way === 1 ? 0 : pick(-10, 10)));
  return list(n, (i) => join(list(n, (j) => (i === j ? "1" : show([BigInt(b[i] * b[j]), 100n]))))).join(";");
}
function holdings(n) {
  const names = namesOf(n), lone = pick(0, n - 1);
  return list(n, (k) => `${names[k]}=${k === lone ? positive() : nonNegative()}=${one(["12", "7.5", "0", "-5", cents(pick(-2000, 5000))])}=${one(["0", "18", cents(pick(1, 8000)), cents(pick(1, 3000)), "5"])}`).join(";");
}
const portfolioArgs = () => { const n = one([1, 2, 2, 3, 3, 4, 5, pick(1, 10)]); return [holdings(n), correlations(n)]; };
run("portfolio", portfolio, portfolioArgs, [], portfolioJudge);
for (let done = 0; done < 100;) {
  const args = portfolioArgs(), right = portfolio(...args);
  if (right.refused || right.unseen) continue;
  done += 1;
  const reply = ask("portfolio", args, right, portfolioJudge);
  if (reply) cross("cross: weights add up to 100", cmp(size(sub(sum(reply.weights.map(F)), HUNDRED)), E(-12)) <= 0, `${args.join("|")}: ${reply.weights.join(" ")}`);
}
const two = "A=600=12=18;B=400=7=5";
for (const args of [[two, "1 0.2;0.2 1"], [two, "1 1;1 1"], [two, "1 -1;-1 1"], ["A=5=1=5;B=18=1=18", "1 -1;-1 1"],
  ["A=18=12=5;B=5=7=18", "1 -1;-1 1"], ["A=1=1=10;B=1=1=10;C=1=1=10", "1 -0.5 -0.5;-0.5 1 -0.5;-0.5 -0.5 1"],
  ["A=1=1=10;B=1=1=10;C=1=1=10", "1 -0.51 -0.51;-0.51 1 -0.51;-0.51 -0.51 1"], ["A=1=1=10;B=1=1=10;C=1=1=10", "1 -1 -1;-1 1 -1;-1 -1 1"],
  ["A=0=12=18;B=0=7=5", "1 0;0 1"], ["A=-1=12=18;B=400=7=5", "1 0;0 1"], ["A=1=12=-1;B=400=7=5", "1 0;0 1"], [two, "1 0;0 0.9"],
  [two, "1 0.2;0.3 1"], [two, "1 1.01;1.01 1"], [two, "1 -1.01;-1.01 1"], [two, "1"], [two, "1 0;0 1;0 0"], [two, "1 0 0;0 1 0"], [two, "1 0;0"],
  ["A=600=12=18", "1"], ["A=600=12=0;B=1=2=0", "1 0;0 1"], ["", ""],
  [list(30, (k) => `F${k}=${k + 1}=10=${k % 7}`).join(";"), correlations(30)], [list(31, (k) => `F${k}=1=10=5`).join(";"), correlations(31)]]) {
  ask("portfolio", args, portfolio(...args), portfolioJudge, "portfolio at a limit");
}

function leastRisk(a, b, c) {
  const [sa, sb, r] = [a, b, c].map(F);
  if (sign(sa) < 0 || sign(sb) < 0 || cmp(size(r), ONE) > 0) return refused("volatility");
  const both = mul(mul(r, sa), sb), top = sub(sq(sb), both), bottom = sub(add(sq(sa), sq(sb)), mul(N(2), both));
  if (sign(bottom) <= 0) return refused("both move alike, so the share makes no difference");
  const raw = div(top, bottom), outside = sign(raw) < 0 || cmp(raw, ONE) > 0;
  const part = !outside ? raw : sign(raw) < 0 ? ZERO : ONE, rest = sub(ONE, part);
  const variance = add(add(mul(sq(part), sq(sa)), mul(sq(rest), sq(sb))), mul(N(2), mul(mul(part, rest), both)));
  const share = mul(part, HUNDRED), vol = sqrt(variance);
  const answer = { value: share,
    steps: [line("top", top, 6, { noise: true }), line("bottom", bottom, 6, { noise: true }),
      pct("share of the first", share, outside ? { own: keptShare(mul(raw, HUNDRED)) } : {}),
      pct("volatility then", vol, sign(variance) ? {} : { zero: { value: ZERO, by: E(-9) } })] };
  return beyond(answer, tinyRoot(variance));
}
const vol = () => one(["0", "18", "5", cents(pick(1, 8000)), `${pick(1, 60)}`, "0.001"]);
const corr = () => one(["0", "1", "-1", "0.2", "0.5", cents(pick(-100, 100))]);
run("least_risk", leastRisk, () => [vol(), vol(), corr()], [[0, ["-1", "-0.01"]], [1, ["-1"]], [2, ["1.01", "-1.01"]]], worked);
for (const args of [["18", "18", "1"], ["0", "0", "0"], ["10", "20", "0.5"], ["10", "20", "0.51"], ["20", "10", "0.9"], ["18", "5", "-1"], ["0", "5", "0"],
  ["5", "0", "0"], ["18", "18", "0.9999999999"], ["18", "18.000000001", "1"]]) ask("least_risk", args, leastRisk(...args), worked, "least_risk at a limit");

function concentration(text) {
  const x = split_(text);
  if (!x.length || x.length > 1000 || x.some((v) => sign(v) < 0) || !sign(sum(x))) return refused("amount");
  const all = sum(x), squares = sum(x.map(sq)), value = div(sq(all), squares);
  // all^2 / sum of squares, as the specification asks: squares of next to nothing do not fit into 28 places.
  const answer = fits(result([line("all holdings", all, 6, long(x.length)), line("sum of squares", squares, 6, long(x.length)), line("equal holdings", value)]), [sq(all)]);
  return beyond(answer, cmp(squares, E(-16)) < 0);
}
run("concentration", concentration, () => [join(list(one([1, 2, 3, 5, pick(1, 12), pick(1, 60)]), nonNegative))], [[0, ["", "0", "0 0", "5 -1"]]], worked);
for (const args of [[join(list(1000, () => "1"))], [join(list(1001, () => "1"))], ["1000000000000000 1"], ["0.000000000000001 0.000000000000002"],
  ["1 0 0"], [join(list(7, () => "0.3"))]]) ask("concentration", args, concentration(...args), worked, "concentration at a limit");
for (let n = 1; n <= 30; n += 1) {
  const args = [join(list(n, () => "250.50"))], reply = ask("concentration", args, concentration(...args), worked);
  if (reply) cross("cross: equal amounts", near(reply.json.value, N(n)), `${n} equal amounts give ${reply.json.value}`);
}

const WAYS_ = WAYS;
function rebalance(namesText, amountsText, targetsText, newMoney, roundText) {
  const names = namesText === "" ? [] : namesText.split(";"), amounts = split_(amountsText), targets = split_(targetsText), n = names.length;
  const fresh = F(newMoney), round = { places: Number(roundText.slice(0, -1)), way: roundText.at(-1) };
  if (n < 1 || n > 100 || amounts.length !== n || targets.length !== n) return refused("length");
  if (amounts.some((x) => sign(x) < 0) || targets.some((x) => sign(x) < 0) || cmp(sum(targets), HUNDRED)) return refused("target");
  const all = sum(amounts), with_ = add(all, fresh);
  if (sign(with_) <= 0) return refused("total");
  const wanted = targets.map((t) => rounded(div(mul(with_, t), HUNDRED), round));
  const largest = targets.reduce((best, t, k) => (cmp(t, targets[best]) > 0 ? k : best), 0);
  wanted[largest] = add(wanted[largest], sub(with_, sum(wanted)));
  const unit = 10n ** BigInt(60 - round.places);
  const answer = { trades: names.map((name, k) => ({ name, now: amounts[k], wanted: wanted[k], trade: sub(wanted[k], amounts[k]) })),
    steps: [line("all holdings", all, "exact", long(n)), ...(sign(fresh) ? [line("with the new money", with_, "exact")] : []),
      ...names.map((name, k) => line(name, wanted[k], "exact", { own: nearRounding(unit * BigInt(k === largest ? n : 1)) })),
      line("all trades", fresh, "exact", { words: n > 12 })] };
  // A holding that should be below 0 makes no sense; the specification does not say what happens then.
  return beyond(fits(answer, [with_]), wanted.some((x) => sign(x) < 0));
}
function tradesJudge(reply, right) {
  const json = reply.json;
  if (json.trades.length !== right.trades.length) return `${json.trades.length} trades`;
  const table = plain(reply.text).split("\n").map((x) => x.trim());
  for (const [k, want] of right.trades.entries()) {
    const got = json.trades[k];
    if (got.name !== want.name) return `trade ${k + 1} is for ${got.name}`;
    for (const name of ["now", "wanted", "trade"]) {
      if (!same(got[name], want[name])) return `${want.name}: ${name} is ${got[name]}, not ${show(want[name])}`;
    }
    // The table may show fewer places than an amount has, never other digits.
    const row = table.find((x) => x.startsWith(`${want.name} `) && x.slice(want.name.length).trim().split(/\s+/).length === 3);
    const cells = row?.slice(want.name.length).trim().split(/\s+/) ?? [];
    const shows = (text, x) => /^-?\d+(\.\d+)?$/.test(text ?? "") && (same(text, x) || same(text, F(fixed(x, (text.split(".")[1] ?? "").length))));
    if (![want.now, want.wanted, want.trade].every((x, c) => shows(cells[c], x))) return `the table has no line ${want.name} ${show(want.now)} ${show(want.wanted)} ${show(want.trade)}`;
  }
  return stepsFault(json.steps, right.steps);
}
/** Targets that add up to exactly 100, with up to two places. */
function targetsOf(n) {
  const way = pick(0, 3);
  if (way === 0 && 10000 % n === 0) return list(n, () => show([BigInt(10000 / n), 100n]));
  const cuts = list(n - 1, () => pick(0, way === 1 ? 100 : 10000) * (way === 1 ? 100 : 1)).sort((a, b) => a - b);
  return [...cuts, 10000].map((cut, k) => show([BigInt(cut - (cuts[k - 1] ?? 0)), 100n]));
}
function rebalanceArgs() {
  const n = one([1, 2, 3, 3, 4, 6, 7, pick(1, 12)]);
  const amounts = list(n, () => one([nonNegative, () => `${pick(0, 100000)}`, () => cents(pick(0, 1e7)), () => `${pick(0, 900)}.${pick(100, 999)}`])());
  const out = sub(ZERO, roundedAs(mul(sum(amounts.map(F)), [BigInt(pick(0, 99)), 100n]), { places: 2, way: "t" }));
  const fresh = one(["0", "10000", cents(pick(1, 1e7)), "0.01", "100.005", show(out)]);
  return [namesOf(n).join(";"), join(amounts), join(targetsOf(n)), fresh, word(rounding())];
}
for (let done = 0; done < 260;) {
  const args = rebalanceArgs(), right = rebalance(...args);
  if (right.refused || right.unseen) continue;
  done += 1;
  const reply = ask("rebalance", args, right, tradesJudge);
  if (reply) cross("cross: trades are the new money", !cmp(sum(reply.json.trades.map((t) => F(t.trade))), F(args[3])),
    `${args.join("|")}: ${reply.json.trades.map((t) => t.trade).join(" ")}`);
}
for (const args of [["", "", "", "100", "2h"], ["A;B", "1", "50 50", "0", "2h"], ["A;B", "1 2", "100", "0", "2h"], ["A;B", "-1 2", "50 50", "0", "2h"],
  ["A;B", "1 2", "-10 110", "0", "2h"], ["A;B", "1 2", "50 49.99", "0", "2h"], ["A;B", "1 2", "50 50.01", "0", "2h"], ["A;B", "1 2", "50 50", "-3", "2h"],
  ["A;B", "1 2", "50 50", "-4", "2h"], ["A;B", "0 0", "50 50", "0", "2h"], ["A;B", "1 2", "0 100", "0", "2h"], ["A;B;C", "100 0 0", "33.33 33.34 33.33", "0", "0t"],
  ["A;B;C", "0 0 0", "33.33 33.34 33.33", "100", "0a"], ["A;B;C;D", "1 1 1 1", "25 25 25 25", "0.02", "2h"], ["A;B", "0.125 0.25", "50 50", "0", "2h"],
  ["A;B", "0.25 0.25", "50 50", "0", "0a"], ["A", "5", "100", "-5", "2h"],
  [namesOf(100).join(";"), join(list(100, (k) => `${k}`)), join(list(100, () => "1")), "0.5", "2h"],
  [namesOf(101).join(";"), join(list(101, () => "1")), join(list(101, (k) => (k ? "1" : "0"))), "0", "2h"]]) {
  ask("rebalance", args, rebalance(...args), tradesJudge, "rebalance at a limit");
}
for (const way of WAYS_) {
  // Wanted amounts that end in exactly one half.
  const args = ["A;B", "0.25 0", "50 50", "0", `2${way}`];
  ask("rebalance", args, rebalance(...args), tradesJudge, "rebalance, exactly one half");
}

for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(44), String(n).padStart(5));
console.log(`${lines} printed lines calculated again`);
console.log(`not calculated, only words: ${Object.entries(wordsSeen).map(([name, n]) => `${name} ${n}`).join(", ") || "none"}`);
console.log(`${either} cases outside the limits of the library or of the specification, where a refusal is accepted too`);
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong || !total ? 1 : 0);
