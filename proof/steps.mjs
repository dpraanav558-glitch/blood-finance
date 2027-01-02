// Claim: every step that the library prints can be done again with nothing but the digits on the paper.
//
// This script asks for thousands of random loans, rates and plans, and reads the printed text like a person with a
// calculator: "9 / 1200 = 0.0075". It types the left side into calculator.mjs, which knows 60 decimals and nothing
// about finance, and compares with the right side. The difference may be half a unit in the last place, not more.
// A printed 1.0152833... ends after 28 digits, so a result that lies exactly between two roundings can arrive a hair
// beside it. What lies behind the 21st digit is noise, as the guide says, and it does not decide here either.
// Zeros at the end are not printed, so the places that each kind of line must have are written down below.
// One thing is counted apart and shown: a rate or a factor, never money, whose last digit is one off, because the
// number in front of it was itself rounded for printing.
//
//   node steps.mjs             the same cases for everybody
//   node steps.mjs 7           other random cases
//   node steps.mjs --spoil     changes a digit in every 50th reply; the script must find each of them

import { call } from "./lab.mjs";
import { evaluate, parse, round, show, ONE } from "./calculator.mjs";

const spoil = process.argv.includes("--spoil");
const CASES = 500; // of every kind

// Random numbers with a fixed start --------------------------------------------------------------------------------

let state = Number(process.argv.slice(2).find((x) => /^\d+$/.test(x)) ?? 1) + 1000;
const random = () => (state = (state * 48271) % 2147483647) / 2147483647;
const from = (low, high) => low + Math.floor(random() * (high - low + 1));
const one = (...list) => list[from(0, list.length - 1)];
const digits = (count) => Array.from({ length: count }, () => from(0, 9)).join("");
const money = () => one(`${from(1, 999)}0000`, `${from(100, 9999999)}`, `${from(1, 99999)}.${digits(2)}`);
const percent = () => one(`${from(1, 100) / 4}`, `${from(1, 24)}.${digits(2)}`, `${from(1, 24)}`, `0.${from(1, 9)}`);
const minus = () => (random() < 0.2 ? "-" : "");
const months = () => one(6, 12, 24, 36, 60, 120, 180, 240, 300, 360, from(1, 360));
const day = (year) => `${year}-${`${from(1, 12)}`.padStart(2, "0")}-${`${from(1, 28)}`.padStart(2, "0")}`;
const days = (least = 1) => { const year = from(2000, 2030); return [day(year), day(year + from(least, 5))]; };
const flows = (count) => {
  const start = from(10, 9999) * 100;
  const later = () => `${random() < 0.1 ? "-" : ""}${Math.round((start / count) * (0.5 + random() * 2))}`;
  return [`-${start}`, ...Array.from({ length: count }, later)];
};
const dated = () => flows(from(1, 6)).map((amount, i) => `${amount}@${day(2020 + i)}`).join(" ");
const span = () => `${days().join("|")}|${one("act365", "act360", "actact", "bond", "us", "euro")}`;
const times = () => one(1, 2, 4, 12, 52, 365);
const asset = () => { const cost = from(100, 999999); return `${cost}|${from(1, Math.floor(cost / 5))}`; };
const part = () => { const year = one(360, 365, 366); return `${from(1, year)}/${year}`; };
const loan = (r) => {
  const words = `${money()}|${percent()}|${months()}`;
  return [words, call(`P|emi|${words}|${r}`).json?.value ?? "1"];
};

// What is asked, and the rounding `r` of the result -------------------------------------------------------------------

const requests = {
  emi: (r) => `${money()}|${percent()}|${months()}|${r}`,
  explain: (r) => { const [words, payment] = loan(r); return `${words}|${payment}|${r}|${from(1, 3)}`; },
  prepay: (r) => { const [words, payment] = loan(r); return `${words}|${payment}|${from(1, 90)}|${from(1, 5)}|${r}`; },
  apr: () => {
    const n = one(6, 12, 24, 36), received = from(1000, 999999);
    return `${received}|${Array(n).fill(Math.ceil((received / n) * 1.1)).join(" ")}`;
  },
  simple: (r) => `${minus()}${money()}|${percent()}|${span()}|${r}`,
  compound: (r) => `${minus()}${money()}|${minus()}${percent()}|${times()}|${from(1, 60)}|${r}`,
  effective: () => `${minus()}${percent()}|${times()}`,
  nominal: () => `${minus()}${percent()}|${times()}`,
  year_fraction: () => span(),
  npv: (r) => `${minus()}${percent()}|${flows(from(1, 12)).join(" ")}|${r}`,
  npv_excel: (r) => `${minus()}${percent()}|${flows(from(1, 12)).join(" ")}|${r}`,
  xnpv: (r) => `${minus()}${percent()}|${dated()}|${r}`,
  irr: () => flows(from(1, 8)).join(" "),
  xirr: () => dated(),
  cagr: () => `${money()}|${money()}|${from(1, 30)}`,
  cagr_dates: () => `${money()}|${money()}|${days(2).join("|")}`,
  payback: () => flows(from(1, 10)).join(" "),
  payback_discounted: () => `${percent()}|${flows(from(1, 10)).join(" ")}`,
  straight_line: (r) => `${asset()}|${from(1, 20)}|${part()}|${r}`,
  written_down: (r) => `${asset()}|${percent()}|${from(1, 15)}|${part()}|${r}`,
  rate_from_life: () => `${asset()}|${from(1, 30)}`,
  adds_up: () => `${flows(from(1, 8)).join(" ")}|${minus()}${money()}|${one("0", "1", "10", "0.01")}`,
};

// The places a line must have, by its name. "r" is two more than the rounding of the result asks for.
const PLACES = {
  "rate per month": 10, "rate per period": 10, growth: 10, "growth in all": 10, "growth in a year": 10,
  "growth per period": 15, "effective rate": 10, "nominal rate": 10, rate: 10, CAGR: 8, APR: 8, "part of a year": 12,
  "what is left in all": 12, "what is left a year": 12, "paid back after": 4, check: 2,
  EMI: "r", amount: "r", interest: "r", "charge a year": "r",
};

/** The printed lines as { name, formula, shown }. A long formula has its result on the line below. */
function linesOf(text) {
  const lines = [];
  for (const line of text.replace(/\n +(?== )/g, " ").split("\n")) {
    const step = /^ {2}(\S.*?) {3,}(\S.*?) += (-?\d[\d,.]*?)(%| years?)?$/.exec(line);
    const remark = /^ +(-?\d[\d,.]*) is (\d.*)$/.exec(line);
    if (step) lines.push({ name: step[1], formula: step[2], shown: step[3] });
    else if (remark) lines.push({ name: "remark", formula: remark[2], shown: remark[1] });
    else if (line.includes(" = ")) lines.push({ name: "unreadable", formula: line.trim(), shown: "?" });
  }
  return lines;
}

/** null when the line is right, "close" when only the last digit of a rate is one off, otherwise the right value. */
function fault({ name, formula, shown }, before, places, how) {
  const printed = parse(shown);
  if (formula.startsWith("to ")) return round(parse(before), places, how) === printed ? null : `${before} ${formula}`;
  const value = evaluate(formula);
  if (value === printed) return null;
  // The charge of a year is already rounded in the way that was asked for.
  if (/^(year \d+|first year)$/.test(name)) return round(value, places, how) === printed ? null : show(value, 20);
  const least = PLACES[name] === "r" ? Math.min(places + 2, 15) : PLACES[name] ?? 6;
  const unit = ONE / 10n ** BigInt(Math.max(least, shown.split(".")[1]?.length ?? 0));
  const off = value > printed ? value - printed : printed - value;
  const noise = (value < 0n ? -value : value) / 10n ** 21n;
  if (2n * (off - noise) <= unit) return null;
  return off <= unit && PLACES[name] >= 8 ? "close" : show(value, 20);
}

const isWords = (error) => error.message.startsWith("words");
const calculable = (line) => { try { evaluate(line.formula); return true; } catch (error) { return !isWords(error); } };

let cases = 0, lineCount = 0, refused = 0, unsure = 0, spoiled = 0;
const wrong = [], close = [], words = {};
for (const [kind, make] of Object.entries(requests)) {
  for (let i = 0; i < CASES; i += 1) {
    const how = one("h", "h", "h", "e", "z", "t", "a", "c", "f"), places = one(2, 2, 2, 0, 1, 3, 4);
    const request = `${one("P", "P", "I", "W")}|${kind}|${make(`${places}${how}`)}`;
    const reply = call(request);
    if (reply.error) { refused += 1; continue; }
    if (reply.json?.answer === "unsure") { unsure += 1; continue; }
    cases += 1;
    if (reply.trap) { wrong.push([request, "the program stopped", reply.trap]); continue; }
    const lines = linesOf(reply.text);
    const sums = spoil && cases >= 50 * (spoiled + 1) ? lines.filter(calculable) : [];
    if (sums.length) {
      const line = one(...sums);
      line.shown = line.shown.replace(/\d$/, (digit) => (Number(digit) + 5) % 10);
      spoiled += 1;
    }
    let before = null;
    for (const line of lines) {
      const printed = `${line.formula} = ${line.shown}`;
      try {
        const right = fault(line, before, places, how);
        lineCount += 1;
        if (right === "close") close.push(`${request}: ${printed}`);
        else if (right) { wrong.push([request, printed, right]); break; }
      } catch (error) {
        if (!isWords(error)) { wrong.push([request, printed, error.message]); break; }
        words[line.name] = (words[line.name] ?? 0) + 1;
      }
      if (line.name !== "remark") before = line.shown;
    }
  }
}

for (const [request, printed, right] of wrong.slice(0, 5)) {
  console.log(`WRONG   ${request}\n  printed: ${printed}\n  right:   ${right}`);
}
console.log(`${Object.keys(requests).length} kinds of requests, ${lineCount} printed lines calculated again`);
console.log(`not calculated, only words: ${Object.entries(words).map(([name, n]) => `${name} ${n}`).join(", ")}`);
console.log(`${close.length} lines where the last digit of a rate or factor is one off`);
for (const line of close.slice(0, 3)) console.log(`  ${line}`);
console.log(`${refused} requests refused, ${unsure} answered "not certain"; neither is counted as a case`);
if (spoil) console.log(`${spoiled} replies were spoiled on purpose`);
console.log(`${cases} cases, ${wrong.length} wrong`);
// More than one such line in a thousand would be a fault too.
process.exit(wrong.length || !cases || close.length * 1000 > lineCount ? 1 : 0);
