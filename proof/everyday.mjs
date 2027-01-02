// Claim: cards, debts, deposits, homes, cars, budgets and small plans of every day (version 1.6) give what their descriptions
// say, refuse what would mislead, add up to the last digit, and every printed line gives its result again.
//
// How the right values are worked out, from the descriptions alone, without any formula for a sum of payments:
//   cards and debts    every debt is an account of its own, and every month is walked with its interest and its payments.
//   deposits           period by period and payment by payment; what a payment earns inside a period is counted month by month.
//   pay later          the rate is closed in on from one side, and then every payment is taken off a loan with this rate.
//   rent or buy        two people with the same money, year by year, and the loan month by month beside them.
//   house              the price is put back: its loan is paid back to the last month by what may be spent, and one more is too much.
//   car                every payment is put away on the first day, as the amount that grows to it.
//   shared costs       the payments are made, one after the other, and everybody must end even. The smallest number of them is
//                      found by looking for the most groups that are even among themselves.
//   plans and fees     period by period, with exact fractions or 60 decimals.
// Money that is rounded must be exactly right, and so must every sum of it. Numbers that are not rounded may be off by 1 in
// 10^14. The names, the order and every cell of all tables are compared.
//
//   node proof/everyday.mjs             the same cases for everybody
//   node proof/everyday.mjs 7           other cases
//   node proof/everyday.mjs --spoil     changes some replies on purpose, and must find all of these
import { proof, ask, Q, R, sum } from "./kit.mjs";
import { tableTools } from "./tables.mjs";
import { purseTools, UNIT, PERIODS, fix, back, times, over, biggest, least as lesser, periodRate, walkSavings, walkGrowth, openEnd, loanPayment, shareUnits } from "./purse.mjs";

const t = proof("everyday");
const purseTables = tableTools(t), { ways: purseWays, roundAs: purseRound, give: purseGive } = purseTables;
const { checkWhole: purseCheck, purse, rate: purseRate, maybe: purseMaybe, names: purseNames, split: purseSplit, every: purseEvery } = purseTools(t, purseTables);
const NIL = Q(0);
const pursePart = (x, p) => Q(x).mul(p).div(100);
const purseTable = (columns, rows) => ({ columns, rows });
/** Money from a walk: rounded as the caller asked. */
const purseMoney = (how) => { const r = purseRound(how); return (n) => r(typeof n === "bigint" ? back(n) : n); };

/** A line of the working keeps all digits. It shows 21 of them at most, so a longer number is compared as one without an end. */
const purseAll = (n) => openEnd(typeof n === "bigint" ? back(n) : Q(n));

// Cards and debts ---------------------------------------------------------------------------------------------------------
for (let i = 0; i < 260; i++) {
  const round = t.one(purseWays), m = purseMoney(round), of = t.one(["rest", "all"]);
  const interest = purseMaybe(60, () => purse(3000, true)), fees = purseMaybe(50, () => purse(900, true)), overdue = purseMaybe(30, () => purse(4000, true));
  const extras = sum([interest, fees, overdue].map((x) => Q(x ?? 0))), balance = t.chance(6) && !extras.sign ? "0" : extras.add(t.chance(8) ? 5 : purse(90000)).add(5).text();
  const percent_min = t.chance(5) ? "100" : t.chance(5) ? "0" : purseRate(0, 12), leastGiven = purseMaybe(60, () => purse(t.chance(20) ? 200000 : 900, true));
  const B = m(balance), add = [interest, fees, overdue].map((x) => m(x ?? 0)), part = m(pursePart(of === "rest" ? B.sub(sum(add)) : B, percent_min)), asked = part.add(sum(add)), floor = m(leastGiven ?? 0);
  const atLeast = floor.gt(asked), before = asked.max(floor), atMost = before.gt(B), value = before.min(B);
  purseCheck("card_minimum", { balance, percent_min, of, least: leastGiven, interest, fees, overdue, round }, {
    value, steps: { "percent part": part, "asked for": asked, "at least": atLeast ? floor : null, "at most": atMost ? B : null, "lowest payment": value },
  });
}
// the parts of a bill of 10.4, each rounded up, are more than the bill: nothing is left for the percentage
purseCheck("card_minimum", { balance: "10.4", percent_min: "5", of: "rest", interest: "5.2", fees: "5.2", round: "0 up" }, { value: Q(11), steps: { "percent part": NIL } });
t.refuses("card_minimum", { balance: "100", percent_min: "5", of: "rest", interest: "60", fees: "41" }, /balance/);
t.refuses("card_minimum", { balance: "-1", percent_min: "5", of: "rest" }, /balance/);
t.refuses("card_minimum", { balance: "100", percent_min: "101", of: "rest" }, /100/);
t.refuses("card_minimum", { balance: "100", percent_min: "-1", of: "all" }, /percent_min|below 0|0 to 100/);
t.refuses("card_minimum", { balance: "100", percent_min: "5" }, /of/);
t.refuses("card_minimum", { balance: "100", percent_min: "5", of: "all", least: "-1" }, /least/);
t.refuses("card_minimum", { balance: "1000000000000001", percent_min: "5", of: "all" }, /balance|large|above/);

/** A card month by month; null when what is owed does not get smaller or when it takes more than 1200 months. */
const purseCard = ({ balance, percent, by, payment, percent_min, least }, m) => {
  let owed = m(balance); const rows = []; let all = NIL;
  while (owed.sign > 0) {
    const interest = m(owed.mul(percent).div(1200)), bill = owed.add(interest);
    let pay = by === "payment" ? m(payment) : by === "minimum" ? m(pursePart(bill, percent_min)).max(m(least ?? 0)) : m(pursePart(owed, percent_min)).add(interest).max(m(least ?? 0));
    pay = pay.min(bill); const now = bill.sub(pay);
    if (now.cmp(owed) >= 0) return { stuck: rows.length + 1 };
    rows.push([Q(rows.length + 1), interest, pay, now]); all = all.add(interest); owed = now;
    if (rows.length > 1200) return { stuck: "long" };
  }
  return { rows, all };
};
for (let i = 0; i < 230; i++) {
  const round = t.chance(40) ? t.one(purseWays) : undefined, m = purseMoney(round), by = t.one(["payment", "minimum", "minimum-and-interest"]);
  const balance = purse(60000), percent = t.chance(8) ? "0" : purseRate(5, 48), payment = by === "payment" ? Q(balance).mul(t.pick(15, 1100)).div(1000).round(2, "up").text() : undefined;
  const percent_min = by === "payment" ? undefined : t.decimal(t.chance(20) ? 0 : 3, 15, 1), leastGiven = by === "payment" ? undefined : purseMaybe(75, () => purse(500, true));
  if (round === "none" && by !== "payment" && !Q(leastGiven ?? 0).sign && percent_min !== "0") continue; // it would be halved for ever
  const input = { balance, percent, by, payment, percent_min, least: leastGiven, round };
  if (!m(balance).sign || (round === "none" && Q(payment ?? leastGiven ?? 0).mul(300).cmp(balance) < 0)) continue;
  const c = purseCard(input, m);
  if (c.stuck) { t.refuses("card_payoff", input, c.stuck === "long" ? /1200/ : /interest|smaller|never/); continue; }
  purseCheck("card_payoff", input, {
    value: Q(c.rows.length), steps: { interest: c.all, paid: m(balance).add(c.all), "last payment": c.rows.at(-1)[2], months: Q(c.rows.length) },
    tables: { Months: purseTable(["month", "interest", "paid", "still owed"], c.rows) },
  });
}
// 1,000 with 12% a year and 1,010 a month is one month; 1,000 a month leaves 10, and 10 x 1% = 0.10
purseCheck("card_payoff", { balance: 1000, percent: 12, by: "payment", payment: 1010 }, { value: Q(1), steps: { interest: Q(10), paid: Q(1010) } });
purseCheck("card_payoff", { balance: 1000, percent: 12, by: "payment", payment: 1000 }, { value: Q(2), steps: { interest: Q("10.10"), "last payment": Q("10.10") } });
t.refuses("card_payoff", { balance: 1000, percent: 12, by: "payment", payment: 10 }, /interest|smaller/);
t.refuses("card_payoff", { balance: 1000, percent: 36, by: "minimum", percent_min: 2, least: 0 }, /smaller|interest/);
t.refuses("card_payoff", { balance: 1201, percent: 0, by: "payment", payment: 1 }, /1200/);
purseCheck("card_payoff", { balance: 1200, percent: 0, by: "payment", payment: 1 }, { value: Q(1200) });
t.refuses("card_payoff", { balance: 1000, percent: 12, by: "payment" }, /payment/);
t.refuses("card_payoff", { balance: 1000, percent: 12, by: "minimum" }, /percent_min/);
t.refuses("card_payoff", { balance: 1000, percent: 12, by: "payment", payment: 100, percent_min: 5 }, /percent_min/);
t.refuses("card_payoff", { balance: 1000, percent: 12, by: "payment", payment: 100, least: 5 }, /least/);
t.refuses("card_payoff", { balance: 1000, percent: 12, by: "minimum", percent_min: 5, payment: 100 }, /payment/);
t.refuses("card_payoff", { balance: 0, percent: 12, by: "payment", payment: 100 }, /balance/);
t.refuses("card_payoff", { balance: 100, percent: 12, by: "payment", payment: 0 }, /payment/);

const purseOrder = (debts, by) => debts.map((d, i) => i).sort((a, b) => {
  const x = debts[a], y = debts[b], small = x.balance.cmp(y.balance), high = Q(y.percent).cmp(x.percent);
  return (by === "rate" ? high || small : by === "smallest" ? small || high : 0) || a - b;
});
/** All debts side by side. `free`: the money that is left moves on to the next one. */
const purseDebts = (debts, order, each, free, m) => {
  const owed = debts.map((d) => d.balance), interest = debts.map(() => NIL), done = debts.map(() => 0), rows = [];
  while (owed.some((x) => x.sign > 0)) {
    if (rows.length === 1200) return null;
    const month = rows.length + 1, was = owed.map((x) => x.sign > 0); let left = each, added = NIL, paid = NIL;
    const pay = (i, most) => { const p = owed[i].min(most); owed[i] = owed[i].sub(p); left = left.sub(p); paid = paid.add(p); };
    debts.forEach((d, i) => { if (was[i]) { const x = m(owed[i].mul(d.percent).div(1200)); owed[i] = owed[i].add(x); interest[i] = interest[i].add(x); added = added.add(x); } });
    debts.forEach((d, i) => pay(i, d.payment));
    if (free) for (const i of order) pay(i, left);
    const names = []; debts.forEach((d, i) => { if (was[i] && !owed[i].sign) { done[i] = month; names.push(d.name); } });
    rows.push([Q(month), added, paid, sum(owed), names.join(", ") || null]);
  }
  return { rows, interest, done, all: sum(interest) };
};
const DEBTS = ["Card", "Car", "Phone", "Home", "Aunt", "Shop"];
const debtCase = (given, by, extra, round) => {
  const m = purseMoney(round), debts = given.map(([name, balance, percent, payment]) => ({ name, percent, balance: m(balance), payment: m(payment) })), each = sum(debts.map((d) => d.payment)).add(m(extra ?? 0));
  const input = { debts: purseGive(["name", "balance", "percent", "payment"], given), by, extra, round }, start = sum(debts.map((d) => d.balance));
  const way = (w) => purseDebts(debts, purseOrder(debts, w), each, true, m), mine = way(by), none = purseDebts(debts, [], each, false, m);
  if (!mine) { t.refuses("debt_order", input, /1200|interest/); return; }
  const line = (name, w) => [name, ...(w ? [Q(w.rows.length), w.all, start.add(w.all)] : [null, null, null])], place = purseOrder(debts, by);
  return purseCheck("debt_order", input, {
    value: mine.all,
    steps: { "paid each month": each, months: Q(mine.rows.length), "interest without extra": none && none.all, "interest saved": none && none.all.sub(mine.all), "months saved": none && Q(none.rows.length - mine.rows.length), interest: mine.all },
    tables: {
      Debts: purseTable(["debt", "order", "interest", "paid off in month"], debts.map((d, i) => [d.name, Q(place.indexOf(i) + 1), mine.interest[i], Q(mine.done[i])])),
      Ways: purseTable(["way", "months", "interest", "all paid"], [line("rate", way("rate")), line("smallest", way("smallest")), line("own", way("own")), line("no extra", none)]),
      Months: purseTable(["month", "interest", "paid", "still owed", "paid off"], mine.rows),
    },
  });
};
for (let i = 0; i < 150; i++) {
  const round = t.chance(35) ? t.one(purseWays.filter((w) => w !== "none")) : undefined, names = purseNames(t.pick(1, 6), DEBTS);
  const same = t.chance(20) ? purseRate(0, 30) : null, large = t.chance(20) ? purse(30000) : null;
  const given = names.map((n) => { const b = Q(large ?? purse(t.one([500, 20000, 60000]))).max(20), p = same ?? purseRate(0, 40); return [n, b.text(), p, t.chance(8) ? "0" : b.mul(Q(p).div(1200).add(Q(1n, BigInt(t.pick(5, 90))))).round(t.pick(0, 2), t.chance(90) ? "up" : "down").text()]; });
  debtCase(given, t.one(["rate", "smallest", "own"]), purseMaybe(65, () => purse(2000, true)), round);
}
debtCase([["A", "1000", "12", "100"], ["B", "1000", "12", "100"]], "rate", "10", undefined); // equal in everything: the order of the list
debtCase([["A", "100", "0", "100"]], "own", undefined, undefined);
debtCase([["A", "1200", "0", "1"]], "own", undefined, undefined);
debtCase([["A", "1201", "0", "1"]], "own", undefined, undefined);
debtCase([["A", "1000000000000", "1000", "1"]], "rate", undefined, undefined);
t.refuses("debt_order", { debts: "A=100=5=10;A=50=5=10", by: "rate" }, /A|name|twice/);
t.refuses("debt_order", { debts: "A=0=5=10", by: "rate" }, /above 0|balance/);
t.refuses("debt_order", { debts: "A=10=5=-1", by: "rate" }, /payment|below 0|0 or more/);
t.refuses("debt_order", { debts: "", by: "rate" }, /debts/);
t.refuses("debt_order", { debts: "A=10=5=1", by: "snow" }, /rate/);
t.refuses("debt_order", { debts: "A=10=5=1", by: "rate", extra: "-5" }, /extra/);
t.refuses("debt_order", { debts: Array.from({ length: 51 }, (_, i) => `D${i}=10=5=5`).join(";"), by: "rate" }, /50/);

/** The rate at which a row of payments is worth `lent`: with v = 1 / (1 + rate) their worth only rises with v, and bends upwards, so steps
    from above come down to it and never pass it. */
const purseRateOf = (lent, payment, count, first) => {
  const last = first ? count - 1 : count; // the last payment alone is worth all of it
  let v = lent <= payment ? UNIT + 1n : fix(R.pow(back(over(lent, payment)), Q(1n, BigInt(last)))) + 10n ** 10n;
  function walk(x) { let s = 0n; for (let k = 0; k < count; k++) s = times(s, x) + payment; return (first ? s : times(s, x)) - lent; }
  function slope(x) { let s = 0n, d = 0n; for (let k = 0; k < count; k++) { d = times(d, x) + s; s = times(s, x) + payment; } return first ? d : times(d, x) + s; }
  for (let i = 0; i < 4000; i++) { const next = v - over(walk(v), slope(v)); if (next >= v) break; v = next; }
  return over(UNIT, v) - UNIT;
};
for (let i = 0; i < 170; i++) {
  const price = purse(90000), count = t.chance(5) ? t.pick(200, 1200) : t.pick(1, 36), every = purseEvery(), when = t.one([undefined, "end", "beginning"]), n = PERIODS[every ?? "month"];
  const fee = purseMaybe(50, () => pursePart(price, t.pick(0, 12)).round(2).text()), down = purseMaybe(40, () => pursePart(price, t.pick(0, 50)).round(2).text());
  const lent = Q(price).sub(fee ?? 0).sub(down ?? 0), payment = lent.mul(Q(t.chance(15) ? t.pick(60, 99) : t.pick(100, 140))).div(100).div(count).round(2, "up").text();
  if (when === "beginning" && (count === 1 || Q(payment).cmp(lent) >= 0)) { t.refuses("pay_later", { price, payment, count, fee, down, every, when }, /first instalment|below/); continue; }
  const r = purseRateOf(fix(lent), fix(payment), count, when === "beginning");
  let owed = fix(lent); for (let k = 0; k < count; k++) owed = when === "beginning" ? times(owed - fix(payment), UNIT + r) : owed + times(owed, r) - fix(payment);
  if ((owed < 0n ? -owed : owed) / 10n ** 40n > walkGrowth(biggest(r, 0n), count) / UNIT) throw new Error(`the rate is wrong: ${owed}`);
  const all = Q(payment).mul(count), year = walkGrowth(r, n) - UNIT;
  // the rate of a period is found to 15 decimals, and up to 52 of them are put on each other: so 1 in 10^13 is asked for here
  t.check("pay_later", { price, payment, count, fee, down, every, when }, {
    within: Q(1n, 10n ** 13n), value: back(year * 100n), steps: { "really lent": lent, "all payments": all, "extra cost": all.add(fee ?? 0).add(down ?? 0).sub(price), "rate per period": back(r * 100n), "rate a year": back(r * 100n).mul(n), "real rate a year": back(year * 100n) },
  });
}
// 1,000 now for one payment of 1,100 in a year is 10%; 12 x 1,000 for 12,000 is 0
purseCheck("pay_later", { price: 1000, payment: 1100, count: 1, every: "year" }, { value: Q(10) });
purseCheck("pay_later", { price: 12000, payment: 1000, count: 12 }, { value: NIL });
purseCheck("pay_later", { price: 1000, payment: 1100, count: 1, every: "half-year" }, { value: Q(21) });
t.refuses("pay_later", { price: 1000, payment: 100, count: 12, fee: 600, down: 400 }, /nothing is lent/);
t.refuses("pay_later", { price: 1000, payment: 0, count: 12 }, /instalment/);
t.refuses("pay_later", { price: 0, payment: 10, count: 12 }, /price/);
t.refuses("pay_later", { price: 1000, payment: 1000, count: 2, when: "beginning" }, /first instalment|below/);
t.refuses("pay_later", { price: 1000, payment: 10, count: 1201 }, /1200/);
t.refuses("pay_later", { price: 1000, payment: 10, count: 0 }, /count|1/);

// Deposits ----------------------------------------------------------------------------------------------------------------
const ADDED = ["month", "quarter", "half-year", "year"];
const purseTime = (months, days) => Q(months).div(12).add(Q(days).div(365));
/** What 1 grows to: the growth of the whole periods, one after the other, and that of the time that is left. */
const depositGrowth = ({ percent, months, added, days = 0, within = "simple", simple_below = 0 }) => {
  const plain = (time) => Q(1).add(pursePart(time, percent));
  if (Number(months) < Number(simple_below)) return { whole: null, rest: plain(purseTime(months, days)) };
  const n = PERIODS[added], length = 12 / n, r = periodRate(percent, n, "divided"), count = Math.floor(months / length), time = purseTime(months - count * length, days);
  const whole = count ? back(walkGrowth(r, count)) : null;
  if (!time.sign) return { whole, rest: null };
  return { whole, rest: within === "simple" ? plain(time) : R.pow(Q(1).add(back(r)), time.mul(n)) };
};
const depositCase = () => {
  const added = t.one(ADDED), months = t.chance(10) ? 0 : t.chance(10) ? t.pick(200, 1200) : t.pick(1, 84), days = purseMaybe(50, () => (months ? t.pick(0, 364) : t.pick(1, 364)));
  return { amount: purse(500000), percent: months > 199 ? purseRate(0, 9) : purseRate(0, 14), months: !months && !days ? 1 : months, added, days, within: t.one([undefined, "simple", "compound"]), simple_below: purseMaybe(40, () => t.one([0, 6, 7, 12, months, months + 1])), round: t.one(purseWays) };
};
for (let i = 0; i < 260; i++) {
  const input = { ...depositCase(), paid: t.one([undefined, "end", "out"]) }, m = purseMoney(input.round), amount = m(input.amount);
  if (!amount.sign) continue; // the description does not say what an amount is that rounds to 0
  if (input.paid !== "out") {
    const { whole, rest } = depositGrowth(input), value = m(amount.mul(whole ?? 1).mul(rest ?? 1));
    purseCheck("fixed_deposit", input, { value, steps: { growth: whole, "growth of the rest": rest, interest: value.sub(amount), "comes back": value } });
    continue;
  }
  const n = PERIODS[input.added], length = 12 / n, simple = input.months < (input.simple_below ?? 0), count = simple ? 0 : Math.floor(input.months / length);
  const time = purseTime(input.months - count * length, input.days ?? 0), each = m(pursePart(amount, input.percent).div(n)), rest = m(pursePart(amount, input.percent).mul(time)), interest = each.mul(count).add(rest);
  purseCheck("fixed_deposit", input, { value: amount.add(interest), steps: { "interest each time": count ? each : null, times: count ? Q(count) : null, "interest for the rest": time.sign ? rest : null, interest, "comes back": amount.add(interest) } });
}
// 10,000 at 10% for a year, twice a year: 10,000 x 1.05 x 1.05 = 11,025; paid out it is 2 x 500
purseCheck("fixed_deposit", { amount: 10000, percent: 10, months: 12, added: "half-year" }, { value: Q(11025) });
purseCheck("fixed_deposit", { amount: 10000, percent: 10, months: 12, added: "half-year", paid: "out" }, { value: Q(11000) });
purseCheck("fixed_deposit", { amount: 10000, percent: 7.3, months: 0, days: 100, added: "quarter" }, { value: Q(10200) });
purseCheck("fixed_deposit", { amount: 10000, percent: 10, months: 5, added: "month", simple_below: 6 }, { value: Q("10416.67") });
purseCheck("fixed_deposit", { amount: 10000, percent: 0, months: 1200, added: "month" }, { value: Q(10000) });
t.refuses("fixed_deposit", { amount: 0, percent: 7, months: 12, added: "year" }, /deposit must be above 0/);
t.refuses("fixed_deposit", { amount: 100, percent: -1, months: 12, added: "year" }, /percent|rate/);
t.refuses("fixed_deposit", { amount: 100, percent: 7, months: 1201, added: "year" }, /1200/);
t.refuses("fixed_deposit", { amount: 100, percent: 7, months: 12, added: "year", days: 365 }, /364/);
t.refuses("fixed_deposit", { amount: 100, percent: 7, months: 12, added: "week" }, /quarter/);
t.refuses("fixed_deposit", { amount: 100, percent: 7, months: 12 }, /added/);

for (let i = 0; i < 200; i++) {
  const added = t.one(ADDED), n = PERIODS[added], length = 12 / n, months = t.chance(8) ? t.pick(200, 1200) : t.pick(1, 75), percent = months > 199 ? purseRate(0, 9) : purseRate(0, 14), within = t.one(["simple", "compound"]), when = t.one([undefined, "beginning", "end"]), round = t.one(purseWays), m = purseMoney(round);
  const input = { payment: purse(9000), percent, months, added, within, when, round }, payment = m(input.payment), pay = fix(payment), first = when !== "end";
  if (!payment.sign) continue;
  const month = fix(Q(percent).div(1200)), g = within === "compound" ? (length === 1 ? month : fix(R.pow(Q(1).add(Q(percent).div(100).div(n)), Q(1n, BigInt(length)))) - UNIT) : 0n;
  /** `count` months of one period: what was there earns for each month, and each payment from its day on. */
  const period = (had, count) => { let have = had, earned = 0n; for (let k = 0; k < count; k++) { if (first) have += pay; earned += times(have, month); if (!first) have += pay; } return have + earned; };
  let have = 0n, whole = null, rest = null;
  if (within === "compound") have = walkSavings(0n, pay, g, months, first ? "beginning" : "end");
  else { for (let k = length; k <= months; k += length) have = period(have, length); if (months >= length) whole = back(have); if (months % length) { rest = back(period(0n, months % length)); have = period(have, months % length); } }
  const value = m(have), paid = payment.mul(months);
  purseCheck("recurring_deposit", input, { value, steps: { "one period adds": whole && back(period(0n, length)), "after the whole periods": whole, "the months left over add": rest, "growth of a month": within === "compound" ? Q(1).add(back(g)) : null, "paid in": paid, interest: value.sub(paid), "comes back": value } });
}
// 100 a month at 12%, added every quarter, simple inside: 3 + 2 + 1 months of 1% on 100
purseCheck("recurring_deposit", { payment: 100, percent: 12, months: 3, added: "quarter", within: "simple" }, { value: Q(306) });
purseCheck("recurring_deposit", { payment: 100, percent: 12, months: 3, added: "quarter", within: "simple", when: "end" }, { value: Q(303) });
purseCheck("recurring_deposit", { payment: 100, percent: 0, months: 7, added: "quarter", within: "compound" }, { value: Q(700) });
t.refuses("recurring_deposit", { payment: 0, percent: 12, months: 3, added: "quarter", within: "simple" }, /payment/);
t.refuses("recurring_deposit", { payment: 10, percent: 12, months: 0, added: "quarter", within: "simple" }, /months/);
t.refuses("recurring_deposit", { payment: 10, percent: 12, months: 1201, added: "quarter", within: "simple" }, /1200/);
t.refuses("recurring_deposit", { payment: 10, percent: 12, months: 3, added: "quarter" }, /within/);

for (let i = 0; i < 200; i++) {
  const input = depositCase(), m = purseMoney(input.round), amount = m(input.amount);
  input.percent_ran = t.chance(15) ? input.percent : purseRate(0, 12); input.penalty = t.chance(25) ? "0" : t.chance(8) ? "20" : t.decimal(0, 2, 2); input.paid_before = purseMaybe(30, () => purse(4000, true));
  if (!amount.sign) continue;
  const used = Q(input.percent).min(input.percent_ran).sub(input.penalty).max(0), { whole, rest } = depositGrowth({ ...input, percent: used }), agreed = depositGrowth(input);
  const gets = m(amount.mul(whole ?? 1).mul(rest ?? 1)), would = m(amount.mul(agreed.whole ?? 1).mul(agreed.rest ?? 1)), value = gets.sub(m(input.paid_before ?? 0));
  purseCheck("early_withdrawal", input, { value, steps: { "rate used": used, growth: whole, "growth of the rest": rest, "with interest": gets, "with the agreed rate": would, lost: would.sub(gets), "comes back": value } });
}
purseCheck("early_withdrawal", { amount: 1000, percent: 8, percent_ran: 6, penalty: 1, months: 12, added: "year" }, { value: Q(1050), steps: { lost: Q(30) } });
purseCheck("early_withdrawal", { amount: 1000, percent: 8, percent_ran: 6, penalty: 9, months: 12, added: "year", paid_before: 80 }, { value: Q(920), steps: { "rate used": NIL } });
t.refuses("early_withdrawal", { amount: 1000, percent: 8, percent_ran: 6, penalty: -1, months: 12, added: "year" }, /penalty/);
t.refuses("early_withdrawal", { amount: 1000, percent: 8, percent_ran: 6, months: 12, added: "year" }, /penalty/);
t.refuses("early_withdrawal", { amount: 1000, percent: 8, percent_ran: 6, penalty: 1, months: 12, added: "year", paid_before: -1 }, /paid out must not be below 0/);
t.refuses("early_withdrawal", { amount: 1000, percent: 8, percent_ran: 6, penalty: 1, months: 12, added: "year", days: 365 }, /364/);

const pursePlaces = (round) => (round === "none" ? 10 : Number((round ?? "2").split(" ")[0]));
for (let i = 0; i < 160; i++) {
  const round = t.one(purseWays), m = purseMoney(round), places = pursePlaces(round), added = t.one(ADDED), within = t.one([undefined, "simple", "compound"]);
  const steps = t.chance(10) ? t.pick(20, 60) : t.pick(1, 9), step_months = t.chance(50) ? t.one([3, 6, 12]) : t.pick(1, 20), amount = Q(purse(900000)).round(places, "up").text(places), single = t.chance(25);
  const percents = single ? [purseRate(0, 12)] : Array.from({ length: steps }, () => purseRate(0, 12)), unit = 10n ** BigInt(places), parts = shareUnits(Q(amount).mul(unit), Array.from({ length: steps }, () => Q(1))).map((x) => x.div(unit));
  const input = { amount, steps, step_months, percents: percents.join(" "), added, within, round };
  const rows = parts.map((p, k) => { const percent = percents[single ? 0 : k], { whole, rest } = depositGrowth({ percent, months: (k + 1) * step_months, added, within }), back_ = m(p.mul(whole ?? 1).mul(rest ?? 1)); return [Q(k + 1), Q((k + 1) * step_months), p, Q(percent), back_.sub(p), back_]; });
  const all = sum(rows.map((r) => r[5]));
  purseCheck("deposit_ladder", input, {
    value: all, steps: { "average rate in percent": sum(rows.map((r) => r[2].mul(r[3]))).div(amount), interest: all.sub(amount), "comes back": all },
    tables: { Steps: purseTable(["step", "months", "amount", "percent", "interest", "comes back"], [...rows, ["total", null, Q(amount), null, all.sub(amount), all]]) },
  });
}
purseCheck("deposit_ladder", { amount: "100", steps: 3, step_months: 12, percents: 0, added: "year" }, { value: Q(100), tables: { Steps: { rows: [["1", "12", Q("33.34"), NIL, NIL, Q("33.34")], ["2", "24", Q("33.33"), NIL, NIL, Q("33.33")], ["3", "36", Q("33.33"), NIL, NIL, Q("33.33")], ["total", null, Q(100), null, NIL, Q(100)]] } } });
t.refuses("deposit_ladder", { amount: "100.005", steps: 3, step_months: 12, percents: 5, added: "year" }, /decimals|places/);
t.refuses("deposit_ladder", { amount: "100", steps: 3, step_months: 12, percents: "5 6", added: "year" }, /percents|3/);
t.refuses("deposit_ladder", { amount: "100", steps: 61, step_months: 12, percents: "5", added: "year" }, /60/);
t.refuses("deposit_ladder", { amount: "100", steps: 11, step_months: 110, percents: "5", added: "year" }, /1200/);
t.refuses("deposit_ladder", { amount: "100", steps: 2, step_months: 121, percents: "5", added: "year" }, /120/);

// Homes and cars ------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const round = t.one(purseWays), m = purseMoney(round), price = purse(900000), own_money = t.chance(10) ? price : t.chance(10) ? "0" : pursePart(price, t.pick(1, 99)).round(2).text();
  const input = { price, rent: t.chance(5) ? "0" : Q(price).mul(t.pick(1, 90)).div(10000).round(2).text(), years: t.pick(1, t.chance(10) ? 100 : 30), own_money, percent: purseRate(0, 13), loan_years: t.pick(1, 30), return_percent: purseRate(t.chance(15) ? -12 : 0, 13), growth_percent: purseRate(t.chance(25) ? -12 : 0, 9), rent_rise: purseRate(t.chance(15) ? -12 : 0, 9), buying_percent: purseMaybe(60, () => purseRate(0, 11)), selling_percent: purseMaybe(50, () => purseRate(0, 7)), upkeep_percent: purseMaybe(60, () => purseRate(0, 3)), round };
  const loan = Q(price).sub(own_money), costs = pursePart(price, input.buying_percent ?? 0), each = loanPayment(fix(loan), input.percent, input.loan_years * 12), month = fix(Q(input.percent).div(1200));
  const grows = (x, p) => x + times(x, fix(Q(p).div(100)));
  let home = fix(price), owes = fix(loan), rent = fix(Q(input.rent).mul(12)), buyer = 0n, renter = fix(Q(own_money).add(costs)), first = 0; const rows = []; let has;
  for (let y = 1; y <= input.years; y++) {
    let owning = times(home, fix(Q(input.upkeep_percent ?? 1).div(100)));
    if (y <= input.loan_years) for (let k = 0; k < 12; k++) { owes += times(owes, month) - each; owning += each; }
    buyer = grows(buyer, input.return_percent); renter = grows(renter, input.return_percent);
    if (owning < rent) buyer += rent - owning; else renter += owning - rent;
    home = grows(home, input.growth_percent); const left = y >= input.loan_years ? 0n : owes;
    has = home - times(home, fix(Q(input.selling_percent ?? 0).div(100))) - left + buyer;
    if (!first && has > renter + 10n ** 20n) first = y;
    rows.push([Q(y), m(home), m(left), m(owning), m(rent), m(has), m(renter)]); rent = grows(rent, input.rent_rise);
  }
  purseCheck("rent_or_buy", input, {
    value: m(has - renter), steps: { "buying costs": costs, "loan payment in a month": purseAll(each), "buyer has": purseAll(has), "renter has": purseAll(renter), "first year in which buying wins": Q(first), "buying is better by": m(has - renter), loan: loan },
    tables: { Years: purseTable(["year", "home", "loan left", "cost of owning", "rent", "buyer has", "renter has"], rows) },
  });
}
// 100,000 paid with own money, nothing moves, and the rent is 0: both have 100,000. With a rent of 500 the buyer has 6,000 more after a year.
purseCheck("rent_or_buy", { price: 100000, rent: 0, years: 1, own_money: 100000, percent: 0, loan_years: 10, return_percent: 0, growth_percent: 0, rent_rise: 0, upkeep_percent: 0 }, { value: NIL, steps: { "first year in which buying wins": NIL } });
purseCheck("rent_or_buy", { price: 100000, rent: 500, years: 1, own_money: 100000, percent: 0, loan_years: 10, return_percent: 0, growth_percent: 0, rent_rise: 0, upkeep_percent: 0 }, { value: Q(6000), steps: { "first year in which buying wins": Q(1) } });
t.refuses("rent_or_buy", { price: 100, rent: 1, years: 5, own_money: 101, percent: 5, loan_years: 10, return_percent: 5, growth_percent: 5, rent_rise: 5 }, /own_money|price/);
t.refuses("rent_or_buy", { price: 100, rent: 1, years: 0, own_money: 10, percent: 5, loan_years: 10, return_percent: 5, growth_percent: 5, rent_rise: 5 }, /years/);
t.refuses("rent_or_buy", { price: 100, rent: 1, years: 5, own_money: 10, percent: 5, loan_years: 10, return_percent: -91, growth_percent: 5, rent_rise: 5 }, /90/);
t.refuses("rent_or_buy", { price: 100, rent: 1, years: 5, own_money: 10, percent: 5, loan_years: 10, return_percent: 5, growth_percent: 5, rent_rise: 5, selling_percent: 101 }, /100/);

for (let i = 0; i < 180; i++) {
  const round = t.chance(50) ? undefined : t.one(purseWays), m = purseMoney(round ?? "0 down"), income = purse(20000), all_percent = purseMaybe(60, () => String(t.pick(20, 60)));
  const input = { income, housing_percent: String(t.pick(t.chance(5) ? 0 : 15, 50)), percent: purseRate(0, 13), years: t.pick(1, 35), own_money: t.chance(10) ? "0" : Q(income).mul(t.pick(1, 60)).round(0).text(), all_percent, debts: all_percent && purseMaybe(80, () => pursePart(income, t.pick(0, 40)).round(2).text()), upkeep: purseMaybe(40, () => pursePart(income, t.pick(0, 15)).round(1).text()), buying_percent: purseMaybe(60, () => purseRate(0, 11)), loan_percent: purseMaybe(70, () => t.one(["80", "90", "100", "75", "0", "66.5"])), round };
  const housing = pursePart(income, input.housing_percent), every = all_percent && pursePart(income, all_percent).sub(input.debts ?? 0), month = (every ? housing.min(every) : housing).sub(input.upkeep ?? 0).max(0), costs = Q(input.buying_percent ?? 0).div(100), N = input.years * 12;
  // what is worth today: each payment goes back month by month
  const r = fix(Q(input.percent).div(1200)); let loan = 0n; for (let k = 0; k < N; k++) loan = over(loan + fix(month), UNIT + r);
  const withLoan = back(loan).add(input.own_money).div(costs.add(1)), rest = Q(1).sub(Q(input.loan_percent ?? 100).div(100)).add(costs), withOwn = rest.sign ? Q(input.own_money).div(rest) : null, price = withOwn ? withLoan.min(withOwn) : withLoan;
  const reply = purseCheck("house_i_can_afford", input, { value: m(price), steps: { "for housing": housing, "for all debts": all_percent ? every : null, "for the loan each month": month, "loan for it": back(loan), "price with this loan": withLoan, "price with own money": withOwn, "loan needed": price.mul(costs.add(1)).sub(input.own_money), price: m(price) } });
  if (!reply || round) continue;
  const need = (p) => p.mul(costs.add(1)).sub(input.own_money).max(0), can = (p) => need(p).cmp(pursePart(p, input.loan_percent ?? 100).add(Q(1n, 10n ** 20n))) <= 0 && back(loanPayment(fix(need(p)), input.percent, N)).cmp(month.add(Q(1n, 10n ** 20n))) <= 0, P = Q(reply.value);
  t.holds("house_i_can_afford", input, can(P) && !can(P.add(2)), "this price is not the highest one that can be paid");
}
t.refuses("house_i_can_afford", { income: 0, housing_percent: 30, percent: 8, years: 20, own_money: 10 }, /income/);
t.refuses("house_i_can_afford", { income: 1000, housing_percent: 101, percent: 8, years: 20, own_money: 10 }, /housing_percent|100/);
t.refuses("house_i_can_afford", { income: 1000, housing_percent: 30, percent: 8, years: 20, own_money: 10, debts: 50 }, /all_percent/);
t.refuses("house_i_can_afford", { income: 1000, housing_percent: 30, percent: 8, years: 101, own_money: 10 }, /100/);

for (let i = 0; i < 180; i++) {
  const price = purse(900000), rent = t.chance(5) ? "0" : Q(price).mul(t.pick(1, 90)).div(10000).round(2).text(), costs = purseMaybe(60, () => pursePart(price, t.pick(0, 3)).round(2).text()), empty_percent = purseMaybe(60, () => (t.chance(6) ? "100" : purseRate(0, 20))), buying_costs = purseMaybe(60, () => pursePart(price, t.pick(0, 12)).round(2).text());
  const paid = Q(price).add(buying_costs ?? 0), loan = purseMaybe(60, () => (t.chance(12) ? paid.text() : pursePart(price, t.pick(0, 95)).round(2).text())), percent = loan && purseMaybe(85, () => purseRate(0, 13)), input = { price, rent, costs, empty_percent, buying_costs, loan, percent };
  let income = NIL; for (let k = 0; k < 12; k++) income = income.add(Q(rent).sub(pursePart(rent, empty_percent ?? 0))); income = income.sub(costs ?? 0);
  const has = Q(loan ?? 0).sign > 0, interest = pursePart(loan ?? 0, percent ?? 0), own = paid.sub(loan ?? 0), net = income.div(paid).mul(100);
  purseCheck("rental_yield", input, { value: net, steps: { "gross yield in percent": Q(rent).mul(1200).div(price), "income of a year": income, "interest of a year": has ? interest : null, "on own money in percent": has && own.sign ? income.sub(interest).div(own).mul(100) : null, "net yield in percent": net } });
}
t.refuses("rental_yield", { price: 1000, rent: 10, loan: 1001 }, /loan/);
t.refuses("rental_yield", { price: 0, rent: 10 }, /price/);
t.refuses("rental_yield", { price: 1000, rent: -10 }, /rent/);
t.refuses("rental_yield", { price: 1000, rent: 10, empty_percent: 101 }, /100/);

for (let i = 0; i < 160; i++) {
  const price = purse(50000), years = t.pick(1, t.chance(8) ? 50 : 9), N = years * 12, split = purseSplit(), round = t.one(purseWays), m = purseMoney(round), part = (low, high) => pursePart(price, t.pick(low, high)).round(2).text();
  const input = { price, years, worth_at_end: t.chance(5) ? "0" : part(0, 90), return_percent: purseRate(0, 12), split, down: t.chance(8) ? price : t.chance(8) ? "0" : part(0, 99), percent: purseRate(0, 15), loan_months: t.chance(30) ? N : t.pick(1, N), lease_payment: t.chance(4) ? "0" : Q(price).mul(t.pick(5, 30)).div(1000).round(2).text(), lease_first: purseMaybe(60, () => part(0, 20)), lease_end: purseMaybe(40, () => part(0, 9)), lease_when: t.one([undefined, "beginning", "end"]), round };
  const r = periodRate(input.return_percent, 12, split), each = loanPayment(fix(Q(price).sub(input.down)), input.percent, input.loan_months), worth = fix(input.worth_at_end), L = fix(input.lease_payment), early = input.lease_when !== "end";
  // from the last month back to the first day: what must be there so that everything that is still to come can be paid
  let cash = -worth, loan = -worth, lease = fix(input.lease_end ?? 0);
  for (let k = N; k > 0; k--) { if (k <= input.loan_months) loan += each; if (!early) lease += L; cash = over(cash, UNIT + r); loan = over(loan, UNIT + r); lease = over(lease, UNIT + r); if (early) lease += L; }
  cash += fix(price); loan += fix(input.down); lease += fix(input.lease_first ?? 0);
  const best = [cash, loan, lease].reduce(lesser), row = (name, all, end, x) => [name, m(all), m(end), m(x), m(back(x - best).round(40))];
  purseCheck("car_choice", input, {
    value: m(best), steps: { "rate per month": purseAll(r), "loan payment": purseAll(each), "cost with cash": purseAll(cash), "cost with the loan": purseAll(loan), "cost with the lease": purseAll(lease), cheapest: m(best) },
    tables: { Ways: purseTable(["way", "paid in all", "worth at the end", "cost in today's money", "more than the cheapest"], [row("cash", Q(price), worth, cash), row("loan", fix(input.down) + each * BigInt(input.loan_months), worth, loan), row("lease", L * BigInt(N) + fix(Q(input.lease_first ?? 0).add(input.lease_end ?? 0)), NIL, lease)]) },
  });
}
// no interest anywhere: 12,000 less 2,000 with cash and with the loan; 12 x 500 with the lease
purseCheck("car_choice", { price: 12000, years: 1, worth_at_end: 2000, return_percent: 0, split: "root", down: 0, percent: 0, loan_months: 12, lease_payment: 500 }, { value: Q(6000), steps: { "cost with cash": Q(10000), "cost with the loan": Q(10000) } });
purseCheck("car_choice", { price: 12000, years: 1, worth_at_end: 2000, return_percent: 0, split: "root", down: 0, percent: 0, loan_months: 12, lease_payment: 1000 }, { value: Q(10000), test: (r) => (/own money/.test(r.answer.steps.at(-1).note) ? "" : `of equal ways it is the first one: ${r.answer.steps.at(-1).note}`) });
t.refuses("car_choice", { price: 12000, years: 1, worth_at_end: 2000, return_percent: 0, split: "root", down: 12001, percent: 0, loan_months: 12, lease_payment: 500 }, /more is paid at once/);
t.refuses("car_choice", { price: 12000, years: 1, worth_at_end: 2000, return_percent: 0, split: "root", down: 1, percent: 0, loan_months: 13, lease_payment: 500 }, /loan_months|12/);
t.refuses("car_choice", { price: 12000, years: 51, worth_at_end: 2000, return_percent: 0, split: "root", down: 1, percent: 0, loan_months: 13, lease_payment: 500 }, /50/);

// Budgets and what people owe each other ------------------------------------------------------------------------------------------
for (let i = 0; i < 170; i++) {
  const round = t.one(purseWays), m = purseMoney(round), costs = t.list(1, 12, () => purse(3000, true)), income = purseMaybe(40, () => (t.chance(10) ? "9999999" : purse(6000, true))), have = purseMaybe(70, () => purse(60000, true)), save = purseMaybe(50, () => purse(900)), months = t.chance(5) ? 120 : t.pick(1, 12);
  const need = sum(costs.map((x) => Q(x))).sub(income ?? 0).max(0), fund = m(need.mul(months)), missing = fund.sub(m(have ?? 0)).max(0);
  purseCheck("emergency_fund", { costs: t.chance(50) ? costs.join(" ") : costs, months, income, have, save, round }, {
    value: fund, steps: { "needed each month": need, fund, "still missing": missing, "lasts now in months": need.sign ? m(have ?? 0).div(need) : null, "months of saving": save ? missing.div(save).ceil() : null, "money to keep": fund },
  });
}
purseCheck("emergency_fund", { costs: "1000 500", months: 6, income: 500, have: 1000, save: 2500 }, { value: Q(6000), steps: { "months of saving": Q(2) } });
purseCheck("emergency_fund", { costs: "1000 500", months: 6, income: 500, have: 1000, save: "2499.99" }, { value: Q(6000), steps: { "months of saving": Q(3) } });
t.refuses("emergency_fund", { costs: "", months: 6 }, /costs/);
t.refuses("emergency_fund", { costs: "10 -5", months: 6 }, /costs|below 0|0 or more/);
t.refuses("emergency_fund", { costs: "10", months: 0 }, /months/);
t.refuses("emergency_fund", { costs: "10", months: 121 }, /120/);
t.refuses("emergency_fund", { costs: "10", months: 3, save: 0 }, /set aside each month must be above 0/);

const OWN = ["House", "Gold", "Deposits", "Car", "Funds", "Cash"], OWE = ["Home loan", "Card", "Bills", "Friend"];
for (let i = 0; i < 160; i++) {
  const owned = purseNames(t.pick(1, 9), OWN).map((n) => [n, purse(90000, true)]), owed = purseMaybe(70, () => purseNames(t.pick(1, 6), OWE).map((n) => [n, purse(50000, true)])), before = purseMaybe(50, () => t.decimal(-90000, 90000, t.pick(0, 3)));
  const O = sum(owned.map((r) => Q(r[1]))), D = sum((owed ?? []).map((r) => Q(r[1]))), net = O.sub(D), table = (rows, all) => purseTable(["name", "amount", "part in percent"], [...rows.map(([n, a]) => [n, Q(a), all.sign ? Q(a).div(all).mul(100) : null]), ["total", all, all.sign ? Q(100) : null]]);
  purseCheck("net_worth", { owned: purseGive(["name", "amount"], owned), owed: owed && purseGive(["name", "amount"], owed), before }, {
    value: net, steps: { owned: O, owed: D, "owed in percent of owned": O.sign ? D.div(O).mul(100) : null, change: before === undefined ? null : net.sub(before), "net worth": net },
    tables: owed ? { Owned: table(owned, O), Owed: table(owed, D) } : { Owned: table(owned, O) },
  });
}
t.refuses("net_worth", { owned: "A=5;A=6" }, /A|name|twice/);
t.refuses("net_worth", { owned: "A=-5" }, /amount|below 0|0 or more/);
t.refuses("net_worth", { owned: "" }, /possessions/);
t.refuses("net_worth", { owned: Array.from({ length: 201 }, (_, i) => `D${i}=10`).join(";") }, /200/);

for (let i = 0; i < 160; i++) {
  const round = t.one(purseWays), m = purseMoney(round), income = Q(purse(9000)).max(20).text(), n = t.pick(1, 7), groups = purseNames(n, ["needs", "wants", "savings", "gifts", "school", "travel", "debts"]), plan = []; let left = Q(100);
  groups.forEach((g, k) => { const p = k === n - 1 && t.chance(50) ? left : left.mul(t.pick(0, 70)).div(100).round(t.pick(0, 2), "down"); plan.push([g, p.text()]); left = left.sub(p); });
  const spending = t.list(1, 14, (k) => [`${t.one(["Rent", "Food", "Bus", "Fund", "Trip"])} ${k + 1}`, t.one(groups), pursePart(income, t.pick(0, 30)).round(t.pick(0, 4)).text()]), I = m(income); if (!I.sign) continue;
  let so = NIL, before = NIL; const plans = plan.map(([, p]) => { so = so.add(p); const now = m(pursePart(I, so)), mine = now.sub(before); before = now; return mine; }), paid = spending.map((s) => m(s[2])), all = sum(paid), percent = (x) => x.div(I).mul(100);
  const rows = plan.map(([g, p], k) => { const spent = sum(paid.filter((_, j) => spending[j][1] === g)); return [g, Q(p), plans[k], spent, plans[k].sub(spent), percent(spent)]; });
  purseCheck("home_budget", { income, plan: purseGive(["group", "percent"], plan), spending: purseGive(["name", "group", "amount"], spending), round }, {
    value: I.sub(all), steps: { planned: before, spent: all, "spent in percent": percent(all), "groups above the plan": Q(rows.filter((r) => r[4].sign < 0).length), left: I.sub(all) },
    tables: { Groups: purseTable(["group", "percent", "plan", "spent", "less than the plan", "spent in percent"], [...rows, ["total", so, before, all, before.sub(all), percent(all)]]), Spending: purseTable(["name", "group", "amount", "part in percent"], spending.map((s, k) => [s[0], s[1], paid[k], percent(paid[k])])) },
  });
}
t.refuses("home_budget", { income: 100, plan: "needs=60;wants=41", spending: "Rent=needs=10" }, /100/);
t.refuses("home_budget", { income: 100, plan: "needs=60;wants=40", spending: "Rent=need=10" }, /need/);
t.refuses("home_budget", { income: 100, plan: "needs=60;needs=40", spending: "Rent=needs=10" }, /needs|twice|once/);
t.refuses("home_budget", { income: 0, plan: "needs=60", spending: "Rent=needs=10" }, /income/);

/** The smallest number of payments: everybody who is not even, less the most groups that are even among themselves. */
const fewestPayments = (units) => {
  const open = units.filter((x) => x !== 0n), n = open.length, all = new Array(1 << n).fill(0n), groups = new Int8Array(1 << n);
  for (let set = 1; set < 1 << n; set++) {
    const low = 31 - Math.clz32(set & -set); all[set] = all[set & (set - 1)] + open[low]; let best = 0;
    for (let k = 0; k < n; k++) if (set >> k & 1) best = Math.max(best, groups[set ^ (1 << k)]);
    groups[set] = best + (all[set] === 0n ? 1 : 0);
  }
  return n - groups[(1 << n) - 1];
};
const PEOPLE = ["Asha", "Ben", "Carla", "Dev", "Eva", "Finn", "Gita", "Hans", "Ines", "Jai", "Kim", "Lena", "Max", "Nia"];
const costCase = (people, costs, places) => {
  const unit = 10n ** BigInt(places ?? 2), name = people.map((p) => p[0]), part = people.map((p) => Q(p[1] ?? 1)), paid = name.map(() => NIL), own = name.map(() => NIL);
  for (const [by, amount, for_] of costs) {
    const who = for_ ? name.map((_, i) => i).filter((i) => for_.split(" ").includes(name[i])) : name.map((_, i) => i), pieces = shareUnits(Q(amount).mul(unit), who.map((i) => part[i]));
    const at = name.indexOf(by); paid[at] = paid[at].add(amount); who.forEach((i, k) => { own[i] = own[i].add(pieces[k].div(unit)); });
  }
  const gets = name.map((_, i) => paid[i].sub(own[i])), open = gets.filter((x) => x.sign).length, all = sum(paid), input = { people: purseGive(["name", "part"], people), costs: purseGive(["by", "amount", "for"], costs), places };
  return purseCheck("share_costs", input, {
    value: open <= 12 ? Q(fewestPayments(gets.map((x) => x.mul(unit).top))) : Array.from({ length: open }, (_, k) => Q(k)), steps: { "all costs": all },
    test: (r) => {
      const tables = r.answer.tables, people_ = tables.find((x) => x.name === "People"), pay = tables.find((x) => x.name === "Payments"), rows = [...name.map((n, i) => [n, paid[i], own[i], gets[i]]), ["total", all, all, NIL]];
      if (!people_ || people_.columns.join("|") !== "name|paid|own part|gets back" || people_.rows.length !== rows.length) return `the table People: ${JSON.stringify(people_)}`;
      for (let i = 0; i < rows.length; i++) for (let c = 0; c < 4; c++) if (c ? !Q(people_.rows[i][c] ?? "x").eq(rows[i][c]) : people_.rows[i][0] !== rows[i][0]) return `People, ${rows[i][0]}, ${people_.columns[c]} is ${people_.rows[i][c]}, not ${rows[i][c]}`;
      if (pay && pay.columns.join("|") !== "from|to|amount") return `the columns of Payments are ${pay.columns}`;
      const end = gets.slice(); let moved = NIL; const list = pay?.rows ?? [];
      for (const [from, to, amount] of list) { const a = name.indexOf(from), b = name.indexOf(to), x = Q(amount); if (a < 0 || b < 0 || a === b || x.sign <= 0 || !x.mul(unit).eq(x.mul(unit).floor())) return `a strange payment: ${from} ${to} ${amount}`; end[a] = end[a].add(x); end[b] = end[b].sub(x); moved = moved.add(x); }
      const odd = end.findIndex((x) => x.sign); if (odd >= 0) return `after the payments ${name[odd]} still has ${end[odd]}`;
      if (String(list.length) !== r.value) return `there are ${list.length} payments, and the value is ${r.value}`;
      const line = r.answer.steps.find((s) => s.name === "to be moved"); if (!line || !Q(line.value).eq(moved)) return `"to be moved" is ${line?.value}, not ${moved}`;
      const note = r.answer.steps.at(-1).note; return (open <= 12 ? /proven/.test(note) && !/not proven/.test(note) : /not proven/.test(note)) ? "" : `the note says "${note}" with ${open} people who are not even`;
    },
  });
};
for (let i = 0; i < 190; i++) {
  const n = t.chance(12) ? t.pick(13, 14) : t.pick(2, 9), names = PEOPLE.slice(0, n), places = t.one([undefined, undefined, 0, 2, 3]), even = t.chance(40), simple = t.chance(40);
  const people = names.map((x) => (t.chance(25) && !even ? [x, t.one(["2", "0.5", "1.5", "3"])] : [x]));
  const costs = t.list(1, n * 2, () => { const who = t.chance(45) ? undefined : names.filter(() => t.chance(45)); const amount = t.chance(4) ? "0" : simple ? String(t.pick(1, 9) * 60) : Q(t.decimal(1, 900, places ?? 2)).round(places ?? 2).text(); return who?.length ? [t.one(names), amount, who.join(" ")] : [t.one(names), amount]; });
  costCase(people, costs, places);
}
/** People whose debts to each other are made of hidden groups: here one payment less than people is far from the best. */
for (let i = 0; i < 40; i++) {
  const names = PEOPLE.slice(0, t.pick(6, 12)), mix = names.slice().sort(() => t.pick(0, 1) - 0.5), costs = [];
  for (let k = 0; k < mix.length;) { const size = Math.min(t.pick(2, 3), mix.length - k), group = mix.slice(k, k + size); k += size; for (let j = 0; j + 1 < size; j++) costs.push([group[j + 1], String(t.pick(1, 30)), group[0]]); }
  costCase(names.map((x) => [x]), costs, 0);
}
costCase(PEOPLE.slice(0, 3).map((x) => [x]), [["Asha", "100"]], undefined); // 33.34, 33.33, 33.33
costCase(PEOPLE.slice(0, 3).map((x) => [x]), [["Asha", "0"]], undefined);
costCase(PEOPLE.slice(0, 2).map((x) => [x]), [["Asha", "50"], ["Ben", "50"]], undefined);
t.refuses("share_costs", { people: "Asha", costs: "Asha=10" }, /2/);
t.refuses("share_costs", { people: "Asha;Ben", costs: "Carla=10" }, /Carla/);
t.refuses("share_costs", { people: "Asha;Ben", costs: "Asha=10=Carla" }, /Carla/);
t.refuses("share_costs", { people: "Asha;Ben", costs: "Asha=10=Ben Ben" }, /Ben/);
t.refuses("share_costs", { people: "Asha;Asha", costs: "Asha=10" }, /Asha/);
t.refuses("share_costs", { people: "Asha;Ben", costs: "Asha=10.001" }, /decimals|places/);
t.refuses("share_costs", { people: "Asha;Ben", costs: "Asha=-10" }, /amount|below 0|0 or more/);
t.refuses("share_costs", { people: "Asha Rao;Ben", costs: "Ben=10" }, /blank|Asha/);
t.refuses("share_costs", { people: "Asha=0;Ben", costs: "Ben=10" }, /part|above 0/);

// Plans with returns ----------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const round = t.one(purseWays), m = purseMoney(round), price = purse(900), years = t.chance(8) ? t.pick(30, 100) : t.pick(1, 12), every = purseEvery(), n = PERIODS[every ?? "month"], rise_percent = purseMaybe(70, () => purseRate(t.chance(15) ? -20 : 0, years > 20 ? 5 : 15)), return_percent = purseMaybe(60, () => purseRate(t.chance(10) ? -20 : 0, years > 20 ? 8 : 14)), split = purseMaybe(60, purseSplit), all = Q(price).mul(n * years), buy = purseMaybe(60, () => (t.chance(15) ? m(price).mul(t.pick(1, n)).text() : all.mul(t.pick(5, 180)).div(100).round(2, "up").text()));
  if (buy !== undefined && !Q(buy).sign) continue;
  let exact = Q(price), so = NIL, saved = 0n, at = 0, count = 0; const rows = [], r = return_percent && periodRate(return_percent, n, split ?? "root");
  for (let y = 1; y <= years; y++) { const now = m(exact), from = so; for (let k = 0; k < n; k++) { so = so.add(now); count += 1; if (!at && buy && so.gt(buy)) at = count; if (r !== undefined) saved = saved + fix(now) + times(saved + fix(now), r); } rows.push([Q(y), now, so.sub(from), so]); exact = R.trim(exact.add(pursePart(exact, rise_percent ?? 0))); }
  purseCheck("subscription_cost", { price, years, every, rise_percent, return_percent, split, buy, round }, {
    value: so, steps: { "if saved instead": return_percent ? m(saved) : null, "payments until buying is cheaper": buy ? Q(at) : null, "paid in all": so },
    tables: { Years: purseTable(["year", "price", "paid in the year", "paid so far"], rows) },
  });
}
purseCheck("subscription_cost", { price: 10, years: 1, buy: 120 }, { value: Q(120), steps: { "payments until buying is cheaper": NIL } });
purseCheck("subscription_cost", { price: 10, years: 1, buy: "119.99" }, { value: Q(120), steps: { "payments until buying is cheaper": Q(12) } });
purseCheck("subscription_cost", { price: 100, years: 2, every: "year", rise_percent: 10, return_percent: 10 }, { value: Q(210), steps: { "if saved instead": Q(242) } });
t.refuses("subscription_cost", { price: 0, years: 1 }, /price/);
t.refuses("subscription_cost", { price: 10, years: 101 }, /100/);
t.refuses("subscription_cost", { price: 10, years: 1, buy: 0 }, /buy/);
t.refuses("subscription_cost", { price: 10, years: 1, rise_percent: -91 }, /90/);

for (let i = 0; i < 160; i++) {
  const round = t.one(purseWays), m = purseMoney(round), amount = purse(200000), parts = t.pick(1, t.chance(5) ? 120 : 24), single = t.chance(20), wait_percent = purseMaybe(60, () => t.decimal(0, 1, 2));
  const returns = Array.from({ length: single ? 1 : parts + t.pick(0, 12) }, () => (t.chance(3) ? t.decimal(-90, 60, 1) : t.decimal(-9, 10, 2))), all = single ? Array(parts).fill(returns[0]) : returns;
  const grow = (x, p) => x + times(x, fix(Q(p).div(100))), part = over(fix(amount), fix(parts)); let lump = fix(amount), waits = fix(amount), inside = 0n; const rows = [];
  all.forEach((p, k) => { if (k < parts) { waits -= part; inside += part; } if (k === parts - 1 && !wait_percent) waits = 0n; lump = grow(lump, p); inside = grow(inside, p); waits = grow(waits, wait_percent ?? 0); rows.push([Q(k + 1), Q(p), m(lump), m(inside), m(back(waits).round(45)), m(inside + waits)]); });
  purseCheck("lump_or_monthly", { amount, parts, returns: returns.join(" "), wait_percent, round }, { value: m(back(lump - inside - waits).round(40)), steps: { "all at once": purseAll(lump), "in parts": purseAll(inside + waits), "at once is better by": m(back(lump - inside - waits).round(40)) }, tables: { Periods: purseTable(["period", "return", "all at once", "invested", "waiting", "in parts"], rows) } });
}
purseCheck("lump_or_monthly", { amount: 100, parts: 2, returns: "-50 100" }, { value: Q(-50) }); // at once 100; in parts 50 > 25, then 75 > 150
purseCheck("lump_or_monthly", { amount: 100, parts: 1, returns: "7" }, { value: NIL });
t.refuses("lump_or_monthly", { amount: 100, parts: 3, returns: "1 2" }, /returns|3/);
t.refuses("lump_or_monthly", { amount: 100, parts: 2, returns: "1 -100" }, /100/);
t.refuses("lump_or_monthly", { amount: 0, parts: 2, returns: "1 2" }, /amount/);
t.refuses("lump_or_monthly", { amount: 100, parts: 0, returns: "1 2" }, /parts/);

for (let i = 0; i < 160; i++) {
  const round = t.one(purseWays), m = purseMoney(round), amount = purse(300000), count = t.pick(1, t.chance(5) ? 300 : 36), every = purseEvery(), n = PERIODS[every ?? "month"], split = purseSplit(), when = t.one([undefined, "beginning", "end"]), move = t.chance(10) ? Q(amount).add(5).text() : Q(amount).mul(t.pick(50, 200)).div(100).div(count).round(2, "up").text(), fee_percent = purseMaybe(50, () => (t.chance(5) ? "100" : t.decimal(0, 15, 2)));
  const long = count / n > 15, percent_from = purseRate(t.chance(10) ? -20 : 0, long ? 6 : 12), percent_to = purseRate(t.chance(15) ? -30 : 0, long ? 9 : 20), a = periodRate(percent_from, n, split), b = periodRate(percent_to, n, split), keep = fix(Q(1).sub(Q(fee_percent ?? 0).div(100)));
  let one = fix(amount), two = 0n, stays = one, all = times(one, keep); const rows = [], grow = () => { one += times(one, a); two += times(two, b); };
  for (let k = 1; k <= count; k++) { if (when === "end") grow(); const moved = lesser(one, fix(move)); one -= moved; two += times(moved, keep); if (when !== "end") grow(); stays += times(stays, a); all += times(all, b); rows.push([Q(k), m(moved), m(one), m(two), m(one + two)]); }
  purseCheck("transfer_plan", { amount, move, percent_from, percent_to, count, split, every, when, fee_percent, round }, {
    value: m(one + two), steps: { "rate of the first fund": back(a * 100n), "rate of the second fund": back(b * 100n), "first fund": purseAll(one), "second fund": purseAll(two), "if nothing moves": m(stays), "if all moves at once": m(all), together: m(one + two) },
    tables: { Periods: purseTable(["period", "moved", "first fund", "second fund", "together"], rows) },
  });
}
purseCheck("transfer_plan", { amount: 100, move: 60, percent_from: 0, percent_to: 0, count: 3, split: "root", fee_percent: 10 }, { value: Q(90) });
t.refuses("transfer_plan", { amount: 100, move: 0, percent_from: 0, percent_to: 0, count: 3, split: "root" }, /move/);
t.refuses("transfer_plan", { amount: 100, move: 10, percent_from: 0, percent_to: 0, count: 5201, split: "root" }, /5200/);
t.refuses("transfer_plan", { amount: 100, move: 10, percent_from: 0, percent_to: 0, count: 5, split: "root", fee_percent: 101 }, /100/);
t.refuses("transfer_plan", { amount: 100, move: 10, percent_from: 0, percent_to: 0, count: 5 }, /split/);

for (let i = 0; i < 150; i++) {
  const round = t.one(purseWays), m = purseMoney(round), amount = t.chance(15) ? "0" : purse(200000), payment = amount === "0" ? purse(3000) : purseMaybe(60, () => purse(3000, true)), years = t.chance(5) ? t.pick(40, 100) : t.pick(1, 25), every = purseEvery(), n = PERIODS[every ?? "month"], split = purseSplit(), when = t.one([undefined, "beginning", "end"]);
  const input = { amount, percent: purseRate(t.chance(10) ? -20 : 0, 12), fee_percent: t.chance(4) ? "0" : t.chance(4) ? "60" : t.decimal(0, 3, 2), years, split, payment, other_fee: purseMaybe(50, () => t.decimal(0, 2, 2)), every, when, round }, pay = fix(payment ?? 0);
  const g = UNIT + periodRate(input.percent, n, split), keep = (fee) => (split === "divided" ? UNIT - fix(Q(fee).div(100).div(n)) : UNIT + periodRate(Q(fee).neg().text(), n, "root")), low = keep(input.other_fee ?? "0"), high = keep(input.fee_percent);
  let a = fix(amount), b = a, paid = Q(amount); const rows = [], step = (x, k) => (when === "beginning" ? times(times(x + pay, g), k) : times(times(x, g), k) + pay);
  for (let y = 1; y <= years; y++) { for (let k = 0; k < n; k++) { a = step(a, low); b = step(b, high); paid = paid.add(payment ?? 0); } rows.push([Q(y), m(paid), m(a), m(b), m(back(a - b).round(40))]); }
  purseCheck("fee_drag", input, {
    value: m(back(a - b).round(40)), steps: { "growth of a period with the lower fee": back(times(g, low)), "growth of a period with the fee": back(times(g, high)), "with the lower fee": purseAll(a), "with the fee": purseAll(b), "lost in percent": back(over(a - b, a) * 100n).round(45), "lost to fees": m(back(a - b).round(40)) },
    tables: { Years: purseTable(["year", "paid in", "with the lower fee", "with the fee", "lost"], rows) },
  });
}
purseCheck("fee_drag", { amount: 1000, percent: 10, fee_percent: 10, years: 1, split: "root", every: "year" }, { value: Q(110) }); // 1,100 without, 990 with the fee
t.refuses("fee_drag", { amount: 0, percent: 10, fee_percent: 1, years: 1, split: "root" }, /amount|payment/);
t.refuses("fee_drag", { amount: 10, percent: 10, fee_percent: 100, years: 1, split: "root" }, /100/);
t.refuses("fee_drag", { amount: 10, percent: 10, fee_percent: -1, years: 1, split: "root" }, /fee must be/);

for (let i = 0; i < 150; i++) {
  const round = t.one(purseWays), m = purseMoney(round), payment = purse(5000), years = t.pick(2, t.chance(5) ? 60 : 30), wait = t.pick(1, years - 1), every = purseEvery(), n = PERIODS[every ?? "month"], split = purseSplit(), when = t.one([undefined, "beginning", "end"]), percent = purseRate(t.chance(10) ? -20 : 0, 12), rate = periodRate(percent, n, split), first = when ?? "end";
  const now = walkSavings(0n, fix(payment), rate, n * years, first), later = walkSavings(0n, fix(payment), rate, n * (years - wait), first), one = walkSavings(0n, UNIT, rate, n * (years - wait), first), input = { payment, percent, years, wait, split, every, when, round };
  const reply = purseCheck("cost_of_waiting", input, { value: m(now).sub(m(later)), steps: { "beginning now": m(now), "beginning later": m(later), "not paid in": purseAll(Q(payment).mul(wait * n)), "payment that catches up": m(over(now, one)), "cost of waiting": m(now).sub(m(later)) } });
  const plan = ask("savings_plan", { payment, percent, count: n * years, split, every, when, round });
  if (reply && plan.ok) t.holds("cost_of_waiting", input, Q(reply.answer.steps.find((s) => s.name === "beginning now").value).sub(plan.value).abs().cmp(round === "none" ? Q(plan.value).div(10n ** 13n).add(Q(1n, 10n ** 13n)) : 0) <= 0, `savings_plan gives ${plan.value}`);
}
purseCheck("cost_of_waiting", { payment: 100, percent: 0, years: 10, wait: 4, split: "root", every: "year" }, { value: Q(400), steps: { "payment that catches up": Q("166.67") } });
t.refuses("cost_of_waiting", { payment: 100, percent: 5, years: 10, wait: 10, split: "root" }, /wait/);
t.refuses("cost_of_waiting", { payment: 100, percent: 5, years: 1, wait: 1, split: "root" }, /years|2/);
t.refuses("cost_of_waiting", { payment: 0, percent: 5, years: 10, wait: 1, split: "root" }, /payment/);

t.end();
