// Claim: deals and balances in foreign money, accounts of foreign companies in the money of the group, accounts in times of very
// high inflation, leases (less of a lease, the owner's side, sale and lease back, rents with an index, short leases) and financial
// instruments are right to the last digit, every schedule ends where it must, and translated accounts balance.
//
// How the right values are worked out, with exact fractions, from IAS 21, 29 and 32 and IFRS 9, 13 and 16:
//   today's value     each payment is brought back alone, period by period from the last one to the first day.
//   the real rate     by halving, with 60 decimals, and the payments at this rate must be worth the first amount again.
//   schedules         row by row, and they must end at 0 or at the amount that is left over.
//   foreign accounts  every line is translated and the gap is taken. The same gap is found a second time: each amount of equity
//                     and profit has waited for the last day since its own day, and has gained the change of the rate since then.
//   inflation         the same with the index: money that lies still loses what prices gained since it came in.
//   credit losses     a loan goes through the years: at each year's end a part of those still alive fails.
//   hedges            the reserve is found again in each period from all changes until then.
//   pieces of shares  every purchase is a pile of its own, and a sale takes from the piles.
//
//   node proof/instruments.mjs             the same cases for everybody
//   node proof/instruments.mjs 7           other cases
//   node proof/instruments.mjs --spoil     changes every 50th reply, and must find all of these
import { ask, proof, Q, R, sum, mean } from "./kit.mjs";

const t = proof("instruments");
const NIL = Q(0), toTheUnit = true, DESK_NOISE = Q(1n, 10n ** 12n);
const HOW = [["2", 2, "half-up"], ["0", 0, "half-up"], ["2 half even", 2, "half-even"], ["2 half down", 2, "half-down"], ["2 down", 2, "down"], ["0 up", 0, "up"], ["3", 3, "half-up"], ["1 half even", 1, "half-even"]];
/** A way of rounding, as the library is told and as a function. Long fractions are cut at 40 places first, where only noise is. */
const deskRound = () => { const [round, places, how] = t.chance(45) ? [undefined, 2, "half-up"] : t.one(HOW); return { round, r: (x) => x.round(40).round(places, how), unit: Q(1n, 10n ** BigInt(places)) }; };
const deskMoney = (most = 8) => { if (t.chance(5)) return "0"; return t.decimal(0, 10 ** t.pick(1, most), t.one([0, 0, 2, 2, 3])); };
const deskSigned = (most = 8) => { const x = deskMoney(most); return t.chance(35) && x !== "0" ? `-${x}` : x; };
const deskPlus = (most) => { for (;;) { const x = deskMoney(most); if (Q(x).sign) return x; } };
const maybeGiven = (x, chance = 60) => (t.chance(chance) ? x : undefined);
const nought = (x) => Q(x ?? 0);
const deskRows = (rows) => rows.map((r) => r.map((x) => (x === undefined || x === null ? "" : String(x))).join("=").replace(/=+$/, "")).join(";");
const listed = (list) => list.map(String).join(" ");
/** Lines that are always rounded up or down cannot be typed in again to half a unit, so their formulas are left out. */
const asksFor = (name, inputs, right) => t.check(name, inputs, { lines: !/^\d (up|down)$/.test(inputs.round ?? ""), ...right });
/**
 * Asks for a schedule. The last row takes what rounding left over, `off`. Where that is more than one unit of the rounding, the
 * library may say that this rounding is too rough; it may never say so for less.
 */
function asksSchedule(name, inputs, { off, unit, ...right }) {
  // A real rate above 1000% a year can be out of reach, and the library may say that.
  if (name === "effective_interest" && right.value.cmp(1000) > 0 && !ask(name, inputs).ok) { t.refuses(name, inputs, /28 digits|close to 0/); return; }
  if (off.gt(unit)) { const reply = ask(name, { ...inputs }); if (!reply.ok) { t.refuses(name, inputs, /rounding the table would not end close to 0/); return; } }
  asksFor(name, inputs, right);
}
const rateNear = (from = 1, to = 120) => { for (;;) { const x = t.decimal(0, t.pick(from, to), t.one([0, 2, 4])); if (Q(x).sign) return x; } };

// Foreign money ----------------------------------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const { round, r } = deskRound(), amount = deskPlus(), rates = t.list(2, t.one([3, 6, 30]), () => rateNear()), side = t.one(["receive", "pay"]);
  const worth = rates.map((x) => r(Q(amount).mul(x)));
  // What was booked on the first day against the money that really comes or goes on the last one.
  const gain = side === "receive" ? worth.at(-1).sub(worth[0]) : worth[0].sub(worth.at(-1));
  asksFor("foreign_deal", { amount, rates: listed(rates), side, round }, { value: gain, exact: toTheUnit, test: (reply) => foreignRows(reply, worth, side) });
}
function foreignRows(reply, worth, side) {
  const rows = reply.answer.tables[0].rows, gains = worth.slice(1).map((x, k) => (side === "receive" ? x.sub(worth[k]) : worth[k].sub(x)));
  const all = gains.every((g) => rows.some((row) => row.some((c) => c !== null && /^-?[\d,.]+$/.test(c) && Q(c).eq(g))));
  return all ? "" : "a step has not its gain";
}
t.refuses("foreign_deal", { amount: "5", rates: "80", side: "pay" }, /rates|two|2/);
t.refuses("foreign_deal", { amount: "0", rates: "80 81", side: "pay" }, /amount|above 0/);
t.refuses("foreign_deal", { amount: "5", rates: "80 0", side: "pay" }, /rate|above 0/);

for (let i = 0; i < 150; i++) {
  const { round, r } = deskRound(), items = [];
  let gain = NIL;
  for (let k = 0, n = t.one([1, 3, 8, 20]); k < n; k++) {
    const kind = t.one(["money", "money", "cost", "fair"]), amount = deskSigned(6), then = rateNear(), book = r(Q(amount).mul(then)).text(), now = rateNear();
    items.push([`Item ${k + 1}`, kind, amount, book, kind === "cost" && t.chance(60) ? null : now]);
    if (kind === "money") gain = gain.add(r(Q(amount).mul(now))).sub(book);
  }
  asksFor("restate_balances", { items: deskRows(items), round }, { value: gain, exact: toTheUnit });
}
t.refuses("restate_balances", { items: "Bank=money=5=400" }, /rate/);
t.refuses("restate_balances", { items: "Bank=money=5=400=0" }, /rate|above 0/);
// One debt as a deal and as a balance: the same gain.
for (let i = 0; i < 40; i++) {
  const amount = deskPlus(6), a = rateNear(), b = rateNear(), owed = t.chance(50), first = Q(amount).mul(a).round(2), gain = Q(amount).mul(b).round(2).sub(first).mul(owed ? -1 : 1);
  asksFor("foreign_deal", { amount, rates: `${a} ${b}`, side: owed ? "pay" : "receive" }, { value: gain, exact: toTheUnit });
  asksFor("restate_balances", { items: deskRows([["Debt", "money", owed ? `-${amount}` : amount, first.mul(owed ? -1 : 1).text(), b]]) }, { value: gain, exact: toTheUnit });
}

/** Accounts that balance: [name, kind, amount], the last line of equity fills the gap. */
function foreignBooks(kinds) {
  const rows = [], side = { asset: 1, "money-asset": 1, "other-asset": 1, expense: 1 };
  for (let k = 0, n = t.one([2, 5, 9, 20]); k < n; k++) rows.push([`Line ${k + 1}`, t.one(kinds), t.chance(85) ? deskPlus(6) : deskSigned(6)]);
  const gap = sum(rows.map(([, kind, x]) => Q(x).mul(side[kind] ?? -1)));
  rows.push(["Own money", "equity", gap.text()]);
  return { rows, side };
}
for (const method of ["translate_statements", "translate_temporal", "hyperinflation"]) for (let i = 0; i < 170; i++) {
  const { round, r, unit } = deskRound(), closingMethod = method === "translate_statements", index = method === "hyperinflation";
  const closing = rateNear(), average = rateNear(), { rows, side } = foreignBooks(closingMethod ? ["asset", "asset", "liability", "equity", "income", "expense"] : ["money-asset", "money-debt", "other-asset", "other-debt", "equity", "income", "expense"]);
  let gap = NIL, second = NIL, homes = 0, profit = NIL;
  const factor = (x) => (index ? Q(closing).div(x) : Q(x)), last = index ? Q(1) : Q(closing);
  const out = rows.map(([name, kind, amount]) => {
    const atEnd = ["asset", "liability", "money-asset", "money-debt"].includes(kind), flow = kind === "income" || kind === "expense", sign = side[kind] ?? -1;
    let own = atEnd ? null : flow ? (t.chance(30) ? rateNear() : null) : rateNear(), home = null;
    if (kind === "equity" && t.chance(20)) { own = null; home = deskSigned(7); homes += 1; }
    const f = atEnd ? last : factor(own ?? average), mine = home ? Q(home) : r(Q(amount).mul(f));
    gap = gap.add(mine.mul(sign));
    if (flow) profit = profit.add(mine.mul(-sign));
    // The money of this line came in or went out on its day, and it stood there until the last one.
    if (!atEnd) second = second.add(home ? Q(home).sub(Q(amount).mul(last)).mul(sign) : Q(amount).mul(f.sub(last)).mul(sign));
    return [name, kind, amount, own, home];
  });
  const inputs = { lines: deskRows(out), ...(index ? { closing_index: closing, average_index: average } : { closing_rate: closing, average_rate: average }), round };
  if (second.sub(gap).abs().cmp(unit.mul(rows.length)) > 0) throw new Error("the two ways of this proof do not agree");
  asksFor(method, inputs, { value: gap, exact: toTheUnit, test: closingMethod && !homes ? (reply) => (reply.answer.steps.some((s) => Q(s.value.replace(/,/g, "")).sub(second).abs().cmp(DESK_NOISE) <= 0) || second.eq(gap) ? "" : `the reserve from equity and profit, ${second.text(6)}, is not in the working`) : undefined });
}
for (const [name, tail] of [["translate_statements", { closing_rate: "80", average_rate: "78" }], ["translate_temporal", { closing_rate: "80", average_rate: "78" }], ["hyperinflation", { closing_index: "80", average_index: "78" }]]) {
  const asset = name === "translate_statements" ? "asset" : "money-asset";
  t.refuses(name, { lines: `Cash=${asset}=100;Capital=equity=99=70`, ...tail }, /balance/);
  t.refuses(name, { lines: `Cash=${asset}=100;Capital=equity=100`, ...tail }, /Capital/);
  t.refuses(name, { lines: `Cash=${asset}=100;Capital=equity=100=0`, ...tail }, /above 0/);
  t.refuses(name, { lines: `Cash=${asset}=100;Cash=equity=100=70`, ...tail }, /Cash/);
  t.refuses(name, { lines: `Cash=${asset}=100=70;Capital=equity=100=70`, ...tail }, /Cash/);
  t.refuses(name, { lines: `Cash=${asset}=100;Capital=equity=100=70`, ...Object.fromEntries(Object.keys(tail).map((k) => [k, "0"])) }, /above 0/);
}
// Nothing moves when the rate never moves, and then all methods agree.
for (let i = 0; i < 25; i++) {
  const x = rateNear(), { rows } = foreignBooks(["money-asset", "money-debt", "other-asset", "income", "expense"]);
  const lines = rows.map(([n, k, a]) => [n, k, Q(a).round(0).text(), /money/.test(k) ? null : x]), side = { "money-asset": 1, "other-asset": 1, expense: 1 };
  lines.at(-1)[2] = sum(lines.slice(0, -1).map(([, k, a]) => Q(a).mul(side[k] ?? -1))).text();
  asksFor("translate_temporal", { lines: deskRows(lines), closing_rate: x, average_rate: x, round: "6" }, { value: NIL, exact: toTheUnit });
  asksFor("hyperinflation", { lines: deskRows(lines), closing_index: x, average_index: x }, { value: NIL, exact: toTheUnit });
}

// Leases -----------------------------------------------------------------------------------------------------------------
const TIMES = { week: 52, fortnight: 26, month: 12, quarter: 4, "half-year": 2, year: 1 };
const OFTEN = Object.keys(TIMES);
/** The rate of one period, as a part of 1. */
const deskPeriodRate = (percent, split, every = "month") => { const n = TIMES[every], p = Q(percent).div(100); return split === "divided" || n === 1 ? p.div(n) : p.sign ? R.pow(Q(1).add(p), Q(1n, BigInt(n))).sub(1) : NIL; };
/** Every payment back to the first day, period by period. Long fractions are cut at 60 places. */
const worthToday = (payments, rate, when) => { const up = Q(1).add(rate); let v = NIL; for (const x of [...payments].reverse()) v = when === "beginning" ? R.trim(v.div(up)).add(x) : R.trim(v.add(x).div(up)); return v; };
const lotsOf = () => t.one([1, 2, 3, 5, 12, 24, 60]);
const termsOf = () => ({ percent: t.decimal(0, t.one([5, 15, 60]), t.one([0, 1, 2])), split: t.one(["divided", "root"]), every: t.one([...OFTEN, undefined, "year"]) });
const someRent = (n, most = 5) => { const same = deskPlus(most); return Array.from({ length: n }, () => (t.chance(80) ? same : deskMoney(most))); };

for (let i = 0; i < 150; i++) {
  const { round, r } = deskRound(), terms = termsOf(), when = t.one(["end", "beginning", undefined]), less = t.one(["space", "time"]), n = lotsOf();
  const asset = deskMoney(7), kept = t.decimal(1, 99, t.one([0, 1])), fresh = someRent(n), old = less === "time" ? someRent(t.pick(1, 24)) : undefined, old_percent = old && t.decimal(0, 15, 1);
  // What is kept is rounded, and the rest goes. A shorter lease cannot owe more than before.
  const gone = (x) => Q(x).sub(r(Q(x).mul(kept).div(100))), shorter = old && r(worthToday(old, deskPeriodRate(old_percent, terms.split, terms.every), when));
  const liability = shorter && t.chance(90) ? shorter.add(deskPlus(5)).text() : deskPlus(7), offDebt = shorter ? Q(liability).sub(shorter) : gone(liability);
  const offAsset = gone(asset), debt = r(worthToday(fresh, deskPeriodRate(terms.percent, terms.split, terms.every), when));
  // All that happens to the debt and the asset together is the profit.
  const thing = Q(asset).sub(offAsset).add(debt).sub(Q(liability).sub(offDebt)).max(0), gain = Q(liability).sub(debt).add(thing).sub(asset);
  const inputs = { liability, asset, less, kept_percent: kept, new_payments: listed(fresh), percent: terms.percent, split: terms.split, old_payments: old && listed(old), old_percent, every: terms.every, when, round };
  if (less === "time" && offDebt.sign < 0) { t.refuses("lease_reduction", inputs, /more than the liability/); continue; }
  asksFor("lease_reduction", inputs, { value: gain, exact: toTheUnit, test: (reply) => hasAll(reply, { debt, thing }) });
}
/** These amounts must stand somewhere in the working. */
function hasAll(reply, wanted) {
  const all = reply.answer.steps.map((s) => s.value.replace(/,/g, "")).filter((x) => /^-?\d+(\.\d+)?$/.test(x)).map((x) => Q(x));
  for (const [name, x] of Object.entries(wanted)) if (x.sign && !all.some((y) => y.sub(x).abs().cmp(DESK_NOISE) <= 0)) return `${name}, ${x.text(8)}, is not in the working`;
  return "";
}
// IFRS 16, illustrative example 17: half of the space goes back. The gain is 13 308 and the new liability 129 884.
t.check("lease_reduction", { liability: "210618", asset: "184002", less: "space", kept_percent: "50", new_payments: "30000 30000 30000 30000 30000", percent: "5", split: "divided", every: "year", round: "0" }, { value: Q(13308), exact: toTheUnit, test: (reply) => hasAll(reply, { debt: Q(129884), thing: Q(184002).sub(92001).add(129884).sub(105309) }) });
const lessOf = { liability: "100", asset: "100", less: "space", kept_percent: "50", new_payments: "30", percent: "5", split: "divided" };
t.refuses("lease_reduction", { ...lessOf, kept_percent: "100" }, /100/);
t.refuses("lease_reduction", { ...lessOf, kept_percent: "0" }, /0/);
t.refuses("lease_reduction", { ...lessOf, less: "time" }, /old_/);
t.refuses("lease_reduction", { ...lessOf, new_payments: "-1" }, /payment/);

for (let i = 0; i < 130; i++) {
  const { round, r, unit } = deskRound(), terms = termsOf(), when = t.one(["end", "beginning", undefined]), n = lotsOf(), payments = someRent(n), residual = maybeGiven(deskMoney(5), 50), cost = maybeGiven(deskMoney(6), 50);
  const rate = deskPeriodRate(terms.percent, terms.split, terms.every), back = Array.from({ length: n }, (_, k) => (k === n - 1 ? nought(residual) : NIL));
  const net = r(worthToday(payments, rate, when).add(worthToday(back, rate, "end"))), rows = [];
  let left = net, off = NIL;
  for (let k = 0; k < n; k++) {
    const start = left, x = Q(payments[k]), base = when === "beginning" ? start.sub(x) : start;
    const interest = k === n - 1 ? nought(residual).sub(start).add(x) : r(base.mul(rate));
    if (k === n - 1) off = interest.sub(base.mul(rate)).abs();
    left = start.add(interest).sub(x); rows.push([start, interest, x, left]);
  }
  asksSchedule("lessor_finance_lease", { payments: listed(payments), ...terms, residual, cost, when, round }, { off, unit, value: net, exact: toTheUnit, test: (reply) => sameRows(reply, rows) || (cost === undefined ? "" : hasAll(reply, { gain: net.sub(cost) })) });
}
/** The rows of the first table, from its second column on, must be these. A row total at the end is left out. */
function sameRows(reply, rows, at = 0, columns) {
  const tb = reply.answer.tables[at], given = tb.rows.filter((x) => x[0] !== "total");
  if (given.length !== rows.length) return `the table has ${given.length} rows, not ${rows.length}`;
  for (let k = 0; k < rows.length; k++) for (let c = 0; c < rows[k].length; c++) {
    if (rows[k][c] === undefined) continue;
    const cell = given[k][columns ? tb.columns.indexOf(columns[c]) : c + 1], want = rows[k][c];
    if (!(cell === null || cell === "" || cell === undefined ? want.sign === 0 : Q(cell.replace(/,/g, "")).sub(want).abs().cmp(DESK_NOISE) <= 0)) return `row ${k + 1}, ${columns ? columns[c] : tb.columns[c + 1]}: ${cell}, not ${want.text(8)}`;
  }
  return "";
}
t.refuses("lessor_finance_lease", { payments: "5 -5", percent: "5", split: "divided" }, /payment|below 0/);
t.refuses("lessor_finance_lease", { payments: "5 5", percent: "1001", split: "divided" }, /1000/);

for (let i = 0; i < 130; i++) {
  const { round, r } = deskRound(), n = lotsOf(), payments = someRent(n), received_first = maybeGiven(deskMoney(5), 40), incentives = maybeGiven(deskMoney(4), 40), withThing = t.chance(65);
  const cost = withThing ? deskPlus(6) : undefined, residual = withThing && t.chance(60) ? Q(cost).mul(Q(t.pick(0, 10), 10n)).text() : undefined, life = withThing ? String(n + t.one([0, 1, 7, 100])) : undefined, deal_costs = maybeGiven(deskMoney(4), withThing ? 50 : 30);
  const all = sum(payments.map((x) => Q(x))).add(nought(received_first)).sub(nought(incentives)), each = r(all.div(n));
  asksFor("lessor_lease", { payments: listed(payments), received_first, incentives, cost, residual, life, deal_costs, round }, { value: each, exact: toTheUnit, test: (reply) => lessorRows(reply, { n, payments, all, each, first: nought(received_first).sub(nought(incentives)), cost: nought(cost), wear: life ? r(Q(cost).sub(nought(residual)).div(life)) : NIL, toWear: Q(cost ?? 0).sub(nought(residual)), ends: life === String(n), dealt: nought(deal_costs), r }) });
}
function lessorRows(reply, { n, payments, all, each, first, cost, wear, toWear, ends, dealt, r }) {
  const rows = [], part = r(dealt.div(n));
  let owed = first.neg(), thing = cost.add(dealt), toGo = toWear; // what of the thing is still to be written off
  for (let k = 0; k < n; k++) {
    const last = k === n - 1, income = last ? all.sub(each.mul(n - 1)) : each, used = last && ends ? toGo : wear.min(toGo), worn = used.add(last ? dealt.sub(part.mul(n - 1)) : part);
    toGo = toGo.sub(used); owed = owed.add(income).sub(payments[k]); thing = thing.sub(worn);
    rows.push(cost.sign || dealt.sign ? [Q(payments[k]), income, owed, worn, thing] : [Q(payments[k]), income, owed]);
  }
  return owed.sign ? "this proof does not end at 0" : sameRows(reply, rows);
}
t.refuses("lessor_lease", { payments: "5 5", cost: "100" }, /life/);
t.refuses("lessor_lease", { payments: "5 5", cost: "100", life: "1" }, /life|lease/);
t.refuses("lessor_lease", { payments: "5 5", cost: "100", residual: "101", life: "5" }, /residual|worth|cost/);

for (let i = 0; i < 150; i++) {
  const { round, r } = deskRound(), terms = termsOf(), when = t.one(["end", "beginning", undefined]), payments = someRent(lotsOf(), 4);
  const debt = r(worthToday(payments, deskPeriodRate(terms.percent, terms.split, terms.every), when)), book = deskMoney(6), sale = t.one(["yes", "no", undefined, undefined]);
  // A price around the fair value, so that there is a loan as often as a prepaid rent.
  const fair = debt.add(deskPlus(5)).mul(Q(t.pick(7, 20), 10n)).add(1).round(2), price = fair.mul(Q(t.pick(6, 14), 10n)).add(1).round(2);
  const inputs = { price, fair, book, payments: listed(payments), percent: terms.percent, split: terms.split, sale, every: terms.every, when, round };
  if (sale === "no") { asksFor("sale_leaseback", inputs, { value: NIL, exact: toTheUnit }); continue; }
  const kept = debt.sub(price.sub(fair));
  if (kept.sign < 0 || kept.gt(fair)) { t.refuses("sale_leaseback", inputs); continue; }
  const gain = r(fair.sub(book).mul(fair.sub(kept)).div(fair)), asset = r(Q(book).mul(kept).div(fair));
  asksFor("sale_leaseback", inputs, { value: gain, exact: toTheUnit, test: (reply) => hasAll(reply, { asset, loan: price.sub(fair).max(0), "what the buyer paid too little": price.sub(fair).min(0) }) });
}
// IFRS 16, illustrative example 24: an asset of 699 555 and a loan of 200 000. The standard has the payments at 1 459 200 and a
// gain of 240 355; to the unit the payments are worth 1 459 199, and then the gain is 240 356.
t.check("sale_leaseback", { price: "2000000", fair: "1800000", book: "1000000", payments: listed(Array(18).fill(120000)), percent: "4.5", split: "divided", every: "year", round: "0" }, { value: Q(240356), exact: toTheUnit, test: (reply) => hasAll(reply, { asset: Q(699555), loan: Q(200000), lease: Q(1259199) }) });
t.refuses("sale_leaseback", { price: "1", fair: "0", book: "1", payments: "1", percent: "1", split: "divided" }, /above 0|fair/);

for (let i = 0; i < 150; i++) {
  const { round, r, unit } = deskRound(), terms = termsOf(), when = t.one(["end", "beginning", undefined]), ahead = when === "beginning", count = t.one([1, 2, 3, 5, 10, 24, 48]), payment = deskPlus(5);
  const rate = deskPeriodRate(terms.percent, terms.split, terms.every), indexes = []; let level = t.pick(50, 300);
  for (let k = 0, n = t.pick(1, Math.min(count, 12)); k < n; k++) { if (k && t.chance(50)) level = Math.max(1, level + t.pick(-60, 60)); indexes.push(t.chance(20) && k ? indexes.at(-1) : String(level)); }
  const rents = Array.from({ length: count }, (_, k) => r(Q(payment).mul(indexes[Math.min(k, indexes.length - 1)]).div(indexes[0])));
  const left = (k) => r(worthToday(Array(count - k).fill(rents[k]), rate, when));
  asksSchedule("indexed_lease", { payment, count: String(count), indexes: listed(indexes), ...terms, when, round }, { unit, ...indexedRight({ count, rents, rate, ahead, r, left }), exact: toTheUnit });
}
/** The lease period by period. `left(k)` is what all rents from period k on are worth at its start, at the rent of that period. */
function indexedRight({ count, rents, rate, ahead, r, left }) {
  let debt = ahead ? r(worthToday(Array(count - 1).fill(rents[0]), rate, "end")) : left(0), asset = ahead ? debt.add(rents[0]) : debt, value = debt;
  const rows = []; let off = NIL, part = r(asset.div(count)); // the same each period, until the rent changes
  for (let k = 0; k < count; k++) {
    let change = NIL; const start = debt;
    if (k && !rents[k].eq(rents[k - 1])) { const now = left(k); change = now.sub(debt); value = now; debt = now; asset = asset.add(change).max(0); part = r(asset.div(count - k)); }
    const paid = ahead && !k ? NIL : rents[k], lastInterest = ahead ? k === count - 2 : k === count - 1;
    const base = ahead ? debt.sub(paid) : debt, interest = lastInterest ? (ahead ? rents[k].sub(base) : paid.sub(debt)) : base.sign ? r(base.mul(rate)) : NIL;
    if (lastInterest) off = interest.sub(base.mul(rate)).abs();
    const worn = k === count - 1 ? asset : part.min(asset);
    debt = debt.add(interest).sub(paid); asset = asset.sub(worn);
    rows.push({ rent: rents[k], worn, start, change, interest, end: debt, asset });
  }
  return { value, off, test: (reply) => indexedRows(reply, rows) };
}
function indexedRows(reply, rows) { return sameRows(reply, rows.map((x) => [x.rent, x.start, x.change, x.interest, x.end, x.worn, x.asset])); }
// IFRS 16, illustrative example 13: 10 years, 50 000 at the start of each, the index goes from 125 to 135: 366 464 after the change.
t.check("indexed_lease", { payment: "50000", count: "10", indexes: "125 125 135", percent: "5", split: "divided", every: "year", when: "beginning", round: "0" }, { value: Q(366464), exact: toTheUnit });
t.refuses("indexed_lease", { payment: "50", count: "2", indexes: "1 2 3", percent: "5", split: "divided" }, /index|count|2/);
t.refuses("indexed_lease", { payment: "50", count: "2", indexes: "1 0", percent: "5", split: "divided" }, /index|above 0/);

for (let i = 0; i < 150; i++) {
  const { round, r } = deskRound(), n = t.one([1, 2, 3, 12, 30]), payments = someRent(n), all = sum(payments.map((x) => Q(x))), each = r(all.div(n));
  const months = t.one(["0.5", "6", "12", "12.5", "13", "36"]), buy_option = t.one(["yes", "no", undefined]), small = t.chance(50), worth_new = small ? deskMoney(4) : undefined, limit = small ? t.one(["5000", "300", worth_new]) : undefined;
  const inputs = { payments: listed(payments), months, buy_option, worth_new, limit, round };
  if (!((Q(months).cmp(12) <= 0 && buy_option !== "yes") || (small && Q(worth_new).cmp(limit) <= 0))) { t.refuses("short_lease", inputs); continue; }
  const rows = []; let owed = NIL;
  for (let k = 0; k < n; k++) { const cost = k === n - 1 ? all.sub(each.mul(n - 1)) : each; owed = owed.add(payments[k]).sub(cost); rows.push([Q(payments[k]), cost, owed]); }
  asksFor("short_lease", inputs, { value: each, exact: toTheUnit, test: (reply) => sameRows(reply, rows) });
}
t.refuses("short_lease", { payments: "5", months: "24", worth_new: "10" }, /limit/);

for (let i = 0; i < 200; i++) {
  const life = t.one(["60", "7.5", "3", "100"]), months = Q(life).mul(Q(t.one([10, 50, 74, 75, 76, 100, t.pick(1, 130)]), 100n)).text(), fair = deskPlus(6), payments_today = Q(fair).mul(Q(t.one([0, 50, 89, 90, 91, t.pick(1, 120)]), 100n)).text();
  const yes = (chance) => t.one([undefined, "no", t.chance(chance) ? "yes" : "no"]), transfers = yes(40), sure_option = yes(40), special = yes(40), major_percent = maybeGiven(t.one(["75", "70", "100"]), 30), nearly_percent = maybeGiven(t.one(["90", "85.5", "100"]), 30);
  const long = Q(months).mul(100).cmp(Q(life).mul(major_percent ?? 75)) >= 0, dear = Q(payments_today).mul(100).cmp(Q(fair).mul(nearly_percent ?? 90)) >= 0;
  asksFor("lease_kind", { months, life, payments_today, fair, transfers, sure_option, special, major_percent, nearly_percent }, { value: Q([transfers, sure_option, special].includes("yes") || long || dear ? 1 : 0), exact: toTheUnit });
}
t.refuses("lease_kind", { months: "1", life: "0", payments_today: "1", fair: "1" }, /life|above 0/);
t.refuses("lease_kind", { months: "1", life: "1", payments_today: "1", fair: "0" }, /fair|above 0/);

// Financial instruments --------------------------------------------------------------------------------------------------
const WHOLE = 10n ** 60n;
/** The rate of a period at which the payments are worth the amount, by halving with 60 decimals. It can be below 0, and then undefined when it is not above -90%. */
function realRate(amount, payments) {
  const list = payments.map((x) => { const q = Q(x); return (q.top * WHOLE) / q.bottom; }).reverse(), goal = (Q(amount).top * WHOLE) / Q(amount).bottom;
  const worth = (rate) => list.reduce((v, x) => ((v + x) * WHOLE) / (WHOLE + rate), 0n);
  const all = sum(payments.map((x) => Q(x))).cmp(amount);
  if (all === 0) return NIL;
  let low = 0n, high = WHOLE;
  if (all < 0) { low = -(WHOLE * 9n) / 10n; high = 0n; if (worth(low) <= goal) return undefined; }
  if (all > 0) while (worth(high) > goal) high *= 2n;
  while (high - low > 1n) { const mid = (low + high) / 2n; if (worth(mid) > goal) low = mid; else high = mid; }
  return Q(low, WHOLE);
}
/** Start, interest, paid and end of each period, and the last row takes the difference. */
function deskCostRows(amount, payments, rate, r) {
  const rows = []; let left = Q(amount);
  payments.forEach((x, k) => { const start = left, interest = k === payments.length - 1 ? Q(x).sub(start) : r(start.mul(rate)); left = start.add(interest).sub(x); rows.push([start, interest, Q(x), left]); });
  return rows;
}
/** What the last row had to take on top of its own interest. */
const leftOver = (rows, rate) => rows.at(-1)[1].sub(rows.at(-1)[0].mul(rate)).abs();
const deskYearly = (rate, every) => R.trim(Q(1).add(rate).pow(TIMES[every ?? "month"])).sub(1).mul(100);

for (let i = 0; i < 120; i++) {
  const { round, r, unit } = deskRound(), n = lotsOf(), every = t.one([...OFTEN, undefined, "year"]), amount = deskPlus(6), coupon = Q(amount).mul(Q(t.pick(0, 2000), 100000n)).round(2).text();
  const kind = t.chance(50), payments = Array.from({ length: n }, (_, k) => (k === n - 1 ? Q(amount).mul(Q(t.pick(100, 130), 100n)).add(coupon).round(2).text() : t.chance(85) ? coupon : deskMoney(3)));
  if (!kind && n > 1) { const each = Q(amount).div(n).mul(Q(t.pick(t.chance(20) ? 70 : 100, 150), 100n)).add("0.01").round(2).text(); payments.fill(each); }
  const rate = realRate(amount, payments);
  if (!rate) continue;
  const rows = deskCostRows(amount, payments, rate, r);
  asksSchedule("effective_interest", { amount, payments: listed(payments), every, round }, { off: leftOver(rows, rate), unit, value: deskYearly(rate, every), within: Q(1n, 10n ** 13n), test: (reply) => sameRows(reply, rows) || hasAll(reply, { "the rate of a period": rate }) });
}
// Long loans, as people have them: up to 30 years of months.
for (let i = 0; i < 12; i++) {
  const n = t.one([120, 240, 360]), yearlyRate = t.decimal(1, 24, 2), amount = String(t.pick(1, 500) * 10000), each = Q(amount).div(worthToday(Array(n).fill("1"), deskPeriodRate(yearlyRate, "divided"), "end")).round(2).text(), payments = Array(n).fill(each), rate = realRate(amount, payments), rows = deskCostRows(amount, payments, rate, (x) => x.round(2));
  asksSchedule("effective_interest", { amount, payments: listed(payments), every: "month" }, { off: leftOver(rows, rate), unit: Q(1n, 100n), value: deskYearly(rate, "month"), within: Q(1n, 10n ** 13n), test: (reply) => sameRows(reply, rows) });
}
// IAS 39, implementation guidance B.26: 1000, then 59 a year and 1250 at the end, and a real rate of about 10%. The standard prints
// 113 and 119 as the interest of the last two years. At the real rate, 9.9953%, the fourth one is 113.55, so it is 114 and 118.
t.check("effective_interest", { amount: "1000", payments: "59 59 59 59 1309", every: "year", round: "0" }, { value: Q(10), within: Q(1n, 200n), test: (reply) => sameRows(reply, [[1000, 100, 59, 1041], [1041, 104, 59, 1086], [1086, 109, 59, 1136], [1136, 114, 59, 1191], [1191, 118, 1309, 0]].map((x) => x.map((y) => Q(y)))) });
t.refuses("effective_interest", { amount: "0", payments: "5" }, /amount|above 0/);
t.refuses("effective_interest", { amount: "5", payments: "5 0" }, /last/);
t.refuses("effective_interest", { amount: "5", payments: "-5 10" }, /below 0|payment/);

for (let i = 0; i < 130; i++) {
  const { round, r, unit } = deskRound(), n = lotsOf(), every = t.one([...OFTEN, undefined, "year"]), face = deskPlus(6), percent = t.decimal(0, 25, t.one([0, 1, 2])), way = t.one(["effective", "equal", undefined]), side = t.one(["lend", "borrow", undefined]);
  const near = () => Q(face).mul(Q(t.pick(-60, 40), 1000n)).round(2).text(), premium = maybeGiven(near(), 70), fees = maybeGiven(near(), 60);
  const spread = nought(premium).add(side === "borrow" ? nought(fees).neg() : nought(fees)), paid = r(Q(face).percent(percent).div(TIMES[every ?? "month"]));
  const payments = Array.from({ length: n }, (_, k) => (k === n - 1 ? paid.add(face) : paid)), first = Q(face).add(spread), rate = way === "equal" ? NIL : realRate(first, payments);
  if (!rate || first.sign <= 0) continue;
  const rows = []; let left = first, off = NIL;
  for (let k = 0; k < n; k++) { const last = k === n - 1, each = last ? left.sub(face) : way === "equal" ? r(spread.div(n)) : paid.sub(r(left.mul(rate))); if (last && way !== "equal") off = paid.sub(each).sub(left.mul(rate)).abs(); left = left.sub(each); rows.push([left.add(each), paid, each, paid.sub(each), left]); }
  asksSchedule("spread_fees", { face, percent, count: String(n), premium, fees, side, way, every, round }, { off, unit, value: spread, exact: toTheUnit, test: (reply) => sameRows(reply, rows) });
}
t.refuses("spread_fees", { face: "100", percent: "5", count: "0" }, /count|periods|1/);
t.refuses("spread_fees", { face: "100", percent: "5", count: "5", premium: "-100" });

/** Every change goes to one place only: the rows of the table, each one and all together. */
function fairRows(reply, kind, values, amortised, costs, sold) {
  const rows = reply.answer.tables[0].rows.map((r) => r.slice(1).map((x) => Q((x || "0").replace(/,/g, "")))); let all = NIL;
  for (let k = 1; k < rows.length; k++) {
    const [, change, profit, equity, reserve] = rows[k], ofCost = amortised ? Q(amortised[k]).sub(amortised[k - 1]) : NIL;
    if (!change.sub(ofCost).eq(profit.add(equity))) return `in row ${k + 1} the change of ${change} is not ${profit} in the profit and ${equity} in equity`;
    all = all.add(equity);
    if (!all.eq(reserve)) return `the reserve of row ${k + 1} is ${reserve}, not ${all}`;
  }
  if (kind === "debt" && sold === "yes" && all.sign) return `after the sale ${all} is still in the reserve`;
  return "";
}
for (let i = 0; i < 150; i++) {
  const n = t.one([2, 3, 5, 20]), values = Array.from({ length: n }, () => deskMoney(5)), kind = t.one(["profit", "shares", "debt"]), costs = maybeGiven(deskMoney(3), 50), sold = t.one(["yes", "no", undefined]);
  const first = Q(values[0]).add(nought(kind === "profit" ? 0 : costs)), amortised = kind === "debt" && t.chance(60) ? [first.text(), ...Array.from({ length: n - 1 }, () => deskMoney(5))] : undefined;
  // What came in less what was paid is the whole result; what went to equity or is not shown here comes off.
  const last = Q(values.at(-1)), whole = last.sub(values[0]).sub(nought(costs)), ofCost = amortised ? Q(amortised.at(-1)).sub(first) : NIL;
  const right = kind === "profit" ? whole : kind === "shares" || sold !== "yes" ? NIL : whole.sub(ofCost);
  asksFor("fair_value_changes", { values: listed(values), kind, costs, amortised: amortised && listed(amortised), sold }, { value: right, exact: toTheUnit, test: (reply) => fairRows(reply, kind, values, amortised, costs, sold) });
}
// Bought for 100, worth 110, sold for 90: the 10 of the reserve and the loss of 20 leave together, and the profit has -10 once.
t.check("fair_value_changes", { values: "100 110 90", kind: "debt", sold: "yes" }, { value: Q(-10), exact: toTheUnit, test: (reply) => fairRows(reply, "debt", ["100", "110", "90"], undefined, undefined, "yes") });
t.refuses("fair_value_changes", { values: "5", kind: "profit" }, /2|two/);
t.refuses("fair_value_changes", { values: "5 6 7", kind: "debt", amortised: "5 6" }, /amortised|3|dates/);

for (let i = 0; i < 150; i++) {
  const { round, r } = deskRound(), ages = Array.from({ length: t.one([1, 3, 5, 12]) }, (_, k) => [`Age ${k + 1}`, deskMoney(8), t.decimal(0, 100, t.one([0, 1, 3]))]), opening = maybeGiven(deskMoney(6)), written_off = maybeGiven(deskSigned(5), 50);
  const each = ages.map(([, a, p]) => r(Q(a).sub(Q(a).mul(Q(100).sub(p)).div(100)))), end = sum(each);
  asksFor("credit_loss_table", { ages: deskRows(ages), opening, written_off, round }, { value: end, exact: toTheUnit, test: (reply) => (opening === undefined && written_off === undefined ? "" : hasAll(reply, { "the cost of the year": end.add(nought(written_off)).sub(nought(opening)) })) });
}
// IFRS 9, illustrative example 12: a table with five ages, 580 000 together.
t.check("credit_loss_table", { ages: "Current=15000000=0.3;1-30=7500000=1.6;31-60=4000000=3.6;61-90=2500000=6.6;More than 90=1000000=10.6" }, { value: Q(580000), exact: toTheUnit });
t.refuses("credit_loss_table", { ages: "A=5=101" }, /100/);
t.refuses("credit_loss_table", { ages: "A=-5=10" }, /below 0/);

/** A loan goes through the years: of those that are still alive a part fails, and the loss is brought back to worthToday. */
function expectedLoss(stage, exposure, fails, lost, rate, years) {
  const loss = Q(exposure).percent(lost), up = Q(1).add(nought(rate).div(100));
  if (stage === "3") return loss;
  let alive = Q(1), value = NIL, back = Q(1);
  for (let y = 0; y < (stage === "1" ? 1 : years); y++) { back = R.trim(back.div(up)); const failed = alive.percent(fails); alive = R.trim(alive.sub(failed)); value = value.add(R.trim(loss.mul(failed).mul(back))); }
  return value;
}
for (let i = 0; i < 150; i++) {
  const { round, r } = deskRound(), loans = []; let whole = NIL;
  for (let k = 0, n = t.one([1, 2, 5, 12]); k < n; k++) {
    const stage = t.one(["1", "2", "3"]), exposure = deskMoney(7), fails = stage === "3" && t.chance(60) ? null : t.decimal(0, t.one([5, 100]), t.one([0, 1, 2])), lost = t.decimal(0, 100, 1), rate = t.chance(80) ? t.decimal(0, t.one([20, 1000]), 1) : null, years = stage === "2" ? String(t.one([1, 2, 3, 10, 100])) : null;
    loans.push([`Loan ${k + 1}`, stage, exposure, fails, lost, rate, years]);
    whole = whole.add(r(expectedLoss(stage, exposure, fails, lost, rate, Number(years ?? 1))));
  }
  asksFor("credit_loss_stages", { loans: deskRows(loans), round }, { value: whole, exact: toTheUnit });
}
t.refuses("credit_loss_stages", { loans: "A=1=100==50" }, /default_percent|chance/);
t.refuses("credit_loss_stages", { loans: "A=4=100=5=50" }, /stage|4/);
t.refuses("credit_loss_stages", { loans: "A=2=100=5=50=5=101" }, /100/);

for (let i = 0; i < 140; i++) {
  const { round, r, unit } = deskRound(), terms = termsOf(), n = lotsOf(), face = deskPlus(6), coupon = Q(face).mul(Q(t.pick(0, 50), 1000n)).round(2).text(), payments = Array.from({ length: n }, (_, k) => (k === n - 1 ? Q(face).add(coupon).text() : coupon));
  const debt = r(worthToday(payments, deskPeriodRate(terms.percent, terms.split, terms.every), "end")), amount = t.chance(88) ? debt.add(deskMoney(5)).round(2, "up") : debt.sub(1).max("0.01"), costs = maybeGiven(Q(amount).mul(Q(t.pick(0, 30), 1000n)).round(2).text(), 50);
  const inputs = { amount, payments: listed(payments), ...terms, costs, round };
  if (amount.lt(debt)) { t.refuses("split_convertible", inputs); continue; }
  if (!debt.sign) continue;
  const ofDebt = r(nought(costs).mul(debt).div(amount)), first = debt.sub(ofDebt), rate = first.sign > 0 ? realRate(first, payments) : undefined;
  if (!rate) continue;
  const rows = deskCostRows(first, payments, rate, r);
  asksSchedule("split_convertible", inputs, { off: leftOver(rows, rate), unit, value: debt, exact: toTheUnit, test: (reply) => hasAll(reply, { equity: amount.sub(debt) }) || sameRows(reply, rows) });
}
// IAS 32, illustrative example 9: 2000 bonds of 1000, 6%, three years, 9% without the right: 1 848 122 and 151 878.
t.check("split_convertible", { amount: "2000000", payments: "120000 120000 2120000", percent: "9", split: "divided", every: "year", round: "0" }, { value: Q(1848122), exact: toTheUnit, test: (reply) => hasAll(reply, { equity: Q(151878) }) });

for (let i = 0; i < 150; i++) {
  const n = t.one([1, 2, 3, 6, 24]), item = Array.from({ length: n }, () => deskSigned(4)), hedge = item.map((x) => Q(x).mul(Q(t.pick(-130, -70), 100n)).add(deskSigned(1)).round(2).text()), all = sum(item.map((x) => Q(x)));
  if (!all.sign) { t.refuses("hedge_effect", { item: listed(item), hedge: listed(hedge) }); continue; }
  const want = {}, xs = item.map((x) => Q(x)), ys = hedge.map((x) => Q(x)), dev = (list) => { const m = mean(list); return list.map((x) => x.sub(m)); };
  if (n >= 3) {
    const a = dev(xs), b = dev(ys), xx = sum(a.map((x) => x.mul(x))), yy = sum(b.map((x) => x.mul(x))), xy = sum(a.map((x, k) => x.mul(b[k])));
    if (xx.sign) want.slope = xy.div(xx); if (xx.sign && yy.sign) want.R2 = xy.mul(xy).div(xx.mul(yy));
  }
  asksFor("hedge_effect", { item: listed(item), hedge: listed(hedge) }, { value: sum(ys).div(all).mul(-100), within: Q(1n, 10n ** 13n), test: (reply) => hasAll(reply, want) });
}
t.refuses("hedge_effect", { item: "1 2", hedge: "1" }, /many|same|hedge/);

for (let i = 0; i < 180; i++) {
  const kind = t.one(["fair", "cash"]), n = t.one([1, 2, 4, 15]), item = Array.from({ length: n }, () => deskSigned(4)), hedge = item.map((x) => (t.chance(85) ? Q(x).mul(Q(t.pick(-130, -70), 100n)).round(2).text() : deskSigned(4)));
  let H = NIL, I = NIL, reserve = NIL, profit = NIL; const equity = [];
  for (let k = 0; k < n; k++) {
    H = H.add(hedge[k]); I = I.add(item[k]);
    // The lower of the two sums, and only as far as one makes up for the other.
    const now = kind === "fair" ? NIL : H.sign > 0 && I.sign < 0 ? H.min(I.neg()) : H.sign < 0 && I.sign > 0 ? H.neg().min(I).neg() : NIL;
    profit = profit.add(kind === "fair" ? Q(hedge[k]).add(item[k]) : Q(hedge[k]).sub(now.sub(reserve)));
    equity.push(now); reserve = now;
  }
  asksFor("hedge_entries", { kind, item: listed(item), hedge: listed(hedge) }, { value: profit, exact: toTheUnit, test: (reply) => hedgeRows(reply, kind, equity) });
}
function hedgeRows(reply, kind, equity) {
  const tb = reply.answer.tables.find((x) => x.name === "Periods");
  if (!tb) return "there is no table periods";
  const both = reply.answer.tables.find((x) => x.name === "Entries");
  if (!both) return "there is no table entries";
  const cell = (x) => Q((x || "0").replace(/,/g, "")), rows = tb.rows.filter((x) => x[0] !== "total"), column = (name) => rows.map((x) => cell(x[tb.columns.indexOf(name)]));
  for (let k = 0; k < equity.length; k++) if (!column("reserve in equity")[k].eq(equity[k])) return `the reserve of period ${k + 1} is ${column("reserve in equity")[k]}, not ${equity[k]}`;
  // The entries on accounts of their own: the hedge and the item end at all their changes, and the profit and the reserve too.
  const end = new Map(), book = (name, x) => end.set(name, (end.get(name) ?? NIL).add(x));
  for (const [, debit, credit, amount] of both.rows) { if (cell(amount).sign <= 0) return `an entry of ${amount}`; book(debit, cell(amount)); book(credit, cell(amount).neg()); }
  for (const [account, name, turn] of [["hedge", "hedge", 1], ...(kind === "fair" ? [["item", "item", 1]] : []), ["profit", "into the profit", -1], ["reserve in equity", "into equity", -1]]) if (!(end.get(account) ?? NIL).eq(sum(column(name)).mul(turn))) return `the account ${account} ends at ${end.get(account)}`;
  return "";
}

for (let i = 0; i < 160; i++) {
  const { round, r } = deskRound(), terms = termsOf(), book = deskPlus(6), fees = maybeGiven(deskMoney(3), 50), test_percent = maybeGiven(t.one(["5", "10", "0", "100"]), 25);
  if (t.chance(25)) { const paid = Q(book).mul(Q(t.pick(80, 120), 100n)).round(2); asksFor("loan_modification", { book, paid, fees, round }, { value: Q(book).sub(paid).sub(nought(fees)), exact: toTheUnit }); continue; }
  const n = lotsOf(), rate = deskPeriodRate(terms.percent, terms.split, terms.every), each = Q(book).div(worthToday(Array(n).fill("1"), rate, "end")).mul(Q(t.pick(75, 125), 100n)).add("0.01").round(2), payments = Array(n).fill(each), market = t.decimal(0, 20, 1);
  const old = r(worthToday(payments, rate, "end")), apart = old.add(nought(fees)).sub(book).abs(), gone = apart.mul(100).cmp(Q(book).mul(test_percent ?? 10)) >= 0;
  const now = r(worthToday(payments, deskPeriodRate(market, terms.split, terms.every), "end")), gain = gone ? Q(book).sub(now).sub(nought(fees)) : Q(book).sub(old);
  asksFor("loan_modification", { book, new_payments: listed(payments), percent: terms.percent, split: terms.split, market_percent: gone || t.chance(50) ? market : undefined, fees, test_percent, every: terms.every, round }, { value: gain, exact: toTheUnit, test: (reply) => hasAll(reply, { "the new book value": gone ? now : old.sub(nought(fees)) }) });
}
t.refuses("loan_modification", { book: "100", new_payments: "50", percent: "5", split: "divided" }, /market_percent/);
t.refuses("loan_modification", { book: "100" }, /paid|new_payments/);
t.refuses("loan_modification", { book: "0", paid: "5" }, /above 0|book/);

for (let i = 0; i < 150; i++) {
  const { round, r } = deskRound(), fee = deskMoney(6), periods = t.one([1, 3, 12, 1200]), done = t.one([0, periods, t.pick(0, periods)]), expected_loss = maybeGiven(deskMoney(5)), left = Q(fee).sub(r(Q(fee).mul(done).div(periods)));
  asksFor("financial_guarantee", { fee, periods: String(periods), done: String(done), expected_loss, round }, { value: left.max(nought(expected_loss)), exact: toTheUnit, test: (reply) => hasAll(reply, { income: Q(fee).sub(left), more: nought(expected_loss).sub(left).max(0) }) });
}
t.refuses("financial_guarantee", { fee: "5", periods: "3", done: "4" }, /done|3|over/);

for (let i = 0; i < 180; i++) {
  const { round, r } = deskRound(), by = t.one(["average", "fifo"]), moves = []; let piles = [], gain = NIL, income = NIL;
  const pieces = () => sum(piles.map((p) => p.n)), cost = () => sum(piles.map((p) => p.cost));
  for (let k = 0, n = t.one([1, 3, 8, 20]); k < n; k++) {
    const held = pieces(), what = held.sign ? t.one(["buy", "buy", "bonus", "sell", "sell", "income", "back"]) : t.one(["buy", "buy", "buy", "bonus"]);
    if (what === "buy") { const n = deskPlus(4), x = deskMoney(6), interest = t.chance(20) ? deskMoney(3) : null; moves.push([what, n, x, interest]); piles.push({ n: Q(n), cost: Q(x) }); income = income.sub(interest ?? 0); }
    else if (what === "bonus") { const n = deskPlus(3); moves.push([what, n]); piles.push({ n: Q(n), cost: NIL }); }
    else if (what === "income") { const x = deskMoney(4); moves.push([what, null, x]); income = income.add(x); }
    else if (what === "back") {
      const x = cost().max(0).mul(Q(t.pick(0, 10), 10n)).round(2, "down"); moves.push([what, null, x]);
      const all = cost(); let left = x;
      // Pieces that came for nothing have no cost that could come back.
      const last = piles.findLastIndex((p) => p.cost.sign > 0);
      if (all.sign) piles.forEach((p, j) => { p.back = j === last ? left : r(x.mul(p.cost).div(all)); left = left.sub(p.back); });
      // None gives more than it cost: what one cannot give comes off those before it, the nearest one first.
      let open = NIL;
      if (all.sign) for (const p of piles) { const can = p.back.max(0).min(p.cost); open = open.add(p.back).sub(can); p.back = can; }
      if (all.sign) for (const p of [...piles].reverse()) { const now = p.back.add(open).max(0).min(p.cost); open = open.sub(now).add(p.back); p.cost = p.cost.sub(now); }
    } else {
      const n = t.chance(20) ? held : held.mul(Q(t.pick(1, 19), 20n)).round(3, "up").min(held), x = deskMoney(6), interest = t.chance(20) ? deskMoney(3) : null; moves.push([what, n, x, interest]); income = income.add(interest ?? 0);
      let taken = NIL;
      if (by === "average") { const all = cost(); taken = n.eq(held) ? all : r(all.mul(n).div(held)).min(all); piles = n.eq(held) ? [] : [{ n: held.sub(n), cost: all.sub(taken) }]; }
      else { let want = n; while (want.sign) { const p = piles[0], now = want.min(p.n), c = now.eq(p.n) ? p.cost : r(p.cost.mul(now).div(p.n)).min(p.cost); taken = taken.add(c); p.cost = p.cost.sub(c); p.n = p.n.sub(now); want = want.sub(now); if (!p.n.sign) piles.shift(); } }
      gain = gain.add(x).sub(taken);
    }
  }
  const worth = maybeGiven(deskMoney(5), 30), money = { buy: -1, sell: 1, back: 1, income: 1, bonus: 0 };
  // All the money that came in and went out is explained: cost of what is left, gain and income.
  const flow = sum(moves.map(([w, , x]) => nought(x).mul(money[w]))).add(sum(moves.map(([w, , , x]) => nought(x).mul(w === "buy" ? -1 : 1))));
  if (!flow.add(cost()).eq(gain.add(income))) throw new Error("the money of this proof does not add up");
  asksFor("investment_accounts", { moves: deskRows(moves), by, worth, round }, { value: cost(), exact: toTheUnit, test: (reply) => hasAll(reply, { gain, income }) });
}
t.refuses("investment_accounts", { moves: "buy=10=100;sell=11=5", by: "fifo" }, /10|pieces|held/);
t.refuses("investment_accounts", { moves: "buy=10=100;back==101", by: "fifo" }, /cost/);
t.refuses("investment_accounts", { moves: "buy=10", by: "fifo" }, /amount/);

for (let i = 0; i < 180; i++) {
  const { round, r } = deskRound(), quantity = maybeGiven(deskPlus(4), 75), known = t.chance(50), sources = Array.from({ length: t.one([1, 2, 3, 8]) }, (_, k) => [`Market ${k + 1}`, t.one(["1", "2", "3"]), t.decimal(0, 100, t.one([0, 2])), t.chance(60) ? t.decimal(0, 9, 1) : null, t.chance(60) ? t.decimal(0, 9, 1) : null, known || t.chance(40) ? String(t.pick(0, 5) * 100) : null]);
  const best = Math.min(...sources.map((x) => Number(x[1]))), pool = sources.filter((x) => Number(x[1]) === best), net = (x, costs) => Q(x[2]).sub(nought(x[3])).sub(costs ? nought(x[4]) : 0);
  for (const x of sources) if (net(x, false).sign < 0) x[3] = x[2];
  let chosen = pool[0];
  const volumes = pool.every((x) => x[5] !== null);
  for (const x of pool) if (volumes ? Q(x[5]).gt(chosen[5]) : net(x, true).gt(net(chosen, true))) chosen = x;
  asksFor("fair_value_level", { sources: deskRows(sources), quantity, round }, { value: r(net(chosen, false).mul(quantity ?? 1)), exact: toTheUnit });
}
// IFRS 13, illustrative example 6: two active markets. The most advantageous one gives 23, and as principal market A gives 24.
t.check("fair_value_level", { sources: "A=1=26=2=3;B=1=25=2=1" }, { value: Q(23), exact: toTheUnit });
t.check("fair_value_level", { sources: "A=1=26=2=3=900;B=1=25=2=1=100" }, { value: Q(24), exact: toTheUnit });
t.refuses("fair_value_level", { sources: "A=4=26" }, /4|level/);
t.refuses("fair_value_level", { sources: "A=1=5=6" }, /transport/);
t.refuses("fair_value_level", { sources: "A=1=-26" }, /below 0/);
t.end();
