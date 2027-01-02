// Claim: exchange rates, the parity rules, protection against rates, netting and the price of an export (version 1.6) give what
// their descriptions say, refuse what would mislead, add up to the last digit, and every printed line gives its result again.
//
// How the right values are worked out, from the descriptions alone. Nearly everything is a deal between two accounts:
//   rates              somebody changes money at the bank and back, step by step; the bank buys at the bid and sells at the ask.
//   parity, forwards   money is really borrowed, changed, lent for the days, changed back and paid back; what is left is the gain.
//                      At the forward rate that is found nothing may be left, in both directions.
//   hedges             the foreign amount and the own one are two accounts, and both must end as they should.
//   netting            each company has one purse. All debts are paid in full, and what each purse has then is its net. The payments
//                      of the plan are made in the same way, and everybody must have the same as before. The smallest number of them
//                      comes from looking for the most groups that are even among themselves.
//   export price       the price is taken apart again from the other end, and nothing but the cost and the profit may be left.
//   hedge ratio        the variance of what is left is added up, and no other ratio near it may leave less.
//   currency swap      each payment goes back to today by the curve of its own currency, one after the other.
// Money that is rounded must be exactly right, and so must every sum of it. Numbers that are not rounded may be off by 1 in
// 10^14. The names, the order and every cell of all tables are compared.
//
//   node proof/abroad.mjs             the same cases for everybody
//   node proof/abroad.mjs 7           other cases
//   node proof/abroad.mjs --spoil     changes some replies on purpose, and must find all of these
import { proof, Q, R, sum } from "./kit.mjs";
import { tableTools } from "./tables.mjs";
import { purseTools, openEnd, fewestPayments, PERIODS } from "./purse.mjs";

const t = proof("abroad");
const abroadTables = tableTools(t), { ways: abroadWays, roundAs: abroadRound, give: abroadGive } = abroadTables;
const { checkWhole: abroadCheck, purse: abroadMoney, rate: abroadRate, maybe: abroadMaybe } = purseTools(t, abroadTables);
const ZIP = Q(0), ONCE = Q(1), HUNDREDS = Q(100), TINY = Q(1n, 10n ** 40n);
const all_ = (x) => openEnd(Q(x));
const lines_ = (steps) => Object.fromEntries(Object.entries(steps).map(([k, v]) => [k, v === null ? null : all_(v)]));
/** Rounded as the caller asked, without the dust of long fractions. */
const abroadRounder = (how, usual = "2") => { const r = abroadRound(how ?? usual); return (x) => r(Q(x).round(40)); };
const hundredth = (x, p) => Q(x).mul(p).div(100);
/** An exchange rate: of yen, of euros, of rupees, and now and then a strange one. */
const someRate = () => { const k = t.pick(1, 12); return k < 4 ? t.decimal("0.5", 2, 4) : k < 9 ? t.decimal(20, 150, t.pick(0, 4)) : k < 11 ? t.decimal("0.005", "0.2", 6) : t.decimal("0.0001", 20000, 5); };
const higher = (rate, most = 3) => Q(rate).mul(Q(1000).add(t.pick(0, most * 10))).div(1000).round(8, "up").text();
const currencyNames = () => (t.chance(50) ? { first: t.one(["USD", "EUR", "GBP"]), second: t.one(["INR", "JPY", "CHF"]) } : {});
const YEARS = [360, 365];
/** What 1 has become after the days. */
const grown = (percent, days, year, interest) => { const time = Q(days).div(year), g = ONCE.add(Q(percent).div(100)); return interest === "yearly" ? (time.bottom === 1n ? R.trim(g.pow(time.top)) : R.pow(g, time)) : ONCE.add(hundredth(time, percent)); };
const someDays = () => (t.chance(8) ? t.pick(1000, 4000) : t.chance(20) ? t.one([1, 360, 365, 730, 720]) : t.pick(1, 400));
const someInterest = () => abroadRate(t.chance(8) ? -2 : 0, 15);

// Rates ------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 130; i++) {
  const before = someRate(), after = t.chance(8) ? before : t.chance(20) ? someRate() : Q(before).mul(t.pick(600, 1500)).div(1000).round(7, "up").text();
  // 100 of the first currency are changed before, and 100 of the second one
  const first = HUNDREDS.mul(after).div(Q(before)).sub(100), second = HUNDREDS.div(after).div(ONCE.div(before)).sub(100);
  abroadCheck("currency_change", { before, after, ...currencyNames() }, { value: all_(first), steps: lines_({ "change of the rate": Q(after).sub(before), "change of the second currency": second, "change of the first currency": first }) });
}
abroadCheck("currency_change", { before: 80, after: 100 }, { value: Q(25), steps: { "change of the second currency": Q(-20) } });
t.refuses("currency_change", { before: 0, after: 100 }, /above 0/);
t.refuses("currency_change", { before: 1, after: -100 }, /below 0/);
t.refuses("currency_change", { before: 1, after: 10000000001 }, /10000000000/);

for (let i = 0; i < 150; i++) {
  const first_bid = someRate(), second_bid = someRate(), first_ask = abroadMaybe(55, () => higher(first_bid)), second_ask = abroadMaybe(55, () => higher(second_bid)), first_way = t.one(["middle-for-first", "first-for-middle"]), second_way = t.one(["second-for-middle", "middle-for-second"]);
  const a1 = first_ask ?? first_bid, a2 = second_ask ?? second_bid;
  // 1 of the first is sold for the middle one, and that for the second. Then the other way: what 1 of the first costs.
  const middle = first_way === "middle-for-first" ? Q(first_bid) : ONCE.div(a1), gets = second_way === "second-for-middle" ? middle.mul(second_bid) : middle.div(a2);
  const needs = first_way === "middle-for-first" ? Q(a1) : ONCE.div(first_bid), costs = second_way === "second-for-middle" ? needs.mul(a2) : needs.div(second_bid), two = first_ask !== undefined || second_ask !== undefined, value = gets.add(costs).div(2);
  abroadCheck("cross_rate", { first_bid, first_way, second_bid, second_way, first_ask, second_ask, ...currencyNames() }, { value: all_(value), steps: lines_({ bid: two ? gets : null, ask: two ? costs : null, "cross rate": value }) });
}
abroadCheck("cross_rate", { first_bid: 2, first_way: "first-for-middle", second_bid: 10, second_way: "second-for-middle" }, { value: Q(5) });
t.refuses("cross_rate", { first_bid: 2, first_way: "first-for-middle", second_bid: 10, second_way: "second-for-middle", first_ask: "1.9" }, /below|ask/);
t.refuses("cross_rate", { first_bid: 2, second_bid: 10, second_way: "second-for-middle" }, /first_way/);
t.refuses("cross_rate", { first_bid: 0, first_way: "first-for-middle", second_bid: 10, second_way: "second-for-middle" }, /above 0/);

for (let i = 0; i < 140; i++) {
  const bid = someRate(), ask = t.chance(8) ? bid : higher(bid), of = t.one([undefined, "middle", "ask", "bid"]), point = abroadMaybe(40, () => t.one(["0.01", "0.0001", "0.25"])), amount = abroadMaybe(60, () => abroadMoney(90000, true)), round = t.one(abroadWays), m = abroadRounder(round);
  const middle = Q(bid).add(ask).div(2), base = of === "ask" ? Q(ask) : of === "bid" ? Q(bid) : middle, lost = amount && Q(amount).mul(ask).sub(Q(amount).mul(bid)), spread = Q(ask).sub(bid), value = spread.div(base).mul(100);
  abroadCheck("bid_ask_spread", { bid, ask, of, point, amount, round, ...currencyNames() }, { value: all_(value), steps: { ...lines_({ spread, middle, "spread in points": spread.div(point ?? "0.0001"), "spread in percent": value }), "lost there and back": amount ? m(lost) : null } });
}
abroadCheck("bid_ask_spread", { bid: 99, ask: 101, amount: 1000 }, { value: Q(2), steps: { "lost there and back": Q(2000), "spread in points": Q(20000) } });
t.refuses("bid_ask_spread", { bid: 2, ask: "1.9" }, /below|ask/);
t.refuses("bid_ask_spread", { bid: 2, ask: "2.1", point: 0 }, /above 0/);
t.refuses("bid_ask_spread", { bid: 2, ask: "2.1", amount: -1 }, /below 0|0 or more/);

for (let i = 0; i < 170; i++) {
  const spot = someRate(), percent_first = someInterest(), percent_second = someInterest(), days = someDays(), year_first = t.one(YEARS), year_second = t.one(YEARS), interest = t.one([undefined, "simple", "yearly"]), point = abroadMaybe(30, () => "0.01"), round = t.chance(50) ? undefined : t.one(abroadWays), m = abroadRounder(round, "4");
  const one = grown(percent_first, days, year_first, interest), two = grown(percent_second, days, year_second, interest);
  // borrow 1 of the second currency, buy the first, lend it: the rate that just pays the loan back
  const have = ONCE.div(spot).mul(one), exact = two.div(have);
  if (Q(spot).mul(two).sub(exact.mul(one)).abs().gt(TINY)) throw new Error("the other direction earns something");
  abroadCheck("forward_currency_rate", { spot, percent_first, percent_second, days, year_first, year_second, interest, point, round, ...currencyNames() }, {
    value: m(exact), steps: { ...lines_({ "growth of the first currency": one, "growth of the second currency": two, "forward rate exactly": exact, "forward points": exact.sub(spot).div(point ?? "0.0001"), "premium in percent a year": exact.div(spot).sub(1).mul(year_second).div(days).mul(100) }), "forward rate": m(exact) },
  });
}
abroadCheck("forward_currency_rate", { spot: 100, percent_first: 0, percent_second: 10, days: 365, year_first: 360, year_second: 365 }, { value: Q(110), steps: { "premium in percent a year": Q(10) } });
abroadCheck("forward_currency_rate", { spot: 100, percent_first: 10, percent_second: 21, days: 730, year_first: 365, year_second: 365, interest: "yearly" }, { value: Q(121) });
t.refuses("forward_currency_rate", { spot: 100, percent_first: 0, percent_second: 10, days: 0, year_first: 360, year_second: 365 }, /days/);
t.refuses("forward_currency_rate", { spot: 100, percent_first: 0, percent_second: 10, days: 10, year_first: 364, year_second: 365 }, /360/);
t.refuses("forward_currency_rate", { spot: 100, percent_first: 0, percent_second: 10, days: 10, year_second: 365 }, /year_first/);
t.refuses("forward_currency_rate", { spot: 100, percent_first: -90, percent_second: 10, days: 800, year_first: 360, year_second: 365 }, /./); // simple interest of -90% for 800 days: less than nothing is left

for (let i = 0; i < 130; i++) {
  const rate = someRate(), price_first = t.decimal(20, 300, 2), price_second = t.decimal(20, 20000, 2), old = t.chance(65), rate_before = old ? higher(rate, 20) : undefined, price_first_before = old ? t.decimal(20, 300, 2) : undefined, price_second_before = old ? t.decimal(20, 20000, 2) : undefined;
  // one basket is sold in the first country, the money is changed, and baskets are bought in the second one
  const baskets = (r, p, q) => Q(p).mul(r).div(q), now = baskets(rate, price_first, price_second), was = old && baskets(rate_before, price_first_before, price_second_before);
  abroadCheck("real_exchange_rate", { rate, price_first, price_second, rate_before, price_first_before, price_second_before, ...currencyNames() }, { value: all_(now), steps: lines_({ "real rate before": old ? was : null, "change of the rate in percent": old ? Q(rate).div(rate_before).sub(1).mul(100) : null, "real change in percent": old ? now.div(was).sub(1).mul(100) : null, "real exchange rate": now }) });
}
abroadCheck("real_exchange_rate", { rate: 80, price_first: 5, price_second: 200 }, { value: Q(2) });
t.refuses("real_exchange_rate", { rate: 80, price_first: 5, price_second: 200, rate_before: 70 }, /before/);
t.refuses("real_exchange_rate", { rate: 80, price_first: 0, price_second: 200 }, /above 0/);

const shortZero = (x) => (x.abs().cmp(Q(1n, 10n ** 15n)) < 0 ? ZIP : x);
for (let i = 0; i < 190; i++) {
  const kind = t.one(["covered", "uncovered"]), spot_bid = someRate(), days = someDays(), year_first = t.one(YEARS), year_second = t.one(YEARS), interest = t.one([undefined, "simple", "yearly"]), lend_first = someInterest(), lend_second = someInterest(), spot_ask = abroadMaybe(50, () => higher(spot_bid, 1)), borrow_first = abroadMaybe(50, () => Q(lend_first).add(t.decimal(0, 3, 2)).text()), borrow_second = abroadMaybe(50, () => Q(lend_second).add(t.decimal(0, 3, 2)).text());
  const g = (p, y) => grown(p, days, y, interest), fair = Q(spot_bid).mul(g(lend_second, year_second)).div(g(lend_first, year_first)), later_bid = fair.mul(t.chance(20) ? 1000 : t.pick(960, 1040)).div(1000).round(t.pick(4, 8), "up").text(), later_ask = abroadMaybe(50, () => higher(later_bid, 1)), amount = abroadMaybe(60, () => abroadMoney(90000, true)), round = t.one(abroadWays), m = abroadRounder(round);
  const sa = spot_ask ?? spot_bid, la = later_ask ?? later_bid, debtFirst = g(borrow_first ?? lend_first, year_first), debtSecond = g(borrow_second ?? lend_second, year_second);
  // way 1: 100 of the second currency are borrowed; way 2: 100 of the first
  let money = HUNDREDS.div(sa); money = money.mul(g(lend_first, year_first)).mul(later_bid); const way1 = shortZero(R.trim(money.sub(HUNDREDS.mul(debtSecond))));
  let other = HUNDREDS.mul(spot_bid).mul(g(lend_second, year_second)).div(la); const way2 = shortZero(R.trim(other.sub(HUNDREDS.mul(debtFirst)))), best = way1.max(way2).max(0);
  abroadCheck("interest_parity", { kind, spot_bid, later_bid, lend_first, lend_second, days, year_first, year_second, spot_ask, later_ask, borrow_first, borrow_second, interest, amount, round, ...currencyNames() }, {
    value: all_(best), steps: { ...lines_({ "highest later bid without a gain": R.trim(debtSecond.mul(sa).div(g(lend_first, year_first))), "lowest later ask without a gain": R.trim(Q(spot_bid).mul(g(lend_second, year_second)).div(debtFirst)), "borrowing the second currency": way1, "borrowing the first currency": way2, "earned in percent": best }), gain: amount ? m(hundredth(amount, best)) : null },
  });
}
// 100 borrowed at 10% buys 1, which grows by 5% to 1.05 and is sold at 110: 115.5 - 110
abroadCheck("interest_parity", { kind: "covered", spot_bid: 100, later_bid: 110, lend_first: 5, lend_second: 10, days: 365, year_first: 365, year_second: 365, amount: 1000 }, { value: Q("5.5"), steps: { gain: Q(55) } });
abroadCheck("interest_parity", { kind: "covered", spot_bid: 100, later_bid: 110, lend_first: 0, lend_second: 10, days: 365, year_first: 360, year_second: 365, amount: 1000 }, { value: ZIP, steps: { gain: ZIP } });
// a very large amount: the gain is worked out with all digits of the percentage, and not with the 15 that are shown
{
  const way1 = ONCE.add(Q("4.5").mul(90).div(36000)).div(85).mul("86.01").sub(ONCE.add(Q("6.5").mul(90).div(36500)));
  abroadCheck("interest_parity", { kind: "covered", spot_bid: 85, later_bid: "86.01", lend_first: "4.5", lend_second: "6.5", days: 90, year_first: 360, year_second: 365, amount: "899992222222223" }, { value: all_(way1.mul(100)), steps: { gain: way1.mul("899992222222223").round(2) } });
}
t.refuses("interest_parity", { kind: "covered", spot_bid: 100, later_bid: 110, lend_first: 5, lend_second: 10, days: 365, year_first: 365, year_second: 365, spot_ask: 99 }, /below|ask/);
t.refuses("interest_parity", { kind: "sure", spot_bid: 100, later_bid: 110, lend_first: 5, lend_second: 10, days: 365, year_first: 365, year_second: 365 }, /covered/);
t.refuses("interest_parity", { kind: "covered", spot_bid: 100, later_bid: 110, lend_first: 5, lend_second: 10, days: 365, year_first: 365, year_second: 366 }, /360|365/);

for (let i = 0; i < 130; i++) {
  if (t.chance(50)) {
    const price_first = t.decimal(1, 300, 2), price_second = t.decimal(1, 20000, 2), spot = abroadMaybe(60, someRate), fits = Q(price_second).div(price_first);
    abroadCheck("purchasing_power_parity", { kind: "absolute", price_first, price_second, spot, ...currencyNames() }, { value: all_(fits), steps: lines_({ "first currency too dear in percent": spot ? Q(spot).div(fits).sub(1).mul(100) : null, "rate that fits": fits }) });
    continue;
  }
  const spot = someRate(), inflation_first = abroadRate(t.chance(15) ? -3 : 0, 20), inflation_second = abroadRate(t.chance(15) ? -3 : 0, 20), years = abroadMaybe(70, () => t.pick(1, t.chance(10) ? 100 : 12));
  let here = Q(1), there = Q(spot); for (let y = 0; y < (years ?? 1); y++) { here = R.trim(here.add(hundredth(here, inflation_first))); there = R.trim(there.add(hundredth(there, inflation_second))); } // a basket of 1 and of `spot`, year by year
  const fits = R.trim(there.div(here));
  abroadCheck("purchasing_power_parity", { kind: "relative", spot, inflation_first, inflation_second, years, ...currencyNames() }, { value: all_(fits), steps: lines_({ "change of the first currency in percent": R.trim(fits.div(spot).sub(1).mul(100)), "rate that fits": fits }) });
}
abroadCheck("purchasing_power_parity", { kind: "absolute", price_first: 5, price_second: 200, spot: 50 }, { value: Q(40), steps: { "first currency too dear in percent": Q(25) } });
abroadCheck("purchasing_power_parity", { kind: "relative", spot: 100, inflation_first: 0, inflation_second: 10, years: 2 }, { value: Q(121) });
t.refuses("purchasing_power_parity", { kind: "absolute", price_first: 5 }, /price_second/);
t.refuses("purchasing_power_parity", { kind: "relative", inflation_first: 0, inflation_second: 10 }, /spot/);
t.refuses("purchasing_power_parity", { kind: "absolute", price_first: 5, price_second: 6, inflation_first: 1 }, /inflation|relative/);
t.refuses("purchasing_power_parity", { kind: "relative", spot: 5, inflation_first: 0, inflation_second: 10, price_first: 6 }, /price|absolute/);

for (let i = 0; i < 150; i++) {
  const find = t.one(["nominal", "real", "inflation", "currency"]), form = t.one([undefined, "exact", "short"]), a = abroadRate(t.chance(15) ? -5 : 0, 20), b = abroadRate(t.chance(15) ? -5 : 0, 20), spot = find === "currency" ? abroadMaybe(60, someRate) : undefined;
  const names = { nominal: ["real", "inflation"], real: ["nominal", "inflation"], inflation: ["nominal", "real"], currency: ["percent_second", "percent_first"] }[find];
  // 100 that grow by both, or 100 whose growth is divided by the other one
  const A = HUNDREDS.add(a), B = HUNDREDS.add(b), exact = (find === "nominal" ? A.mul(B).div(100) : A.div(B).mul(100)).sub(100), short = find === "nominal" ? Q(a).add(b) : Q(a).sub(b), value = form === "short" ? short : exact;
  abroadCheck("fisher_effect", { find, form, [names[0]]: a, [names[1]]: b, spot }, { value: all_(value), steps: lines_({ "the other form": form === "short" ? exact : short, "expected rate": spot ? Q(spot).add(hundredth(spot, value)) : null, [find]: value }) });
}
abroadCheck("fisher_effect", { find: "nominal", real: 10, inflation: 10 }, { value: Q(21), steps: { "the other form": Q(20) } });
t.refuses("fisher_effect", { find: "nominal", real: 10 }, /inflation/);
t.refuses("fisher_effect", { find: "nominal", real: 10, inflation: 10, nominal: 5 }, /nominal/);
t.refuses("fisher_effect", { find: "real", nominal: 10, inflation: 10, spot: 5 }, /spot/);

for (let i = 0; i < 160; i++) {
  const a = someRate(), b = someRate(), fair = ONCE.div(Q(a).mul(b)), c = fair.mul(t.pick(970, 1030)).div(1000).round(10, "up").text(), wide = (x) => abroadMaybe(50, () => higher(x, 1)), asks = [wide(a), wide(b), wide(c)], fee_percent = abroadMaybe(50, () => t.decimal(0, "0.9", 2)), amount = abroadMoney(900000), round = t.one(abroadWays), m = abroadRounder(round);
  const change = (x, rate) => { const y = x.mul(rate); return y.sub(hundredth(y, fee_percent ?? 0)); };
  const way1 = R.trim(change(change(change(Q(amount), a), b), c)), way2 = R.trim(change(change(change(Q(amount), ONCE.div(asks[2] ?? c)), ONCE.div(asks[1] ?? b)), ONCE.div(asks[0] ?? a))), best = way1.max(way2), gain = best.sub(amount).max(0); if (gain.sign && gain.div(amount).cmp(Q(1n, 10n ** 7n)) < 0) continue; // too close to nothing for the digits of a printed line
  abroadCheck("triangular_gain", { amount, second_for_first: a, third_for_second: b, first_for_third: c, second_for_first_ask: asks[0], third_for_second_ask: asks[1], first_for_third_ask: asks[2], fee_percent, round }, {
    value: m(gain), steps: { ...lines_({ "way 1 gives back": way1, "way 2 gives back": way2, "gain in percent": R.trim(gain.div(amount).mul(100)) }), gain: m(gain) },
  });
}
abroadCheck("triangular_gain", { amount: 100, second_for_first: 2, third_for_second: 5, first_for_third: "0.11" }, { value: Q(10) });
abroadCheck("triangular_gain", { amount: 110, second_for_first: 2, third_for_second: 5, first_for_third: "0.1" }, { value: ZIP });
t.refuses("triangular_gain", { amount: 110, second_for_first: 2, third_for_second: 5, first_for_third: "0.1", fee_percent: 100 }, /100/);
t.refuses("triangular_gain", { amount: 110, second_for_first: 2, third_for_second: 5, first_for_third: "0.1", third_for_second_ask: 4 }, /below|ask/);

// What is at risk, and how it is protected ----------------------------------------------------------------------------------------------
const MONEY = ["USD", "EUR", "GBP", "JPY", "CHF"];
for (let i = 0; i < 150; i++) {
  const round = t.one(abroadWays), m = abroadRounder(round), used = MONEY.slice(0, t.pick(1, 5)), rates = used.map((c) => [c, someRate()]), dates = Array.from({ length: t.pick(1, 4) }, () => t.date("2027-01-01", "2028-12-31")), change_percent = abroadMaybe(60, () => (t.chance(10) ? "100" : abroadRate(0, 25)));
  const items = t.list(1, 14, (k) => [`Item ${k + 1}`, t.one(used), (t.chance(45) ? "-" : "") + abroadMoney(90000), t.chance(20) ? undefined : t.one(dates)]), change = change_percent ?? "10";
  const inOut = (list) => { const inn = sum(list.filter((x) => Q(x[2]).sign > 0).map((x) => Q(x[2]))), out = sum(list.filter((x) => Q(x[2]).sign < 0).map((x) => Q(x[2]))).neg(); return [inn, out, inn.sub(out)]; };
  const byDate = used.flatMap((c) => ["", ...[...new Set(dates)].sort()].map((d) => [d || null, items.filter((x) => x[1] === c && (x[3] ?? "") === d)]).filter(([, l]) => l.length).map(([d, l]) => [c, d, ...inOut(l)]));
  const rows = rates.map(([c, r]) => { const s = inOut(items.filter((x) => x[1] === c)); return [c, ...s, Q(r), m(s[2].mul(r))]; }), risk = sum(rows.map((r) => r[5].abs())), total = sum(rows.map((r) => r[5]));
  abroadCheck("currency_exposure", { items: abroadGive(["name", "currency", "amount", "date"], items), rates: abroadGive(["currency", "rate"], rates), change_percent, own: abroadMaybe(50, () => "INR"), round }, {
    value: risk, steps: { "added with the signs": total, "lost in the worst case": m(hundredth(risk, change)), "at risk": risk },
    tables: { Dates: { columns: ["currency", "date", "comes in", "goes out", "net"], rows: byDate }, Currencies: { columns: ["currency", "comes in", "goes out", "net", "rate", "in own currency"], rows: [...rows, ["total", null, null, null, null, total]] } },
  });
}
t.refuses("currency_exposure", { items: "A=USD=100", rates: "EUR=92" }, /USD/);
t.refuses("currency_exposure", { items: "A=USD=100", rates: "USD=92;USD=93" }, /USD/);
t.refuses("currency_exposure", { items: "A=USD=100", rates: "USD=92", change_percent: 101 }, /100/);
t.refuses("currency_exposure", { items: "A=USD=100", rates: "USD=0" }, /above 0/);

for (let i = 0; i < 180; i++) {
  const round = t.one(abroadWays), m = abroadRounder(round), side = t.one(["get", "pay"]), amount = abroadMoney(90000), spot = someRate(), forward = Q(spot).mul(t.pick(950, 1050)).div(1000).round(6, "up").text(), percent_first = someInterest(), percent_second = someInterest(), days = someDays(), year_first = t.one(YEARS), year_second = t.one(YEARS), interest = t.one([undefined, "simple", "yearly"]), rates = t.list(1, 6, () => Q(spot).mul(t.pick(700, 1300)).div(1000).round(5, "up").text());
  const option = t.chance(60), strike = option ? (t.chance(30) ? rates[0] : Q(spot).mul(t.pick(900, 1100)).div(1000).round(4, "up").text()) : undefined, premium = option ? (t.chance(10) ? "0" : Q(spot).mul(t.pick(1, 60)).div(1000).round(5).text()) : undefined, one = grown(percent_first, days, year_first, interest), two = grown(percent_second, days, year_second, interest), get = side === "get";
  // the loan or the deposit in the foreign currency is as large as needed to be `amount` on the last day
  const now = R.trim(Q(amount).div(one)); let foreign = Q(amount).sub(now.mul(one)), own = R.trim(now.mul(spot).mul(two)); if (foreign.abs().gt(TINY.mul(1000000))) throw new Error("the foreign account is not even");
  const sure = m(Q(amount).mul(forward)), market = m(own), best = get ? sure.max(market) : sure.min(market), later = option && R.trim(Q(amount).mul(premium).mul(two)), with_ = (rate) => m(Q(amount).mul(rate).add(get ? later.neg() : later)), pick = (r) => (get ? Q(strike).max(r) : Q(strike).min(r));
  abroadCheck("currency_hedge", { side, amount, spot, forward, percent_first, percent_second, days, year_first, year_second, rates: rates.join(" "), interest, strike, premium, round, ...currencyNames() }, {
    value: best, steps: { forward: sure, "money market": market, "premium at the end": option ? all_(later) : null, "option at worst": option ? with_(strike) : null, "best sure result": best },
    tables: { Results: { columns: ["rate then", "nothing", "forward", "money market", ...(option ? ["option"] : [])], rows: rates.map((r) => [Q(r), m(Q(amount).mul(r)), sure, market, ...(option ? [with_(pick(r))] : [])]) } },
    test: (r) => ((sure.eq(best) ? /forward/ : /money market|loan|borrow/).test(r.answer.steps.at(-1).note) ? "" : `the note says "${r.answer.steps.at(-1).note}"`),
  });
}
t.refuses("currency_hedge", { side: "get", amount: 1, spot: 85, forward: 85, percent_first: 5, percent_second: 5, days: 90, year_first: 360, year_second: 365, rates: "80", strike: 85 }, /premium/);
t.refuses("currency_hedge", { side: "get", amount: 1, spot: 85, forward: 85, percent_first: 5, percent_second: 5, days: 90, year_first: 360, year_second: 365, rates: "" }, /rates/);
t.refuses("currency_hedge", { side: "keep", amount: 1, spot: 85, forward: 85, percent_first: 5, percent_second: 5, days: 90, year_first: 360, year_second: 365, rates: "80" }, /get/);

const FIRMS = ["India", "Germany", "Japan", "Brazil", "Kenya", "Chile", "Spain", "Canada", "Egypt", "Peru", "Korea", "Oman", "Italy", "Ghana"];
const nettingCase = ({ debts, by, rates, cost_percent, own, round }) => {
  const m = abroadRounder(round), rate = new Map(rates ?? []), money = debts.map(([, , a, c]) => m(Q(a).mul(c && c !== own ? rate.get(c) : 1))), names = [...new Set(debts.flatMap((d) => [d[0], d[1]]))], gets = new Map(names.map((n) => [n, ZIP])), pays = new Map(gets);
  debts.forEach(([from, to], k) => { pays.set(from, pays.get(from).add(money[k])); gets.set(to, gets.get(to).add(money[k])); });
  const net = names.map((n) => gets.get(n).sub(pays.get(n))), all = sum(money), moved = sum(net.map((x) => x.max(0))), open = net.filter((x) => x.sign).length, unit = 10n ** 20n, few = open <= 12 ? fewestPayments(net.map((x) => x.mul(unit).round(0).top)) : null;
  const centre = [...names.flatMap((n, i) => (net[i].sign < 0 ? [[n, "centre", net[i].neg()]] : [])), ...names.flatMap((n, i) => (net[i].sign > 0 ? [["centre", n, net[i]]] : []))], table = (r, name) => r.answer.tables.find((x) => x.name === name);
  abroadCheck("netting", { debts: abroadGive(["from", "to", "amount", "currency"], debts), by, rates: rates && abroadGive(["currency", "rate"], rates), cost_percent, own, round }, {
    value: moved, steps: { "moved without netting": all, "payments without netting": Q(money.filter((x) => x.sign).length), ...(by === "centre" ? { "payments with netting": Q(centre.length) } : few === null ? {} : { "payments with netting": Q(few) }), "saved in percent": all.sign ? all_(ONCE.sub(moved.div(all)).mul(100)) : null, "cost saved": cost_percent ? m(hundredth(all.sub(moved), cost_percent)) : null, "moved with netting": moved },
    test: (r) => {
      const rows = [...names.map((n, i) => [n, gets.get(n), pays.get(n), net[i]]), ["total", all, all, ZIP]], list = table(r, "Payments")?.rows ?? [], why = abroadTables.tablesDiffer({ answer: { tables: [table(r, "Companies")] } }, { Companies: { columns: ["company", "gets", "pays", "net"], rows } });
      if (why) return why;
      if (by === "centre") return centre.length || table(r, "Payments") ? abroadTables.tablesDiffer({ answer: { tables: [table(r, "Payments")] } }, { Payments: { columns: ["from", "to", "amount"], rows: centre } }) : "";
      const purseOf = net.slice(); for (const [from, to, a] of list) { const x = names.indexOf(from), y = names.indexOf(to); if (x < 0 || y < 0 || x === y || Q(a).sign <= 0) return `a strange payment: ${from} ${to} ${a}`; purseOf[x] = purseOf[x].add(a); purseOf[y] = purseOf[y].sub(a); }
      const odd = purseOf.findIndex((x) => x.sign); if (odd >= 0) return `after the payments ${names[odd]} still has ${purseOf[odd]}`;
      return few === null ? (list.length < open ? "" : `${list.length} payments for ${open} companies`) : list.length === few ? "" : `${list.length} payments, and ${few} are enough`;
    },
  });
};
for (let i = 0; i < 170; i++) {
  const firms = FIRMS.slice(0, t.chance(12) ? t.pick(13, 14) : t.pick(2, 8)), own = abroadMaybe(60, () => "INR"), rates = abroadMaybe(70, () => ["USD", "EUR", "GBP"].map((c) => [c, someRate()])), simple = t.chance(40);
  const debts = t.list(1, firms.length * 2, () => { const a = t.one(firms), b = t.one(firms.filter((x) => x !== a)), c = rates && t.chance(50) ? t.one(["USD", "EUR", "GBP"]) : own && t.chance(20) ? own : undefined; return [a, b, simple ? String(t.pick(0, 4) * 50) : abroadMoney(90000, true), c]; });
  nettingCase({ debts, by: t.one(["centre", "direct"]), rates, cost_percent: abroadMaybe(50, () => t.decimal(0, 2, 2)), own, round: t.one(abroadWays.filter((w) => w !== "none")) });
}
nettingCase({ debts: [["A", "B", "100"], ["B", "C", "100"], ["C", "A", "100"]], by: "direct" }); // a ring: nothing must move
nettingCase({ debts: [["A", "B", "100"], ["B", "C", "100"], ["C", "A", "100"]], by: "centre" });
nettingCase({ debts: [["A", "B", "0"]], by: "centre", cost_percent: "1" });
t.refuses("netting", { debts: "A=A=5", by: "centre" }, /A/);
t.refuses("netting", { debts: "A=B=5=USD", by: "centre" }, /USD/);
t.refuses("netting", { debts: "A=B=-5", by: "centre" }, /below 0|0 or more/);
// a company that is called like the centre would have to pay itself
t.refuses("netting", { debts: "A=centre=5", by: "centre" }, /centre/);

for (let i = 0; i < 150; i++) {
  const n = t.chance(6) ? t.pick(60, 150) : t.pick(2, 20), futures = Array.from({ length: n }, () => t.decimal(-3, 3, t.pick(1, 3))), own = futures.map((x) => (t.chance(50) ? Q(x).mul(t.pick(50, 130)).div(100).add(t.decimal("-0.5", "0.5", 2)).round(4).text() : t.decimal(-2, 2, 2))), both = t.chance(60), amount = both ? abroadMoney(900000) : undefined, contract_amount = both ? String(t.pick(1, 500) * 10) : undefined, round = t.chance(50) ? undefined : t.one(abroadWays), m = abroadRounder(round, "0");
  const X = futures.map((x) => Q(x)), Y = own.map((x) => Q(x)), mx = sum(X).div(n), my = sum(Y).div(n), xy = sum(X.map((x, k) => x.sub(mx).mul(Y[k].sub(my)))), xx = sum(X.map((x) => x.sub(mx).pow(2))), yy = sum(Y.map((y) => y.sub(my).pow(2))); if (!xx.sign) continue;
  const left = (h) => { const d = Y.map((y, k) => y.sub(X[k].mul(h))), c = sum(d).div(n); return sum(d.map((z) => z.sub(c).pow(2))); }, step = Q(1n, 1000000n);
  // the variance is a parabola of h: three of its points give the lowest one
  const a = left(ZIP), b = left(ONCE), c = left(ONCE.neg()), h = c.sub(b).div(b.add(c).sub(a.mul(2)).mul(2)); if (left(h.add(step)).cmp(left(h)) < 0 || left(h.sub(step)).cmp(left(h)) < 0) throw new Error("this is not the lowest variance");
  abroadCheck("hedge_ratio", { own: own.join(" "), futures: futures.join(" "), amount, contract_amount, round }, {
    value: all_(h), steps: { ...lines_({ "mean of the futures": mx, "mean of your own": my, "sum of products": xy, "sum of squares of the futures": xx, "effectiveness in percent": yy.sign ? a.sub(left(h)).div(a).mul(100) : null, "hedge ratio": h }), contracts: both ? m(h.mul(amount).div(contract_amount)) : null },
  });
}
abroadCheck("hedge_ratio", { own: "2 4 6", futures: "1 2 3", amount: 1000, contract_amount: 100 }, { value: Q(2), steps: { contracts: Q(20), "effectiveness in percent": Q(100) } });
abroadCheck("hedge_ratio", { own: "2 2 2", futures: "1 2 3" }, { value: ZIP, steps: { "effectiveness in percent": null } });
t.refuses("hedge_ratio", { own: "1 2 3", futures: "2 2 2" }, /never change/);
t.refuses("hedge_ratio", { own: "1 2 3", futures: "2 2" }, /3|2|as many/);
t.refuses("hedge_ratio", { own: "1 2 3", futures: "2 3 4", amount: 5 }, /contract_amount/);

for (let i = 0; i < 140; i++) {
  const round = t.one(abroadWays), m = abroadRounder(round), rate_before = someRate(), rate_after = t.chance(8) ? rate_before : Q(rate_before).mul(t.pick(700, 1400)).div(1000).round(6, "up").text(), R0 = Q(rate_before), R1 = Q(rate_after);
  const lines = t.list(1, 7, (k) => [`Line ${k + 1}`, t.chance(55) ? "income" : "cost", t.one(["own", "foreign"]), abroadMoney(90000, true), abroadMaybe(50, () => (t.chance(8) ? "-100" : t.decimal(-30, 40, 1)))]);
  const rows = lines.map(([n, kind, money, a, c]) => { const x = money === "foreign" ? [R0, R1] : [ONCE, ONCE], s = kind === "cost" ? -1 : 1, b = m(Q(a).mul(x[0])).mul(s), z = m(Q(a).add(hundredth(a, c ?? 0)).mul(x[1])).mul(s); return [n, b, z, z.sub(b)]; }), B = sum(rows.map((r) => r[1])), A = sum(rows.map((r) => r[2])), D = A.sub(B), up = R1.div(R0).sub(1).mul(100), part = B.sign > 0 ? D.div(B).mul(100) : null;
  abroadCheck("operating_exposure", { lines: abroadGive(["name", "kind", "money", "amount", "change_percent"], lines), rate_before, rate_after, round }, {
    value: D, steps: { "profit before": B, "profit after": A, "change of the profit": D, ...lines_({ "change of the rate in percent": up, "change of the profit in percent": part, "percent for 1 percent": part && up.sign ? part.div(up) : null }) },
    tables: { Profit: { columns: ["line", "before", "after", "change"], rows: [...rows, ["profit", B, A, D]] } },
  });
}
abroadCheck("operating_exposure", { lines: "S=income=foreign=100;W=cost=own=800", rate_before: 10, rate_after: 11 }, { value: Q(100), steps: { "percent for 1 percent": Q(5) } });
t.refuses("operating_exposure", { lines: "S=income=foreign=100;S=cost=own=800", rate_before: 10, rate_after: 11 }, /S|name/);
t.refuses("operating_exposure", { lines: "S=income=foreign=100=-101", rate_before: 10, rate_after: 11 }, /100/);
t.refuses("operating_exposure", { lines: "S=gain=foreign=100", rate_before: 10, rate_after: 11 }, /income/);

for (let i = 0; i < 150; i++) {
  const side = t.one(["get", "pay"]), amount = abroadMoney(900000), contract_amount = t.one(["1000", "125000", "62500", "12.5", "100"]), ratio = abroadMaybe(50, () => t.decimal("0.1", 2, 4)), round = t.chance(50) ? undefined : t.one(abroadWays), m = abroadRounder(round, "0"), spot = someRate(), near = () => Q(spot).mul(t.pick(900, 1100)).div(1000).round(5, "up").text(), prices = t.chance(75), x = prices ? { futures_now: near(), futures_then: near(), spot_then: near() } : {}, count = m(Q(amount).mul(ratio ?? 1).div(contract_amount)), units = count.mul(contract_amount), get = side === "get";
  let account = ZIP; const steps = {};
  if (prices) { // the futures are sold or bought at the first price and the other way round at the second one; then the money is changed
    const open = units.mul(x.futures_now), shut = units.mul(x.futures_then), gain = get ? open.sub(shut) : shut.sub(open), plain = Q(amount).mul(x.spot_then); account = get ? plain.add(gain) : plain.neg().add(gain);
    Object.assign(steps, { "without the futures": plain, "gain on the futures": gain, "in the end": account.abs().eq(account) === get || !account.sign ? account.mul(get ? 1 : -1) : account.mul(get ? 1 : -1), "rate in the end": account.mul(get ? 1 : -1).div(amount) });
  } else Object.assign(steps, { "without the futures": null, "gain on the futures": null, "in the end": null, "rate in the end": null });
  abroadCheck("currency_futures_hedge", { side, amount, contract_amount, ratio, ...x, round, ...currencyNames() }, { value: count, steps: { "contracts needed": count, ...lines_(steps), contracts: count } });
}
abroadCheck("currency_futures_hedge", { side: "pay", amount: 1000, contract_amount: 100, futures_now: 50, futures_then: 53, spot_then: 52 }, { value: Q(10), steps: { "in the end": Q(49000), "rate in the end": Q(49) } });
t.refuses("currency_futures_hedge", { side: "pay", amount: 1000, contract_amount: 100, futures_now: 50 }, /futures_then|spot_then/);
t.refuses("currency_futures_hedge", { side: "pay", amount: 1000, contract_amount: 0 }, /above 0/);
t.refuses("currency_futures_hedge", { side: "pay", amount: 1000, contract_amount: 10, ratio: 11 }, /10/);

const ADDS = { year: 1, "half-year": 2, quarter: 4, month: 12 };
/** What 1 after `time` years is worth today. */
const worthToday = (curve, time, compounding, between) => {
  const factor = (rate, years) => (compounding === "continuous" ? R.exp(hundredth(rate, years).neg()) : R.pow(ONCE.add(Q(rate).div(100).div(ADDS[compounding ?? "year"])), Q(years).mul(ADDS[compounding ?? "year"]).neg()));
  const points = curve.map(([y, p]) => [Q(y), Q(p)]).sort((a, b) => a[0].cmp(b[0])), after = points.findIndex((p) => p[0].cmp(time) >= 0);
  if (after <= 0) return factor(points.at(after)[1], time); // before the first point, or (-1) after the last one
  const [y1, p1] = points[after], [y0, p0] = points[after - 1], share = time.sub(y0).div(y1.sub(y0));
  if (between !== "factors") return factor(p0.add(p1.sub(p0).mul(share)), time);
  const l0 = R.ln(factor(p0, y0)), l1 = R.ln(factor(p1, y1)); return R.exp(l0.add(l1.sub(l0).mul(share)));
};
for (let i = 0; i < 130; i++) {
  const round = t.one(abroadWays), m = abroadRounder(round), side = t.one(["gets_first", "pays_first"]), spot = someRate(), amount_first = abroadMoney(900000), amount_second = Q(amount_first).mul(spot).mul(t.pick(900, 1100)).div(1000).round(2, "up").text(), every = t.one([undefined, "month", "quarter", "half-year", "year"]), n = PERIODS[every ?? "half-year"], count = t.pick(1, n === 12 ? 18 : 12), years = Q(count).div(n); if (10n ** 10n % years.bottom !== 0n) continue;
  const curve = () => { const list = [], k = t.pick(1, 4); let y = Q(0); for (let j = 0; j < k; j++) { y = y.add(t.one(["0.25", "0.5", "1", "2", "1.75"])); list.push([y.text(), t.decimal(t.chance(10) ? -1 : 0, 12, 2)]); } return list; };
  const curve_first = curve(), curve_second = curve(), compounding = t.one([undefined, "year", "half-year", "quarter", "month", "continuous"]), between = t.one([undefined, "rates", "factors"]), percent_first = someInterest(), percent_second = someInterest();
  let one = ZIP, two = ZIP; const rows = [];
  for (let k = 1; k <= count; k++) { const time = Q(k).div(n), last = k === count, a = hundredth(amount_first, percent_first).div(n).add(last ? amount_first : 0), b = hundredth(amount_second, percent_second).div(n).add(last ? amount_second : 0), wa = R.trim(a.mul(worthToday(curve_first, time, compounding, between))), wb = R.trim(b.mul(worthToday(curve_second, time, compounding, between))); one = one.add(wa); two = two.add(wb); rows.push([time, a, wa, b, wb]); }
  const value = one.mul(spot).sub(two).mul(side === "gets_first" ? 1 : -1);
  swapCheck({ side, amount_first, amount_second, percent_first, percent_second, spot, years: years.text(), curve_first: abroadGive(["years", "percent"], curve_first), curve_second: abroadGive(["years", "percent"], curve_second), every, compounding, between, round, ...currencyNames() }, m, value, one, two, spot, rows);
}
function swapCheck(input, m, value, one, two, spot, rows) {
  abroadCheck("currency_swap", input, {
    value: m(value), steps: { ...lines_({ "first side": one, "first side in the second currency": one.mul(spot), "second side": two }), worth: m(value) },
    tables: { Payments: { columns: ["years", "first", "first worth", "second", "second worth"], rows: rows.map((r) => r.map((x, c) => (c ? m(x) : all_(x)))) } },
  });
}
abroadCheck("currency_swap", { side: "gets_first", amount_first: 100, amount_second: 8000, percent_first: 5, percent_second: 10, spot: 90, years: 2, curve_first: "1=5", curve_second: "1=10", every: "year" }, { value: Q(1000) }); // both are worth what they are, and 9,000 is more than 8,000
t.refuses("currency_swap", { side: "gets_first", amount_first: 100, amount_second: 8000, percent_first: 5, percent_second: 10, spot: 90, years: "1.3", curve_first: "1=5", curve_second: "1=10", every: "year" }, /years|whole/);
t.refuses("currency_swap", { side: "gets_first", amount_first: 100, amount_second: 8000, percent_first: 5, percent_second: 10, spot: 90, years: 2, curve_first: "1=5;1=6", curve_second: "1=10", every: "year" }, /1/);
t.refuses("currency_swap", { side: "gets_first", amount_first: 100, amount_second: 8000, percent_first: 5, percent_second: 10, spot: 90, years: 2, curve_second: "1=10", every: "year" }, /curve_first/);

// The price of an export ------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const round = t.one(abroadWays), m = abroadRounder(round), cost = abroadMoney(90000), some = (high) => hundredth(cost, t.pick(0, high)).round(2).text(), rate = someRate(), profit_on = t.one([undefined, "cost", "price"]), price = t.chance(55);
  const x = { to_port: abroadMaybe(60, () => some(10)), refund: abroadMaybe(40, () => some(8)), commission_percent: abroadMaybe(60, () => abroadRate(0, 9)), freight: abroadMaybe(60, () => some(15)), insurance_percent: abroadMaybe(60, () => t.decimal(0, 2, 2)), insured_percent: abroadMaybe(40, () => t.one(["100", "110", "120", "0"])), duty_percent: abroadMaybe(50, () => abroadRate(0, 30)) };
  const C = m(cost), port = m(x.to_port ?? 0), back = m(x.refund ?? 0), ship = m(x.freight ?? 0), q = hundredth(x.insurance_percent ?? 0, x.insured_percent ?? 110).div(100), duties = (cif) => (x.duty_percent === undefined ? { duty: null, landed: null } : { duty: m(hundredth(cif, x.duty_percent)), landed: cif.add(m(hundredth(cif, x.duty_percent))) });
  if (!C.sign) continue;
  if (price) {
    const profit_percent = abroadMaybe(85, () => t.decimal(0, 40, 1)), p = profit_percent ?? "0", profit = m(profit_on === "price" ? C.mul(p).div(HUNDREDS.sub(p)) : hundredth(C, p)), works = C.add(profit), base = works.add(port).sub(back), c = x.commission_percent ?? "0"; if (base.sign < 0) continue;
    const agent = m(base.mul(c).div(HUNDREDS.sub(c))), FOB = base.add(agent), CFR = FOB.add(ship), insurance = m(CFR.mul(q).div(ONCE.sub(q))), CIF = CFR.add(insurance);
    const reply = abroadCheck("export_price", { find: "price", cost, rate, profit_percent, profit_on, ...x, round }, { value: m(CIF.div(rate)), steps: { profit, "price ex works": works, commission: agent, FOB, CFR, insurance, CIF, ...duties(CIF), price: m(CIF.div(rate)) } });
    if (!reply || round !== "none") continue;
    // from the other end: the price is taken apart, and the cost and the profit are left
    const all = Q(reply.value).mul(rate), rest = all.sub(all.mul(q)).sub(ship), left = rest.sub(hundredth(rest, c)).sub(port).add(back);
    t.holds("export_price", { cost, rate, profit_percent, ...x }, left.sub(works).abs().cmp(works.add(100).add(rate).div(10n ** 10n)) <= 0, `of this price ${left} is left, not ${works}`);
  } else {
    const wanted = C.mul(t.pick(70, 170)).div(100).div(rate).round(2, "up").text(), CIF = m(Q(wanted).mul(rate)), insurance = m(CIF.mul(q)), CFR = CIF.sub(insurance), FOB = CFR.sub(ship), input = { find: "profit", cost, rate, wanted, profit_on, ...x, round }; if (FOB.sign < 0) { t.refuses("export_price", input, /FOB|freight|below 0/); continue; }
    const agent = m(hundredth(FOB, x.commission_percent ?? 0)), works = FOB.sub(agent).sub(port).add(back), profit = works.sub(C), on = profit_on === "price" ? works : C;
    abroadCheck("export_price", input, { value: profit, steps: { CIF, insurance, CFR, FOB, commission: agent, "price ex works": works, ...duties(CIF), "profit in percent": on.sign > 0 ? all_(profit.div(on).mul(100)) : null, profit } });
  }
}
abroadCheck("export_price", { find: "price", cost: 80, rate: 2, profit_percent: 20, profit_on: "price" }, { value: Q(50), steps: { profit: Q(20) } });
abroadCheck("export_price", { find: "price", cost: 90, rate: 1, commission_percent: 10, freight: 80, insurance_percent: 10, insured_percent: 100, duty_percent: 10 }, { value: Q(200), steps: { FOB: Q(100), insurance: Q(20), landed: Q(220) } });
abroadCheck("export_price", { find: "profit", cost: 50, rate: 1, wanted: 200, commission_percent: 10, freight: 80, insurance_percent: 10, insured_percent: 100 }, { value: Q(40) });
t.refuses("export_price", { find: "profit", cost: 50, rate: 1 }, /wanted/);
t.refuses("export_price", { find: "price", cost: 50, rate: 1, wanted: 5 }, /wanted/);
t.refuses("export_price", { find: "profit", cost: 50, rate: 1, wanted: 50, profit_percent: 5 }, /profit_percent/);
t.refuses("export_price", { find: "price", cost: 50, rate: 1, profit_percent: 100, profit_on: "price" }, /100/);
t.refuses("export_price", { find: "price", cost: 50, rate: 1, commission_percent: 100 }, /100/);
t.refuses("export_price", { find: "profit", cost: 50, rate: 1, wanted: 50, freight: 51 }, /FOB|below 0|freight/);

t.end();
