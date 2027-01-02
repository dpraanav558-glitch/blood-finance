// Claim: income tax of India for the tax year 2026-27 in both regimes, tax by slabs, the tax on gains, and the choice
// for land bought before 23 July 2024 (version 0.7) give the numbers of the law, refuse what would mislead, and every
// printed line gives its result again.
//
// How the right values are worked out, from the specification and the official pages alone, with fractions of whole
// numbers (BigInt):
//   the income      the five parts are added, and the sum is rounded to 10 (section 516: paise are ignored first).
//   the tax         by slabs on salary, dividends and the like; 20% and 12.5% on gains, after what the resident's free
//                   amount leaves; the first 1,25,000 of long-term gains on listed shares are free.
//   rebate          section 156, with the relief just above 12,00,000 in the new regime.
//   surcharge       10, 15, 25 or 37%, at most 15% on gains and dividends (First Schedule of the Finance Act 2026).
//   relief          tax and surcharge are worked out a second time for an income of exactly 50 lakh, 1, 2 or 5 crore,
//                   and may not be more than that plus the income above it.
//   cess            4%, and the tax is rounded to 10 once, at the end.
// Every field of a reply and every line of the working is compared. A number may differ by what a cut after 15 places
// can do. A printed result may be off by half a unit of its last place, what lies behind the 21st digit is noise, and
// each printed formula is typed into calculator.mjs.
//
// Cross-check: more income never leaves less after tax, apart from the cess and the rounding, outside the two steps
// that the law itself has (they are named where the check is).
//
//   node tax.mjs             the same cases for everybody
//   node tax.mjs 7           other cases
//   node tax.mjs --spoil     changes every 50th reply a little, and must find all of these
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
  // With 12 places the last one may be off by 1: the parts of a sum are printed with 12 places too.
  const off = sub(F(plain(text)), right), noise = add(mul([abs(right[0]), right[1]], [1n, 10n ** 21n]), places > 11 ? [1n, 10n ** 12n] : [0n, 1n]);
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

// The law of the tax year 2026-27, as constants. ------------------------------------------------------------------
const LAKH = 100000, CRORE = 10000000;
const NEW_SLABS = [[0, 0], [400000, 5], [800000, 10], [1200000, 15], [1600000, 20], [2000000, 25], [2400000, 30]];
const oldSlabs = (free) => [[0, 0], [free, free < 500000 ? 5 : 20], ...(free < 500000 ? [[500000, 20]] : []), [1000000, 30]];
const freeOf = (person, regime) => (regime === "new" ? 400000 : person.resident && person.age === "from80" ? 500000
  : person.resident && person.age === "from60" ? 300000 : 250000);
const slabsOf = (person, regime) => (regime === "new" ? NEW_SLABS : oldSlabs(freeOf(person, regime)));
/** The part of the income in each slab, and its tax. */
const bySlabs = (income, slabs) => slabs.map(([lo, percent], k) => {
  const above = N(lo), top = k + 1 < slabs.length ? min(income, N(slabs[k + 1][0])) : income;
  return { lo, percent, reached: cmp(income, above) > 0, tax: max(percentOf(sub(top, above), N(percent)), ZERO) };
});
/** Section 516: paise are ignored first, and a last digit of 5 or more goes up. */
const toTen = ([a, b]) => N((a / b + 5n) / 10n * 10n);
const PARTS = ["normal", "dividends", "short", "long", "other"];

/** Steps 2 to 7 for parts that are rounded already, with total T. */
function taxOf(parts, T, person, regime) {
  const { normal, dividends } = parts, n = add(normal, dividends);
  // 3. What the normal income leaves unused of the free amount comes off the gains of a resident.
  let unused = person.resident ? max(sub(N(freeOf(person, regime)), n), ZERO) : ZERO;
  const left = {};
  for (const name of ["short", "other", "long"]) {
    const used = min(unused, parts[name]);
    left[name] = sub(parts[name], used);
    unused = sub(unused, used);
  }
  const slabs = bySlabs(n, slabsOf(person, regime)), onNormal = sum(slabs.map((s) => s.tax));
  const onShort = percentOf(left.short, N(20)), onOther = percentOf(left.other, F("12.5"));
  const onLong = percentOf(max(sub(left.long, N(125000)), ZERO), F("12.5")), onGains = sum([onShort, onOther, onLong]);
  // 6. The rebate, for residents.
  let rebate = ZERO;
  if (person.resident && regime === "old" && cmp(T, N(500000)) <= 0) rebate = min(N(12500), add(onNormal, sub(onGains, onLong)));
  if (person.resident && regime === "new") {
    const all = add(onNormal, onGains), excess = sub(T, N(1200000));
    if (sign(excess) <= 0) rebate = min(N(60000), onNormal);
    else if (cmp(all, excess) > 0) rebate = min(onNormal, sub(all, excess));
  }
  // 7. The surcharge.
  const G = sum([dividends, parts.short, parts.long, parts.other]), rest = sub(T, G);
  const after = sub(add(onNormal, onGains), rebate);
  let rate = 0, surcharge = ZERO, split = false;
  if (cmp(T, N(50 * LAKH)) > 0) rate = 10;
  if (cmp(T, N(CRORE)) > 0) rate = 15;
  if (cmp(T, N(2 * CRORE)) > 0 && cmp(rest, N(2 * CRORE)) > 0) {
    rate = regime === "old" && cmp(rest, N(5 * CRORE)) > 0 ? 37 : 25;
    split = true;
    const capped = add(sign(n) ? div(mul(onNormal, dividends), n) : ZERO, onGains);
    surcharge = add(percentOf(sub(after, capped), N(rate)), percentOf(capped, N(15)));
  } else surcharge = percentOf(after, N(rate));
  const onDividends = sign(n) ? div(mul(onNormal, dividends), n) : ZERO;
  const free = person.resident ? max(sub(N(freeOf(person, regime)), n), ZERO) : ZERO;
  return { n, free, onDividends, slabs, onNormal, onShort, onOther, onLong, onGains, rebate, surcharge, rate, split, after, left };
}

function incomeTax(year, person, incomes, regime) {
  if (year !== "2026") return refused(/2026-27/);
  if (incomes.some((x) => x.startsWith("-"))) return refused(/loss/i);
  const given = Object.fromEntries(PARTS.map((name, k) => [name, F(incomes[k])]));
  const exact = sum(Object.values(given)), T = toTen(exact);
  if (cmp(T, N(10000 * CRORE)) > 0) return refused();
  // 1. The difference of rounding goes into the normal income, or into the largest part when there is none.
  const parts = { ...given };
  const into = sign(parts.normal) ? "normal" : PARTS.reduce((best, name) => (cmp(parts[name], parts[best]) > 0 ? name : best), "normal");
  parts[into] = add(parts[into], sub(T, exact));
  if (sign(parts[into]) < 0) return { unclear: true };
  const now = taxOf(parts, T, person, regime);
  // 8. Marginal relief: against the tax and surcharge at the highest limit below T, plus what is above it.
  const limits = [50 * LAKH, CRORE, 2 * CRORE, ...(regime === "old" ? [5 * CRORE] : [])].filter((l) => cmp(T, N(l)) > 0);
  let relief = ZERO, atLimit = null, then = null;
  if (limits.length) {
    const L = N(limits.at(-1));
    let cut = sub(T, L);
    const less = { ...parts };
    for (const name of ["normal", "dividends", "other", "short", "long"]) {
      const used = min(cut, less[name]);
      less[name] = sub(less[name], used);
      cut = sub(cut, used);
    }
    then = taxOf(less, L, person, regime);
    atLimit = add(add(then.after, then.surcharge), sub(T, L));
    relief = max(sub(add(now.after, now.surcharge), atLimit), ZERO);
  }
  const cess = percentOf(sub(add(now.after, now.surcharge), relief), N(4));
  const before = sum([now.after, now.surcharge, sub(ZERO, relief), cess]), tax = toTen(before);

  const steps = [{ name: "total income", value: exact, also: [T] }, { name: "rounded", value: T, words: true, optional: !cmp(T, exact) }];
  // What is not a gain, and what of the free amount is left for the gains.
  const gains = sum([parts.short, parts.long, parts.other]);
  steps.push({ name: "income at normal rates", value: now.n, optional: !sign(gains) });
  steps.push({ name: "free amount not used", value: now.free, optional: !sign(gains) || !sign(now.free) });
  if (!sign(gains) || !sign(now.free)) steps.at(-1).also = [ZERO];
  for (const s of now.slabs) {
    if (!s.reached) continue;
    steps.push({ name: new RegExp(`^${s.percent}% .*\\b${s.lo}\\b`), value: s.tax });
  }
  // With no income at normal rates the first slab may still be shown.
  if (!sign(now.n)) steps.push({ name: /^0% /, value: ZERO, optional: true });
  steps.push({ name: "tax at normal rates", value: now.onNormal, optional: !sign(now.onNormal) });
  // The order of the lines of the gains is not fixed.
  for (const [amount, value, name] of [[parts.short, now.onShort, /^tax on short/], [parts.other, now.onOther, /^tax on (the )?other/],
    [parts.long, now.onLong, /^tax on (the )?(long|listed)/]]) steps.push({ name, value, gain: true, optional: !sign(amount) });
  steps.push({ name: "rebate", value: now.rebate, optional: !sign(now.rebate), note: sign(now.rebate) ? /156/ : undefined },
    // The share of the dividends in the tax at normal rates: needed where their surcharge is another one.
    { name: "tax on dividends", value: now.onDividends, optional: !(now.split && sign(parts.dividends)) },
    { name: "surcharge", value: now.surcharge, optional: !sign(now.surcharge) });
  // The comparison of marginal relief: tax and surcharge at the limit itself.
  if (then) steps.push({ name: "tax at the limit", value: then.after }, { name: "surcharge at the limit", value: then.surcharge });
  steps.push({ name: "marginal relief", value: relief, optional: !sign(relief), note: sign(relief) ? /\d/ : undefined },
    { name: "cess", value: cess, optional: !sign(cess) }, { name: "tax", value: before }, { name: "rounded", value: tax, words: true, optional: !cmp(before, tax) },
    { name: "percent of the income", value: sign(T) ? div(mul(tax, HUNDRED), T) : ZERO, percent: true, least: 4, optional: !sign(T) });
  const fields = { income: T, on_normal: now.onNormal, on_gains: now.onGains, rebate: now.rebate, surcharge: now.surcharge, relief, cess, tax };
  return { value: tax, fields, steps, T, parts, G: sum([parts.dividends, parts.short, parts.long, parts.other]) };
}
/** The lines of the gains may come in any order: put the expected ones in the order of the reply. */
function inOrder(want, steps) {
  const at = (w) => steps.findIndex((s) => w.name instanceof RegExp && w.name.test(plain(s.name)));
  const gains = want.filter((w) => w.gain).sort((a, b) => at(a) - at(b));
  let k = 0;
  return want.map((w) => (w.gain ? gains[k++] : w));
}
function taxJudge(reply, right) {
  const { json } = reply;
  if (!near(json.value, right.value)) return `the value is ${json.value}, not ${show(right.value)}`;
  const fault = fieldsFault(reply, right.fields) || stepsFault(json.steps, inOrder(right.steps, json.steps)) || textFault(reply.text, json.steps);
  if (fault) return fault;
  const notes = json.steps.map((s) => s.note).join(" ");
  if (!/516/.test(notes) && json.steps.some((s) => s.name === "rounded")) return "no remark about section 516";
  return "";
}

// 1. Tax by slabs, of any year or country. --------------------------------------------------------------------------
function slabTax(incomeText, slabsText) {
  const slabs = slabsText === "" ? [] : slabsText.split(";").map((x) => x.split("="));
  if (incomeText.startsWith("-") || slabs.length < 1 || slabs.length > 20 || sign(F(slabs[0][0].replace("-", "")))
    || slabs.some(([a, p], k) => a.startsWith("-") || p.startsWith("-") || cmp(F(p), HUNDRED) > 0 || k && cmp(F(a), F(slabs[k - 1][0])) <= 0)) return refused();
  const income = F(incomeText), lines_ = [];
  let tax = ZERO;
  slabs.forEach(([a, p], k) => {
    const lo = F(a), top = k + 1 < slabs.length ? min(income, F(slabs[k + 1][0])) : income;
    if (cmp(income, lo) <= 0) return;
    const value = percentOf(sub(top, lo), F(p));
    tax = add(tax, value);
    lines_.push({ name: /^(from|above)\b/, value, words: false, optional: !sign(value) });
  });
  // An income of 0 shows its first slab.
  if (!sign(income)) lines_.push({ name: /^(from|above)\b/, value: ZERO });
  return { value: tax, steps: [...lines_, { name: "tax", value: tax, words: !lines_.length }] };
}
function slabJudge(reply, right) {
  const { json } = reply;
  if (!near(json.value, right.value)) return `the value is ${json.value}, not ${show(right.value)}`;
  return stepsFault(json.steps, right.steps) || textFault(reply.text, json.steps);
}
const askSlab = (args) => ask("slab_tax", args, slabTax(...args), slabJudge);
const randomSlabs = () => {
  let at = 0;
  return Array.from({ length: pick(1, 7) }, (_, k) => {
    if (k) at += pick(1, 30) * one([10000, 50000, 100000]);
    return `${at}=${one([() => `${pick(0, 40)}`, () => cents(pick(0, 10000)), () => "0", () => "100"])()}`;
  }).join(";");
};
for (let n = 0; n < 250; n += 1) {
  const slabs = randomSlabs(), edges = slabs.split(";").map((x) => Number(x.split("=")[0]));
  const income = one([() => String(Math.max(0, one(edges) + one([-10, -1, 0, 1, 10]))), () => `${pick(0, 5000000)}`, () => cents(pick(0, 5e8))])();
  askSlab([income, slabs]);
}
const NEW_TEXT = NEW_SLABS.map((x) => x.join("=")).join(";");
for (const [at] of NEW_SLABS) for (const d of [-10, -1, 0, 1, 10]) if (at + d >= 0) askSlab([`${at + d}`, NEW_TEXT]);
for (const args of [["-1", NEW_TEXT], ["100", ""], ["100", "5=10"], ["100", "0=0;500=5;400=10"], ["100", "0=0;500=5;500=10"], ["100", "0=-1"], ["100", "0=101"],
  ["100", Array.from({ length: 20 }, (_, k) => `${k * 10}=${k}`).join(";")], ["100", Array.from({ length: 21 }, (_, k) => `${k * 10}=${k}`).join(";")]]) askSlab(args);

// 2. Income tax. ----------------------------------------------------------------------------------------------------
const AGES = ["under60", "from60", "from80"];
const askTax = (year, person, incomes, regime) => {
  const right = incomeTax(year, person, incomes, regime);
  if (right.unclear) return null;
  const reply = ask("income_tax", [year, person.age, person.resident ? "yes" : "no", ...incomes, regime], right, taxJudge);
  return reply && { ...reply, right };
};
const person = () => ({ age: one(["under60", "under60", ...AGES]), resident: one([true, true, true, false]) });
const regime = () => one(["new", "new", "old"]);
const LIMITS = [250000, 300000, 400000, 500000, 525000, 625000, 800000, 1000000, 1200000, 1270590, 1275000, 1600000, 2000000, 2400000,
  50 * LAKH, CRORE, 2 * CRORE, 5 * CRORE];
const BESIDE = [-100000, -10, -5, -4, -1, 0, 1, 4, 5, 10, 100000];
const amount = () => one([() => pick(0, 2000000), () => one(LIMITS) + one(BESIDE), () => pick(0, 70000000), () => pick(1200000, 1290000),
  () => one([50 * LAKH, CRORE, 2 * CRORE, 5 * CRORE]) + pick(0, 400000)])();
/** Splits a total into the five parts: all normal, all of one kind, or mixed. */
function split(total_) {
  const way = pick(0, 9), out = [0, 0, 0, 0, 0];
  if (way < 3) out[0] = total_;
  else if (way < 5) out[pick(0, 4)] = total_;
  else {
    let left = total_;
    for (const k of [1, 2, 3, 4].filter(() => pick(0, 1))) {
      out[k] = one([() => pick(0, left), () => Math.min(left, 125000 + one([-10, -1, 0, 1, 10])), () => Math.min(left, pick(0, 300000))])();
      left -= out[k];
    }
    out[0] = left;
  }
  return out.map(String);
}
/** Paise now and then, on a part that is large enough to take the rounding. */
const withPaise = (parts) => (pick(0, 4) ? parts : parts.map((x) => (Number(x) >= 10 && pick(0, 2) === 0 ? `${x}.${String(pick(0, 99)).padStart(2, "0")}` : x)));
for (let n = 0; n < 1500; n += 1) askTax("2026", person(), withPaise(split(amount())), regime());
// Every limit of the law, 10 rupees and 1 rupee beside it, as plain income and with each kind of gain.
for (const limit of LIMITS) for (const d of [-10, -1, 0, 1, 10]) {
  const total_ = limit + d;
  for (const r of ["new", "old"]) askTax("2026", { age: one(AGES), resident: true }, [`${total_}`, "0", "0", "0", "0"], r);
  const k = pick(1, 4), part = pick(1, total_ - 100), parts = ["0", "0", "0", "0", "0"];
  parts[0] = `${total_ - part}`;
  parts[k] = `${part}`;
  askTax("2026", person(), parts, regime());
}
// The surcharge of 25% and 37% counts the income without gains and dividends.
for (const limit of [2 * CRORE, 5 * CRORE]) for (const d of [-10, 0, 10, 100000]) for (const k of [1, 2, 3, 4]) for (const more of [10, 500000, 3 * CRORE]) {
  const parts = [`${limit + d}`, "0", "0", "0", "0"];
  parts[k] = `${more}`;
  askTax("2026", person(), parts, regime());
}
// A large part in gains or dividends, and little else: relief and the unused free amount.
for (const limit of [50 * LAKH, CRORE, 2 * CRORE, 5 * CRORE]) for (const k of [1, 2, 3, 4]) for (const normal of [0, 100, 399990, 400000, 1000000]) {
  const parts = [`${normal}`, "0", "0", "0", "0"];
  parts[k] = `${limit - normal + one([-10, 10, 1000, 100000])}`;
  askTax("2026", person(), parts, regime());
}
// The free amount and the gains, one after the other.
for (const age of AGES) for (const resident of [true, false]) for (const r of ["new", "old"]) {
  for (const parts of [["0", "0", "100000", "300000", "200000"], ["100000", "0", "50000", "500000", "50000"], ["0", "0", "0", "525000", "0"],
    ["0", "0", "0", "0", "500000"], ["200000", "100000", "100000", "100000", "0"], ["0", "0", "0", "0", "0"], ["500000", "0", "0", "1", "0"],
    ["0", "0", "500000", "0", "0"]]) askTax("2026", { age, resident }, parts, r);
}
// Rounding of the total, and the largest total.
for (const x of ["252844.99", "252845", "252846.01", "1200004.99", "1200005", "1200004", "4.99", "5", "99999999999", "100000000000"]) {
  for (const r of ["new", "old"]) askTax("2026", { age: "under60", resident: true }, [x, "0", "0", "0", "0"], r);
}
for (const x of ["100000000010", "200000000000"]) askTax("2026", { age: "under60", resident: true }, [x, "0", "0", "0", "0"], "new");
for (const year of ["2025", "2027", "0", "2024"]) askTax(year, { age: "under60", resident: true }, ["1000000", "0", "0", "0", "0"], regime());
for (let k = 0; k < 5; k += 1) for (const loss of ["-1", "-100000"]) {
  const parts = ["1000000", "0", "0", "0", "0"];
  parts[k] = loss;
  askTax("2026", person(), parts, regime());
}

// More income never leaves less, apart from the cess on marginal relief and the rounding to 10. The law itself has two
// steps where this does not hold, and they stay out: the rebate of the old regime ends at 5,00,000 without relief, and
// above 2 and 5 crore the surcharge looks at the income without gains, but the relief at the total income.
for (let n = 0; n < 500; n += 1) {
  const who = person(), r = regime(), total_ = amount(), parts = split(total_), more = one([10, 100, 1000, 10000, 100000, 1000000]);
  const at = one([0, 0, 0, 1, 2, 3, 4]);
  const bigger = parts.map((x, k) => (k === at ? `${Number(x) + more}` : x));
  const a = incomeTax("2026", who, parts, r), b = incomeTax("2026", who, bigger, r);
  if (a.unclear || b.unclear || a.refused || b.refused) continue;
  if (r === "old" && who.resident && cmp(a.T, N(500000)) <= 0 && cmp(b.T, N(500000)) > 0) continue;
  const rest = (x) => sub(x.T, x.G);
  if ([2, 5].some((c) => sign(b.G) && (cmp(rest(a), N(c * CRORE)) > 0) !== (cmp(rest(b), N(c * CRORE)) > 0))) continue;
  // The same for a gain that moves the relief: its mix at the limit changes.
  const first = askTax("2026", who, parts, r), second = askTax("2026", who, bigger, r);
  if (!first || !second) continue;
  const taxMore = sub(F(second.tax), F(first.tax)), incomeMore = sub(b.T, a.T);
  cross("more income, not less left", at > 0 || cmp(taxMore, add(mul(incomeMore, F("1.04")), N(10))) <= 0,
    `${parts} and ${more} more in part ${at + 1} (${r}, ${who.age}): the tax grows by ${show(taxMore)}`);
}

// 3. The salary after the standard deduction. The kind is left out when the official page for it was not found. -----
const MISSING = /does not exist/;
const exists = (request) => !MISSING.test(call(request).error ?? "");
const left = [];
function salary(year, salaryText, r) {
  if (year !== "2026") return refused(/2026-27/);
  if (salaryText.startsWith("-")) return refused();
  const value = max(sub(F(salaryText), N(r === "new" ? 75000 : 50000)), ZERO);
  return { value };
}
function valueJudge(reply, right) {
  const { json } = reply;
  if (!near(json.value, right.value)) return `the value is ${json.value}, not ${show(right.value)}`;
  if (!json.steps.some((s) => near(s.value, right.value))) return "no line gives the value";
  return anyLines(json.steps) || textFault(reply.text, json.steps);
}
if (exists("P|salary_after_standard|2026|100000|new")) {
  const askSalary = (args) => ask("salary_after_standard", args, salary(...args), valueJudge);
  for (const r of ["new", "old"]) {
    for (const x of ["0", "1", "49990", "49999", "50000", "50001", "50010", "74999", "75000", "75001", "75010", "1275000", "0.5"]) askSalary(["2026", x, r]);
    for (let n = 0; n < 50; n += 1) askSalary(["2026", one([() => `${pick(0, 5000000)}`, () => cents(pick(0, 1e8))])(), r]);
    for (const args of [["2025", "100", r], ["2027", "100", r], ["2026", "-1", r]]) askSalary(args);
  }
} else left.push("salary_after_standard");

// 4. Both regimes side by side. -------------------------------------------------------------------------------------
function bothJudge(reply, right) {
  const { json } = reply;
  for (const name of ["new", "old"]) {
    const fault = taxJudge(reply[name], right[name]);
    if (fault) return `${name}: ${fault}`;
  }
  if (reply.better !== right.better) return `better is ${reply.better}, not ${right.better}`;
  if (!near(reply.saved, right.saved)) return `saved is ${reply.saved}, not ${show(right.saved)}`;
  if (!near(json.value, right.saved) && !near(json.value, right.new.value) && !near(json.value, right.old.value)) return `the value is ${json.value}`;
  if (!json.steps.some((s) => near(s.value, right.saved)) && sign(right.saved)) return "no line gives what is saved";
  return anyLines(json.steps) || textFault(reply.text, json.steps);
}
function askBoth(year, who, a, b) {
  const first = incomeTax(year, who, a, "new"), second = incomeTax(year, who, b, "old");
  if (first.unclear || second.unclear) return;
  const no = first.refused || second.refused;
  const way = no ? 0 : cmp(first.value, second.value);
  const right = no ? refused(no) : { new: first, old: second, better: way < 0 ? "new" : way > 0 ? "old" : "same",
    saved: max(sub(first.value, second.value), sub(second.value, first.value)) };
  ask("both_regimes", [year, who.age, who.resident ? "yes" : "no", ...a, ...b], right, bothJudge);
}
for (let n = 0; n < 200; n += 1) {
  const total_ = amount(), parts = split(total_);
  const old = parts.map((x, k) => (k === 0 ? String(Math.max(0, Number(x) + one([0, 75000, -200000, -500000]))) : x));
  askBoth("2026", person(), parts, old);
}
for (const x of ["0", "250000", "500000", "400000"]) askBoth("2026", { age: "under60", resident: true }, [x, "0", "0", "0", "0"], [x, "0", "0", "0", "0"]);
askBoth("2025", { age: "under60", resident: true }, ["1", "0", "0", "0", "0"], ["1", "0", "0", "0", "0"]);
askBoth("2026", { age: "under60", resident: true }, ["1", "0", "0", "0", "0"], ["-1", "0", "0", "0", "0"]);

// 5. Land or a house bought before 23 July 2024. --------------------------------------------------------------------
function land(soldText, feeText, boughtText, betterText, thenText, nowText) {
  const all = [soldText, feeText, boughtText, betterText, thenText, nowText];
  if (all.some((x) => x.startsWith("-")) || !sign(F(thenText)) || !sign(F(nowText))) return refused();
  const [sold, fee, bought, better, then, now] = all.map(F);
  const a = sub(sub(sub(sold, fee), bought), better), indexed = div(mul(bought, now), then), b = sub(sub(sub(sold, fee), indexed), better);
  const taxA = percentOf(max(a, ZERO), F("12.5")), taxB = percentOf(max(b, ZERO), N(20)), exact = min(taxA, taxB), tax = rupee(exact);
  // A sale for 0 may be refused.
  return { value: tax, a, b, taxA, taxB, exact, indexed, either: cmp(now, then) < 0 || !sign(sold) };
}
function landJudge(reply, right) {
  const { json } = reply;
  if (!near(json.value, right.value)) return `the value is ${json.value}, not ${show(right.value)}`;
  for (const [name, value] of [["the gain without index", right.a], ["the gain with index", right.b], ["the tax at 12.5%", right.taxA],
    ["the tax at 20%", right.taxB], ["the tax", right.value]]) {
    // A gain below 0 may be shown as 0.
    if (!json.steps.some((s) => near(s.value, value) || sign(value) < 0 && near(s.value, ZERO))) return `no line gives ${name}, ${show(value)}`;
  }
  return anyLines(json.steps) || textFault(reply.text, json.steps);
}
const askLand = (args) => ask("land_tax", args, land(...args), landJudge);
for (let n = 0; n < 300; n += 1) {
  const bought = pick(1, 10000) * one([100, 1000, 10000]), then = pick(100, 363);
  askLand([`${Math.round(bought * pick(20, 600) / 100)}`, one(["0", `${pick(0, 100000)}`]), `${bought}`, one(["0", `${pick(0, 500000)}`]), `${then}`, `${pick(then, 390)}`]);
}
for (const args of [["1010000", "10000", "84000", "0", "122", "363"], ["100", "0", "200", "0", "100", "200"], ["1000", "0", "100", "0", "100", "100"],
  ["0", "0", "0", "0", "1", "1"], ["1000000", "0", "500000", "0", "200", "325"], ["1000004", "0", "1000000", "0", "100", "100"],
  ["-1", "0", "1", "0", "1", "1"], ["1", "-1", "1", "0", "1", "1"], ["1", "0", "-1", "0", "1", "1"], ["1", "0", "1", "-1", "1", "1"],
  ["1", "0", "1", "0", "0", "1"], ["1", "0", "1", "0", "-1", "1"], ["1", "0", "1", "0", "1", "0"]]) askLand(args);

// 6. The cost of a share bought before 1 February 2018. The kind is left out when no official page was found. --------
function shareCost(boughtText, priceText, soldText) {
  if ([boughtText, priceText, soldText].some((x) => x.startsWith("-"))) return refused();
  return { value: max(F(boughtText), min(F(priceText), F(soldText))) };
}
if (exists("P|share_cost_2018|1|2|3")) {
  const askShare = (args) => ask("share_cost_2018", args, shareCost(...args), valueJudge);
  for (const [a, b, c] of [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1], [5, 5, 5], [140000, 180000, 260000], [200000, 380000, 520000]]) askShare([`${a}`, `${b}`, `${c}`]);
  for (let n = 0; n < 100; n += 1) askShare([cents(pick(0, 1e8)), cents(pick(0, 1e8)), cents(pick(0, 1e8))]);
  for (const args of [["-1", "1", "1"], ["1", "-1", "1"], ["1", "1", "-1"]]) askShare(args);
} else left.push("share_cost_2018");
if (left.length) console.log(`not in the library, and so not checked: ${left.join(", ")}`);
summary();
