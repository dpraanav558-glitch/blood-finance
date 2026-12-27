// Claim: monthly payments, payment plans and early payments are right to the last paisa.
//
// How the right values are worked out, with whole numbers (BigInt) only:
//   payments        loan x i x (1 + i)^n / ((1 + i)^n - 1) as one exact fraction. Only its end is rounded, in all seven
//                   ways. Some loans are made so that the payment lies exactly on half a paisa.
//   plans           month by month in whole paise: the interest is owed x rate / 12, rounded. The rest of the payment
//                   makes the loan smaller. The last one takes what is left. One that is not more than the interest
//                   must be refused.
//   early payments  the plan goes on with what is left, once with the old payment and once with a smaller one. That one
//                   shrinks like the loan did, and it is rounded up if it would cost more interest than before.
// Every row and all totals are compared. The principal parts must add up to the loan. After an early payment the saved
// interest must never be below 0, and the loan must never last longer than before.
//
//   node loans.mjs             the same loans for everybody
//   node loans.mjs 7           other loans
//   node loans.mjs --spoil     changes a digit or a word in every 50th reply, and must find all of these
import { call } from "./lab.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));

/** Money is in whole paise and has two places. `write(12345n)` is "123.45", and `read("123.4")` is 12340n. */
const write = (x, places = 2) => String(x).padStart(places + 1, "0").replace(RegExp(`\\d{${places}}$`), ".$&");
const read = (text, places = 2) => {
  const [whole, part = ""] = text.split(".");
  return BigInt(whole + part.padEnd(places, "0"));
};

const WAYS = ["e", "h", "z", "t", "a", "c", "f"]; // half to even, half up, half down, cut off, away from 0, up, down
/** top / bottom as a whole number. Nothing is below 0 here, so "cut off" is "down", and "away from 0" is "up". */
function round(top, bottom, way) {
  const whole = top / bottom, rest = top % bottom, half = 2n * rest === bottom, more = 2n * rest > bottom;
  const odd = whole % 2n === 1n;
  const up = { t: false, f: false, a: rest, c: rest, z: more, h: more || half, e: more || half && odd };
  return up[way] ? whole + 1n : whole;
}
/** A rate is a yearly percentage with four places. Divided by this it is the part per month: 10,000 x 100 x 12. */
const MONTHLY = 12_000_000n;
/** The monthly payment for a loan in paise. It comes as a whole number that has `places` places. */
function payment(loan, rate, months, places, way) {
  const unit = 10n ** BigInt(places), n = BigInt(months), grown = (MONTHLY + rate) ** n;
  if (rate === 0n) return round(loan * unit, n * 100n, way);
  return round(loan * rate * grown * unit, MONTHLY * (grown - MONTHLY ** n) * 100n, way);
}
/** Goes on after `rows` until nothing is owed. Payment number `last` takes the rest. Too small a payment gives null. */
function plan(rows, owed, rate, pays, way, last) {
  const all = [...rows];
  while (owed > 0n) {
    const interest = round(owed * rate, MONTHLY, way), due = owed + interest, number = all.length + 1;
    const ends = number === last || due <= pays;
    if (!ends && pays <= interest) return null;
    const paid = ends ? due : pays;
    all.push({ number, opening: owed, interest, principal: paid - interest, payment: paid, balance: due - paid });
    owed = due - paid;
  }
  return all;
}
const sum = (rows, part) => rows.reduce((all, row) => all + row[part], 0n);

/** A plan as lines of text in paise, every row and then the totals: the right plan, and the one of the library. */
const line = (r) => `${r.number}: owed ${r.opening}, ${r.interest} + ${r.principal} = ${r.payment}, left ${r.balance}`;
const rightPlan = (rows, loan, extra = 0n) => [...rows.map(line),
  `interest ${sum(rows, "interest")}, paid ${sum(rows, "payment") + extra}, principal ${loan}`];
const itsPlan = ({ rows, interest, paid, early }) => {
  const its = rows.map(({ number, ...money }) =>
    ({ number, ...Object.fromEntries(Object.entries(money).map(([name, text]) => [name, read(text)])) }));
  const principal = sum(its, "principal") + read(early?.amount ?? "0");
  return [...its.map(line), `interest ${read(interest)}, paid ${read(paid)}, principal ${principal}`];
};

const cases = {};
let count = 0, wrong = 0, spoiled = 0, found = 0;
/** Sends a request, takes lines of text out of the reply and compares them with the right ones. */
function check(kind, request, right, lines) {
  const reply = call(request), failed = reply.error ?? reply.trap;
  const got = failed ? [failed.split(", so ").at(-1)] : lines(reply);
  cases[kind] = (cases[kind] ?? 0) + 1;
  count += 1;
  const spoil = SPOIL && count % 50 === 0;
  if (spoil) {
    const at = count / 50 % got.length; // the last digit of some line, or a word
    got[at] = got[at].replace(/\d(?=\D*$)|never|false/, (old) => (/\d/.test(old) ? (Number(old) + 1) % 10 : "perhaps"));
    spoiled += 1;
  }
  const at = [...right, ""].findIndex((text, i) => text !== (got[i] ?? ""));
  if (at < 0) return;
  wrong += 1;
  found += spoil;
  if (wrong > 5) return;
  console.log(`WRONG   ${request}\n  reply  ${got[at] ?? "ends here"}\n  right  ${right[at] ?? "ends here"}`);
}

for (let n = 0; n < 7000; n += 1) {
  const way = WAYS[n % 7], places = [2, 2, 0, 4][pick(0, 3)], months = pick(1, 480);
  const loan = BigInt(pick(1, 9e8)) * [1n, 100n][pick(0, 1)], rate = BigInt(pick(0, 360000));
  check("payments", `P|emi|${write(loan)}|${write(rate, 4)}|${months}|${places}${way}`,
    [`${payment(loan, rate, months, places, way)}`], (reply) => [`${read(reply.json.value, places)}`]);
}
// At 6% the growth is 201/200. So a loan of k x (201^n - 200^n) rupees costs exactly k x 201^n / 2 paise a month.
for (let n = 0; n < 700; n += 1) {
  const way = WAYS[n % 7], months = pick(1, 6), power = BigInt(months), k = BigInt(2 * pick(0, 5000) + 1);
  check("payments on half a paisa", `P|emi|${k * (201n ** power - 200n ** power)}|6|${months}|2${way}`,
    [`${round(k * 201n ** power, 2n, way)}`], (reply) => [`${read(reply.json.value)}`]);
}
for (let n = 0; n < 700; n += 1) {
  const way = WAYS[n % 7], months = pick(2, 360), loan = BigInt(pick(1e5, 9e8)), rate = BigInt(pick(0, 3000)) * 100n;
  const due = payment(loan, rate, months, 2, way), interest = round(loan * rate, MONTHLY, way);
  // The payment that belongs to the loan, or up to twice as much, or less, or no more than the interest.
  const pays = [due, due, due * BigInt(pick(100, 200)) / 100n, (due + interest) / 2n + 1n, interest || 1n][pick(0, 4)];
  const input = `${write(loan)}|${write(rate, 4)}`, before = plan([], loan, rate, pays, way, months);
  check(before ? "plans" : "plans to refuse", `P|plan|${input}|${months}|${write(pays)}|2${way}`,
    before ? rightPlan(before, loan) : ["the loan would never get smaller"], (reply) => itsPlan(reply.json));
  if (!before || before.length < 2) continue;
  if (pays >= due) check("plans until it is paid", `P|until_paid|${input}|${write(pays)}|2${way}`,
    rightPlan(plan([], loan, rate, pays, way), loan), (reply) => itsPlan(reply.json));

  const end = before.length, after = pick(1, end - 1), rows = before.slice(0, after), owed = rows.at(-1).balance;
  const extra = [owed, owed - 1n, 1n, owed * BigInt(pick(1, 99)) / 100n][pick(0, 3)] || 1n, left = owed - extra;
  const shorter = plan(rows, left, rate, pays, way, end), cost = sum(before, "interest");
  /** The smaller payment and its plan. It has to be more than the interest, or the loan would stay as it is. */
  const goOn = (how) => {
    const share = round(pays * left, owed, how), least = round(left * rate, MONTHLY, how) + 1n;
    const less = left > 0n && share < least ? least : share;
    return [less, plan(rows, left, rate, less, way, end)];
  };
  let [less, smaller] = goOn(way);
  if (sum(smaller, "interest") > cost) [less, smaller] = goOn("a");
  check("early payments", `P|prepay|${input}|${months}|${write(pays)}|${write(extra)}|${after}|2${way}`,
    [`owed ${left}, new payment ${less}, payments saved ${end - shorter.length}`,
      `saved ${cost - sum(shorter, "interest")} or ${cost - sum(smaller, "interest")}`,
      "below 0: false", "longer: false",
      ...rightPlan(shorter, loan, extra), ...rightPlan(smaller, loan, extra)],
    (r) => {
      const saved = [read(r.saved_by_shorter), read(r.saved_by_smaller)], plans = [r.shorter.json, r.smaller.json];
      return [`owed ${read(r.balance)}, new payment ${read(r.new_payment)}, payments saved ${r.months_saved}`,
        `saved ${saved.join(" or ")}`, `below 0: ${saved.some((x) => x < 0n)}`,
        `longer: ${plans.some((its) => its.rows.length > end)}`, ...plans.flatMap(itsPlan)];
    });
}
for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(26), String(n).padStart(6));
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${count} cases, ${wrong} wrong`);
process.exit(wrong ? 1 : 0);
