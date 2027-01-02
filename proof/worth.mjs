// Claim: cost of capital, discounted cash flows, dividends, the sensitivity table, peers and break-even of version 0.4
// give the numbers of their definitions, refuse what would mislead, and every printed line gives its result again.
//
// How the right values are worked out, from the specification alone, with fractions of whole numbers (BigInt):
//   the years       with g = G / D, the sum of all flows today is one fraction over G to the power n (Horner's rule).
//   the middle      a flow in the middle of its year is worth the same flow at the end, times the root of g. So the root
//                   is taken once, with 60 decimals (exact when g is a square), and everything else stays exact.
//   rounding        only the value per share, from the fraction, in all seven ways. Cases that end in exactly one half
//                   are built on purpose, with rates such as 25% whose powers divide without a rest.
//   the table       every cell is a discounted cash flow of its own, worked out here.
// A number of the reply may differ from the fraction by what a cut after 15 places can do, and by 1 in 10^12 of itself.
// A rounded number must be exactly right. Each printed formula is typed into calculator.mjs and must give the printed
// result, within one unit of the last place (of the sixth place when fewer are printed: zeros at the end are left out).
//
//   node worth.mjs             the same cases for everybody
//   node worth.mjs 7           other cases
//   node worth.mjs --spoil     changes a digit in every 50th reply, and must find all of these
import { call } from "./lab.mjs";
import { evaluate, parse } from "./calculator.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];

// Fractions [top, bottom] with bottom > 0. They are not shortened, because shortening long ones costs more than it saves.
const frac = (top, bottom = 1n) => (bottom < 0n ? [-top, -bottom] : [top, bottom]);
const F = (text) => frac(BigInt(String(text).replace(".", "")), 10n ** BigInt((String(text).split(".")[1] ?? "").length));
const add = ([a, b], [c, d]) => (b === d ? [a + c, b] : frac(a * d + c * b, b * d));
const sub = (x, [c, d]) => add(x, [-c, d]);
const mul = ([a, b], [c, d]) => frac(a * c, b * d);
const div = ([a, b], [c, d]) => frac(a * d, b * c);
const sign = ([a]) => (a > 0n ? 1 : a < 0n ? -1 : 0);
const cmp = (x, y) => sign(sub(x, y));
const HUNDRED = [100n, 1n], ZERO = [0n, 1n], ONE = [1n, 1n], TWO = [2n, 1n];
const percentOf = (part, all) => div(mul(part, HUNDRED), all);
const abs = (x) => (x < 0n ? -x : x);
const pos = (x) => sign(x) > 0, notNeg = (x) => sign(x) >= 0;

/** Is the text this fraction? A cut after 15 places and 28 digits of a Decimal are allowed for, not more. */
function near(text, [top, bottom]) {
  if (!/^-?\d+(\.\d+)?$/.test(String(text))) return false;
  const [a, b] = F(text), off = abs(a * bottom - top * b), whole = b * bottom;
  return off * 10n ** 16n <= 6n * whole || off * 10n ** 12n <= abs(top) * b;
}
/** A fraction with this many places, half away from 0, as the tables print it. */
function fixed([top, bottom], places) {
  const all = abs(top) * 10n ** BigInt(places), n = all / bottom + (2n * (all % bottom) >= bottom ? 1n : 0n);
  const digits = String(n).padStart(places + 1, "0"), at = digits.length - places;
  return `${top < 0n && n ? "-" : ""}${digits.slice(0, at)}.${digits.slice(at)}`;
}
const show = (x) => fixed(x, 8).replace(/\.?0+$/, "");

// Checking a reply. ---------------------------------------------------------------------------------------------
const cases = {}, wordsSeen = {};
let total = 0, wrong = 0, spoiled = 0, found = 0, lines = 0;

/** How far `off`, with `bottom` under it, may be from `size`: one unit of the last place, or of place `least` when fewer
 *  are printed. Lines with more than 6 places are long inputs of later lines; there 1 in 10^11 of the number is enough,
 *  because the numbers in their formula were cut after 12 places themselves. A very large number has no 6 places: what
 *  lies behind the 21st digit counts as noise in the library. */
function within(off, bottom, size, shown, least) {
  const printed = shown.split(".")[1]?.length ?? 0;
  return off * 10n ** BigInt(Math.max(least, printed)) <= bottom || printed > 6 && off * 10n ** 11n <= size
    || digits(shown) >= 20 && off * 10n ** 20n <= size;
}
/** The printed formula again: the fault in words, or "". Formulas in words are counted by name. */
function recalculated(step, mayBeWords, least = 6) {
  const shown = String(step.shown).replace(/%$/, "");
  let value;
  try { value = evaluate(step.formula); } catch (error) {
    if (!error.message.startsWith("words")) return `${step.name}: ${step.formula}: ${error.message}`;
    const name = step.name.replace(/^year \d+$/, "year").replace(/^first (\d+ )?years?$/, "first years");
    wordsSeen[name] = (wordsSeen[name] ?? 0) + 1;
    return mayBeWords ? "" : `${step.name}: "${step.formula}" are words where a formula belongs`;
  }
  lines += 1;
  let printed;
  try { printed = parse(shown); } catch { return `${step.name}: "${step.shown}" is not a number`; }
  return within(abs(value - printed), 10n ** 60n, abs(printed), shown, least) ? "" : `${step.name}: ${step.formula} is not ${step.shown}`;
}
/** The steps of a Worked against the expected ones. `mayBeWords` names the step whose formula can be words. */
function stepsFault(json, right, mayBeWords = () => false) {
  const names = json.steps.map((x) => x.name);
  if (names.length !== right.length || right.some(([name], i) => !(name instanceof RegExp ? name.test(names[i]) : [name].flat().includes(names[i])))) {
    return `the steps are ${names.join(", ")}, not ${right.map(([name]) => String(name)).join(", ")}`;
  }
  for (const [i, [, value, percent, places = 6]] of right.entries()) {
    const step = json.steps[i];
    if (/%$/.test(step.shown) !== Boolean(percent)) return `${step.name}: "${step.shown}" ${percent ? "lacks" : "has"} a %`;
    if (places === "exact" ? !same(step.value, value) : !near(step.value, value)) return `${step.name} has the value ${step.value}, not ${show(value)}`;
    const shown = String(step.shown).replace(/%$/, "");
    if (!/^-?\d+(\.\d+)?$/.test(shown)) return `${step.name}: "${step.shown}" is not a number`;
    const [a, b] = F(shown), [c, d] = value, off = abs(a * d - c * b);
    if (places === "exact" ? !same(shown, value) : !within(off, b * d, abs(c) * b, shown, places)) return `${step.name} shows ${step.shown}, not ${show(value)}`;
    // An implied growth of 0.0000000000001% comes from the last digit of the price that was asked about: 0% is right.
    const about0 = step.name === "implied growth" && abs(c) * 10n ** 10n < d;
    if (sign(value) && !a && !about0 && !["per share", "value"].includes(step.name)) return `${step.name} shows 0 for a number that is not 0`;
    const fault = recalculated(step, mayBeWords(step.name, i), places === "exact" ? 6 : places);
    if (fault) return fault;
  }
  return "";
}
/** Another first digit: this is what --spoil does. */
const other = (text) => (/[1-9]/.test(text) ? String(text).replace(/[1-9]/, (x) => (Number(x) % 9) + 1) : "1");
function spoil(reply) {
  if (reply.error || !reply.json) return { json: { value: "1", steps: [] }, text: "" };
  const json = reply.json;
  if (json.cells) {
    const row = json.cells[total % json.cells.length], j = total % row.length;
    row[j] = row[j] === null ? "1" : other(row[j]);
  } else if (total % 100 === 0 && json.steps.length) json.steps.at(-1).shown = json.steps.at(-1).shown.replace(/^-?/, "$&9");
  else if (total % 150 === 0 && reply.units !== undefined) reply.units = other(reply.units);
  else if (total % 150 === 0 && reply.median !== undefined) reply.median = other(reply.median);
  else if (total % 150 === 0 && reply.equity !== undefined) reply.equity = other(reply.equity);
  else json.value = other(json.value);
  return reply;
}
/** Sends a request. `right` is { refused } or { value, steps, ... }, and `judge` finds the fault in a reply. */
function check(kind, request, right, judge = worked) {
  let reply = call(request);
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  const changed = SPOIL && total % 50 === 0;
  if (changed) { reply = spoil(reply); spoiled += 1; }
  let fault;
  try {
    if (reply.trap) fault = `the program stopped: ${reply.trap}`;
    else if (right.refused) {
      fault = reply.error === undefined ? `it was not refused; expected a reason about "${right.refused}"`
        : /division by (zero|0)/i.test(reply.error) ? "refused only as a division by zero" : "";
    } else fault = reply.error !== undefined ? `refused: ${reply.error}` : judge(reply, right);
  } catch (error) { fault = `the reply cannot be read: ${error.message}`; }
  if (!fault) return;
  wrong += 1;
  found += changed;
  if (wrong <= 5) console.log(`WRONG   ${request}\n  ${fault}`);
}
const digits = (text) => String(text).replace(/\D/g, "").length;
/** Exactly this number? For what is rounded. With 18 digits and more the last one may be one off: "always up" cannot see
 *  what lies behind the 21st digit, because that is noise in the library. */
function same(text, [top, bottom]) {
  if (!/^-?\d+(\.\d+)?$/.test(String(text))) return false;
  const [a, b] = F(text), off = abs(a * bottom - top * b);
  return off === 0n || b > 1n && digits(text) >= 18 && off <= bottom;
}
function worked(reply, right) {
  if (right.exact ? !same(reply.json.value, right.value) : !near(reply.json.value, right.value)) return `the value is ${reply.json.value}, not ${show(right.value)}`;
  return stepsFault(reply.json, right.steps, right.mayBeWords);
}

/** The fields of a struct, then the Worked. Names in `right.exact_fields` must be exactly right. */
function withFields(reply, right) {
  for (const [name, value] of Object.entries(right.fields)) {
    const ok = right.exactFields?.includes(name) ? same : near;
    if (!ok(reply[name], value)) return `${name} is ${reply[name]}, not ${show(value)}`;
  }
  return worked(reply, right);
}

// Random amounts, as text. -----------------------------------------------------------------------------------------
const cents = (n) => `${n < 0 ? "-" : ""}${Math.floor(Math.abs(n) / 100)}.${String(Math.abs(n) % 100).padStart(2, "0")}`;
const positive = () => one([() => `${pick(1, 100000)}`, () => cents(pick(1, 1e8)), () => `${pick(1, 5000)}`, () => cents(pick(1, 99)),
  () => `0.${String(pick(1, 999999)).padStart(6, "0")}`, () => `${pick(1, 9000)}000000000`, () => cents(pick(1e8, 2e9))])();
const nonNegative = () => (pick(0, 7) === 0 ? "0" : positive());
const anyAmount = () => { const x = nonNegative(); return x !== "0" && pick(0, 2) === 0 ? `-${x}` : x; };
const taxes = () => one(["0", "100", "25", "25.17", "30", `${pick(0, 100)}`, cents(pick(0, 10000))]);
const rate = () => one(["10", "9.5", "12", "7.25", `${pick(1, 40)}`, cents(pick(50, 4000)), "0.5", "60"]);
const WAYS = [..."ehztacf"]; // half to even, half up, half down, cut off, away from 0, up, down
const rounding = () => ({ places: one([2, 2, 0, 1, 3, 4, 6]), way: one(WAYS) });
/** A fraction rounded to places, as a fraction. First it is cut to 21 digits, because the guide of the library says that
 *  what lies behind them is noise: 0.204949999999999999999 is an exact half then. */
function rounded(exact, { places, way }) {
  const long = String(abs(exact[0]) / exact[1]).length, more = long + places <= 19 ? 21 - long : long + places <= 23 ? 24 - long : 0;
  const [top, bottom] = more ? roundedAs(exact, { places: more, way: "h" }) : exact;
  return roundedAs([top, bottom], { places, way });
}
function roundedAs([top, bottom], { places, way }) {
  const unit = 10n ** BigInt(places), all = abs(top) * unit, whole = all / bottom, rest = all % bottom, twice = 2n * rest;
  const up = { e: twice > bottom || twice === bottom && whole % 2n === 1n, h: twice >= bottom, z: twice > bottom,
    t: false, a: rest > 0n, c: rest > 0n && top > 0n, f: rest > 0n && top < 0n }[way];
  return [(top < 0n ? -1n : 1n) * (up ? whole + 1n : whole), unit];
}
const refused = (why) => ({ refused: why });
/** The name of the line with the sum of the years. */
const firstYears = (n) => (n === 1 ? "first year" : `first ${n} years`);
const result = (...steps) => ({ value: steps.at(-1)[1], steps });
const style = () => one(["P", "I", "W"]);
const ask = (kind, args, right, judge, label = kind) =>
  check(right.refused ? `${label}, to refuse` : label, `${style()}|${kind}|${args.join("|")}`, right, judge);

/** Runs a function: `good` cases from `make`, then every bad value of every argument on its own. */
function run(kind, compute, make, bad, judge, good = 240) {
  for (let done = 0, tries = 0; done < good && tries < good * 20; tries += 1) {
    const args = make(), right = compute(...args);
    if (right.refused) continue;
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
const NOT_ABOVE_0 = ["0", "-1", "-0.01"], BELOW_0 = ["-1", "-0.01"], NOT_TAX = ["-0.01", "100.01"];

// 1. Cost of capital and free cash flow. ---------------------------------------------------------------------------
function costOfEquity(riskFree, beta, premium, extra) {
  if (sign(F(premium)) < 0 || sign(F(extra)) < 0) return refused("below 0");
  const risk = mul(F(beta), F(premium)), value = add(add(F(riskFree), risk), F(extra));
  return { ...result(["for the risk", risk, true], ["cost of equity", value, true]), plus: sign(F(extra)) ? 2 : 1 };
}
const equityJudge = (reply, right) => {
  const plus = (reply.json.steps.at(-1)?.formula.match(/ \+ /g) ?? []).length;
  return worked(reply, right) || (plus === right.plus ? "" : `the extra stands in "${reply.json.steps.at(-1).formula}" exactly when it is not 0`);
};
const signed = () => `${one(["", "", "-"])}${one(["0", cents(pick(1, 2000)), `${pick(1, 12)}`])}`.replace(/^-0$/, "0");
run("cost_of_equity", costOfEquity, () => [signed(), signed(), one(["0", cents(pick(1, 1500)), "5.5"]), one(["0", "0", cents(pick(1, 800))])],
  [[2, BELOW_0], [3, BELOW_0]], equityJudge);

const beta = () => (pick(0, 5) ? one(["1.2", "0.85", cents(pick(1, 400)), `0.${pick(1, 999999)}`]) : signed());
for (const [kind, last, relever] of [["unlevered_beta", "unlevered beta", false], ["relevered_beta", "beta", true]]) {
  run(kind, (b, debt, equity, tax) => {
    const [d, e, t] = [F(debt), F(equity), F(tax)];
    if (!notNeg(d) || !pos(e) || sign(t) < 0 || cmp(t, HUNDRED) > 0) return refused("equity");
    const toEquity = div(d, e), factor = add(ONE, mul(div(sub(HUNDRED, t), HUNDRED), toEquity));
    return result(["debt to equity", toEquity, false], ["factor", factor, false], [last, relever ? mul(F(b), factor) : div(F(b), factor), false]);
  }, () => [beta(), nonNegative(), positive(), taxes()], [[1, BELOW_0], [2, NOT_ABOVE_0], [3, NOT_TAX]]);
}

function costOfCapital(equity, ke, debt, kd, tax) {
  const [e, k, d, i, t] = [equity, ke, debt, kd, tax].map(F), all = add(e, d);
  if (![e, k, d, i].every(notNeg) || !pos(all) || sign(t) < 0 || cmp(t, HUNDRED) > 0) return refused("capital");
  const after = div(mul(i, sub(HUNDRED, t)), HUNDRED);
  return result(["all capital", all], ["share of equity", percentOf(e, all), true], ["share of debt", percentOf(d, all), true],
    ["debt after tax", after, true], ["cost of capital", div(add(mul(e, k), mul(d, after)), all), true]);
}
const percentFromZero = () => one(["0", rate(), rate(), rate()]);
run("cost_of_capital", costOfCapital, () => [nonNegative(), percentFromZero(), nonNegative(), percentFromZero(), taxes()],
  [[0, BELOW_0], [1, BELOW_0], [2, BELOW_0], [3, BELOW_0], [4, NOT_TAX]]);
ask("cost_of_capital", ["0", "12", "0", "9", "25"], refused("capital"));

function freeCashFlow(op, tax, depreciation, capex, more) {
  const [o, t, d, c, m] = [op, tax, depreciation, capex, more].map(F);
  if (sign(t) < 0 || cmp(t, HUNDRED) > 0 || !notNeg(d) || !notNeg(c)) return refused("tax");
  const after = pos(o) ? div(mul(o, sub(HUNDRED, t)), HUNDRED) : o;
  return result(["after tax", after], ["free cash flow", sub(sub(add(after, d), c), m)]);
}
run("free_cash_flow", freeCashFlow, () => [anyAmount(), taxes(), nonNegative(), nonNegative(), anyAmount()],
  [[1, NOT_TAX], [2, BELOW_0], [3, BELOW_0]]);
for (const op of ["0", "-500"]) ask("free_cash_flow", [op, "30", "10", "5", "-7"], freeCashFlow(op, "30", "10", "5", "-7"));

// 2. Discounted cash flows. -------------------------------------------------------------------------------------------
function isqrt(x) {
  if (x < 2n) return x;
  let guess = 1n << BigInt((x.toString(2).length >> 1) + 1);
  for (;;) {
    const next = (guess + x / guess) >> 1n;
    if (next >= guess) return guess;
    guess = next;
  }
}
/** The root of a fraction: exact when there is one, and with 60 decimals otherwise. */
function root([top, bottom]) {
  const exact = isqrt(top * bottom);
  return exact * exact === top * bottom ? [exact, bottom] : [isqrt(top * bottom * 10n ** 120n), bottom * 10n ** 60n];
}
/** g = 1 + percent / 100, its powers, and every flow today when it comes at the end of its year, and their sum. */
function discounted(flows, percent) {
  const [G, D] = add(ONE, div(F(percent), HUNDRED));
  let top = 0n, bottom = 1n, up = 1n, down = 1n;
  const years = flows.map((flow) => {
    const [a, b] = F(flow);
    [up, down] = [up * D, down * G];
    const today = frac(a * up, b * down);
    // the sum so far is over the bottom of the year before; one more factor G brings it to this year
    const factor = today[1] / (bottom * G);
    [top, bottom] = today[1] % (bottom * G) ? [top * today[1] + today[0] * bottom, bottom * today[1]] : [top * G * factor + today[0], today[1]];
    return today;
  });
  return { g1: [G, D], years, sum: [top, bottom], atN: [down, up] };
}
const words = (ending) => (ending.kind === "nothing" ? "nothing" : ending.kind === "growth" ? `growth ${ending.percent}` : `multiple ${ending.times} ${ending.of}`);
const claimsText = (c) => `${c.debt} ${c.cash} ${c.others} ${c.shares}`;
function dcf({ flows, percent, ending, timing, claims, round }) {
  const n = flows.length, r = F(percent), [debt, cash, others, shares] = [claims.debt, claims.cash, claims.others, claims.shares].map(F);
  if (n < 1 || n > 100) return refused("flow");
  if (!pos(r)) return refused("above 0");
  const last = F(flows[n - 1]);
  if (ending.kind === "growth") {
    if (!pos(last)) return refused("last");
    if (cmp(F(ending.percent), [-100n, 1n]) <= 0) return refused("-100");
    if (cmp(F(ending.percent), r) >= 0) return refused("grows");
  }
  if (ending.kind === "multiple" && (!notNeg(F(ending.times)) || !notNeg(F(ending.of)))) return refused("below 0");
  if (![debt, cash, others].every(notNeg) || !pos(shares)) return refused("shares");
  const end = discounted(flows, percent), middle = timing === "mid" ? root(end.g1) : ONE;
  const years = end.years.map((x) => mul(middle, x)), sum = mul(middle, end.sum);
  let atEnd = null, endingToday = ZERO;
  if (ending.kind !== "nothing") {
    atEnd = ending.kind === "multiple" ? mul(F(ending.times), F(ending.of))
      : div(mul(last, add(ONE, div(F(ending.percent), HUNDRED))), div(sub(r, F(ending.percent)), HUNDRED));
    endingToday = div(atEnd, end.atN);
    if (ending.kind === "growth") endingToday = mul(middle, endingToday);
  }
  const enterprise = add(sum, endingToday);
  if (!pos(enterprise)) return refused("nothing today");
  const equity = add(sub(sub(enterprise, debt), others), cash), perShare = div(equity, shares), share = percentOf(endingToday, enterprise);
  const money = rounded(perShare, round);
  return {
    value: money, exact: true, enterprise, perShare, atEnd,
    fields: { enterprise, ending_today: endingToday, ending_share: share, equity, per_share: money }, exactFields: ["per_share"],
    steps: [...years.map((x, t) => [`year ${t + 1}`, x]), [firstYears(n), sum], ...(atEnd ? [["value at the end", atEnd]] : []),
      ["ending today", endingToday], ["enterprise value", enterprise], ["equity value", equity],
      ["per share", perShare, false, Math.min(6, round.places + 2)], ["rounded", money, false, "exact"]],
    mayBeWords: (name) => name === firstYears(n) || name === "rounded",
  };
}
function dcfFault(reply, right) {
  // With nothing after the last year, the line "ending today" may be there with 0, or be left out.
  if (!right.atEnd && !reply.json.steps.some((s) => s.name === "ending today")) right = { ...right, steps: right.steps.filter(([name]) => name !== "ending today") };
  const fault = withFields(reply, right);
  if (fault) return fault;
  if (right.atEnd) {
    const note = reply.json.steps.find((s) => s.name === "enterprise value").note.replace(/(\d),(?=\d)/g, "$1");
    // Within half a unit of the second place, so that an exact half may go either way.
    const share = fixed(right.fields.ending_share, 2), printed = /(-?\d+(?:\.\d+)?)%/.exec(note);
    const close = ([a, b], [c, d]) => abs(a * d - c * b) * 200n <= b * d;
    if (!printed || !close(F(printed[1]), right.fields.ending_share)) return `the remark "${note}" does not say ${share}%`;
    if (/mostly a guess/.test(note) !== cmp(right.fields.ending_share, [75n, 1n]) > 0) return `"mostly a guess" is wrong at ${share}%`;
  }
  if (sign(right.perShare) < 0 && !reply.json.steps.some((s) => /nothing/i.test(s.note))) return "no remark that the shares are worth nothing";
  return "";
}
const dcfArgs = (c) => [c.flows.join(" "), c.percent, words(c.ending), c.timing, claimsText(c.claims), `${c.round.places}${c.round.way}`];
const askDcf = (c, label) => ask("dcf", dcfArgs(c), dcf(c), dcfFault, label);

/** Flows of one size, some of them below 0, and the last one mostly above 0. */
function randomFlows(n) {
  const size = one([100, 10000, 1e7, 1e11]), places = one([0, 2]);
  const flow = () => {
    const x = pick(pick(0, 4) ? 1 : -size, size);
    return places ? cents(x * 100 + pick(0, 99) * Math.sign(x || 1)) : `${x}`;
  };
  return Array.from({ length: n }, flow);
}
const growthBelow = (percent) => one(["0", "-2", "3", cents(pick(-9900, Math.round(percent * 100) - 1)), cents(Math.round(percent * 100) - pick(1, 300)), "-99.5"]);
function randomEnding(percent, kind = one(["growth", "growth", "multiple", "nothing"])) {
  if (kind === "growth") return { kind, percent: growthBelow(Number(percent)) };
  return kind === "nothing" ? { kind } : { kind, times: one(["0", "8", cents(pick(1, 4000))]), of: one(["0", positive(), positive()]) };
}
const randomClaims = () => ({ debt: one(["0", `${pick(1, 100000)}`, cents(pick(1, 1e7)), `${pick(1, 900)}0000000000`]),
  cash: one(["0", `${pick(1, 100000)}`, cents(pick(1, 1e7))]), others: one(["0", "0", `${pick(1, 5000)}`]),
  shares: one(["1", "100", `${pick(1, 100000)}`, cents(pick(1, 1e7)), "0.5", `${pick(1, 900)}000000`]) });
function randomCase(n = one([1, 2, 3, 5, 5, 10, pick(1, 15)])) {
  const percent = n > 30 ? one(["10", "9.5", "2"]) : rate();
  return { flows: randomFlows(n), percent, ending: randomEnding(percent), timing: one(["end", "mid"]), claims: randomClaims(), round: rounding() };
}
for (let done = 0, i = 0; done < 520; i += 1) {
  const c = randomCase(i % 60 === 0 ? 100 : i % 61 === 0 ? 40 : undefined);
  if (dcf(c).refused && pick(0, 9)) continue;
  askDcf(c);
  done += 1;
}
// Values per share that end in exactly one half, above and below 0, in all seven ways.
for (let i = 0; i < 280; i += 1) {
  const places = pick(0, 4), half = BigInt(pick(0, 99999)) * 10n + 5n, percent = one(["25", "100", "60"]);
  const g1 = add(ONE, div(F(percent), HUNDRED)), n = pick(1, 3);
  const target = [half, 10n ** BigInt(places + 1)], flow = Array.from({ length: n }, () => g1).reduce(mul, target);
  const below = i % 2 === 0, decimals = (x) => fixed(x, 20).replace(/\.?0+$/, "");
  const debt = below ? decimals(mul(TWO, target)) : "0";
  askDcf({ flows: [...Array(n - 1).fill("0"), decimals(flow)], percent, ending: { kind: "nothing" }, timing: "end",
    claims: { debt, cash: "0", others: "0", shares: "1" }, round: { places, way: WAYS[i % 7] } }, "dcf, exactly one half");
}
// Every refusal, and what is just inside.
const basis = { flows: ["100", "110", "121"], percent: "10", ending: { kind: "growth", percent: "3" }, timing: "end",
  claims: { debt: "200", cash: "50", others: "0", shares: "100" }, round: { places: 2, way: "h" } };
const claim = (name, value) => ({ claims: { ...basis.claims, [name]: value } });
for (const change of [
  { flows: [] }, { flows: Array(101).fill("5") }, { percent: "0" }, { percent: "-5" },
  { flows: ["100", "0"] }, { flows: ["100", "-1"] }, { ending: { kind: "growth", percent: "-100" } }, { ending: { kind: "growth", percent: "-150" } },
  { ending: { kind: "growth", percent: "10" } }, { ending: { kind: "growth", percent: "11" } },
  { ending: { kind: "multiple", times: "-1", of: "100" } }, { ending: { kind: "multiple", times: "8", of: "-100" } },
  claim("debt", "-1"), claim("cash", "-1"), claim("others", "-1"), claim("shares", "0"), claim("shares", "-1"),
  { flows: ["-100", "-110"], ending: { kind: "nothing" } }, { flows: ["0", "0"], ending: { kind: "nothing" } },
  { flows: ["-10000", "1"] }, { flows: ["100", "-100"], ending: { kind: "multiple", times: "0", of: "0" } },
  // Not refused: flows below 0 before the end, equity below 0, more than 75% behind the last year.
  { flows: ["-50", "121"] }, claim("debt", "99999999"), { ending: { kind: "growth", percent: "9.99" } }, { flows: Array(100).fill("5") },
  { flows: ["121"], percent: "21", timing: "mid" },
]) for (const timing of ["end", "mid"]) askDcf({ ...basis, timing, ...change }, "dcf at a limit");

// 3. What the price expects. --------------------------------------------------------------------------------------
function implied(flows, percent, enterprise, timing) {
  const list = flows === "" ? [] : flows.split(" "), n = list.length, r = div(F(percent), HUNDRED), value = F(enterprise);
  if (n < 1 || n > 100 || !pos(r) || !pos(value)) return refused("above 0");
  const last = F(list[n - 1]);
  if (!pos(last)) return refused("last");
  const end = discounted(list, percent), middle = timing === "mid" ? root(end.g1) : ONE;
  const sum = mul(middle, end.sum), left = sub(value, sum);
  if (!pos(left)) return refused("alone");
  // At the end of year n; in the middle of the years it is half a year less far away.
  const atEnd = div(mul(left, end.atN), middle);
  const growth = mul(div(sub(mul(atEnd, r), last), add(atEnd, last)), HUNDRED);
  return { value: growth, steps: [[firstYears(n), sum], ["left for later", left], ["at the end", atEnd], ["implied growth", growth, true], ["check", value]],
    mayBeWords: (name) => name === firstYears(n) || name === "check" };
}
const askImplied = (args, label) => ask("implied_growth", args, implied(...args), worked, label);
for (let done = 0; done < 260;) {
  const c = randomCase(), flows = c.flows.join(" ");
  c.ending = randomEnding(c.percent, "growth");
  const own = dcf(c);
  if (own.refused) continue;
  // The value of a discounted cash flow must give its growth back; other values give other growths.
  // A growth of 0 would come back as a tiny rest of the printed digits, and says nothing.
  const back = done % 2 === 0 && !/^-?0(\.0+)?$/.test(c.ending.percent), value = fixed(back ? own.enterprise : mul(own.enterprise, F(cents(pick(50, 500)))), 10);
  const right = implied(flows, c.percent, value, c.timing);
  if (right.refused) continue;
  askImplied([flows, c.percent, value, c.timing], back ? "implied_growth of a known value" : "implied_growth");
  done += 1;
}
for (const args of [["", "10", "100", "end"], [Array(101).fill("5").join(" "), "10", "900", "end"], ["100 110", "0", "1500", "end"],
  ["100 110", "-1", "1500", "mid"], ["100 0", "10", "1500", "end"], ["100 -5", "10", "1500", "end"], ["100 110", "10", "0", "end"],
  ["100 110", "10", "-5", "mid"], ["110", "10", "100", "end"], ["110", "10", "99", "end"], ["100 110", "10", "150", "mid"]]) {
  askImplied(args, "implied_growth at a limit");
}

// 4. Dividends. ------------------------------------------------------------------------------------------------------
function dividendValue(next, ke, growth, roundText) {
  const [d, k, g] = [next, ke, growth].map(F);
  if (!pos(d) || !pos(k) || cmp(g, [-100n, 1n]) <= 0 || cmp(k, g) <= 0) return refused("growth");
  const less = sub(k, g), value = div(d, div(less, HUNDRED)), round = { places: parseInt(roundText, 10), way: roundText.at(-1) };
  const money = rounded(value, round);
  return { value: money, exact: true, steps: [["cost less growth", less, true], ["value", value, false, Math.min(6, round.places + 2)], ["rounded", money, false, "exact"]],
    mayBeWords: (name) => name === "rounded" };
}
const roundText = () => { const r = rounding(); return `${r.places}${r.way}`; };
const growthText = () => one(["0", "3", "-5", cents(pick(-2000, 3000))]);
run("dividend_value", dividendValue, () => [positive(), rate(), growthText(), roundText()],
  [[0, NOT_ABOVE_0], [1, ["0", "-3"]], [2, ["-100", "-101"]]], worked);
for (const args of [["5", "10", "10", "2h"], ["5", "10", "11", "2h"]]) ask("dividend_value", args, refused("growth"));
for (let i = 0; i < 70; i += 1) {
  // 12.5% left after growth: the value is 8 times the dividend, and one half can be met exactly.
  const places = pick(0, 4), half = BigInt(pick(0, 99999)) * 10n + 5n;
  const args = [fixed([half, 8n * 10n ** BigInt(places + 1)], 12).replace(/\.?0+$/, ""), "15.5", "3", `${places}${WAYS[i % 7]}`];
  ask("dividend_value", args, dividendValue(...args), worked, "dividend_value, exactly one half");
}

function dividendStages(dividends, ke, growth, roundText) {
  const list = dividends === "" ? [] : dividends.split(" "), n = list.length, [k, g] = [ke, growth].map(F);
  if (n < 1 || n > 100 || !list.every((x) => notNeg(F(x))) || !pos(F(list[n - 1])) || !pos(k) || cmp(g, [-100n, 1n]) <= 0 || cmp(k, g) <= 0) {
    return refused("dividend");
  }
  const end = discounted(list, ke);
  const atEnd = div(mul(F(list[n - 1]), add(ONE, div(g, HUNDRED))), div(sub(k, g), HUNDRED));
  const today = div(atEnd, end.atN), value = add(end.sum, today), round = { places: parseInt(roundText, 10), way: roundText.at(-1) };
  const money = rounded(value, round);
  return { value: money, exact: true, steps: [...end.years.map((x, t) => [`year ${t + 1}`, x]), ["value at the end", atEnd], ["ending today", today],
    ["value", value, false, Math.min(6, round.places + 2)], ["rounded", money, false, "exact"]], mayBeWords: (name) => name === "rounded" };
}
const dividends = (n) => Array.from({ length: n }, (_, t) => (t < n - 1 && pick(0, 5) === 0 ? "0" : cents(pick(1, 100000)))).join(" ");
run("dividend_stages", dividendStages, () => {
  const ke = rate();
  return [dividends(one([1, 2, 3, 5, pick(1, 12)])), ke, growthBelow(Number(ke)), roundText()];
}, [[0, ["", "5 -1 5", "5 0", "5 -5", Array(101).fill("1").join(" ")]], [1, ["0", "-3"]], [2, ["-100", "-101"]]], worked);
for (const args of [["5 6", "10", "10", "2h"], ["5 6", "10", "12", "2h"]]) ask("dividend_stages", args, refused("growth"));
ask("dividend_stages", [Array(100).fill("2.5").join(" "), "9", "3", "2h"], dividendStages(Array(100).fill("2.5").join(" "), "9", "3", "2h"), worked);

function returnInPrice(price, next, growth) {
  const [p, d, g] = [price, next, growth].map(F);
  if (!pos(p) || !notNeg(d)) return refused("price");
  const yieldPart = percentOf(d, p);
  return result(["dividend yield", yieldPart, true], ["return in the price", add(yieldPart, g), true]);
}
run("return_in_price", returnInPrice, () => [positive(), nonNegative(), growthText()], [[0, NOT_ABOVE_0], [1, BELOW_0]], worked);

// 5. Sensitivity. -------------------------------------------------------------------------------------------------
function sensitivity(c, rates, endings) {
  if (c.ending.kind === "nothing" || rates.length < 1 || rates.length > 15 || endings.length < 1 || endings.length > 15) return refused("table");
  const cells = [];
  for (const percent of rates) {
    const row = [];
    for (const x of endings) {
      const ending = c.ending.kind === "growth" ? { kind: "growth", percent: x } : { ...c.ending, times: x };
      const own = dcf({ ...c, percent, ending });
      // Only a growth that is too fast leaves a gap. Everything else is refused for the whole table.
      if (own.refused === "grows") { row.push(null); continue; }
      if (own.refused) return own;
      row.push(own.value);
    }
    cells.push(row);
  }
  return { rates, endings, cells, growth: c.ending.kind === "growth" };
}
function tableFault(reply, right) {
  const json = reply.json;
  for (const name of ["rates", "endings"]) {
    if (json[name].length !== right[name].length || right[name].some((x, i) => !same(json[name][i], F(x)))) return `${name} are ${json[name]}`;
  }
  if (json.cells.length !== right.cells.length) return `${json.cells.length} rows`;
  const lines = reply.text.replace(/(\d),(?=\d)/g, "$1").split("\n").map((line) => line.trim().split(/\s+/));
  for (const [i, row] of right.cells.entries()) {
    if (json.cells[i].length !== row.length) return `row ${i + 1} has ${json.cells[i].length} cells`;
    for (const [j, value] of row.entries()) {
      const got = json.cells[i][j];
      if (value === null ? got !== null : got === null || !same(got, value)) return `rate ${right.rates[i]}, ending ${right.endings[j]}: ${got}, not ${value && show(value)}`;
    }
    const printed = lines.some((words) => words.length === row.length + 1 && words[0].endsWith("%") && same(words[0].slice(0, -1), F(right.rates[i]))
      && row.every((value, j) => (value === null ? words[j + 1] === "-" : same(words[j + 1], value))));
    if (!printed) return `the text has no row for the rate ${right.rates[i]}`;
  }
  if (right.cells.flat().includes(null) && !lines.some((words) => words.length > 3 && words.some((w) => /^["'`(]?-["'`):,]?$/.test(w)) && words.some((w) => /^[a-z]{3,}/i.test(w)))) {
    return 'no line says what "-" means';
  }
  return json.title ? "" : "no title";
}
const askTable = (c, rates, endings, label = "sensitivity") => ask("sensitivity",
  [c.flows.join(" "), rates.join(" "), words(c.ending), endings.join(" "), c.timing, claimsText(c.claims), `${c.round.places}${c.round.way}`],
  sensitivity(c, rates, endings), tableFault, label);
for (let done = 0; done < 220;) {
  const c = randomCase(one([1, 2, 3, 5, pick(1, 10)]));
  c.ending = randomEnding("10", one(["growth", "multiple"]));
  const count = () => (done % 40 === 0 ? 15 : pick(1, 4));
  const rates = Array.from({ length: count() }, () => one(["8", "9.5", "10", "12", cents(pick(100, 3000))]));
  const endings = Array.from({ length: count() }, () => (c.ending.kind === "growth" ? one(["2", "3", "0", "-1", "9.5", "10", cents(pick(-500, 1500))]) : one(["6", "8", "0", cents(pick(1, 3000))])));
  if (sensitivity(c, rates, endings).refused) continue;
  askTable(c, rates, endings);
  done += 1;
}
{
  const c = basis, multiple = { ...basis, ending: { kind: "multiple", times: "8", of: "100" } };
  const sixteen = Array.from({ length: 16 }, (_, i) => `${i + 5}`);
  for (const [which, rates, endings] of [[c, [], ["3"]], [c, ["10"], []], [c, sixteen, ["3"]], [c, ["10"], sixteen],
    [{ ...c, ending: { kind: "nothing" } }, ["10"], ["3"]], [c, ["10"], ["3", "-100"]], [multiple, ["10"], ["8", "-1"]], [multiple, ["10", "0"], ["8"]],
    [{ ...c, ...claim("shares", "0") }, ["10"], ["3"]], [{ ...c, ...claim("debt", "-1") }, ["10"], ["3"]], [{ ...c, flows: ["100", "-1"] }, ["10"], ["3"]],
    [c, ["3", "2"], ["3", "4"]], [c, ["9", "10", "11"], ["2", "3", "4"]]]) askTable(which, rates, endings, "sensitivity at a limit");
}

// 6. Peers. ---------------------------------------------------------------------------------------------------------
const NAMES = ["Asha", "Bharat Steel", "3M", "7 Eleven", "Kaveri", "Nile", "Orion 21", "Tata Steel", "A", "B", "C", "Delta", "Echo", "Fox", "Gamma"];
function peers(what, list, metric) {
  const all = list === "" ? [] : list.split(";").map((x) => x.split("=")), own = F(metric);
  if (!pos(own) || !all.every(([, worth]) => pos(F(worth)))) return refused("above 0");
  const counted = all.filter((p) => pos(F(p[2]))), skipped = all.filter((p) => !pos(F(p[2]))).map(([name]) => name);
  if (counted.length < 2) return refused("two");
  const multiples = counted.map(([name, worth, m]) => [name, div(F(worth), F(m))]);
  const order = multiples.map(([, x]) => x).sort((a, b) => cmp(a, b)), n = order.length, half = n >> 1;
  const low = order[0], high = order[n - 1], median = n % 2 ? order[half] : div(add(order[half - 1], order[half]), TWO);
  const mean = div(order.reduce(add), [BigInt(n), 1n]), value = mul(median, own);
  return { value, skipped, fields: { low, median, mean, high }, mayBeWords: (name, i) => i >= n && i < n + 4,
    steps: [...multiples, ["lowest", low], ["median", median], ["average", mean], ["highest", high], ["worth at the lowest", mul(low, own)],
      ["worth at the average", mul(mean, own)], ["worth at the highest", mul(high, own)], ["worth at the median", value]] };
}
function peersFault(reply, right) {
  if (JSON.stringify(reply.skipped) !== JSON.stringify(right.skipped)) return `skipped are ${JSON.stringify(reply.skipped)}`;
  const notes = reply.json.steps.map((s) => s.note).join(" ");
  const missing = right.skipped.find((name) => !notes.includes(name));
  if (missing) return `no remark names ${missing}, which was skipped`;
  return withFields(reply, right);
}
function peerList(count) {
  const names = [...NAMES], size = one([1, 1000, 1000000]);
  return Array.from({ length: count }, () => {
    const name = names.splice(pick(0, names.length - 1), 1)[0];
    const metric = pick(0, 6) === 0 ? one(["0", "-5", `-${positive()}`]) : cents(pick(1, 100000) * size);
    return `${name}=${one([cents(pick(1, 2000000) * size), `${pick(1, 100000) * size}`])}=${metric}`;
  }).join(";");
}
const askPeers = (list, metric, label = "peers") => ask("peers", ["EBITDA", list, metric], peers("EBITDA", list, metric), peersFault, label);
for (let done = 0; done < 260;) {
  // The company's own amount stays below 100,000: a multiple with 12 decimals cannot give the worth of a far larger one.
  const list = peerList(one([2, 3, 4, 5, 6, pick(2, 12)])), metric = cents(pick(1, one([100, 100000, 1e7])));
  if (peers("EBITDA", list, metric).refused) continue;
  askPeers(list, metric);
  done += 1;
}
for (const [list, metric] of [["A=900=100;B=1200=150", "0"], ["A=900=100;B=1200=150", "-5"], ["A=0=100;B=1200=150", "10"],
  ["A=-1=100;B=1200=150;C=5=1", "10"], ["A=900=100", "10"], ["A=900=100;B=1200=0", "10"], ["A=900=-1;B=1200=0", "10"], ["", "10"],
  ["A=900=100;B=1200=150;C=800=-5", "120"]]) askPeers(list, metric, "peers at a limit");

// 7. Break-even, safety margin and operating leverage. ---------------------------------------------------------------
function breakEven(fixedCost, price, variable, profit) {
  const [f, p, v, w] = [fixedCost, price, variable, profit].map(F);
  if (!notNeg(f) || !notNeg(w) || !pos(p) || !notNeg(v) || cmp(p, v) <= 0) return refused("unit");
  const margin = sub(p, v), units = div(add(f, w), margin), [top, bottom] = units;
  const whole = [top / bottom + (top % bottom ? 1n : 0n), 1n], sales = mul(whole, p);
  return { value: whole, fields: { units, whole_units: whole, sales }, exactFields: ["whole_units"],
    steps: [["from each unit", margin], ["units", units], ["whole units", whole, false, "exact"], ["sales", sales]],
    mayBeWords: (name) => name === "whole units" };
}
const money = () => one([`${pick(1, 100000)}`, cents(pick(1, 1e7)), `${pick(1, 900)}00000`]);
run("break_even", breakEven, () => {
  const price = money(), variable = pick(0, 5) ? fixed(mul(F(price), [BigInt(pick(0, 999)), 1000n]), 6) : "0";
  return [nonNegative(), price, variable, pick(0, 1) ? "0" : money()];
}, [[0, BELOW_0], [1, NOT_ABOVE_0], [2, BELOW_0], [3, BELOW_0]], withFields);
for (let i = 0; i < 100; i += 1) {
  // Whole numbers of units exactly, and one paisa more, which needs one unit more.
  const units = pick(1, 1000000), margin = pick(1, 100000), variable = pick(0, 100000);
  const args = [cents(units * margin + (i % 2)), cents(margin + variable), cents(variable), "0"];
  ask("break_even", args, breakEven(...args), withFields, "break_even at a whole number");
}
for (const args of [["100", "10", "10", "0"], ["100", "10", "12", "0"], ["0", "10", "4", "0"]]) ask("break_even", args, breakEven(...args), withFields);

function safetyMargin(sales, even) {
  const [s, b] = [sales, even].map(F);
  if (!pos(s) || !notNeg(b)) return refused("sales");
  return result(["safety margin", percentOf(sub(s, b), s), true]);
}
run("safety_margin", safetyMargin, () => [positive(), nonNegative()], [[0, NOT_ABOVE_0], [1, BELOW_0]], worked);

function operatingLeverage(units, price, variable, fixedCost) {
  const [n, p, v, f] = [units, price, variable, fixedCost].map(F);
  if (!pos(n) || !notNeg(v) || cmp(p, v) <= 0 || !notNeg(f)) return refused("unit");
  const contribution = mul(n, sub(p, v)), operating = sub(contribution, f);
  if (!pos(operating)) return refused("profit");
  return result(["contribution", contribution], ["operating profit", operating], ["operating leverage", div(contribution, operating)]);
}
run("operating_leverage", operatingLeverage, () => {
  const price = cents(pick(100, 100000)), variable = fixed(mul(F(price), [BigInt(pick(0, 99)), 100n]), 4), units = `${pick(1, 100000)}`;
  const contribution = mul(F(units), sub(F(price), F(variable)));
  return [units, price, variable, fixed(mul(contribution, [BigInt(pick(0, 999)), 1000n]), 6)];
}, [[0, NOT_ABOVE_0], [2, BELOW_0], [3, BELOW_0]], worked);
for (const args of [["10", "5", "5", "0"], ["10", "5", "6", "0"], ["10", "5", "2", "30"], ["10", "5", "2", "31"]]) {
  ask("operating_leverage", args, operatingLeverage(...args), worked);
}

for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(44), String(n).padStart(5));
console.log(`${lines} printed lines calculated again`);
console.log(`not calculated, only words: ${Object.entries(wordsSeen).map(([name, n]) => `${name} ${n}`).join(", ") || "none"}`);
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong || !total ? 1 : 0);
