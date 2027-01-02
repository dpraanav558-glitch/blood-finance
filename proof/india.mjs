// Claim: GST, the wage limit and the month of the provident fund, a year of a provident fund, a year and a plan of the
// Public Provident Fund (version 0.7) give the numbers of the law, refuse what would mislead, and every printed line
// gives its result again.
//
// How the right values are worked out, from the specification and the official pages alone, with fractions of whole
// numbers (BigInt):
//   GST             half of the rate to the centre and half to the state, or all of it integrated. Each tax is rounded
//                   on its own in the way that is named. A price with the tax in it is taken apart first, and what the
//                   rounded taxes leave is the value.
//   provident fund  12% from both, 8.33% of the wage up to the limit to the pension, each to the nearest rupee. The
//                   limit is 25,000 from 17 September 2026 and 15,000 before, back to 1 September 2014.
//   interest        the balance that earns in each of the 12 months is added up, and the sum is taken at the rate of one
//                   month. Only this is rounded, to the rupee. In the Public Provident Fund a deposit counts for its own
//                   month when it is made on or before the 5th.
// Every field of a reply, every row of every table and every line of the working is compared. A number may differ by
// what a cut after 15 places can do. A printed result may be off by half a unit of its last place, what lies behind the
// 21st digit is noise, and each printed formula is typed into calculator.mjs.
//
// Cross-checks need no formula: a price with GST taken apart gives the price without it again, and a plan of the Public
// Provident Fund is the same as its years one by one.
//
//   node india.mjs             the same cases for everybody
//   node india.mjs 7           other cases
//   node india.mjs --spoil     changes every 50th reply a little, and must find all of these
import { call } from "./lab.mjs";
import { evaluate, parse, ONE as SCALE } from "./calculator.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];

// Fractions [top, bottom] with bottom > 0, shortened. ---------------------------------------------------------------
const abs = (x) => (x < 0n ? -x : x);
const frac = (top, bottom = 1n) => {
  if (bottom < 0n) [top, bottom] = [-top, -bottom];
  let a = abs(top), b = bottom;
  while (b) [a, b] = [b, a % b];
  return [top / a, bottom / a];
};
const F = (text) => frac(BigInt(String(text).replace(".", "")), 10n ** BigInt((String(text).split(".")[1] ?? "").length));
const N = (n) => [BigInt(n), 1n];
const add = ([a, b], [c, d]) => frac(a * d + c * b, b * d);
const sub = (x, [c, d]) => add(x, [-c, d]);
const mul = ([a, b], [c, d]) => frac(a * c, b * d);
const div = ([a, b], [c, d]) => frac(a * d, b * c);
const sign = ([a]) => (a > 0n ? 1 : a < 0n ? -1 : 0);
const cmp = (x, y) => sign(sub(x, y));
const min = (x, y) => (cmp(x, y) <= 0 ? x : y);
const max = (x, y) => (cmp(x, y) >= 0 ? x : y);
const ZERO = [0n, 1n], HUNDRED = [100n, 1n];
const sum = (list) => list.reduce(add, ZERO);
const percentOf = (x, percent) => div(mul(x, percent), HUNDRED);
function fixed([top, bottom], places) {
  const all = abs(top) * 10n ** BigInt(places), n = all / bottom + (2n * (all % bottom) >= bottom ? 1n : 0n);
  const digits = String(n).padStart(places + 1, "0"), at = digits.length - places;
  return `${top < 0n && n ? "-" : ""}${digits.slice(0, at)}.${digits.slice(at)}`.replace(/\.$/, "");
}
const show = (x) => { const text = fixed(x, 12); return text.includes(".") ? text.replace(/\.?0+$/, "") : text; };
const WAYS = [..."ehztacf"];
function roundedAs([top, bottom], places, way) {
  const unit = 10n ** BigInt(places), all = abs(top) * unit, whole = all / bottom, rest = all % bottom, twice = 2n * rest;
  const up = { e: twice > bottom || twice === bottom && whole % 2n === 1n, h: twice >= bottom, z: twice > bottom,
    t: false, a: rest > 0n, c: rest > 0n && top > 0n, f: rest > 0n && top < 0n }[way];
  return frac((top < 0n ? -1n : 1n) * (up ? whole + 1n : whole), unit);
}
const rupee = (x) => roundedAs(x, 0, "h");

// Reading numbers of a reply. A cut after 15 places and 28 digits of a Decimal are allowed for, not more. -----------
const plain = (text) => String(text).replace(/(\d),(?=\d)/g, "$1");
const isNumber = (text) => /^-?\d+(\.\d+)?$/.test(plain(text));
function near(text, right) {
  if (!isNumber(text)) return false;
  const off = sub(F(plain(text)), right);
  const size = [abs(off[0]), off[1]];
  return cmp(size, [1n, 10n ** 14n]) <= 0 || cmp(size, mul([abs(right[0]), right[1]], [1n, 10n ** 20n])) <= 0;
}
/** Printed with the places it has, at least `least`: off by half a unit of the last place at most. */
function printedAs(text, right, least = 2) {
  if (!isNumber(text)) return false;
  const places = Math.max(least, (plain(text).split(".")[1] ?? "").length);
  const off = sub(F(plain(text)), right), noise = mul([abs(right[0]), right[1]], [1n, 10n ** 21n]);
  return cmp([abs(off[0]), off[1]], add([1n, 2n * 10n ** BigInt(places)], noise)) <= 0;
}

// Checking a reply. ---------------------------------------------------------------------------------------------
const cases = {}, wordsSeen = {};
let total = 0, replies = 0, wrong = 0, spoiled = 0, found = 0, lines = 0, shownWrong = 0;

/** One printed line: its formula, typed into calculator.mjs, gives the printed result. */
function lineFault(step, words) {
  const shown = plain(step.shown).replace(/%$/, "");
  if (!isNumber(shown)) return `${step.name}: "${step.shown}" is not a number`;
  if (!near(step.value, F(shown)) && !printedAs(shown, F(plain(step.value)))) return `${step.name}: value ${step.value} and shown ${step.shown} differ`;
  let value;
  try { value = evaluate(step.formula); } catch (error) {
    if (!error.message.startsWith("words")) return `${step.name}: ${step.formula}: ${error.message}`;
    wordsSeen[step.name] = (wordsSeen[step.name] ?? 0) + 1;
    return words ? "" : `${step.name}: "${step.formula}" are words where a formula belongs`;
  }
  lines += 1;
  const places = (shown.split(".")[1] ?? "").length, off = abs(value - parse(shown));
  if (2n * (off - abs(value) / 10n ** 21n) * 10n ** BigInt(places) <= SCALE) return "";
  if (places > 6 && off * 10n ** 11n <= abs(value)) return "";
  // A contribution that the law rounds to the rupee may say so in its remark instead of in a line of its own.
  if (/rupee/i.test(step.note ?? "") && parse(shown) === (value + SCALE / 2n) / SCALE * SCALE) return "";
  return `${step.name}: ${step.formula} is not ${step.shown}`;
}
/** The steps against the expected lines. A line is { name, value, optional, percent, words, least, note, also }. */
function stepsFault(steps, right) {
  let j = 0;
  const fits = (want, step) => (want.name instanceof RegExp ? want.name.test(plain(step.name)) : want.name === plain(step.name));
  for (const step of steps) {
    while (j < right.length && !fits(right[j], step) && right[j].optional) j += 1;
    const want = right[j];
    j += 1;
    if (!want || !fits(want, step)) return `the step "${step.name}" is not expected here (${steps.map((x) => x.name).join(", ")})`;
    const shown = plain(step.shown);
    if (/%$/.test(shown) !== Boolean(want.percent)) return `${step.name}: "${step.shown}" ${want.percent ? "lacks" : "has"} a %`;
    const values = [want.value, ...(want.also ?? [])];
    if (!values.some((v) => near(step.value, v))) return `${step.name} has the value ${step.value}, not ${show(want.value)}`;
    if (!values.some((v) => printedAs(shown.replace(/%$/, ""), v, want.least ?? 2))) return `${step.name} shows ${step.shown}, not ${show(want.value)}`;
    // The line above a rounding shows enough digits to round it the same way.
    if (want.tells && cmp(roundedAs(F(shown), ...want.tells.how), want.tells.value)) return `${step.name} shows ${step.shown}: too few digits to round`;
    const fault = lineFault(step, want.words);
    if (fault) return fault;
    if (want.note && !want.note.test(step.note ?? "")) return `${step.name}: the remark "${step.note}" does not say it`;
  }
  const missing = right.slice(j).find((x) => !x.optional);
  return missing ? `the line "${missing.name}" is missing (${steps.map((x) => x.name).join(", ")})` : "";
}
/** Does the text show every line with its result? Long lists of steps are cut in the middle. */
function textFault(text, steps) {
  const all = plain(text), seen = steps.length > 40 ? [...steps.slice(0, 20), ...steps.slice(-10)] : steps;
  const missing = seen.find((s) => !all.includes(`= ${plain(s.shown)}`) || !all.includes(plain(s.name)));
  return missing ? `the text has no line "${missing.name} = ${missing.shown}"` : "";
}
/** Lines that the specification does not name one by one: each formula gives its result. */
const anyLines = (steps) => steps.map((s) => lineFault(s, true)).find(Boolean) ?? "";
/** A row of a printed table: the line that starts with the name has every number that is not 0. */
function rowFault(text, name, values) {
  const row = plain(text).split("\n").find((line) => name.test(line));
  if (!row) return `the table has no row ${name}`;
  const numbers = row.match(/-?\d+(\.\d+)?/g) ?? [];
  const missing = values.find((v) => sign(v) && !numbers.some((t) => printedAs(t, v)));
  return missing ? `the row "${row.trim()}" lacks ${show(missing)}` : "";
}
const fieldsFault = (reply, fields) => Object.entries(fields)
  .map(([name, value]) => (near(reply[name], value) ? "" : `${name} is ${reply[name]}, not ${show(value)}`)).find(Boolean) ?? "";

/** Another first digit: this is what --spoil does. */
const other = (text) => (/[1-9]/.test(text) ? String(text).replace(/[1-9]/, (x) => (Number(x) % 9) + 1) : "1");
function spoil(reply) {
  if (reply.error !== undefined || reply.trap) return { trap: "spoiled" };
  const copy = structuredClone(reply), which = spoiled % 3;
  const field = ["total", "tax", "fund", "income", "value", "saved", "closing"].find((name) => typeof copy[name] === "string");
  const json = copy.json ?? copy;
  if (which === 1 && json.steps?.length) { const last = json.steps.at(-1); last.shown = last.shown.replace(/^-?/, "$&9"); }
  else if (which === 2 && field) copy[field] = other(copy[field]);
  else if (typeof json.value === "string") json.value = other(json.value);
  else if (json.months) json.months[total % json.months.length].balance = other(json.months[total % json.months.length].balance);
  else if (json.total !== undefined) json.total = other(json.total);
  else if (field) copy[field] = other(copy[field]);
  else json.steps.at(-1).shown = other(json.steps.at(-1).shown);
  return copy;
}
/** Sends a request and judges the reply. `right` is { refused } or an answer; with `either`, both may be. */
function check(kind, request, right, judge) {
  let reply = call(request);
  const given = reply;
  const label = right.refused ? `${kind}, to refuse` : kind;
  cases[label] = (cases[label] ?? 0) + 1;
  total += 1;
  replies += 1;
  const changed = SPOIL && replies % 50 === 0;
  if (changed) { reply = spoil(reply); spoiled += 1; }
  let fault;
  try {
    if (reply.trap) fault = `the program stopped: ${reply.trap}`;
    else if (reply.error !== undefined) {
      fault = /division by (zero|0)/i.test(reply.error) ? "refused only as a division by zero"
        : right.either ? "" : !right.refused ? `refused: ${reply.error}`
          : !/[a-z]{3,}.* [a-z]{2,}/i.test(reply.error) || right.refused instanceof RegExp && !right.refused.test(reply.error)
            ? `the reason "${reply.error}" does not say ${right.refused}` : "";
    } else fault = right.refused ? `it was not refused (${right.refused})` : judge(reply, right);
  } catch (error) { fault = `the reply cannot be read: ${error.message}`; }
  if (!fault) return changed || given.error !== undefined ? null : given;
  wrong += 1;
  found += changed;
  if (!changed && ++shownWrong <= 8) console.log(`WRONG   ${request}\n  ${fault}`);
  return null;
}
/** A cross-check between replies. */
function cross(kind, ok, what) {
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  if (ok) return;
  wrong += 1;
  if (++shownWrong <= 8) console.log(`WRONG   ${kind}: ${what}`);
}
const refused = (why = true) => ({ refused: why });
const style = () => one(["P", "I", "W"]);
const ask = (kind, args, right, judge) => check(kind, `${style()}|${kind}|${args.join("|")}`, right, judge);
const cents = (n) => fixed(frac(BigInt(n), 100n), 2);
function summary() {
  for (const [kind, n] of Object.entries(cases)) console.log(`${String(n).padStart(6)} ${kind}`);
  console.log(`${lines} printed formulas worked out again; formulas in words:`,
    Object.entries(wordsSeen).slice(0, 14).map(([name, n]) => `${name} ${n}`).join(", ") || "none");
  if (SPOIL) console.log(`${spoiled} replies changed on purpose, ${found} of them found`);
  console.log(`${total} cases, ${wrong} wrong`);
  process.exit(wrong ? 1 : 0);
}

// 1. GST. ---------------------------------------------------------------------------------------------------------
const RATES = ["0", "0.25", "1.5", "3", "5", "18", "40"];
const asRound = (text) => [Number(text.slice(0, -1)), text.at(-1)];
const roundWord = () => `${one([2, 2, 2, 0, 0, 1, 3, 4])}${one(["h", "h", "h", ...WAYS])}`;
const money = () => one([() => `${pick(1, 100000)}`, () => cents(pick(1, 1e7)), () => cents(pick(1, 999)), () => `${pick(1, 5000)}000`,
  () => "0", () => `${pick(1, 900)}.${String(pick(1, 99999)).padStart(5, "0")}`, () => cents(pick(1e8, 2e9))])();
const gstPercent = () => one([() => one(RATES), () => one(RATES), () => one(["12", "28", "100", "7.5", "0.1"]), () => cents(pick(0, 10000))])();
const ODD = /not one of the rates/i;
// 28% was a rate for tobacco goods until notification 19/2025 ended it on 1 February 2026.
const OVER = /28% ended on 2026-02-01/;
/** The taxes on a value: [name, before rounding, rounded]. */
const taxesOn = (value, percent, place, round) => (place === "same" ? [["CGST", 2], ["SGST", 2]] : [["IGST", 1]]).map(([name, parts]) => {
  const exact = div(percentOf(value, percent), N(parts));
  return { name, exact, rounded: roundedAs(exact, ...asRound(round)) };
});
const taxLines = (taxes, round) => taxes.flatMap((t) => [
  { name: t.name, value: t.exact, also: cmp(t.exact, t.rounded) ? [] : [t.rounded], tells: cmp(t.exact, t.rounded) ? { how: asRound(round), value: t.rounded } : undefined },
  ...(cmp(t.exact, t.rounded) ? [{ name: "rounded", value: t.rounded, words: true }] : []),
]);
const byName = (taxes, name) => taxes.find((t) => t.name === name)?.rounded ?? ZERO;

function gst(kind, amountText, percentText, place, round) {
  if (amountText.startsWith("-") || percentText.startsWith("-") || cmp(F(percentText), HUNDRED) > 0) return refused();
  const amount = F(amountText), percent = F(percentText), inside = kind === "gst_inside";
  const before = inside ? div(mul(amount, HUNDRED), add(HUNDRED, percent)) : amount;
  const taxes = taxesOn(before, percent, place, round), tax = sum(taxes.map((t) => t.rounded));
  const value = inside ? sub(amount, tax) : amount, all = inside ? amount : add(amount, tax);
  const fields = { value, central: byName(taxes, "CGST"), state: byName(taxes, "SGST"), integrated: byName(taxes, "IGST"), tax, total: all };
  const steps = inside
    ? [{ name: "value without tax", value: before }, ...taxLines(taxes, round), { name: "tax", value: tax }, { name: "value", value }]
    : [...taxLines(taxes, round), { name: "tax", value: tax }, { name: "total", value: all }];
  // Rounding a tiny total up can make more tax than the total: then a refusal is fine too.
  return { value: inside ? tax : all, fields, steps, odd: ![...RATES, "28"].includes(show(percent)), ended: show(percent) === "28", either: sign(value) < 0 };
}
function plainJudge(reply, right) {
  const { json } = reply;
  if (!near(json.value, right.value)) return `the value is ${json.value}, not ${show(right.value)}`;
  return (right.fields ? fieldsFault(reply, right.fields) : "") || stepsFault(json.steps, right.steps) || textFault(reply.text, json.steps);
}
const gstJudge = (reply, right) => {
  const remarks = reply.json.steps.map((s) => s.note).join(" ") + reply.text;
  if (right.fields && OVER.test(remarks) !== (right.ended ?? false)) return right.ended ? "no remark that 28% has ended" : "a remark about 28% where it does not belong";
  if (ODD.test(remarks) !== right.odd) return right.odd ? "no remark that this is not a rate of GST" : "a rate of GST is called not one";
  return plainJudge(reply, right);
};
const askGst = (kind, args) => ask(kind, args, gst(kind, ...args), gstJudge);
for (const kind of ["gst", "gst_inside"]) {
  for (let n = 0; n < 500; n += 1) askGst(kind, [money(), gstPercent(), one(["same", "other"]), roundWord()]);
  for (const percent of [...RATES, "100", "99.99", "0.24", "0.26", "18.01"]) {
    for (const value of ["0", "0.01", "1", "99.99", "1000", "1180", "0.125"]) askGst(kind, [value, percent, one(["same", "other"]), "2h"]);
  }
  for (const args of [["-1", "18", "same", "2h"], ["-0.01", "5", "other", "2h"], ["100", "-1", "same", "2h"], ["100", "100.01", "other", "2h"],
    ["100", "101", "same", "0h"]]) askGst(kind, args);
  // Exactly one half, in all seven ways.
  for (const way of WAYS) for (const value of ["1.25", "1.35", "0.25", "25"]) { askGst(kind, [value, "2", "other", `${value === "25" ? 0 : 1}${way}`]); }
}
// Inside and outside fit together: a price with the tax, taken apart, gives the price without it and the same taxes.
for (let n = 0; n < 150; n += 1) {
  const value = `${pick(1, 100000)}`, percent = one(["0", "5", "18", "40", "3"]), place = one(["same", "other"]);
  const out = ask("gst", [value, percent, place, "2h"], gst("gst", value, percent, place, "2h"), gstJudge);
  if (!out) continue;
  const back = call(`P|gst_inside|${out.total}|${percent}|${place}|2h`);
  cross("inside and outside", !back.error && ["value", "central", "state", "integrated", "tax", "total"]
    .every((name) => near(back[name], F(out[name]))), `${value} at ${percent}% comes back as ${back.value ?? back.error}`);
}

// 2. A bill with many lines. ----------------------------------------------------------------------------------------
function bill(linesText, place, round, last) {
  const items = linesText === "" ? [] : linesText.split(";").map((x) => x.split("="));
  if (items.length < 1 || items.length > 200 || items.some(([, v, p]) => v.startsWith("-") || p.startsWith("-") || cmp(F(p), HUNDRED) > 0)) return refused();
  const rows = items.map(([name, v, p]) => {
    const value = F(v), taxes = taxesOn(value, F(p), place, round);
    return { name, value, percent: F(p), central: byName(taxes, "CGST"), state: byName(taxes, "SGST"), integrated: byName(taxes, "IGST"),
      total: add(value, sum(taxes.map((t) => t.rounded))) };
  });
  const totals = Object.fromEntries(["value", "central", "state", "integrated"].map((k) => [k, sum(rows.map((r) => r[k]))]));
  totals.tax = sum([totals.central, totals.state, totals.integrated]);
  const exact = add(totals.value, totals.tax);
  totals.total = roundedAs(exact, ...asRound(last));
  return { rows, totals, exact, place };
}
function billJudge(reply, right) {
  const { json, text, worked } = reply;
  if (json.lines.length !== right.rows.length) return `${json.lines.length} lines`;
  for (const [k, row] of right.rows.entries()) {
    const got = json.lines[k];
    if (got.name !== row.name) return `line ${k + 1} is called ${got.name}`;
    const fault = fieldsFault(got, { value: row.value, percent: row.percent, central: row.central, state: row.state, integrated: row.integrated, total: row.total })
      || rowFault(text, new RegExp(`^\\W*${row.name}\\b`), [row.value, row.percent, row.central, row.state, row.integrated, row.total]);
    if (fault) return `line ${k + 1}: ${fault}`;
  }
  const t = right.totals;
  const fault = fieldsFault(json, t) || rowFault(text, /^\W*all\b/, [t.value, t.central, t.state, t.integrated, t.total]);
  if (fault) return fault;
  const difference = sub(t.total, right.exact), rounding = json.steps.filter((s) => s.name === "rounding");
  if (sign(difference) && !rounding.some((s) => near(s.value, difference))) return `no line "rounding" with ${show(difference)}`;
  if (rounding.some((s) => !near(s.value, difference))) return `the line "rounding" is not ${show(difference)}`;
  if (!json.steps.some((s) => near(s.value, t.total))) return "no line with the grand total";
  return anyLines(json.steps) || textFault(worked, json.steps);
}
const billLine = (k) => `item${k}=${money()}=${gstPercent()}`;
const billOf = (n) => Array.from({ length: n }, (_, k) => billLine(k + 1)).join(";");
const askBill = (args) => ask("gst_bill", args, bill(...args), billJudge);
for (let n = 0; n < 250; n += 1) askBill([billOf(pick(1, 8)), one(["same", "other"]), roundWord(), one(["0h", "0h", "0h", "2h", "0c", "0f", "0e"])]);
for (const args of [[billOf(1), "same", "2h", "0h"], [billOf(200), "same", "2h", "0h"], [billOf(201), "other", "2h", "0h"], ["", "same", "2h", "0h"],
  ["item1=0.5=0", "same", "2h", "0h"], ["item1=1.5=0", "other", "2h", "0e"], ["item1=-1=18", "same", "2h", "0h"], ["item1=1=101", "same", "2h", "0h"],
  ["item1=100=18;item2=-5=5", "same", "2h", "0h"]]) askBill(args);

// 3. The wage limit of the provident fund, and one month. ----------------------------------------------------------
const limitOn = (day) => (day < "2014-09-01" ? refused() : { value: N(day < "2026-09-17" ? 15000 : 25000) });
const limitJudge = (reply, right) => (near(reply.value, right.value) ? "" : `the limit is ${reply.value}, not ${show(right.value)}`);
const askLimit = (day) => ask("epf_limit", [day], limitOn(day), limitJudge);
for (const day of ["2014-08-31", "2014-09-01", "2014-09-02", "2026-09-16", "2026-09-17", "2026-09-18", "2027-01-02", "1990-01-01", "2013-12-31",
  "2020-02-29", "2100-01-01"]) askLimit(day);
for (let n = 0; n < 60; n += 1) askLimit(`${pick(2010, 2030)}-${String(pick(1, 12)).padStart(2, "0")}-${String(pick(1, 28)).padStart(2, "0")}`);

function epfMonth(wageText, limitText, above, member) {
  if (wageText.startsWith("-") || limitText.startsWith("-")) return refused();
  const wage = F(wageText), limit = F(limitText), capped = min(wage, limit), base = above === "yes" ? wage : capped;
  const employeeExact = percentOf(base, N(12)), employee = rupee(employeeExact);
  const pensionExact = member === "yes" ? percentOf(capped, F("8.33")) : ZERO, pension = rupee(pensionExact);
  const employer = sub(employee, pension), fund = add(employee, employer);
  const contribution = (name, exact, value, words = false) => [
    { name, value, also: [exact], words }, { name: "rounded", value, optional: true, words: true }];
  const steps = [{ name: "counted wage", value: base, words: true }, ...contribution("employee", employeeExact, employee),
    ...contribution("whole part of the employer", employeeExact, employee), ...contribution("pension", pensionExact, pension, member === "no"),
    { name: "employer to the fund", value: employer }, { name: "into the account", value: fund }];
  // A wage or a limit of 0 means nothing: a refusal is fine.
  return { value: fund, fields: { employee, employer, pension, fund }, steps, either: !sign(wage) || !sign(limit) };
}
const askMonth = (args) => ask("epf_month", args, epfMonth(...args), plainJudge);
const yesNo = () => one(["yes", "no"]);
for (const limit of ["15000", "25000"]) {
  // At and beside the limit, and wages where a share ends in exactly 50 paise (8.33% of 5,000, 15,000 and 25,000).
  for (const beside of [-10000, -10, -1, 0, 1, 10, 10000, 975000]) for (const above of ["yes", "no"]) for (const member of ["yes", "no"]) {
    askMonth([String(Number(limit) + beside), limit, above, member]);
  }
  for (const wage of ["1", "4", "5", "5000", "15000.5", "25000.01", "6002", "12345.67", "4.16", "4.17", "104.166", "104.167"]) askMonth([wage, limit, yesNo(), yesNo()]);
}
for (let n = 0; n < 400; n += 1) askMonth([one([() => `${pick(1, 40000)}`, () => cents(pick(1, 5e6)), () => `${pick(25000, 500000)}`])(), one(["15000", "25000"]), yesNo(), yesNo()]);
for (const args of [["-1", "25000", "no", "yes"], ["100", "-1", "no", "yes"], ["0", "25000", "no", "yes"]]) askMonth(args);

// 4. A year of a fund. ----------------------------------------------------------------------------------------------
const MONTHS = ["apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec", "jan", "feb", "mar"];
const monthName = (k, first) => new RegExp(`${MONTHS[k]}|\\b${k < 9 ? first : first + 1}-${String((k + 3) % 12 + 1).padStart(2, "0")}\\b`, "i");
/** `paid[k]` is paid in month k, `early[k]` is the part of it that still earns in that month. */
function fundYear(opening, paid, early, percent) {
  let balance = opening;
  const months = paid.map((amount, k) => {
    const counted = add(balance, early ? early[k] : ZERO);
    balance = add(balance, amount);
    return { paid: amount, counted, interest: div(mul(counted, percent), N(1200)), balance };
  });
  const counted = sum(months.map((m) => m.counted)), exact = div(mul(counted, percent), N(1200)), interest = rupee(exact);
  const closing = add(balance, interest);
  const steps = [{ name: "opening", value: opening, words: true }, { name: "paid in", value: sum(paid), words: true },
    { name: "sum of the monthly balances", value: counted, words: true },
    { name: "interest", value: exact, also: [interest], tells: cmp(exact, interest) ? { how: [0, "h"], value: interest } : undefined },
    { name: "rounded", value: interest, words: true, optional: !cmp(exact, interest) }, { name: "closing", value: closing }];
  return { months, interest, closing, value: closing, steps };
}
const yearJudge = (first) => (reply, right) => {
  const { json, text, worked } = reply;
  if (json.months?.length !== 12) return "not 12 months";
  for (const [k, m] of right.months.entries()) {
    const got = json.months[k];
    if (!monthName(k, first).test(got.name)) return `month ${k + 1} is called ${got.name}`;
    // The printed table may show the interest of a month with few places.
    const fault = fieldsFault(got, m) || rowFault(text, new RegExp(`^\\W*${got.name}\\b`), [m.paid, m.counted, m.interest, m.balance]);
    if (fault) return `month ${k + 1}: ${fault}`;
  }
  if (new Set(json.months.map((m) => m.name)).size !== 12) return "two months have one name";
  const remarks = worked + text + json.steps.map((s) => s.note).join(" ");
  if (right.idle && !/500/.test(plain(remarks))) return "no remark that an account needs 500 a year";
  return fieldsFault(json, { interest: right.interest, closing: right.closing }) || stepsFault(json.steps, right.steps) || textFault(worked, json.steps);
};
function epfYear(openingText, paidText, percentText) {
  const paid = paidText === "" ? [] : paidText.split(" ");
  if (openingText.startsWith("-") || paid.length !== 12 || paid.some((x) => x.startsWith("-"))) return refused();
  return { ...fundYear(F(openingText), paid.map(F), null, F(percentText)), either: percentText.startsWith("-") };
}
const interestRate = () => one(["8.25", "8.25", "7.1", "0", "12", "8.15", cents(pick(0, 2000))]);
const twelve = (make) => Array.from({ length: 12 }, make).join(" ");
const askEpf = (args) => ask("epf_year", args, epfYear(...args), yearJudge(2026));
for (let n = 0; n < 150; n += 1) {
  const same = `${pick(0, 10000)}`;
  askEpf([one(["0", `${pick(1, 5000000)}`, cents(pick(1, 1e8))]), one([() => twelve(() => same), () => twelve(() => `${pick(0, 20000)}`), () => twelve(() => cents(pick(0, 2e6)))])(), interestRate()]);
}
// An interest of exactly 50 paise goes up: 12 balances of 50 at 1% are 0.5.
for (const args of [["50", twelve(() => "0"), "1"], ["49.99", twelve(() => "0"), "1"], ["0", twelve(() => "0"), "8.25"],
  ["100000", Array(11).fill("3600").join(" "), "8.25"], ["100000", Array(13).fill("3600").join(" "), "8.25"], ["-1", twelve(() => "0"), "8.25"],
  ["0", `-1 ${Array(11).fill("5").join(" ")}`, "8.25"], ["0", "", "8.25"]]) askEpf(args);

function ppfYear(openingText, depositsText, yearText, percentText) {
  const first = Number(yearText), all = depositsText === "" ? [] : depositsText.split(" ").map((x) => x.split("@"));
  const total = sum(all.map(([a]) => F(a.replace("-", ""))));
  if (openingText.startsWith("-")) return refused();
  if (all.some(([a, on]) => a.startsWith("-") || !sign(F(a)) || cmp(F(a), N(50 * Math.floor(Number(a) / 50))) || on < `${first}-04-01` || on > `${first + 1}-03-31`)) return refused();
  if (all.length && (cmp(total, N(500)) < 0 || cmp(total, N(150000)) > 0)) return refused();
  const paid = MONTHS.map(() => ZERO), early = MONTHS.map(() => ZERO);
  for (const [amount, on] of all) {
    const k = (Number(on.slice(5, 7)) + 8) % 12;
    paid[k] = add(paid[k], F(amount));
    if (Number(on.slice(8)) <= 5) early[k] = add(early[k], F(amount));
  }
  return { ...fundYear(F(openingText), paid, early, F(percentText)), idle: !all.length && sign(F(openingText)) > 0, either: percentText.startsWith("-") || !all.length && !sign(F(openingText)) };
}
const askPpf = (args) => ask("ppf_year", args, ppfYear(...args), yearJudge(Number(args[2])));
const day = (first) => { const month = pick(1, 12); return `${month >= 4 ? first : first + 1}-${String(month).padStart(2, "0")}-${String(one([1, 4, 5, 5, 6, 6, 28, pick(1, 28)])).padStart(2, "0")}`; };
const deposits = (first) => Array.from({ length: pick(1, 12) }, () => `${50 * pick(10, 240)}@${day(first)}`).join(" ");
const rate = () => one(["7.1", "7.1", "7.1", "8", "0", cents(pick(0, 1500))]);
for (let n = 0; n < 250; n += 1) {
  const first = pick(2020, 2030);
  askPpf([one(["0", `${pick(1, 5000000)}`]), deposits(first), `${first}`, rate()]);
}
// The 5th and the 6th of every month, the first and the last day of the year, and 29 February.
for (let month = 1; month <= 12; month += 1) for (const d of ["05", "06"]) {
  askPpf(["100000", `50000@${month >= 4 ? 2026 : 2027}-${String(month).padStart(2, "0")}-${d}`, "2026", "7.1"]);
}
for (const args of [["0", "500@2026-04-01", "2026", "7.1"], ["0", "150000@2027-03-31", "2026", "7.1"], ["0", "150000@2028-02-29", "2027", "7.1"],
  ["0", "450@2026-04-01", "2026", "7.1"], ["0", "150050@2026-04-01", "2026", "7.1"], ["0", "525@2026-04-01", "2026", "7.1"], ["0", "500.5@2026-04-01", "2026", "7.1"],
  ["0", "250@2026-04-01 250@2026-08-01", "2026", "7.1"], ["0", "100000@2026-04-01 50050@2026-05-01", "2026", "7.1"], ["0", "5000@2026-03-31", "2026", "7.1"],
  ["0", "5000@2027-04-01", "2026", "7.1"], ["1000", "0@2026-05-01", "2026", "7.1"], ["1000", "-500@2026-05-01", "2026", "7.1"], ["-1", "500@2026-05-01", "2026", "7.1"],
  ["500000", "", "2026", "7.1"]]) askPpf(args);

function ppfPlan(yearlyText, yearsText, percentText) {
  const yearly = F(yearlyText.replace("-", "")), years = Number(yearsText), percent = F(percentText);
  if (yearlyText.startsWith("-") || years < 1 || years > 50 || cmp(yearly, N(500)) < 0 || cmp(yearly, N(150000)) > 0
    || cmp(yearly, N(50 * Math.floor(Number(yearlyText) / 50)))) return refused();
  let balance = ZERO;
  const rows = Array.from({ length: years }, (_, k) => {
    const start = add(balance, yearly), interest = rupee(percentOf(start, percent));
    balance = add(start, interest);
    return { year: N(k + 1), paid: yearly, interest, balance };
  });
  const paid = mul(yearly, N(years));
  return { rows, value: balance, paid, gain: sub(balance, paid), short: years < 15, either: percentText.startsWith("-") };
}
function planJudge(reply, right) {
  const { json, text, worked } = reply;
  if (json.rows?.length !== right.rows.length) return `${json.rows?.length} rows`;
  for (const [k, row] of right.rows.entries()) {
    const got = json.rows[k];
    const fault = fieldsFault({ ...got, year: String(got.year) }, row) || rowFault(text, new RegExp(`^\\W*${k + 1}\\b`), [row.paid, row.interest, row.balance]);
    if (fault) return `year ${k + 1}: ${fault}`;
  }
  const fault = fieldsFault(json, { value: right.value, paid: right.paid, gain: right.gain });
  if (fault) return fault;
  if (right.short && !/15/.test(worked + text + json.steps.map((s) => s.note).join(" "))) return "no remark about the 15 years";
  if (![right.value, right.paid, right.gain].every((v) => json.steps.some((s) => near(s.value, v)) || !sign(v))) return "the steps lack the value, what was paid or the gain";
  return anyLines(json.steps) || textFault(worked, json.steps);
}
const askPlan = (args) => ask("ppf_plan", args, ppfPlan(...args), planJudge);
for (let n = 0; n < 150; n += 1) askPlan([`${50 * pick(10, 3000)}`, `${one([1, 14, 15, 16, pick(1, 50)])}`, rate()]);
for (const args of [["500", "1", "7.1"], ["150000", "50", "7.1"], ["150000", "15", "7.1"], ["450", "15", "7.1"], ["150050", "15", "7.1"], ["525", "15", "7.1"],
  ["0", "15", "7.1"], ["-500", "15", "7.1"], ["500", "0", "7.1"], ["500", "51", "7.1"]]) askPlan(args);
// A plan is the same as its years one by one.
for (let n = 0; n < 25; n += 1) {
  const yearly = `${50 * pick(10, 3000)}`, years = pick(2, 12), percent = rate();
  const plan = ask("ppf_plan", [yearly, `${years}`, percent], ppfPlan(yearly, `${years}`, percent), planJudge);
  if (!plan) continue;
  let balance = "0", ok = true;
  for (let k = 0; k < years && ok; k += 1) {
    const year = call(`P|ppf_year|${balance}|${yearly}@${2026 + k}-04-01|${2026 + k}|${percent}`);
    ok = !year.error && near(year.json.closing, F(plan.json.rows[k].balance));
    if (ok) balance = year.json.closing;
  }
  cross("a plan and its years", ok, `${yearly} a year for ${years} years at ${percent}%`);
}
summary();
