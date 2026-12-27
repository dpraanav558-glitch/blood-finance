// Proof for depreciation schedules and for the check of sums.
//
// Claim 1: every row of a schedule is right, the charges add up to cost less residual value exactly, and the last
// row ends at the residual value. Claim 2: the check of a sum gives the right verdict, difference and allowance for
// rounding, every idea about a cause really makes the sum fit, and a mistake made on purpose is among the ideas.
//
// The right value: all numbers are whole millionths (BigInt), so nothing gets lost. The schedule is worked out again
// year after year, each charge rounded once. Sums follow XBRL Calculations 1.1: a rounded number stands for a range,
// half of its unit to both sides, and a sum is fine when the range of the parts and the range of the total touch.
//
//   node sums.mjs            the same cases for everybody
//   node sums.mjs 7          other cases, with 7 or any other number
//   node sums.mjs --spoil    changes every 50th reply of the library a little: all of these must be found
import { call } from "./lab.mjs";

const spoil = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 2026) % 2147483646 + 1;
/** A whole number from 0 up to n - 1. */
const below = (n) => { state = state * 48271 % 2147483647; return state % n; };
const pick = (list) => list[below(list.length)];

const ONE = 1000000n;
/** The text of a number as millionths, and back. */
const read = (text) => {
  const [, minus, whole, part = ""] = /^(-?)(\d+)(?:\.(\d{1,6}))?$/.exec(text);
  const n = BigInt(whole + part.padEnd(6, "0"));
  return minus ? -n : n;
};
const write = (n) => {
  const digits = String(n < 0n ? -n : n).padStart(7, "0");
  return ((n < 0n ? "-" : "") + digits.slice(0, -6) + "." + digits.slice(-6)).replace(/\.?0+$/, "");
};
/** A number up to `most` with up to `places` places. */
const some = (most, places) => BigInt(below(most * 10 ** places + 1)) * 10n ** BigInt(6 - places);

let cases = 0, wrong = 0, spoiled = 0, missed = 0;
/** The same text with one digit changed. */
const change = (text) => {
  const at = pick([...text.matchAll(/\d/g)]).index;
  return text.slice(0, at) + (Number(text[at]) + 1) % 10 + text.slice(at + 1);
};
/** Sends the request. `spoilIt` changes the reply a little; `faultOf` says what is wrong with it, or "". */
function test(request, spoilIt, faultOf) {
  const reply = call(request), now = spoil && cases % 50 === 49 && !reply.error && !reply.trap;
  cases += 1;
  if (now) { spoilIt(reply); spoiled += 1; }
  const fault = reply.error || reply.trap || faultOf(reply);
  if (now && !fault) missed += 1;
  if (fault) wrong += 1;
  if (fault && wrong <= 5) console.log(`wrong: ${request}\n  ${fault}`);
}
const versus = (what, found, right) => (found === right ? "" : `${what}: reply ${found}, right ${right}`);

/** top / bottom, not below 0, rounded to a whole number of `step`. The ways are the letters of the requests. */
function rounded(top, bottom, step, how) {
  const all = bottom * step, whole = top / all, rest = top % all, twice = 2n * rest;
  const up = { e: twice > all || (twice === all && whole % 2n === 1n), h: twice >= all, z: twice > all,
    t: false, f: false, a: rest > 0n, c: rest > 0n }[how];
  return (up ? whole + 1n : whole) * step;
}
/** The years of an asset as [year, opening, charge, closing]. After a short first year there is one year more. */
function schedule(cost, residual, percent, life, days, yearDays, step, how) {
  const rows = [], years = days < yearDays ? life + 1 : life;
  for (let year = 1, value = cost; year <= years; year += 1) {
    const [top, bottom] = percent ? [value * percent, 100n * ONE] : [cost - residual, BigInt(life)];
    const [part, whole] = year === 1 ? [BigInt(days), BigInt(yearDays)] : [1n, 1n], left = value - residual;
    const full = rounded(top * part, bottom * whole, step, how), charge = year === years || full > left ? left : full;
    rows.push([year, value, charge, value - charge]);
    value -= charge;
  }
  return rows;
}
let rowsSeen = 0;
for (let i = 0; i < 20000; i += 1) {
  const places = pick([0, 1, 2, 2, 2, 3]), how = pick([..."ehztacf"]), life = pick([1, 2, 3, 5, 8, 10, 15, 40]);
  const cost = ONE + some(...pick([[50, 0], [1000, 2], [100000, 2], [100000000, 1]])), year = pick([360, 365, 366]);
  const residual = pick([0n, cost, rounded(cost, 20n, 10000n, "h"), some(Number(cost / ONE), 0)]);
  const percent = i % 2 ? null : pick([...["15", "40", "63.16", "99.99"].map(read), some(98, 2) + 10000n]);
  const days = pick([year, 1, 1 + below(year)]), rate = percent ? `|${write(percent)}` : "";
  const right = schedule(cost, residual, percent, life, days, year, 10n ** BigInt(6 - places), how);
  const asset = `${write(cost)}|${write(residual)}${rate}|${life}|${days}/${year}|${places}${how}`;
  const spoilRow = ({ rows }) => { const row = pick(rows), at = 1 + below(3); row[at] = change(row[at]); };
  test(`P|${percent ? "written_down" : "straight_line"}|${asset}`, spoilRow, ({ rows }) => {
    const found = rows.map(([year, ...amounts]) => [year, ...amounts.map(read)]);
    const line = (row) => row && [row[0], ...row.slice(1).map(write)].join(" ");
    rowsSeen += rows.length;
    const bad = right.findIndex((row, k) => line(found[k]) !== line(row));
    if (bad >= 0) return versus("year", line(found[bad]), line(right[bad]));
    return versus("number of years", rows.length, right.length) || versus("end", found.at(-1)[3], residual)
      || versus("sum of the charges", found.reduce((sum, row) => sum + row[2], 0n), cost - residual);
  });
}
console.log(`depreciation: 20000 schedules, ${rowsSeen} rows`);

/** The number with two neighbouring digits swapped, or null when that gives no other number of the same length. */
function swap(n, at) {
  const digits = [...write(n)], [a, b] = [...digits.keys()].filter((k) => /\d/.test(digits[k])).slice(at);
  if (b === undefined) return null;
  [digits[a], digits[b]] = [digits[b], digits[a]];
  const other = read(digits.join(""));
  return other === n || write(other).length !== digits.length ? null : other;
}
const AMOUNT = /^(.+) \((-?[\d.]+)\) (.+)$/, OTHER = /^could be (-?[\d.]+), with (.+)$/;
/** What an idea says: which number, what stands there, what should stand there, and whether that is a small mistake. */
function understand(idea) {
  if (!AMOUNT.test(idea)) return {};
  const [, name, was, says] = AMOUNT.exec(idea), a = read(was);
  if (says === "is counted, but the total could be without it") return { name, a, b: 0n, small: a !== 0n };
  if (says === "could have the wrong sign") return { name, a, b: -a, small: a !== 0n };
  const [, instead, how] = OTHER.exec(says) ?? ["", "0"], b = read(instead), tenfold = a === 10n * b || b === 10n * a;
  const wholes = a % ONE === 0n && b % ONE === 0n, small = {
    "a digit more or less": tenfold && wholes, "the point in another place": tenfold && !wholes,
    "two digits swapped": [...was].some((_, at) => swap(a, at) === b) }[how];
  return { name, a, b, small };
}
const words = ["rent", "wages", "power", "tax", "repairs", "travel", "paper", "phone", "water", "fees"];
const kinds = ["right", "rounded", "touching", "just apart", "chance", // and five mistakes:
  "left out", "wrong sign", "tenfold", "a tenth", "swapped"];
const units = ["1000", "100", "1", "0.5", "0.01", "0"].map(read), seen = { adds: 0, rounding: 0, wrong: 0 };
let ideas = 0, planted = 0;
for (let i = 0; i < 32000; i += 1) {
  const named = below(3) > 0, kind = kinds[i % 10], places = pick([0, 0, 1, 2, 3]), most = pick([99, 9999, 900000]);
  const same = pick(units), unitOf = () => (named ? pick([...units, 0n, 0n, 0n]) : same);
  let parts = Array.from({ length: 1 + below(10) }, (_, k) => ({
    name: named ? words[k] : `part ${k + 1}`, unit: unitOf(), value: some(most, places) * (below(4) ? 1n : -1n) }));
  const add = (list) => list.reduce((sum, x) => sum + x, 0n);
  const total = { name: named ? "total" : "the total", unit: unitOf() };
  // Real numbers that were rounded one by one, as in a report: the total was rounded from the real sum.
  const toUnit = (n, unit) => (unit === 0n ? n : n < 0n ? -rounded(-n, 1n, unit, "h") : rounded(n, 1n, unit, "h"));
  const real = add(parts.map((part) => part.value));
  if (kind === "rounded") parts = parts.map((part) => ({ ...part, value: toUnit(part.value, part.unit) }));
  const sum = add(parts.map((part) => part.value)), allowed = add([...parts, total].map((x) => x.unit)) / 2n;
  // Mistakes made on purpose: the number `bad` stands there, and the total was made with `other` in its place.
  const side = pick([1n, -1n]), bad = pick(parts), other = { "left out": 0n, "wrong sign": -bad.value,
    tenfold: 10n * bad.value, "a tenth": bad.value / 10n, swapped: swap(bad.value, below(4)) }[kind] ?? bad.value;
  total.value = { rounded: toUnit(real, total.unit), touching: sum + side * allowed,
    "just apart": sum + side * (allowed + 1000n), chance: sum + side * some(most, places),
  }[kind] ?? sum - bad.value + other;
  // The ranges of XBRL: both ends count.
  const low = add(parts.map((x) => x.value - x.unit / 2n)), high = add(parts.map((x) => x.value + x.unit / 2n));
  const touch = low <= total.value + total.unit / 2n && total.value - total.unit / 2n <= high;
  const verdict = sum === total.value ? "adds" : touch ? "rounding" : "wrong";
  const show = (x) => `${x.name}=${write(x.value)}=${write(x.unit)}`;
  const request = named ? `P|named|${parts.map(show).join(";")}|${show(total)}`
    : `P|adds_up|${parts.map((x) => write(x.value)).join(" ")}|${write(total.value)}|${write(same)}`;
  seen[verdict] += 1;
  test(request, ({ json }) => {
    const what = pick(["verdict", "difference", "allowance", "idea"]), at = below(json.could_be.length || 1);
    if (what === "difference") json.difference = change(json.difference);
    else if (what === "allowance") json.steps[3].value = change(json.steps[3].value);
    else if (what === "idea" && json.could_be.length) json.could_be[at] = json.could_be[at].replace(/\(.+$/, change);
    else json.verdict = json.verdict === "wrong" ? "rounding" : "wrong";
  }, ({ json }) => {
    const list = json.could_be.map(understand);
    ideas += list.length;
    for (const [k, { name, a, b, small }] of list.entries()) {
      const at = [...parts, total].find((x) => x.name === name);
      const fits = at === total ? b === sum : sum - a + b === total.value;
      if (at?.value !== a || !fits) return `does not make the sum fit: ${json.could_be[k]}`;
      if (!small) return `says something else than its numbers: ${json.could_be[k]}`;
    }
    if (verdict !== "wrong" && list.length) return "an idea about a cause, but nothing is wrong";
    if (verdict === "wrong" && other !== bad.value) {
      planted += 1;
      const found = list.some((idea) => idea.name === bad.name && idea.b === other);
      if (!found) return `no idea says that ${bad.name} should be ${write(other)}`;
    }
    return versus("verdict", json.verdict, verdict)
      || versus("difference", write(read(json.difference)), write(total.value - sum))
      || versus("allowance", write(read(json.steps[3].value)), write(allowed));
  });
}
console.log(`sums: ${seen.adds} add up, ${seen.rounding} differ by rounding only, ${seen.wrong} are wrong`);
console.log(`causes: ${ideas} ideas put into practice, ${planted} mistakes made on purpose looked for among them`);

if (spoil) console.log(`${spoiled} replies changed on purpose, ${spoiled - missed} of them found`);
console.log(`${cases} cases, ${wrong} wrong`);
process.exit(wrong ? 1 : 0);
