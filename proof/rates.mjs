// Claim: when `irr` gives a certain answer, its list of rates of return is right and complete.
//
// How the right answer is worked out: a list of amounts is a polynomial in the growth (1 + rate). Sturm's theorem tells
// how many different zeros a polynomial has below any point. Here it runs on whole numbers (BigInt), so nothing is
// rounded and nothing is guessed. Every certain answer has to pass three questions:
//   1. How many rates above -100% are there? It must list exactly as many, with the word that fits.
//   2. Where are they? The first, second, ... right rate must lie within half a unit of the last place of the first,
//      second, ... rate in the workings. Those have eight places, and one less for every ten times more growth. A rate in
//      the middle between two such numbers has one place more, and then it must be right to that one.
//   3. Is a rate called exact? Then the amounts must be worth exactly 0 there.
// "Not certain" is an answer too. Those are counted and shown, but they are not judged and not called right.
// Rates above a million million percent are answered with "not certain".
//
//   node rates.mjs             the same lists for everybody
//   node rates.mjs 7           other lists
//   node rates.mjs --spoil     changes every 50th certain answer a little, and must find all of these
import { call } from "./lab.mjs";

const SPOIL = process.argv.includes("--spoil"), LISTS = 400;
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const some = (low, high, make) => Array.from({ length: pick(low, high) }, (_, i) => make(i));

// Polynomials with whole numbers. The highest power stands first, and so does the first amount.
const size = (x) => (x < 0n ? -x : x);
const times = (a, b) => [...a, ...b.slice(1)].map((_, n) => a.reduce((sum, x, i) => sum + x * (b[n - i] ?? 0n), 0n));
/** Divides all numbers by what they have in common. The signs stay. */
const slim = (p) => {
  let common = 0n;
  for (const x of p) for (let rest = size(x); rest; ) [common, rest] = [rest, common % rest];
  return p.map((x) => x / common);
};
/** What is left when `a` is divided by `b`, times some number above 0. */
const remainder = (a, b) => {
  if (a[0] === 0n) return remainder(a.slice(1), b);
  if (a.length < b.length) return a;
  const top = b[0] < 0n ? -a[0] : a[0];
  return remainder(a.map((x, i) => x * size(b[0]) - (b[i] ?? 0n) * top), b);
};
/** Sturm's chain: the polynomial, its slope, and from there on minus the remainder of the last two. */
const sturm = (p) => {
  if (p.length < 2) return [p]; // a single amount is never worth 0
  const chain = [slim(p), slim(p.slice(0, -1).map((x, i) => x * BigInt(p.length - 1 - i)))];
  for (let left; (left = remainder(chain.at(-2), chain.at(-1))).length; ) chain.push(slim(left.map((x) => -x)));
  return chain;
};

// A percentage is a whole number of tiny units, so that every point is exact. ALL is 100%.
const PERCENT = 10n ** 20n, ALL = 100n * PERCENT;
const read = (text) => { const [a, b = ""] = text.replace("%", "").split("."); return BigInt(a + b.padEnd(20, "0")); };
const write = (x) => `${x < 0n ? "-" : ""}${size(x) / PERCENT}.${String(size(x) % PERCENT).padStart(20, "0")}`
  .replace(/\.?0+$/, "");
/** The polynomial at a growth of 100% + `percent`, times a number above 0. */
const valueAt = (p, percent) =>
  p.reduce(([sum, scale], x) => [sum * (ALL + percent) + x * scale, scale * ALL], [0n, 1n])[0];
const changes = (row) => row.filter((x) => x).filter((x, i, all) => i && x > 0n !== all[i - 1] > 0n).length;
/** How many different rates there are above -100%: all of them, or only those up to `percent`. */
const countAll = (chain) => changes(chain.map((p) => p.at(-1))) - changes(chain.map((p) => p[0]));
const countUpTo = (chain, percent) =>
  (percent <= -ALL ? 0 : changes(chain.map((p) => p.at(-1))) - changes(chain.map((p) => valueAt(p, percent))));

/** Half a unit of the last place of a printed rate. */
const halfUnit = (shown) => {
  const digits = String((read(shown) + ALL) / PERCENT).length, printed = shown.replace("%", "").split(".")[1] ?? "";
  return PERCENT / 10n ** BigInt(Math.max(digits <= 3 ? 8 : 11 - digits, printed.length, 0)) / 2n;
};
const isRight = (chain, { answer, rates }) => {
  const count = countAll(chain);
  if (rates.length !== count || answer !== (["none", "one"][count] ?? "several")) return false;
  return rates.every(({ shown, exact }, i) => {
    const rate = read(shown), half = halfUnit(shown) + 1n;
    if (exact && valueAt(chain[0], rate) !== 0n) return false;
    return countUpTo(chain, rate - half) <= i && countUpTo(chain, rate + half) > i;
  });
};
/** All rates by halving, to print them next to a wrong answer. */
const rightRates = (chain) => Array.from({ length: countAll(chain) }, (_, i) => {
  let low = -ALL, high = ALL, half;
  while (countUpTo(chain, high) <= i) high *= 2n;
  while (high - low > 10n ** 7n) if (countUpTo(chain, half = (low + high) / 2n) > i) high = half; else low = half;
  return `${write(high / 10n ** 8n * 10n ** 8n)}%`;
}).join(" and ") || "no rate";
/** A small fault on purpose: the wrong word, a rate too few, or one unit more in the last place. */
const spoil = ({ answer, rates }, turn) => {
  if (!rates.length || turn % 3 === 0) return { answer: answer === "one" ? "several" : "one", rates };
  if (turn % 3 === 1) return { answer, rates: rates.slice(1) };
  const { shown } = rates[0];
  return { answer, rates: [{ shown: `${write(read(shown) + 2n * halfUnit(shown))}%` }, ...rates.slice(1)] };
};

// The lists of amounts, in whole paise. The first five kinds are ordinary, the others are meant to be nasty.
const factor = (low, high) => [BigInt(pick(low, high)), BigInt(-pick(low, high))];
/** Multiplies the factors, puts zeros behind all numbers or not, and moves up to two of them by a hair. */
const moved = (...factors) => {
  const p = factors.reduce(times), room = 26 - Math.max(...p.map((x) => String(size(x)).length));
  const zeros = 10n ** BigInt(pick(0, 1) * pick(0, Math.max(0, room))), out = p.map((x) => x * zeros);
  for (let k = pick(0, 2); k > 0; k -= 1) out[pick(0, p.length - 1)] += BigInt(pick(-3, 3));
  return out;
};
const KINDS = {
  "pay once": () => [-pick(1e5, 5e8), ...some(1, 16, () => pick(0, 4e7))],
  "a loan": () => { const due = pick(1e4, 1e7); return [due * pick(5, 30), ...some(6, 36, () => -due)]; },
  "monthly savings": () => { const due = pick(1e4, 5e6); return [...some(6, 24, () => -due), due * pick(5, 60)]; },
  "money in and out": () => [-pick(1e5, 5e8), ...some(2, 10, () => pick(-1e8, 2e8))],
  "small amounts": () => [-pick(1, 200), ...some(1, 7, () => pick(-200, 200))],
  "rates close together": () => {
    const low = 10 ** pick(2, 5), high = pick(5, 30) * low / 10; // the growth is high / low, or a little more
    return moved(factor(1, 9), ...some(2, 4, () => [BigInt(low), BigInt(-high - pick(0, 3))]));
  },
  "a double rate": () => { const f = factor(1, 300); return moved(f, f, ...some(0, 4, () => factor(1, 40))); },
  "a triple rate": () => { const f = factor(1, 60); return moved(f, f, f, ...some(0, 3, () => factor(1, 9))); },
  "many changes of sign": () => some(8, 18, (i) => pick(1, 10 ** pick(1, 9)) * (i % 2 ? 1 : -1)),
  "huge next to tiny amounts": () => some(3, 9, () => BigInt((pick(0, 1) * 2 - 1) * pick(1, 99)) * 10n ** BigInt(pick(0, 22))),
  "heavy losses and gains": () => moved(...some(1, 3, () => [BigInt(10 ** pick(1, 5)), BigInt(-pick(1, 99))]),
    ...some(1, 2, () => [BigInt(pick(1, 99)), BigInt(-(10 ** pick(1, 5)))])),
  // Nine places with a 5 at the end, exactly or a hair off. Eight places cannot say on which side such a rate lies.
  "between two roundings": () => {
    const zeros = 10n ** BigInt(pick(0, 11)), ninth = 10n ** 11n + BigInt(pick(-9e9, 79e9)) * 10n + BigInt(pick(0, 3) ? 5 : pick(0, 9));
    const p = times([10n ** 11n * zeros, -ninth * zeros], pick(0, 1) ? [1n] : factor(1, 9));
    p[p.length - 1] += BigInt(pick(-1, 1));
    return p;
  },
};
let count = 0, unsure = 0, wrong = 0, spoiled = 0, found = 0;
const table = ["amounts                       one  several     none  unsure*    wrong"], printed = [];
for (const [kind, make] of Object.entries(KINDS)) {
  const seen = { one: 0, several: 0, none: 0, unsure: 0, wrong: 0 };
  for (let n = 0; n < LISTS; n += 1) {
    const amounts = make().map(BigInt), request = `P|irr|${amounts.map((x) => write(x * PERCENT / 100n)).join(" ")}`;
    const { json, error, trap } = call(request), steps = json?.steps.filter((step) => step.name === "rate") ?? [];
    if (json) seen[json.answer] += 1;
    if (json?.answer === "unsure") { unsure += 1; continue; }
    let reply = { answer: json?.answer ?? error ?? trap,
      rates: steps.map(({ shown, note }) => ({ shown, exact: note === "this rate is exact" })) };
    printed.push(...reply.rates.map(({ shown }) => Number.parseFloat(shown)));
    count += 1;
    const bad = SPOIL && count % 50 === 0;
    if (bad) { reply = spoil(reply, count / 50); spoiled += 1; }
    while (amounts[0] === 0n) amounts.shift(); // zeros at the ends change no rate
    while (amounts.at(-1) === 0n) amounts.pop();
    const chain = sturm(amounts);
    if (isRight(chain, reply)) continue;
    wrong += 1;
    seen.wrong += 1;
    found += bad;
    if (wrong <= 5) console.log(`WRONG   ${request}\n  reply  ${JSON.stringify(reply)}\n  right  ${rightRates(chain)}`);
  }
  table.push(kind.padEnd(24) + Object.values(seen).map((n) => String(n).padStart(9)).join(""));
}
console.log(table.join("\n"));
console.log(`* ${unsure} answers say "not certain", and nothing is claimed about them.`);
console.log(`The other rates lie between ${Math.min(...printed)}% and ${Math.max(...printed)}%.`);
if (SPOIL) console.log(`${spoiled} answers were changed on purpose, and ${found} of these were found`);
console.log(`${count} cases, ${wrong} wrong`);
process.exit(wrong ? 1 : 0);
