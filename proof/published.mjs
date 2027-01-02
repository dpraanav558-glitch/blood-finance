// Claim: the library gives the numbers that others have published, to every place that they printed.
//
// published.csv has one number in each line: the request, which number of the reply is meant, the expected value, the
// places to compare, and the source. A source that begins with a link is a document: the Reserve Bank of India,
// Microsoft, QuantLib, LibreOffice, ACCA, Wikipedia, OpenStax, annual reports, Y Combinator, Carta, CRV. Where no document gives a number, or gives fewer places, the
// source begins with "worked out twice": two programs that share no code with the library or with each other got the
// same value. "Our own rule" is something the library decided, such as what it refuses. Neither of them is official,
// so they are counted apart.
//
//   node published.mjs             compares every line of the file
//   node published.mjs --spoil     changes a digit or a word in every 50th reply; the script must find each of them

import { readFileSync } from "node:fs";
import { call } from "./lab.mjs";
import { parse, round, show } from "./calculator.mjs";

const spoil = process.argv.includes("--spoil");

/** One line of a CSV file. A field in quotes may hold commas. */
const fieldsOf = (line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)]
  .map(([, quoted, plain]) => quoted?.replaceAll('""', '"') ?? plain);

const yes = (x) => (x ? "yes" : "no");
const step = (reply, name) => reply.json.steps.find((x) => x.name === name).value;

// "interest 12" is the interest in payment 12. The names of the columns in a payment plan:
const COLUMNS = {
  "owed before": "opening", interest: "interest", principal: "principal", payment: "payment", "owed after": "balance",
};

// Where the other numbers stand in the reply.
const PLACES_IN_REPLY = {
  value: (r) => r.json?.value ?? r.value,
  beta: (r) => r.beta,
  explained: (r) => r.explained,
  written: (r) => r.value,
  days: (r) => step(r, "days"),
  refused: (r) => yes(r.error),
  answer: (r) => r.json.answer,
  "number of rates": (r) => r.json.rates.length,
  "with interest on interest": (r) => / would be ([\d.]+)%/.exec(r.text)[1],
  "number of payments": (r) => r.json.rows.length,
  "last payment": (r) => r.json.rows.at(-1).payment,
  "last owed after": (r) => r.json.rows.at(-1).balance,
  "total interest": (r) => r.json.interest,
  "total paid": (r) => r.json.paid,
  "total principal": (r) => show(r.json.rows.reduce((sum, x) => sum + parse(x.principal), 0n), 20),
  "owed after the early payment": (r) => r.balance,
  "same payment: number of payments": (r) => r.shorter.json.rows.length,
  "same payment: last payment": (r) => r.shorter.json.rows.at(-1).payment,
  "same payment: saved": (r) => r.saved_by_shorter,
  "same payment: payments fewer": (r) => r.months_saved,
  "same end: payment": (r) => r.new_payment,
  "same end: last payment": (r) => r.smaller.json.rows.at(-1).payment,
  "same end: saved": (r) => r.saved_by_smaller,
  years: (r) => (r.answer === "never" ? "never" : r.answer[0]),
  "years, money at year end": (r) => r.answer[1],
  "lost again": (r) => yes(r.lost_again),
  "last value": (r) => r.rows.at(-1)[3],
  verdict: (r) => r.json.verdict,
  difference: (r) => r.json.difference,
  sum: (r) => step(r, "sum of the parts"),
  "rounding can make": (r) => step(r, "rounding can make"),
  "could be": (r) => r.json.could_be.join("; ") || "nothing",
  margin: (r) => r.margin,
  turnover: (r) => r.turnover,
  leverage: (r) => r.leverage,
  equity: (r) => r.equity,
  "break-even sales": (r) => r.sales,
};

function pick(reply, what) {
  if (PLACES_IN_REPLY[what]) return `${PLACES_IN_REPLY[what](reply)}`;
  // "shares of Series A" and "percent of Founders" are a holder of a round; "amount of Common" is a payout of a sale.
  const holder = /^(shares|percent|amount) of (.+)$/.exec(what);
  if (holder) return (reply.json.payouts ?? reply.json.holders).find((x) => x.name === holder[2])[holder[1]];
  // "step year 1" is the line of this name.
  if (what.startsWith("step ")) return step(reply, what.slice(5));
  // "field cess" is this part of the reply itself.
  if (what.startsWith("field ")) return reply[what.slice(6)];
  const [, name, number] = /^(.+) (\d+)$/.exec(what);
  if (name === "rate") return reply.json.rates[number - 1];
  if (name === "charge") return reply.rows[number - 1][2];
  if (name === "value after") return reply.rows[number - 1][3];
  return reply.json.rows[number - 1][COLUMNS[name]];
}

/** Another last digit or another word, for --spoil. */
const spoiled = (text) => (/\d$/.test(text) ? text.replace(/\d$/, (x) => (Number(x) + 5) % 10) : `${text}x`);

const lines = readFileSync(new URL("./published.csv", import.meta.url), "utf8").trim().split("\n").slice(1);
const wrong = [], sources = {};
let unsure = 0, changed = 0;
lines.forEach((line, i) => {
  const [request, what, expected, places, source] = fieldsOf(line.trimEnd());
  let got;
  try {
    const reply = call(request);
    if (reply.json?.answer === "unsure") { unsure += 1; return; }
    got = pick(reply, what);
    if (spoil && i % 50 === 49) {
      // A digit behind the places that are compared would rightly make no difference.
      got = spoiled(places && got.includes(".") ? got.replace(/\..*/, (x) => x.slice(0, Number(places) + 1)) : got);
      changed += 1;
    }
    const same = places === "" ? got === expected : round(parse(got), Number(places)) === parse(expected);
    if (!same) wrong.push([request, what, got, expected, source]);
  } catch (error) {
    wrong.push([request, what, got ?? `nothing (${error.message})`, expected, source]);
  }
  const name = /^https:\/\/(github.com\/[^/]+\/[^/]+|[^/]+)/.exec(source)?.[1] ?? source.replace(/;.*/, "");
  sources[name] = (sources[name] ?? 0) + 1;
});

for (const [request, what, got, expected, source] of wrong.slice(0, 5)) {
  console.log(`${request}\n  ${what}: ${got}\n  right: ${expected}   (${source})`);
}
const list = Object.entries(sources).sort((a, b) => b[1] - a[1]);
for (const [name, count] of list) console.log(`${count}`.padStart(5), name);
const official = list.filter(([name]) => name.includes(".")).reduce((sum, [, count]) => sum + count, 0);
console.log(`${official} numbers from documents, ${lines.length - unsure - official} of our own`);
console.log(`${unsure} answered "not certain", not counted as cases`);
if (spoil) console.log(`${changed} replies were spoiled on purpose`);
console.log(`${lines.length - unsure} cases, ${wrong.length} wrong`);
process.exit(wrong.length || !lines.length ? 1 : 0);
