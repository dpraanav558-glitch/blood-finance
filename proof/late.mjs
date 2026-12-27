// Claim: late fees (penal charges) are right to the last digit, and amounts have the decimals that ISO 4217 gives to
// their currency, with digits grouped in the Indian or the Western way.
//
// How the right values are worked out, with whole numbers (BigInt) only:
//   late fees     overdue amount x rate x days, as one fraction, rounded once: at the rate of the loan, and at the rate of
//                 the penalty. Then the least and the highest charge, and the tax on the charge alone, each rounded.
//                 With no day late there is no charge, so the least charge does not count either.
//   days          by one of the seven rules, which are written here again.
//   currencies    the decimals are listed below, from ISO 4217 list one of 17 September 2026. Half goes away from 0.
// What must be refused has to be refused for the right reason.
//
//   node late.mjs             the same cases for everybody
//   node late.mjs 7           other cases
//   node late.mjs --spoil     changes a digit or a word in every 50th reply, and must find all of these
import { call } from "./lab.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];

/** A decimal number as a fraction [top, bottom], and a whole number with `places` places as text. */
const fraction = (text) => [BigInt(text.replace(".", "")), 10n ** BigInt((text.split(".")[1] ?? "").length)];
const write = (x, places) => {
  const digits = String(x < 0n ? -x : x).padStart(places + 1, "0"), at = digits.length - places;
  return (x < 0n ? "-" : "") + digits.slice(0, at) + (places ? `.${digits.slice(at)}` : "");
};
const WAYS = [..."ehztacf"]; // half to even, half up, half down, cut off, away from 0, up, down
/** top / bottom with this many places, as a whole number of the last place. Nothing is below 0 here. */
function round(top, bottom, places, way) {
  const all = top * 10n ** BigInt(places), whole = all / bottom, twice = 2n * (all % bottom);
  const up = { e: twice > bottom || twice === bottom && whole % 2n === 1n, h: twice >= bottom, z: twice > bottom,
    t: false, a: twice > 0n, c: twice > 0n, f: false }[way];
  return up ? whole + 1n : whole;
}

// Dates are [year, month, day], and `at` is the number of a day.
const RULES = ["act365", "act360", "actact", "bond", "us", "euro", "isda"];
const isLeap = (y) => y % 4 === 0 && (y % 100 !== 0 || y % 400 === 0);
const length = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
const at = ([y, m, d]) => Date.UTC(y, m - 1, d) / 86400000;
const date = (n) => { const t = new Date(n * 86400000); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };
const text = ([y, m, d]) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
/** The part of a year between two dates as a fraction [top, bottom]. */
function part(from, to, rule, maturity) {
  const real = at(to) - at(from), end = ([y, m, d]) => d === length(y, m), february = (day) => day[1] === 2 && end(day);
  if (rule === "act365") return [real, 365];
  if (rule === "act360" || real === 0) return [real, 360];
  if (rule === "actact") {
    let top = 0;
    for (let y = from[0]; y <= to[0]; y += 1) {
      top += (Math.min(at(to), at([y + 1, 1, 1])) - Math.max(at(from), at([y, 1, 1]))) * (isLeap(y) ? 365 : 366);
    }
    return [top, 365 * 366];
  }
  let first = from[2], last = to[2];
  if (rule === "euro" || rule === "bond") first = Math.min(first, 30);
  if (rule === "euro" || rule === "bond" && first === 30) last = Math.min(last, 30);
  if (rule === "us") {
    if (february(from) && february(to)) last = 30;
    if (february(from)) first = 30;
    if (first >= 30) [first, last] = [30, Math.min(last, 30)];
  }
  if (rule === "isda") {
    if (end(from)) first = 30;
    if (end(to) && !(february(to) && text(to) === text(maturity))) last = 30;
  }
  return [360 * (to[0] - from[0]) + 30 * (to[1] - from[1]) + last - first, 360];
}

const cases = {};
let total = 0, wrong = 0, spoiled = 0, found = 0;
/** Sends a request and compares texts. `right` can also be { refused: "words that the reason must have" }. */
function check(kind, request, right, take) {
  const reply = call(request), failed = reply.error ?? reply.trap;
  const wanted = right.refused ? [right.refused] : right;
  const got = failed ? [right.refused && failed.includes(right.refused) ? right.refused : failed]
    : right.refused ? ["it was not refused"] : take(reply);
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  const spoil = SPOIL && total % 50 === 0;
  if (spoil) {
    const which = total / 50 % got.length; // the last digit of some text, or a word
    got[which] = /\d(?=\D*$)/.test(got[which])
      ? got[which].replace(/\d(?=\D*$)/, (old) => (Number(old) + 1) % 10) : `not ${got[which]}`;
    spoiled += 1;
  }
  const where = [...wanted, ""].findIndex((words, i) => words !== (got[i] ?? ""));
  if (where < 0 && got.length === wanted.length) return;
  wrong += 1;
  found += spoil;
  if (wrong > 5) return;
  console.log(`WRONG   ${request}\n  reply  ${got[where] ?? "ends here"}\n  right  ${wanted[where] ?? "ends here"}`);
}

/** Interest, charge, tax and all three together as text, or { refused: "words of the reason" }. */
function late({ overdue, loan, penal, least, most, tax, from, to, rule, maturity, places, way }) {
  const above = (a, b) => { const [p, q] = fraction(a), [r, s] = fraction(b); return p * s > r * q; };
  if (!above(overdue, "0")) return { refused: "an overdue amount must be above 0" };
  if (least && most && above(least, most)) return { refused: "is above the highest one" };
  const [amount, unit] = fraction(overdue), [days, year] = part(from, to, rule, maturity);
  const yearly = (percent) => {
    const [top, bottom] = fraction(percent);
    return round(amount * top * BigInt(days), unit * bottom * 100n * BigInt(year), places, way);
  };
  const interest = yearly(loan);
  let charge = yearly(penal);
  if (days > 0) {
    if (least && above(least, write(charge, places))) charge = round(...fraction(least), places, way);
    if (most && above(write(charge, places), most)) charge = round(...fraction(most), places, way);
  }
  const [rate, bottom] = fraction(tax), taxes = round(charge * rate, bottom * 100n * 10n ** BigInt(places), places, way);
  return [interest, charge, taxes, interest + charge + taxes].map((x) => write(x, places));
}
const ask = (o) => `P|late_charge|${o.overdue}|${o.loan}|${text(o.from)}|${text(o.to)}|${o.penal}|${o.least}|${o.most}|${o.tax}|${o.rule}|${o.places}${o.way}|${text(o.maturity)}`;
const parts = ({ interest, charge, tax, json }) => [interest, charge, tax, json.value];

// The examples of Axis Bank, www.axis.bank.in, "Penal charge" for personal loans: overdue, rate of the loan, days,
// least charge, and then what is printed: interest, charge, and both together where the bank adds them.
for (const [overdue, loan, days, least, ...printed] of [["10000", "20", 30, "", "164.38", "65.75"], ["25000", "0", 10, "", "0.00", "54.79"],
  ["10000", "20", 30, "300", "164.38", "300.00", "0.00", "464.38"]]) {
  const o = { overdue, loan, penal: "8", least, most: "", tax: "0", from: [2026, 6, 1], to: date(at([2026, 6, 1]) + days), rule: "act365", maturity: [2030, 1, 1], places: 2, way: "h" };
  if (printed.some((x, i) => x !== late(o)[i])) throw new Error(`this file gives ${late(o)}, and ${printed} is printed`);
  check("published late fees", ask(o), printed, (reply) => parts(reply).slice(0, printed.length));
}
const number = (high, places) => write(BigInt(pick(0, high * 10 ** places)), places);
for (let i = 0; i < 9000; i += 1) {
  const [y, m] = [pick(2015, 2040), one([2, pick(1, 12)])], from = [y, m, one([length(y, m), pick(1, length(y, m))])];
  const to = date(at(from) + one([0, 1, pick(1, 40), pick(1, 40), pick(1, 800)]));
  const o = { overdue: one(["0.01", "12.5", "999999999999.99", number(5000000, 2), number(5000000, 4), number(5000000, 0)]),
    loan: number(40, pick(0, 3)), penal: number(40, pick(0, 3)), least: pick(0, 1) ? "" : number(600, pick(0, 3)), most: pick(0, 1) ? "" : number(900, pick(0, 3)),
    tax: one(["0", "0", "18", "5", "12.5", "0.125"]), from, to, rule: RULES[i % 7], maturity: one([to, [2050, 1, 1]]), places: pick(0, 4), way: WAYS[(i / 7 | 0) % 7] };
  if (i % 200 === 0) o.overdue = "0";
  const right = late(o);
  check(right.refused ? "late fees to refuse" : at(from) === at(to) ? "late fees with no day late" : "late fees", ask(o), right, parts);
}

// ISO 4217, list one, as SIX publishes it (www.six-group.com, "list-one.xml").
const PLACES = [["BIF CLP DJF GNF ISK JPY KMF KRW PYG RWF UGX UYI VND VUV XAF XOF XPF", 0],
  ["AED AUD BDT BRL CAD CHF CNY CZK DKK EGP EUR GBP HKD IDR ILS INR KES LKR MXN MYR NGN NOK NPR NZD PEN PHP PKR PLN QAR RON RUB SAR SEK SGD THB TRY TWD TZS UAH USD ZAR", 2],
  ["BHD IQD JOD KWD LYD OMR TND", 3], ["CLF UYW", 4]].flatMap(([codes, places]) => codes.split(" ").map((code) => [code, places]));
for (const [code, places] of PLACES) {
  const words = places ? `to ${places} places, half up` : "to whole numbers, half up";
  check("currencies", `P|rounded_for|${code}`, [`${places}`, words], (reply) => [`${reply.places}`, reply.words]);
}
// Gold, special drawing rights and codes for tests have no decimals. Old codes and codes that never were are unknown.
for (const code of "XAG XAU XBA XBB XBC XBD XDR XPD XPT XSU XTS XUA XXX".split(" ")) {
  check("currencies to refuse", `P|rounded_for|${code}`, { refused: "gives " + code + " no number of decimals" });
}
for (const code of ["BGN", "HRK", "ANG", "SLL", "ZWL", "ABC", "inr", "RS", "RUPEE"]) check("currencies to refuse", `P|rounded_for|${code}`, { refused: "is not in this short list" });

/** Digits in groups, from the right: P has none, W has groups of three, and I has one of three and then groups of two. */
function grouped(digits, style) {
  if (style === "P" || digits.length <= 3) return digits;
  const step = style === "W" ? 3 : 2, groups = [digits.slice(-3)];
  for (let rest = digits.slice(0, -3); rest; rest = rest.slice(0, -step)) groups.unshift(rest.slice(-step));
  return groups.join(",");
}
for (let i = 0; i < 9000; i += 1) {
  const [code, places] = i % 3 ? one(PLACES) : ["INR", 2], style = "PIW"[pick(0, 2)];
  const whole = one([`${pick(0, 9)}`, `${pick(0, 1e6)}`, `${BigInt(pick(0, 1e9)) * BigInt(pick(1, 1e6))}`]);
  // Often a 5 right behind the last place, so that the half is met exactly.
  const behind = one(["", "5", "50", "49", "51", `${pick(0, 9999)}`]), more = Array.from({ length: places }, () => pick(0, 9)).join("");
  const decimals = one([more + behind, more + behind, more.slice(0, pick(0, places))]);
  const x = `${pick(0, 2) ? "" : "-"}${whole}${decimals ? `.${decimals}` : ""}`;
  const [top, bottom] = fraction(x.replace("-", "")), value = round(top, bottom, places, "h"), exact = value * bottom === top * 10n ** BigInt(places);
  const [before, after] = write(value, places).split("."), minus = x.startsWith("-") && value > 0n ? "-" : "";
  const amount = `${minus}${code === "INR" ? "₹" : `${code} `}${grouped(before, style)}${after ? `.${after}` : ""}`;
  check("amounts, rounded", `${style}|rounded_amount|${x}|${code}`, [amount], (reply) => [reply.value]);
  check(exact ? "amounts as they are" : "amounts to refuse", `${style}|amount|${x}|${code}`, exact ? [amount] : { refused: "more decimals than the" }, (reply) => [reply.value]);
}
for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(34), String(n).padStart(6));
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong ? 1 : 0);
