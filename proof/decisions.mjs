// Claim: the functions of the groups "Costs and profit" and "Decisions" give what the whole business shows when it is
// worked out once for each choice.
//
// How the right values are worked out, with exact fractions:
//   break-even, a wanted profit   the profit at the answer is worked out, and at one unit less
//   leverage                      sales or the operating profit are moved by 1%, and the owners' profit is looked at
//   absorption and marginal       the stock is kept layer by layer; the two profits differ by the fixed costs in the change of stock
//   a choice                      the whole profit of the company for each choice, with the costs that stay, and then the difference
//   what is short                 the lowest price of one unit of it at which nothing else would pay (the dual of the plan)
//   the best price                the prices around it are tried, and none may bring more
//   costs over years              an account that is walked year by year
//   learning                      unit by unit. The time of unit 6 is that of 2 and of 3 together, so only primes need a power
//
//   node proof/decisions.mjs [seed] [--spoil]
import { evaluate, ONE } from "./calculator.mjs";
import { proof, ask, Q, R, sum } from "./kit.mjs";
import { WAYS, money, paid, tableFault, examples } from "./rounding.mjs";

const t = proof("decisions");
/** A line that was rounded says what it was before; the formula must give that, and what is printed must be that, rounded. */
function choicePrinted(reply) {
  for (const step of reply.answer?.steps ?? []) {
    const before = /before that it is (-?[\d,]+(?:\.\d+)?)/.exec(step.note ?? "")?.[1].replace(/,/g, "");
    let why = t.line(before === undefined ? step : { ...step, shown: before, value: before });
    // One half at the next place can fall on either side, when the formula has numbers that were cut.
    if (why && before !== undefined && Q(evaluate(step.formula), ONE).sub(before).abs().lt(Q("0.50001").div(Q(10).pow((before.split(".")[1] ?? "").length)))) why = "";
    if (why) return why;
    if (before !== undefined && Q(before).sub(step.value).abs().gt(Q(10).pow(-(String(step.shown).split(".")[1] ?? "").length).max(Q(before).abs().div(10n ** 15n)))) return `${step.name}: ${before} was rounded to ${step.shown}`;
  }
  return "";
}
const check = (name, inputs, right) => t.check(name, inputs, { ...right, lines: false, test: (reply) => right.test?.(reply) || choicePrinted(reply) });
const maybe = (name, value, standard) => (value === standard && t.chance(50) ? {} : { [name]: value });
const way = () => t.one(WAYS);
const choiceRows = (rows) => rows.map((r) => { const cells = r.map((c) => c ?? ""); while (cells.at(-1) === "") cells.pop(); return cells.join("="); }).join(";");
const choiceCash = () => t.one([() => "0", () => t.decimal(0, 100), () => t.decimal(0, 100000), () => String(t.pick(1, 300) * 500), () => t.decimal(0, 50000000), () => "100"])();
const choiceMore = () => { const x = choiceCash(); return Q(x).sign ? x : "1"; };
const choiceCount = () => t.one([() => String(t.pick(1, 20)), () => String(t.pick(1, 20000)), () => t.decimal(0.5, 500, 3), () => String(t.pick(1, 90) * 100)])();
const choicePrice = () => t.one([() => t.decimal(0.01, 900), () => String(t.pick(1, 500)), () => t.decimal(1, 50)])();
/** A part of a number, in percent from low to high, cut to some decimals. */
const partOf = (x, low, high, places = 2) => Q(x).mul(Q(t.pick(low * 10, high * 10), 1000n)).round(places, "down").text();
const first = (...faults) => faults.find((x) => x) ?? "";
/** The lines of a table with the two columns line and amount, in any order; a line that is 0 may be left out. */
const amounts = (name, lines, column = "amount") => (reply) => {
  const table = (reply.answer?.tables ?? []).find((x) => x.name === name);
  if (!table) return `there is no table "${name}"`;
  for (const [line, want] of lines) {
    const r = table.rows.find((x) => x[0] === line), given = r?.[table.columns.indexOf(column)];
    if (given === undefined || given === null ? Q(want).sign : Q(given).sub(want).abs().gt(Q(want).abs().div(10n ** 14n).max("0.00000000000001"))) return `${name}, ${line}: ${given}, not ${want}`;
  }
  return "";
};

/** An amount shared out: cut off at the smallest unit, and the units that are left go to those that lost most, the first one first. */
function choiceShares(amount, weights, places) {
  const all = sum(weights.map((w) => Q(w))), unit = Q(10).pow(-places), right = weights.map((w) => amount.mul(w).div(all)), got = right.map((x) => x.round(places, "down"));
  const order = right.map((x, i) => i).sort((i, j) => right[j].sub(got[j]).cmp(right[i].sub(got[i])) || i - j);
  for (let left = amount.sub(sum(got)), k = 0; left.sign > 0 && k < order.length; left = left.sub(unit), k++) got[order[k]] = got[order[k]].add(unit);
  return got;
}

// Break-even of a mix ------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const fixed = choiceCash(), profit = t.one(["0", choiceCash()]), round = way(), goods = t.list(1, 7, (i) => { const price = choicePrice(); return [`Good ${i + 1}`, price, t.chance(85) ? partOf(price, 0, 100) : Q(price).mul("1.2").text(4), t.one([String(t.pick(1, 9)), t.decimal(0.1, 20)])]; });
  const mixSales = sum(goods.map((g) => Q(g[3]).mul(g[1]))), mixLeft = sum(goods.map((g) => Q(g[3]).mul(Q(g[1]).sub(g[2]))));
  const given = { fixed, products: choiceRows(goods), ...maybe("profit", profit, "0"), ...maybe("round", round, "2") };
  if (mixLeft.sign <= 0) { t.refuses("break_even_mix", given); continue; }
  const mixes = Q(fixed).add(profit).div(mixLeft), units = goods.map((g) => mixes.mul(g[3])), sales = sum(units.map((u, i) => u.mul(goods[i][1]))), costs = sum(units.map((u, i) => u.mul(goods[i][2])));
  t.holds("break_even_mix", given, sales.sub(costs).sub(fixed).eq(profit), "the profit at the answer is another one");
  const reply = check("break_even_mix", given, {
    ...paid(sales, round), steps: { "sales of one mix": mixSales, "contribution of one mix": mixLeft, mixes, "contribution in percent of sales": mixLeft.div(mixSales).mul(100) },
    test: (reply) => tableFault(reply, "Products", [...goods.map((g, i) => ({ product: g[0], share: Q(g[3]), "contribution of one": Q(g[1]).sub(g[2]), units: units[i], "whole units": units[i].ceil(), sales: money(units[i].mul(g[1]), round), contribution: money(units[i].mul(Q(g[1]).sub(g[2])), round) })), { product: "total", sales: money(sales, round), contribution: money(Q(fixed).add(profit), round) }]),
  });
  if (reply && goods.length === 1 && Q(fixed).sign) { const one = ask("break_even", { fixed, price: goods[0][1], variable: goods[0][2], profit }); t.holds("break_even_mix", given, one.ok && Q(one.value).eq(units[0].ceil()), `break_even says ${one.value ?? one.error}, and here it is ${units[0]}`); }
}
for (const bad of [{ products: "" }, { products: "A=5=5=1" }, { products: "A=5=6=1" }, { products: "A=0=0=1" }, { products: "A=5=1=0" }, { products: "A=5=1=1;A=6=1=1" }, { fixed: "-1" }, { profit: "-1" }]) t.refuses("break_even_mix", { fixed: "100", products: "A=5=1=1", ...bad });

// Leverage -----------------------------------------------------------------------------------------------------------------
const ONE_MORE = Q("1.01");
for (let n = 0; n < 200; n++) {
  const ebit = choiceMore(), interest = t.one(["0", partOf(ebit, 0, 60), partOf(ebit, 0, 110)]), percent = t.one(["0", "25", "30", t.decimal(0, 99)]), preferred = t.one(["0", partOf(ebit, 0, 30)]);
  // The profit of the owners after tax and after the preference dividend.
  const owners = (e) => Q(e).sub(interest).mul(Q(100).sub(percent)).div(100).sub(preferred), now = owners(ebit), left = now.mul(100).div(Q(100).sub(percent));
  const given = { ebit, interest, ...maybe("preferred", preferred, "0"), ...maybe("percent", percent, "0") };
  if (now.sign <= 0) { t.refuses("financial_leverage", given); continue; }
  check("financial_leverage", given, { value: owners(ONE_MORE.mul(ebit)).sub(now).div(now).mul(100), steps: { "left for the owners before tax": left } });
}
for (let n = 0; n < 200; n++) {
  const units = choiceCount(), price = choicePrice(), variable = partOf(price, 0, 90), contribution = Q(units).mul(Q(price).sub(variable)).text(12), fixed = t.one(["0", partOf(contribution, 0, 70), partOf(contribution, 0, 100)]), interest = t.one(["0", partOf(contribution, 0, 25)]), preferred = t.one(["0", partOf(contribution, 0, 10)]), percent = t.one(["0", "25", t.decimal(0, 90)]);
  const given = { contribution, fixed, ...maybe("interest", interest, "0"), ...maybe("preferred", preferred, "0"), ...maybe("percent", percent, "0") };
  const ebit = (u) => Q(u).mul(Q(price).sub(variable)).sub(fixed), owners = (u) => ebit(u).sub(interest).mul(Q(100).sub(percent)).div(100).sub(preferred), now = owners(units);
  if (now.sign <= 0 || ebit(units).sign <= 0) { t.refuses("total_leverage", given); continue; }
  const more = ONE_MORE.mul(units), all = owners(more).sub(now).div(now).mul(100), running = ebit(more).sub(ebit(units)).div(ebit(units)).mul(100);
  const reply = check("total_leverage", given, { value: all, steps: { "operating profit": ebit(units), "operating leverage": running, "financial leverage": all.div(running), "left for the owners before tax": now.mul(100).div(Q(100).sub(percent)) } });
  if (reply && n % 3 === 0) { const [a, b] = [ask("operating_leverage", { units, price, variable, fixed }), ask("financial_leverage", { ebit: ebit(units).text(12), interest, preferred, percent })]; t.holds("total_leverage", given, a.ok && b.ok && Q(a.value).mul(b.value).sub(all).abs().cmp(all.div(1000000)) <= 0, `${a.value} x ${b.value} is not ${all}`); }
}
for (const bad of [{ ebit: "0" }, { ebit: "-5" }, { interest: "100" }, { interest: "-1" }, { percent: "100" }, { preferred: "-1" }]) t.refuses("financial_leverage", { ebit: "100", interest: "20", ...bad });
for (const bad of [{ contribution: "0" }, { fixed: "100" }, { fixed: "-1" }, { interest: "50" }, { percent: "100" }, { percent: "-1" }]) t.refuses("total_leverage", { contribution: "100", fixed: "50", ...bad });

// Contribution ----------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 160; n++) {
  const price = choicePrice(), variable = t.one([partOf(price, 0, 100), price, choicePrice(), "0"]), units = t.one(["1", "0", choiceCount()]), fixed = t.chance(50) ? choiceCash() : undefined, all = Q(units).mul(price).sub(Q(units).mul(variable));
  check("contribution", { price, variable, ...maybe("units", units, "1"), fixed }, { value: all, exact: true, steps: { "contribution of one": Q(price).sub(variable), "contribution in percent of sales": Q(100).sub(Q(variable).div(price).mul(100)), ...(fixed ? { profit: all.sub(fixed) } : {}) } });
}
for (const bad of [{ price: "0" }, { variable: "-1" }, { units: "-1" }, { fixed: "-1" }]) t.refuses("contribution", { price: "5", variable: "3", ...bad });

// A wanted profit ----------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 260; n++) {
  const fixed = choiceCash(), price = choicePrice(), variable = partOf(price, 0, 95), percent = t.one(["0", "0", "25", "30", t.decimal(0, 95)]), by = t.one(["profit", "margin"]), want = by === "profit" ? choiceCash() : t.one([() => "0", () => t.decimal(0, 30), () => String(t.pick(1, 40)), () => t.decimal(0, 99)])();
  const given = { fixed, price, variable, [by]: want, ...maybe("percent", percent, "0") }, keep = Q(100).sub(percent).div(100);
  // Above what is wanted, after tax, by this much, when u units are sold.
  const over = (u) => Q(u).mul(Q(price).sub(variable)).sub(fixed).mul(keep).sub(by === "profit" ? want : Q(u).mul(price).percent(want));
  const slope = over(1).sub(over(0));
  if (slope.sign <= 0) { t.refuses("target_profit", given); continue; }
  const exact = over(0).neg().div(slope), whole = exact.ceil().max(0);
  t.holds("target_profit", given, over(whole).sign >= 0 && (whole.sign === 0 || over(whole.sub(1)).sign < 0), "the proof itself has another number of units");
  const reply = check("target_profit", given, { value: whole, exact: true, steps: { "from each unit": Q(price).sub(variable), units: exact, sales: whole.mul(price), ...(by === "profit" ? { "profit before tax": Q(want).div(keep) } : { "profit before tax in each unit": Q(price).percent(want).div(keep) }) } });
  if (reply && by === "profit" && percent === "0" && whole.sign) { const one = ask("break_even", { fixed, price, variable, profit: want }); t.holds("target_profit", given, one.ok && Q(one.value).eq(whole), `break_even says ${one.value ?? one.error}`); }
}
for (const bad of [{ profit: undefined }, { margin: "5" }, { variable: "10" }, { variable: "11" }, { percent: "100" }, { profit: "-1" }, { price: "0" }, { profit: undefined, margin: "100" }, { profit: undefined, margin: "50" }, { fixed: "-1" }]) t.refuses("target_profit", { fixed: "1000", price: "10", variable: "5", profit: "10", ...bad });

// Stock with and without fixed costs -------------------------------------------------------------------------------------------------
for (let n = 0; n < 260; n++) {
  const made = choiceCount(), opening = t.one(["0", choiceCount(), partOf(made, 1, 30, 3)]), most = Q(opening).add(made), sold = t.one([() => most.text(), () => "0", () => partOf(most.text(), 50, 100, 3), () => partOf(opening, 0, 100, 3), () => made])();
  const price = choicePrice(), variable = partOf(price, 0, 80), fixed = choiceCash(), normal = t.chance(60) ? t.one([made, choiceCount(), partOf(made, 80, 120, 3)]) : undefined, selling = t.one(["0", partOf(price, 0, 20)]), other_fixed = t.one(["0", choiceCash()]), opening_fixed = t.chance(40) ? t.decimal(0, 90) : undefined, round = way();
  if (normal !== undefined && !Q(normal).sign) continue;
  const r = (x) => money(x, round), rate = Q(fixed).div(normal ?? made), old = Q(opening_fixed ?? rate), oldLeft = Q(opening).sub(sold).max(0), newLeft = Q(made).sub(Q(sold).sub(opening).max(0)), end = oldLeft.add(newLeft);
  const inEnd = newLeft.mul(rate).add(oldLeft.mul(old)), inStart = Q(opening).mul(old);
  // Exact profits: what was sold bears its own layers, and what the rate did not cover is a cost of the period.
  const turnover = Q(sold).mul(price), direct = Q(sold).mul(Q(variable).add(selling)), bare = turnover.sub(direct).sub(fixed).sub(other_fixed);
  const fromOld = Q(opening).sub(oldLeft), fromNew = Q(made).sub(newLeft), full = turnover.sub(direct).sub(fromOld.mul(old)).sub(fromNew.mul(rate)).sub(Q(fixed).sub(Q(made).mul(rate))).sub(other_fixed);
  t.holds("absorption_profit", { made, sold }, full.sub(bare).eq(inEnd.sub(inStart)), "the two profits do not differ by the fixed costs in the stock");
  const lines = { sales: r(turnover), "stock at the start": r(Q(opening).mul(Q(variable).add(old))), "variable costs of making": r(Q(made).mul(variable)), "fixed costs charged": r(Q(made).mul(rate)), end: r(end.mul(variable).add(inEnd)) };
  const costOfSales = lines["stock at the start"].add(lines["variable costs of making"]).add(lines["fixed costs charged"]).sub(lines.end), rest = r(Q(fixed)).sub(lines["fixed costs charged"]), gross = lines.sales.sub(costOfSales).sub(rest), sell = r(Q(sold).mul(selling)), office = r(Q(other_fixed)), absorbed = gross.sub(sell).sub(office);
  const left = lines.sales.sub(r(Q(sold).mul(variable))).sub(sell), marginal = left.sub(r(Q(fixed))).sub(office);
  const given = { ...maybe("opening", opening, "0"), made, sold, price, variable, fixed, normal, ...maybe("selling", selling, "0"), ...maybe("other_fixed", other_fixed, "0"), opening_fixed, ...maybe("round", round, "2") };
  // Six lines at most are rounded, each by less than one unit of money.
  const loose = Q(8).mul(round === "none" ? "0.000000001" : Q(10).pow(-Number(round.split(" ")[0])));
  t.holds("absorption_profit", given, absorbed.sub(full).abs().cmp(loose) <= 0 && marginal.sub(bare).abs().cmp(loose) <= 0, "the rounded lines are far from the exact profit");
  const tied = (reply, which, profit) => {
    // When the rounded lines differ by a little, a row of its own says so.
    const list = reply.answer.tables.find((x) => x.name === "Reconciliation")?.rows ?? [], extra = list.find((x) => x[0] === "rounding"), rows = list.filter((x) => x !== extra).map((x) => Q(x[1]));
    if (rows.length !== 4) return "the table Reconciliation has no four rows";
    if (extra && Q(extra[1]).abs().gt(loose)) return `the row rounding has ${extra[1]}`;
    if (!rows[0].add(rows[1]).add(rows[2]).add(extra?.[1] ?? 0).sub(rows[3]).abs().lt("0.000000001")) return `the reconciliation does not add up: ${rows.join(", ")}`;
    if (rows[which].sub(profit).abs().gt("0.00000001")) return `the reconciliation has ${rows[which]}, and the profit is ${profit}`;
    for (const [i, x] of [full, inEnd.neg(), inStart, bare].entries()) if (rows[i].sub(x).abs().gt(loose)) return `row ${i + 1} of the reconciliation is ${rows[i]}, not ${x}`;
    return "";
  };
  const a = check("absorption_profit", given, { value: absorbed, exact: round !== "none", test: (reply) => first(amounts("Profit", [["sales", lines.sales], ["stock at the start", lines["stock at the start"]], ["variable costs of making", lines["variable costs of making"]], ["fixed costs charged", lines["fixed costs charged"]], ["stock at the end", lines.end.neg()], ["cost of sales", costOfSales], ["fixed costs not charged", rest], ["gross profit", gross], ["variable selling costs", sell], ["other fixed costs", office], ["profit", absorbed]])(reply), tied(reply, 0, absorbed)) });
  const b = check("marginal_profit", given, { value: marginal, exact: round !== "none", test: (reply) => first(amounts("Profit", [["sales", lines.sales], ["variable costs of what was sold", r(Q(sold).mul(variable))], ["variable selling costs", sell], ["contribution", left], ["fixed costs of making", r(Q(fixed))], ["other fixed costs", office], ["profit", marginal]])(reply), tied(reply, 3, marginal)) });
  if (a && b) t.holds("marginal_profit", given, JSON.stringify(a.answer.tables.find((x) => x.name === "Reconciliation").rows.map((x) => Q(x[1]).text())) === JSON.stringify(b.answer.tables.find((x) => x.name === "Reconciliation").rows.map((x) => Q(x[1]).text())), "the two functions have another reconciliation for the same stock");
}
for (const name of ["absorption_profit", "marginal_profit"]) for (const bad of [{ made: "0" }, { sold: "101" }, { sold: "-1" }, { normal: "0" }, { opening: "-1" }, { price: "-1" }, { fixed: "-1" }, { opening_fixed: "-1" }]) t.refuses(name, { made: "100", sold: "80", price: "10", variable: "5", fixed: "200", ...bad });

// How a cost moves ------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 220; n++) {
  const slope = t.decimal(0, 90), base = choiceCash(), levels = t.list(2, t.one([3, 12, 40]), () => { const u = t.one([() => String(t.pick(0, 50) * 100), () => t.decimal(0, 5000), () => String(t.pick(1, 20))])(); return [u, t.one([() => Q(u).mul(slope).add(base).text(6), () => Q(u).mul(slope).add(base).mul(Q(t.pick(80, 120), 100n)).text(6), choiceCash])()]; }), by = t.one(["high-low", "line"]), units = t.chance(50) ? t.one([choiceCount(), "0"]) : undefined;
  const given = { levels: choiceRows(levels), by, units }, xs = levels.map((l) => Q(l[0])), ys = levels.map((l) => Q(l[1]));
  const top = xs.reduce((a, b) => a.max(b)), low = xs.reduce((a, b) => a.min(b));
  if (top.eq(low)) { t.refuses("cost_behaviour", given); continue; }
  let one, stays, steps = {};
  if (by === "high-low") { const [a, b] = [xs.findIndex((x) => x.eq(top)), xs.findIndex((x) => x.eq(low))]; one = ys[a].sub(ys[b]).div(top.sub(low)); stays = ys[b].sub(one.mul(low)); } else {
    // Two equations: the gaps add up to 0, and so do the gaps times the units.
    const m = levels.length, sx = sum(xs), sy = sum(ys), sxx = sum(xs.map((x) => x.mul(x))), sxy = sum(xs.map((x, i) => x.mul(ys[i]))), all = Q(m).mul(sxx).sub(sx.mul(sx));
    stays = sy.mul(sxx).sub(sx.mul(sxy)).div(all); one = Q(m).mul(sxy).sub(sx.mul(sy)).div(all);
    const gaps = ys.map((y, i) => y.sub(stays).sub(one.mul(xs[i]))), middle = sy.div(m), spread = sum(ys.map((y) => y.sub(middle).mul(y.sub(middle))));
    t.holds("cost_behaviour", given, sum(gaps).sign === 0 && sum(gaps.map((g, i) => g.mul(xs[i]))).sign === 0, "the proof itself has another line");
    if (spread.sign) steps["explained in percent"] = Q(1).sub(sum(gaps.map((g) => g.mul(g))).div(spread)).mul(100);
  }
  const at = units === undefined ? null : stays.add(one.mul(units));
  check("cost_behaviour", given, { value: one, within: Q(1n, 10n ** 11n), test: (reply) => {
    const close = (x, name, scale = 1) => { const s = reply.answer.steps.find(typeof name === "string" ? (y) => y.name === name : name); return !s ? `there is no line ${name}` : Q(s.value).sub(x).abs().gt(Q(scale).abs().add(1).div(10n ** 11n)) ? `${s.name} is ${s.value}, not ${x}` : ""; }, size = ys.reduce((a, b) => a.max(b));
    return first(close(stays, "fixed cost", size), at ? close(at, (y) => /^cost of .* units$/.test(y.name), size.add(at.abs())) : "", steps["explained in percent"] ? close(steps["explained in percent"], "explained in percent", 100) : "");
  } });
}
for (const bad of [{ levels: "5=5" }, { levels: "5=5;5=6" }, { levels: "5=5;-6=6" }, { levels: "5=5;6=-6" }, { by: "eye" }, { units: "-1" }, { by: undefined }]) t.refuses("cost_behaviour", { levels: "5=5;6=8", by: "line", ...bad });

for (let n = 0; n < 160; n++) {
  const levels = []; let u = Q(0), c = Q(choiceMore());
  for (let i = 0, m = t.pick(2, t.one([4, 15])); i < m; i++) { u = u.add(choiceCount()); c = t.chance(20) && i ? c.div(levels.at(-1)[0]).mul(u).round(2) : t.chance(85) ? c.add(choiceCash()) : c.mul("0.9").round(2).max("0.01"); levels.push([u.text(), c.text()]); }
  const one = levels.map((l) => Q(l[1]).div(l[0])), best = one.reduce((b, x, i) => (x.lt(one[b]) ? i : b), 0);
  check("scale_economies", { levels: choiceRows(levels) }, {
    value: Q(levels[best][0]), exact: true, steps: { "lowest average cost": one[best] },
    test: (reply) => tableFault(reply, "Scale", levels.map((l, i) => { const more = i ? Q(l[1]).sub(levels[i - 1][1]).div(Q(l[0]).sub(levels[i - 1][0])) : null; return { units: Q(l[0]), cost: Q(l[1]), "for one": one[i], "one more": more ?? "", elasticity: more ? more.div(one[i - 1]) : "", effect: i ? ["cheaper", "same", "dearer"][one[i].cmp(one[i - 1]) + 1] : "" }; })),
  });
}
for (const bad of ["5=5", "5=5;5=6", "6=5;5=6", "0=5;5=6", "5=0;6=6", ""]) t.refuses("scale_economies", { levels: bad });

// Closing for some time ------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const fixed = choiceCash(), stays = t.one(["0", fixed, partOf(fixed, 0, 100)]), price = choicePrice(), variable = partOf(price, 0, 95), closing = t.one(["0", choiceCash(), partOf(fixed, 0, 40)]), units = t.chance(60) ? t.one(["0", choiceCount()]) : undefined;
  const running = (u) => Q(u).mul(price).sub(Q(u).mul(variable)).sub(fixed), closed = Q(stays).add(closing).neg();
  // Running is a straight line in the units: where does it cross the loss of closing?
  const point = closed.sub(running(0)).div(running(1).sub(running(0))).max(0);
  t.holds("shutdown_point", { fixed, stays }, point.sign ? running(point).eq(closed) : running(0).cmp(closed) >= 0, "the proof itself has another point");
  check("shutdown_point", { fixed, stays, price, variable, ...maybe("closing", closing, "0"), units }, { value: point, steps: { "saved by closing": Q(fixed).sub(stays).sub(closing), "from each unit": Q(price).sub(variable), sales: point.mul(price), ...(units === undefined ? {} : { "result when running": running(units), "result when closed": closed, "running is better by": running(units).sub(closed) }) } });
}
for (const bad of [{ stays: "101" }, { variable: "10" }, { price: "0" }, { closing: "-1" }, { units: "-1" }, { stays: "-1" }]) t.refuses("shutdown_point", { fixed: "100", stays: "50", price: "10", variable: "5", ...bad });

for (let n = 0; n < 180; n++) {
  const names = ["North", "South", "East", "West"].slice(0, t.pick(1, 4)), goods = t.list(1, 12, (i) => { const sales = choiceCash(); return [`Good ${i + 1}`, t.one(names), sales, t.one([partOf(sales, 0, 100), choiceCash()]), t.one([undefined, choiceCash()])]; }), used = [...new Set(goods.map((g) => g[1]))], groups = used.filter(() => t.chance(70)).map((g) => [g, choiceCash()]), company = t.one(["0", choiceCash()]);
  const all = (list, i) => sum(list.map((g) => Q(g[i] ?? 0))), two = (list) => all(list, 2).sub(all(list, 3)).sub(all(list, 4)), cost = (g) => Q(groups.find((x) => x[0] === g)?.[1] ?? 0), groupCosts = sum(groups.map((g) => Q(g[1])));
  const row = (list, name) => ({ product: name, sales: all(list, 2), "variable costs": all(list, 3), "contribution 1": all(list, 2).sub(all(list, 3)), "own fixed costs": all(list, 4), "contribution 2": two(list), ...(all(list, 2).sign ? { percent: two(list).div(all(list, 2)).mul(100) } : {}) });
  const parts = used.map((g) => ({ group: g, "contribution 2": two(goods.filter((x) => x[1] === g)), "fixed costs of the group": cost(g), "contribution 3": two(goods.filter((x) => x[1] === g)).sub(cost(g)) }));
  const profit = sum(parts.map((p) => p["contribution 3"])).sub(company);
  check("margin_levels", { products: choiceRows(goods), groups: groups.length ? choiceRows(groups) : undefined, ...maybe("company", company, "0") }, {
    value: profit, exact: true, steps: { "contribution 1": all(goods, 2).sub(all(goods, 3)), "contribution 2": two(goods), "contribution 3": profit.add(company) },
    test: (reply) => first(tableFault(reply, "Products", [...goods.map((g) => row([g], g[0])), row(goods, "total")]), tableFault(reply, "Groups", [...parts, { group: "total", "contribution 2": two(goods), "fixed costs of the group": groupCosts, "contribution 3": profit.add(company) }])),
  });
}
for (const bad of [{ products: "" }, { products: "A=X=5=1;A=X=6=1" }, { groups: "Z=5" }, { groups: "X=5;X=6" }, { company: "-1" }, { products: "A=X=-5=1" }, { products: "A=X=5=-1" }]) t.refuses("margin_levels", { products: "A=X=5=1", ...bad });

// Choices: the whole company twice --------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const units = choiceCount(), price = choicePrice(), variable = t.one([partOf(price, 20, 130), price, "0"]), [fixed_saved, other_use, buy_extra, fixed_stays] = [0, 0, 0, 0].map(() => t.one(["0", choiceCash()])), rest = Q(choiceCash());
  // Everything else earns `rest`. Made: the costs of it, and the room earns nothing. Bought: the room earns something else.
  const made = (u) => rest.sub(fixed_stays).sub(fixed_saved).sub(Q(u).mul(variable)), bought = (u) => rest.sub(fixed_stays).add(other_use).sub(buy_extra).sub(Q(u).mul(price)), better = made(units).sub(bought(units));
  const gap = (u) => made(u).sub(bought(u)), same = Q(price).eq(variable) ? null : gap(0).neg().div(gap(1).sub(gap(0)));
  check("make_or_buy", { units, price, variable, ...maybe("fixed_saved", fixed_saved, "0"), ...maybe("other_use", other_use, "0"), ...maybe("buy_extra", buy_extra, "0"), ...maybe("fixed_stays", fixed_stays, "0") }, {
    value: better, exact: true, steps: { "cost of making": Q(units).mul(variable).add(fixed_saved).add(other_use), "cost of buying": Q(units).mul(price).add(buy_extra), ...(same && same.sign > 0 ? { "equally good at": same } : {}) },
    test: (reply) => first(!(same && same.sign > 0) && reply.answer.steps.some((s) => s.name === "equally good at") ? "there is no number of units at which both are equal, and one is given" : "", amounts("Make or buy", [["each unit", Q(units).mul(variable)], ["fixed costs that end", fixed_saved], ["lost by making", other_use], ["total", Q(units).mul(variable).add(fixed_saved).add(other_use)]], "make")(reply), amounts("Make or buy", [["each unit", Q(units).mul(price)], ["further costs of buying", buy_extra], ["total", Q(units).mul(price).add(buy_extra)]], "buy")(reply), Q(fixed_stays).sign ? amounts("Not counted", [["fixed costs that stay", fixed_stays]])(reply) : ""),
  });
}
for (const bad of [{ units: "0" }, { price: "-1" }, { variable: "-1" }, { fixed_saved: "-1" }, { buy_extra: "-1" }, { other_use: "-1" }]) t.refuses("make_or_buy", { units: "10", price: "5", variable: "4", ...bad });
for (let n = 0; n < 200; n++) {
  const units = choiceCount(), price = choicePrice(), variable = partOf(price, 20, 130), extra = t.one(["0", choiceCash()]), free = t.one([undefined, "0", units, partOf(units, 0, 99, 3), choiceCount()]), normal_price = choicePrice(), normal_variable = partOf(normal_price, 0, 110), fixed_stays = t.one(["0", choiceCash()]);
  // Without the order the room makes usual goods up to its limit; with it, fewer of them.
  const away = free === undefined ? Q(0) : Q(units).sub(free).max(0), usual = away.add(t.pick(0, 1000)), usualEach = Q(normal_price).sub(normal_variable), without = usual.mul(usualEach).sub(fixed_stays), withIt = usual.sub(away).mul(usualEach).sub(fixed_stays).add(Q(units).mul(price)).sub(Q(units).mul(variable)).sub(extra), change = withIt.sub(without), lost = away.mul(usualEach);
  const needed = away.sign || t.chance(40) ? { normal_price, normal_variable } : {};
  check("special_order", { units, price, variable, ...maybe("extra", extra, "0"), free, ...needed, ...maybe("fixed_stays", fixed_stays, "0") }, { value: change, exact: true, steps: { ...(free !== undefined ? { "displaced units": away, "lost on usual sales": lost } : {}), "lowest price": Q(price).sub(change.div(units)) }, test: (reply) => first(amounts("Order", [["sales of the order", Q(units).mul(price)], ["variable costs", Q(units).mul(variable).neg()], ["further costs", Q(extra).neg()], ["lost on usual sales", lost.neg()], ["change of the profit", change]])(reply), Q(fixed_stays).sign ? amounts("Not counted", [["fixed costs that stay", fixed_stays]])(reply) : "") });
}
for (const bad of [{ units: "0" }, { price: "-1" }, { free: "5" }, { free: "-1" }, { extra: "-1" }, { variable: "-1" }]) t.refuses("special_order", { units: "10", price: "5", variable: "4", ...bad });
for (let n = 0; n < 200; n++) {
  const sales = choiceCash(), variable = t.one([partOf(sales, 0, 100), choiceCash()]), fixed_saved = choiceCash(), [fixed_stays, other_use, closing] = [0, 0, 0].map(() => t.one(["0", choiceCash()])), others_lose = t.one(["0", choiceCash(), `-${choiceMore()}`]), others = Q(choiceCash());
  const before = others.add(sales).sub(variable).sub(fixed_saved).sub(fixed_stays), after = others.sub(others_lose).add(other_use).sub(closing).sub(fixed_stays), change = after.sub(before);
  check("drop_product", { sales, variable, fixed_saved, ...maybe("fixed_stays", fixed_stays, "0"), ...maybe("others_lose", others_lose, "0"), ...maybe("other_use", other_use, "0"), ...maybe("closing", closing, "0") }, { value: change, exact: true, steps: { "result as it is shown now": before.sub(others), "contribution after its own fixed costs": before.sub(others).add(fixed_stays) }, test: (reply) => first(amounts("Dropped", [["lost sales", Q(sales).neg()], ["variable costs saved", variable], ["fixed costs saved", fixed_saved], ["lost on other products", Q(others_lose).neg()], ["earned with the room", other_use], ["costs of closing", Q(closing).neg()], ["change of the profit", change]])(reply), Q(fixed_stays).sign ? amounts("Not counted", [["fixed costs that stay", fixed_stays]])(reply) : "") });
}
for (const bad of [{ sales: "-1" }, { variable: "-1" }, { fixed_saved: "-1" }, { closing: "-1" }, { fixed_saved: undefined }]) t.refuses("drop_product", { sales: "10", variable: "5", fixed_saved: "4", ...bad });

// What is short ---------------------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 260; n++) {
  const goods = t.list(1, t.one([3, 8]), (i) => { const most = t.chance(75) ? t.one([() => String(t.pick(0, 40) * 50), () => t.decimal(0, 900)])() : undefined; return [`Good ${i + 1}`, t.one([() => String(t.pick(-5, 60)), () => t.decimal(0, 500), () => "20"])(), t.one([() => String(t.pick(1, 9)), () => t.decimal(0.1, 20), () => "2"])(), most, t.chance(25) ? partOf(most ?? "300", 0, 50, 1) : undefined]; }), fixed = t.one(["0", choiceCash()]);
  const must = sum(goods.map((g) => Q(g[4] ?? 0).mul(g[2]))), could = sum(goods.map((g) => Q(g[3] ?? 500).mul(g[2]))), available = t.one([() => must.text(), () => must.add(could.sub(must).max(0).mul(Q(t.pick(0, 110), 100n))).round(2, "up").text(), () => String(t.pick(0, 100) * 100)])();
  const given = { available, products: choiceRows(goods), ...maybe("fixed", fixed, "0") };
  if (must.gt(available)) { t.refuses("scarce_resource", given); continue; }
  const worth = goods.map((g) => Q(g[1]).div(g[2])), prices = [Q(0), ...worth.filter((w) => w.sign > 0)];
  // At a price for what is short, everybody who can pay it takes as much as he can. The lowest total of that is the best plan.
  const total = (price) => {
    let x = Q(available).sub(must).mul(price);
    for (const [i, g] of goods.entries()) { x = x.add(Q(g[1]).mul(g[4] ?? 0)); if (worth[i].gt(price)) { if (g[3] === undefined) return null; x = x.add(Q(g[1]).sub(price.mul(g[2])).mul(Q(g[3]).sub(g[4] ?? 0))); } }
    return x;
  };
  let best = null, price = null; for (const p of prices) { const x = total(p); if (x && (!best || x.lt(best) || (x.eq(best) && p.lt(price)))) { best = x; price = p; } }
  check("scarce_resource", given, {
    value: best, steps: { "worth of one more": price, ...(Q(fixed).sign ? { profit: best.sub(fixed) } : {}) },
    test: (reply) => {
      const table = reply.answer.tables.find((x) => x.name === "Plan"), c = (x) => table.columns.indexOf(x), rows = table.rows.slice(0, -1); let used = Q(0), got = Q(0), last = null;
      if (rows.length !== goods.length) return `the plan has ${rows.length} products`;
      for (const r of rows) {
        const i = goods.findIndex((g) => g[0] === r[c("product")]), g = goods[i], made = Q(r[c("units")]);
        if (made.add("0.0000000001").lt(g[4] ?? 0) || (g[3] !== undefined && made.gt(Q(g[3]).add("0.0000000001")))) return `${g[0]}: ${made} units are outside of its limits`;
        if (last !== null && (worth[i].gt(worth[last]) || (worth[i].eq(worth[last]) && i < last))) return `${g[0]} stands too far down`;
        if (made.mul(g[2]).sub(r[c("used")]).abs().gt("0.00000001") || made.mul(g[1]).sub(r[c("contribution")]).abs().gt("0.00000001")) return `the row of ${g[0]} does not fit: ${r.join(" | ")}`;
        used = used.add(made.mul(g[2])); got = got.add(made.mul(g[1])); last = i;
      }
      const left = reply.answer.steps.find((s) => s.name === "left over");
      if (used.gt(Q(available).add("0.00000001"))) return "more is used than there is";
      if (got.sub(best).abs().gt("0.000001")) return `the plan brings ${got}, not ${best}`;
      return left && Q(available).sub(used).sub(left.value).abs().lt("0.00000001") ? "" : `left over is ${left?.value}, not ${Q(available).sub(used)}`;
    },
  });
}
for (const bad of [{ available: "-1" }, { products: "" }, { products: "A=5=0=1" }, { products: "A=5=1=1=2" }, { products: "A=5=1;A=6=1" }, { products: "A=5=1=20=11" }, { products: "A=5=1=-1" }]) t.refuses("scarce_resource", { available: "10", products: "A=5=1", ...bad });

// Sell now or later: all ways of choosing ----------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 180; n++) {
  const goods = t.list(1, 7, (i) => { const quantity = choiceCount(), price = t.one(["0", choicePrice()]), later = t.chance(40) ? partOf(quantity, 50, 105, 3) : undefined, later_price = t.one([choicePrice(), Q(price).mul("1.3").round(2).text()]); return [`Good ${i + 1}`, quantity, price, later_price, t.one([() => choiceCash(), () => "0", () => Q(later ?? quantity).mul(later_price).sub(Q(quantity).mul(price)).max(0).mul(Q(t.pick(50, 130), 100n)).text(6), () => Q(later ?? quantity).mul(later_price).sub(Q(quantity).mul(price)).max(0).text(6)])(), later]; }), joint_cost = t.one(["0", choiceCash()]);
  const now = goods.map((g) => Q(g[1]).mul(g[2])), then = goods.map((g) => Q(g[5] ?? g[1]).mul(g[3])), further = goods.map((g) => Q(g[4])); let best = null;
  for (let way_ = 0; way_ < 2 ** goods.length; way_++) { const x = sum(goods.map((_, i) => ((way_ >> i) & 1 ? then[i].sub(further[i]) : now[i]))).sub(joint_cost); if (!best || x.gt(best)) best = x; }
  const gains = goods.map((_, i) => then[i].sub(now[i]).sub(further[i]));
  check("process_further", { products: choiceRows(goods), ...maybe("joint_cost", joint_cost, "0") }, {
    value: best.sub(sum(now).sub(joint_cost)), exact: true, steps: Object.fromEntries(goods.map((g, i) => [g[0], gains[i]])),
    test: (reply) => first(tableFault(reply, "Products", [...goods.map((g, i) => ({ product: g[0], "sales now": now[i], "sales later": then[i], "further costs": further[i], gain: gains[i], choice: gains[i].sign > 0 ? "work on" : "sell now" })), { product: "total", "sales now": sum(now), "sales later": sum(then), "further costs": sum(further), gain: sum(gains) }]), Q(joint_cost).sign ? amounts("Not counted", [["common cost", joint_cost]])(reply) : ""),
  });
}
for (const bad of [{ products: "" }, { products: "A=0=1=2=0" }, { products: "A=1=-1=2=0" }, { products: "A=1=1=2=0;A=1=1=2=0" }, { products: "A=1=1=2=-1" }, { joint_cost: "-1" }, { products: "A=1=1" }]) t.refuses("process_further", { products: "A=1=1=2=0", ...bad });

// Costs over the years --------------------------------------------------------------------------------------------------------------------------------------------
const choiceRate = () => t.one([() => "0", () => "10", () => t.decimal(0, 30), () => String(t.pick(1, 25))])();
const grow = (percent) => Q(percent).div(100).add(1);
for (let n = 0; n < 200; n++) {
  const years = t.pick(1, t.one([3, 10, 30])), cost = t.one([() => t.decimal(0, 100000), () => String(t.pick(0, 90) * 1000)]), old_costs = Array.from({ length: years }, cost), new_costs = old_costs.map((x) => t.one([() => partOf(x, 30, 100), cost])()), price = choiceCash(), [old_value, old_end, new_end, book_value] = [0, 0, 0, 0].map(() => t.one(["0", t.decimal(0, 90000)])), percent = choiceRate(), round = way(), g = grow(percent);
  const keep = [Q(0), ...old_costs.map((x, i) => Q(x).sub(i === years - 1 ? old_end : 0))], change = [Q(price).sub(old_value), ...new_costs.map((x, i) => Q(x).sub(i === years - 1 ? new_end : 0))];
  // What is owed at the end, when every year is put on an account with interest; then it is taken back to today.
  const today = (list) => list.reduce((owed, x) => owed.mul(g).add(x), Q(0)).div(g.pow(years)), [a, b] = [today(keep), today(change)];
  let factor = Q(1); const rows = keep.map((x, y) => { const r = { year: Q(y), keep: x, replace: change[y], saved: x.sub(change[y]), factor, "saved today": money(x.sub(change[y]).mul(factor), round) }; factor = R.trim(factor.div(g)); return r; });
  check("replace_or_keep", { price, ...maybe("old_value", old_value, "0"), old_costs: old_costs.join(" "), new_costs: new_costs.join(" "), ...maybe("old_end", old_end, "0"), ...maybe("new_end", new_end, "0"), percent, ...maybe("book_value", book_value, "0"), ...maybe("round", round, "2") }, {
    ...paid(a.sub(b), round), steps: { "keeping today": money(a, round), "replacing today": money(b, round) },
    test: (reply) => first(tableFault(reply, "Years", [...rows, { year: "total", keep: sum(keep), replace: sum(change), saved: sum(keep).sub(sum(change)), "saved today": money(a.sub(b), round) }]), Q(book_value).sign ? amounts("Not counted", [["value of the old machine in the books", book_value]])(reply) : ""),
  });
}
for (const bad of [{ price: "-1" }, { new_costs: "5 6" }, { old_costs: "", new_costs: "" }, { old_costs: "-5" }, { percent: "-1" }, { percent: "1001" }, { old_value: "-1" }]) t.refuses("replace_or_keep", { price: "10", old_costs: "5", new_costs: "4", percent: "10", ...bad });
for (let n = 0; n < 200; n++) {
  const costs = t.list(1, 6, (i) => { const from = t.one([0, 1, t.pick(0, 15)]), to = t.chance(60) ? t.pick(from, from + t.one([1, 5, 20])) : undefined; return [`Cost ${i + 1}`, t.chance(80) ? choiceMore() : `-${t.decimal(1, 90000)}`, from, to, t.chance(40) ? t.decimal(-20, 15) : undefined]; }), percent = choiceRate(), units = t.chance(50) ? choiceCount() : undefined, round = way(), g = grow(percent);
  const last = Math.max(...costs.map((c) => c[3] ?? c[2])), years = Array.from({ length: last + 1 }, () => Q(0)), all = costs.map(() => Q(0)), today = costs.map(() => Q(0)), factors = [Q(1)];
  for (let y = 1; y <= last; y++) factors.push(R.trim(factors[y - 1].div(g)));
  costs.forEach((c, i) => { let x = Q(c[1]); for (let y = c[2]; y <= (c[3] ?? c[2]); y++) { years[y] = years[y].add(x); all[i] = all[i].add(x); today[i] = today[i].add(x.mul(factors[y])); x = R.trim(x.mul(grow(c[4] ?? 0))); } });
  const now = sum(today), plain = sum(all), even = last ? now.div(sum(factors.slice(1))) : null, r = (x) => money(x, round);
  if (r(now).sub(now.round(20)).abs().lt("0.000000000000000001") && round !== "none" && percent !== "0") continue;
  check("life_cycle_cost", { costs: choiceRows(costs), percent, units, ...maybe("round", round, "2") }, {
    value: r(now), exact: round !== "none", steps: { "all costs": r(plain), ...(last ? { "cost for a year": r(even) } : {}), ...(units ? { "cost of one": now.div(units) } : {}) },
    test: (reply) => {
      const table = reply.answer.tables.find((x) => x.name === "Years"), kept = years.map((x, y) => ({ year: Q(y), cost: r(x), factor: factors[y], today: r(x.mul(factors[y])) })).filter((_, y) => table?.rows.length === years.length + 1 || years[y].sign || costs.some((c) => c[2] <= y && y <= (c[3] ?? c[2])));
      return first(tableFault(reply, "Years", [...kept, { year: "total", cost: r(plain), today: r(now) }]), tableFault(reply, "Costs", [...costs.map((c, i) => ({ cost: c[0], "all years": r(all[i]), today: r(today[i]), ...(now.sign > 0 ? { percent: today[i].div(now).mul(100) } : {}) })), { cost: "total", "all years": r(plain), today: r(now) }], { within: Q("0.00000001") }));
    },
  });
}
for (const bad of [{ costs: "" }, { costs: "A=5=-1" }, { costs: "A=5=3=2" }, { costs: "A=5=1=101" }, { costs: "A=5=1=2=-100" }, { units: "0" }, { percent: "-1" }, { costs: "A=5=0;A=6=1" }, { costs: "A=5" }]) t.refuses("life_cycle_cost", { costs: "A=5=0", percent: "10", ...bad });

// Prices -------------------------------------------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const on = t.one(["cost", "price", "capital"]), variable = t.one([choicePrice(), "0"]), units = t.one(["1", choiceCount()]), fixed = t.one(["0", choiceCash()]), percent = on === "price" ? t.decimal(0, 95) : t.one(["0", t.decimal(0, 90), "150"]), capital = on === "capital" ? choiceMore() : undefined, round = way(), cost = Q(variable).add(Q(fixed).div(units));
  // The price at which the profit is what was wanted: a part of the cost, of the price, or of the capital.
  const price = on === "cost" ? cost.add(cost.percent(percent)) : on === "price" ? cost.mul(100).div(Q(100).sub(percent)) : Q(variable).mul(units).add(fixed).add(Q(capital).percent(percent)).div(units);
  check("cost_plus_price", { variable, ...maybe("fixed", fixed, "0"), ...maybe("units", units, "1"), percent, on, capital, ...maybe("round", round, "2") }, { ...paid(price, round), steps: { "cost of one": cost, "profit in one": price.sub(cost), price } });
}
for (const bad of [{ variable: "-1" }, { units: "0" }, { percent: "100", on: "price" }, { on: "capital" }, { on: "capital", capital: "0" }, { on: "all" }, { percent: "-1" }, { percent: "10001" }]) t.refuses("cost_plus_price", { variable: "10", percent: "20", on: "cost", ...bad });
for (let n = 0; n < 200; n++) {
  const price = choiceMore(), profit_on = t.one(["cost", "price"]), percent = t.one([() => "0", () => t.decimal(0, 95), () => String(t.pick(1, 50)), () => (profit_on === "cost" ? "150" : "20")])(), round = way(), parts = t.chance(60) ? t.list(1, 7, (i) => [`Part ${i + 1}`, t.one(["0", partOf(price, 0, 40)]), String(t.pick(i ? 0 : 1, 50))]) : undefined, cost = !parts && t.chance(60) ? t.one([partOf(price, 30, 130), "0"]) : undefined;
  const allowed = profit_on === "price" ? Q(price).sub(Q(price).percent(percent)) : Q(price).mul(100).div(Q(percent).add(100)), a = money(allowed, round), now = parts ? sum(parts.map((p) => Q(p[1]))) : cost === undefined ? null : Q(cost), weights = parts && sum(parts.map((p) => Q(p[2])));
  check("target_cost", { price, percent, profit_on, cost, parts: parts && choiceRows(parts), ...maybe("round", round, "2") }, {
    ...paid(allowed, round), steps: { ...(now ? { "cost today": now, "to save": now.sub(a), ...(now.sign ? { "to save in percent": now.sub(a).div(now).mul(100) } : {}) } : {}) },
    test: (reply) => {
      const lines = amounts("Target", [["price", price], ["allowed cost", a], ...(now ? [["cost today", now], ["to save", now.sub(a)]] : [])])(reply);
      if (lines || !parts) return lines;
      const places = round === "none" ? 15 : Number(round.split(" ")[0]), share = choiceShares(a, parts.map((p) => p[2]), places);
      return tableFault(reply, "Parts", [...parts.map((p, i) => ({ part: p[0], "cost today": Q(p[1]), "allowed cost": share[i], "to save": Q(p[1]).sub(share[i]), ...(Q(p[1]).sign ? { "value index": Q(p[2]).div(weights).div(Q(p[1]).div(now)) } : { "value index": "" }) })), { part: "total", "cost today": now, "allowed cost": a, "to save": now.sub(a) }]);
    },
  });
}
for (const bad of [{ price: "0" }, { percent: "100" }, { percent: "-1" }, { cost: "5", parts: "A=5=1" }, { cost: "-1" }, { parts: "A=5=0" }, { parts: "A=5=1;A=6=1" }, { profit_on: undefined }]) t.refuses("target_cost", { price: "100", percent: "10", profit_on: "price", ...bad });
for (let n = 0; n < 260; n++) {
  const by = t.one(["line", "line", "points"]), lost = Q(t.one([t.decimal(0.1, 90), String(t.pick(1, 60))])), at0 = lost.mul(t.decimal(10, 500)), variable = t.one([t.decimal(0, 200), "0", "40"]), fixed = t.one(["0", choiceCash()]), round = by === "line" ? way() : t.one(["2", "2", "3"]), seen = new Set();
  const points = t.list(by === "line" ? 2 : 1, t.one([2, 5, 12]), () => { const p = t.one([() => String(t.pick(1, 480)), () => t.decimal(1, 480)])(); return [p, at0.sub(lost.mul(p)).max(0).mul(t.one([Q(1), Q(t.pick(90, 110), 100n)])).round(t.one([0, 2])).text()]; }).filter((p) => !seen.has(Q(p[0]).text()) && seen.add(Q(p[0]).text()));
  const most = t.chance(35) ? t.one([at0.div(4), at0.div(20), at0]).round(1, "up").text() : undefined, given = { points: choiceRows(points), variable, ...maybe("fixed", fixed, "0"), by, most, ...maybe("round", round, "2") };
  if (by === "points") {
    const earn = points.map((p) => (most === undefined ? Q(p[1]) : Q(p[1]).min(most)).mul(Q(p[0]).sub(variable)).sub(fixed)), best = earn.reduce((b, x, i) => (x.gt(earn[b]) ? i : b), 0);
    check("best_price", given, { ...paid(Q(points[best][0]), round), steps: Object.fromEntries(points.map((p, i) => [`profit at a price of ${Q(p[0]).text()}`, earn[i]])) });
    continue;
  }
  if (points.length < 2) { t.refuses("best_price", given); continue; }
  const m = points.length, xs = points.map((p) => Q(p[0])), ys = points.map((p) => Q(p[1])), [sx, sy, sxx, sxy] = [sum(xs), sum(ys), sum(xs.map((x) => x.mul(x))), sum(xs.map((x, i) => x.mul(ys[i])))], all = Q(m).mul(sxx).sub(sx.mul(sx)), b = Q(m).mul(sxy).sub(sx.mul(sy)).div(all).neg(), a = sy.mul(sxx).sub(sx.mul(sxy)).div(all);
  if (b.sign <= 0 || a.sub(b.mul(variable)).sign <= 0) { t.refuses("best_price", given); continue; }
  const sold = (p) => { const q = a.sub(b.mul(p)).max(0); return most === undefined ? q : q.min(most); }, earn = (p) => sold(p).mul(Q(p).sub(variable)).sub(fixed);
  // The place of the highest profit, by cutting the prices where nothing better can be.
  let low = Q(variable), high = a.div(b); for (let i = 0; i < 90; i++) { const [l, r] = [R.trim(low.mul(2).add(high).div(3)), R.trim(low.add(high.mul(2)).div(3))]; if (earn(l).lt(earn(r))) low = l; else high = r; }
  let best = a.div(b).add(variable).div(2); if (most !== undefined && a.sub(b.mul(best)).gt(most)) best = a.sub(most).div(b);
  t.holds("best_price", given, best.sub(low).abs().lt("0.0000001") && [1, 10, 1000].every((s) => [best.add(Q(1n, BigInt(s))), best.sub(Q(1n, BigInt(s)))].every((p) => earn(p).cmp(earn(best)) <= 0)), `another price brings more: ${low}, not ${best}`);
  const shown = money(best, round);
  check("best_price", given, { ...paid(best, round), within: Q(1n, 10n ** 11n), test: (reply) => { const at = (x) => Q(reply.answer.steps.find((s) => s.name === x)?.value ?? 0), size = a.abs().add(1).div(10n ** 11n); for (const [x, want, scale] of [["lost for each step of the price", b, size], ["sold at a price of 0", a, size], ["price at which nothing is sold", a.div(b), Q("0.000001")], ["best price", best, Q("0.000001")], ["quantity", sold(shown), size.mul(1000)], ["profit", earn(shown), size.mul(1000000)]]) if (at(x).sub(want).abs().gt(scale)) return `${x} is ${at(x)}, not ${want}`; return ""; } });
}
for (const bad of [{ points: "100=50" }, { points: "100=50;100=60" }, { points: "100=50;120=60" }, { points: "100=50;120=50" }, { variable: "500" }, { most: "0" }, { points: "100=50;120=-4" }, { variable: "-1" }, { by: "curve" }, { points: "" }]) t.refuses("best_price", { points: "100=50;120=40", variable: "60", by: "line", ...bad });
for (let n = 0; n < 220; n++) {
  const units = choiceCount(), variable = t.decimal(0, 100), free = t.one(["0", units, partOf(units, 0, 99, 3), choiceCount()]), outside_price = t.chance(75) ? t.decimal(0, 250) : undefined, outside_variable = outside_price !== undefined && t.chance(60) ? t.decimal(0, 110) : undefined, buy_price = t.chance(50) ? t.decimal(0, 250) : undefined, final_price = t.chance(50) ? t.decimal(0, 500) : undefined, final_costs = final_price !== undefined && t.chance(70) ? t.decimal(0, 90) : undefined;
  const away = outside_price === undefined ? Q(0) : Q(units).sub(free).max(0), missed = away.mul(Q(outside_price ?? 0).sub(outside_variable ?? variable)).max(0);
  // The seller loses nothing when what it gets covers its costs and what it would have earned outside.
  const low = Q(units).mul(variable).add(missed).div(units), highs = [buy_price && Q(buy_price), final_price && Q(final_price).sub(final_costs ?? 0)].filter((x) => x), high = highs.length ? highs.reduce((a, b) => a.min(b)) : null;
  const given = { units, variable, ...maybe("free", free, "0"), outside_price, outside_variable, buy_price, final_price, final_costs };
  if (high && high.sign < 0) { const r = ask("transfer_price", given); if (!r.ok) continue; }
  check("transfer_price", given, { value: low, steps: { "displaced units": away, "lost outside": missed, ...(high ? { "highest price": high, "gain of the company": high.sub(low).mul(units) } : {}) } });
}
for (const bad of [{ units: "0" }, { variable: "-1" }, { free: "-1" }, { outside_price: "-1" }, { buy_price: "-1" }]) t.refuses("transfer_price", { units: "10", variable: "5", ...bad });

// Quality, the narrowest machine, stock that comes just in time ------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 160; n++) {
  const lines = t.list(1, 12, (i) => [`Line ${i + 1}`, t.one(["prevention", "checking", "inside", "outside"]), choiceMore()]), sales = t.chance(50) ? choiceMore() : undefined, of = (...g) => sum(lines.filter((l) => g.includes(l[1])).map((l) => Q(l[2]))), all = sum(lines.map((l) => Q(l[2])));
  const sums = [["prevention", of("prevention")], ["checking", of("checking")], ["faults found inside", of("inside")], ["faults found by customers", of("outside")], ["cost of good quality", of("prevention", "checking")], ["cost of bad quality", of("inside", "outside")], ["cost of quality", all]];
  check("quality_cost", { lines: choiceRows(lines), sales }, { value: all, exact: true, steps: Object.fromEntries(sums.slice(4)), test: (reply) => tableFault(reply, "Quality", [...lines.map((l) => [l[0], Q(l[2])]), ...sums].map(([line, x]) => ({ line, amount: x, "percent of all": x.div(all).mul(100), "percent of sales": sales ? x.div(sales).mul(100) : "" }))) });
}
for (const bad of [{ lines: "" }, { lines: "A=repair=5" }, { lines: "A=inside=-5" }, { sales: "0" }]) t.refuses("quality_cost", { lines: "A=inside=5", ...bad });
for (let n = 0; n < 180; n++) {
  const goods = t.list(1, 8, (i) => { const price = choicePrice(); return [`Good ${i + 1}`, price, t.one([partOf(price, 0, 100), partOf(price, 90, 130), "0"]), t.one([String(t.pick(1, 9)), t.decimal(0.1, 9)]), t.one(["0", String(t.pick(1, 900)), t.decimal(0, 90)])]; }), hours = sum(goods.map((g) => Q(g[3]).mul(g[4]))), available = hours.mul(Q(t.pick(98, 200), 100n)).round(2, "up").max(1).text(), costs = choiceMore(), given = { products: choiceRows(goods), available, costs };
  if (hours.gt(available)) { t.refuses("throughput", given); continue; }
  const got = goods.map((g) => Q(g[4]).mul(Q(g[1]).sub(g[2]))), each = goods.map((g) => Q(g[1]).sub(g[2])), rate = goods.map((g, i) => each[i].div(g[3])), hour = Q(costs).div(available), order = goods.map((_, i) => i).sort((a, b) => rate[b].cmp(rate[a]) || a - b), all = sum(got);
  check("throughput", given, { value: all.div(costs), steps: { "cost of one hour": hour, "hours used": hours, throughput: all, profit: all.sub(costs) }, test: (reply) => tableFault(reply, "Products", [...order.map((i, k) => ({ rank: Q(k + 1), product: goods[i][0], "throughput of one": each[i], "throughput of one hour": rate[i], ratio: rate[i].div(hour), units: Q(goods[i][4]), hours: Q(goods[i][3]).mul(goods[i][4]), throughput: got[i] })), { product: "total", hours, throughput: all }]) });
}
for (const bad of [{ products: "" }, { products: "A=5=1=0=1" }, { products: "A=5=1=1=11" }, { available: "0" }, { costs: "0" }, { products: "A=5=1=1=1;A=5=1=1=1" }, { products: "A=5=-1=1=1" }]) t.refuses("throughput", { products: "A=5=1=1=1", available: "10", costs: "5", ...bad });
for (let n = 0; n < 160; n++) {
  const stock_now = choiceCash(), stock_later = t.one(["0", partOf(stock_now, 0, 100), choiceCash()]), percent = t.one(["0", "18", t.decimal(0, 60)]), round = way(), changes = t.chance(75) ? t.list(1, 7, (i) => [`Cost ${i + 1}`, t.one(["0", choiceCash()]), t.one([undefined, choiceCash()])]) : undefined, each = (changes ?? []).map((c) => Q(c[1]).sub(c[2] ?? 0)), free = Q(stock_now).sub(stock_later), less = money(free.percent(percent), round), before = money(Q(stock_now).percent(percent), round), all = less.add(sum(each));
  check("just_in_time", { stock_now, stock_later, percent, changes: changes && choiceRows(changes), ...maybe("round", round, "2") }, { ...paid(all, round), steps: { "money set free": free, "saved on the stock": less, ...(changes ? { "saved on other costs": sum(each) } : {}) }, test: (reply) => tableFault(reply, "Year", [{ cost: "cost of the stock", now: before, later: before.sub(less), saved: less }, ...(changes ?? []).map((c, i) => ({ cost: c[0], now: Q(c[1]), later: Q(c[2] ?? 0), saved: each[i] })), { cost: "total", now: before.add(sum((changes ?? []).map((c) => Q(c[1])))), later: before.sub(less).add(sum((changes ?? []).map((c) => Q(c[2] ?? 0)))), saved: all }]) });
}
for (const bad of [{ stock_now: "-1" }, { stock_later: "-1" }, { percent: "-1" }, { percent: "1001" }, { changes: "A=5=4;A=5=4" }, { changes: "A=-5=4" }]) t.refuses("just_in_time", { stock_now: "100", stock_later: "50", percent: "10", ...bad });

// Learning ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------
/** The part of the first time that unit 1, 2, 3 ... takes. Twice the number is once more the learning rate. */
function practice(percent, most) {
  const index = R.ln(Q(percent).div(100)).div(R.ln(2)), all = [null, Q(1)];
  for (let x = 2; x <= most; x++) { let p = 2; while (p * p <= x && x % p) p += 1; if (x % p) p = x; all.push(R.trim(p === x ? (x === 2 ? Q(percent).div(100) : R.pow(x, index)) : all[p].mul(all[x / p]))); }
  return { index, all };
}
for (let n = 0; n < 200; n++) {
  const first_ = t.one([() => "100", () => t.decimal(0.1, 5000), () => String(t.pick(1, 900))])(), percent = t.one([() => "80", () => "90", () => "100", () => String(t.pick(50, 99)), () => t.decimal(60, 100)])(), by = t.one(["average", "unit"]), before = t.one([0, 0, t.pick(1, 20), t.pick(1, 120)]), units = t.one([1, 2, t.pick(1, 16), t.pick(1, 150)]), hour_rate = t.chance(50) ? t.decimal(0, 400) : undefined, { index, all } = practice(percent, before + units);
  // Wright: the average of the first x is known, so unit x is what the total grows by. Crawford: unit x is known.
  const unit = (x) => Q(first_).mul(by === "unit" ? all[x] : x === 1 ? 1 : all[x].mul(x).sub(all[x - 1].mul(x - 1))); let time = Q(0), old = Q(0);
  for (let x = 1; x <= before + units; x++) { if (x <= before) old = old.add(unit(x)); else time = time.add(unit(x)); }
  const reply = check("learning_curve", { first: first_, percent, units, ...maybe("before", before, 0), by, hour_rate }, { value: time, within: Q(1n, 10n ** 12n), steps: { "learning index": index, "average time": time.div(units), ...(before ? { "time of the units before": old } : {}), ...(hour_rate ? { cost: time.mul(hour_rate) } : {}) }, test: (reply) => { const s = (x) => Q(reply.answer.steps.find((y) => y.name === x)?.value ?? -1); for (const [x, want] of [["time of all units", time.add(old)], ["time of the last unit", unit(before + units)]]) if (s(x).sub(want).abs().gt(time.add(old).add(1).div(10n ** 12n))) return `${x} is ${s(x)}, not ${want}`; return ""; } });
  if (reply && before) { const [a, b] = [ask("learning_curve", { first: first_, percent, units: before + units, by }), ask("learning_curve", { first: first_, percent, units: before, by })]; t.holds("learning_curve", { first_, percent, before, units }, a.ok && b.ok && Q(a.value).sub(b.value).sub(time).abs().lt(Q(a.value).add(1).div(10n ** 12n)), "the units before and these are not all units"); }
}
// So many units that only doubling tells: 2^20 units take (2 x 80%)^20 times as long as the first one.
check("learning_curve", { first: "100", percent: "80", units: String(2 ** 20), by: "average" }, { value: Q(100).mul(Q("1.6").pow(20)), within: Q(1n, 10n ** 12n) });
{ const { all } = practice("85", 10000); check("learning_curve", { first: "10", percent: "85", units: "10000", by: "unit" }, { value: sum(all.slice(1).map((x) => x.mul(10))), within: Q(1n, 10n ** 11n) }); }
// Wright's own 80%: 100 hours for the first, 80 on average for two, 64 for four, 51.2 for eight.
for (const [units, right] of [["1", "100"], ["2", "160"], ["4", "256"], ["8", "409.6"]]) check("learning_curve", { first: "100", percent: "80", units, by: "average" }, { value: Q(right) });
for (const bad of [{ first: "0" }, { percent: "0" }, { percent: "101" }, { units: "0" }, { units: "1.5" }, { before: "-1" }, { units: "10001", by: "unit" }, { units: "1000000001" }, { hour_rate: "-1" }, { by: undefined }]) t.refuses("learning_curve", { first: "100", percent: "80", units: "4", by: "average", ...bad });

examples(t, (f) => f.group === "Costs and profit" || f.group === "Decisions");
t.end();
