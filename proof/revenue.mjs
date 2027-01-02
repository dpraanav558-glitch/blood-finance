// Claim: revenue from contracts (IFRS 15, IFRS 14), tax in the books (IAS 12) and provisions (IAS 37, IAS 16, IFRIC 1,
// IAS 10) are what the standards say.
//
// How the right values are worked out, with exact fractions, from the descriptions and the standards alone:
//   contracts      for every period the whole revenue until then is worked out from nothing: the price as it is then, its
//                  shares, and for each share the part that was delivered. A period is the difference of two such sums.
//   estimates      the chances are counted in hundredths of a percent and added for each case.
//   building       the loss to come is what all losses together must reach: the part done of a profit, but the whole of a loss.
//   old losses     what can be used is the smallest cut: for each year T, all losses that end after T, and all incomes until
//                  T. That needs no order in which losses are used. The rows are then checked against it.
//   provisions     compound growth as a whole power, and the interest as what is missing to the next value.
// Tables are compared cell by cell.
//
//   node proof/revenue.mjs             the same cases for everybody
//   node proof/revenue.mjs 7           other cases
//   node proof/revenue.mjs --spoil     changes every 50th reply, and must find all of these
import { Q, sum, day, dayText } from "./kit.mjs";
import { books, ZERO, rows, names } from "./posting.mjs";

const t = books("revenue"), { way, money, some } = t, TINY = Q("0.000000000001");

/** Shares of a price in the ratio of own prices; the last one takes what rounding leaves. */
function shares(price, own, r) {
  const all = sum(own.map((x) => Q(x))), out = own.slice(0, -1).map((x) => r(Q(price).mul(x).div(all)));
  return [...out, Q(price).sub(sum(out))];
}

// A contract with several promises (the engine) -------------------------------------------------------------------------
function contract(promises, price, billed, changes, round, r) {
  const last = Math.max(billed.length, ...promises.map((p) => p.until ?? p.from), ...changes.map((c) => c.period));
  const until = (k) => { // all revenue until the end of period k, by promise
    const now = sum([Q(price), ...changes.filter((c) => c.period <= k).map((c) => Q(c.amount))]);
    return shares(now, promises.map((p) => p.own), r).map((share, i) => { const { from } = promises[i], to = promises[i].until ?? from, done = Math.min(Math.max(k - from + 1, 0), to - from + 1); return done === to - from + 1 ? share : r(share.mul(done).div(to - from + 1)); });
  };
  const cells = {}, first = shares(price, promises.map((p) => p.own), r), all = until(last);
  let before = promises.map(() => ZERO), sent = ZERO;
  for (let k = 1; k <= last; k++) {
    const now = k === 0 ? before : until(k), total = sum(now);
    promises.forEach((p, i) => { cells[`Revenue / ${k} / ${p.name}`] = now[i].sub(before[i]); });
    cells[`Revenue / ${k} / all`] = total.sub(sum(before));
    sent = sent.add(billed[k - 1] ?? 0);
    Object.assign(cells, { [`Balance / ${k} / revenue until then`]: total, [`Balance / ${k} / billed until then`]: sent, [`Balance / ${k} / contract balance`]: total.sub(sent) });
    before = now;
  }
  promises.forEach((p, i) => { cells[`Shares / ${p.name} / share at the start`] = first[i]; cells[`Shares / ${p.name} / own price`] = Q(p.own); });
  const final = shares(sum([Q(price), ...changes.map((c) => Q(c.amount))]), promises.map((p) => p.own), r);
  promises.forEach((p, i) => { cells[`Shares / ${p.name} / share at the end`] = final[i]; });
  return { value: sum(all), cells, end: sum(all).sub(sent) };
}
for (let i = 0; i < 170; i++) {
  const promises = names(t.pick(1, 6)).map((name) => { const from = t.pick(1, 6); return { name, own: money(1, 200000), from, until: t.chance(40) ? undefined : t.chance(20) ? from : from + t.pick(0, 12) }; });
  promises[t.pick(0, promises.length - 1)].from = 1;
  for (const p of promises) if (p.until && p.until < p.from) p.until = p.from;
  const own = sum(promises.map((p) => Q(p.own))), price = t.chance(4) ? "0" : t.chance(15) ? own.text(2) : some(own, 300, 1200), billed = t.list(0, 8, () => (t.chance(20) ? "0" : some(price, 0, 400))), w = way(), changes = [];
  let now = Q(price);
  for (let k = t.chance(50) ? 0 : t.pick(1, 4); k > 0; k--) { const amount = t.chance(50) ? some(price, 0, 300) : Q(some(price, 0, 120)).neg().max(now.neg().round(2, "down")).text(2); if (Q(amount).sign) { changes.push({ period: t.pick(1, 15), amount }); now = now.add(Q(amount).min(0)); } }
  const its = contract(promises, price, billed, changes, w.round, w.r);
  t.check("contract_revenue", { promises: rows(promises.map((p) => [p.name, p.own, p.from, p.until])), price, billed: billed.length ? billed.join(" ") : undefined, changes: changes.length ? rows(changes.map((c) => [c.period, c.amount])) : undefined, round: w.round },
    { value: its.value, exact: w.exact, cells: its.cells, within: TINY, steps: { "contract balance at the end": its.end } });
}
t.refuses("contract_revenue", { promises: "M=800=1;S=200=1=4", price: 900, changes: "2=-950" }, /below 0/);
t.refuses("contract_revenue", { promises: "M=800=1;S=200=3=2", price: 900 }, /until/);
t.refuses("contract_revenue", { promises: "M=800=1;M=200=3", price: 900 }, /twice/);
t.refuses("contract_revenue", { promises: "M=0=1", price: 900 });
t.refuses("contract_revenue", { promises: "M=5=1", price: -900 });

// IFRS 15, illustrative example 34 and its kind: 100 for things of 50, 25 and 75
t.check("allocate_price", { price: 100, promises: "A=50;B=25;C=75" }, { value: Q(50), exact: true, cells: { "Shares / A / share": Q("33.33"), "Shares / B / share": Q("16.67"), "Shares / C / share": Q(50) } });
for (let i = 0; i < 150; i++) {
  const list = names(t.pick(1, 9)).map((name) => ({ name, own: money(1, 200000) })), w = way(), all = sum(list.map((x) => Q(x.own))), cells = {};
  if (t.chance(30)) { // one of them without an own price: what the others leave
    const open = t.one(list), others = all.sub(open.own), price = others.add(money(1, 50000));
    for (const x of list) cells[`Shares / ${x.name} / share`] = x === open ? price.sub(others) : Q(x.own);
    t.check("allocate_price", { price, promises: rows(list.map((x) => [x.name, x === open ? "" : x.own])).replace(/;$/, ";") || open.name, round: w.round }, { value: ZERO, exact: true, cells });
    t.refuses("allocate_price", { price: others, promises: rows(list.map((x) => [x.name, x === open ? "" : x.own])) }, /leave|nothing/);
  } else {
    const price = t.chance(5) ? "0" : t.chance(10) ? all.text(2) : some(all, 100, 1300);
    shares(price, list.map((x) => x.own), w.r).forEach((x, k) => { cells[`Shares / ${list[k].name} / share`] = x; });
    t.check("allocate_price", { price, promises: rows(list.map((x) => [x.name, x.own])), round: w.round }, { value: all.sub(price), exact: w.exact, cells, within: TINY,
      test: (r) => { const got = sum(r.answer.tables[0].rows.filter((x) => x[0] !== "total").map((x) => Q(x[2]))); return got.sub(price).abs().gt("0.0000000001") ? `the shares give ${got}` : ""; } });
  }
}
t.refuses("allocate_price", { price: 100, promises: "A=50;B;C=" }, /one/);
t.refuses("allocate_price", { price: -1, promises: "A=50" });
t.refuses("allocate_price", { price: 1, promises: "A=0" });

// The price with a part that can change -------------------------------------------------------------------------------
/** Chances in percent that give 100 together. */
function chances(n) {
  const unit = t.one([1, 1, 10, 100]), cuts = Array.from({ length: n - 1 }, () => t.pick(0, 100 * unit)).sort((a, b) => a - b);
  return [...cuts, 100 * unit].map((x, i) => Q(BigInt(x - (cuts[i - 1] ?? 0)), BigInt(unit)).text(2));
}
for (let i = 0; i < 220; i++) {
  const fixed = money(0), kind = t.pick(1, 3), list = chances(t.pick(1, 7)).map((chance) => ({ amount: t.chance(10) ? "0" : Q(money(0, 100000)).mul(kind === 1 || (kind === 2 && t.chance(50)) ? 1 : -1).text(2), chance })), w = way();
  if (new Set(list.map((c) => c.amount)).size < list.length) continue;
  const model = t.one(["expected", "likely"]), sure_percent = t.chance(50) ? t.one(["80", "50", "90", "100", t.decimal(1, 100, 1)]) : undefined, returned_percent = t.chance(40) ? t.decimal(0, 100, 2) : undefined;
  const top = list.reduce((a, b) => a.max(b.chance), ZERO), estimate = model === "expected" ? sum(list.map((c) => Q(c.amount).percent(c.chance))) : list.filter((c) => top.eq(c.chance)).map((c) => Q(c.amount)).reduce((a, b) => a.min(b));
  const reached = (x) => sum(list.filter((c) => Q(c.amount).cmp(x) >= 0).map((c) => Q(c.chance))), sure = list.map((c) => Q(c.amount)).filter((x) => reached(x).cmp(sure_percent ?? 0) >= 0).reduce((a, b) => a.max(b));
  const variable = sure_percent === undefined ? estimate : estimate.min(sure), before = Q(fixed).add(variable), inputs = { fixed, cases: rows(list.map((c) => [c.amount, c.chance])), way: model, sure_percent, returned_percent, round: w.round };
  if (before.sign < 0 && ask(inputs)) continue;
  t.check("variable_price", inputs, { value: w.r(before.mul(Q(100).sub(returned_percent ?? 0)).div(100)), exact: w.exact, steps: { estimate, "price before returns": before } });
}
/** More penalty than price: it may say no, or work it out. */
function ask() { return true; }
t.refuses("variable_price", { fixed: 100, cases: "50=99", way: "likely" }, /100/);
t.refuses("variable_price", { fixed: 100, cases: "50=60;20=50", way: "likely" }, /100/);
t.refuses("variable_price", { fixed: 100, cases: "50=100", way: "likely", returned_percent: 101 });

// Over time -----------------------------------------------------------------------------------------------------------
// IFRS 15, illustrative example 19: 5,000,000 for work with 1,500,000 of lifts, 2,000,000 of 4,000,000 spent: 2,200,000
t.check("revenue_over_time", { price: 5000000, done: 2000000, total: 4000000, at_cost: 1500000 }, { value: Q(2200000), exact: true });
for (let i = 0; i < 180; i++) {
  const price = t.chance(4) ? "0" : money(1, 5000000), total = money(1, 4000000), done = t.chance(10) ? total : some(total), at_cost = t.chance(40) && Q(done).lt(total) ? Q(some(done)).min(price).text(2) : undefined, before = t.chance(50) ? some(price, 0, 900) : undefined, measurable = t.chance(20) ? "no" : undefined, w = way();
  if (measurable === "no") { t.check("revenue_over_time", { price, done, total, before, measurable, round: w.round }, { value: w.r(Q(done).min(price)).sub(before ?? 0), exact: w.exact, within: TINY }); continue; }
  const c = Q(at_cost ?? 0), until = w.r(c.add(Q(price).sub(c).mul(Q(done).sub(c)).div(Q(total).sub(c))));
  t.check("revenue_over_time", { price, done, total, before, at_cost, measurable, round: w.round }, { value: until.sub(before ?? 0), exact: w.exact, within: TINY, steps: { "revenue until now": until } });
}
t.refuses("revenue_over_time", { price: 100, done: 60, total: 50 });
t.refuses("revenue_over_time", { price: 100, done: 0, total: 0 });
t.refuses("revenue_over_time", { price: 100, done: 30, total: 50, at_cost: 40 });
for (let i = 0; i < 170; i++) {
  const price = money(1000, 9000000), w = way(), n = t.pick(1, 6), cells = {}, years = [], parts = [];
  let costs = ZERO, sent = ZERO, now = Q(price), revenue = ZERO, held = ZERO, profit = ZERO, all = ZERO;
  const aim = Q(price).mul(t.pick(500, 1400)).div(1000);
  for (let k = 0; k < n; k++) {
    const y = { name: String(2025 + k), cost: k > 0 && t.chance(8) ? "0" : Q(some(aim, 50, Math.ceil(1500 / n))).max("0.01").text(2), to_come: k === n - 1 && t.chance(60) ? "0" : Q(some(aim, 0, Math.ceil((1000 * (n - k)) / n))).text(2), billed: t.chance(80) ? some(price, 0, Math.ceil(1200 / n)) : undefined, price: t.chance(15) ? some(price, 800, 1300) : undefined };
    years.push(y); now = y.price === undefined ? now : Q(y.price); costs = costs.add(y.cost); sent = sent.add(y.billed ?? 0);
    const whole = costs.add(y.to_come), until = w.r(now.mul(costs).div(whole)), loss = whole.sub(now), provision = loss.sign > 0 ? loss.sub(costs.sub(until)).max(0) : ZERO, share = costs.div(whole).mul(100);
    parts.push(share);
    profit = until.sub(revenue).sub(y.cost).sub(provision.sub(held)); all = all.add(profit);
    Object.assign(cells, { [`Years / ${y.name} / revenue`]: until.sub(revenue), [`Years / ${y.name} / provision for the loss`]: provision, [`Years / ${y.name} / profit`]: profit, [`Years / ${y.name} / contract balance`]: until.sub(sent) });
    revenue = until; held = provision;
    // All profits until now are the part done of a profit, or the whole loss. Only whole units of a price with cents can hide some of it.
    if (provision.sign && !all.eq(loss.sign > 0 ? loss.neg() : until.sub(costs))) throw new Error("the building contract in this file is wrong");
  }
  t.check("construction_contract", { price, years: rows(years.map((y) => [y.name, y.cost, y.to_come, y.billed, y.price])), round: w.round }, { value: profit, exact: w.exact, cells, within: TINY,
    test: (r) => (parts.some((x, k) => Q(r.answer.tables[0].rows[k][1]).sub(x).abs().gt("0.00000000000001")) ? "the part done is wrong" : "") });
}
t.refuses("construction_contract", { price: 100, years: "A=0=0" });
t.refuses("construction_contract", { price: 0, years: "A=5=0" });
t.refuses("construction_contract", { price: 100, years: "A=-5=10" });

// Interest inside the price -------------------------------------------------------------------------------------------
// IFRS 15, illustrative examples 26 (121 after two years at 10% is 100) and 29 (4,000 two years before, at 6%, is 4,494)
t.check("financing_in_price", { amount: 121, percent: 10, years: 2, paid: "later" }, { value: Q(100), exact: true });
t.check("financing_in_price", { amount: 4000, percent: 6, years: 2, paid: "earlier", round: 0 }, { value: Q(4494), exact: true });
/** Rows of a value that grows to `end`: [start, interest, end], the last interest is what is missing. */
function growing(start, percent, years, end, r) {
  const out = [];
  for (let k = 1, x = Q(start); k <= years; k++) { const more = k === years ? Q(end).sub(x) : r(x.percent(percent)); out.push([x, more, x.add(more)]); x = x.add(more); }
  return out;
}
for (let i = 0; i < 160; i++) {
  const amount = money(1, 3000000), percent = t.chance(8) ? "0" : t.decimal(0, t.one([20, 20, 100, 1000]), 2), years = Q(percent).gt(20) ? t.pick(1, 6) : t.one([1, 2, t.pick(1, 10), t.pick(1, 60)]), paid = t.one(["later", "earlier"]), w = way(), growth = Q(percent).div(100).add(1).pow(years);
  const value = w.r(paid === "later" ? Q(amount).div(growth) : Q(amount).mul(growth)), cells = {}, table = paid === "later" ? "What the customer owes" : "What is owed to the customer";
  if (years <= 30 && w.exact) growing(paid === "later" ? value : amount, percent, years, paid === "later" ? amount : value, w.r).forEach((x, k) => { ["at the start", "interest", "at the end"].forEach((c, j) => { cells[`${table} / ${k + 1} / ${c}`] = x[j]; }); });
  t.check("financing_in_price", { amount, percent, years, paid, round: w.round }, { value, exact: w.exact, cells, within: TINY });
}
t.refuses("financing_in_price", { amount: 0, percent: 6, years: 2, paid: "later" });
t.refuses("financing_in_price", { amount: 10, percent: 6, years: 0, paid: "later" });
t.refuses("financing_in_price", { amount: 10, percent: 1001, years: 1, paid: "later" });

// Points, warranties, costs of a contract, agents, regulated prices -----------------------------------------------------
// IFRS 15, illustrative example 52: goods 91,324, points 8,676; 4,566 is left after the first year and 1,073 after the second
t.check("loyalty_points", { sales: 100000, point_value: 1, expected: 9500, used: 4500, round: 0 }, { value: Q(4566), exact: true, steps: { "share of the points": Q(8676), "revenue from the goods": Q(91324) } });
t.check("loyalty_points", { sales: 100000, point_value: 1, expected: 9500, used: 8500, expected_now: 9700, round: 0 }, { value: Q(1073), exact: true });
for (let i = 0; i < 140; i++) {
  const sales = money(1), point_value = t.one(["1", "0.25", "0.01", t.decimal(0.01, 20, 2)]), expected = money(1, 50000), expected_now = t.chance(40) ? money(1, 50000) : undefined, last = expected_now ?? expected, used = t.chance(15) ? last : t.chance(15) ? undefined : some(last), w = way();
  const worth = Q(point_value).mul(expected), share = w.r(Q(sales).mul(worth).div(worth.add(sales)));
  t.check("loyalty_points", { sales, point_value, expected, used, expected_now, round: w.round }, { value: share.sub(w.r(share.mul(used ?? 0).div(last))), exact: w.exact, within: TINY, steps: { "share of the points": share } });
}
t.refuses("loyalty_points", { sales: 100, point_value: 1, expected: 10, used: 10, expected_now: 9 });
t.refuses("loyalty_points", { sales: 0, point_value: 1, expected: 10 });
// IAS 37, paragraph 39: 75% without a fault, 20% of 1 million, 5% of 4 million
t.check("warranty_provision", { sold: 1, faults: "Small=20=1000000;Large=5=4000000" }, { value: Q(400000), exact: true });
for (let i = 0; i < 140; i++) {
  const sold = t.chance(5) ? "0" : t.chance(20) ? "1" : String(t.pick(1, 100000)), n = t.pick(1, 8), faults = names(n).map((name) => ({ name, percent: t.decimal(0, 100 / n, 2), cost: money(0, 5000) })), opening = t.chance(50) ? money(0) : undefined, spent = t.chance(50) ? money(0) : undefined, w = way();
  const end = w.r(sum(faults.map((f) => Q(sold).mul(f.cost).percent(f.percent))));
  t.check("warranty_provision", { sold, faults: rows(faults.map((f) => [f.name, f.percent, f.cost])), opening, spent, round: w.round }, { value: end, exact: w.exact, within: TINY, steps: { "cost of the year": end.add(spent ?? 0).sub(opening ?? 0) } });
}
t.refuses("warranty_provision", { sold: 5, faults: "A=60=5;B=50=5" }, /100/);
t.refuses("warranty_provision", { sold: -5, faults: "A=60=5" });
for (let i = 0; i < 140; i++) {
  const amount = money(1), periods = t.one([1, 12, 36, t.pick(1, 10000)]), done = t.chance(15) ? periods : t.chance(10) ? 0 : t.pick(0, periods), still_expected = t.chance(40) ? some(amount, 0, 1200) : undefined, only_if_won = t.chance(15) ? "no" : t.one([undefined, "yes"]), w = way();
  const off = w.r(Q(amount).mul(done).div(periods)), left = Q(amount).sub(off), value = only_if_won === "no" ? ZERO : left.min(still_expected ?? left);
  t.check("contract_cost", { amount, periods, done, still_expected, only_if_won, round: w.round }, { value, exact: w.exact, within: TINY, steps: value.lt(left) && only_if_won !== "no" ? { loss: left.sub(value) } : {} });
}
t.refuses("contract_cost", { amount: 100, periods: 3, done: 4 });
t.refuses("contract_cost", { amount: 0, periods: 3, done: 1 });
for (let i = 0; i < 110; i++) {
  const price = money(0), supplier = some(price, 0, 1000), yes = () => t.one(["yes", "no"]), controls = yes(), signs = [yes(), yes(), yes()];
  t.check("principal_or_agent", { price, supplier, controls, responsible: signs[0], stock_risk: signs[1], sets_price: signs[2] }, { value: controls === "yes" ? Q(price) : Q(price).sub(supplier), exact: true, steps: { profit: Q(price).sub(supplier), "signs that fit": Q(signs.filter((x) => x === controls).length) } });
}
t.refuses("principal_or_agent", { price: -1, supplier: 0, controls: "yes", responsible: "yes", stock_risk: "yes", sets_price: "yes" });
for (let i = 0; i < 130; i++) {
  const years = Array.from({ length: t.pick(1, 12) }, (_, k) => [String(2020 + k), money(0), money(0)]), opening = t.chance(50) ? Q(money(0)).mul(t.one([1, -1])).text(2) : undefined, percent = t.chance(80) ? t.decimal(0, 15, 2) : undefined, w = way(), cells = {};
  let x = Q(opening ?? 0);
  for (const [name, allowed, billed] of years) { const more = w.r(x.percent(percent ?? 0)); cells[`Years / ${name} / at the start`] = x; x = x.add(more).add(allowed).sub(billed); cells[`Years / ${name} / interest`] = more; cells[`Years / ${name} / at the end`] = x; }
  t.check("regulatory_balance", { years: rows(years), opening, percent, round: w.round }, { value: x, exact: w.exact, cells, within: TINY, lines: w.round.startsWith("2") || !w.exact });
}
t.refuses("regulatory_balance", { years: "2025=5=6", percent: -1 });
t.refuses("regulatory_balance", { years: "" });

// Tax in the books (IAS 12) -------------------------------------------------------------------------------------------
const signed = (high = 200000) => Q(money(0, high)).mul(t.one([1, -1])).text(2);
for (let i = 0; i < 180; i++) {
  const profit = t.chance(20) ? signed(1000000) : money(0, 1000000), percent = t.one(["25", "30", "0", "100", "25.17", t.decimal(0, 60, 3)]), changes = names(t.pick(0, 6)).map((name) => [name, signed()]), losses = t.chance(40) ? money(0, 600000) : undefined, credits = t.chance(40) ? money(0, 100000) : undefined, earlier = t.chance(40) ? signed(20000) : undefined, paid = t.chance(50) ? money(0) : undefined, w = way();
  const income = sum([Q(profit), ...changes.map((c) => Q(c[1]))]), used = income.max(0).min(losses ?? 0), tax = w.r(income.max(0).sub(used).percent(percent)), year = tax.sub(Q(credits ?? 0).min(tax)), all = year.add(earlier ?? 0);
  t.check("current_tax", { profit, percent, changes: changes.length ? rows(changes) : undefined, losses, credits, earlier, paid, round: w.round }, { value: all, exact: w.exact, within: TINY, steps: { "income before losses": income, ...(losses === undefined ? {} : { "losses used": used }), tax, "still to be paid": year.sub(paid ?? 0) } });
}
t.refuses("current_tax", { profit: 100, percent: 101 });
t.refuses("current_tax", { profit: 100, percent: 25, losses: -1 });
t.refuses("current_tax", { profit: 100, percent: 25, credits: -1 });
// IAS 12, paragraph 16: cost 150, book value 100, tax value 60, tax at 25%: 10 is owed
t.check("deferred_tax", { items: "Asset=asset=100=60", percent: 25 }, { value: Q(10), exact: true });
for (let i = 0; i < 170; i++) {
  const percent = t.one(["25", "30", "0", t.decimal(0, 60, 2)]), w = way(), cells = {}, items = names(t.pick(1, 10)).map((name) => ({ name, kind: t.one(["asset", "debt"]), book: money(0), tax: t.chance(20) ? "0" : money(0), percent: t.chance(25) ? t.decimal(0, 60, 2) : undefined, into: t.one([undefined, undefined, "profit", "equity"]), before: t.chance(40) ? signed(50000) : undefined }));
  const both = { debt: ZERO, asset: ZERO, profit: ZERO, equity: ZERO };
  for (const x of items) {
    // What the company would pay more in later years: an asset brings its book value, and only its tax value is a cost.
    const more = x.kind === "asset" ? Q(x.book).sub(x.tax) : Q(x.tax).sub(x.book), its = w.r(more.percent(x.percent ?? percent)), change = its.sub(x.before ?? 0);
    if (its.sign > 0) both.debt = both.debt.add(its); else both.asset = both.asset.sub(its);
    both[x.into ?? "profit"] = both[x.into ?? "profit"].add(change);
    Object.assign(cells, { [`Items / ${x.name} / deferred tax`]: its, [`Items / ${x.name} / change`]: change, [`Items / ${x.name} / goes into`]: x.into ?? "profit" });
  }
  const net = both.debt.sub(both.asset);
  Object.assign(cells, { "Both sides / tax debt / amount": both.debt, "Both sides / tax asset / amount": both.asset, "Both sides / debt less asset / amount": net, "Both sides / change into the profit / amount": both.profit, "Both sides / change into equity / amount": both.equity });
  t.check("deferred_tax", { items: rows(items.map((x) => [x.name, x.kind, x.book, x.tax, x.percent, x.into, x.before])), percent, round: w.round }, { value: net, exact: w.exact, cells, within: TINY });
}
t.refuses("deferred_tax", { items: "A=asset=-5=3", percent: 25 });
t.refuses("deferred_tax", { items: "A=asset=5=3", percent: 101 });
t.refuses("deferred_tax", { items: "", percent: 25 });
for (let i = 0; i < 180; i++) {
  const losses = Array.from({ length: t.pick(1, 6) }, () => { const year = t.pick(2018, 2026); return { year, amount: money(1, 300000), last: t.chance(30) ? undefined : t.pick(2026, 2036) }; }), first = 2027, incomes = Array.from({ length: t.pick(1, 8) }, (_, k) => ({ year: first + k, amount: t.chance(15) ? signed(50000) : money(0, 200000) })), percent = t.one(["25", "30", t.decimal(0, 100, 2)]), most_percent = t.chance(40) ? t.one(["50", "80", "0", t.decimal(0, 100, 1)]) : undefined, w = way();
  const can = incomes.map((x) => ({ year: x.year, room: Q(x.amount).max(0).percent(most_percent ?? 100) }));
  const cut = (T) => sum(losses.filter((l) => (l.last ?? Infinity) > T).map((l) => Q(l.amount))).add(sum(can.filter((x) => x.year <= T).map((x) => x.room))), used = [0, ...incomes.map((x) => x.year), 2026, 2035, 2036, Infinity].map(cut).reduce((a, b) => a.min(b));
  // Shuffled, because the order of the rows must not matter for the sum
  const mixed = incomes.map((x) => [t.pick(0, 1e9), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  t.check("loss_tax_asset", { losses: rows(losses.map((l) => [l.year, l.amount, l.last])), incomes: rows(mixed.map((x) => [x.year, x.amount])), percent, most_percent, round: w.round }, { value: w.r(used.percent(percent)), exact: w.exact, steps: { "losses that will be used": used },
    test: (r) => {
      const [a, b] = r.answer.tables;
      for (const [k, l] of losses.entries()) { const x = a.rows[k]; if (Q(x[3]).sign < 0 || !Q(x[3]).add(x[4]).eq(l.amount)) return `loss ${k + 1}: used and not used do not give ${l.amount}`; }
      // Nothing that ends until T can be used by more than the incomes until T
      for (const T of [2026, ...incomes.map((x) => x.year)]) if (sum(losses.flatMap((l, k) => ((l.last ?? Infinity) <= T ? [Q(a.rows[k][3])] : []))).gt(sum(can.filter((x) => x.year <= T).map((x) => x.room)).add("0.0000000001"))) return `more is used until ${T} than the income allows`;
      for (const x of can) { const row = b.rows.find((y) => String(y[0]) === String(x.year)); if (!row || Q(row[3]).gt(x.room.add("0.0000000001"))) return `the year ${x.year} takes more than ${x.room}`; }
      if (losses.some((l) => !new RegExp(`^ +${l.year} `, "m").test(r.text))) return "the years are not printed as years";
      return "";
    } });
}
t.refuses("loss_tax_asset", { losses: "2022=5", incomes: "2027=5;2027=6", percent: 25 }, /twice/);
t.refuses("loss_tax_asset", { losses: "2022=0", incomes: "2027=5", percent: 25 });
t.refuses("loss_tax_asset", { losses: "2022=5", incomes: "2027=5", percent: 25, most_percent: 101 });
const rated = (x) => ({ value: x, within: Q(1n, 10n ** 13n) });
for (let i = 0; i < 160; i++) {
  const profit = t.chance(15) ? Q(money(1)).neg().text(2) : money(1), percent = t.one(["25", "30", "0", t.decimal(0, 60, 2)]), reasons = names(t.pick(1, 8)).map((name) => ({ name, amount: signed(), kind: t.one(["income", "tax"]) })), w = way(), cells = {};
  let all = w.r(Q(profit).percent(percent)); cells["Reasons / tax at the rate of the law / tax"] = all;
  for (const x of reasons) { const its = w.r(x.kind === "tax" ? Q(x.amount) : Q(x.amount).percent(percent)); all = all.add(its); cells[`Reasons / ${x.name} / tax`] = its; }
  const tax = t.chance(50) ? all.round(2).text(2) : signed(300000);
  cells["Reasons / not explained / tax"] = Q(tax).sub(all);
  t.check("tax_reconciliation", { profit, percent, tax, reasons: rows(reasons.map((x) => [x.name, x.amount, x.kind])), round: w.round }, { ...rated(Q(tax).div(profit).mul(100)), within: Q("0.000000000000001"), cells: w.exact || true ? Object.fromEntries(Object.entries(cells)) : {},
    test: (r) => { const list = r.answer.tables[0].rows, got = sum(list.slice(0, -1).map((x) => Q(x[1]))); return got.sub(list.at(-1)[1]).abs().gt("0.0000000001") ? `the amounts give ${got}, not the tax` : ""; } });
}
t.refuses("tax_reconciliation", { profit: 0, percent: 25, tax: 5, reasons: "A=5=tax" });
for (let i = 0; i < 120; i++) {
  const profit = t.chance(15) ? Q(money(1)).neg().text(2) : money(1), tax = signed(300000), paid = t.chance(60) ? signed(300000) : undefined;
  t.check("effective_tax_rate", { profit, tax, paid }, { value: Q(tax).div(profit).mul(100), within: Q("0.000000000000001"), steps: paid === undefined ? {} : { "rate in cash": Q(paid).div(profit).mul(100), difference: Q(tax).sub(paid).div(profit).mul(100) } });
}
t.refuses("effective_tax_rate", { profit: 0, tax: 5 });

// Provisions ----------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const list = chances(t.pick(1, 7)).map((chance) => ({ amount: t.chance(25) ? "0" : money(0), chance })), model = t.one(["expected", "likely"]), w = way();
  if (new Set(list.map((c) => c.amount)).size < list.length) continue;
  const pay = list.filter((c) => Q(c.amount).sign > 0), chance = sum(pay.map((c) => Q(c.chance))), top = pay.reduce((a, b) => a.max(b.chance), ZERO), expected = sum(list.map((c) => Q(c.amount).percent(c.chance)));
  const likely = chance.cmp(50) <= 0 ? ZERO : pay.filter((c) => top.eq(c.chance)).map((c) => Q(c.amount)).reduce((a, b) => a.max(b));
  t.check("best_estimate", { cases: rows(list.map((c) => [c.amount, c.chance])), way: model, round: w.round }, { value: w.r(model === "expected" ? expected : likely), exact: w.exact, steps: { "chance of having to pay": chance } });
}
t.refuses("best_estimate", { cases: "5=99", way: "likely" }, /100/);
t.refuses("best_estimate", { cases: "-5=100", way: "likely" });
for (let i = 0; i < 160; i++) {
  const amount = money(1, 5000000), percent = t.chance(8) ? "0" : t.decimal(0, t.one([15, 15, 200]), 2), years = Q(percent).gt(15) ? t.pick(1, 12) : t.one([1, t.pick(1, 30), t.pick(1, 100)]), price_rise = t.chance(40) ? t.decimal(0, 15, 2) : undefined, w = way(), cells = {};
  const later = price_rise === undefined ? Q(amount) : w.r(Q(amount).mul(Q(price_rise).div(100).add(1).pow(years))), value = w.r(later.div(Q(percent).div(100).add(1).pow(years)));
  if (years <= 30 && w.exact) growing(value, percent, years, later, w.r).forEach((x, k) => { ["at the start", "interest", "at the end"].forEach((c, j) => { cells[`Years / ${k + 1} / ${c}`] = x[j]; }); });
  t.check("discounted_provision", { amount, percent, years, price_rise, round: w.round }, { value, exact: w.exact, cells, within: TINY });
}
t.refuses("discounted_provision", { amount: 0, percent: 5, years: 5 });
t.refuses("discounted_provision", { amount: 10, percent: 5, years: 201 });
for (let i = 0; i < 110; i++) {
  const income = money(0), cost = t.chance(10) ? income : money(0), exit = t.chance(60) ? money(0, 500000) : undefined, loss = Q(cost).sub(income).max(0);
  t.check("onerous_contract", { income, cost, exit }, { value: loss.min(exit ?? loss), exact: true });
}
t.refuses("onerous_contract", { income: -1, cost: 5 });
t.refuses("onerous_contract", { income: 1, cost: 5, exit: -1 });
for (let i = 0; i < 170; i++) {
  const amount = money(1, 2000000), percent = t.chance(6) ? "0" : t.decimal(0, 15, 2), years = t.one([1, 2, t.pick(1, 15), t.pick(1, 30)]), asset = t.chance(75) ? money(0, 3000000) : undefined, w = way(), cells = {}, today = (x, p, n) => w.r(Q(x).div(Q(p).div(100).add(1).pow(n)));
  const after = years > 1 && t.chance(55) ? t.pick(1, years - 1) : undefined, which = after && t.pick(1, 3), new_amount = which & 1 ? (t.chance(8) ? "0" : some(amount, 200, 2000, "up")) : undefined, new_percent = which & 2 ? t.decimal(0, 15, 2) : undefined;
  const first = today(amount, percent, years), book = Q(asset ?? 0).add(first), debt = growing(first, percent, years, amount, w.r), equal = (x, n) => { const each = w.r(x.div(n)); let left = x; return Array.from({ length: n }, (_, k) => { const y = k === n - 1 ? left : each.min(left); left = left.sub(y); return [y, left]; }); };
  const put = (k, d, a) => Object.assign(cells, { [`Years / ${k} / interest`]: d[1], [`Years / ${k} / provision at the end`]: d[2], [`Years / ${k} / depreciation`]: a[0], [`Years / ${k} / asset at the end`]: a[1] });
  const wear = equal(book, years);
  for (let k = 1; k <= (after ?? years); k++) put(k, debt[k - 1], wear[k - 1]);
  let value = first;
  if (after) {
    value = today(new_amount ?? amount, new_percent ?? percent, years - after);
    const left = wear[after - 1][1].add(value).sub(debt[after - 1][2]).max(0), debt2 = growing(value, new_percent ?? percent, years - after, new_amount ?? amount, w.r), wear2 = equal(left, years - after);
    cells["Years / change / provision at the end"] = value; cells["Years / change / asset at the end"] = left;
    for (let k = after + 1; k <= years; k++) put(k, debt2[k - after - 1], wear2[k - after - 1]);
  }
  t.check("site_restoration", { amount, percent, years, asset, after, new_amount, new_percent, round: w.round }, { value, exact: w.exact, cells, within: TINY });
}
t.refuses("site_restoration", { amount: 100, percent: 5, years: 5, new_amount: 20 }, /after/);
t.refuses("site_restoration", { amount: 100, percent: 5, years: 5, after: 5, new_amount: 20 });
t.refuses("site_restoration", { amount: 0, percent: 5, years: 5 });
for (let i = 0; i < 130; i++) {
  const profit = signed(1000000), year_end = t.one(["2026-03-31", "2026-12-31", "2027-06-30"]), approved = dayText(day(year_end) + t.pick(1, 200)), events = names(t.pick(1, 9)).map((name) => ({ name, date: t.chance(10) ? approved : t.chance(10) ? dayText(day(year_end) + 1) : dayText(day(year_end) + t.pick(1, 260)), amount: signed(), existed: t.one(["yes", "no"]) })), cells = {};
  const counts = (e) => e.existed === "yes" && day(e.date) <= day(approved);
  for (const e of events) { cells[`Events / ${e.name} / changes the profit by`] = counts(e) ? Q(e.amount) : ZERO; cells[`Events / ${e.name} / what to do`] = day(e.date) > day(approved) ? "the next accounts" : e.existed === "yes" ? "change the accounts" : "tell it in the notes"; }
  t.check("events_after", { profit, year_end, approved, events: rows(events.map((e) => [e.name, e.date, e.amount, e.existed])) }, { value: Q(profit).add(sum(events.filter(counts).map((e) => Q(e.amount)))), exact: true, cells });
}
t.refuses("events_after", { profit: 1, year_end: "2026-03-31", approved: "2026-06-30", events: "A=2026-03-31=5=yes" }, /A/);
t.refuses("events_after", { profit: 1, year_end: "2026-03-31", approved: "2026-03-31", events: "A=2026-04-01=5=yes" });
t.end();
