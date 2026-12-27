// Claim: a lease in the books of the lessee (IFRS 16, Ind AS 116) and its changes are right to the last digit: the
// liability, the right-of-use asset, every row, the years, and the table as it is printed.
//
// How the right values are worked out, with whole numbers (BigInt) only:
//   liability   the payments that are not made yet, each divided by growth^k, as one fraction. It is rounded once. The
//               growth is 1 + rate / periods, or the root of the yearly growth with 60 decimals.
//   asset       the liability, what is paid by the first day, and costs, less incentives.
//   rows        interest on what is owed, rounded. The last interest is what the payments leave, so the end is exactly 0.
//               The asset loses the same amount in every period, and the last one takes the rest.
//   changes     the liability is worked out again, and the difference goes to the asset. When the asset would fall
//               below 0, the rest is profit.
//   tables      the rows of a year are put together, and each cell is rounded on its own, half up.
// The liability at the end, the asset at the end, and liability + interest - payments must all be 0.
//
//   node leases.mjs             the same leases for everybody
//   node leases.mjs 7           other leases
//   node leases.mjs --spoil     changes a digit or a word in every 50th reply, and must find all of these
import { call } from "./lab.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];

/** A whole number with `places` places as text: write(12345n, 2) is "123.45". And back: read("123.4", 2) is 12340n. */
const write = (x, places) => {
  const digits = String(x < 0n ? -x : x).padStart(places + 1, "0"), at = digits.length - places;
  return (x < 0n ? "-" : "") + digits.slice(0, at) + (places ? `.${digits.slice(at)}` : "");
};
const read = (text, places) => {
  const [whole, part = ""] = text.replace("-", "").split(".");
  if (/[1-9]/.test(part.slice(places))) return `${text} has too many places`;
  const x = BigInt(whole + part.slice(0, places).padEnd(places, "0"));
  return text.startsWith("-") ? -x : x;
};
const size = (x) => (x < 0n ? -x : x);
const WAYS = [..."ehztacf"]; // half to even, half up, half down, cut off, away from 0, up, down
/** top / bottom as a whole number. The bottom is above 0. */
function round(top, bottom, way) {
  const minus = top < 0n, whole = size(top) / bottom, rest = size(top) % bottom, twice = 2n * rest;
  const up = { e: twice > bottom || twice === bottom && whole % 2n === 1n, h: twice >= bottom, z: twice > bottom, t: false,
    a: rest > 0n, c: rest > 0n && !minus, f: rest > 0n && minus }[way];
  const out = up ? whole + 1n : whole;
  return minus ? -out : out;
}

const A_YEAR = { week: 52, fortnight: 26, month: 12, quarter: 4, "half-year": 2, year: 1 }, FINE = 10n ** 60n;
/** The largest whole number whose n-th power is not above x. */
function root(x, n) {
  const power = BigInt(n);
  let guess = 1n << BigInt(Math.ceil(x.toString(2).length / n));
  for (;;) {
    const next = ((power - 1n) * guess + x / guess ** (power - 1n)) / power;
    if (next >= guess) return guess;
    guess = next;
  }
}
/** The rate for a period as [top, bottom]. `percent` has two places. */
function rateOf(percent, every, split) {
  const times = A_YEAR[every];
  if (split === "divided" || times === 1) return [percent, BigInt(10000 * times)];
  return [root((10000n + percent) * FINE ** BigInt(times) / 10000n, times) - FINE, FINE];
}
/** What the payments are worth `late` periods before the first one, rounded. */
function worth(payments, [top, bottom], late, way) {
  const growth = top + bottom, n = payments.length;
  let sum = 0n, over = 1n; // Horner's way with one common bottom: sum / over
  for (let k = n - 1; k >= 0; k -= 1) {
    sum += payments[k] * over;
    if (k > 0 || late) [sum, over] = [sum * bottom, over * growth];
  }
  return round(sum, over, way);
}
const tooRough = { refused: "the table would not end close to 0" };
/** All rows from number `number` on. With `firstPaid` the first payment was made on the first day. */
function rowsOf({ payments, when, rate, life, way, unit }, liability, asset, number, firstPaid) {
  const n = payments.length, charge = round(asset, BigInt(life), way), rows = [];
  let owed = liability, left = asset;
  for (let k = 0; k < Math.max(n, life); k += 1) {
    const paid = k >= n || k === 0 && firstPaid ? 0n : payments[k], base = when === "end" ? owed : owed - paid;
    // The last interest is what is still missing to the last payment.
    const ends = when === "end" ? n - 1 : n - 2;
    const interest = k > ends ? 0n : k < ends ? round(base * rate[0], rate[1], way) : payments[n - 1] - base;
    // It may differ from the interest that was worked out by 1 and a hundredth of the last payment, and not by more.
    if (k === ends && size(interest * rate[1] - base * rate[0]) * 100n > (100n * unit + payments[n - 1]) * rate[1]) return tooRough;
    const closing = base + interest - (when === "end" ? paid : 0n), off = k + 1 >= life || charge > left ? left : charge;
    left -= off;
    rows.push({ number: number + k, opening: owed, paid, interest, closing, written_off: off, asset: left });
    owed = closing;
  }
  if (owed !== 0n || left !== 0n) throw new Error("the table in this file does not end at 0");
  return rows;
}
function lease(o) {
  const { payments, when, firstDay: [before, incentives, costs, restoring], rate, way } = o;
  const open = when === "end" ? payments : payments.slice(1), liability = worth(open, rate, true, way);
  const asset = liability + (when === "end" ? 0n : payments[0]) + before + costs + restoring - incentives;
  if (asset < 0n) return { refused: "the asset would be below 0" };
  const rows = rowsOf(o, liability, asset, 1, when === "beginning");
  return rows.refused ? rows : { ...o, liability, asset, change: 0n, gain: 0n, rows, open };
}
/** The same lease after a change at the end of period `after`. */
function changed(old, after, more) {
  const o = { ...old, ...more }, liability = worth(o.payments, o.rate, o.when === "end", o.way);
  const last = old.rows.find((row) => row.number === after), change = liability - last.closing, raw = last.asset + change;
  const asset = raw < 0n ? 0n : raw, rows = rowsOf(o, liability, asset, after + 1, false);
  return rows.refused ? rows : { ...o, liability, asset, change, gain: asset - raw, rows, open: o.payments };
}

const PARTS = ["opening", "paid", "interest", "closing", "written_off", "asset"];
function years({ rows, every }) {
  const out = [];
  for (const row of rows) {
    const number = Math.ceil(row.number / A_YEAR[every]), year = out.at(-1);
    if (year?.number !== number) { out.push({ ...row, number }); continue; }
    for (const name of ["paid", "interest", "written_off"]) year[name] += row[name];
    [year.closing, year.asset] = [row.closing, row.asset];
  }
  return out;
}
const line = (row) => `${row.number}: ${PARTS.map((name) => row[name]).join(" ")}`;
/** The lease as lines of text: the sums, all rows, the years, and the cells of the printed table. */
function lines(its, places, shown) {
  const cell = (x) => (shown >= places ? write(x * 10n ** BigInt(shown - places), shown) : write(round(x, 10n ** BigInt(places - shown), "h"), shown));
  const byYear = years(its), sum = (name) => its.rows.reduce((all, row) => all + row[name], 0n);
  if (its.liability + sum("interest") !== its.open.reduce((all, x) => all + x, 0n)) throw new Error("the interest in this file is wrong");
  return [`liability ${its.liability}, asset ${its.asset}, change ${its.change}, gain ${its.gain}`, ...its.rows.map(line),
    ...byYear.map((year) => `year ${line(year)}`), ...byYear.map((year) => [year.number, ...PARTS.map((name) => cell(year[name]))].join(" ")),
    ["total", cell(sum("paid")), cell(sum("interest")), cell(its.asset)].join(" ")];
}
/** The same lines from a reply of the library. */
function itsLines({ json, years, table }, places) {
  const row = (r) => line({ number: r.number, ...Object.fromEntries(PARTS.map((name) => [name, read(r[name], places)])) });
  const cells = table.split("\n").filter((words) => /^ *(\d+|total) /.test(words) && !words.includes("payment")).map((words) => words.trim().split(/ +/).join(" "));
  return [["liability", "asset", "change", "gain"].map((name) => `${name} ${read(json[name], places)}`).join(", "), ...json.rows.map(row),
    ...years.map(([number, ...rest]) => `year ${row({ number, ...Object.fromEntries(PARTS.map((name, i) => [name, rest[i]])) })}`), ...cells];
}

const cases = {};
let total = 0, wrong = 0, spoiled = 0, found = 0;
/** Sends a request and compares lines of text. `right` can also be { refused: "words that the reason must have" }. */
function check(kind, request, right, take) {
  const reply = call(request), failed = reply.error ?? reply.trap;
  const wanted = right.refused ? [right.refused] : right;
  const got = failed ? [right.refused && failed.includes(right.refused) ? right.refused : failed]
    : right.refused ? ["it was not refused"] : take(reply);
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  const spoil = SPOIL && total % 50 === 0;
  if (spoil) {
    const which = total / 50 % got.length; // the last digit of some line, or a word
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

/** A lease from numbers as they are written, with paise, and its request. */
function make(payments, percent, every, when, { split = "divided", firstDay = [0n, 0n, 0n, 0n], life = payments.length, places = 2, way = "h" } = {}) {
  const o = { payments, every, when, split, firstDay, life, places, way, unit: 10n ** BigInt(places), rate: rateOf(percent, every, split) };
  const list = (all) => all.map((x) => write(x, places)).join(" ");
  o.words = `${list(payments)}|${write(percent, 2)}|${every}|${when}|${split}|${list(firstDay)}|${life}|${places}${way}`;
  return o;
}
const compare = (kind, request, right, shown) => check(kind, `${request}|${shown}`, right.refused ? right : lines(right, right.places, shown),
  (reply) => itsLines(reply, right.places));

// The examples of IFRS 16 (www.ifrs.org, "IFRS 16 Illustrative Examples") and one of the British tax office, HMRC
// (gov.uk/hmrc-internal-manuals/business-leasing-manual/blm18000). The standard rounds for display only.
const rupees = (n, x) => Array(n).fill(BigInt(x) * 100n), whole = (x) => String(round(x, 100n, "h"));
const printed = (kind, right, request, list) => {
  const mine = list.map(([row, name]) => whole(row === null ? right[name] : right.rows[row][name]));
  // One unit is allowed where the standard took differences between numbers that were rounded before.
  list.forEach(([, name, x, spare = 0], i) => { if (Math.abs(Number(mine[i]) - x) > spare) throw new Error(`${kind}, ${name}: this file gives ${mine[i]}, and ${x} is printed`); });
  check("published examples", `${request}|0`, mine, ({ json }) =>
    list.map(([row, name]) => whole(read(row === null ? json[name] : json.rows[row][name], 2))));
};
const example13 = lease(make(rupees(10, 50000), 500n, "year", "beginning", { firstDay: [0n, 500000n, 2000000n, 0n] }));
const openings = [355391, 373161, 339319, 303785, 266474, 227297], interests = [17770, 16158, 14466, 12689, 10823, 8865];
printed("example 13", example13, `P|lease|${example13.words}`, [[null, "liability", 355391], [null, "asset", 420391], [0, "written_off", 42039],
  // Interest of year 5 is 10,823.7: the standard prints 10,823, and the next opening follows from it.
  ...openings.map((x, i) => [i, "opening", x, i === 5 ? 1 : 0]), ...interests.map((x, i) => [i, "interest", x, i === 4 ? 1 : 0])]);
const longer = changed(example13, 6, { payments: [...rupees(4, 50000), ...rupees(5, 55000)], rate: rateOf(600n, "year", "divided"), life: 9 });
printed("example 13, longer", longer, `P|lease_change|${example13.words}|6|${"50000 ".repeat(4)}${"55000 ".repeat(5).trim()}|longer 6|9`,
  [[null, "liability", 378174], [null, "change", 192012, 1],
    ...[378174, 347864, 315736, 281680, 245581, 202016, 155837, 106887, 55000].map((x, i) => [i, "opening", x]),
    ...[19690, 17872, 15944, 13901, 11435, 8821, 6050, 3113, 0].map((x, i) => [i, "interest", x])]);
const example14 = lease(make(rupees(10, 50000), 500n, "year", "beginning"));
printed("example 14A", changed(example14, 2, { payments: rupees(8, 54000), life: 8 }),
  `P|lease_change|${example14.words}|2|${"54000 ".repeat(8).trim()}|index|8`, [[null, "liability", 366464], [null, "change", 27145, 1]]);
const at6 = lease(make(rupees(10, 100000), 600n, "year", "end")), new7 = rateOf(700n, "year", "divided");
printed("example 16", changed(at6, 6, { payments: rupees(8, 100000), rate: new7, life: 8 }),
  `P|lease_change|${at6.words}|6|${"100000 ".repeat(8).trim()}|longer 7|8`, [[null, "liability", 597130], [null, "change", 250619, 1]]);
printed("example 19", changed(at6, 5, { payments: rupees(5, 95000), rate: new7, life: 5 }),
  `P|lease_change|${at6.words}|5|${"95000 ".repeat(5).trim()}|payment 7|5`, [[null, "liability", 389519], [null, "change", -31717, 1]]);
const tax = lease(make(rupees(10, 100000), 500n, "year", "beginning"));
printed("HMRC", tax, `P|lease|${tax.words}`, [[null, "liability", 710782],
  // The balance after year 7 is left out: the page was not read clearly there.
  ...[746321, 678637, 607569, 532948, 454595, 372325, null, 195238, 100000].flatMap((x, i) => (x ? [[i, "closing", x]] : []))]);

for (let i = 0; i < 2200; i += 1) {
  const every = one(Object.keys(A_YEAR)), when = one(["end", "beginning"]), split = one(["divided", "divided", "root"]);
  const n = one([1, 2, pick(1, 14), pick(1, 14), pick(1, 60)]), places = one([2, 2, 2, 0, 3]), way = pick(0, 1) ? "h" : WAYS[i % 7];
  const amount = () => BigInt(pick(1, 5000000)), flat = amount(), even = pick(0, 1);
  const payments = Array.from({ length: n }, (_, k) => (even ? flat : k < n - 1 && pick(0, 19) === 0 ? 0n : amount()));
  const percent = one([0n, BigInt(pick(1, 3000)), BigInt(pick(1, 3000)), BigInt(pick(1, 30)) * 100n]);
  const firstDay = Array.from({ length: 4 }, () => one([0n, BigInt(pick(0, 300000))]));
  if (i % 40 === 0) firstDay[1] = 10n ** 10n; // incentives that are larger than everything else
  const o = make(payments, percent, every, when, { split, firstDay, life: one([n, n, pick(1, n + 6)]), places, way });
  const right = lease(o), shown = pick(0, 3);
  compare(right.refused ? "leases to refuse" : "leases", `P|lease|${o.words}`, right, shown);
  if (right.refused || n < 2) continue;

  // A change, and sometimes a second one for the changed lease.
  let old = right, first = 1, request = `P|lease_change|${o.words}`;
  for (let turn = 0; turn < 2; turn += 1) {
    const count = old.payments.length;
    if (count < 2 || turn && pick(0, 2)) break;
    const after = first + pick(0, count - 2), left = first + count - 1 - after, how = one(["index", "payment", "longer"]);
    const many = how === "longer" ? left + pick(1, 6) : left, next = BigInt(pick(0, 3000)), life = one([many, many, pick(1, many + 4)]);
    const paid = Array.from({ length: many }, () => (pick(0, 9) ? amount() : BigInt(pick(1, 5000)))); // some are so small that the asset falls to 0
    const now = changed(old, after, { payments: paid, life, rate: how === "index" ? old.rate : rateOf(next, every, split) });
    request += `|${after}|${paid.map((x) => write(x, places)).join(" ")}|${how === "index" ? how : `${how} ${write(next, 2)}`}|${life}`;
    compare(now.refused ? "leases to refuse" : turn ? "changed leases that change again" : now.gain ? "changes with a profit" : "changed leases", request, now, shown);
    if (now.refused) break;
    [old, first] = [now, after + 1];
  }
}
// A payment with more decimals than the rounding cannot stand in the table, so it is refused.
for (let i = 0; i < 200; i += 1) {
  const places = pick(0, 3), good = () => write(BigInt(pick(1, 5000000)), places), n = pick(1, 6), bad = pick(0, n - 1);
  const payments = Array.from({ length: n }, (_, k) => (k === bad ? write(BigInt(pick(1, 500000)) * 10n + BigInt(pick(1, 9)), places + 1) : good()));
  check("payments with too many decimals", `P|lease|${payments.join(" ")}|${pick(0, 30)}|year|${one(["end", "beginning"])}|divided|0 0 0 0|${n}|${places}${WAYS[i % 7]}|0`,
    { refused: "more decimals than the rounding" });
}
for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(34), String(n).padStart(6));
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong ? 1 : 0);
