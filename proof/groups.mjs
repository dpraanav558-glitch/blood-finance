// Claim: purchases of companies, goodwill, outside owners, deals inside a group, associates, joint ventures, mergers, chains and
// rings of companies, and the accounts of a whole group are right to the last digit, and every balance sheet balances.
//
// How the right values are worked out, with exact fractions only, from IFRS 3, 10 and 11 and IAS 28:
//   goodwill     as the owners' part less their part of the net assets; the entry of the purchase must balance.
//   deals inside a small trade is made up first: what each company bought, sold on and still has. The sales and costs of the
//                group are then those with outsiders, at the first cost, and the library has to find them again.
//   associates   one running number, which may be below 0. What the books show is never below 0, and the rest is noted.
//   chains       every way from the parent down to a company is multiplied out, and the ways are added.
//   rings        the equations are solved with fractions, and what comes out is put back into them.
//   group        the closing accounts of all companies go into one ledger. The eliminations are posted by hand, each entry with
//                debits equal to credits. Then the equity of the owners is worked out forward, from what each subsidiary earned
//                since its purchase, and it must be what the ledger has.
//
//   node proof/groups.mjs             the same cases for everybody
//   node proof/groups.mjs 7           other cases
//   node proof/groups.mjs --spoil     changes every 50th reply, and must find all of these
import { proof, Q, sum } from "./kit.mjs";

const t = proof("groups");
const NONE = Q(0), WHOLE_SHARE = Q(100);
const ROUNDINGS = [["2", 2, "half-up"], ["0", 0, "half-up"], ["2 half even", 2, "half-even"], ["2 half down", 2, "half-down"], ["2 down", 2, "down"], ["0 up", 0, "up"], ["3", 3, "half-up"], ["1 half even", 1, "half-even"]];
/** A way of rounding, as the library is told and as a function. Mostly the usual one, which is left out. */
const groupRound = () => { if (t.chance(45)) return { round: undefined, r: (x) => x.round(2) }; const [round, places, how] = t.one(ROUNDINGS); return { round, r: (x) => x.round(places, how) }; };
/** An amount from 0: smallGroup ones, large ones, round ones and ones with cents. */
const groupMoney = (most = 9) => { if (t.chance(6)) return "0"; const size = 10 ** t.pick(1, most); return t.decimal(0, size, t.one([0, 0, 2, 2, 3])); };
const groupSigned = (most = 9) => { const x = groupMoney(most); return t.chance(30) && x !== "0" ? `-${x}` : x; };
const groupPlus = (most) => { for (;;) { const x = groupMoney(most); if (Q(x).sign) return x; } };
/** A percentage above 0. */
const groupPart = (most = 100) => { if (most === 100 && t.chance(12)) return "100"; for (;;) { const x = t.decimal(0, most, t.one([0, 0, 0, 1, 2])); if (Q(x).sign) return x; } };
const rowsText = (rows) => rows.map((r) => r.map((x) => (x === undefined || x === null ? "" : String(x))).join("=").replace(/=+$/, "")).join(";");
const COMPANIES = ["North", "South", "East & Co", "Zoë", "B 2", "River", "Hill", "Lake", "Stone", "Field", "Wood", "Sand"];
const someNames = (n) => { const pool = [...COMPANIES], out = []; while (out.length < n) out.push(pool.splice(t.pick(0, pool.length - 1), 1)[0]); return out; };
const groupOptional = (x, chance = 60) => (t.chance(chance) ? x : undefined);
const groupOr0 = (x) => Q(x ?? 0);
const toTheCent = true;
/** Lines that are always rounded up or down cannot be typed in again to half a unit, so their formulas are left out. */
const asksGroup = (name, inputs, right) => t.check(name, inputs, { lines: !/^\d (up|down)$/.test(inputs.round ?? ""), ...right });

// Buying a company -------------------------------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const { round, r } = groupRound();
  const inputs = { cash: groupMoney(), shares: groupOptional(groupMoney(6)), share_price: groupOptional(groupMoney(4)), later: groupOptional(groupMoney()), later_percent: groupOptional(t.decimal(0, t.one([3, 20, 1000]), 2)), later_years: groupOptional(String(t.one([0, 1, 2, 5, 30, t.pick(0, 200)]))), earn_out: groupOptional(groupMoney()), other: groupOptional(groupMoney()), costs: groupOptional(groupMoney()), round };
  // Each year back, one after the other.
  let today = groupOr0(inputs.later);
  for (let y = 0; y < Number(inputs.later_years ?? 0); y++) today = today.div(Q(1).add(groupOr0(inputs.later_percent).div(100)));
  const shares = r(groupOr0(inputs.shares).mul(groupOr0(inputs.share_price)));
  today = r(today);
  asksGroup("purchase_price", inputs, { value: sum([Q(inputs.cash), shares, today, groupOr0(inputs.earn_out), groupOr0(inputs.other)]), exact: toTheCent, steps: { "own shares": shares, "later payment today": today } });
}
// With costs the price stays the same.
for (let i = 0; i < 20; i++) { const cash = groupMoney(); asksGroup("purchase_price", { cash, costs: groupPlus() }, { value: Q(cash), exact: toTheCent }); }
t.refuses("purchase_price", { cash: "-1" }, /cash/);
t.refuses("purchase_price", { cash: "1", later: "5", later_years: "201" }, /200/);
t.refuses("purchase_price", { cash: "1", later: "5", later_percent: "-1", later_years: "1" });

for (let i = 0; i < 150; i++) {
  const { round, r } = groupRound(), n = t.one([1, 2, 3, 5, 12]);
  const items = Array.from({ length: n }, (_, k) => [`Item ${k + 1}`, groupSigned(), t.chance(8) ? null : groupSigned()]).map(([a, b, c]) => [a, b, c ?? b]);
  const price = groupMoney(), others_value = groupOptional(groupMoney(), 40), tax_percent = groupOptional(t.decimal(0, t.one([30, 100]), 2));
  const tax = r(sum(items.map(([, b, f]) => Q(f).sub(b))).percent(groupOr0(tax_percent)));
  // The entry of the purchase: what is taken over, less the tax, against the money and the outside owners. Goodwill fills it up.
  const debit = sum(items.map(([, , f]) => Q(f)).filter((x) => x.sign > 0)).add(tax.neg().max(0)), credit = sum(items.map(([, , f]) => Q(f).neg()).filter((x) => x.sign > 0)).add(tax.max(0)).add(price).add(groupOr0(others_value));
  const book = sum(items.map(([, b]) => Q(b))), net = sum(items.map(([, , f]) => Q(f))).sub(tax), cells = { "Values / net assets / fair value": net, "Values / net assets / in its books": book };
  for (const [a, b, f] of items) cells[`Values / ${a} / difference`] = Q(f).sub(b);
  if (tax.sign) cells["Values / deferred tax / fair value"] = tax.neg();
  asksGroup("fair_value_allocation", { price, items: rowsText(items), others_value, tax_percent, round }, { value: credit.sub(debit), exact: toTheCent, steps: { "net assets": net }, cells });
}
t.refuses("fair_value_allocation", { price: "1", items: "" }, /items/);
t.refuses("fair_value_allocation", { price: "1", items: "A=1=2;A=2=3" }, /A/);
t.refuses("fair_value_allocation", { price: "1", items: "A=1=2", tax_percent: "101" }, /100/);
t.refuses("fair_value_allocation", { price: "1", items: Array.from({ length: 201 }, (_, i) => `I${i}=1=1`).join(";") }, /200/);

for (let i = 0; i < 200; i++) {
  const { round, r } = groupRound(), owned = groupPart(), full = owned !== "100" && t.chance(40);
  const price = groupMoney(), net = groupSigned(), old = groupOptional(groupMoney(), 40), others_value = full ? groupMoney() : undefined;
  const others = full ? Q(others_value) : r(Q(net).mul(WHOLE_SHARE.sub(owned)).div(100));
  // Second way: what the buyer has given less its own part of the net assets, and with full goodwill also that of the others.
  const mine = Q(price).add(groupOr0(old)).sub(Q(net).sub(others));
  const reply = asksGroup("goodwill", { price, net_assets: net, owned_percent: groupOptional(owned, owned === "100" ? 50 : 100), others_value, old_share: old, round }, { value: mine, exact: toTheCent, steps: { goodwill: mine } });
  // The same company as a list with one item, and as a cheap purchase the other way round.
  if (reply) {
    asksGroup("fair_value_allocation", { price: Q(price).add(groupOr0(old)).text(), items: rowsText([["All", net, net]]), others_value: others.sign < 0 ? undefined : others.text(), tax_percent: "0", round }, others.sign < 0 ? { value: mine.sub(others), exact: toTheCent } : { value: mine, exact: toTheCent });
    if (others.sign >= 0) asksGroup("bargain_purchase", { price, net_assets: net, others: others.text(), old_share: old }, { value: mine.neg().max(0), exact: toTheCent });
  }
}
t.refuses("goodwill", { price: "1", net_assets: "1", owned_percent: "100", others_value: "5" }, /others_value|owned_percent/);
t.refuses("goodwill", { price: "1", net_assets: "1", owned_percent: "0" }, /above 0%/);
t.refuses("goodwill", { price: "1", net_assets: "1", owned_percent: "101" }, /100/);
t.refuses("goodwill", { price: "-1", net_assets: "1" }, /price/);

for (let i = 0; i < 150; i++) {
  const price = groupMoney(7), net_assets = groupSigned(8), others = groupOptional(groupMoney(6), 50), old_share = groupOptional(groupMoney(6), 30);
  const corrections = t.chance(50) ? Array.from({ length: t.pick(1, 5) }, (_, k) => [`Point ${k + 1}`, groupSigned(6)]) : undefined;
  const net = Q(net_assets).add(sum((corrections ?? []).map((x) => Q(x[1])))), given = Q(price).add(groupOr0(others)).add(groupOr0(old_share));
  asksGroup("bargain_purchase", { price, net_assets, others, old_share, corrections: corrections && rowsText(corrections) }, { value: net.gt(given) ? net.sub(given) : NONE, exact: toTheCent });
}
// IFRS 3, illustrative example 6 (IE45 to IE49): 80% for 150, net assets 200, the outside owners 42, a gain of 8.
asksGroup("bargain_purchase", { price: "150", net_assets: "200", others: "42" }, { value: Q(8), exact: toTheCent });
asksGroup("goodwill", { price: "150", net_assets: "200", owned_percent: "80", others_value: "42" }, { value: Q(-8), exact: toTheCent });
t.refuses("bargain_purchase", { price: "1", net_assets: "5", others: "-1" }, /outside owners must not be below 0/);

for (let i = 0; i < 180; i++) {
  const { round, r } = groupRound();
  const old_percent = groupPart(99), new_percent = t.chance(15) ? WHOLE_SHARE.sub(old_percent).text() : (() => { for (;;) { const x = groupPart(99); if (Q(x).add(old_percent).cmp(100) <= 0) return x; if (Q(old_percent).cmp(98) > 0) return WHOLE_SHARE.sub(old_percent).text(); } })();
  const rest = WHOLE_SHARE.sub(old_percent).sub(new_percent), full = rest.sign > 0 && t.chance(40);
  const old_book = groupMoney(7), old_fair = groupMoney(7), price = groupMoney(8), net = groupSigned(8), recycled = groupOptional(groupSigned(5), 30), others_value = full ? groupMoney(7) : undefined;
  const others = full ? Q(others_value) : r(Q(net).mul(rest).div(100));
  const gain = Q(old_fair).sub(old_book).add(groupOr0(recycled));
  const inputs = { old_percent, old_book, old_fair, new_percent, price, net_assets: net, others_value, recycled, round };
  // Two steps: the old shares are sold at their fair value, and then all of the shares are bought together.
  const right = Q(price).add(old_fair).add(others).sub(net);
  if (asksGroup("step_acquisition", inputs, { value: right, exact: toTheCent, steps: { "gain on the old shares": gain, "owned now": WHOLE_SHARE.sub(rest), ...(rest.sign ? { "share of the outside owners": others } : {}) } }))
    asksGroup("goodwill", { price, net_assets: net, owned_percent: WHOLE_SHARE.sub(rest).text(), others_value, old_share: old_fair, round }, { value: right, exact: toTheCent });
}
t.refuses("step_acquisition", { old_percent: "60", old_book: "1", old_fair: "1", new_percent: "41", price: "1", net_assets: "1" }, /100/);
t.refuses("step_acquisition", { old_percent: "0", old_book: "1", old_fair: "1", new_percent: "41", price: "1", net_assets: "1" }, /old_percent|above 0/);
t.refuses("step_acquisition", { old_percent: "60", old_book: "1", old_fair: "1", new_percent: "40", price: "1", net_assets: "1", others_value: "3" }, /others_value|outside/);

for (let i = 0; i < 150; i++) {
  const x = { price: groupMoney(8), net_assets: groupSigned(8), goodwill: groupOptional(groupMoney(7)), others: groupOptional(groupSigned(7)), kept_value: groupOptional(groupMoney(7)), recycled: groupOptional(groupSigned(6)) };
  // The entry: money and kept shares in, the outside owners out, the net assets and the goodwill out. The gain fills it up.
  const debit = Q(x.price).add(groupOr0(x.kept_value)).add(groupOr0(x.others)), credit = Q(x.net_assets).add(groupOr0(x.goodwill));
  asksGroup("part_disposal", x, { value: debit.sub(credit).add(groupOr0(x.recycled)), exact: toTheCent, steps: { gain: debit.sub(credit).add(groupOr0(x.recycled)) } });
}
t.refuses("part_disposal", { price: "1", net_assets: "1", goodwill: "-1" }, /goodwill/);

for (let i = 0; i < 180; i++) {
  const { round, r } = groupRound(), price = groupMoney(7), up = t.chance(50);
  let a = groupPart(), b = groupPart(); while (a === b) b = groupPart();
  const [before, after] = (up ? Q(a).lt(b) : Q(b).lt(a)) ? [a, b] : [b, a];
  const others = before === "100" ? undefined : groupMoney(7), net_assets = up ? undefined : groupPlus(8);
  // The owners and the outside owners share one pot. The money goes into it or out of it, and the outside part moves.
  const moved = up ? r(Q(others).mul(Q(after).sub(before)).div(WHOLE_SHARE.sub(before))) : r(Q(net_assets).mul(Q(before).sub(after)).div(100));
  const outside = up ? Q(others).sub(moved) : groupOr0(others).add(moved), pot = up ? Q(price).neg() : Q(price);
  asksGroup("ownership_change", { before_percent: before, after_percent: after, price, others, net_assets, round }, { value: pot.sub(outside.sub(groupOr0(others))), exact: toTheCent, steps: { "share of the outside owners afterwards": outside } });
}
t.refuses("ownership_change", { before_percent: "80", after_percent: "80", price: "1", others: "1" }, /same before/);
t.refuses("ownership_change", { before_percent: "80", after_percent: "70", price: "1", others: "1" }, /net_assets/);

for (let i = 0; i < 150; i++) {
  const { round, r } = groupRound(), P = groupPlus(7), N = groupPlus(7), T = groupPlus(7), target_price = groupPlus(4), net = groupSigned(8);
  // The owners of the target hold N of P + N. With k own shares given to the others, T of T + k must be the same part.
  const held = Q(N).div(Q(P).add(N)), k = Q(T).div(held).sub(T), price = r(k.mul(target_price));
  asksGroup("reverse_acquisition", { parent_shares: P, new_shares: N, target_shares: T, target_price, net_assets: net, round }, { value: price.sub(net), exact: toTheCent, steps: { "owners of the target hold": held.mul(100), "shares it would have given": k, price } });
}
// IFRS 3, illustrative example 5 (IE1 to IE5): 100 shares, 150 new ones, 60 shares at 40: 40 shares, a price of 1600.
asksGroup("reverse_acquisition", { parent_shares: "100", new_shares: "150", target_shares: "60", target_price: "40", net_assets: "1300" }, { value: Q(300), exact: toTheCent, steps: { price: Q(1600), "owners of the target hold": Q(60) } });
t.refuses("reverse_acquisition", { parent_shares: "0", new_shares: "150", target_shares: "60", target_price: "40", net_assets: "1300" }, /parent_shares|above 0/);

// Outside owners and deals inside ----------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const { round, r } = groupRound(), owned = t.chance(5) ? "0" : groupPart(), opening = groupSigned(), profit = groupSigned(), corrections = groupOptional(groupSigned(6)), other_income = groupOptional(groupSigned(7), 40), dividends = groupOptional(groupMoney(6));
  const whole = Q(profit).add(groupOr0(corrections)), rest = Q(1).sub(Q(owned).div(100)), their = (x) => r(whole.eq(x) ? x.mul(rest) : x.mul(rest));
  const right = Q(opening).add(their(whole)).add(their(groupOr0(other_income))).sub(their(groupOr0(dividends)));
  asksGroup("minority_interest", { owned_percent: owned, opening, profit, corrections, other_income, dividends, round }, { value: right, exact: toTheCent, steps: { "their part of the profit": their(whole) } });
}
t.refuses("minority_interest", { owned_percent: "101", opening: "1", profit: "1" }, /100/);
t.refuses("minority_interest", { owned_percent: "80", opening: "1", profit: "1", dividends: "-1" }, /dividends/);

/** A smallGroup trade between companies. Gives the rows for the library, and the truth as an outsider sees it. */
function trade(names, count) {
  const firms = new Map(names.map((n) => [n, { sales: NONE, costs: NONE, receivables: Q(groupMoney(6)), payables: Q(groupMoney(6)) }]));
  const truth = { sales: NONE, costs: NONE, receivables: sum([...firms.values()].map((f) => f.receivables)), payables: sum([...firms.values()].map((f) => f.payables)) };
  for (const f of firms.values()) { const s = Q(groupMoney(7)), c = Q(groupMoney(7)); f.sales = s; f.costs = c; truth.sales = truth.sales.add(s); truth.costs = truth.costs.add(c); }
  const deals = [];
  for (let d = 0; d < count; d++) {
    const from = t.one(names), to = t.one(names.filter((n) => n !== from)), price = Q(groupMoney(6)), share = Q(t.pick(0, 20), 20n), made = price.mul(share);
    // The buyer had goods from the same seller at the start, and has some at the end. Each lot has the seller's profit inside.
    const early = Q(groupMoney(5)), earlyProfit = early.mul(Q(t.pick(0, 10), 20n)), kept = t.chance(30) ? NONE : Q(t.pick(0, 20), 20n);
    const later = price.mul(kept), laterProfit = made.mul(kept), unpaid = price.mul(Q(t.pick(0, 4), 4n));
    const A = firms.get(from), B = firms.get(to);
    A.sales = A.sales.add(price); A.costs = A.costs.add(price.sub(made)); A.receivables = A.receivables.add(unpaid);
    B.costs = B.costs.add(early).add(price).sub(later); B.payables = B.payables.add(unpaid);
    // What the group itself paid for the goods that left it this year.
    truth.costs = truth.costs.add(early.sub(earlyProfit)).add(price.sub(made)).sub(later.sub(laterProfit));
    deals.push({ from, to, price, unpaid, laterProfit, earlyProfit });
  }
  for (const f of firms.values()) truth.sales = truth.sales.add(NONE);
  return { firms, deals, truth };
}
for (let i = 0; i < 150; i++) {
  const names = someNames(t.pick(2, 6)), { firms, deals, truth } = trade(names, t.pick(1, 8));
  const outside = truth.sales;
  const inputs = { companies: rowsText(names.map((n) => { const f = firms.get(n); return [n, f.sales, f.costs, f.receivables, f.payables]; })), inside: rowsText(deals.map((d) => [d.from, d.to, d.price, d.unpaid, d.laterProfit, d.earlyProfit])) };
  const cells = { "Group / sales / group": outside, "Group / costs / group": truth.costs, "Group / gross profit / group": outside.sub(truth.costs), "Group / receivables / group": truth.receivables, "Group / payables / group": truth.payables };
  for (const n of names) { const f = firms.get(n); cells[`Group / sales / ${n}`] = f.sales; cells[`Group / gross profit / ${n}`] = f.sales.sub(f.costs); }
  asksGroup("intragroup_removal", inputs, { value: outside, exact: toTheCent, cells });
}
t.refuses("intragroup_removal", { companies: "A=10=5;B=5=2", inside: "A=B=11" }, /A/);
t.refuses("intragroup_removal", { companies: "A=10=5=1=1;B=5=2=1=1", inside: "A=B=5=2" }, /A|receivables/);
t.refuses("intragroup_removal", { companies: "A=10=5;B=5=2", inside: "A=C=1" }, /C/);
t.refuses("intragroup_removal", { companies: "A=10=5;B=5=2", inside: "A=A=1" }, /A/);
t.refuses("intragroup_removal", { companies: "A=10=5;A=5=2", inside: "A=A=1" }, /A/);

for (let i = 0; i < 180; i++) {
  const { round, r } = groupRound(), of = t.one(["price", "cost"]), percent = t.decimal(0, of === "price" ? 100 : t.one([50, 1000]), t.one([0, 1, 2]));
  const in_stock = groupMoney(7), opening_stock = groupOptional(groupMoney(7)), seller = t.one(["parent", "subsidiary", undefined]), owned = groupOptional(t.decimal(0, 100, 1), 70), tax = groupOptional(t.decimal(0, 100, 1), 50);
  // The cost of the goods for the seller first; what is above it is the profit.
  const inside = (x) => r(x.sub(of === "price" ? x.mul(WHOLE_SHARE.sub(percent)).div(100) : x.div(Q(1).add(Q(percent).div(100)))));
  const end = inside(Q(in_stock)), start = inside(groupOr0(opening_stock)), change = end.sub(start), outside = seller === "subsidiary" ? r(change.mul(WHOLE_SHARE.sub(owned ?? 100)).div(100)) : NONE;
  asksGroup("unrealised_profit", { in_stock, percent, of, seller, owned_percent: owned, opening_stock, tax_percent: tax, round }, { value: end, exact: toTheCent, steps: { "profit at the start": start, "the profit of the group is smaller by": change, "outside owners bear": outside, "owners of the parent bear": change.sub(outside), "deferred tax at the end": r(end.percent(groupOr0(tax))) } });
}
t.refuses("unrealised_profit", { in_stock: "1", percent: "101", of: "price" }, /100/);
t.refuses("unrealised_profit", { in_stock: "1", percent: "1001", of: "cost" }, /1000/);
t.refuses("unrealised_profit", { in_stock: "-1", percent: "10", of: "cost" }, /goods at the end must not be below 0/);

// Associates and joint ventures ------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const { round, r } = groupRound(), cost = groupMoney(6), percent = groupPart(), net = groupSigned(7), his = (x) => r(Q(x).percent(percent));
  const n = t.one([1, 2, 4, 8, 20]), rows = [], cells = {}, start = Q(cost).max(his(net));
  let run = start; // may be below 0: then it is a loss that is only noted
  for (let y = 0; y < n; y++) {
    const name = String(2000 + y), before = run.max(0), profit = groupSigned(t.one([5, 7])), other = t.chance(40) ? groupSigned(5) : null, paid = t.chance(60) ? groupMoney(5) : null;
    run = run.add(his(profit)).add(his(other ?? 0));
    const dividends = his(paid ?? 0), taken = dividends.min(run.max(0));
    run = run.sub(taken);
    const impairment = t.chance(20) && run.sign > 0 ? run.mul(Q(t.pick(0, 4), 4n)).round(2, "down") : null;
    if (impairment) run = run.sub(impairment);
    rows.push([name, profit, other, paid, impairment]);
    Object.assign(cells, { [`Years / ${name} / at the start`]: before, [`Years / ${name} / at the end`]: run.max(0), [`Years / ${name} / losses noted`]: run.neg().max(0), [`Years / ${name} / dividends as income`]: dividends.sub(taken), [`Years / ${name} / profit`]: his(profit) });
  }
  const steps = { "share of the net assets": his(net) };
  if (Q(cost).lt(his(net))) steps["gain of the first year"] = his(net).sub(cost); else if (Q(cost).gt(his(net))) steps["goodwill inside the cost"] = Q(cost).sub(his(net));
  asksGroup("equity_method", { cost, percent, net_assets: net, years: rowsText(rows), round }, { value: run.max(0), exact: toTheCent, cells, steps });
}
t.refuses("equity_method", { cost: "100", percent: "30", net_assets: "100", years: "1=0===101" }, /impairment/);
t.refuses("equity_method", { cost: "100", percent: "0", net_assets: "100", years: "1=5" }, /above 0%/);
t.refuses("equity_method", { cost: "100", percent: "30", net_assets: "100", years: "1=0==-1" }, /dividends/);

for (let i = 0; i < 180; i++) {
  const { round, r } = groupRound(), percent = groupPart(99), cash = groupMoney(7), profit = groupSigned(7), dividends = groupOptional(groupMoney(6)), asset_book = groupOptional(groupMoney(7), 75), asset_fair = groupOptional(groupMoney(7), 75), life = groupOptional(String(t.one([0, 1, 3, 10, 200])), 70);
  const mine = (x) => r(Q(x).percent(percent)), gain = groupOr0(asset_fair).sub(groupOr0(asset_book)), held = gain.sign > 0 ? mine(gain) : NONE, years = Number(life ?? 0);
  // The venture at its fair values, less the profit with oneself that is still in it at the end of the year.
  const now = years ? r(held.div(years)) : NONE, right = Q(cash).add(groupOr0(asset_fair)).add(mine(profit)).sub(mine(dividends ?? 0)).sub(held.sub(now));
  asksGroup("joint_venture", { percent, cash, profit, dividends, asset_book, asset_fair, life, round }, { value: right.max(0), exact: toTheCent, steps: { "gain on the asset": gain, "on the first day": Q(cash).add(groupOr0(asset_fair)).sub(held), ...(gain.sign > 0 ? { "own part of the gain": held, "gain that counts on the first day": gain.sub(held) } : {}) } });
}
t.refuses("joint_venture", { percent: "100", cash: "1", profit: "1" }, /below 100%/);
t.refuses("joint_venture", { percent: "50", cash: "1", profit: "1", asset_fair: "5", life: "201" }, /200/);

const SIDES = ["asset", "liability", "equity", "income", "expense"];
for (let i = 0; i < 150; i++) {
  const { round, r } = groupRound(), percent = t.decimal(0, 100, t.one([0, 1, 2])), cells = {}, total = Object.fromEntries(SIDES.map((s) => [s, NONE]));
  const lines = Array.from({ length: t.one([1, 3, 6, 15]) }, (_, k) => [`Line ${k + 1}`, t.one(SIDES), t.chance(85) ? groupSigned(7) : null, t.chance(85) ? groupSigned(7) : null, t.chance(20) ? t.decimal(0, 100, 1) : null]);
  for (const [name, side, own, joint, other] of lines) { const mine = r(groupOr0(joint).percent(other ?? percent)); cells[`Lines / ${name} / part`] = mine; cells[`Lines / ${name} / together`] = groupOr0(own).add(mine); total[side] = total[side].add(groupOr0(own)).add(mine); }
  asksGroup("joint_operation", { percent, lines: rowsText(lines), round }, { value: total.income.sub(total.expense), exact: toTheCent, cells, steps: { assets: total.asset, liabilities: total.liability, equity: total.equity, income: total.income, expenses: total.expense } });
}
t.refuses("joint_operation", { percent: "101", lines: "A=asset=1=1" }, /100/);
t.refuses("joint_operation", { percent: "50", lines: "A=asset=1=1;A=asset=1=1" }, /A/);
t.refuses("joint_operation", { percent: "50", lines: "A=thing=1=1" }, /thing|kind/);

// Mergers ----------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const kinds = ["asset", "liability", "capital", "reserve"], lines = [["Bank", "asset", Q(groupMoney(7)).add(10).text(), groupMoney(6)], ["Debtors", "asset", Q(groupMoney(6)).add(5).text(), Q(groupMoney(6)).add(5).text()], ["Creditors", "liability", Q(groupMoney(6)).add(5).text(), Q(groupMoney(6)).add(5).text()], ["Shares", "capital", groupMoney(6), groupMoney(6)]];
  for (let k = 0, n = t.pick(0, 8); k < n; k++) lines.push([`Line ${k + 1}`, t.one(kinds), t.chance(80) ? groupMoney(6) : null, t.chance(80) ? groupMoney(6) : null]);
  const gap = (at) => sum(lines.map((x) => groupOr0(x[at]).mul(x[1] === "asset" ? 1 : -1)));
  lines.push(["Profits", "reserve", gap(2).text(), gap(3).text()]);
  const new_capital = groupOptional(groupMoney(6)), paid = t.chance(50) ? Q(lines[0][2]).mul(Q(t.pick(0, 10), 10n)).round(2, "down") : null, both = t.chance(50) ? Q(5).mul(Q(t.pick(0, 10), 10n)) : null;
  const old = sum(lines.filter((x) => x[1] === "capital").map((x) => groupOr0(x[3])));
  // What comes together: all that is there, less the money and the debts between the two. What the owners have is what is left.
  const inputs = { lines: rowsText(lines), new_capital, cash: paid ?? undefined, cash_line: paid ? "Bank" : undefined, between: both ?? undefined, receivable_line: both ? "Debtors" : undefined, payable_line: both ? "Creditors" : undefined };
  asksGroup("common_control_merger", inputs, { value: old.sub(groupOr0(new_capital)).sub(paid ?? 0), exact: toTheCent, test: (reply) => mergedRows(reply, lines, { new_capital: groupOr0(new_capital), paid: paid ?? NONE, both: both ?? NONE }) });
}
/** The last column of the table: every line of both companies, and it must balance. */
function mergedRows(reply, lines, { new_capital, paid, both }) {
  const tb = reply.answer.tables[0], at = tb.columns.length - 1, cell = (x) => Q((x || "0").replace(/,/g, "")), found = new Map(tb.rows.map((x) => [x[0], x]));
  for (const [name, side, a, b] of lines) {
    if (side === "capital") continue;
    const want = groupOr0(a).add(groupOr0(b)).sub(name === "Bank" ? paid : name === "Debtors" || name === "Creditors" ? both : 0);
    if (!found.has(name) || !cell(found.get(name)[at]).eq(want)) return `${name} is ${found.get(name)?.[at]}, not ${want}`;
  }
  const mine = sum(lines.filter((x) => x[1] === "capital").map((x) => groupOr0(x[2]))).add(new_capital), known = new Set(lines.map((x) => x[0]));
  const capital = sum(tb.rows.filter((x) => lines.some((l) => l[0] === x[0] && l[1] === "capital") || (!known.has(x[0]) && /new|capital/i.test(x[0]) && !/reserve/i.test(x[0]))).map((x) => cell(x[at])));
  return capital.eq(mine) ? "" : `the capital is ${capital}, not ${mine}`;
}
t.refuses("common_control_merger", { lines: "A=asset=5=5;C=capital=4=5" }, /balance/);
t.refuses("common_control_merger", { lines: "A=asset=5=5;C=capital=5=5", cash: "1" }, /cash_line/);
t.refuses("common_control_merger", { lines: "A=asset=5=5;C=capital=5=5", cash: "1", cash_line: "C" }, /C|asset/);
t.refuses("common_control_merger", { lines: "A=asset=5=5;C=capital=5=5", between: "1", receivable_line: "A" }, /payable_line/);

for (let i = 0; i < 150; i++) {
  const names = someNames(t.pick(1, 7)), face = groupPlus(2), share_price = Q(face).add(groupMoney(3)).text(), cells = {};
  let all = NONE;
  const rows = names.map((name) => {
    const value = Q(groupPlus(8)), net = Q(groupSigned(8)), shares = t.pick(1, 100000), paid = t.chance(50) ? value.mul(Q(t.pick(0, 10), 10n)) : NONE;
    // Whole shares, as many as fit into the value; the rest is money.
    const given = value.sub(paid).div(share_price).floor(), money = value.sub(given.mul(share_price));
    if (!money.sub(paid).lt(share_price)) throw new Error("more than one share is left over");
    all = all.add(given);
    Object.assign(cells, { [`${name}`]: [given, given.div(shares), money, given.mul(face), given.mul(Q(share_price).sub(face)), net, value.sub(net)] });
    return [name, value, net, String(shares), paid.sign ? paid : null];
  });
  asksGroup("amalgamation", { companies: rowsText(rows), share_price, face }, { value: all, exact: toTheCent, test: (reply) => mergerRows(reply, cells) });
}
/** Each row must have these numbers, wherever they stand in it. */
function mergerRows(reply, want) {
  const tb = reply.answer.tables[0];
  for (const [name, list] of Object.entries(want)) {
    const row = tb.rows.find((x) => x[0] === name);
    if (!row) return `no row ${name}`;
    const has = row.slice(1).filter((x) => x !== null && /^-?[\d,]+(\.\d+)?$/.test(x)).map((x) => Q(x.replace(/,/g, "")));
    for (const x of list) if (!has.some((y) => y.sub(x).abs().cmp(Q(1n, 10n ** 12n)) <= 0)) return `${name}: ${x.text(12)} is not in ${tb.columns.join(" | ")} = ${row.join(" | ")}`;
  }
  return "";
}
t.refuses("amalgamation", { companies: "A=100=5=10=101", share_price: "20", face: "10" }, /cash/);
t.refuses("amalgamation", { companies: "A=100=5=10", share_price: "20", face: "21" }, /face/);
t.refuses("amalgamation", { companies: "A=0=5=10", share_price: "20", face: "10" }, /above 0/);

for (let i = 0; i < 150; i++) {
  const classes = Array.from({ length: t.pick(1, 5) }, (_, k) => { const face = groupPlus(3); return [`Class ${k + 1}`, String(t.pick(1, 10 ** t.pick(1, 7))), face, Q(face).mul(Q(t.pick(0, 10), 10n))]; });
  const list = (n, word) => Array.from({ length: n }, (_, k) => [`${word} ${k + 1}`, groupMoney(7)]), writeoffs = list(t.pick(1, 6), "Loss"), sources = t.chance(60) ? list(t.pick(1, 4), "Help") : undefined;
  const before = sum(classes.map((x) => Q(x[1]).mul(x[2]))), after = sum(classes.map((x) => Q(x[1]).mul(x[3]))), cells = {};
  for (const x of classes) { cells[x[0]] = [Q(x[1]).mul(x[2]), Q(x[1]).mul(x[3])]; }
  asksGroup("capital_reduction", { classes: rowsText(classes), writeoffs: rowsText(writeoffs), sources: sources && rowsText(sources) }, { value: before.sub(after).add(sum((sources ?? []).map((x) => Q(x[1])))).sub(sum(writeoffs.map((x) => Q(x[1])))), exact: toTheCent, test: (reply) => (reply.answer.tables[0].name === "Shares" ? mergerRows(reply, cells) : "the first table is not Shares") });
}
t.refuses("capital_reduction", { classes: "A=10=5=6", writeoffs: "L=1" }, /face|more/);
t.refuses("capital_reduction", { classes: "A=0=5=4", writeoffs: "L=1" }, /above 0/);

// Chains and rings -------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const { round, r } = groupRound(), n = t.one([1, 2, 3, 6, 12]), names = someNames(Math.min(n, 12)), rows = [], cells = {};
  for (let k = 0; k < n; k++) { const percent = t.chance(5) ? "0" : groupPart(), direct = k && t.chance(40) ? WHOLE_SHARE.sub(percent).mul(Q(t.pick(0, 10), 10n)).round(2, "down") : null; rows.push([names[k], percent, direct, t.chance(75) ? groupSigned(7) : null]); }
  let share;
  rows.forEach(([name, , , profit], k) => {
    // Every way down: it starts at a company that the parent owns directly, and goes on through each link.
    share = sum(Array.from({ length: k + 1 }, (_, from) => rows.slice(from + 1, k + 1).reduce((p, x) => p.mul(x[1]).div(100), from ? groupOr0(rows[from][2]) : Q(rows[0][1]))));
    const outside = r(groupOr0(profit).mul(WHOLE_SHARE.sub(share)).div(100));
    cells[name] = [share, WHOLE_SHARE.sub(share), outside, groupOr0(profit).sub(outside)];
  });
  asksGroup("chain_holding", { companies: rowsText(rows), round }, { value: share, test: (reply) => mergerRows(reply, cells) });
}
t.refuses("chain_holding", { companies: "A=80=5" }, /direct|first/);
t.refuses("chain_holding", { companies: "A=80;B=80=21" }, /100/);

/** Solves the whole profits: own + what comes from the others. undefined when a ring has nobody outside. */
function ringOf(own, held) {
  const n = own.length, m = own.map((x, i) => [...own.map((_, j) => Q(i === j ? 1 : 0).sub(held[i][j].div(100))), x]);
  for (let c = 0; c < n; c++) {
    const at = m.findIndex((row, k) => k >= c && row[c].sign);
    if (at < 0) return undefined;
    [m[c], m[at]] = [m[at], m[c]];
    for (let k = 0; k < n; k++) if (k !== c && m[k][c].sign) { const f = m[k][c].div(m[c][c]); m[k] = m[k].map((x, j) => (j < c ? x : x.sub(f.mul(m[c][j])))); }
  }
  const whole = m.map((row, k) => row[n].div(row[k]));
  whole.forEach((w, i) => { if (!w.eq(own[i].add(sum(held[i].map((p, j) => p.mul(whole[j]).div(100)))))) throw new Error("the equations of this proof are not solved"); });
  return whole;
}
for (let i = 0; i < 150; i++) {
  const { round, r } = groupRound(), n = t.one([2, 2, 3, 4, 6]), names = someNames(n), own = names.map(() => Q(groupSigned(7))), held = names.map(() => names.map(() => NONE)), rows = [];
  for (let j = 0; j < n; j++) { let free = 100; for (let k = 0; k < n; k++) if (k !== j && free > 0 && t.chance(n > 3 ? 40 : 65)) { const p = t.chance(10) ? free : t.pick(1, free); held[k][j] = Q(p); free -= p; rows.push([names[k], names[j], String(p)]); } }
  if (!rows.length) { held[0][1] = Q(50); rows.push([names[0], names[1], "50"]); }
  const inputs = { companies: rowsText(names.map((x, k) => [x, own[k]])), holdings: rowsText(rows), round }, whole = ringOf(own, held);
  if (!whole) { t.refuses("cross_holding", inputs); continue; }
  const settled = (x) => r(x.round(40)), free = names.map((_, j) => WHOLE_SHARE.sub(sum(held.map((row) => row[j])))), outside = whole.map((w, j) => settled(w.mul(free[j]).div(100)));
  // The last one that has outside owners takes what rounding leaves, and a company without any gives nothing to anybody.
  const closes = free.findLastIndex((x) => x.sign > 0), rest = sum(own).sub(sum(outside.filter((_, k) => k !== closes)));
  const cells = Object.fromEntries(names.map((x, k) => [x, [own[k], settled(whole[k]), free[k], k === closes ? rest : outside[k]]]));
  asksGroup("cross_holding", inputs, { value: settled(whole[0]), exact: toTheCent, test: (reply) => mergerRows(reply, cells) });
}
t.refuses("cross_holding", { companies: "A=100;B=60", holdings: "A=B=100;B=A=100" }, /outside|nobody|ring/);
t.refuses("cross_holding", { companies: "A=100;B=60", holdings: "A=A=10" }, /A/);
t.refuses("cross_holding", { companies: "A=100;B=60;C=5", holdings: "A=B=60;C=B=41" }, /100/);

// The accounts of a whole group ------------------------------------------------------------------------------------------
const SIGN = { asset: 1, expense: 1, liability: -1, equity: -1, income: -1 };
/** One ledger for the whole group. Debits are above 0, and every entry must add up to 0. */
class GroupLedger {
  constructor() { this.at = new Map(); }
  add(key, x) { this.at.set(key, this.of(key).add(x)); }
  of(key) { return this.at.get(key) ?? NONE; }
  post(...lines) { if (sum(lines.map((x) => Q(x[1]))).sign) throw new Error(`an entry does not balance: ${lines.map((x) => `${x[0]} ${x[1]}`).join(", ")}`); for (const [key, x] of lines) this.add(key, x); }
}
const LINE_NAMES = { investment_line: "Investments", sales_line: "Sales", cost_line: "Cost of sales", receivable_line: "Receivables", payable_line: "Payables", stock_line: "Stock", dividend_line: "Dividends" };
function groupWorld() {
  const { round, r } = groupRound(), names = someNames(t.pick(2, 5)), [parent, ...daughters] = names, size = 5;
  const own = t.chance(20) ? Object.fromEntries(Object.keys(LINE_NAMES).map((k) => [k, `My ${LINE_NAMES[k].toLowerCase()}`])) : {}, line = { ...LINE_NAMES, ...own };
  const inside = Array.from({ length: t.chance(75) ? t.pick(1, 6) : 0 }, () => { const from = t.one(names), to = t.one(names.filter((x) => x !== from)), sales = Q(groupMoney(4)), some = () => sales.mul(Q(t.pick(0, 8), 20n)).round(2, "down"); return { from, to, sales, unpaid: groupOptional(some(), 60), in_stock: groupOptional(some(), 60), in_opening: groupOptional(some(), 40) }; });
  const all = (test, what) => sum(inside.filter(test).map((d) => groupOr0(d[what])));
  const subs = daughters.map((name) => {
    const percent = groupPart(), equity_then = Q(groupSigned(5)), difference = t.chance(70) ? Q(groupSigned(4)) : null, full = percent !== "100" && t.chance(40), others_value = full ? Q(groupMoney(5)) : null;
    const fair = equity_then.add(difference ?? 0), first = full ? others_value : r(fair.mul(WHOLE_SHARE.sub(percent)).div(100)), cost = fair.sub(first).max(0).mul(Q(t.pick(6, 16), 10n)).add(groupMoney(3)).round(2);
    // A difference below 0 is written off below 0 too.
    const wear = () => (groupOr0(difference).sign && t.chance(60) ? difference.mul(Q(t.pick(0, 10), 20n)).round(2, "down") : null);
    const good = cost.add(first).sub(fair), some = (x, chance) => (x.sign > 0 && t.chance(chance) ? x.mul(Q(t.pick(0, 10), 20n)).round(2, "down") : null);
    return { name, percent, cost, equity_then, difference, others_value, written_before: wear(), written_now: wear(), impaired_before: some(good, 40), impaired_now: some(good, 40), dividends: t.chance(60) ? Q(groupMoney(4)) : null, first, good, full, fair };
  });
  const fromSubs = sum(subs.map((s) => r(groupOr0(s.dividends).percent(s.percent)))), rows = [];
  for (const name of names) {
    const sub = subs.find((s) => s.name === name), mine = [], put = (l, kind, x) => mine.push([name, l, kind, Q(x)]);
    put(line.stock_line, "asset", all((d) => d.to === name, "in_stock").add(groupMoney(size))); put(line.receivable_line, "asset", all((d) => d.from === name, "unpaid").add(groupMoney(size)));
    put(line.payable_line, "liability", all((d) => d.to === name, "unpaid").add(groupMoney(size))); put(line.sales_line, "income", all((d) => d.from === name, "sales").add(groupMoney(size)));
    put(line.cost_line, "expense", sum(inside.map((d) => d.sales)).add(groupMoney(size)));
    if (!sub) { put(line.investment_line, "asset", sum(subs.map((s) => s.cost)).add(t.chance(30) ? groupMoney(4) : 0)); put(line.dividend_line, "income", fromSubs.add(t.chance(30) ? groupMoney(3) : 0)); }
    for (const [l, kind] of [["Plant", "asset"], ["Cash", "asset"], ["Loan", "liability"], ["Other costs", "expense"], ["Interest", "income"], ["Interest", "expense"], ["Capital", "equity"]]) if (t.chance(65)) put(l, kind, t.chance(90) ? groupMoney(size) : groupSigned(size));
    const paid = sub ? groupOr0(sub.dividends) : t.chance(40) ? Q(groupMoney(4)) : NONE;
    if (paid.sign) put("Dividends paid", "equity", paid.neg());
    put("Reserves", "equity", sum(mine.map((x) => x[3].mul(SIGN[x[2]]))));
    rows.push(...mine);
  }
  const inputs = { parent, lines: rowsText(rows), subsidiaries: rowsText(subs.map((s) => [s.name, s.percent, s.cost, s.equity_then, s.difference, s.others_value, s.written_before, s.written_now, s.impaired_before, s.impaired_now, s.dividends])), inside: inside.length ? rowsText(inside.map((d) => [d.from, d.to, d.sales, d.unpaid, d.in_stock, d.in_opening])) : undefined, ...own, round };
  return { inputs, names, parent, subs, inside, rows, line, r, all };
}
/** Posts everything by hand and gives the accounts of the group. */
function groupPosted({ parent, subs, inside, rows, line, r, all }) {
  const book = new GroupLedger(), on = (l, kind) => `${kind}|${l}`, ofCompany = (name, ...kinds) => sum(rows.filter((x) => x[0] === name && kinds.includes(x[2])).map((x) => (x[2] === "expense" ? x[3].neg() : x[3])));
  for (const [name, l, kind, x] of rows) book.add(name !== parent && kind === "equity" ? `equity of ${name}` : on(l, kind), x.mul(SIGN[kind]));
  const each = new Map(); let outsideProfit = NONE, earlierCheck = NONE;
  for (const s of subs) {
    const theirPart = (x) => r(x.mul(WHOLE_SHARE.sub(s.percent)).div(100)), paid = groupOr0(s.dividends), wb = groupOr0(s.written_before), wn = groupOr0(s.written_now), ib = groupOr0(s.impaired_before), now = groupOr0(s.impaired_now), D = groupOr0(s.difference);
    const opening = ofCompany(s.name, "equity").add(paid), own = `equity of ${s.name}`, soldThen = all((d) => d.from === s.name, "in_opening"), soldNow = all((d) => d.from === s.name, "in_stock");
    // The day of the purchase.
    book.post([own, s.equity_then], ["differences", D], ["goodwill", s.good.max(0)], ["earlier", s.good.neg().max(0).neg()], [on(line.investment_line, "asset"), s.cost.neg()], ["others", s.first.neg()]);
    // The years until now, and the part of the outside owners in them.
    book.post([own, opening.sub(s.equity_then)], ["earlier", s.equity_then.sub(opening)]);
    book.post(["earlier", wb], ["differences", wb.neg()]); book.post(["earlier", ib], ["goodwill", ib.neg()]);
    const theirs = theirPart(opening.sub(s.equity_then).sub(wb).sub(soldThen).sub(s.full ? ib : 0));
    book.post(["earlier", theirs], ["others", theirs.neg()]);
    // This year.
    book.post(["written off", wn.add(now)], ["differences", wn.neg()], ["goodwill", now.neg()]);
    const mineOfPaid = r(paid.percent(s.percent));
    book.post([on(line.dividend_line, "income"), mineOfPaid], ["others", paid.sub(mineOfPaid)], [own, paid.neg()]);
    const profit = theirPart(ofCompany(s.name, "income", "expense").sub(wn).sub(soldNow).add(soldThen).sub(s.full ? now : 0));
    book.post(["profit of others", profit], ["others", profit.neg()]);
    outsideProfit = outsideProfit.add(profit);
    each.set(s.name, { goodwill: s.good.max(0).sub(ib).sub(now), others: s.first.add(theirs).add(profit).sub(paid.sub(mineOfPaid)), profit });
    // The second way: what the owners of the parent have earned with this company before this year.
    earlierCheck = earlierCheck.add(opening.sub(s.equity_then).sub(wb).sub(ib).sub(theirs)).add(s.good.neg().max(0));
    if (book.of(own).sign) throw new Error(`the equity of ${s.name} is not gone`);
  }
  for (const d of inside) {
    book.post([on(line.sales_line, "income"), d.sales], [on(line.cost_line, "expense"), d.sales.neg()]);
    book.post([on(line.payable_line, "liability"), groupOr0(d.unpaid)], [on(line.receivable_line, "asset"), groupOr0(d.unpaid).neg()]);
    book.post([on(line.cost_line, "expense"), groupOr0(d.in_stock)], [on(line.stock_line, "asset"), groupOr0(d.in_stock).neg()]);
    book.post(["earlier", groupOr0(d.in_opening)], [on(line.cost_line, "expense"), groupOr0(d.in_opening).neg()]);
    earlierCheck = earlierCheck.sub(groupOr0(d.in_opening));
  }
  if (!book.of("earlier").neg().eq(earlierCheck)) throw new Error("what was earned before is not the same in both ways");
  if (sum([...book.at.values()]).sign) throw new Error("the ledger of the group does not balance");
  const keys = [...new Set(rows.map((x) => on(x[1], x[2])))], ofKind = (...kinds) => sum(keys.filter((k) => kinds.includes(k.split("|")[0])).map((k) => book.of(k)));
  const profit = ofKind("income", "expense").neg().sub(book.of("written off"));
  return { book, keys, each, profit, owners: profit.sub(outsideProfit), outsideProfit, others: book.of("others").neg() };
}
for (let i = 0; i < 220; i++) {
  const world = groupWorld(), right = groupPosted(world);
  asksGroup("group_accounts", world.inputs, { value: right.owners, exact: toTheCent, test: (reply) => groupTables(reply, world, right) });
  // The goodwill of one of them, as if it stood alone.
  const one = t.one(world.subs);
  asksGroup("goodwill", { price: one.cost, net_assets: one.fair, owned_percent: one.percent, others_value: one.others_value ?? undefined, round: world.inputs.round }, { value: one.good, exact: toTheCent });
}
const smallGroup = { parent: "P", lines: "P=Investments=asset=800;P=Cash=asset=200;P=Capital=equity=1000;S=Cash=asset=900;S=Capital=equity=700;S=Sales=income=200", subsidiaries: "S=80=800=700=100" };
// By hand: 20% of 200 is for the outside owners, and 160 is left for the owners of the parent.
t.check("group_accounts", smallGroup, { value: Q(160), exact: toTheCent });
t.refuses("group_accounts", { ...smallGroup, lines: smallGroup.lines.replace("900", "901") }, /S do not balance/);
t.refuses("group_accounts", { ...smallGroup, parent: "Z" }, /Z/);
t.refuses("group_accounts", { ...smallGroup, subsidiaries: "S=80=800=700;S=10=0=0" }, /S is there twice/);
t.refuses("group_accounts", { ...smallGroup, subsidiaries: "S=0=800=700" }, /above 0%/);
t.refuses("group_accounts", { ...smallGroup, subsidiaries: "S=100=800=700==900" }, /others_value/);
t.refuses("group_accounts", { ...smallGroup, subsidiaries: "S=80=801=700" }, /800/);
t.refuses("group_accounts", { ...smallGroup, subsidiaries: "S=80=800=700=100==90=20" }, /written_/);
t.refuses("group_accounts", { ...smallGroup, subsidiaries: "S=80=800=700=100====100=100" }, /goodwill/);
t.refuses("group_accounts", { ...smallGroup, inside: "S=Z=5" }, /Z/);
t.refuses("group_accounts", { ...smallGroup, inside: "S=S=5" }, /itself/);
t.refuses("group_accounts", { ...smallGroup, sales_line: "Turnover", inside: "S=P=5" }, /Turnover/);
// Nothing inside can be more than the line that it comes out of. Exactly as much is allowed, and one more is not.
const trading = { parent: "P", lines: "P=Investments=asset=800;P=Stock=asset=40;P=Cash=asset=160;P=Payables=liability=30;P=Dividends=income=16;P=Cost of sales=expense=200;P=Capital=equity=1154;S=Receivables=asset=50;S=Cash=asset=830;S=Cost of sales=expense=0;S=Capital=equity=700;S=Dividends paid=equity=-20;S=Sales=income=200", subsidiaries: "S=80=800=700=100======20" };
// The profit of S is 200 - 40 that is still in stock: 32 for the others. The group: 16 - 200 + 200 - 16 - 40, less these 32.
t.check("group_accounts", { ...trading, inside: "S=P=200=30=40" }, { value: Q(-72), exact: toTheCent });
t.refuses("group_accounts", { ...trading, inside: "S=P=201=30=40" }, /S has Sales of 200/);
t.refuses("group_accounts", { ...trading, inside: "S=P=200=31=40" }, /P has Payables of 30/);
t.refuses("group_accounts", { ...trading, lines: trading.lines.replace("liability=30", "liability=60").replace("1154", "1124"), inside: "S=P=200=51=40" }, /S has Receivables of 50/);
t.refuses("group_accounts", { ...trading, inside: "S=P=200=30=41" }, /P has Stock of 40/);
t.refuses("group_accounts", { ...trading, subsidiaries: "S=80=800=700=100======21" }, /P has Dividends of 16/);
const oddDividends = (text) => (reply) => (reply.answer.steps.some((s) => /^strange: dividends/.test(s.note ?? "")) === text ? "" : `a note about the dividends is ${text ? "missing" : "there without a reason"}`);
t.check("group_accounts", { ...trading, inside: "S=P=200=30=40" }, { value: Q(-72), exact: toTheCent, test: oddDividends(false) });
t.check("group_accounts", { ...trading, subsidiaries: "S=80=800=700=100======10", inside: "S=P=200=30=40" }, { value: Q(-64), exact: toTheCent, test: oddDividends(true) });
/** The three tables of the group against the ledger. Every row must also add up across, and the group must balance. */
function groupTables(reply, world, { book, keys, each, others, outsideProfit, profit, owners }) {
  const num = (x) => Q((x || "0").replace(/,/g, "")), group = new Map();
  for (const [name, kinds] of [["Profit and loss", ["income", "expense"]], ["Balance sheet", ["asset", "liability", "equity"]]]) {
    const tb = reply.answer.tables.find((x) => x.name === name);
    if (!tb) return `there is no table ${name}`;
    for (const row of tb.rows) {
      const cells = row.slice(1).map(num), all = cells.pop();
      if (!sum(cells).eq(all)) return `${name}: the row ${row.join(" | ")} does not add up`;
      if (!group.has(row[0])) group.set(row[0], []);
      group.get(row[0]).push(all);
    }
    for (const key of keys) {
      const [kind, l] = key.split("|"), want = book.of(key).mul(SIGN[kind]);
      if (kinds.includes(kind) && !(group.get(l) ?? [NONE]).some((x) => x.eq(want))) return `${name}: ${l} (${kind}) is ${group.get(l)}, not ${want}`;
    }
  }
  const must = { goodwill: book.of("goodwill"), "fair value differences": book.of("differences"), "earned by subsidiaries before this year": book.of("earlier").neg(), "outside owners": others, "profit of the year for the owners of the parent": owners, "written off on purchases": book.of("written off"), profit, "for outside owners": outsideProfit, "for the owners of the parent": owners };
  for (const [name, x] of Object.entries(must)) if (!(group.get(name)?.[0] ?? NONE).eq(x)) return `${name} is ${group.get(name)}, not ${x}`;
  if (!group.get("all assets")[0].eq(group.get("all liabilities and equity")[0])) return "the group does not balance";
  return mergerRows({ answer: { tables: [reply.answer.tables.find((x) => x.name === "Subsidiaries")] } }, Object.fromEntries([...each].map(([name, x]) => [name, [x.goodwill, x.others, x.profit]])));
}
t.end();
