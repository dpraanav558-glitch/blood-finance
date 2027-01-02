// Claim: the ratios of version 0.3 and the reading of a whole company give the numbers of their definitions, refuse
// what would mislead, and every printed line gives its result again.
//
// How the right values are worked out, from the specification alone, with fractions of whole numbers (BigInt):
//   ratios        each one is written here as one exact fraction. Nothing is rounded on the way.
//   averages      the start and the end of the year, added and halved. Both must pass the same check as one number.
//   shares        of a year: every change counts for the days that are left, its own day included.
//   a company     the readings of both years are made from the same fractions. A reading that is refused is empty.
// A number of the reply may differ from the fraction by what a cut after 15 places can do, and by 1 in 10^12 of itself.
// Each printed formula is typed into calculator.mjs and must give the printed result, within one unit of the last place
// (of the sixth place when fewer are printed, because zeros at the end are left out).
//
//   node company.mjs             the same cases for everybody
//   node company.mjs 7           other cases
//   node company.mjs --spoil     changes a digit in every 50th reply, and must find all of these
import { call } from "./lab.mjs";
import { evaluate, parse } from "./calculator.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];

// Fractions [top, bottom] with bottom > 0. ------------------------------------------------------------------------
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a < 0n ? -a : a; };
const frac = (top, bottom = 1n) => {
  if (bottom < 0n) [top, bottom] = [-top, -bottom];
  const g = gcd(top, bottom) || 1n;
  return [top / g, bottom / g];
};
const F = (text) => frac(BigInt(String(text).replace(".", "")), 10n ** BigInt((String(text).split(".")[1] ?? "").length));
const add = ([a, b], [c, d]) => frac(a * d + c * b, b * d);
const sub = ([a, b], [c, d]) => frac(a * d - c * b, b * d);
const mul = ([a, b], [c, d]) => frac(a * c, b * d);
const div = ([a, b], [c, d]) => frac(a * d, b * c);
const sign = ([a]) => (a > 0n ? 1 : a < 0n ? -1 : 0);
const cmp = (x, y) => sign(sub(x, y));
const HUNDRED = [100n, 1n], ZERO = [0n, 1n], TWO = [2n, 1n];
const percentOf = (part, all) => div(mul(part, HUNDRED), all);
const abs = (x) => (x < 0n ? -x : x);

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
const show = ([top, bottom]) => (bottom === 1n ? `${top}` : fixed([top, bottom], 8));

// Random amounts, as text. -----------------------------------------------------------------------------------------
const cents = (n) => `${Math.floor(n / 100)}.${String(n % 100).padStart(2, "0")}`;
const positive = () => one([() => `${pick(1, 100000)}`, () => cents(pick(1, 1e8)), () => `${pick(1, 5000)}`, () => cents(pick(1, 99)),
  () => `0.${String(pick(1, 999999)).padStart(6, "0")}`, () => `${pick(1, 9000)}000000000`, () => cents(pick(1e8, 2e9))])();
const nonNegative = () => (pick(0, 11) === 0 ? "0" : positive());
const anyAmount = () => { const x = nonNegative(); return x !== "0" && pick(0, 2) === 0 ? `-${x}` : x; };
const percentUpTo100 = () => one(["0", "100", "25", "25.17", `${pick(0, 100)}`, cents(pick(0, 10000))]);
const NOT_ABOVE_0 = ["0", "-1", "-0.01"], BELOW_0 = ["-1", "-0.01"];
/** For each kind of argument: how to make a good one, and the bad ones that must be refused. */
const ARGUMENTS = {
  any: [anyAmount, []],
  pos: [positive, NOT_ABOVE_0],
  nonneg: [nonNegative, BELOW_0],
  tax: [percentUpTo100, ["-0.01", "100.01", "101"]],
  days: [() => one(["365", "366", "360", "90", "30", "1"]), ["0"]],
  heldpos: [() => (pick(0, 1) ? positive() : `${positive()}>${positive()}`), ["0", "-5", "0>10", "10>0", "-1>10", "10>-1"]],
  heldnonneg: [() => (pick(0, 1) ? nonNegative() : `${nonNegative()}>${nonNegative()}`), ["-5", "-1>10", "10>-1"]],
};

// What must come out. A step is [name, value, is it a percentage]. ---------------------------------------------------
const refused = (why) => ({ refused: why });
const result = (...steps) => ({ value: steps.at(-1)[1], steps });
/** A Held: the amount that counts, and the step of the average. Null when one of its numbers fails the check. */
function held(text, above, name = /^average /) {
  const parts = text.split(">").map(F);
  if (parts.some((x) => sign(x) < (above ? 1 : 0))) return null;
  if (parts.length === 1) return { x: parts[0], before: [] };
  const x = div(add(parts[0], parts[1]), TWO);
  return { x, before: [[name, x, false]] };
}
const pos = (x) => sign(x) > 0, notNeg = (x) => sign(x) >= 0;

/** The functions with numbers only: the kinds of their arguments, and what comes out. */
const RATIOS = {
  gross_margin: ["pos nonneg", (rev, cost) => {
    if (!pos(rev) || !notNeg(cost)) return refused("revenue");
    return result(["gross profit", sub(rev, cost)], ["gross margin", percentOf(sub(rev, cost), rev), true]);
  }],
  ebitda_margin: ["pos any nonneg", (rev, op, dep) => {
    if (!pos(rev) || !notNeg(dep)) return refused("revenue");
    return result(["EBITDA", add(op, dep)], ["EBITDA margin", percentOf(add(op, dep), rev), true]);
  }],
  operating_margin: ["pos any", (rev, op) => (pos(rev) ? result(["operating margin", percentOf(op, rev), true]) : refused("revenue"))],
  net_margin: ["pos any", (rev, profit) => (pos(rev) ? result(["net margin", percentOf(profit, rev), true]) : refused("revenue"))],
  debt_to_equity: ["nonneg pos", (debt, equity) => (pos(equity) && notNeg(debt) ? result(["debt to equity", div(debt, equity)]) : refused("equity"))],
  debt_to_assets: ["nonneg pos", (debt, assets) => (pos(assets) && notNeg(debt) ? result(["debt to assets", percentOf(debt, assets), true]) : refused("assets"))],
  net_debt: ["nonneg nonneg", (debt, cash) => (notNeg(debt) && notNeg(cash) ? result(["net debt", sub(debt, cash)]) : refused("below 0"))],
  net_debt_to_ebitda: ["nonneg nonneg pos", (debt, cash, ebitda) => {
    if (!notNeg(debt) || !notNeg(cash) || !pos(ebitda)) return refused("EBITDA");
    return result(["net debt", sub(debt, cash)], ["net debt to EBITDA", div(sub(debt, cash), ebitda)]);
  }],
  interest_cover: ["any pos", (op, interest) => (pos(interest) ? result(["interest cover", div(op, interest)]) : refused("interest"))],
  debt_service_cover: ["any nonneg nonneg", (available, interest, principal) => {
    const service = add(interest, principal);
    if (!notNeg(interest) || !notNeg(principal) || !pos(service)) return refused("debt");
    return result(["debt service", service], ["debt service cover", div(available, service)]);
  }],
  current_ratio: ["nonneg pos", (ca, cl) => (notNeg(ca) && pos(cl) ? result(["current ratio", div(ca, cl)]) : refused("liabilities"))],
  quick_ratio: ["nonneg nonneg pos", (ca, inv, cl) => {
    if (!notNeg(inv) || cmp(inv, ca) > 0 || !pos(cl)) return refused("inventory");
    return result(["without inventory", sub(ca, inv)], ["quick ratio", div(sub(ca, inv), cl)]);
  }],
  cash_ratio: ["nonneg pos", (cash, cl) => (notNeg(cash) && pos(cl) ? result(["cash ratio", div(cash, cl)]) : refused("liabilities"))],
  working_capital: ["nonneg nonneg", (ca, cl) => (notNeg(ca) && notNeg(cl) ? result(["working capital", sub(ca, cl)]) : refused("below 0"))],
  cash_cycle: ["nonneg nonneg nonneg", (inv, rec, pay) => ([inv, rec, pay].every(notNeg) ? result(["cash cycle", sub(add(inv, rec), pay)]) : refused("below 0"))],
  growth: ["pos any", (before, now) => (pos(before) ? result(["growth", percentOf(sub(now, before), before), true]) : refused("growth"))],
  earnings_per_share: ["any nonneg pos", (profit, pref, shares) => {
    if (!pos(shares) || !notNeg(pref)) return refused("shares");
    const left = sub(profit, pref), last = ["earnings per share", div(left, shares)];
    return pos(pref) ? result(["for the shareholders", left], last) : result(last);
  }],
  diluted_earnings_per_share: ["any nonneg pos nonneg nonneg", (profit, pref, shares, addedProfit, addedShares) => {
    if (!pos(shares) || ![pref, addedProfit, addedShares].every(notNeg)) return refused("shares");
    const left = sub(profit, pref), basic = div(left, shares), diluted = div(add(left, addedProfit), add(shares, addedShares));
    return result(["earnings per share", basic], ["with the new shares", diluted],
      ["diluted earnings per share", cmp(diluted, basic) > 0 ? basic : diluted]);
  }],
  book_value_per_share: ["any nonneg pos", (equity, preferred, shares) => {
    if (!pos(shares) || !notNeg(preferred)) return refused("shares");
    const left = sub(equity, preferred), last = ["book value per share", div(left, shares)];
    return pos(preferred) ? result(["for the shareholders", left], last) : result(last);
  }],
  payout: ["nonneg pos", (dividends, profit) => (notNeg(dividends) && pos(profit) ? result(["payout", percentOf(dividends, profit), true]) : refused("profit"))],
  price_to_earnings: ["pos pos", (price, eps) => (pos(price) && pos(eps) ? result(["price to earnings", div(price, eps)]) : refused("loss"))],
  price_to_book: ["pos pos", (price, book) => (pos(price) && pos(book) ? result(["price to book", div(price, book)]) : refused("above 0"))],
  price_to_sales: ["pos pos", (value, revenue) => (pos(value) && pos(revenue) ? result(["price to sales", div(value, revenue)]) : refused("above 0"))],
  dividend_yield: ["nonneg pos", (dividend, price) => (notNeg(dividend) && pos(price) ? result(["dividend yield", percentOf(dividend, price), true]) : refused("price"))],
  peg: ["pos pos", (pe, growth) => (pos(pe) && pos(growth) ? result(["price to earnings to growth", div(pe, growth)]) : refused("above 0"))],
  enterprise_value: ["pos nonneg nonneg nonneg nonneg", (value, debt, minority, preferred, cash) => {
    if (!pos(value) || ![debt, minority, preferred, cash].every(notNeg)) return refused("above 0");
    return result(["enterprise value", sub(add(add(add(value, debt), minority), preferred), cash)]);
  }],
  ev_to_ebitda: ["pos pos", (ev, ebitda) => (pos(ev) && pos(ebitda) ? result(["enterprise value to EBITDA", div(ev, ebitda)]) : refused("above 0"))],
  ev_to_sales: ["pos pos", (ev, revenue) => (pos(ev) && pos(revenue) ? result(["enterprise value to sales", div(ev, revenue)]) : refused("above 0"))],
};

/** The functions with a Held. The arguments come as text, because the average is a part of the answer. */
const onHeld = (heldAt, above, then, average) => (...args) => {
  const h = held(args[heldAt], above, average);
  if (!h) return refused("above 0");
  const out = then(h.x, ...args.filter((_, i) => i !== heldAt).map(F));
  return out.refused ? out : { value: out.value, steps: [...h.before, ...out.steps] };
};
const returnOn = (name) => onHeld(1, true, (x, profit) => result([name, percentOf(profit, x), true]));
const daysOf = (name) => onHeld(0, false, (x, flow, days) => {
  if (!pos(flow) || !pos(days)) return refused("above 0");
  return result([name, div(mul(x, days), flow)]);
});
const WITH_HELD = {
  return_on_equity: ["any heldpos", returnOn("return on equity")],
  return_on_assets: ["any heldpos", returnOn("return on assets")],
  return_on_capital: ["any heldpos", returnOn("return on capital")],
  return_on_invested_capital: ["any tax heldpos", onHeld(2, true, (x, op, tax) => {
    if (sign(tax) < 0 || cmp(tax, HUNDRED) > 0) return refused("tax");
    const after = div(mul(op, sub(HUNDRED, tax)), HUNDRED);
    return result(["after tax", after], ["return on invested capital", percentOf(after, x), true]);
  }, "average invested capital")],
  turnover: ["nonneg heldpos", onHeld(1, true, (x, revenue) => (notNeg(revenue) ? result(["turnover", div(revenue, x)]) : refused("revenue")), "average held")],
  inventory_days: ["heldnonneg pos days", daysOf("inventory days")],
  receivable_days: ["heldnonneg pos days", daysOf("receivable days")],
  payable_days: ["heldnonneg pos days", daysOf("payable days")],
};

// Checking a reply. ---------------------------------------------------------------------------------------------
const cases = {}, words = {};
let total = 0, wrong = 0, spoiled = 0, found = 0, lines = 0;

/** How far `off`, with `bottom` under it, may be from `size`: one unit of the last place, or of place `least` when fewer
 *  are printed. Lines with more than 6 places are long inputs of later lines; there 1 in 10^11 of the number is enough,
 *  because the numbers in their formula were cut after 12 places themselves. */
function within(off, bottom, size, shown, least) {
  const printed = shown.split(".")[1]?.length ?? 0;
  return off * 10n ** BigInt(Math.max(least, printed)) <= bottom || printed > 6 && off * 10n ** 11n <= size;
}
/** The printed formula again: the fault in words, or "". Formulas in words are counted by name. */
function recalculated(step, mayBeWords, least = 6) {
  const shown = String(step.shown).replace(/%$/, "");
  let value;
  try { value = evaluate(step.formula); } catch (error) {
    if (!error.message.startsWith("words")) return `${step.name}: ${step.formula}: ${error.message}`;
    words[step.name] = (words[step.name] ?? 0) + 1;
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
  for (const [i, [, value, percent, fewer]] of right.entries()) {
    const step = json.steps[i];
    if (/%$/.test(step.shown) !== Boolean(percent)) return `${step.name}: "${step.shown}" ${percent ? "lacks" : "has"} a %`;
    if (!near(step.value, value)) return `${step.name} has the value ${step.value}, not ${show(value)}`;
    const shown = String(step.shown).replace(/%$/, "");
    if (!/^-?\d+(\.\d+)?$/.test(shown)) return `${step.name}: "${step.shown}" is not a number`;
    const [a, b] = F(shown), [c, d] = value, off = abs(a * d - c * b);
    // With fewer decimals allowed, every printed one must still be right: half a unit of the last place at most.
    const places = shown.split(".")[1]?.length ?? 0;
    if (!within(off, b * d, abs(c) * b, shown, 6) && !(fewer && places < 6 && 2n * off * 10n ** BigInt(places) <= b * d)) return `${step.name} shows ${step.shown}, not ${show(value)}`;
    if (sign(value) && !a) return `${step.name} shows 0 for a number that is not 0`;
    const fault = recalculated(step, mayBeWords(step.name, i), fewer ? 0 : 6);
    if (fault) return fault;
  }
  return "";
}
/** Another first digit: this is what --spoil does. */
const other = (text) => (/[1-9]/.test(text) ? String(text).replace(/[1-9]/, (x) => (Number(x) % 9) + 1) : "1");
function spoil(reply) {
  if (reply.error || !reply.json) return { json: { value: "1", steps: [] }, text: "" };
  const json = reply.json;
  if (json.readings) {
    const reading = json.readings[total % json.readings.length];
    reading.now = reading.now === null ? "1" : other(reading.now);
  } else if (total % 100 === 0 && json.steps.length) json.steps.at(-1).shown = json.steps.at(-1).shown.replace(/^-?/, "$&9");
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
    } else if (right.huge && /28 digits/.test(reply.error ?? "")) fault = "";
    else fault = reply.error !== undefined ? `refused: ${reply.error}` : judge(reply, right);
  } catch (error) { fault = `the reply cannot be read: ${error.message}`; }
  if (!fault) return;
  wrong += 1;
  found += changed;
  if (wrong <= 5) console.log(`WRONG   ${request}\n  ${fault}`);
}
function worked(reply, right) {
  if (!near(reply.json.value, right.value)) return `the value is ${reply.json.value}, not ${show(right.value)}`;
  return stepsFault(reply.json, right.steps, right.mayBeWords);
}

// 1. Every ratio: at least 220 good cases, every refusal on its own, and random ones on top. ---------------------------
for (const [kind, [types, make]] of Object.entries({ ...RATIOS, ...WITH_HELD })) {
  const list = types.split(" "), isHeld = kind in WITH_HELD;
  const compute = (args) => {
    const out = isHeld ? make(...args) : make(...args.map(F));
    // Diluted earnings: when the new shares do not dilute, the last line may say so in words.
    if (kind === "diluted_earnings_per_share" && !out.refused) out.mayBeWords = (name) => name === "diluted earnings per share";
    return out;
  };
  const ask = (args) => check(compute(args).refused ? `${kind}, to refuse` : kind, `P|${kind}|${args.join("|")}`, compute(args));
  const good = () => list.map((type) => ARGUMENTS[type][0]());
  for (let done = 0; done < 220;) {
    const args = good();
    if (kind === "quick_ratio" && F(args[1])[0] > 0n) args[0] = show(add(F(args[0]), F(args[1])));
    if (done % 12 === 0 && kind === "diluted_earnings_per_share") args[3] = pick(0, 1) ? "0" : `${pick(100000, 900000)}00`;
    const right = compute(args);
    if (right.refused) continue;
    ask(args);
    done += 1;
  }
  list.forEach((type, i) => {
    for (const bad of ARGUMENTS[type][1]) {
      const args = good();
      args[i] = bad;
      ask(args);
    }
  });
}
// The limits that join two numbers, and cases that sit right on a limit.
for (const [kind, args, right] of [
  ["quick_ratio", ["10", "10.01", "5"], refused("inventory")], ["quick_ratio", ["10", "10", "5"], null],
  ["debt_service_cover", ["10", "0", "0"], refused("debt")], ["debt_service_cover", ["-10", "0", "5"], null],
  ["return_on_invested_capital", ["50", "100", "200"], null], ["return_on_invested_capital", ["50", "0", "200"], null],
  ["diluted_earnings_per_share", ["-100", "0", "100", "0", "25"], null], ["diluted_earnings_per_share", ["0", "0", "100", "5", "25"], null],
  ["net_debt", ["10", "25"], null], ["enterprise_value", ["10", "0", "0", "0", "25"], null], ["growth", ["0", "5"], refused("growth")],
  ["growth", ["-10", "5"], refused("growth")], ["price_to_earnings", ["10", "-2"], refused("loss")],
]) {
  const [, make] = RATIOS[kind] ?? WITH_HELD[kind];
  const expected = right ?? (kind in WITH_HELD ? make(...args) : make(...args.map(F)));
  if (kind === "diluted_earnings_per_share") expected.mayBeWords = (name) => name === "diluted earnings per share";
  check("at a limit", `P|${kind}|${args.join("|")}`, expected);
}

// 2. Shares in the middle of a year. --------------------------------------------------------------------------------
const day = (n) => new Date(n * 86400000).toISOString().slice(0, 10);
const number = (text) => Date.parse(text) / 86400000;
function weighted(atStart, changes, from, to) {
  const first = number(from), last = number(to);
  if (sign(F(atStart)) < 0 || first > last) return refused("start");
  if (changes.some(([, on]) => number(on) < first || number(on) > last)) return refused("year");
  const inOrder = [...changes].sort((a, b) => number(a[1]) - number(b[1])), all = BigInt(last - first + 1);
  let shares = F(atStart), value = F(atStart);
  const steps = [];
  for (const [change, on] of inOrder) {
    shares = add(shares, F(change));
    if (sign(shares) < 0) return refused("below 0");
    const part = mul(F(change), frac(BigInt(last - number(on) + 1), all));
    value = add(value, part);
    steps.push([on, part, false]);
  }
  return pos(value) ? result(...steps, ["weighted shares", value]) : refused("above 0");
}
const sharesRequest = (atStart, changes, from, to) => `P|weighted_shares|${atStart}|${changes.map((c) => c.join("@")).join(" ")}|${from}|${to}`;
const askShares = (atStart, changes, from, to, kind = "weighted_shares") => {
  const right = weighted(atStart, changes, from, to);
  check(right.refused ? `${kind}, to refuse` : kind, sharesRequest(atStart, changes, from, to), right);
};
for (let done = 0; done < 260;) {
  const year = pick(1999, 2040), [from, to] = one([[`${year}-01-01`, `${year}-12-31`], [`${year}-04-01`, `${year + 1}-03-31`],
    [`${year}-07-01`, `${year + 1}-06-30`], [`${year}-03-01`, `${year}-03-01`]]);
  const span = number(to) - number(from), count = Math.min(one([0, 1, 2, 3, 6, 12]), span + 1);
  const on = new Set();
  while (on.size < count) on.add(day(number(from) + one([0, span, pick(0, span), pick(0, span), pick(0, span)])));
  const atStart = one(["1000000", `${pick(1, 100000)}`, cents(pick(1, 1e8)), "0", `${pick(1, 900)}0000000`]);
  const changes = [...on].map((date) => [one([`${pick(1, 100000)}`, `-${pick(1, 5000)}`, cents(pick(1, 1e6)), `${pick(1, 900)}000`]), date]);
  if (weighted(atStart, changes, from, to).refused) continue;
  askShares(atStart, changes, from, to);
  done += 1;
}
for (const [atStart, changes, from, to] of [
  ["-1", [], "2026-01-01", "2026-12-31"], ["0", [], "2026-01-01", "2026-12-31"], ["100", [], "2026-12-31", "2026-01-01"],
  ["100", [["5", "2025-12-31"]], "2026-01-01", "2026-12-31"], ["100", [["5", "2027-01-01"]], "2026-01-01", "2026-12-31"],
  ["100", [["-101", "2026-06-01"]], "2026-01-01", "2026-12-31"], ["100", [["500", "2026-09-01"], ["-200", "2026-06-01"]], "2026-01-01", "2026-12-31"],
  ["100", [["-100", "2026-01-01"]], "2026-01-01", "2026-12-31"],
]) askShares(atStart, changes, from, to, "shares at a limit");

// 3. DuPont. -------------------------------------------------------------------------------------------------------
function dupont(profit, beforeTax, op, revenue, assetsText, equityText) {
  const five = beforeTax !== null, assets = held(assetsText, true), equity = held(equityText, true), rev = F(revenue);
  if (!assets || !equity || !pos(rev) || five && (!pos(F(beforeTax)) || !pos(F(op)))) return refused(five ? "dupont" : "above 0");
  const p = F(profit), turnover = div(rev, assets.x), leverage = div(assets.x, equity.x), roe = percentOf(p, equity.x);
  const margin = percentOf(five ? F(op) : p, rev);
  const fields = { margin, turnover, leverage };
  if (five) Object.assign(fields, { tax_burden: div(p, F(beforeTax)), interest_burden: div(F(beforeTax), F(op)) });
  const first = five ? [["tax burden", fields.tax_burden], ["interest burden", fields.interest_burden], ["operating margin", margin, true]]
    : [["net margin", margin, true]];
  // Above 1,000,000% the printed parts cannot always give six decimals again. Only then the line with their product
  // may show fewer, each of them right, and the whole result may be refused for lack of digits.
  const huge = cmp(roe, [1000000n, 1n]) > 0 || cmp(roe, [-1000000n, 1n]) < 0;
  return { value: roe, fields, huge, steps: [...assets.before, ...equity.before, ...first, ["asset turnover", turnover], ["leverage", leverage],
    ["return on equity", roe, true, huge], ["check", roe, true]] };
}
const withFields = (reply, right) => {
  for (const [name, value] of Object.entries(right.fields)) {
    if (!near(reply[name], value)) return `${name} is ${reply[name]}, not ${show(value)}`;
  }
  return worked(reply, right);
};
const askDupont = (args, five, kind) => {
  const right = five ? dupont(...args) : dupont(args[0], null, null, ...args.slice(1));
  const name = five ? "dupont_five" : "dupont";
  check(right.refused ? `${name}, to refuse` : kind ?? name, `P|${name}|${args.join("|")}`, right, withFields);
};
for (const five of [false, true]) {
  const types = five ? ["any", "pos", "pos", "pos", "heldpos", "heldpos"] : ["any", "pos", "heldpos", "heldpos"];
  const good = () => types.map((type) => ARGUMENTS[type][0]());
  for (let i = 0; i < 260; i += 1) askDupont(good(), five);
  types.forEach((type, i) => {
    for (const bad of ARGUMENTS[type][1]) {
      const args = good();
      args[i] = bad;
      askDupont(args, five);
    }
  });
}

// Returns far above 1,000,000%, on both sides, and just below it, where nothing is given away.
for (const profit of ["3369000000000", "-3369000000000", "8400.000001", "-8399.999999", "8399.999999", "123456789012.34"]) {
  for (const equity of ["0.84", "0.84>0.84", "0.000007"]) {
    askDupont([profit, "5000000", "900000>1100000", equity], false, "dupont, a huge return");
    askDupont([profit, "4000000000000", "3500000000000", "5000000", "1000000", equity], true, "dupont_five, a huge return");
  }
}

// 4. A whole company. ------------------------------------------------------------------------------------------------
const FIELDS = ["revenue", "cost_of_sales", "operating_profit", "depreciation", "interest", "profit", "assets", "current_assets",
  "inventory", "receivables", "cash", "current_liabilities", "payables", "debt", "equity"];
const MAY_BE_BELOW_0 = ["operating_profit", "profit", "equity"];
/** One year of a company that holds together, as whole numbers of some unit. Often a part is 0. */
function year() {
  const unit = one([1, 1, 0.01, 1000000]), money = (high, none = 12) => (pick(0, none) === 0 ? 0 : pick(1, high));
  const y = { revenue: money(100000, 20), cost_of_sales: money(90000), operating_profit: pick(-20000, 40000), depreciation: money(5000),
    interest: money(3000, 5), profit: pick(-15000, 30000), inventory: money(20000, 5), receivables: money(20000), cash: money(20000),
    debt: money(80000, 5), equity: pick(0, 8) ? pick(1, 90000) : -pick(0, 5000) };
  y.current_assets = y.inventory + y.receivables + y.cash + money(5000, 2);
  y.assets = y.current_assets + money(100000, 6);
  y.payables = money(15000);
  y.current_liabilities = y.payables + money(30000, 5);
  if (pick(0, 15) === 0) { y.operating_profit = 0; y.depreciation = 0; }
  return Object.fromEntries(FIELDS.map((f) => [f, unit === 1 ? `${y[f]}` : unit < 1 ? `${y[f] < 0 ? "-" : ""}${cents(Math.abs(y[f]))}` : `${BigInt(y[f]) * 1000000n}`]));
}
/** Why a year is refused as a whole, or "". */
function impossible(y) {
  const x = Object.fromEntries(FIELDS.map((f) => [f, F(y[f])]));
  if (FIELDS.some((f) => !MAY_BE_BELOW_0.includes(f) && sign(x[f]) < 0)) return "below 0";
  if (cmp(x.current_assets, x.assets) > 0) return "current assets";
  if (cmp(add(add(x.inventory, x.receivables), x.cash), x.current_assets) > 0) return "current assets";
  return cmp(x.payables, x.current_liabilities) > 0 ? "payables" : "";
}
const ratio = (kind, ...args) => (RATIOS[kind] ?? WITH_HELD[kind])[1](...args);
/** The readings of one year, in their order: [name, is a percentage, what comes out]. */
function readings(y, days) {
  const x = Object.fromEntries(FIELDS.map((f) => [f, F(y[f])]));
  const inv = ratio("inventory_days", y.inventory, y.cost_of_sales, days), rec = ratio("receivable_days", y.receivables, y.revenue, days);
  const pay = ratio("payable_days", y.payables, y.cost_of_sales, days);
  const cycle = [inv, rec, pay].find((r) => r.refused) ?? ratio("cash_cycle", inv.value, rec.value, pay.value);
  const capital = sub(x.assets, x.current_liabilities);
  return [
    ["gross margin", true, ratio("gross_margin", x.revenue, x.cost_of_sales)],
    ["EBITDA margin", true, ratio("ebitda_margin", x.revenue, x.operating_profit, x.depreciation)],
    ["operating margin", true, ratio("operating_margin", x.revenue, x.operating_profit)],
    ["net margin", true, ratio("net_margin", x.revenue, x.profit)],
    ["return on equity", true, sign(x.equity) > 0 ? result(["return on equity", percentOf(x.profit, x.equity), true]) : refused("equity")],
    ["return on assets", true, sign(x.assets) > 0 ? result(["return on assets", percentOf(x.profit, x.assets), true]) : refused("assets")],
    ["return on capital", true, sign(capital) > 0 ? result(["return on capital", percentOf(x.operating_profit, capital), true]) : refused("capital")],
    ["asset turnover", false, sign(x.assets) > 0 ? result([["turnover", "asset turnover"], div(x.revenue, x.assets)]) : refused("assets")],
    ["debt to equity", false, ratio("debt_to_equity", x.debt, x.equity)],
    ["net debt to EBITDA", false, ratio("net_debt_to_ebitda", x.debt, x.cash, add(x.operating_profit, x.depreciation))],
    ["interest cover", false, ratio("interest_cover", x.operating_profit, x.interest)],
    ["current ratio", false, ratio("current_ratio", x.current_assets, x.current_liabilities)],
    ["quick ratio", false, ratio("quick_ratio", x.current_assets, x.inventory, x.current_liabilities)],
    ["cash ratio", false, ratio("cash_ratio", x.cash, x.current_liabilities)],
    ["inventory days", false, inv], ["receivable days", false, rec], ["payable days", false, pay], ["cash cycle", false, cycle],
  ];
}
function company(before, now, days) {
  if (days === "0") return refused("days");
  if (impossible(before) || impossible(now)) return refused(impossible(now) || impossible(before));
  const old = readings(before, days), current = readings(now, days);
  const growth = ["revenue", "profit"].map((f) => {
    const out = ratio("growth", F(before[f]), F(now[f]));
    return { name: `growth of ${f}`, percent: true, before: null, now: out.refused ? null : out.value, troubled: Boolean(out.refused), out };
  });
  return { readings: [...growth, ...current.map(([name, percent, out], i) => {
    const earlier = old[i][2];
    return { name, percent, before: earlier.refused ? null : earlier.value, now: out.refused ? null : out.value,
      troubled: Boolean(out.refused || earlier.refused), out };
  })] };
}
const plainText = (text) => text.replace(/(\d),(?=\d)/g, "$1");
function companyFault(reply, right) {
  const { name, readings: got } = reply.json, text = plainText(reply.text);
  if (name !== "Acme") return `the name is ${name}`;
  if (got.map((r) => r.name).join() !== right.readings.map((r) => r.name).join()) return `the readings are ${got.map((r) => r.name).join(", ")}`;
  for (const [i, want] of right.readings.entries()) {
    const have = got[i];
    for (const when of ["before", "now"]) {
      if (want[when] === null ? have[when] !== null : have[when] === null || !near(have[when], want[when])) {
        return `${want.name}, ${when}: ${have[when]}, not ${want[when] && show(want[when])}`;
      }
    }
    if (have.percent !== want.percent) return `${want.name}: percent is ${have.percent}`;
    if (want.troubled ? !/[a-z]{3}/i.test(have.why) : have.why !== "") return `${want.name}: why is "${have.why}"`;
    if (have.why && !text.toLowerCase().includes(plainText(have.why).toLowerCase())) return `the text lacks the reason "${have.why}"`;
    // The table: the name, the year before and this year, with 2 places.
    const row = text.split("\n").map((line) => line.trim().split(/ {2,}/)).find((cells) => cells[0] === want.name && cells.length === 3);
    if (!row) return `the table has no row for ${want.name}`;
    for (const [column, value] of [[1, want.before], [2, want.now]]) {
      const cell = value === null ? "-" : fixed(value, 2) + (want.percent ? "%" : "");
      if (row[column] !== cell && row[column] !== `-${cell}`.replace(/^-(0\.00%?)$/, "-$1")) return `the table says ${row[column]} for ${want.name}, not ${cell}`;
    }
  }
  return "";
}
const style = () => one(["P", "I", "W"]);
const line = (y) => FIELDS.map((f) => y[f]).join(" ");
const askCompany = (before, now, days) => {
  const right = company(before, now, days);
  check(right.refused ? "read_company, to refuse" : "read_company", `${style()}|read_company|Acme|${line(before)}|${line(now)}|${days}`, right, companyFault);
};
const days = () => one(["365", "366", "360", "90"]);
for (let i = 0; i < 300; i += 1) askCompany(year(), year(), days());
for (let i = 0; i < 320; i += 1) {
  // One thing is wrong in one of the two years.
  const years = [year(), year()], y = years[i % 2], spoilt = FIELDS[(i >> 1) % 15];
  const more = (f) => show(add(F(y[f]), F(one(["1", "0.01"]))));
  if (i < 240) {
    if (MAY_BE_BELOW_0.includes(spoilt)) continue;
    y[spoilt] = one(["-1", "-0.01"]);
  } else if (i % 8 < 2) y.current_assets = more("assets");
  else if (i % 8 < 4) y.cash = show(add(sub(F(y.current_assets), add(F(y.inventory), F(y.receivables))), F("0.01")));
  else if (i % 8 < 6) y.payables = more("current_liabilities");
  askCompany(...years, i >= 240 && i % 8 >= 6 ? "0" : days());
}
// A company with nothing at all: almost every reading is empty, and none of them is a crash.
const nothing = Object.fromEntries(FIELDS.map((f) => [f, "0"]));
askCompany(nothing, nothing, "365");
askCompany(nothing, year(), "365");
askCompany(year(), nothing, "365");
// The steps behind one reading of this year.
for (let i = 0; i < 450; i += 1) {
  const before = year(), now = year(), n = days(), right = company(before, now, n);
  if (right.refused) continue;
  const name = i % 25 === 0 ? "price to earnings" : right.readings[i % 20].name;
  const out = right.readings.find((r) => r.name === name)?.out ?? refused("no reading");
  // Where an input of a reading is worked out first, lines in front say how.
  const inFront = { "return on capital": ["capital"], "net debt to EBITDA": ["EBITDA", "net debt"],
    "cash cycle": ["inventory days", "receivable days", "payable days"] }[name] ?? [];
  check(out.refused ? "explain, to refuse" : "explain", `${style()}|explain_company|Acme|${line(before)}|${line(now)}|${n}|${name}`, out,
    // What is checked: the value, the lines in front, the last line, and every formula.
    (reply, want) => {
      const steps = reply.json.steps, [lastName, value, percent] = want.steps.at(-1);
      if (!near(reply.json.value, want.value)) return `the value is ${reply.json.value}, not ${show(want.value)}`;
      if (!steps.length || ![lastName, name].flat().includes(steps.at(-1).name)) return `the last step is ${steps.at(-1)?.name}`;
      if (!near(steps.at(-1).value, value) || /%$/.test(steps.at(-1).shown) !== Boolean(percent)) return `the last step is ${steps.at(-1).shown}`;
      const names = steps.map((step) => step.name);
      if (inFront.some((wanted, i) => names[i] !== wanted)) return `the steps are ${names.join(", ")}; ${inFront.join(", ")} come first`;
      return steps.map((step) => recalculated(step, false)).find(Boolean) ?? "";
    });
}

for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(44), String(n).padStart(5));
console.log(`${lines} printed lines calculated again`);
console.log(`not calculated, only words: ${Object.entries(words).map(([name, n]) => `${name} ${n}`).join(", ") || "none"}`);
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong || !total ? 1 : 0);
