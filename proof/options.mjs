// Claim: e^x, the logarithm, the normal distribution, the price of an option and its risks, the volatility that a price
// speaks of, put-call parity, the tree for early use and the money on the last day (version 0.6) give the numbers of
// their definitions, refuse what would mislead, and every printed line gives its result again.
//
// How the right values are worked out, from the specification alone, with whole numbers (BigInt) scaled by 10^60:
//   e^x, ln x, N(x)  the series of calculator.mjs, with 100 decimals inside. Before anything else they are compared with
//                    known digits, and a tail of N with Laplace's continued fraction, which has nothing to do with them.
//   prices           the formula of Black, Scholes and Merton as the specification writes it. Its risks are compared with
//                    the slopes of this price, found by moving each number a little.
//   volatility       halving, until the two ends are 10^-40 apart.
//   trees            every node, from the last day back to the first.
//   rounding         in all seven ways. What lies behind the 21st digit is cut first, as the guide of the library says.
//                    Where the last digits of a price decide the rounding, both results pass.
// A number of the reply may differ from the right one by what a cut after 15 places can do, and by 1 in 10^12 of itself.
// e^x, ln and N are held to the errors that the specification names. Each printed formula is typed into calculator.mjs
// and must give the printed result within half a unit of the last place (of the sixth place when fewer are printed:
// zeros at the end are left out). A line with more than six places is an input of a later line, and there 1 in 10^11 of
// the number is enough. Formulas in words are counted by name and listed.
//
// Cross-checks need no formula: a call, a put and parity fit together; the volatility read from a price is the one that
// made it; a tree with 500 steps comes near the formula; early use is never worth less; a call on a share without
// dividend is worth no more with early use.
//
//   node options.mjs             the same cases for everybody
//   node options.mjs 7           other cases
//   node options.mjs --spoil     changes a number in every 50th reply, and must find all of these
import { call } from "./lab.mjs";
import { evaluate, parse, round, show, exp, ln, normal, pi, ONE } from "./calculator.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];
const list = (n, make) => Array.from({ length: n }, (_, k) => make(k));

// Numbers scaled by 10^60. ------------------------------------------------------------------------------------------
const abs = (x) => (x < 0n ? -x : x);
const larger = (a, b) => (a > b ? a : b);
const times = (a, b) => (a * b) / ONE;
const over = (a, b) => (a * ONE) / b;
const N = (n) => BigInt(n) * ONE;
const E = (power) => (power < 0 ? ONE / 10n ** BigInt(-power) : ONE * 10n ** BigInt(power));
const HUNDRED = N(100);
function sqrt(x) {
  const all = x * ONE;
  if (all === 0n) return 0n;
  let guess = 1n << BigInt(Math.ceil(all.toString(2).length / 2));
  for (;;) {
    const next = (guess + all / guess) >> 1n;
    if (next >= guess) return guess;
    guess = next;
  }
}
const ROOT_TWO_PI = sqrt(2n * pi);
const height = (x) => over(exp(-times(x, x) / 2n), ROOT_TWO_PI);
const F = (text) => parse(String(text));

const WAYS = [..."ehztacf"]; // half to even, half up, half down, cut off, away from 0, up, down
const asRound = (text) => ({ places: Number(text.slice(0, -1)), way: text.at(-1) });
/** Rounded to places. First it is cut to 21 digits (up to 23 when the places need them), because the guide of the
 *  library says that what lies behind them is noise. */
function rounded(exact, { places, way }) {
  const long = String(abs(exact) / ONE).length;
  const more = long + places <= 19 ? 21 - long : long + places <= 23 ? 24 - long : 0;
  return round(more ? round(exact, more) : exact, places, way);
}

// Checking a reply. ------------------------------------------------------------------------------------------------
const cases = {}, wordsSeen = {}, remarks = [new Set(), new Set()];
let total = 0, replies = 0, wrong = 0, spoiled = 0, found = 0, lines = 0, either = 0;

const NUMBER = /^-?\d+(\.\d+)?$/;
/** Is the text this number? `slack` is what 28 digits may leave on top. */
function near(text, value, slack = 0n) {
  if (!NUMBER.test(String(text))) return false;
  const off = abs(F(text) - value);
  // A result that is next to nothing beside the numbers it comes from is given as 0.
  if (F(text) === 0n && off <= slack * 10n ** 4n) return true;
  return off <= E(-15) + slack || off * 10n ** 12n <= abs(value) + slack * 10n ** 12n;
}
/** The roundings of every number from `price - noise` to `price + noise`. */
function around(price, noise, rounding) {
  const unit = E(-rounding.places), from = rounded(price > noise ? price - noise : 0n, rounding), to = rounded(price + noise, rounding);
  return list(Number((to - from) / unit) + 1, (k) => from + N(k) * unit);
}
const same = (text, value) => NUMBER.test(String(text)) && F(text) === value;
/** May the printed text stand for this number? `least` places count when fewer are printed. */
function within(shown, value, least, noise = 0n) {
  const printed = shown.split(".")[1]?.length ?? 0, off = abs(F(shown) - value);
  const half = E(-Math.max(least, printed)) / 2n;
  return off <= half + abs(value) / 10n ** 21n + noise || printed > 6 && off <= abs(value) / 10n ** 11n + noise;
}
/** One expected line. `noise` is what the last digits of large inputs may leave. */
const line = (name, value, more = {}) => ({ name, value, least: 6, noise: E(-21), ...more });
const pct = (name, value, more = {}) => line(name, value, { percent: true, ...more });
const roundedLine = (value, rounding, more = {}) => line("rounded", value, { rounding, exact: true, ...more });

function recalculated(step, want) {
  const shown = step.shown.replace(/%$/, "");
  let value;
  try { value = evaluate(step.formula); } catch (error) {
    if (!error.message.startsWith("words")) return `${step.name}: ${step.formula}: ${error.message}`;
    wordsSeen[step.name] = (wordsSeen[step.name] ?? 0) + 1;
    return want.words ? "" : `${step.name}: "${step.formula}" are words where a formula belongs`;
  }
  lines += 1;
  if (within(shown, value, want.least, want.noise)) return "";
  // A long number whose last places happen to be 0 is printed short: then the printed one is the right one, and the
  // formula, with its inputs cut, comes within 1 in 10^11 of it.
  const short = abs(F(shown) - want.value) <= want.noise && abs(value - F(shown)) <= abs(value) / 10n ** 11n;
  return short ? "" : `${step.name}: ${step.formula} is not ${step.shown}`;
}
function stepsFault(steps, right) {
  let j = 0, before = null;
  for (const step of steps) {
    const want = right[j];
    j += 1;
    if (!want || want.name !== step.name) break;
    const shown = String(step.shown).replace(/%$/, "");
    if (/%$/.test(step.shown) !== Boolean(want.percent)) return `${step.name}: "${step.shown}" ${want.percent ? "lacks" : "has"} a %`;
    if (!NUMBER.test(shown)) return `${step.name}: "${step.shown}" is not a number`;
    const values = [want.value, ...(want.also ?? [])];
    if (!values.some((v) => (want.exact ? same(step.value, v) : near(step.value, v, want.slack)))) return `${step.name} has the value ${step.value}, not ${show(values[0], 30)}`;
    if (!values.some((v) => (want.exact ? same(shown, v) : within(shown, v, want.least, want.noise + (want.slack ?? 0n))))) return `${step.name} shows ${step.shown}, not ${show(values[0], 30)}`;
    // A money line before its rounding may well say 0: it shows only what the rounding needs.
    if (!want.exact && !want.money && F(shown) === 0n && abs(values[0]) > E(-12)) return `${step.name} shows 0 for a number that is not 0`;
    if (want.rounding) {
      if (!/^to /.test(step.formula)) return `rounded: "${step.formula}" does not say how`;
      // Where the line before does not settle the rounding, it has too few digits.
      if (want.shows && (!before || rounded(F(before), want.rounding) !== F(shown))) return `rounded: ${before} ${step.formula} is not ${step.shown}`;
    } else {
      const fault = recalculated(step, want);
      if (fault) return fault;
    }
    if (want.note && !want.note.every((note) => note.test(step.note))) return `${step.name}: the remark "${step.note}" does not have ${want.note}`;
    before = shown;
  }
  if (j !== right.length || steps.length !== right.length || steps.some((s, k) => s.name !== right[k].name)) {
    return `the steps are ${steps.map((x) => x.name).join(", ")}, not ${right.map((x) => x.name).join(", ")}`;
  }
  return "";
}
const plain = (text) => String(text).replace(/(\d),(?=\d)/g, "$1");
function textFault(text, steps) {
  const all = plain(text), missing = steps.find((s) => !all.includes(`= ${plain(s.shown)}`) || !all.includes(plain(s.name)));
  return missing ? `the text has no line "${missing.name} = ${missing.shown}"` : "";
}
/** A Worked: the value, the lines and the text. */
function worked(reply, right) {
  const json = reply.json;
  const values = [right.value, ...(right.also ?? [])];
  if (!values.some((v) => (right.exact ? same(json.value, v) : near(json.value, v, right.slack)))) return `the value is ${json.value}, not ${show(values[0], 30)}`;
  return stepsFault(json.steps, right.steps) || textFault(reply.text, json.steps);
}

// --spoil ------------------------------------------------------------------------------------------------------------
function numbers(object, out = []) {
  for (const [key, value] of Object.entries(object)) {
    if (["name", "formula", "note", "title", "text", "sources"].includes(key)) continue;
    if (value !== null && typeof value === "object") numbers(value, out);
    else if (typeof value === "number" || /^-?\d+(\.\d+)?%?$/.test(String(value))) out.push([object, key]);
  }
  return out;
}
function spoil(reply) {
  if (reply.error !== undefined) return { json: { value: "1", steps: [] }, text: "", value: "x" };
  const copy = structuredClone(reply), places = numbers(copy), [object, key] = places[spoiled * 7 % places.length];
  object[key] = object[key].replace(/^-?/, "$&9");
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
        : !(right.refused || right.either) ? `refused: ${reply.error}`
          : right.reason && !right.reason.test(reply.error) ? `the reason is "${reply.error}", not ${right.reason}`
            : /[a-z]+ [a-z]+/i.test(reply.error) ? "" : `a refusal without words: "${reply.error}"`;
    } else fault = !right.refused ? judge(reply, right) : right.either ? "" : `it was not refused; expected a reason about "${right.refused}"`;
  } catch (error) { fault = `the reply cannot be read: ${error.message}`; }
  if (!fault) return changed ? null : given;
  wrong += 1;
  found += changed;
  if (wrong - found <= 5 && (!SPOIL || !changed)) console.log(`WRONG   ${request}\n  ${fault}`);
  return null;
}
function cross(kind, ok, what) {
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  if (ok) return;
  wrong += 1;
  if (wrong - found <= 5) console.log(`WRONG   ${kind}: ${what}`);
}
const refused = (why, reason) => ({ refused: why, reason });
const style = () => one(["P", "I", "W"]);
const ask = (kind, args, right, judge = worked, label = kind) =>
  check(right.refused ? `${label}, to refuse` : label, `${style()}|${kind}|${args.join("|")}`, right, judge);
function run(kind, compute, make, judge = worked, good = 200) {
  for (let done = 0, tries = 0; done < good && tries < good * 30; tries += 1) {
    const args = make(), right = compute(...args);
    if (right.unseen) continue;
    ask(kind, args, right, judge);
    done += 1;
  }
}
const limits = (kind, compute, all, judge = worked, label = `${kind} at a limit`) => all.forEach((args) => ask(kind, args, compute(...args), judge, label));

// 0. The reference itself. ------------------------------------------------------------------------------------------
{
  const knows = (what, got, digits) => cross("reference: known digits", abs(got - F(digits)) <= E(-(digits.split(".")[1].length - 2)), `${what} is ${show(got, 50)}`);
  knows("e", exp(ONE), "2.71828182845904523536028747135266249775724709369995");
  knows("e^10", exp(N(10)), "22026.4657948067165169579006452842443663535126185568");
  knows("e^-1", exp(-ONE), "0.3678794411714423215955237701614608674458");
  knows("ln 2", ln(N(2)), "0.69314718055994530941723212145817656807550013436026");
  knows("ln 10", ln(N(10)), "2.30258509299404568401799145468436420760110148862877");
  knows("pi", pi, "3.14159265358979323846264338327950288419716939937511");
  knows("N(1)", normal(ONE), "0.8413447460685429485852325456320379224779");
  knows("N(1.96)", normal(F("1.96")), "0.975002104851779565863415730916");
  // N(2^(1/2)) is (1 + erf 1) / 2.
  knows("N(2^(1/2))", normal(sqrt(N(2))), "0.921350396474857434670610317541");
  for (const text of ["5", "9", "12", "14", "17", "20.5"]) {
    const x = F(text);
    let below = x;
    for (let n = 600; n > 0; n -= 1) below = x + over(N(n), below);
    const tail = over(height(x), below);
    cross("reference: a tail the other way", abs(normal(-x) - tail) * 10n ** 20n <= tail, `N(-${text})`);
  }
}

// 1. e^x, ln and N. -------------------------------------------------------------------------------------------------
const decimalText = (most = 12) => `${one(["", "-"])}${pick(0, most)}.${String(pick(0, 999999999)).padStart(9, "0")}`;
function expOf(text) {
  const x = F(text);
  if (x > N(60)) return refused("too large", /28 digits/);
  if (x < N(-65)) return { value: 0n, error: 0n };
  const value = exp(x);
  // Up to 40: 24 digits that count, as far as 28 places allow. Above, the specification names no precision.
  const error = x <= 0n ? E(-26) : larger(value / 10n ** (x <= N(40) ? 23n : 19n), E(-26));
  return { value, error };
}
function lnOf(text) {
  const x = F(text);
  if (x <= 0n) return refused("a logarithm", /above 0/);
  return { value: ln(x), error: E(-24) };
}
function normalOf(text) {
  const x = F(text), value = normal(x);
  if (x === 0n) return { value: ONE / 2n, error: 0n };
  // Below -12 the tail is below 10^-28, and it may be 0.
  return { value, error: x < N(-12) ? E(-28) : E(-22) };
}
const valueJudge = (reply, right) => {
  if (!NUMBER.test(String(reply.value))) return `the value is ${reply.value}`;
  return abs(F(reply.value) - right.value) <= right.error ? "" : `the value is ${reply.value}, not ${show(right.value, 30)}`;
};
const tiny = () => `${one(["", "-"])}0.${"0".repeat(pick(0, 20))}${pick(1, 99999)}`;
run("exp", expOf, () => [one([() => decimalText(1), () => decimalText(39), () => decimalText(64), tiny, () => `${pick(-70, 60)}`])()], valueJudge, 400);
limits("exp", expOf, ["0", "1", "-1", "40", "-40", "59.999", "60", "-65", "-65.0001", "-64", "-1000000", "0.5", "0.0000000000000000000000000001"].map((x) => [x]), valueJudge);
limits("exp", expOf, ["60.0001", "61", "1000", "100000000000000000000"].map((x) => [x]), valueJudge);
run("ln", lnOf, () => [one([() => `${pick(1, 100000)}`, () => `${pick(0, 9)}.${String(pick(1, 999999999)).padStart(9, "0")}`,
  () => `${pick(1, 99999)}${"0".repeat(pick(0, 22))}`, () => `0.${"0".repeat(pick(0, 22))}${pick(1, 99999)}`, () => `1.${"0".repeat(pick(1, 22))}${pick(1, 999)}`])()], valueJudge, 400);
limits("ln", lnOf, ["1", "2", "0.5", "10", "0.9999999999999999999999999999", "1.0000000000000000000000000001", "0.0000000000000000000000000001", "79228162514264337593543950335"].map((x) => [x]), valueJudge);
limits("ln", lnOf, ["0", "-1", "-0.0000001"].map((x) => [x]), valueJudge);
run("normal", normalOf, () => [one([() => decimalText(1), () => decimalText(5), () => decimalText(13), () => decimalText(30), tiny])()], valueJudge, 400);
limits("normal", normalOf, ["0", "1", "-1", "1.96", "-1.96", "3", "-3", "6", "-6", "8", "-8", "10", "-10", "11", "-11", "12", "-12", "12.0000001",
  "-12.0000001", "15", "-15", "100", "-100", "100000000000000000000", "-100000000000000000000", "0.0000000000000000000000000001"].map((x) => [x]), valueJudge);
for (let n = 0; n < 60; n += 1) {
  const x = `${pick(0, 12)}.${String(pick(1, 999999)).padStart(6, "0")}`;
  const [a, b] = [x, `-${x}`].map((t) => call(`P|normal|${t}`));
  cross("cross: N(x) + N(-x) is 1", !a.error && !b.error && abs(F(a.value) + F(b.value) - ONE) <= E(-26), `${x}: ${a.value} and ${b.value}`);
}

// 2. Contracts. -----------------------------------------------------------------------------------------------------
/** The parts of a contract, or a refusal. */
function market(spotText, strikeText, yearsText, percentText, dividendText) {
  const S = F(spotText), K = F(strikeText), T = F(yearsText), percent = F(percentText), dividend = F(dividendText);
  if (S <= 0n || K <= 0n) return { bad: "spot and strike above 0" };
  if (T <= 0n || T > N(100)) return { bad: "years" };
  if ([percent, dividend].some((x) => x <= N(-100) || x > N(1000))) return { bad: "rates" };
  return { S, K, T, r: percent / 100n, q: dividend / 100n };
}
/** All parts of the formula at the volatility s, or null when e^(-rT) is too large for 28 digits. */
function black(m, s) {
  const { S, K, T, r, q } = m, rootT = sqrt(T);
  const rT = times(r, T), qT = times(q, T);
  if (-rT > N(60) || -qT > N(60)) return null;
  const d1 = over(ln(over(S, K)) + times(r - q + times(s, s) / 2n, T), times(s, rootT)), d2 = d1 - times(s, rootT);
  const worth = exp(-rT), kept = exp(-qT);
  const call_ = times(times(S, kept), normal(d1)) - times(times(K, worth), normal(d2));
  const put = times(times(K, worth), normal(-d2)) - times(times(S, kept), normal(-d1));
  const size = larger(times(S, kept), times(K, worth));
  return { d1, d2, worth, kept, call: call_, put, rootT, size };
}
const priceAt = (m, s, kind) => { const b = black(m, s); return b && (kind === "call" ? b.call : b.put); };
const TOO_LARGE = E(22);

function optionPrice(kind, spot, strike, years, percent, dividend, volatility, roundText) {
  const m = market(spot, strike, years, percent, dividend), s = F(volatility) / 100n, rounding = asRound(roundText);
  if (m.bad || F(volatility) <= 0n || F(volatility) > N(1000)) return refused(m.bad ?? "volatility");
  const b = black(m, s);
  if (!b) return refused("too large", /28 digits/);
  const raw = kind === "call" ? b.call : b.put, price = raw < 0n ? 0n : raw;
  // A price below a millionth of a millionth of a millionth of the share or the strike is given as 0.
  const noise = larger(b.size / (price * 10n ** 18n <= b.size ? 10n ** 18n : 10n ** 20n), E(-26));
  const value = rounded(price, rounding);
  const also = around(price, noise, rounding);
  const first = kind === "call" ? b.d1 : -b.d1, second = kind === "call" ? b.d2 : -b.d2;
  const name = (x) => `N(${kind === "call" ? "" : "-"}${x})`;
  const steps = [line("d1", b.d1), line("d2", b.d2, { noise: E(-15) }), line(name("d1"), normal(first)), line(name("d2"), normal(second)),
    ...(m.q ? [line("kept of the share", b.kept)] : []), line("worth of 1 later", b.worth),
    line("price", price, { noise, slack: noise, money: true, least: Math.min(6, rounding.places + 2) }), roundedLine(value, rounding, { also, shows: also.every((x) => x === value) })];
  const answer = { value, also, exact: true, steps, price, noise };
  if (b.size > TOO_LARGE) answer.either = answer.unseen = true;
  return answer;
}
const money = () => one([() => `${pick(1, 1000)}`, () => `${pick(50, 150)}`, () => `${pick(1, 100000)}.${String(pick(1, 99)).padStart(2, "0")}`, () => `${pick(10, 5000)}`])();
const strikeNear = (spot) => one([spot, spot, show(times(F(spot), N(pick(50, 150)) / 100n), 2), show(times(F(spot), N(pick(90, 110)) / 100n), 4), money()]);
const yearsText = () => one(["0.5", "0.25", "1", "2", "0.75", "0.08", "0.003", "5", "10", "30", `${pick(1, 36) / 12 === 0 ? 1 : pick(1, 10)}`, `0.${pick(1, 999)}`]);
const percentText = () => one(["5", "10", "0", "8", "7.25", "-1", "0.5", `${pick(0, 20)}`, `${pick(-3, 15)}.${pick(0, 99)}`]);
const dividendText = () => one(["0", "0", "0", "2", "5", "10", "-1", `${pick(0, 12)}.${pick(0, 99)}`]);
const volText = () => one(["20", "30", "15", "45", `${pick(1, 100)}`, `${pick(1, 99)}.${pick(0, 99)}`, "150", "5"]);
const optionKind = () => one(["call", "put"]);
const roundingText = () => one(["4h", "4h", "2h", "2h", "0h", "6h", "2t", "2a", "2c", "2f", "2e", "2z", "15h"]);
function contract() {
  const spot = money();
  return [optionKind(), spot, strikeNear(spot), yearsText(), percentText(), dividendText()];
}
const priceArgs = () => [...contract(), volText(), roundingText()];
run("option_price", optionPrice, priceArgs, worked, 500);
const BASE = ["call", "100", "95", "0.5", "5", "0", "20", "4h"];
const withArg = (at, value, base = BASE) => base.map((x, k) => (k === at ? value : x));
const both = (all) => all.flatMap((args) => [args, withArg(0, "put", args)]);
limits("option_price", optionPrice, both([BASE, withArg(2, "100"), withArg(1, "0.01"), withArg(1, "1000000"), withArg(1, "10000000"),
  withArg(3, "100"), withArg(3, "0.000001"), withArg(4, "0"), withArg(4, "1000"), withArg(4, "-99.99", withArg(3, "0.5")), withArg(5, "1000"),
  withArg(5, "-99"), withArg(6, "0.0001"), withArg(6, "1000"), withArg(6, "0.0001", withArg(2, "100")), withArg(6, "1000", withArg(3, "100")),
  withArg(4, "1000", withArg(3, "100")), withArg(5, "1000", withArg(3, "100")), ["call", "1", "1000", "0.01", "5", "0", "5", "2a"],
  ["call", "100", "160", "0.25", "5", "0", "10", "15h"], ["call", "100", "100", "1", "0", "0", "20", "6h"], ["call", "42", "40", "0.5", "10", "0", "20", "2h"]]));
limits("option_price", optionPrice, both([withArg(1, "0"), withArg(1, "-1"), withArg(2, "0"), withArg(2, "-5"), withArg(3, "0"), withArg(3, "-1"),
  withArg(3, "100.0001"), withArg(4, "-100"), withArg(4, "1000.01"), withArg(5, "-100"), withArg(5, "1000.01"), withArg(6, "0"), withArg(6, "-20"),
  withArg(6, "1000.01"), withArg(4, "-99.99", withArg(3, "100")), withArg(5, "-99.99", withArg(3, "100"))]));

// 3. The risks. ------------------------------------------------------------------------------------------------------
function risks(kind, spot, strike, years, percent, dividend, volatility) {
  const m = market(spot, strike, years, percent, dividend), s = F(volatility) / 100n;
  if (m.bad || F(volatility) <= 0n || F(volatility) > N(1000)) return refused(m.bad ?? "volatility");
  const b = black(m, s);
  if (!b) return refused("too large", /28 digits/);
  const { S, K, T, r, q } = m, up = kind === "call" ? 1n : -1n;
  const first = normal(up * b.d1), second = normal(up * b.d2), n = height(b.d1);
  const keptS = times(S, b.kept), worthK = times(K, b.worth);
  const delta = up * times(b.kept, first);
  const gamma = over(times(b.kept, n), times(times(S, s), b.rootT));
  const vega = times(times(keptS, n), b.rootT) / 100n;
  const theta = (-over(times(times(keptS, n), s), 2n * b.rootT) - up * times(times(r, worthK), second) + up * times(times(q, keptS), first)) / 365n;
  const rho = up * times(times(worthK, T), second) / 100n;
  const big = larger(1n * ONE, larger(b.size, times(b.size, larger(abs(r), abs(q)) + T)));
  const slack = big / 10n ** 21n;
  const name = (x) => `N(${kind === "call" ? "" : "-"}${x})`;
  const risk = (label, value, more = {}) => line(label, value, { note: [/[a-z]/i], noise: slack, slack, ...more });
  const steps = [line("d1", b.d1), line("d2", b.d2, { noise: E(-15) }), line(name("d1"), first), line(name("d2"), second), line("height at d1", n),
    ...(q ? [line("kept of the share", b.kept)] : []), line("worth of 1 later", b.worth),
    risk("delta", delta), risk("gamma", gamma, { slack: E(-18), noise: E(-20) }), risk("vega", vega), risk("theta a day", theta), risk("rho", rho)];
  const answer = { value: delta, values: { delta, gamma, vega, theta, rho }, steps, slack, m, s, kind };
  if (b.size > TOO_LARGE || abs(gamma) > TOO_LARGE) answer.either = answer.unseen = true;
  return answer;
}
function risksJudge(reply, right) {
  for (const [name, value] of Object.entries(right.values)) {
    if (!near(reply[name], value, name === "gamma" ? E(-18) : right.slack)) return `${name} is ${reply[name]}, not ${show(value, 30)}`;
  }
  return worked(reply, right);
}
const riskArgs = () => [...contract(), volText()];
run("option_risks", risks, riskArgs, risksJudge, 300);
limits("option_risks", risks, both([BASE.slice(0, 7), withArg(6, "0.0001").slice(0, 7), withArg(6, "1000").slice(0, 7), withArg(3, "100").slice(0, 7),
  withArg(3, "0.000001").slice(0, 7), withArg(5, "3").slice(0, 7), withArg(1, "10000000").slice(0, 7)]), risksJudge);
limits("option_risks", risks, both([withArg(1, "0"), withArg(2, "0"), withArg(3, "0"), withArg(6, "0"), withArg(4, "-100")].map((x) => x.slice(0, 7))), risksJudge);
// The formulas of the risks against the slopes of the price.
for (let n = 0; n < 60; n += 1) {
  const S = N(pick(50, 150)), m = { S, K: N(pick(50, 150)), T: N(pick(1, 40)) / 10n, r: N(pick(-2, 15)) / 100n, q: N(pick(0, 8)) / 100n };
  const s = N(pick(10, 60)) / 100n, h = E(-12), kind = optionKind();
  const right = risks(kind, show(S, 0), show(m.K, 0), show(m.T, 1), show(m.r * 100n, 0), show(m.q * 100n, 0), show(s * 100n, 0));
  const at = (change, vol = s) => priceAt({ ...m, ...change }, vol, kind);
  const slope = (more, less) => over(more - less, 2n * h);
  const found_ = {
    delta: slope(at({ S: S + h }), at({ S: S - h })),
    gamma: over(times(at({ S: S + E(-9) }) - 2n * at({}) + at({ S: S - E(-9) }), ONE), times(E(-9), E(-9))),
    vega: slope(at({}, s + h), at({}, s - h)) / 100n,
    theta: -slope(at({ T: m.T + h }), at({ T: m.T - h })) / 365n,
    rho: slope(at({ r: m.r + h }), at({ r: m.r - h })) / 100n,
  };
  cross("reference: risks are the slopes", Object.entries(found_).every(([name, v]) => abs(v - right.values[name]) <= E(-8)), `${kind} ${n}`);
}

// 4. The volatility that a price speaks of. --------------------------------------------------------------------------
const NOBODY = /nobody would pay/, ABOVE = /above what/, OUTSIDE = /between 0\.0001% and 1000%/, HARDLY = /hardly/;
function implied(kind, spot, strike, years, priceText, percent, dividend) {
  const m = market(spot, strike, years, percent, dividend), price = F(priceText);
  if (m.bad) return refused(m.bad);
  const b = black(m, ONE);
  if (!b) return refused("too large", /28 digits/);
  const share = times(m.S, b.kept), later = times(m.K, b.worth);
  const lowest = larger(0n, kind === "call" ? share - later : later - share), highest = kind === "call" ? share : later;
  const fine = b.size / 10n ** 20n;
  // Right at a bound, the last digits of e^(-rT) decide.
  const close = (x) => abs(price - x) <= fine && (x !== 0n);
  if (close(lowest) || close(highest)) return { either: true, unseen: true, refused: "a bound" };
  if (price <= lowest) return refused("nobody would pay", NOBODY);
  if (price >= highest) return refused("above what it can be", ABOVE);
  let low = E(-6), high = N(10);
  const perPoint = (s) => { const x = black(m, s); return times(times(share, height(x.d1)), x.rootT) / 100n; };
  if (priceAt(m, low, kind) > price + fine) return refused("outside the search", new RegExp(`${OUTSIDE.source}|${HARDLY.source}`));
  if (priceAt(m, high, kind) < price - fine) return refused("outside the search", new RegExp(`${OUTSIDE.source}|${HARDLY.source}`));
  if (priceAt(m, low, kind) > price - fine || priceAt(m, high, kind) < price + fine) return { either: true, unseen: true, refused: "the end of the search" };
  while (high - low > E(-40)) {
    const middle = (low + high) / 2n;
    if (priceAt(m, middle, kind) < price) low = middle; else high = middle;
  }
  const s = low, vega = perPoint(s), value = s * 100n;
  if (vega < E(-13)) return refused("hardly depends", HARDLY);
  // The price of the library is off by what its last digits allow, and the volatility by that divided by vega.
  const slack = over(larger(b.size, ONE) / 10n ** 20n, vega);
  const at = (text) => priceAt(m, F(text) / 100n, kind);
  const printed = round(value, 8);
  const steps = [
    line("lowest price", lowest, { words: lowest === 0n, noise: fine }), line("highest price", highest, { noise: fine }),
    pct("volatility", value, { words: true, slack, least: 8 }),
    line("check", printed ? at(show(printed, 8)) : price, { words: true, money: true, also: [price, at(show(value, 30))], noise: fine, slack: fine })];
  const answer = { value, slack, steps, price, m, kind, vega };
  if (vega < E(-11) || slack > E(-6) || b.size > TOO_LARGE) answer.either = answer.unseen = true;
  return answer;
}
function impliedJudge(reply, right) {
  const fault = worked(reply, right);
  if (fault) return fault;
  // The price at the volatility of the reply is the price that was asked about.
  const off = abs(priceAt(right.m, F(reply.json.value) / 100n, right.kind) - right.price);
  return off <= larger(right.m.S, right.m.K) / 10n ** 16n + times(right.vega, E(-12)) ? "" : `the price at ${reply.json.value}% is off by ${show(off, 30)}`;
}
const impliedArgs = () => {
  const args = contract(), s = volText();
  const right = optionPrice(...args, s, "4h");
  const price = right.refused || pick(0, 7) === 0 ? one(["1", "0.01", "50", money()]) : show(round(right.price, one([2, 4, 4, 6, 12])), 12);
  return [...args.slice(0, 4), price, ...args.slice(4)];
};
run("implied_volatility", implied, impliedArgs, impliedJudge, 220);
const IV = ["call", "100", "95", "0.5", "9.87", "5", "0"];
limits("implied_volatility", implied, [IV, withArg(0, "put", IV), ["call", "100", "100", "1", "0.0001", "0", "0"], ["call", "100", "100", "1", "99.99999999", "0", "0"],
  ["call", "100", "100", "0.01", "40", "0", "0"], ["call", "100", "100", "1", "7.965567455406", "0", "0"]], impliedJudge);
limits("implied_volatility", implied, [withArg(4, "0", IV), withArg(4, "-1", IV), withArg(4, "7", IV), withArg(4, "100", IV), withArg(4, "101", IV),
  ["call", "100", "100", "1", "0", "0", "0"], ["put", "100", "100", "1", "100", "0", "0"], ["put", "100", "95", "0.5", "200", "5", "0"],
  ["call", "100", "100", "100", "99.9999999999", "0", "0"], ["call", "100", "100", "1", "0.00001", "0", "0"], ["call", "100", "150", "1", "0.000000000000001", "0", "0"],
  withArg(1, "0", IV), withArg(3, "0", IV), withArg(5, "-100", IV), withArg(6, "1001", IV)], impliedJudge);

// 5. Parity. ---------------------------------------------------------------------------------------------------------
function parity(callText, putText, spot, strike, years, percent, dividend) {
  const m = market(spot, strike, years, percent, dividend), c = F(callText), p = F(putText);
  if (m.bad) return refused(m.bad);
  const b = black(m, ONE);
  if (!b) return refused("too large", /28 digits/);
  const difference = c - p, less = times(m.S, b.kept) - times(m.K, b.worth), gap = difference - less;
  const fine = larger(b.size / 10n ** 20n, E(-26));
  const note = abs(gap) > E(-9) ? [gap > 0n ? /call/i : /put/i, /dear/i] : gap === 0n ? [/fit/i] : [];
  const answer = { value: gap, slack: fine, steps: [line("call less put", difference, { noise: fine, slack: fine }),
    line("share less strike", less, { noise: fine, slack: fine }), line("gap", gap, { noise: fine, slack: fine })], note };
  if (c < 0n || p < 0n) answer.either = answer.unseen = true;
  if (b.size > TOO_LARGE) answer.either = answer.unseen = true;
  return answer;
}
const parityJudge = (reply, right) => worked(reply, right)
  || (right.note.every((x) => x.test(reply.json.steps.map((s) => s.note).join(" "))) ? "" : `the remarks do not have ${right.note}`);
const parityArgs = () => {
  const [, ...args] = contract(), s = volText();
  const prices = ["call", "put"].map((kind) => {
    const right = optionPrice(kind, ...args, s, "4h");
    return right.refused ? money() : show(right.value + one([0n, 0n, ONE, -ONE / 100n]) < 0n ? 0n : right.value + one([0n, 0n, ONE, E(-2)]), 4);
  });
  return [...prices, ...args];
};
run("parity", parity, parityArgs, parityJudge, 250);
limits("parity", parity, [["9", "3", "100", "95", "0.5", "5", "0"], ["5", "0", "100", "95", "1", "0", "0"], ["6", "0", "100", "95", "1", "0", "0"],
  ["4", "0", "100", "95", "1", "0", "0"], ["0", "0", "100", "100", "1", "0", "0"]], parityJudge);
limits("parity", parity, [["9", "3", "0", "95", "0.5", "5", "0"], ["9", "3", "100", "0", "0.5", "5", "0"], ["9", "3", "100", "95", "0", "5", "0"],
  ["9", "3", "100", "95", "101", "5", "0"], ["9", "3", "100", "95", "1", "-100", "0"], ["9", "3", "100", "95", "1", "5", "1001"]], parityJudge);

// 6. The tree. -------------------------------------------------------------------------------------------------------
const NOT_A_CHANCE = /too long/;
function tree(kind, spot, strike, years, percent, dividend, volatility, earlyText, countText, roundText) {
  const m = market(spot, strike, years, percent, dividend), s = F(volatility) / 100n, count = Number(countText), rounding = asRound(roundText);
  const early = earlyText === "yes";
  if (m.bad || F(volatility) <= 0n || F(volatility) > N(1000)) return refused(m.bad ?? "volatility");
  if (count < 1 || count > 500) return refused("1 to 500 steps");
  const { S, K, T, r, q } = m, dt = T / BigInt(count);
  const move = times(s, sqrt(dt)), drift = times(r - q, dt);
  if (move > N(60) || abs(drift) > N(60) || -times(r, dt) > N(60)) return { either: true, unseen: true, refused: "28 digits" };
  const up = exp(move), down = over(ONE, up), grown = exp(drift);
  const chance = over(grown - down, up - down);
  if (abs(chance) < E(-12) || abs(chance - ONE) < E(-12)) return { either: true, unseen: true, refused: "the chance is 0 or 1" };
  if (chance < 0n || chance > ONE) return refused("the chance is not between 0 and 1", NOT_A_CHANCE);
  // The largest price in the tree and the largest discounting have to fit into 28 digits.
  const top = times(move, N(count)), long = times(-r, T);
  if (top > N(40) || long > N(40) || times(S, exp(top)) > TOO_LARGE || times(K, exp(long > 0n ? long : 0n)) > TOO_LARGE) {
    return { either: true, unseen: true, refused: "28 digits" };
  }
  const discount = exp(-times(r, dt));
  const prices = [times(S, exp(-top))];
  for (let j = 1; j <= 2 * count; j += 1) prices.push(times(S, exp(times(move, N(j - count)))));
  const now = (price) => larger(0n, kind === "call" ? price - K : K - price);
  let values = list(count + 1, (j) => now(prices[2 * j]));
  let held = 0n;
  for (let step = count - 1; step >= 0; step -= 1) {
    values = list(step + 1, (j) => {
      const later = times(discount, times(chance, values[j + 1]) + times(ONE - chance, values[j]));
      if (step === 0) held = later;
      return early ? larger(later, now(prices[count - step + 2 * j])) : later;
    });
  }
  const price = values[0], noise = larger(times(larger(S, K), ONE) / 10n ** 19n, E(-24));
  const value = rounded(price, rounding);
  const also = around(price, noise, rounding);
  const steps = [line("one step", dt), line("up", up), line("down", down), line("chance of up", chance), line("worth of 1 a step later", discount),
    line("price", price, { words: true, noise, slack: noise, money: true, least: Math.min(6, rounding.places + 2) }), roundedLine(value, rounding, { also, shows: also.every((x) => x === value) })];
  const atOnce = early ? (now(S) > held + noise ? 0 : now(S) + noise < held ? 1 : null) : null;
  return { value, also, exact: true, steps, price, early, atOnce, noise };
}
function treeJudge(reply, right) {
  const fault = worked(reply, right);
  if (fault) return fault;
  const notes = reply.json.steps.map((s) => s.note).join(" ").trim();
  if (right.early && !notes) return "no remark about using it at once";
  if (right.atOnce !== null) remarks[right.atOnce].add(notes.replace(/[\d.,]+/g, "#"));
  return "";
}
const treeArgs = (most = 60) => () => [...contract(), volText(), one(["yes", "no"]), `${one([1, 2, 3, 5, 10, pick(1, most), pick(1, most)])}`, roundingText()];
run("option_tree", tree, treeArgs(), treeJudge, 300);
run("option_tree", tree, () => {
  const args = contract();
  // Deep in the money puts, where using it at once is best.
  return ["put", args[1], show(times(F(args[1]), N(pick(15, 30)) / 10n), 2), args[3], one(["5", "10", "15"]), "0", volText(), "yes", `${pick(1, 40)}`, "4h"];
}, treeJudge, 60);
run("option_tree", tree, treeArgs(200), treeJudge, 20);
const TREE = ["put", "100", "95", "0.5", "5", "0", "20", "yes", "100", "4h"];
limits("option_tree", tree, [TREE, withArg(7, "no", TREE), withArg(8, "1", TREE), withArg(8, "500", TREE), withArg(0, "call", withArg(8, "500", TREE)),
  withArg(8, "500", withArg(2, "200", TREE)), ["put", "50", "50", "0.4166666666666667", "10", "0", "40", "yes", "5", "4h"],
  withArg(2, "300", TREE), withArg(8, "2", withArg(4, "30", withArg(6, "25", withArg(3, "2", TREE))))], treeJudge);
limits("option_tree", tree, [withArg(8, "0", TREE), withArg(8, "501", TREE), withArg(1, "0", TREE), withArg(2, "0", TREE), withArg(3, "0", TREE),
  withArg(6, "0", TREE), withArg(6, "1001", TREE), ["call", "100", "100", "10", "50", "0", "1", "no", "1", "2h"],
  ["put", "100", "100", "10", "0", "50", "1", "yes", "2", "2h"], ["call", "100", "100", "1", "5", "0", "0.1", "no", "3", "2h"]], treeJudge);
cross("remark: at once or not", [...remarks[0]].every((x) => !remarks[1].has(x)), `the same words for both: ${[...remarks[0]].find((x) => remarks[1].has(x))}`);

// 7. The last day. ---------------------------------------------------------------------------------------------------
function atTheEnd(kind, strikeText, paidText, laterText) {
  const K = F(strikeText), paid = F(paidText), later = F(laterText);
  if (K <= 0n) return refused("strike");
  if (paid < 0n || later < 0n) return refused("paid and later");
  const worth = larger(0n, kind === "call" ? later - K : K - later), profit = worth - paid;
  return { value: profit, exact: true, steps: [line("worth on the last day", worth), line("profit", profit),
    line("break-even", kind === "call" ? K + paid : K - paid)] };
}
const cents = () => `${pick(0, 100000)}.${String(pick(0, 99)).padStart(2, "0")}`;
run("at_the_end", atTheEnd, () => { const k = money(); return [optionKind(), k, one(["0", `${pick(1, 50)}`, cents()]), one(["0", k, strikeNear(k), money()])]; }, worked, 250);
limits("at_the_end", atTheEnd, both([["call", "95", "7", "110"], ["call", "95", "7", "95"], ["call", "95", "7", "102"], ["call", "5", "9", "0"],
  ["call", "0.01", "0", "0"]]));
limits("at_the_end", atTheEnd, both([["call", "0", "7", "110"], ["call", "-1", "7", "110"], ["call", "95", "-1", "110"], ["call", "95", "7", "-1"]]));

// 8. The continuous rate. --------------------------------------------------------------------------------------------
function continuousRate(percentText_) {
  const p = F(percentText_);
  if (p <= N(-100)) return refused("above -100");
  const growth = ONE + p / 100n, value = ln(growth) * 100n;
  return { value, steps: [line("growth", growth), pct("continuous rate", value)] };
}
run("continuous_rate", continuousRate, () => [one([() => `${pick(-99, 200)}`, () => decimalText(30), () => `${pick(1, 1000000)}`, tiny])()], worked, 200);
limits("continuous_rate", continuousRate, [["6"], ["0"], ["100"], ["-99.999999"], ["0.0000000001"], ["1000000000000"]]);
limits("continuous_rate", continuousRate, [["-100"], ["-101"]]);

// Cross-checks between functions. ------------------------------------------------------------------------------------
for (let done = 0; done < 120;) {
  const args = contract(), s = volText(), [, ...rest] = args;
  const right = optionPrice(...args, s, "15h");
  if (right.refused || right.either) continue;
  done += 1;
  const [c, p] = ["call", "put"].map((kind) => call(`P|option_price|${kind}|${rest.join("|")}|${s}|15h`));
  if (c.error || p.error) { cross("cross: parity", false, `${rest.join("|")}|${s}: ${c.error ?? p.error}`); continue; }
  const gap = call(`P|parity|${c.json.value}|${p.json.value}|${rest.join("|")}`);
  const size = larger(F(rest[0]), F(rest[1]));
  cross("cross: parity", !gap.error && abs(F(gap.json.value)) <= size / 10n ** 11n + E(-12), `${rest.join("|")}|${s}: gap ${gap.json?.value ?? gap.error}`);
  // The volatility of this price, where the price reacts to it.
  const m = market(...rest), b = black(m, F(s) / 100n);
  const vega = times(times(times(m.S, b.kept), height(b.d1)), b.rootT) / 100n;
  if (vega < size / 10000n) continue;
  const price = args[0] === "call" ? c.json.value : p.json.value;
  const back = call(`P|implied_volatility|${args[0]}|${rest.slice(0, 3).join("|")}|${price}|${rest.slice(3).join("|")}`);
  cross("cross: the volatility comes back", !back.error && abs(F(back.json.value) - F(s)) <= E(-7), `${args.join("|")}|${s}: ${back.json?.value ?? back.error}`);
}
for (let done = 0; done < 12; done += 1) {
  const spot = pick(50, 150), args = [optionKind(), `${spot}`, `${pick(50, 150)}`, one(["0.5", "1", "2"]), `${pick(0, 10)}`, one(["0", "3"]), `${pick(10, 50)}`];
  const ask_ = (early, who = args[0]) => call(`P|option_tree|${[who, ...args.slice(1)].join("|")}|${early}|500|15h`);
  const formula = call(`P|option_price|${args.join("|")}|15h`), european = ask_("no"), american = ask_("yes");
  if (formula.error || european.error || american.error) { cross("cross: the tree", false, `${args.join("|")}: ${formula.error ?? european.error ?? american.error}`); continue; }
  cross("cross: 500 steps come near the formula", abs(F(european.json.value) - F(formula.json.value)) <= F(args[1]) * BigInt(args[6]) / 100n / 100n, `${args.join("|")}: ${european.json.value} and ${formula.json.value}`);
  cross("cross: early use is never worth less", F(american.json.value) >= F(european.json.value) - E(-12), `${args.join("|")}`);
  if (args[5] === "0") {
    const [a, b] = [ask_("yes", "call"), ask_("no", "call")];
    cross("cross: a call without dividend", !a.error && !b.error && abs(F(a.json.value) - F(b.json.value)) <= E(-12), `${args.join("|")}: ${a.json?.value} and ${b.json?.value}`);
  }
}

for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(44), String(n).padStart(5));
console.log(`${lines} printed lines calculated again`);
console.log(`not calculated, only words: ${Object.entries(wordsSeen).map(([name, n]) => `${name} ${n}`).join(", ") || "none"}`);
console.log(`${either} cases at a bound or beyond 28 digits, where a refusal is accepted too`);
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong || !total ? 1 : 0);
