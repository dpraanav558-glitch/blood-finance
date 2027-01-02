// Claim: the answers about markets are right: shares and concentration, elasticities, the change of units that a change of the
// price allows, where buyers and sellers meet, the cost of one more, the output of one, of few and of many sellers, and
// what each customer earns. What cannot be right is refused.
//
// How the right values are worked out, from the textbooks alone, with exact fractions:
//   concentration        each firm's part squared; the change by a merger again as 2 x a x b over all pairs
//   elasticities         both changes one by one; the way back gives the same with arc
//   break-even           the profit before and after, which must be the same with the units found
//   buyers and sellers   the two lines laid through two points each; what both gain as areas, cut into straight pieces
//   alone, few, many     the profit is worked out at three amounts, the top of the parabola through them is the best amount, and
//                        amounts around it earn less. Few sellers: the amount to which the others answer with the same one
//   one more             row by row
//
//   node proof/market.mjs 7          other cases
//   node proof/market.mjs --spoil    changes some replies on purpose, and must find all of these
import { proof, Q, sum, ask } from "./kit.mjs";
import { tradeTools } from "./trade.mjs";

const t = proof("market");
const { tradeWays, tradeRound, tradeCheck, tradeRows, tradeNumber, tradeMaybe, tradeNames, tradeFirstBest } = tradeTools(t);
const NOT_ANY = Q(0);

// Market share ---------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const round = t.one(tradeWays), counted = t.chance(50);
  const given = counted ? { customers: tradeNumber(false, 90000), each: tradeNumber(false, 50), price: tradeNumber(false, 300) } : { market: tradeNumber(false, 10000000) };
  const market = counted ? tradeRound(round)(Q(given.customers).mul(given.each).mul(given.price)) : Q(given.market);
  if (market.gt("1000000000000000")) { t.refuses("market_share", { sales: "1", ...given, round }, /too large/); continue; }
  const part = (of, most) => of.mul(t.pick(0, most)).div(100).round(4, "down");
  const sales = t.chance(8) ? market.round(10, "down") : part(market, 70), open = market.sub(sales);
  const rival = tradeMaybe(() => (t.chance(15) ? open.round(10, "down") : part(open, 100)));
  if (market.sign === 0) { t.refuses("market_share", { sales: "0", ...given, round }); continue; }
  if (rival && rival.sign === 0) { t.refuses("market_share", { sales, ...given, round, rival }, /rival/); continue; }
  tradeCheck("market_share", { sales, ...given, round, rival }, {
    value: sales.mul(100).div(market),
    steps: { ...(counted ? { market } : {}), "still open": open, ...(rival ? { "against the largest rival": sales.div(rival) } : {}), "market share": sales.mul(100).div(market) },
  });
}
for (const [x, why] of [
  [{ sales: "-1", market: "10" }, /below 0/], [{ sales: "11", market: "10" }, /./], [{ sales: "5", market: "10", rival: "5.01" }, /rival/],
  [{ sales: "5", market: "0" }, /market/], [{ sales: "5" }, /market/], [{ sales: "5", market: "10", customers: "1", each: "1", price: "10" }, /market|both|one of/],
  [{ sales: "5", customers: "10", each: "1" }, /price/], [{ sales: "5", customers: "10", each: "0", price: "1" }, /./], [{ market: "10" }, /sales/],
]) t.refuses("market_share", x, why);

// Concentration --------------------------------------------------------------------------------------------------------
const FIRMS = ["Alpha", "Beta_Co", "Müller", "R&D", "कंपनी", "No.5"];
for (let i = 0; i < 200; i++) {
  const n = t.one([1, 2, 3, 4, 5, 7, 12]), sales = Array.from({ length: n }, () => tradeNumber(true, 100)), others = tradeMaybe(() => tradeNumber(true, 100), 40);
  if (sales.every((s) => Q(s).sign === 0)) sales[0] = "3";
  const names = sales.map((_, k) => `${t.one(FIRMS)}${k + 1}`), all = sum(sales).add(others ?? 0), parts = sales.map((s) => Q(s).mul(100).div(all));
  const join = n > 1 && t.chance(50) ? names.map((_, k) => k).sort(() => t.pick(0, 1) - 0.5).slice(0, t.pick(2, Math.min(n, 4))) : undefined;
  const index = sum(parts.map((p) => p.mul(p))), four = sum([...parts].sort((a, b) => b.cmp(a)).slice(0, 4));
  // (a + b + c)^2 - a^2 - b^2 - c^2 is twice the product of each pair.
  let change = NOT_ANY; if (join) for (let a = 0; a < join.length; a++) for (let b = 0; b < a; b++) change = change.add(parts[join[a]].mul(parts[join[b]]).mul(2));
  const rows = sales.map((s, k) => [names[k], Q(s), parts[k], parts[k].mul(parts[k])]);
  if (others && Q(others).sign) rows.push(["others", Q(others), Q(others).mul(100).div(all), null]);
  rows.push(["total", all, Q(100), index]);
  tradeCheck("market_concentration", { firms: tradeRows("name sales", sales.map((s, k) => [names[k], s])), others, merging: join?.map((k) => names[k]).join(" ") }, {
    value: index.add(change),
    steps: { "all sales": all, "four largest in percent": four, "as many equal firms": null, HHI: index, ...(join ? { "change by the merger": change, "HHI after the merger": index.add(change) } : {}) },
    tables: { Firms: { columns: ["firm", "sales", "share in percent", "squared"], rows } },
    test: (r) => { // 10000 / index, where the index may end at its 15th decimal
      const given = r.answer.steps[2].value, right = Q(10000).div(index), off = right.div(index).mul(Q(6n, 10n ** 16n)).add(Q(2n, 10n ** 15n));
      return Q(given).sub(right).abs().cmp(off) <= 0 ? "" : `as many equal firms: ${given}, not ${right}`; },
  });
}
// The index of a market is the same in every unit. Equal firms: as many as there are.
for (const n of [1, 2, 5, 10, 100, 1000]) tradeCheck("market_concentration", { firms: Array.from({ length: n }, (_, k) => `F${k}=7.5`).join(";") }, { value: Q(10000).div(n), steps: undefined, tables: null, test: (r) => (Q(r.answer.steps[2].value).eq(n) ? "" : `as many equal firms: ${r.answer.steps[2].value}, not ${n}`) });
// The example of the merger guidelines of the United States: four firms with 30, 30, 20 and 20 percent have an index of 2600.
tradeCheck("market_concentration", { firms: "A=30;B=30;C=20;D=20" }, { value: Q(2600), steps: undefined, tables: null });
for (const [x, why] of [[{ firms: "A=0;B=0" }, /0/], [{ firms: "A=1;A=2" }, /A/], [{ firms: "A=1;B=-2" }, /below 0/], [{ firms: "" }, /firm/], [{ firms: "A=1;B=2", merging: "A" }, /two/], [{ firms: "A=1;B=2", merging: "A C" }, /C/], [{ firms: "A=1;B=2", merging: "A A" }, /A/], [{ firms: "A=1;B=2", others: "-1" }, /others/]])
  t.refuses("market_concentration", x, why);
for (const short of ["hhi", "herfindahl"]) { const x = { firms: "A=40;B=30;C=20;D=10", others: "5" }, a = ask(short, x), b = ask("market_concentration", x); t.holds(short, x, a.ok && a.value === b.value, "it is not the same as market_concentration"); }

// Elasticities ---------------------------------------------------------------------------------------------------------
const REACTIONS = {
  price_elasticity: ["price", "price", (e) => (e.sign > 0 ? /unusual|more .*higher/ : e.sign === 0 ? /no reaction|not react|nothing/ : e.lt(-1) ? /^elastic|more than the price/ : e.eq(-1) ? /in step|as much|same/ : /inelastic|less than/)],
  income_elasticity: ["income", "income", (e) => (e.sign < 0 ? /inferior/ : e.sign === 0 ? /no reaction|not react|nothing/ : e.gt(1) ? /luxury/ : /necessity/)],
  cross_elasticity: ["price", "the other price", (e) => (e.sign > 0 ? /substitutes/ : e.sign < 0 ? /complements/ : /nothing/)],
  supply_elasticity: ["price", "price", (e) => (e.sign < 0 ? /unusual/ : e.sign === 0 ? /no reaction|not react|nothing/ : e.gt(1) ? /^elastic|more than/ : e.eq(1) ? /in step|as much|same/ : /inelastic|less than/)],
};
// The description says "change of the other price in percent"; the line may also be called "change of other price in percent".
const CROSS_LINE = ask("cross_elasticity", { price_before: "1", price_after: "2", quantity_before: "1", quantity_after: "2", by: "arc" }).answer?.steps.find((s) => /^change of (the )?other price in percent$/.test(s.name))?.name;
for (const [name, [what, says, note]] of Object.entries(REACTIONS)) {
  for (let i = 0; i < 120; i++) {
    const by = t.one(["arc", "point"]), a = tradeNumber(false, 500); let b = t.chance(25) ? Q(a).mul(t.one([2, 3, "1.1", "0.5", "1.25"])).round(10).text() : tradeNumber(false, 500);
    if (Q(a).eq(b)) b = Q(a).add(1).text();
    const q = tradeNumber(by === "arc", 1000), same = t.pick(1, 10);
    // Some with no reaction, and some exactly in step or exactly against it.
    let r = same === 1 ? q : same === 2 && by === "point" ? Q(q).mul(b).div(a).round(10).text() : same === 3 && by === "arc" ? Q(q).mul(a).div(b).round(10).text() : tradeNumber(true, 1000);
    if (Q(q).sign === 0 && Q(r).sign === 0) r = "4";
    const change = (from, to) => Q(to).sub(from).mul(100).div(by === "arc" ? Q(from).add(to).div(2) : from), dq = change(q, r), dp = change(a, b), e = dq.div(dp);
    const line = name === "cross_elasticity" ? CROSS_LINE : `change of ${says} in percent`;
    const x = { [`${what}_before`]: a, [`${what}_after`]: b, quantity_before: q, quantity_after: r, by };
    const reply = tradeCheck(name, x, { value: e, steps: { "change of quantity in percent": dq, [line]: dp, ...(name === "price_elasticity" ? { "sales before": Q(a).mul(q), "sales after": Q(b).mul(r) } : {}), elasticity: e }, notes: { elasticity: note(e.round(15)) } });
    if (reply && by === "arc" && i < 20) { const back = ask(name, { [`${what}_before`]: b, [`${what}_after`]: a, quantity_before: r, quantity_after: q, by }); t.holds(name, x, back.value === reply.value, `the way back gives ${back.value}, and not ${reply.value}`); }
  }
  const fine = { [`${what}_before`]: "10", [`${what}_after`]: "12", quantity_before: "5", quantity_after: "6", by: "point" };
  t.check(name, fine, { value: Q(1) });
  for (const [x, why] of [[{ [`${what}_after`]: "10" }, /same/], [{ [`${what}_before`]: "0" }, /above 0/], [{ quantity_before: "0" }, /above 0|0/], [{ quantity_before: "0", quantity_after: "0", by: "arc" }, /0/], [{ quantity_after: "-1" }, /below 0/], [{ by: "middle" }, /arc/], [{ by: undefined }, /by/]])
    t.refuses(name, { ...fine, ...x }, why);
}

// Break-even of a price change -----------------------------------------------------------------------------------------
for (let i = 0; i < 250; i++) {
  const price = tradeNumber(false, 900), cost = t.chance(10) ? "0" : Q(price).mul(t.pick(1, 110)).div(100).round(6, "down").text(), change = t.one(["-10", "-5", "10", "-25", "50", "1000", t.decimal(-40, 60, 2), t.decimal(-3, 3, 4)]);
  const units = tradeMaybe(() => tradeNumber(false, 9000), 70), extra = units ? tradeMaybe(() => t.one([tradeNumber(true, 20000), `-${tradeNumber(false, 2000)}`])) : undefined, x = { price, cost, change, units, extra };
  if (Q(change).sign === 0) { t.refuses("price_change_break_even", x); continue; }
  const now = Q(price).mul(Q(change).add(100)).div(100), old = Q(price).sub(cost), then = now.sub(cost);
  if (old.sign <= 0 || then.sign <= 0) { t.refuses("price_change_break_even", x, /margin|cost/); continue; }
  const have = Q(units ?? 100), profit = have.mul(old), goal = profit.add(extra ?? 0);
  if (goal.sign < 0) { t.refuses("price_change_break_even", x); continue; }
  const need = goal.div(then), up = need.sub(have).mul(100).div(have);
  t.holds("price_change_break_even", x, need.mul(then).sub(extra ?? 0).eq(profit), "my own units do not earn the same");
  tradeCheck("price_change_break_even", x, { value: up, steps: { "new price": now, "old margin": old, "new margin": then, ...(units ? { "units needed": need } : {}), "elasticity at which it is equal": up.div(change), "change of units in percent": up } });
}
// Nagle, The Strategy and Tactics of Pricing: a margin of 45% and a price 5% lower need 12.5% more units.
tradeCheck("price_change_break_even", { price: "10", cost: "5.5", change: "-5" }, { value: Q("12.5") });
for (const x of [{ price: "10", cost: "5", change: "0" }, { price: "10", cost: "10", change: "5" }, { price: "10", cost: "5", change: "-50" }, { price: "10", cost: "5", change: "-100" }, { price: "10", cost: "5", change: "1001" }, { price: "10", cost: "5", change: "-10", extra: "100" }, { price: "0", cost: "0", change: "5" }, { price: "10", cost: "5", change: "10", units: "10", extra: "-51" }])
  t.refuses("price_change_break_even", x);
tradeCheck("price_change_break_even", { price: "10", cost: "5", change: "10", units: "10", extra: "-50" }, { value: Q(-100) });

// Where buyers and sellers meet -----------------------------------------------------------------------------------------
/** The area under a line that never goes below 0, between two prices. */
function areaUnder(f, low, high) {
  const a = f(low), b = f(high), wide = high.sub(low);
  if (a.sign >= 0 && b.sign >= 0) return a.add(b).div(2).mul(wide);
  if (a.sign <= 0 && b.sign <= 0) return NOT_ANY;
  const zero = low.add(wide.mul(a).div(a.sub(b)));
  return a.sign > 0 ? areaUnder(f, low, zero) : areaUnder(f, zero, high);
}
for (let i = 0; i < 300; i++) {
  const wanted = tradeNumber(false, 9000), falls = tradeNumber(false, 60), rises = tradeNumber(true, 90), offered = t.one(["0", `-${t.pick(1, 900)}`, `-${t.decimal(0, 90, 2)}`, String(t.pick(0, 300))]);
  const tax = tradeMaybe(() => t.one(["0", String(t.pick(1, 30)), t.decimal(-20, 40, 2)])), fixed = tradeMaybe(() => tradeNumber(true, 200), 40), levy = Q(tax ?? 0);
  const x = { wanted, falls, offered, rises, tax, fixed_price: fixed };
  const buy = (p) => Q(wanted).sub(Q(falls).mul(p)), sell = (k) => Q(offered).add(Q(rises).mul(k));
  // What is missing is a straight line in the price. Two prices are enough to find where it is 0.
  const gap = (p) => buy(p).sub(sell(p.sub(levy))), one = gap(Q(0)), two = gap(Q(1)), price = one.div(one.sub(two)), keep = price.sub(levy), quantity = buy(price);
  if (quantity.sign <= 0 || price.sign < 0 || keep.sign < 0) { t.refuses("market_price", x); continue; }
  t.holds("market_price", x, quantity.eq(sell(keep)), "my own price does not clear the market");
  const atLeast0 = (v) => v.max(0), many = Q(wanted).div(falls);
  const want = fixed === undefined ? null : atLeast0(buy(fixed)), offer = fixed === undefined ? null : atLeast0(sell(Q(fixed).sub(levy)));
  tradeCheck("market_price", x, { value: price, test: (r) => {
    const right = { quantity, ...(levy.sign ? { "sellers keep": keep, "tax in all": levy.mul(quantity), "buyers bear in percent": Q(rises).mul(100).div(Q(falls).add(rises)) } : {}),
      "gain of the buyers": areaUnder(buy, price, many), "gain of the sellers": areaUnder(sell, NOT_ANY, keep), ...(want ? { "wanted at the fixed price": want, "offered at the fixed price": offer, "short at the fixed price": want.sub(offer) } : {}), price };
    const names = r.answer.steps.map((s) => s.name); if (names.length !== Object.keys(right).length || names.at(-1) !== "price") return `the lines are ${names.join(", ")}`;
    for (const [n, v] of Object.entries(right)) { const s = r.answer.steps.find((y) => y.name === n); if (!s) return `no line ${n}`; const off = Q(s.value).sub(v).abs(); if (off.cmp(Q(11n, 10n ** 16n)) > 0 && off.cmp(v.abs().div(10n ** 19n)) > 0) return `the line "${n}" has ${s.value}, not ${v}`; }
    return "";
  } });
}
for (const x of [{ wanted: "0", falls: "1", offered: "0", rises: "1" }, { wanted: "5", falls: "0", offered: "0", rises: "1" }, { wanted: "5", falls: "1", offered: "-9", rises: "0" }, { wanted: "5", falls: "1", offered: "6", rises: "1" }, { wanted: "5", falls: "1", offered: "0", rises: "-1" }, { wanted: "5", falls: "1", offered: "0", rises: "1", fixed_price: "-1" }, { wanted: "10", falls: "1", offered: "0", rises: "1", tax: "10" }, { wanted: "10", falls: "1", offered: "0", rises: "1", tax: "-11" }])
  t.refuses("market_price", x);

// The cost of one more ---------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const n = t.pick(2, 9), cost = tradeNumber(false, 500), fixed = tradeMaybe(() => tradeNumber(true, 5000)), price = tradeMaybe(() => tradeNumber(false, 90), 70), small = t.chance(40);
  const used = [], made = []; let u = t.chance(60) ? NOT_ANY : Q(tradeNumber(true, 20));
  for (let k = 0; k < n; k++) { used.push(u); u = u.add(small ? 1 : tradeNumber(false, 20)); made.push(Q(small ? t.pick(0, 30) : tradeNumber(true, 600))); }
  if (t.chance(60)) made.sort((a, b) => a.cmp(b));
  const all = used.map((v) => Q(fixed ?? 0).add(v.mul(cost))), profit = price ? used.map((_, k) => Q(price).mul(made[k]).sub(all[k])) : null;
  const more = used.map((_, k) => (k && made[k].gt(made[k - 1]) ? all[k].sub(all[k - 1]).div(made[k].sub(made[k - 1])) : null)), rows = more.map((_, k) => k).filter((k) => more[k]);
  const x = { levels: tradeRows("used made", used.map((v, k) => [v.text(), made[k].text()])), cost, fixed, price };
  if (!rows.length) { t.refuses("marginal_cost", x); continue; }
  const best = rows[tradeFirstBest(rows.map((k) => more[k]), (a, b) => a.lt(b))], top = profit ? tradeFirstBest(profit, (a, b) => a.gt(b)) : 0;
  tradeCheck("marginal_cost", x, {
    value: more[best], steps: { "gets dearer after": used[best], ...(profit ? { "best used": used[top], "best profit": profit[top] } : {}), "lowest cost of one more": more[best] },
    tables: { Levels: { columns: ["used", "made", "one more used gives", "made by one", "cost in all", "cost of one", "cost of one more", ...(price ? ["profit"] : [])],
      rows: used.map((v, k) => [v, made[k], k ? made[k].sub(made[k - 1]).div(v.sub(used[k - 1])) : null, v.sign ? made[k].div(v) : null, all[k], made[k].sign ? all[k].div(made[k]) : null, more[k], ...(profit ? [profit[k]] : [])]) } },
  });
}
for (const x of [{ levels: "1=5", cost: "3" }, { levels: "1=5;1=6", cost: "3" }, { levels: "2=5;1=6", cost: "3" }, { levels: "1=5;2=5", cost: "3" }, { levels: "1=5;2=4", cost: "3" }, { levels: "1=5;2=9", cost: "0" }, { levels: "1=5;2=9", cost: "1", price: "0" }, { levels: "1=-5;2=9", cost: "1" }, { levels: "1=5;2=9", cost: "1", fixed: "-1" }])
  t.refuses("marginal_cost", x);

// One seller, few and many ---------------------------------------------------------------------------------------------------
/** The top of the parabola through three points of a function. */
function topOf(f, wide) {
  const a = f(NOT_ANY), b = f(wide), c = f(wide.mul(2)), bend = c.sub(b.mul(2)).add(a), rise = b.sub(a);
  if (bend.sign >= 0) throw new Error("it has no top");
  return wide.mul(Q(1n, 2n).sub(rise.div(bend)));
}
const TRIES = ["0.5", "0.9", "0.999999", "1.000001", "1.1", "1.5", "2"];
for (let i = 0; i < 200; i++) {
  const highest = tradeNumber(false, 900), falls = t.one([tradeNumber(false, 20), "0.01", "1"]), cost = t.chance(10) ? "0" : Q(highest).mul(t.pick(0, 99)).div(100).round(5, "down").text(), fixed = tradeMaybe(() => tradeNumber(true, 3000)), sellers = tradeMaybe(() => t.one([2, 3, 4, 10, 1000, t.pick(2, 60)]), 70);
  const price = (q) => Q(highest).sub(Q(falls).mul(q)), earn = (q, others) => q.mul(price(q.add(others)).sub(cost)), x = { highest, falls, cost, fixed, sellers };
  const alone = topOf((q) => earn(q, NOT_ANY), Q(1));
  t.holds("market_output", x, TRIES.every((k) => earn(alone.mul(k), NOT_ANY).lt(earn(alone, NOT_ANY))), "another amount earns more than my own best one");
  const many = Q(highest).sub(cost).div(falls);
  let each = null;
  if (sellers) {
    // The best answer to the others is a straight line in their amount: two of its points give the amount that answers itself.
    const answer = (mine) => topOf((q) => earn(q, mine.mul(sellers - 1)), Q(1)), g0 = answer(NOT_ANY), g1 = answer(Q(1)); each = g0.div(Q(1).add(g0).sub(g1));
    t.holds("market_output", x, TRIES.every((k) => earn(each.mul(k), each.mul(sellers - 1)).lt(earn(each, each.mul(sellers - 1)))), "one of the few could earn more with another amount");
  }
  const row = (name, q) => { const p = price(q); return [name, q, p, p.sub(cost).mul(q), Q(highest).sub(p).mul(q).div(2), p.sub(cost).mul(many.sub(q)).div(2)]; };
  const rows = [row("alone", alone), ...(each ? [row("few", each.mul(sellers))] : []), row("many", many)], f = Q(fixed ?? 0);
  tradeCheck("market_output", x, {
    value: price(alone),
    steps: { "quantity alone": alone, "profit alone": earn(alone, NOT_ANY).sub(f), "quantity of many": many, "lost when alone": rows[0][5], ...(each ? { "price of few": rows[1][2], "profit of each of the few": rows[1][3].div(sellers).sub(f) } : {}), "price alone": price(alone) },
    tables: { Markets: { columns: ["market", "quantity", "price", "profit", "gain of the buyers", "lost"], rows } },
  });
}
for (const x of [{ highest: "10", falls: "1", cost: "10" }, { highest: "10", falls: "0", cost: "1" }, { highest: "10", falls: "1", cost: "-1" }, { highest: "10", falls: "1", cost: "1", sellers: "1" }, { highest: "10", falls: "1", cost: "1", sellers: "1001" }, { highest: "10", falls: "1", cost: "1", sellers: "2.5" }, { highest: "10", falls: "1", cost: "1", fixed: "-1" }])
  t.refuses("market_output", x);
{ const x = { highest: "100", falls: "2", cost: "20" }; t.holds("monopoly_price", x, ask("monopoly_price", x).value === ask("market_output", x).value, "it is not the same as market_output"); }

// Customers --------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const round = t.one(tradeWays), put = tradeRound(round), a = t.pick(1, 4), n = t.one([1, 2, 3, 5, 9]);
  const rates = Array.from({ length: a }, () => tradeNumber(true, 900)), names = tradeNames(n, ["Anand", "Bose and sons", "Müller", "ग्राहक"]), same = t.chance(15);
  let list = names.map((name) => { const s = same ? "500" : tradeNumber(true, 9000); return { name, s, g: same ? "300" : Q(s).mul(t.pick(0, 120)).div(100).round(2).text(), uses: rates.map(() => (same ? "1" : t.chance(60) ? String(t.pick(0, 40)) : t.decimal(0, 20, 2))) }; });
  const x = { activities: tradeRows("name amount", rates.map((r, k) => [`Visit ${k + 1}`, r])), customers: tradeRows("name sales goods uses", list.map((c) => [c.name, c.s, c.g, c.uses.join(" ")])), round };
  list = list.map((c) => { const served = put(sum(rates.map((r, k) => Q(r).mul(c.uses[k])))); return { ...c, served, profit: Q(c.s).sub(c.g).sub(served) }; });
  const sorted = []; for (const c of list) { const at = sorted.findIndex((o) => c.profit.gt(o.profit)); if (at < 0) sorted.push(c); else sorted.splice(at, 0, c); }
  const part = (p, s) => (Q(s).sign ? p.mul(100).div(s) : null), total = sum(list.map((c) => c.profit)), S = sum(list.map((c) => c.s)); let running = NOT_ANY;
  tradeCheck("customer_profit", x, {
    value: total,
    steps: { earned: sum(list.map((c) => c.profit.max(0))), lost: sum(list.map((c) => c.profit.min(0))), "customers that cost money": Q(list.filter((c) => c.profit.sign < 0).length), profit: total },
    tables: { Customers: { columns: ["customer", "sales", "goods", "served", "profit", "in percent of sales", "running"],
      rows: [...sorted.map((c) => [c.name, Q(c.s), Q(c.g), c.served, c.profit, part(c.profit, c.s), (running = running.add(c.profit))]), ["total", S, sum(list.map((c) => c.g)), sum(list.map((c) => c.served)), total, part(total, S), null]] } },
  });
}
for (const x of [{ activities: "A=1;A=2", customers: "K=1=1=1 1" }, { activities: "A=1;B=2", customers: "K=1=1=1" }, { activities: "A=1", customers: "K=1=1=1 1" }, { activities: "A=1", customers: "K=1=1=1;K=1=1=1" }, { activities: "A=-1", customers: "K=1=1=1" }, { activities: "A=1", customers: "K=-1=1=1" }, { activities: "A=1", customers: "K=1=1=-1" }, { activities: "A=1", customers: "" }])
  t.refuses("customer_profit", x);

t.end();
