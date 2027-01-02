// Claim: regular saving, rising payments, the payment and the time that reach a goal, inflation, and taking money out
// (version 0.5) give the numbers of their definitions, refuse what would mislead, and every printed line gives its
// result again.
//
// How the right values are worked out, from the specification alone, with fractions of whole numbers (BigInt):
//   the rate        per period it is the yearly rate divided by the periods of a year, or a root. A root is exact when
//                   there is one, and is taken with 80 decimals otherwise.
//   long plans      fractions are cut to 500 bits when they grow beyond 1,500, which is far behind every printed digit.
//                   Short plans stay exact, and cases that end in exactly one half are built on purpose.
//   step by step    the time to a goal and how long money lasts are walked period by period, as the words say.
//   rounding        only at the end, and for the payment of each rising year, in all seven ways.
// What lies behind the 21st digit is cut before money is rounded, as the guide of the library says.
// A refusal for lack of digits is accepted only outside the limits that the library names.
// A number of the reply may differ from the fraction by what a cut after 15 places can do, and by 1 in 10^12 of itself.
// A rounded number must be exactly right. Each printed formula is typed into calculator.mjs and must give the printed
// result, within one unit of the last place. The line "check" of savings_needed has 6 places by rule, so 1 in 10^11 of
// a very large number is enough there. Formulas in words are counted by name and listed.
//
// Cross-checks need no formula: the payment of savings_needed reaches the goal in savings_plan and one paisa less does
// not; how_long of a withdrawal gives its count; rising payments that never rise are a savings_plan.
//
//   node saving.mjs             the same cases for everybody
//   node saving.mjs 7           other cases
//   node saving.mjs --spoil     changes a digit in every 50th reply, and must find all of these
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
const show = (x) => { const text = fixed(x, 10); return text.includes(".") ? text.replace(/\.?0+$/, "") : text; };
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
  return off * 10n ** 15n <= whole || off * 10n ** 12n <= abs(top) * b;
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
  const key = name.replace(/^year \d+$/, "year");
  wordsSeen[key] = (wordsSeen[key] ?? 0) + 1;
};
/** The printed formula again: the fault in words, or "". Formulas in words are counted by name. */
function recalculated(step, mayBeWords, least, loose) {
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
    if (/%$/.test(step.shown) !== Boolean(want.percent)) return `${step.name}: "${step.shown}" ${want.percent ? "lacks" : "has"} a %`;
    if (!/^-?\d+(\.\d+)?$/.test(shown)) return `${step.name}: "${step.shown}" is not a number`;
    const exact = want.places === "exact", [a, b] = F(shown);
    const whole = want.whole;
    if (!values.some((v) => (exact ? same(step.value, v, whole) : near(step.value, v)))) return `${step.name} has the value ${step.value}, not ${show(want.value)}`;
    if (!values.some((v) => { const [c, d] = v; return exact ? same(shown, v, whole) : within(abs(a * d - c * b), b * d, abs(c) * b, shown, want.places); })) {
      return `${step.name} shows ${step.shown}, not ${show(want.value)}`;
    }
    const [c, d] = want.value;
    // A money line before its rounding may well say 0: it shows only what the rounding needs.
    if (!exact && !a && !want.money && abs(c) * 10n ** 12n > d) return `${step.name} shows 0 for a number that is not 0`;
    const fault = recalculated(step, want.words, exact ? want.least ?? 6 : want.places, want.loose);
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
  if (!same(json.value, right.value) && !(right.nearValue && near(json.value, right.value))) return `the value is ${json.value}, not ${show(right.value)}`;
  return stepsFault(json.steps, right.steps) || textFault(reply.text, json.steps)
    || (right.remark && !right.remark(json.steps.map((s) => s.note).join(" ")) ? "a remark is missing" : "");
}
/** Another first digit: this is what --spoil does. */
const other = (text) => (/[1-9]/.test(text) ? String(text).replace(/[1-9]/, (x) => (Number(x) % 9) + 1) : "1");
function spoil(reply) {
  if (reply.error || !reply.json) return { json: { value: "1", steps: [] }, text: "", value: "1" };
  const copy = structuredClone(reply), json = copy.json, which = spoiled % 4;
  if (which === 1 && json.steps.length) json.steps.at(-1).shown = json.steps.at(-1).shown.replace(/^-?/, "$&9");
  else if (which === 2 && copy.gain !== undefined) copy.gain = other(copy.gain);
  else if (which === 2 && copy.full !== undefined && copy.answer === "times") copy.full = other(copy.full);
  else if (which === 3 && json.rows) json.rows[total % json.rows.length].value = other(json.rows[total % json.rows.length].value);
  else if (which === 3 && json.steps.length) copy.text = copy.text.replace(/= ([^\n]*)\n/g, "= 9$1\n");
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
const nonNegative = () => (pick(0, 3) === 0 ? "0" : positive());
const EVERY = { week: 52, fortnight: 26, month: 12, quarter: 4, "half-year": 2, year: 1 };
const every = () => one(["month", "month", "month", ...Object.keys(EVERY)]);
const when = () => one(["end", "beginning"]);
const split = () => one(["divided", "root"]);
const rate = () => one(["12", "9", "8.5", "0", "0.01", "-0.01", "-5", "-40", "60", "150", cents(pick(1, 3000)), cents(pick(1, 3000)), `${pick(1, 30)}`]);
const count = () => pick(0, 99) === 0 ? `${pick(1200, 5200)}` : `${one([1, 2, 3, 12, pick(1, 60), pick(1, 60), pick(1, 360)])}`;
const BAD_COUNT = ["0", "5201"];
const NOT_ABOVE_0 = ["0", "-1", "-0.01"], BELOW_0 = ["-1", "-0.01"], BAD_RATE = ["-100000"];

/** The rate of one period, or nothing when the yearly rate has no meaning. */
function perPeriod(percent, period, how) {
  const times = EVERY[period];
  if (how === "root") return cmp(F(percent), [-100n, 1n]) > 0 ? sub(root(add(ONE, div(F(percent), HUNDRED)), times), ONE) : null;
  const i = div(F(percent), [BigInt(100 * times), 1n]);
  return cmp(i, [-1n, 1n]) > 0 ? i : null;
}
/** What the library refuses for lack of digits: money of 10^19 or more, a growth of 10^20 or more, a factor of
 *  savings_needed of 10^19 or more. Inside these limits it must answer. Far beyond 28 digits it cannot answer at all. */
const MONEY = E(19), GROWTH = E(20), DECIMAL = mul(E(28), [8n, 1n]), TINY = E(-14);
function fits(answer, values, growth = ONE, factor = ONE) {
  const most = values.map(size).reduce((a, b) => (cmp(a, b) > 0 ? a : b), ZERO);
  if (cmp(most, DECIMAL) > 0) return refused("28 digits");
  if (cmp(most, MONEY) >= 0 || cmp(growth, GROWTH) >= 0 || cmp(factor, MONEY) >= 0) answer.either = answer.unseen = true;
  // A Decimal cannot be sure of more than 23 digits after thousands of steps. Such answers stay out of the random cases.
  if ([answer.value, ...(answer.rows ?? []).map((row) => row.value)].some((x) => String(abs(x[0])).length > 23)) answer.unseen = true;
  return answer;
}
const moneyPlaces = (round) => Math.min(6, round.places + 2);
/** A line with money that is not rounded yet: it may say 0 when the amount is next to nothing. */
const cash = (name, value, places, more = {}) => line(name, value, places, { money: true, ...more });
const rateLines = (i, period) => [line(`rate per ${period}`, i, 6, { optional: !sign(i), words: !sign(i) })];
/** g^n, and what n payments of 1 grow to. */
function annuity(i, n, at) {
  const g = add(ONE, i), growth = power(g, n);
  let factor = sign(i) ? div(sub(growth, ONE), i) : [BigInt(n), 1n];
  if (at === "beginning") factor = mul(factor, g);
  return { g, growth, factor };
}
const asRound = (text) => ({ places: Number(text.slice(0, -1)), way: text.at(-1) });

// 1. Regular payments. ------------------------------------------------------------------------------------------
function savingsPlan(startText, paymentText, percent, period, countText, at, how, roundText) {
  const start = F(startText), payment = F(paymentText), n = Number(countText), i = perPeriod(percent, period, how), round = asRound(roundText);
  if (sign(start) < 0 || sign(payment) < 0 || !sign(add(start, payment)) || n < 1 || n > 5200 || !i) return refused("start");
  const { growth, factor } = annuity(i, n, at);
  const fromStart = mul(start, growth), fromPayments = mul(payment, factor), exact = add(fromStart, fromPayments);
  const money = rounded(exact, round), paid = add(start, mul(payment, [BigInt(n), 1n])), gain = sub(money, paid), places = moneyPlaces(round);
  const steps = [...rateLines(i, period), line("growth", growth, 6, { optional: !sign(i) }),
    ...(sign(start) ? [cash("from the start", fromStart, places)] : []), cash("from the payments", fromPayments, places),
    ...(sign(start) ? [cash("value", exact, places)] : []), line("rounded", money, "exact", { words: true }),
    line("paid in", paid, "exact"), line("gain", gain, "exact", { whole: money, ...(sign(gain) < 0 ? { note: /loss|lost/i } : {}) })];
  return fits({ value: money, fields: { value: money, paid, gain }, steps }, [exact, paid, mul(payment, factor)], growth);
}
const withFields = (reply, right) => {
  for (const [name, value] of Object.entries(right.fields)) {
    if (!same(reply[name], value, name === "gain" ? right.value : undefined)) return `${name} is ${reply[name]}, not ${show(value)}`;
  }
  return worked(reply, right);
};
run("savings_plan", savingsPlan, () => [nonNegative(), nonNegative(), rate(), every(), count(), when(), split(), word(rounding())],
  [[0, BELOW_0], [1, BELOW_0], [2, BAD_RATE], [4, BAD_COUNT]], withFields);
for (const args of [["0", "0", "12", "month", "12", "end", "divided", "2h"], ["0", "100", "-100", "month", "12", "end", "root", "2h"],
  ["0", "100", "-101", "year", "2", "end", "root", "2h"], ["0", "100", "-100", "year", "2", "end", "divided", "2h"],
  ["0", "100", "-1200", "month", "2", "end", "divided", "2h"], ["0", "100", "-99.99", "year", "3", "end", "root", "2h"],
  ["0", "100", "-200", "month", "12", "end", "divided", "2h"], ["1000", "0", "12", "month", "12", "end", "divided", "2h"],
  ["0", "1", "0", "week", "5200", "beginning", "divided", "2h"], ["1000000", "5000", "12", "week", "5200", "end", "root", "2h"],
  ["0", "5000", "0.01", "week", "5200", "end", "divided", "6h"], ["0", "1000", "100", "year", "200", "end", "divided", "2h"],
  ["1000000000000000000", "1", "7", "year", "3", "end", "divided", "2h"]]) {
  ask("savings_plan", args, savingsPlan(...args), withFields, "savings_plan at a limit");
}
// Values that end in exactly one half, in all seven ways: rates whose powers divide without a rest.
for (let n = 0; n < 140; n += 1) {
  const places = pick(0, 4), half = [BigInt(pick(0, 99999)) * 10n + 5n, 10n ** BigInt(places + 1)];
  const [percent, period, how] = one([["25", "year", "divided"], ["100", "year", "root"], ["12", "month", "divided"], ["0", "week", "divided"], ["12.36", "half-year", "root"]]);
  const payments = pick(1, 4), at = when();
  const { growth, factor } = annuity(perPeriod(percent, period, how), payments, at);
  // Either the start alone or the payment alone is chosen so that the value is exactly `half`.
  const alone = one(["start", "payment"]), needed = div(half, alone === "start" ? growth : factor);
  const text = show(needed);
  if (cmp(F(text), needed)) continue;
  const args = [alone === "start" ? text : "0", alone === "start" ? "0" : text, percent, period, `${payments}`, at, how, `${places}${WAYS[n % 7]}`];
  ask("savings_plan", args, savingsPlan(...args), withFields, "savings_plan, exactly one half");
}

// 2. Payments that rise every year. ------------------------------------------------------------------------------
function risingSavings(startText, paymentText, rise, percent, period, yearsText, at, how, roundText) {
  const start = F(startText), payment = F(paymentText), years = Number(yearsText), i = perPeriod(percent, period, how), round = asRound(roundText);
  if (sign(start) < 0 || sign(payment) <= 0 || cmp(F(rise), [-100n, 1n]) <= 0 || years < 1 || years > 100 || !i) return refused("rise");
  const m = EVERY[period], { growth, factor } = annuity(i, m, at), up = add(ONE, div(F(rise), HUNDRED)), places = moneyPlaces(round);
  if (!sign(rounded(payment, round))) return refused("0");
  let value = start, paid = start, raised = ONE;
  const rows = [], yearLines = [], seen = [growth, factor];
  for (let k = 1; k <= years; k += 1) {
    const each = rounded(mul(payment, raised), round), inYear = mul(each, [BigInt(m), 1n]);
    raised = mul(raised, up);
    value = add(mul(value, growth), mul(each, factor));
    paid = add(paid, inYear);
    rows.push({ year: k, payment: each, paid: inYear, value: rounded(value, round) });
    yearLines.push(cash(`year ${k}`, value, places));
    seen.push(value, each);
  }
  const money = rounded(value, round), gain = sub(money, paid);
  const steps = [...rateLines(i, period), line("growth in a year", growth, 6, { optional: !sign(i) }), ...yearLines,
    line("rounded", money, "exact", { words: true }), line("paid in", paid, "exact", { words: years > 12 }),
    line("gain", gain, "exact", { whole: money, ...(sign(gain) < 0 ? { note: /loss|lost/i } : {}) })];
  return fits({ value: money, rows, paid, gain, steps }, [...seen, paid], power(add(ONE, i), m * years));
}
function risingJudge(places) {
  return (reply, right) => {
    const json = reply.json;
    for (const name of ["value", "paid", "gain"]) {
      const want = name === "value" ? right.value : right[name];
      if (!same(json[name], want, name === "gain" ? right.value : undefined)) return `${name} is ${json[name]}, not ${show(want)}`;
    }
    if (json.rows.length !== right.rows.length) return `${json.rows.length} rows, not ${right.rows.length}`;
    const table = plain(reply.text).split("\n").map((x) => x.trim().split(/\s+/));
    for (const [k, want] of right.rows.entries()) {
      const row = json.rows[k];
      if (Number(row.year) !== want.year) return `row ${k + 1} is year ${row.year}`;
      for (const name of ["payment", "paid", "value"]) {
        if (!same(row[name], want[name])) return `year ${want.year}: ${name} is ${row[name]}, not ${show(want[name])}`;
      }
      const printed = table.find((x) => x.length === 4 && x[0] === String(want.year));
      const cells = [want.payment, want.paid, want.value];
      // A long number that was rounded once may be one off, and then so may what the table shows of it.
      const shows = (text, x) => {
        const cell = fixed(x, places);
        return same(text, F(cell)) || digits(text) >= 18 && cmp(size(sub(F(text), F(cell))), E(-places)) <= 0;
      };
      if (!printed || cells.some((x, c) => !shows(printed[c + 1], x))) return `the table has no line ${want.year}  ${cells.map((x) => fixed(x, places)).join("  ")}`;
    }
    return stepsFault(json.steps, right.steps) || textFault(reply.worked, json.steps);
  };
}
function askRising(args, label = "rising_savings") {
  const places = args[9] === undefined ? 2 : Number(args[9]);
  return ask("rising_savings", args, risingSavings(...args.slice(0, 9)), risingJudge(places), label);
}
const rise = () => one(["0", "10", "5", "7.25", "-10", "100", cents(pick(-2000, 3000))]);
const years = () => (pick(0, 49) === 0 ? "100" : `${one([1, 2, 3, pick(1, 10), pick(1, 30)])}`);
// A payment that rises for years is kept below 10,000,000: far above, it has more digits than a Decimal can keep.
const modest = () => { const x = positive(); return x.length > 11 && !x.startsWith("0.") ? `${pick(1, 9000)}000` : x; };
const risingArgs = () => [nonNegative(), modest(), rise(), rate(), every(), years(), when(), split(), word(rounding()), ...one([[], ["2"], ["0"], ["4"]])];
for (let done = 0; done < 230;) {
  const args = risingArgs();
  const right = risingSavings(...args.slice(0, 9));
  if (right.refused || right.unseen) continue;
  askRising(args);
  done += 1;
}
for (const [at, values] of [[0, BELOW_0], [1, NOT_ABOVE_0], [2, ["-100", "-101"]], [3, BAD_RATE], [5, ["0", "101"]]]) {
  for (const value of values) {
    for (let n = 0; n < 2; n += 1) {
      const args = risingArgs();
      args[at] = value;
      askRising(args);
    }
  }
}
for (const args of [["0", "100", "-99.99", "12", "month", "3", "end", "divided", "2h"], ["0", "0.001", "0", "12", "month", "2", "end", "divided", "2t"],
  ["0", "5000", "10", "12", "week", "100", "beginning", "root", "2h"], ["0", "100.005", "0", "0", "year", "2", "end", "divided", "2e"],
  ["0", "1000", "1000", "12", "year", "100", "end", "divided", "2h"]]) askRising(args, "rising_savings at a limit");

// 3. The payment that reaches a goal. ------------------------------------------------------------------------------
function savingsNeeded(goalText, startText, percent, period, countText, at, how, roundText) {
  const goal = F(goalText), start = F(startText), n = Number(countText), i = perPeriod(percent, period, how), round = asRound(roundText);
  if (sign(goal) <= 0 || sign(start) < 0 || n < 1 || n > 5200 || !i) return refused("goal");
  const { growth, factor } = annuity(i, n, at), fromStart = mul(start, growth), still = sub(goal, fromStart);
  if (sign(still) < 0) return cmp(growth, GROWTH) >= 0 ? refused("28 digits") : refused("the start alone grows to more than the goal");
  const payment = div(still, factor), money = rounded(payment, round), reached = add(fromStart, mul(money, factor)), places = moneyPlaces(round);
  const answer = { value: money, steps: [...rateLines(i, period), line("growth", growth, 6, { optional: !sign(i) }),
    ...(sign(start) ? [cash("from the start", fromStart, places), cash("still needed", still, places)] : []),
    line("each payment adds", factor, 6, { words: !sign(i) }), cash("payment", payment, places),
    line("rounded", money, "exact", { words: true }), line("check", reached, 6, { loose: true, note: /grow/i })] };
  // Nothing left to pay, and a payment that is rounded away to 0, may be refused.
  if (!sign(still) || !sign(money)) answer.either = true;
  return fits(answer, [goal, fromStart, reached], growth, factor);
}
const neededArgs = () => [positive(), pick(0, 2) ? "0" : cents(pick(1, 100000)), rate(), every(), count(), when(), split(), word(rounding())];
run("savings_needed", savingsNeeded, () => {
  const args = neededArgs();
  if (pick(0, 1)) args[0] = `${pick(1, 900)}00000`;
  return args;
}, [[0, NOT_ABOVE_0], [1, BELOW_0], [2, BAD_RATE], [4, BAD_COUNT]], worked);
for (const args of [["1000", "1000", "10", "year", "2", "end", "divided", "2h"], ["1000", "1000", "0", "month", "12", "end", "divided", "2h"],
  ["1210", "1000", "10", "year", "2", "end", "divided", "2h"], ["1209.99", "1000", "10", "year", "2", "end", "divided", "2h"],
  ["1210.01", "1000", "10", "year", "2", "end", "divided", "2a"], ["100.05", "0", "0", "month", "10", "end", "divided", "2e"],
  ["0.01", "0", "12", "month", "120", "end", "divided", "2h"], ["1000000000000000", "0", "12", "week", "5200", "beginning", "root", "2a"],
  ["100", "0", "-50", "year", "30", "end", "divided", "2a"]]) ask("savings_needed", args, savingsNeeded(...args), worked, "savings_needed at a limit");

// The payment reaches the goal in savings_plan, and one paisa less does not; and that many payments are needed.
for (let done = 0; done < 120;) {
  const goal = `${pick(1000, 9000000)}`, percent = one(["12", "7", "0", "9.5", "0.01", "25", "-8"]), period = every();
  const n = `${pick(1, 120)}`, at = when(), how = split(), start = pick(0, 2) ? "0" : `${pick(1, 300)}`;
  const first = [goal, start, percent, period, n, at, how, "2a"], right = savingsNeeded(...first);
  if (right.refused || right.either) continue;
  done += 1;
  const reply = ask("savings_needed", first, right);
  if (!reply) continue;
  const payment = F(reply.json.value);
  for (const [less, reaches] of [[ZERO, true], [E(-2), false]]) {
    const args = [start, show(sub(payment, less)), percent, period, n, at, how, "10t"], plan = savingsPlan(...args);
    if (plan.refused) continue;
    const answer = ask("savings_plan", args, plan, withFields);
    if (answer) cross("cross: payment needed", (cmp(F(answer.value), F(goal)) >= 0) === reaches, `${args.join("|")} gives ${answer.value}, goal ${goal}`);
  }
  if (sign(F(percent)) >= 0) {
    const args = [goal, start, show(payment), percent, period, at, how];
    const answer = ask("payments_to_goal", args, paymentsToGoal(...args), worked);
    // The paisa that rounding up adds can save payments when each one grows very much. Never can it need more.
    const small = cmp(mul(annuity(perPeriod(percent, period, how), Number(n), at).factor, E(-2)), payment) < 0;
    const got = Number(answer?.json.value);
    if (answer) cross("cross: payments to the goal", got === Number(n) || got < Number(n) && !small, `${args.join("|")} gives ${got}, not ${n}`);
  }
}

// 4. How many payments until a goal. -------------------------------------------------------------------------------
function paymentsToGoal(goalText, startText, paymentText, percent, period, at, how) {
  const goal = F(goalText), start = F(startText), payment = F(paymentText), i = perPeriod(percent, period, how);
  if (sign(start) < 0 || cmp(goal, start) <= 0 || sign(payment) <= 0 || !i) return refused("goal");
  const g = add(ONE, i);
  let value = start, before = start, n = 0;
  while (cmp(value, goal) < 0) {
    if (n === 5200) return refused("the goal is not reached within 5200 payments");
    before = value;
    value = at === "beginning" ? mul(add(value, payment), g) : add(mul(value, g), payment);
    n += 1;
    if (cmp(value, DECIMAL) > 0) break;
  }
  const answer = { value: [BigInt(n), 1n], steps: [...rateLines(i, period), line("payments", [BigInt(n), 1n], "exact", { words: true }),
    // The library may say "period by period" here: then only the values are compared.
    ...(n > 1 ? [cash("value one payment before", before, 2, { words: true })] : []), cash("value then", value, 2, { words: true })] };
  return fits(answer, [value]);
}
const toGoalArgs = () => {
  const payment = positive(), n = pick(0, 29) === 0 ? pick(1000, 5200) : pick(1, 80);
  const start = pick(0, 2) ? "0" : cents(pick(1, 100000));
  const goal = show(add(F(start), mul(F(payment), [BigInt(n * 100 + pick(0, 99)), 100n])));
  return [goal, start, payment, rate(), every(), when(), split()];
};
run("payments_to_goal", paymentsToGoal, toGoalArgs, [[0, ["0", "-1"]], [1, BELOW_0], [2, NOT_ABOVE_0], [3, BAD_RATE]], worked);
for (const args of [["520000", "0", "100", "0", "week", "end", "divided"], ["520000.01", "0", "100", "0", "week", "end", "divided"],
  ["520100", "0", "100", "0", "week", "beginning", "divided"], ["100", "100", "10", "12", "month", "end", "divided"],
  ["99", "100", "10", "12", "month", "end", "divided"], ["1000000", "0", "100", "-50", "month", "end", "divided"],
  ["100", "0", "100", "-50", "month", "beginning", "divided"], ["100", "0", "100", "-50", "month", "end", "divided"],
  ["201", "0", "100", "12", "month", "end", "divided"], ["101", "0", "100", "12", "month", "beginning", "divided"],
  ["300", "0", "100", "100", "year", "end", "divided"], ["300.01", "0", "100", "100", "year", "end", "divided"],
  ["600", "0", "100", "100", "year", "beginning", "root"], ["1000", "999", "0.5", "12", "month", "end", "divided"]]) {
  ask("payments_to_goal", args, paymentsToGoal(...args), worked, "payments_to_goal at a limit");
}
// Goals that are reached exactly.
for (let i = 0; i < 60; i += 1) {
  const payment = cents(pick(1, 100000)), n = pick(1, 6), at = when();
  const [percent, period] = one([["0", "month"], ["100", "year"], ["12", "month"], ["25", "year"]]);
  const goal = show(mul(F(payment), annuity(perPeriod(percent, period, "divided"), n, at).factor));
  const args = [goal, "0", payment, percent, period, at, "divided"];
  ask("payments_to_goal", args, paymentsToGoal(...args), worked, "payments_to_goal, reached exactly");
}

// 5. Inflation. ----------------------------------------------------------------------------------------------------
function realReturn(percent, inflation) {
  const r = F(percent), f = F(inflation);
  if (cmp(r, [-100n, 1n]) <= 0 || cmp(f, [-100n, 1n]) <= 0) return refused("-100");
  const money = add(ONE, div(r, HUNDRED)), prices = add(ONE, div(f, HUNDRED));
  const real = mul(sub(div(money, prices), ONE), HUNDRED), simple = sub(r, f);
  // The remark has the difference in it, whenever the two are not the same.
  const far = cmp(size(sub(real, simple)), E(-2)) > 0;
  const remark = (notes) => !far || (plain(notes).match(/\d+(\.\d+)?/g) ?? []).some((x) => cmp(size(sub(F(x), size(simple))), E(-2)) < 0);
  const answer = { value: real, nearValue: true, remark,
    steps: [line("growth of money", money), line("growth of prices", prices), line("real return", real, 6, { percent: true })] };
  return fits(answer, [real, money, prices], prices);
}
const yearly = () => one(["0", "6", "5.5", "-3", "0.01", "25", "100", "-99", cents(pick(-9999, 30000)), cents(pick(1, 2000)), `${pick(1, 20)}`]);
run("real_return", realReturn, () => {
  const a = yearly();
  return [a, pick(0, 7) ? yearly() : a];
}, [[0, ["-100", "-101"]], [1, ["-100", "-101"]]], worked);

for (const [kind, name, later] of [["future_cost", "cost then", true], ["todays_money", "worth today", false]]) {
  const compute = (amountText, inflation, yearsText, roundText) => {
    const amount = F(amountText), f = F(inflation), n = Number(yearsText), round = asRound(roundText);
    if (sign(amount) <= 0 || cmp(f, [-100n, 1n]) <= 0 || n > 200) return refused("amount");
    const growth = power(add(ONE, div(f, HUNDRED)), n), exact = later ? mul(amount, growth) : div(amount, growth), money = rounded(exact, round);
    const answer = { value: money, steps: [line("growth of prices", growth), cash(name, exact, moneyPlaces(round)), line("rounded", money, "exact", { words: true })] };
    if (!sign(money)) answer.either = true;
    // 28 digits hold no such number, so rounding it up cannot be seen. No random cases are made of it.
    if (cmp(exact, TINY) < 0 && !!sign(money) || !later && cmp(growth, E(-8)) < 0) answer.unseen = true;
    return fits(answer, [exact], growth);
  };
  run(kind, compute, () => [positive(), yearly(), `${one([0, 1, 2, 5, 10, pick(0, 30), pick(0, 200)])}`, word(rounding())],
    [[0, NOT_ABOVE_0], [1, ["-100", "-101"]], [2, ["201"]]], worked);
  for (const args of [["100", "6", "0", "2h"], ["100", "6", "200", "2h"], ["100", "-99.99", "200", "2h"], ["100", "1000", "200", "2h"],
    ["0.000001", "5", "1", "2h"]]) ask(kind, args, compute(...args), worked, `${kind} at a limit`);
  for (let i = 0; i < 40; i += 1) {
    const places = pick(0, 4), half = [BigInt(pick(0, 99999)) * 10n + 5n, 10n ** BigInt(places + 1)], percent = one(["25", "100", "60", "-50"]), n = pick(0, 3);
    const growth = power(add(ONE, div(F(percent), HUNDRED)), n), needed = later ? div(half, growth) : mul(half, growth), text = show(needed);
    if (cmp(F(text), needed)) continue;
    const args = [text, percent, `${n}`, `${places}${WAYS[i % 7]}`];
    ask(kind, args, compute(...args), worked, `${kind}, exactly one half`);
  }
}

// 6. Taking money out. ---------------------------------------------------------------------------------------------
function withdrawal(amountText, percent, period, countText, at, how, leftText, roundText) {
  const amount = F(amountText), left = F(leftText), n = Number(countText), i = perPeriod(percent, period, how), round = asRound(roundText);
  if (sign(amount) <= 0 || sign(left) < 0 || n < 1 || n > 5200 || !i) return refused("amount");
  const g = add(ONE, i), growth = power(g, n), kept = div(left, growth), take = sub(amount, kept);
  if (sign(take) <= 0) return refused("take out");
  let exact = sign(i) ? div(mul(take, i), sub(ONE, div(ONE, growth))) : div(take, [BigInt(n), 1n]);
  if (at === "beginning" && sign(i)) exact = div(exact, g);
  const money = rounded(exact, round), places = moneyPlaces(round);
  const answer = { value: money, steps: [...rateLines(i, period), line("growth", growth, 6, { optional: !sign(i) }),
    ...(sign(left) ? [cash("kept for the end", kept, places), cash("to take out", take, places)] : []),
    cash("withdrawal", exact, places), line("rounded", money, "exact", { words: true })] };
  if (!sign(money) || cmp(take, mul(amount, E(-14))) < 0) answer.either = true;
  return fits(answer, [amount, kept, exact, div(ONE, growth)], growth);
}
const takeArgs = () => [pick(0, 1) ? `${pick(1, 900)}00000` : positive(), rate(), every(), count(), when(), split(),
  pick(0, 2) ? "0" : cents(pick(1, 1000000)), word(rounding())];
run("withdrawal", withdrawal, takeArgs, [[0, NOT_ABOVE_0], [1, BAD_RATE], [3, BAD_COUNT], [6, BELOW_0]], worked);
for (const args of [["1000", "0", "month", "10", "end", "divided", "1000", "2h"], ["1000", "0", "month", "10", "end", "divided", "999.99", "2h"],
  ["500", "100", "year", "1", "end", "divided", "1000", "2h"], ["500", "100", "year", "1", "beginning", "divided", "1000.01", "2h"],
  ["500", "100", "year", "1", "end", "root", "999.99", "2h"], ["1000", "12", "month", "12", "end", "divided", "100000", "2h"],
  ["1000000", "9", "week", "5200", "beginning", "root", "0", "2h"], ["1000", "-50", "year", "10", "end", "divided", "5", "2h"],
  ["100.125", "0", "year", "1", "end", "divided", "0", "2e"]]) ask("withdrawal", args, withdrawal(...args), worked, "withdrawal at a limit");
for (let i = 0; i < 80; i += 1) {
  // One withdrawal: at the end it is the amount with its interest, less what is left.
  const places = pick(0, 3), amount = cents(pick(1, 1000000) * 12), percent = one(["7", "25", "100", "0"]), left = cents(pick(0, 100));
  const args = [show(add(F(amount), [5n, 10n ** BigInt(places + 1)])), percent, one(["year", "month"]), "1", "end", "divided", left, `${places}${WAYS[i % 7]}`];
  const right = withdrawal(...args);
  if (!right.refused) ask("withdrawal", args, right, worked, "withdrawal, one of them");
}

// 7. How long the money lasts. -------------------------------------------------------------------------------------
function howLong(amountText, takenText, percent, period, at, how, roundText) {
  const amount = F(amountText), taken = F(takenText), i = perPeriod(percent, period, how), round = asRound(roundText);
  if (sign(amount) <= 0 || sign(taken) <= 0 || !i) return refused("amount");
  const g = add(ONE, i), begins = at === "beginning";
  const after = (b) => (begins ? mul(sub(b, taken), g) : sub(mul(b, g), taken));
  // At the beginning, a withdrawal of all there is leaves nothing that could earn interest.
  const empty = begins && cmp(taken, amount) > 0, first = empty ? ZERO : mul(begins ? sub(amount, taken) : amount, i);
  const lines_ = [...rateLines(i, period), line(`interest of the first ${period}`, first, 2, empty ? { words: true } : {})];
  const firstFull = begins ? cmp(amount, taken) >= 0 : cmp(mul(amount, g), taken) >= 0;
  if (firstFull && cmp(after(amount), amount) >= 0) {
    return fits({ value: ZERO, fields: { answer: "forever" },
      steps: [...lines_, line(`left after the first ${period}`, after(amount), 2, { note: /never/i })] }, [amount, first]);
  }
  let balance = amount, full = 0, last;
  for (;;) {
    const there = begins ? balance : mul(balance, g);
    if (cmp(there, taken) < 0) { last = there; break; }
    if (full === 5200) return refused("5200");
    balance = begins ? mul(sub(there, taken), g) : sub(there, taken);
    full += 1;
    if (!sign(balance)) { last = ZERO; break; }
  }
  const money = rounded(last, round), count_ = [BigInt(full), 1n];
  const answer = { value: count_, fields: { answer: "times", full: count_, last: money },
    steps: [...lines_, line("full withdrawals", count_, "exact", { words: true }), line("last withdrawal", money, "exact", { words: true, least: 0 })] };
  if (full === 5200 && sign(money)) answer.either = true;
  return fits(answer, [amount, taken, first]);
}
function lastsJudge(reply, right) {
  const { answer, full, last } = right.fields;
  if (reply.answer !== answer) return `the answer is ${reply.answer}, not ${answer}`;
  if (full && !(same(reply.full, full) && same(reply.last, last))) return `${reply.full} times and ${reply.last}, not ${show(full)} and ${show(last)}`;
  return worked(reply, right);
}
const lastingArgs = () => {
  const amount = positive(), period = every(), n = pick(0, 29) === 0 ? pick(500, 5000) : pick(1, 100), percent = rate();
  // Mostly a part of the amount, sometimes just about the interest of one period, and sometimes more than all of it.
  const taken = one([() => show(rounded(div(F(amount), [BigInt(n), 1n]), { places: 6, way: "a" })),
    () => show(rounded(div(F(amount), [BigInt(n), 1n]), { places: 6, way: "a" })),
    () => show(rounded(size(mul(F(amount), [BigInt(pick(50, 300)), BigInt(10000 * EVERY[period])])), { places: 6, way: "a" })),
    () => show(mul(F(amount), [BigInt(pick(90, 300)), 100n]))])();
  return [amount, sign(F(taken)) ? taken : "1", percent, period, when(), split(), word(rounding())];
};
run("how_long", howLong, lastingArgs, [[0, NOT_ABOVE_0], [1, NOT_ABOVE_0], [2, BAD_RATE]], lastsJudge, 260);
for (const args of [["1000", "10", "12", "month", "end", "divided", "2h"], ["1000", "10.000001", "12", "month", "end", "divided", "2h"],
  ["1010", "10", "12", "month", "beginning", "divided", "2h"], ["1000", "10", "12", "month", "beginning", "divided", "2h"],
  ["520000", "100", "0", "week", "end", "divided", "2h"], ["520100", "100", "0", "week", "end", "divided", "2h"],
  ["520001", "100", "0", "week", "end", "divided", "2h"], ["100", "500", "12", "month", "end", "divided", "2h"],
  ["100", "500", "12", "month", "beginning", "divided", "2h"], ["100", "101", "12", "month", "end", "divided", "2h"],
  ["100", "100", "12", "month", "beginning", "divided", "2h"], ["300", "100.001", "0", "month", "end", "divided", "2h"],
  ["299.999", "100", "0", "month", "end", "divided", "2h"], ["1500", "800", "100", "year", "end", "root", "2h"],
  ["1000000", "0.01", "-50", "year", "end", "divided", "2h"], ["1000000000", "1", "0.01", "week", "end", "divided", "2h"]]) {
  ask("how_long", args, howLong(...args), lastsJudge, "how_long at a limit");
}
// The withdrawal of `withdrawal`, cut after 10 places, lasts exactly its count.
for (let done = 0; done < 100;) {
  const amount = `${pick(1000, 900000)}`, percent = one(["12", "7", "0", "9.5", "0.01", "-8"]), period = every(), n = `${pick(1, 100)}`, at = when(), how = split();
  const first = [amount, percent, period, n, at, how, "0", "10t"], right = withdrawal(...first);
  if (right.refused || right.either) continue;
  done += 1;
  const reply = ask("withdrawal", first, right);
  if (!reply) continue;
  const args = [amount, show(F(reply.json.value)), percent, period, at, how, "2h"], answer = ask("how_long", args, howLong(...args), lastsJudge);
  if (answer) cross("cross: it lasts its count", answer.full === n && !sign(F(answer.last)), `${args.join("|")} gives ${answer.full} and ${answer.last}, not ${n} and 0`);
}
// Payments that never rise are a savings_plan.
for (let done = 0; done < 60;) {
  const start = `${pick(0, 100000)}`, payment = `${pick(1, 100000)}`, percent = one(["12", "7", "0", "-3"]), period = every(), y = pick(1, 10), at = when(), how = split();
  const first = [start, payment, "0", percent, period, `${y}`, at, how, "2h"];
  const second = [start, payment, percent, period, `${y * EVERY[period]}`, at, how, "2h"];
  done += 1;
  const a = askRising(first), b = ask("savings_plan", second, savingsPlan(...second), withFields);
  if (a && b) cross("cross: no rise", !cmp(F(a.json.value), F(b.value)) && !cmp(F(a.json.paid), F(b.paid)), `${first.join("|")} gives ${a.json.value}, savings_plan ${b.value}`);
}

for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(44), String(n).padStart(5));
console.log(`${lines} printed lines calculated again`);
console.log(`not calculated, only words: ${Object.entries(wordsSeen).map(([name, n]) => `${name} ${n}`).join(", ") || "none"}`);
console.log(`${either} cases at the edge of 28 digits or of 0, where a refusal is accepted too`);
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong || !total ? 1 : 0);
