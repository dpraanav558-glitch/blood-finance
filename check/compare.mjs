// A second calculation. It shares no code with the library: BigInt fixed point with 60 places, Horner's rule for the
// present value, and Sturm's theorem on exact whole numbers to count the rates of return.
//
//   blood run check.main > check/results.txt
//   node check/compare.mjs check/results.txt
//
// Each line of the file is one case with its input and what the library made of it, separated by `|`.
import { readFileSync } from "node:fs";

const PLACES = 60n;
const ONE = 10n ** PLACES;
const abs = (x) => (x < 0n ? -x : x);
const parse = (text) => {
  const [, minus, whole, part = ""] = /^(-?)(\d+)(?:\.(\d+))?$/.exec(text) ?? (() => { throw new Error(`not a number: "${text}"`); })();
  const x = BigInt(whole + part.padEnd(Number(PLACES), "0"));
  return minus ? -x : x;
};
const mul = (a, b) => (a * b) / ONE;
const div = (a, b) => (a * ONE) / b;
const power = (base, times) => {
  let out = ONE, square = base;
  for (let left = BigInt(times); left > 0n; left >>= 1n) { if (left & 1n) out = mul(out, square); square = mul(square, square); }
  return out;
};
/** Half away from zero, to `places`. */
const round = (x, places) => {
  const unit = 10n ** (PLACES - BigInt(places));
  const half = (abs(x) + unit / 2n) / unit * unit;
  return x < 0n ? -half : half;
};
const near = (a, b, places) => abs(a - b) <= 10n ** (PLACES - BigInt(places));

const checks = {
  emi([loan, percent, months, rounded]) {
    const p = parse(loan), i = parse(percent) / 1200n, n = Number(months);
    const exact = i === 0n ? p / BigInt(n) : (() => { const g = power(ONE + i, n); return div(mul(mul(p, i), g), g - ONE); })();
    return round(exact, 2) === parse(rounded);
  },
  // The plan again in whole paise, with no fractions at all.
  plan([loan, percent, months, payment, rows, last, interest]) {
    const paise = (t) => parse(t) / 10n ** (PLACES - 2n);
    const rate = parse(percent) / 10n ** (PLACES - 2n);
    let owed = paise(loan), total = 0n, count = 0, paid = 0n;
    while (owed > 0n) {
      count += 1;
      const top = owed * rate, bottom = 120000n;
      const cost = (2n * top + bottom) / (2n * bottom);
      const due = owed + cost;
      paid = due <= paise(payment) || count === Number(months) ? due : paise(payment);
      owed = due - paid; total += cost;
    }
    return count === Number(rows) && paid === paise(last) && total === paise(interest);
  },
  effective([percent, times, result]) {
    return near((power(ONE + parse(percent) / (100n * BigInt(times)), times) - ONE) * 100n, parse(result), 12);
  },
  // The nominal rate must lead back to the effective one.
  nominal([percent, times, result]) {
    return near((power(ONE + parse(result) / (100n * BigInt(times)), times) - ONE) * 100n, parse(percent), 10);
  },
  cagr([begin, end, years, result]) {
    const g = ONE + parse(result) / 100n;
    return near(mul(parse(begin), power(g, years)), parse(end), 5);
  },
  npv([percent, flows, result]) {
    const v = div(ONE, ONE + parse(percent) / 100n);
    const sum = flows.split(" ").map(parse).reduceRight((acc, c) => mul(acc, v) + c, 0n);
    return round(sum, 6) === round(parse(result), 6);
  },
  irr([flows, kind, found]) {
    const c = flows.split(" ").map(BigInt);
    const rates = found ? found.split(" ").map(parse) : [];
    for (const r of rates) if (r <= -100n * ONE || !crosses(c, r)) return false;
    if (kind === "unsure") return true;
    const count = countRates(c);
    if (count !== rates.length) return false;
    return kind === (count === 0 ? "none" : count === 1 ? "one" : "several");
  },
  xirr([flows, kind, found]) {
    if (kind === "unsure") return true;
    if (kind !== "one") return false;
    const list = flows.split(" ").map((f) => f.split("@")).map(([c, day]) => [BigInt(c), BigInt(day)]);
    // With one change of sign the present value at a rate just below and just above must have different signs.
    const at = (r) => {
      const g = ONE + r / 100n;
      let sum = 0n;
      // (1 + r)^(day / 365), by the 365th root.
      const daily = root365(g);
      const end = list.reduce((m, [, d]) => (d > m ? d : m), 0n);
      for (const [amount, day] of list) sum += amount * power(daily, end - day);
      return sum;
    };
    const r = parse(found), step = hair(r);
    return at(r - step) > 0n !== at(r + step) > 0n;
  },
  // Days instead of years give powers in the thousands, too large for Sturm. So every rate is tested with 60 places,
  // and the number of rates is counted by walking along the line in 40,000 small steps with ordinary numbers.
  statement([flows, kind, found]) {
    if (kind === "unsure") return true;
    const list = flows.split(" ").map((f) => f.split("@").map(Number)).filter(([c]) => c !== 0);
    const rates = found ? found.split(" ").map(parse) : [];
    if (kind !== (rates.length === 0 ? "none" : rates.length === 1 ? "one" : "several")) return false;
    const first = list[0][1], span = list.at(-1)[1] - first;
    const at = (r) => {
      const daily = root365(ONE + r / 100n);
      return list.reduce((sum, [amount, day]) => sum + BigInt(amount) * power(daily, BigInt(span - (day - first))), 0n);
    };
    for (const r of rates) { const step = hair(r); if (r - step > -100n * ONE && at(r - step) > 0n === at(r + step) > 0n) return false; }
    // The line from a loss of everything (0) over no gain (1) to a gain without end (2).
    const value = (x) => list.reduce((sum, [amount, day]) => sum + amount * (x <= 1 ? x ** (span - (day - first)) : (2 - x) ** (day - first)), 0);
    let count = 0, before = Math.sign(list.at(-1)[0]);
    for (let k = 1; k <= 40000; k += 1) {
      const sign = k === 40000 ? Math.sign(list[0][0]) : Math.sign(value(k / 20000));
      if (sign && sign !== before) { count += 1; before = sign; }
    }
    return count === rates.length;
  },
  straight([cost, residual, life, days, charges]) {
    const paise = (t) => parse(t) / 10n ** (PLACES - 2n);
    const half = (a, b) => (2n * a + b) / (2n * b);
    const all = paise(cost) - paise(residual), n = BigInt(life);
    const list = charges.split(" ").map(paise);
    if (list.reduce((a, b) => a + b, 0n) !== all) return false;
    if (days === "365") return list.length === Number(life) && list.slice(0, -1).every((x) => x === half(all, n));
    return list.length === Number(life) + 1 && list[0] === half(all * BigInt(days), n * 365n);
  },
  sum([parts, total, unit, verdict]) {
    const list = parts.split(" ").map(parse), u = parse(unit);
    const off = abs(list.reduce((a, b) => a + b, 0n) - parse(total));
    const want = off === 0n ? "adds" : 2n * off <= u * BigInt(list.length + 1) ? "rounding" : "wrong";
    return want === verdict;
  },
};

/** How exact a rate has to be: to seven places, and to ten digits when it is a very large one. */
const hair = (r) => ONE / 10n ** 7n + abs(r) / 10n ** 10n;

/** The daily growth that belongs to a yearly one, by halving. */
function root365(g) {
  let low = g < ONE ? g : ONE, high = g < ONE ? ONE : ONE + (g - ONE) / 365n + 1n;
  while (high - low > 1n) {
    const middle = (low + high) / 2n;
    if (power(middle, 365) > g) high = middle; else low = middle;
  }
  return low;
}

/** The sum with everything grown to the last period, at r percent. */
function grown(c, r) {
  const g = ONE + r / 100n;
  return c.reduce((acc, x) => mul(acc, g) + x * ONE, 0n);
}

/** Does the sum change its sign close to this rate, or is it 0 there? */
function crosses(c, r) {
  const width = hair(r);
  if (abs(grown(c, r)) <= ONE / 10n ** 12n) return true;
  return grown(c, r - width) > 0n !== grown(c, r + width) > 0n;
}

/** How many different rates above -100% there are: Sturm's theorem for the growth factor between 0 and infinity. */
function countRates(flows) {
  let p = [...flows];
  while (p.length && p[0] === 0n) p.shift();
  while (p.length && p.at(-1) === 0n) p.pop();
  if (p.length < 2) return 0;
  const gcd = (a, b) => { a = abs(a); b = abs(b); while (b) [a, b] = [b, a % b]; return a; };
  const slim = (q) => { const g = q.reduce(gcd, 0n); return g > 1n ? q.map((x) => x / g) : q; };
  const chain = [slim(p), slim(p.slice(0, -1).map((x, i) => x * BigInt(p.length - 1 - i)))];
  while (chain.at(-1).length > 1) {
    let a = [...chain.at(-2)];
    const b = chain.at(-1), lead = abs(b[0]);
    while (a.length >= b.length) {
      const f = b[0] < 0n ? -a[0] : a[0];
      a = a.map((x, i) => x * lead - (b[i] ?? 0n) * f).slice(1);
    }
    while (a.length && a[0] === 0n) a.shift();
    if (!a.length) break;
    chain.push(slim(a.map((x) => -x)));
  }
  const changes = (signs) => { const s = signs.filter((x) => x !== 0n); return s.filter((x, i) => i && x > 0n !== s[i - 1] > 0n).length; };
  return changes(chain.map((q) => q.at(-1))) - changes(chain.map((q) => q[0]));
}

const lines = readFileSync(process.argv[2], "utf8").split("\n").filter(Boolean);
const count = {};
let wrong = 0, unsure = 0;
for (const line of lines) {
  const [kind, ...rest] = line.trimEnd().split("|");
  count[kind] = (count[kind] ?? 0) + 1;
  if (rest[1] === "unsure") unsure += 1;
  if (!checks[kind](rest)) { wrong += 1; if (wrong <= 10) console.log("different:", line); }
}
for (const [kind, n] of Object.entries(count)) console.log(kind.padEnd(10), n);
console.log(`${lines.length} cases, ${wrong} different, ${unsure} where the library says that it is not sure`);
// Saying "not certain" too often would be no answer either.
process.exit(wrong || !lines.length || unsure * 100 > lines.length ? 1 : 0);
