// Claim: the functions of the group "Projects" about the worth of a project, its rates of return, machines that are replaced,
// money that is short, leasing, projects abroad and the cost and benefit for society give the right numbers, tables and
// refusals. The ones with chances are in project_risk.mjs.
//
// How the right values are worked out, with exact fractions and from the descriptions alone:
//   value today        every payment stands in a list with its year, and each one is discounted by itself
//   rates of return    Sturm's theorem on whole numbers counts them, and halving finds each one; the sign between two
//                      rates is the sign of an exact number
//   money is short     whole projects: all sets are tried. Parts: the best plan has one part at most, so every set with
//                      every part is tried, and the one in the order of the index must bring the same
//   a project          a small bookkeeping, year by year: sales, costs, book value, losses kept, tax, working capital
//   lease or buy       two lists of all payments and of all tax, each with its own time
//   break-even rent    put into lease_or_buy it must save 0; the same for the rate inside a lease and its payments
//
//   node proof/projects.mjs [seed] [--spoil]
import { Q, R, ask, sum, mean } from "./kit.mjs";
import { money, PER_YEAR, examples } from "./rounding.mjs";
import { project, coin, typed, growth, left, worth, inOrder, zeros, single, turnsOf, backAfter, writing, signAt, signsOf } from "./project_tools.mjs";

const t = project("projects");
const HUNDRED = Q(100), LAST = undefined; // LAST: a cell that is not judged
const line = (reply, name) => reply?.answer.steps.find((s) => s.name === name)?.value;
const N = (n) => Q(n);

// Average accounting return --------------------------------------------------------------------------------------------------
for (let n = 0; n < 120; n++) {
  const profits = t.list(1, t.chance(5) ? 200 : 8, () => (t.chance(80) ? t.cash() : Q(t.cash()).neg().text())), cost = t.more(), end_value = t.chance(40) ? "0" : t.chance(15) ? cost : Q(cost).percent(t.pick(0, 100)).round(4, "down").text(), working = t.chance(50) ? "0" : t.cash(), on = t.one(["average", "start"]);
  const invested = (on === "start" ? Q(cost) : Q(cost).add(end_value).div(2)).add(working), right = mean(profits.map((x) => Q(x)));
  t.ask("average_accounting_return", { profits: t.list_(profits), cost, ...t.maybe("end_value", end_value, "0"), ...t.maybe("working", working, "0"), ...t.maybe("on", on, "average") },
    { value: right.div(invested).mul(100), steps: { "average profit": right, investment: invested, "average return": right.div(invested).mul(100) } });
}
for (const bad of [{ profits: "" }, { cost: "0" }, { cost: "-5" }, { end_value: "101" }, { end_value: "-1" }, { working: "-1" }, { on: "end" }, { profits: Array(201).fill("1").join(" ") }, { cost: "1000000000000001" }, { profits: "1.00000000001" }]) t.refuses("average_accounting_return", { profits: "10 20", cost: "100", ...bad });
t.refuses("average_accounting_return", { profits: "10", cost: "100", end_value: "100.01" }, /end|cost/);

// The modified rate of return -----------------------------------------------------------------------------------------------
for (let n = 0; n < 140; n++) {
  const flows = t.chance(6) ? t.list(100, 201, (i) => (i % 9 ? t.cash() : `-${t.more()}`)) : t.flows(2, 12), last = flows.length - 1;
  // The end of a long time at a high rate has more than 28 digits, and the library refuses it; so long times have low rates.
  const low = () => t.decimal(0, 8), finance_percent = last > 50 ? low() : t.rate(), reinvest_percent = last > 50 ? low() : t.chance(20) ? finance_percent : t.rate();
  const given = { flows: t.list_(flows), finance_percent, reinvest_percent };
  const out = inOrder(flows).filter((x) => x[1].sign < 0), into = inOrder(flows).filter((x) => x[1].sign > 0);
  if (!out.length || !into.length) { t.refuses("modified_return", given); continue; }
  const paid = worth(out, finance_percent).neg(), got = R.trim(sum(into.map(([y, x]) => x.mul(growth(reinvest_percent).pow(last - y))))), ratio = got.div(paid);
  const rate = last === 1 ? ratio.sub(1).mul(100) : R.pow(R.trim(ratio), Q(1n, BigInt(last))).sub(1).mul(100);
  t.ask("modified_return", given, { value: rate, within: Q(1n, 10n ** 12n), steps: { "money out today": paid, "money in at the end": got, "modified return": rate } });
}
for (const bad of [{ flows: "-5" }, { flows: "" }, { flows: "5 5" }, { flows: "-5 -5" }, { flows: "0 0 0" }, { finance_percent: "-1" }, { finance_percent: "1000.1" }, { reinvest_percent: "-0.1" }, { reinvest_percent: "1001" }, { flows: `-1 ${Array(201).fill("1").join(" ")}` }]) t.refuses("modified_return", { flows: "-10 20 30", finance_percent: "5", reinvest_percent: "5", ...bad });
// The same money at the same rate on both sides is the usual rate of return of two amounts
t.ask("modified_return", { flows: "-100 0 121", finance_percent: "3", reinvest_percent: "7" }, { value: Q(10) });
// The example in the help of MIRR in spreadsheets: 12.61%, and 13.48% at 14%
t.ask("modified_return", { flows: "-120000 39000 30000 21000 37000 46000", finance_percent: "10", reinvest_percent: "14" }, { more: (r) => (Q(r.value).round(2).eq("13.48") ? "" : `it is ${r.value}, and the book has 13.48`) });

// All rates of return ---------------------------------------------------------------------------------------------------------
let unsure = 0;
const fromRates = () => { // amounts that have these rates, in percent: the product of (x - g), times a number
  let p = [Q(t.one([1, -1, 1000, -1000, t.pick(-50000, 50000) || 1]))];
  for (const r of t.list(1, 4, () => t.one(["0", "10", "20", "25", "50", "-50", "100", "-20", String(t.pick(-90, 300))]))) { const g = growth(r); p = [...p, Q(0)].map((x, i) => x.sub((p[i - 1] ?? Q(0)).mul(g))); }
  return p.map((x) => x.text(10));
};
for (let n = 0; n < 260; n++) {
  const flows = t.one([() => t.flows(2, 8), fromRates, fromRates, () => t.list(2, 9, () => String(t.pick(-20, 20) * 10)), () => t.list(2, 5, () => (t.chance(30) ? "0" : String(t.pick(-9, 9)))), () => t.flows(20, 201).map((x, i) => (i ? x.replace("-", "") : x))])();
  const given = { flows: t.list_(flows) }, rates = zeros(flows), nothing = flows.every((x) => Q(x).sign === 0);
  const reply = ask("all_returns", given);
  if (reply.ok && reply.value === null) { // "not certain" is an answer; it is counted, and may have no table of what is worth it
    unsure += 1;
    if (nothing) continue;
    t.ask("all_returns", given, { no_tables: ["Worth it"], more: (r) => (r.value === null && /not certain/.test(r.text) ? "" : "no number, and no word of it") });
    continue;
  }
  if (nothing) { t.ask("all_returns", given, { value: Q(0), no_tables: ["Worth it", "Rates"] }); continue; }
  const places = [Q(-100), ...rates], rows = places.map((from, i) => {
    const to = places[i + 1], x = (to ? from.add(to).div(2) : from.mul(2).add(300).max(from.add(1))).div(100).add(1).round(60);
    return [i ? { rate: from } : from, to ? { rate: to } : null, signAt(signsOf(flows), x) > 0n ? "above 0" : "below 0"];
  });
  t.ask("all_returns", given, { value: N(rates.length), within: Q(1n, 10n ** 9n), steps: { "rates of return": N(rates.length) },
    tables: { ...(rates.length ? { Rates: { columns: ["number", "percent"], rows: rates.map((r, i) => [N(i + 1), { rate: r }]) } } : {}), "Worth it": { columns: ["from", "to", "net present value"], rows } }, no_tables: rates.length ? [] : ["Rates"] });
}
t.ask("all_returns", { flows: "-1000 2300 -1320" }, { value: Q(2), steps: { "changes of sign": Q(2), "rates of return": Q(2) }, tables: { Rates: { columns: ["number", "percent"], rows: [[Q(1), Q(10)], [Q(2), Q(20)]] }, "Worth it": { columns: ["from", "to", "net present value"], rows: [[Q(-100), Q(10), "below 0"], [Q(10), Q(20), "above 0"], [Q(20), null, "below 0"]] } } });
// Lorie and Savage (1955), the oil pump: -1600 10000 -10000 has 25% and 400%
t.ask("all_returns", { flows: "-1600 10000 -10000" }, { value: Q(2), tables: { Rates: { columns: ["number", "percent"], rows: [[Q(1), Q(25)], [Q(2), Q(400)]] } } });
t.ask("all_returns", { flows: "-1 2 -1" }, { value: Q(1), tables: { "Worth it": { columns: ["from", "to", "net present value"], rows: [[Q(-100), Q(0), "below 0"], [Q(0), null, "below 0"]] } } });
for (const flows of ["5", "", "a b", Array(202).fill("1").join(" "), "1 1000000000000001"]) t.refuses("all_returns", { flows });

// Profitability index ---------------------------------------------------------------------------------------------------------
for (let n = 0; n < 140; n++) {
  const flows = t.chance(5) ? t.flows(100, 201) : t.flows(2, 10), percent = t.rate(), on = t.one(["first", "all"]), given = { flows: t.list_(flows), percent, ...t.maybe("on", on, "first") };
  const all = inOrder(flows), out = all.filter((x) => x[1].sign < 0);
  if (on === "first" ? all[0][1].sign >= 0 : !out.length) { t.refuses("profitability_index", given); continue; }
  const invested = on === "first" ? all[0][1].neg() : worth(out, percent).neg(), back = worth(all, percent).add(invested);
  t.ask("profitability_index", given, { value: back.div(invested), steps: { "brought back": back, invested, "net present value": back.sub(invested), "profitability index": back.div(invested) } });
}
for (const bad of [{ flows: "0 5" }, { flows: "5 5" }, { flows: "5 5", on: "all" }, { percent: "-1" }, { percent: "1001" }, { flows: "-5" }]) t.refuses("profitability_index", { flows: "-10 20 30", percent: "5", ...bad });

// Machines with different lives -----------------------------------------------------------------------------------------------
/** The cost a year: the equal amount that is worth the same, and today's cost payment by payment. */
const perYear = (payments, years, percent) => { const f = left(percent, years), today = sum(payments.map(([y, x]) => Q(x).mul(f[y]))), factor = sum(f.slice(1, years + 1)); return { today, factor, year: today.div(factor) }; };
for (let n = 0; n < 130; n++) {
  const percent = t.rate(), round = t.way(), names = t.list(1, t.chance(5) ? 30 : 5, (i) => `M${i + 1}`);
  const list = names.map((name) => ({ name, price: t.cash(), years: String(t.chance(4) ? t.pick(50, 200) : t.pick(1, 12)), cost: t.chance(20) ? undefined : t.cash(), end_value: t.chance(50) ? undefined : t.cash() }));
  if (list.length > 2 && t.chance(20)) list[2] = { ...list[0], name: "Twin" };
  const right = list.map((m, i) => { const years = Number(m.years); return { ...m, i, ...perYear([[0, m.price], ...Array.from({ length: years }, (_, y) => [y + 1, m.cost ?? 0]), [years, Q(m.end_value ?? 0).neg()]], years, percent) }; });
  const order = [...right].sort((a, b) => a.year.cmp(b.year) || a.i - b.i), steps = {};
  for (const m of right) Object.assign(steps, { [`${m.name} today`]: coin(m.today, round), [`${m.name} factor`]: m.factor, [`${m.name} a year`]: coin(m.year, round) });
  t.ask("equivalent_yearly_cost", { machines: t.rows(["name", "price", "years", "cost", "end_value"], list), percent, ...t.maybe("round", round, "2") },
    { value: order[0].year, round, steps: { ...steps, "lowest cost a year": coin(order[0].year, round) }, tables: { Machines: { columns: ["rank", "machine", "years", "cost today", "factor", "cost a year"], rows: order.map((m, i) => [N(i + 1), m.name, Q(m.years), coin(m.today, round), m.factor, coin(m.year, round)]) } } });
}
for (const bad of [{ machines: "" }, { machines: "A=5=0=1" }, { machines: "A=5=201=1" }, { machines: "A=5=1.5=1" }, { machines: "A=-5=2=1" }, { machines: "A=5=2=-1" }, { machines: "A=5=2=1=-1" }, { machines: "A=5=2=1;A=6=2=1" }, { percent: "-1" }, { percent: "1000.5" }, { machines: "=5=2=1" }, { machines: Array.from({ length: 101 }, (_, i) => `M${i}=5=2=1`).join(";") }]) t.refuses("equivalent_yearly_cost", { machines: "A=5=3=1", percent: "5", ...bad });

// When to replace ----------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 130; n++) {
  const last = t.chance(5) ? t.pick(40, 100) : t.pick(1, 10), price = t.cash(), percent = t.rate(), round = t.way(), flat = t.chance(10);
  let run = Q(t.cash()), value = Q(price);
  const costs = [], values = [];
  for (let y = 0; y < last; y++) { costs.push(flat ? "100" : t.chance(85) ? run.text() : t.cash()); run = run.mul(t.pick(100, 150)).div(100).round(2); value = value.percent(t.pick(50, 95)).round(2); values.push(flat ? price : t.chance(85) ? value.text() : t.cash()); }
  const all = values.map((v, i) => ({ n: i + 1, v, ...perYear([[0, price], ...costs.slice(0, i + 1).map((c, y) => [y + 1, c]), [i + 1, Q(v).neg()]], i + 1, percent) }));
  let best = all[0]; for (const x of all) if (x.year.lt(best.year)) best = x;
  t.ask("replacement_time", { price, costs: t.list_(costs), values: t.list_(values), percent, ...t.maybe("round", round, "2") },
    { value: N(best.n), steps: { "cost today": coin(best.today, round), "annuity factor": best.factor, "cost a year": coin(best.year, round), "replace after": N(best.n) }, tables: { Years: { columns: ["years", "value then", "cost today", "factor", "cost a year"], rows: all.map((x) => [N(x.n), typed(x.v, round), coin(x.today, round), x.factor, coin(x.year, round)]) } } });
}
for (const bad of [{ price: "-1" }, { costs: "" }, { values: "1" }, { values: "1 2 3" }, { costs: "1 -2" }, { values: "1 -2" }, { percent: "-1" }, { percent: "1001" }, { costs: Array(101).fill("1").join(" "), values: Array(101).fill("1").join(" ") }]) t.refuses("replacement_time", { price: "10", costs: "1 2", values: "5 4", percent: "5", ...bad });

// When to stop --------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 130; n++) {
  const flows = t.chance(5) ? t.flows(60, 201) : t.flows(2, 10), percent = t.rate(), round = t.way(), values = flows.slice(1).map(() => t.cash());
  if (t.chance(8)) { flows.fill("0", 1); values.fill("0"); }
  const all = values.map((v, i) => { const until = worth(inOrder(flows.slice(0, i + 2)), percent), sale = worth([[i + 1, v]], percent); return { n: i + 1, until, sale, all: until.add(sale) }; });
  let best = all[0]; for (const x of all) if (x.all.gt(best.all)) best = x;
  const end = all.at(-1);
  t.ask("abandonment", { flows: t.list_(flows), values: t.list_(values), percent, ...t.maybe("round", round, "2") },
    { value: N(best.n), steps: { "stopped at the end": coin(end.all, round), "stopped at the best time": coin(best.all, round), "gained by stopping early": coin(best.all.sub(end.all), round), "stop after": N(best.n) },
      tables: { Stops: { columns: ["stop after", "until then", "sale today", "net present value"], rows: all.map((x) => [N(x.n), coin(x.until, round), coin(x.sale, round), coin(x.all, round)]) } },
      more: (r) => (/not begin/.test(JSON.stringify(r.answer.steps)) === best.all.sign < 0 ? "" : `the best time brings ${best.all.text(4)}, and the note about not beginning is ${/not begin/.test(JSON.stringify(r.answer.steps)) ? "there" : "missing"}`) });
}
for (const bad of [{ flows: "-5" }, { values: "1" }, { values: "1 2 3" }, { values: "1 -1" }, { percent: "-1" }, { percent: "1001" }]) t.refuses("abandonment", { flows: "-10 5 5", values: "4 3", percent: "5", ...bad });

// Money is short -----------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 190; n++) {
  const by = t.one(["whole", "whole", "parts"]), round = t.way(), small = t.chance(50), many = by === "parts" ? t.pick(1, 12) : t.chance(3) ? 17 : t.pick(1, 10);
  const list = Array.from({ length: many }, (_, i) => ({ name: `P${i + 1}`, cost: small ? String(t.pick(1, 9) * 10) : t.more(), npv: small ? String(t.pick(-3, 12)) : t.chance(85) ? t.cash() : `-${t.more()}`, one_of: by === "whole" && t.chance(25) ? t.one(["site", "road"]) : undefined }));
  const all = sum(list.map((p) => Q(p.cost))), budget = t.one(["0", all.text(), all.percent(t.pick(1, 120)).round(2, "down").text(), small ? String(t.pick(0, 30) * 10) : t.cash()]);
  const index = list.map((p) => Q(p.npv).div(p.cost)), order = list.map((_, i) => i).sort((a, b) => index[b].cmp(index[a]) || a - b);
  let part;
  if (by === "whole") {
    // All numbers as whole units, so that every set can be tried
    const unit = 10n ** 10n, cost = list.map((p) => Q(p.cost).mul(unit).top), npv = list.map((p) => Q(p.npv).mul(unit).top), most = Q(budget).mul(unit).top, good = list.map((_, i) => i).filter((i) => npv[i] > 0n);
    let best = { c: 0n, v: 0n, set: [] };
    const first = (a, b) => { for (let i = 0; i < many; i++) if (a.includes(i) !== b.includes(i)) return a.includes(i); return false; };
    for (let m = 1; m < 2 ** good.length; m++) {
      let c = 0n, v = 0n; for (let k = 0; k < good.length; k++) if ((m >> k) & 1) { c += cost[good[k]]; v += npv[good[k]]; }
      if (c > most || v < best.v || (v === best.v && c > best.c)) continue;
      const set = good.filter((_, k) => (m >> k) & 1), words = set.map((i) => list[i].one_of).filter(Boolean);
      if (new Set(words).size < words.length) continue;
      if (v > best.v || c < best.c || first(set, best.set)) best = { c, v, set };
    }
    part = list.map((_, i) => Q(best.set.includes(i) ? 1 : 0));
  } else {
    part = list.map(() => Q(0)); let rest = Q(budget);
    for (const i of order) if (index[i].sign > 0) { part[i] = rest.div(list[i].cost).min(1); rest = rest.sub(part[i].mul(list[i].cost)); }
    // Nothing better: every set of whole projects, with a part of one more
    if (many <= 7) {
      const now = sum(part.map((x, i) => x.mul(list[i].npv))); let best = Q(0);
      for (let m = 0; m < 2 ** many; m++) { const set = list.filter((_, i) => (m >> i) & 1), c = sum(set.map((p) => Q(p.cost))), v = sum(set.map((p) => Q(p.npv))); if (c.gt(budget)) continue; best = best.max(v); list.forEach((p, i) => { if (!((m >> i) & 1)) best = best.max(v.add(Q(budget).sub(c).div(p.cost).min(1).mul(p.npv))); }); }
      if (!best.eq(now)) throw new Error("the proof itself is wrong: the order of the index is not the best");
    }
  }
  const spent = sum(part.map((x, i) => x.mul(list[i].cost))), brings = sum(part.map((x, i) => x.mul(list[i].npv)));
  t.ask("capital_rationing", { projects: t.rows(["name", "cost", "npv", "one_of"], list), budget, by, ...t.maybe("round", round, "2") },
    { value: brings, round, steps: { spent: coin(spent, round), "left over": coin(Q(budget).sub(spent), round), "net present value": coin(brings, round) },
      tables: { Projects: { columns: ["project", "cost", "net present value", "index", "taken", "spent", "brings"], rows: [...order.map((i) => [list[i].name, typed(list[i].cost, round), typed(list[i].npv, round), index[i], part[i].mul(100), coin(part[i].mul(list[i].cost), round), coin(part[i].mul(list[i].npv), round)]), ["total", null, null, null, null, coin(spent, round), coin(brings, round)]] } } });
}
// Brealey, Myers and Allen: 10 million for A (10, npv 21), B (5, npv 16), C (5, npv 12): B and C
t.ask("capital_rationing", { projects: "A=10=21;B=5=16;C=5=12", budget: "10", by: "whole" }, { value: Q(28), round: "2" });
for (const bad of [{ projects: "" }, { projects: "A=0=5" }, { projects: "A=-1=5" }, { projects: "A=5=5;A=6=6" }, { budget: "-1" }, { by: "half" }, { by: undefined }, { projects: Array.from({ length: 21 }, (_, i) => `P${i}=5=5`).join(";") }, { by: "parts", projects: "A=5=5=site;B=5=5=site" }, { by: "parts", projects: Array.from({ length: 1001 }, (_, i) => `P${i}=5=5`).join(";") }]) t.refuses("capital_rationing", { projects: "A=5=5;B=5=4", budget: "7", by: "whole", ...bad });
t.ask("capital_rationing", { projects: Array.from({ length: 20 }, (_, i) => `P${i}=${10 + i}=${30 + 3 * i}`).join(";"), budget: "1000", by: "whole" }, { value: Q(20 * 30 + 3 * 190), round: "2" });
t.ask("capital_rationing", { projects: Array.from({ length: 1000 }, (_, i) => `P${i}=5=5`).join(";"), budget: "2502.5", by: "parts" }, { value: Q("2502.5"), round: "2" });
{ // 20 projects that fit in very many ways: the best sum is found with a table of all amounts
  for (let k = 0; k < 4; k++) {
    const list = Array.from({ length: 20 }, (_, i) => ({ name: `P${i}`, cost: t.pick(20, 99), npv: t.pick(20, 99) })), budget = t.pick(300, 900), best = Array(budget + 1).fill(0);
    for (const p of list) for (let c = budget; c >= p.cost; c--) best[c] = Math.max(best[c], best[c - p.cost] + p.npv);
    t.ask("capital_rationing", { projects: list, budget, by: "whole" }, { value: Q(best[budget]), round: "2" });
  }
}

// Writing off, as it can be asked ----------------------------------------------------------------------------------------------
function wayOff(price, years) {
  const method = t.one(["straight", "straight", "declining", "none", "own"]), way = { method }, given = { ...t.maybe("method", method, "straight") };
  if (method === "straight" || method === "declining") {
    if (t.chance(50)) given.life = way.life = String(t.chance(5) ? t.pick(100, 200) : t.pick(1, years + 4));
    if (t.chance(40)) given.residual = way.residual = t.chance(10) ? price : Q(price).percent(t.pick(0, 60)).round(2, "down").text();
  }
  if (method === "declining") given.write_percent = way.write_percent = t.one(["40", "25", "15", "99.5", t.decimal(1, 99)]);
  if (method === "own") { way.write_off = []; let rest = Q(price); for (let y = 0, k = t.pick(1, years); y < k; y++) { const x = t.chance(20) ? rest : rest.percent(t.pick(0, 70)).round(2, "down"); way.write_off.push(x.text()); rest = rest.sub(x); } given.write_off = t.list_(way.write_off); }
  return { given, way };
}
/** One number for all years or one for each: what is asked, and the list. */
function each(years, make, standard) {
  if (standard !== undefined && t.chance(30)) return { given: undefined, list: Array(years).fill(standard) };
  if (t.chance(50)) { const x = make(); return { given: x, list: Array(years).fill(x) }; }
  const list = Array.from({ length: years }, make); return { given: years === 1 ? list[0] : t.list_(list), list };
}

// A whole project -----------------------------------------------------------------------------------------------------------------
function bookkeeping(p) {
  const years = p.sales.length, out = [], cash = [], F = left(p.percent, years), w = writing(p.investment, years, p.way);
  const sold = p.sales.map((s, i) => Q(s).mul(growth(p.sales_rise).pow(i + 1)));
  const level = p.working ? p.working.map((x) => Q(x)) : sold.map((s) => s.percent(p.working_percent ?? 0)); level.push(Q(0));
  let kept = Q(0);
  cash.push({ level: level[0], into: level[0], own: Q(p.investment).neg(), flow: Q(p.investment).neg().sub(level[0]) });
  for (let y = 1; y <= years; y++) {
    const rise = growth(p.cost_rise).pow(y), last = y === years, variable = Q(p.sales[y - 1]).percent(p.variable_percent).mul(rise), fixed = Q(p.fixed[y - 1]).mul(rise);
    const gain = last ? Q(p.end_value).sub(w.book) : Q(0), profit = sold[y - 1].sub(variable).sub(fixed).sub(w.off[y - 1]).add(gain);
    let used = Q(0), base = profit;
    if (p.loss === "lost") base = profit.max(0);
    if (p.loss === "carried") { if (profit.sign < 0) { kept = kept.sub(profit); base = Q(0); } else { used = kept.min(profit); kept = kept.sub(used); base = profit.sub(used); } }
    const tax = base.percent(p.tax_percent), into = level[y].sub(level[y - 1]);
    out.push({ y, sales: sold[y - 1], variable, fixed, off: w.off[y - 1], gain, profit, used, tax });
    cash.push({ level: level[y], into, own: last ? Q(p.end_value) : Q(0), flow: sold[y - 1].sub(variable).sub(fixed).sub(tax).sub(into).add(last ? p.end_value : 0) });
  }
  return { out, cash, F, flows: cash.map((c) => c.flow), npv: sum(cash.map((c, y) => c.flow.mul(F[y]))) };
}
const some = (x) => (x.sign === 0 ? new Set([null, Q(0)]) : x); // an empty cell for 0 is right as well
const empty0 = (x, round) => (x.sign === 0 ? new Set([null, coin(x, round)]) : coin(x, round));
/** The working capital of year 0 must be there; the cash of year 0 is below 0, so there is an index. */
function asProject(p, given, round) {
  const b = bookkeeping(p), m = (x) => coin(x, round), first = b.flows[0], judged = b.flows.length <= 12, rates = judged ? zeros(b.flows.map((x) => x.round(40))) : [], today = b.flows.map((x, y) => x.mul(b.F[y])), back = backAfter(b.flows), later = backAfter(today), index = b.npv.sub(first).div(first.neg());
  const steps = {}; b.flows.forEach((x, y) => { steps[`cash flow of year ${y}`] = x; });
  if (rates.length === 1) steps["rate of return"] = { rate: rates[0] };
  if (back !== null) steps.payback = back; if (later !== null) steps["discounted payback"] = later;
  Object.assign(steps, { "profitability index": index, "net present value": m(b.npv) });
  const words = (r) => { const rows = r.answer.tables.find((x) => x.name === "Results")?.rows ?? []; for (const [name, here] of [["rate of return", rates.length === 1 || !judged], ["payback", back !== null], ["discounted payback", later !== null]]) { const cell = rows.find((x) => x[0] === name)?.[1]; if (!cell || (!here && /^-?[\d.,]+%?$/.test(cell))) return `Results, ${name} is ${cell}, and there is no number`; } return ""; };
  const columns = ["year", "sales", "variable costs", "fixed costs", "written off", "gain on the sale", "profit before tax", "loss taken off", "tax"], carried = p.loss === "carried";
  return t.ask("project_cash_flow", given, { value: b.npv, round, steps, none: [...(rates.length === 1 || !judged ? [] : ["rate of return"]), ...(back === null ? ["payback"] : []), ...(later === null ? ["discounted payback"] : [])], within: Q(1n, 10n ** 12n),
    tables: {
      "Profit and tax": { columns: PROFIT_COLUMNS(carried, columns), rows: b.out.map((x) => [N(x.y), m(x.sales), m(x.variable), m(x.fixed), m(x.off), empty0(x.gain, round), m(x.profit), ...(carried ? [empty0(x.used, round)] : ALWAYS ? [new Set([null, Q(0)])] : []), m(x.tax)]) },
      Cash: { columns: ["year", "working capital", "into working capital", "investment and sale", "cash flow", "factor", "today"], rows: [...b.cash.map((c, y) => [N(y), m(c.level), m(c.into), empty0(c.own, round), m(c.flow), b.F[y], m(today[y])]), ["total", null, null, null, m(sum(b.flows)), null, m(b.npv)]] },
      Results: { columns: ["measure", "value"], rows: [["net present value", m(b.npv)], ["rate of return", rates.length === 1 ? { rate: rates[0] } : undefined], ["payback", back === null ? undefined : back], ["discounted payback", later === null ? undefined : later], ["profitability index", index]] },
    }, more: words });
}
let ALWAYS = true; // the column "loss taken off" is there in every table
const PROFIT_COLUMNS = (carried, columns) => (carried || ALWAYS ? columns : columns.filter((x) => x !== "loss taken off"));
{ const r = ask("project_cash_flow", { investment: "100", sales: "80 90", percent: "10" }); if (r.ok) ALWAYS = r.answer.tables.find((x) => x.name === "Profit and tax")?.columns.includes("loss taken off") ?? true; }
for (let n = 0; n < 260; n++) {
  const years = t.chance(4) ? t.pick(30, 100) : t.pick(1, 8), investment = t.more(), big = Q(investment), round = t.way(), percent = t.rate();
  const sale = () => (t.chance(60) ? big.percent(t.pick(0, 150)).round(2, "down").text() : t.cash()), sales = Array.from({ length: years }, sale);
  const fixed = each(years, () => (t.chance(50) ? "0" : big.percent(t.pick(0, 60)).round(2, "down").text()), "0"), { given: off, way } = wayOff(investment, years);
  const p = { investment, sales, percent, way, fixed: fixed.list, variable_percent: t.one(["0", "40", "60", "110", t.decimal(0, 120)]), tax_percent: t.taxed(), loss: t.one(["saves", "carried", "lost"]), end_value: t.chance(40) ? "0" : t.chance(50) ? big.percent(t.pick(0, 120)).round(2, "down").text() : t.cash(), sales_rise: t.chance(60) ? "0" : t.one(["5", "-10", "3.5", "-99", t.decimal(-20, 30)]), cost_rise: t.chance(60) ? "0" : t.one(["5", "-10", "4.25", t.decimal(-20, 30)]) };
  const given = { investment, sales: t.list_(sales), percent, ...off, fixed: fixed.given, ...t.maybe("variable_percent", p.variable_percent, "0"), ...t.maybe("tax_percent", p.tax_percent, "0"), ...t.maybe("loss", p.loss, "saves"), ...t.maybe("end_value", p.end_value, "0"), ...t.maybe("sales_rise", p.sales_rise, "0"), ...t.maybe("cost_rise", p.cost_rise, "0"), ...t.maybe("round", round, "2") };
  if (t.chance(40)) given.working_percent = p.working_percent = t.one(["0", "10", "20", t.decimal(0, 50)]);
  else if (t.chance(50)) { p.working = sales.map(() => (t.chance(20) ? "0" : big.percent(t.pick(0, 40)).round(2, "down").text())); given.working = t.list_(p.working); }
  asProject(p, given, round);
}
const PROJECT = { investment: "100", sales: "80 90 100", percent: "10" };
for (const bad of [{ investment: "0" }, { investment: "-1" }, { sales: "" }, { sales: "5 -5" }, { percent: "-1" }, { percent: "1001" }, { variable_percent: "-1" }, { variable_percent: "1001" }, { fixed: "1 2" }, { fixed: "-1" }, { fixed: "1 2 3 4" }, { tax_percent: "-1" }, { tax_percent: "100.1" }, { loss: "gone" }, { working_percent: "-1" }, { working_percent: "1001" }, { working: "1 2" }, { working: "1 2 3 4" }, { working: "1 2 -3" }, { working: "1 2 3", working_percent: "5" }, { end_value: "-1" }, { sales_rise: "-100" }, { sales_rise: "1001" }, { cost_rise: "-100" }, { cost_rise: "1001" }, { life: "0" }, { life: "201" }, { residual: "101" }, { residual: "-1" }, { method: "declining" }, { method: "declining", write_percent: "0" }, { method: "declining", write_percent: "100" }, { write_percent: "20" }, { method: "own" }, { write_off: "20" }, { method: "own", write_off: "50 51" }, { method: "own", write_off: "1 1 1 1" }, { method: "own", write_off: "-1" }, { sales: Array(101).fill("1").join(" ") }]) t.refuses("project_cash_flow", { ...PROJECT, ...bad });
// The whole price written off at once, no tax: nothing but the amounts as in npv
for (let n = 0; n < 30; n++) { const sales = t.list(1, 8, () => t.cash()), investment = t.more(), percent = t.rate(), a = ask("npv", { percent, flows: [`-${investment}`, ...sales] }), b = ask("project_cash_flow", { investment, sales, percent }); t.holds("project_cash_flow", { investment, sales, percent }, a.ok && b.ok && a.value === b.value, `npv says ${a.value ?? a.error}, and here it is ${b.value ?? b.error}`); }

// Rising prices ---------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 140; n++) {
  const flows = t.chance(4) ? t.flows(80, 201) : t.flows(2, 10), round = t.way(), percent_is = t.one(["nominal", "real"]), inflation = flows.length > 20 ? t.decimal(-3, 8) : t.one(["0", "5", "2.5", "-3", "60", t.decimal(-20, 30)]), flows_are = t.one(["today", "year"]), flow_rise = flows_are === "today" && t.chance(50) ? t.one(["0", "3", "-5", inflation, t.decimal(-10, 20)]) : undefined;
  const percent = flows.length > 20 ? t.decimal(0, 8) : t.chance(80) ? t.one(["15", "10", "8.5", "60", t.decimal(0, 40)]) : t.rate(), up = growth(inflation), nominal = percent_is === "nominal" ? growth(percent) : growth(percent).mul(up), rise = growth(flow_rise ?? inflation);
  const all = flows.map((x, y) => { const now = flows_are === "today" ? Q(x).mul(rise.pow(y)) : Q(x); return [now.div(up.pow(y)), now, nominal.pow(-y), now.div(nominal.pow(y))].map((v) => (y > 30 ? Q((v.top * 10n ** 130n) / v.bottom, 10n ** 130n) : v)); });
  const npv = sum(all.map((x) => x[3])), steps = { "rate with inflation": nominal.sub(1).mul(100), "rate without inflation": nominal.div(up).sub(1).mul(100) }, forgets = flows_are === "today" && rise.sub(1).sign !== 0;
  if (forgets) steps["if the rise is forgotten"] = coin(sum(flows.map((x, y) => Q(x).mul(all[y][2]))), round);
  steps["net present value"] = coin(npv, round);
  t.ask("project_inflation", { flows: t.list_(flows), percent, percent_is, inflation, ...t.maybe("flows_are", flows_are, "today"), flow_rise, ...t.maybe("round", round, "2") },
    { value: npv, round, steps, none: forgets ? [] : ["if the rise is forgotten"], tables: { Years: { columns: ["year", "todays prices", "money of the year", "factor", "today"], rows: [...all.map((x, y) => [N(y), coin(x[0], round), coin(x[1], round), x[2], coin(x[3], round)]), ["total", null, null, null, coin(npv, round)]] } } });
}
for (const bad of [{ flows: "5" }, { percent: "-1" }, { percent: "1001" }, { percent_is: "true" }, { percent_is: undefined }, { inflation: "-100" }, { inflation: "1001" }, { inflation: undefined }, { flow_rise: "-100" }, { flow_rise: "1001" }, { flows_are: "year", flow_rise: "5" }, { flows_are: "now" }]) t.refuses("project_inflation", { flows: "-10 5 5", percent: "5", percent_is: "real", inflation: "2", ...bad });
// At a real rate, amounts in prices of today that rise with all others are worth what npv says
for (let n = 0; n < 30; n++) { const flows = t.flows(2, 8), percent = t.rate(), a = ask("npv", { percent, flows }), given = { flows, percent, percent_is: "real", inflation: t.decimal(-5, 30) }, b = ask("project_inflation", given); t.holds("project_inflation", given, a.ok && b.ok && a.value === b.value, `npv says ${a.value ?? a.error}, and here it is ${b.value ?? b.error}`); }

// Lease or buy -------------------------------------------------------------------------------------------------------------------------
const taxTime = (paid, belongs, when) => (when === "payment" ? paid : when === "year" ? belongs : belongs + 1);
/** All payments of an owner, each with its time and its column. */
function buying(p) {
  const w = writing(p.price, p.years, p.way), tax = Q(p.tax_percent).div(100), pays = [[0, "pay", Q(p.price)]];
  for (let y = 1; y <= p.years; y++) { pays.push([y, "pay", Q(p.upkeep[y - 1])], [taxTime(y, y, p.tax_when), "saved", Q(p.upkeep[y - 1]).mul(tax)], [taxTime(y, y, p.tax_when), "saved", w.off[y - 1].mul(tax)]); }
  pays.push([p.years, "end", Q(p.end_value)], [taxTime(p.years, p.years, p.tax_when), "saved", w.book.sub(p.end_value).mul(tax)]);
  return { pays, off: w.off };
}
function leasing(p) {
  const tax = Q(p.tax_percent).div(100), pays = [];
  for (let y = 1; y <= p.years; y++) { const at = p.when === "beginning" ? y - 1 : y; pays.push([at, "pay", Q(p.rents[y - 1])], [taxTime(at, y, p.tax_when), "saved", Q(p.rents[y - 1]).mul(tax)]); }
  return pays;
}
const inYear = (pays, kind, y) => sum(pays.filter((x) => x[0] === y && x[1] === kind).map((x) => x[2]));
const costOf = (pays, y) => inYear(pays, "pay", y).sub(inYear(pays, "saved", y)).sub(inYear(pays, "end", y));
function leaseCase() {
  const years = t.chance(4) ? t.pick(30, 100) : t.pick(1, 8), price = t.more(), rent = () => (t.chance(80) ? Q(price).div(years).percent(t.pick(50, 150)).round(2, "down").text() : t.cash());
  const rents = each(years, rent), upkeep = each(years, () => (t.chance(50) ? Q(price).percent(t.pick(0, 10)).round(2).text() : "0"), "0"), { given: off, way } = wayOff(price, years);
  const p = { price, years, way, rents: rents.list, upkeep: upkeep.list, percent: t.rate(), tax_percent: t.taxed(), end_value: t.chance(40) ? "0" : Q(price).percent(t.pick(0, 110)).round(2, "down").text(), when: t.one(["end", "beginning"]), tax_when: t.one(["payment", "year", "later"]) };
  return { p, given: { price, rents: rents.given, years, percent: p.percent, ...off, upkeep: upkeep.given, ...t.maybe("tax_percent", p.tax_percent, "0"), ...t.maybe("end_value", p.end_value, "0"), ...t.maybe("when", p.when, "end"), ...t.maybe("tax_when", p.tax_when, "year") } };
}
/** The table of the owner. */
function buyingTable(own, p, last, round) {
  return { columns: ["year", "price and upkeep", "written off", "tax saved", "end value", "cost"], rows: Array.from({ length: last + 1 }, (_, y) => [N(y), empty0(inYear(own.pays, "pay", y), round), empty0(own.off[y - 1] ?? Q(0), round), empty0(inYear(own.pays, "saved", y), round), empty0(inYear(own.pays, "end", y), round), coin(costOf(own.pays, y), round)]) };
}
for (let n = 0; n < 220; n++) {
  const { p, given } = leaseCase(), round = t.way(), after = Q(p.percent).mul(Q(100).sub(p.tax_percent)).div(100), own = buying(p), hire = leasing(p), last = p.years + (p.tax_when === "later" ? 1 : 0), F = left(after, last);
  const all = F.map((f, y) => { const a = costOf(own.pays, y), b = costOf(hire, y); return [a, b, a.sub(b), f, a.sub(b).mul(f)]; }), buy = sum(all.map((x) => x[0].mul(x[3]))), lease = sum(all.map((x) => x[1].mul(x[3]))), m = (x) => coin(x, round);
  t.ask("lease_or_buy", { ...given, ...t.maybe("round", round, "2") }, { value: buy.sub(lease), round, steps: { "rate after tax": after, "cost of buying": m(buy), "cost of leasing": m(lease), "leasing saves": m(buy.sub(lease)) },
    tables: { Buying: buyingTable(own, p, last, round),
      Leasing: { columns: ["year", "rent", "tax saved", "cost"], rows: F.map((_, y) => [N(y), empty0(inYear(hire, "pay", y), round), empty0(inYear(hire, "saved", y), round), m(costOf(hire, y))]) },
      Compared: { columns: ["year", "buying", "leasing", "leasing saves", "factor", "today"], rows: [...all.map((x, y) => [N(y), m(x[0]), m(x[1]), m(x[2]), x[3], m(x[4])]), ["total", null, null, null, null, m(buy.sub(lease))]] } } });
}
// Ross, Westerfield and Jaffe, Corporate Finance: a bus of 10000, written off in 5 years, rent 2500, tax 34%, a loan at 7.57575% (5% after tax): -87.68
t.ask("lease_or_buy", { price: "10000", rents: "2500", years: "5", percent: "7.5757575758", tax_percent: "34" }, { more: (r) => (Q(r.value).eq("-87.68") ? "" : `it is ${r.value}, and the book has -87.68`) });

// Break-even rent --------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 180; n++) {
  const { p, given } = leaseCase(), round = t.way(); delete given.rents;
  if (p.tax_percent === "100") { t.refuses("lease_break_even", given, /tax|100/); continue; }
  const after = Q(p.percent).mul(Q(100).sub(p.tax_percent)).div(100), own = buying(p), last = p.years + (p.tax_when === "later" ? 1 : 0), F = left(after, last), hire = leasing({ ...p, rents: Array(p.years).fill("1") });
  const buy = sum(F.map((f, y) => costOf(own.pays, y).mul(f))), one = sum(F.map((f, y) => costOf(hire, y).mul(f))), rent = buy.div(one);
  const reply = t.ask("lease_break_even", { ...given, ...t.maybe("round", round, "2") }, { value: rent, round, steps: { "rate after tax": after, "cost of buying": coin(buy, round), "worth of a rent of 1": one, "break-even rent": coin(rent, round) }, tables: { Buying: buyingTable(own, p, last, round) } });
  if (reply && round === "none" && rent.sign >= 0) { // the rent of the library, put into lease_or_buy
    const rents = Q(reply.value).round(10), back = ask("lease_or_buy", { ...given, rents }); t.holds("lease_break_even", given, back.ok && Q(back.value).abs().cmp(Q("0.01").max(rents.div(10n ** 12n))) <= 0, `with this rent leasing saves ${back.value ?? back.error}`);
  }
}
const LEASE = { price: "100", years: "3", percent: "5" };
for (const bad of [{ price: "0" }, { price: "-1" }, { years: "0" }, { years: "101" }, { years: "1.5" }, { percent: "-1" }, { percent: "1001" }, { tax_percent: "101" }, { tax_percent: "-1" }, { end_value: "-1" }, { upkeep: "1 2" }, { upkeep: "-1" }, { when: "middle" }, { tax_when: "never" }, { method: "declining" }, { write_percent: "20" }, { write_off: "5" }, { method: "own" }, { method: "own", write_off: "60 41" }, { method: "own", write_off: "1 1 1 1" }, { life: "0" }, { life: "201" }, { residual: "100.01" }]) {
  t.refuses("lease_break_even", { ...LEASE, ...bad }); t.refuses("lease_or_buy", { ...LEASE, rents: "40", ...bad });
}
for (const rents of ["", "-1", "1 2", "1 2 3 4", undefined]) t.refuses("lease_or_buy", { ...LEASE, rents });

// The rate inside a lease -----------------------------------------------------------------------------------------------------------
for (let n = 0; n < 170; n++) {
  const count = t.one([t.pick(1, 12), t.pick(1, 60), t.pick(1, 6), t.chance(20) ? 600 : 36]), price = t.more(), costs = t.chance(60) ? "0" : Q(price).percent(t.pick(0, 10)).round(2).text(), all = Q(price).add(costs), every = t.one(Object.keys(PER_YEAR)), when = t.one(["end", "beginning"]), split = t.one(["divided", "root"]);
  const rents = each(count, () => all.div(count).percent(t.pick(20, 160)).round(t.pick(0, 2), "down").text()), end_value = t.chance(50) ? "0" : Q(price).percent(t.pick(0, 90)).round(2, "down").text();
  const given = { price, rents: rents.given, count, ...t.maybe("end_value", end_value, "0"), ...t.maybe("costs", costs, "0"), ...t.maybe("every", every, "year"), ...t.maybe("when", when, "end"), ...t.maybe("split", split, "divided") };
  const flows = Array(count + 1).fill(Q(0)); flows[0] = all.neg(); flows[count] = Q(end_value); rents.list.forEach((x, i) => { const at = when === "end" ? i + 1 : i; flows[at] = flows[at].add(x); });
  if (rents.list.every((x) => Q(x).sign === 0) && Q(end_value).sign === 0) { t.refuses("lease_rate", given); continue; }
  if (flows[0].sign >= 0) { t.refuses("lease_rate", given); continue; }
  if (turnsOf(flows) !== 1) { t.refuses("lease_rate", given); continue; } // one payment at the start, and nothing later
  const rate = single(flows), times = PER_YEAR[every], year = split === "divided" || times === 1 ? rate.mul(times) : R.pow(R.trim(growth(rate)), times).sub(1).mul(100);
  if (rate.gt("1000000000")) continue;
  t.ask("lease_rate", given, { value: year, within: Q(1n, rate.gt(100) ? 10n ** 9n : 10n ** 11n), steps: { "changes of sign": Q(1), rate: { rate }, "rate of a year": year } });
}
for (const bad of [{ price: "0" }, { rents: "0" }, { rents: "-1" }, { rents: "1 2" }, { count: "0" }, { count: "601" }, { end_value: "-1" }, { costs: "-1" }, { every: "day" }, { when: "beginning", rents: "100" }, { when: "beginning", rents: "101" }, { when: "middle" }, { split: "half" }]) t.refuses("lease_rate", { price: "100", rents: "40", count: "3", ...bad });
t.ask("lease_rate", { price: "100", rents: "0", count: "2", end_value: "121" }, { value: Q(10) });
t.ask("lease_rate", { price: "100", rents: "25", count: "4" }, { value: Q(0) });
t.ask("lease_rate", { price: "100", rents: "50 0", count: "2" }, { value: Q(-50) });
t.ask("lease_rate", { price: "100", rents: "11", count: "1", end_value: "99", costs: "10" }, { value: Q(0) });

// Money of two countries ------------------------------------------------------------------------------------------------------------
function exchange(years) {
  const rate_now = t.one(["80", "1", "0.012", "83.4275", "1.08", t.decimal(0.01, 200, 4)]);
  if (t.chance(50)) { const list = Array.from({ length: years }, () => Q(rate_now).mul(t.pick(60, 150)).div(100).round(5).text()).map((x) => (Q(x).sign ? x : "1")); return { given: { rate_now, rates: t.list_(list) }, list: [Q(rate_now), ...list.map((x) => Q(x))] }; }
  const home_percent = t.one(["6", "0", "-1", t.decimal(-5, 40)]), foreign_percent = t.one(["2", "0", home_percent, t.decimal(-5, 40)]), step = growth(home_percent).div(growth(foreign_percent));
  return { given: { rate_now, home_percent, foreign_percent }, home_percent, foreign_percent, list: Array.from({ length: years + 1 }, (_, y) => { const x = Q(rate_now).mul(step.pow(y)); return y < 30 ? x : Q((x.top * 10n ** 130n) / x.bottom, 10n ** 130n); }) };
}
for (let n = 0; n < 150; n++) {
  const years = t.chance(4) ? t.pick(30, 100) : t.pick(1, 8), rents = each(years, () => t.cash()), money_ = exchange(years), round = t.way(), percent = t.rate(), tax_percent = t.taxed(), withheld_percent = t.chance(50) ? "0" : t.one(["10", "15", "99", t.decimal(0, 50)]), when = t.one(["end", "beginning"]), tax_when = t.one(["payment", "year", "later"]);
  const after = Q(percent).mul(Q(100).sub(tax_percent)).div(100), last = years + (tax_when === "later" ? 1 : 0), F = left(after, last), m = (x) => coin(x, round), tax = Q(tax_percent).div(100), kept = Q(withheld_percent).div(Q(100).sub(withheld_percent));
  const rows = F.map(() => ({ rent: null, own: Q(0), saved: Q(0) }));
  rents.list.forEach((x, i) => { const at = when === "end" ? i + 1 : i, own = Q(x).add(Q(x).mul(kept)).mul(money_.list[at]); rows[at].rent = Q(x); rows[at].own = own; const s = rows[taxTime(at, i + 1, tax_when)]; s.saved = s.saved.add(own.mul(tax)); });
  const paid = sum(rows.map((r, y) => r.own.mul(F[y]))), saved = sum(rows.map((r, y) => r.saved.mul(F[y])));
  t.ask("foreign_lease", { rents: rents.given, years, percent, ...money_.given, ...t.maybe("tax_percent", tax_percent, "0"), ...t.maybe("withheld_percent", withheld_percent, "0"), ...t.maybe("when", when, "end"), ...t.maybe("tax_when", tax_when, "year"), ...t.maybe("round", round, "2") },
    { value: paid.sub(saved), round, steps: { "rate after tax": after, "rents today": m(paid), "tax saved today": m(saved), "cost today": m(paid.sub(saved)) },
      tables: { Years: { columns: ["year", "rent", "tax abroad", "rate", "own money", "tax saved", "cost", "factor", "today"], rows: [...rows.map((r, y) => { const cost = r.own.sub(r.saved), none = r.rent === null; return [N(y), none ? null : m(r.rent), none ? new Set([null, Q(0)]) : empty0(r.rent.mul(kept), round), none ? null : money_.list[y], empty0(r.own, round), empty0(r.saved, round), m(cost), F[y], m(cost.mul(F[y]))]; }), ["total", null, null, null, null, null, null, null, m(paid.sub(saved))]] } } });
}
const ABROAD = { rents: "10", years: "3", rate_now: "2", percent: "5", home_percent: "3", foreign_percent: "1" };
for (const bad of [{ rents: "" }, { rents: "-1" }, { rents: "1 2" }, { years: "0" }, { years: "101" }, { rate_now: "0" }, { rate_now: "-1" }, { rate_now: "10000000001" }, { percent: "-1" }, { percent: "1001" }, { rates: "1 2 3" }, { home_percent: undefined }, { foreign_percent: undefined }, { home_percent: undefined, foreign_percent: undefined }, { home_percent: "-100" }, { foreign_percent: "-100" }, { foreign_percent: "1001" }, { tax_percent: "101" }, { withheld_percent: "100" }, { withheld_percent: "-1" }, { when: "x" }, { tax_when: "x" }, { home_percent: undefined, foreign_percent: undefined, rates: "1 2" }, { home_percent: undefined, foreign_percent: undefined, rates: "1 2 0" }]) t.refuses("foreign_lease", { ...ABROAD, ...bad });
// In one's own money, with a rate of 1, it is the cost of leasing of lease_or_buy
for (let n = 0; n < 40; n++) { const { given } = leaseCase(); const a = ask("lease_or_buy", given), b = ask("foreign_lease", { rents: given.rents, years: given.years, percent: given.percent, tax_percent: given.tax_percent, when: given.when, tax_when: given.tax_when, rate_now: "1", home_percent: "4", foreign_percent: "4" }); t.holds("foreign_lease", given, a.ok && b.ok && line(a, "cost of leasing") === line(b, "cost today"), `lease_or_buy says ${line(a, "cost of leasing") ?? a.error}, and here it is ${b.value ?? b.error}`); }

for (let n = 0; n < 160; n++) {
  const flows = t.chance(4) ? t.flows(30, 101) : t.flows(2, 9), years = flows.length - 1, x = exchange(years), percent = t.rate(), round = t.way(), withheld_percent = t.chance(50) ? "0" : t.one(["10", "100", t.decimal(0, 50)]), home = t.chance(40) ? flows.map(() => (t.chance(70) ? t.cash() : `-${t.more()}`)) : undefined, F = left(percent, years), m = (v) => coin(v, round);
  const rows = flows.map((a, y) => { const kept = Q(a).max(0).percent(withheld_percent), own = Q(a).sub(kept).mul(x.list[y]), extra = Q(home?.[y] ?? 0), all = own.add(extra); return { a: Q(a), kept, own, extra, all, today: all.mul(F[y]) }; });
  const abroad = sum(rows.map((r, y) => r.own.mul(F[y]))), npv = sum(rows.map((r) => r.today)), steps = { "from abroad": m(abroad) };
  if (home) steps["own amounts"] = m(npv.sub(abroad));
  if (x.home_percent !== undefined) { // the same worth, found in foreign money
    const there = growth(percent).mul(growth(x.foreign_percent)).div(growth(x.home_percent)), short = (v) => Q((v.top * 10n ** 130n) / v.bottom, 10n ** 130n); steps["rate in foreign money"] = there.sub(1).mul(100);
    const worthThere = sum(rows.map((r, y) => { const v = r.a.sub(r.kept).mul(there.pow(-y)); return y > 30 ? short(v) : v; })); steps["worth in foreign money"] = m(worthThere);
    if (!money(worthThere.mul(x.list[0]), "15").eq(money(abroad, "15"))) throw new Error("the proof itself is wrong: two ways of parity differ");
  }
  steps["net present value"] = m(npv);
  t.ask("foreign_project", { flows: t.list_(flows), percent, ...x.given, ...t.maybe("withheld_percent", withheld_percent, "0"), home_flows: home && t.list_(home), ...t.maybe("round", round, "2") }, { value: npv, round, steps, any_order: true, none: [...(home ? [] : ["own amounts"]), ...(x.home_percent === undefined ? ["rate in foreign money", "worth in foreign money"] : [])],
    tables: { Years: { columns: ["year", "foreign money", "tax kept back", "rate", "own money", "own amounts", "all", "factor", "today"], rows: [...rows.map((r, y) => [N(y), typed(r.a, round), empty0(r.kept, round), x.list[y], m(r.own), home ? typed(r.extra, round) : empty0(r.extra, round), m(r.all), F[y], m(r.today)]), ["total", null, null, null, null, null, null, null, m(npv)]] } } });
}
const THERE = { flows: "-10 5 8", rate_now: "2", percent: "5", home_percent: "3", foreign_percent: "1" };
for (const bad of [{ flows: "5" }, { rate_now: "0" }, { rate_now: "10000000001" }, { percent: "-1" }, { percent: "1001" }, { rates: "1 2" }, { home_percent: undefined }, { foreign_percent: undefined }, { home_percent: "-100" }, { foreign_percent: "1001" }, { withheld_percent: "101" }, { withheld_percent: "-1" }, { home_flows: "1 2" }, { home_flows: "1 2 3 4" }, { home_percent: undefined, foreign_percent: undefined, rates: "1" }, { home_percent: undefined, foreign_percent: undefined, rates: "1 -1" }, { flows: Array(102).fill("1").join(" ") }]) t.refuses("foreign_project", { ...THERE, ...bad });

// For everybody ------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 150; n++) {
  const percent = t.rate(), round = t.way(), F = left(percent, 100), m = (x) => coin(x, round);
  const effects = t.list(1, t.chance(5) ? 40 : 6, (i) => { const from = t.one([0, 0, 1, t.pick(0, 12)]), long = t.chance(70); return { name: `E${i + 1}`, kind: t.one(["benefit", "cost"]), amount: t.cash(), from: String(from), to: long ? String(t.chance(4) ? 100 : from + t.pick(0, 12)) : undefined, factor: t.chance(60) ? undefined : t.one(["0", "1.2", "0.8", t.decimal(0, 3)]), growth: t.chance(60) ? undefined : t.one(["3", "0", "-2", t.decimal(-10, 12)]) }; });
  const last = Math.max(...effects.map((e) => Number(e.to ?? e.from))), years = Array.from({ length: last + 1 }, () => ({ benefit: Q(0), cost: Q(0) })); let market = Q(0);
  const own = effects.map((e) => { let all = Q(0), today = Q(0); for (let y = Number(e.from); y <= Number(e.to ?? e.from); y++) { const plainly = Q(e.amount).mul(growth(e.growth ?? "0").pow(y - Number(e.from))), x = plainly.mul(e.factor ?? 1); all = all.add(x); today = today.add(x.mul(F[y])); years[y][e.kind] = years[y][e.kind].add(x); market = market.add(plainly.mul(F[y]).mul(e.kind === "benefit" ? 1 : -1)); } return [e.name, e.kind, m(all), Q(e.factor ?? 1), m(today), today]; });
  const total = (kind) => sum(own.filter((x) => x[1] === kind).map((x) => x[5])), benefits = total("benefit"), costs = total("cost"), net = benefits.sub(costs);
  t.ask("social_cost_benefit", { effects: t.rows(["name", "kind", "amount", "from", "to", "factor", "growth"], effects), percent, ...t.maybe("round", round, "2") }, { value: net, round, steps: { "benefits today": m(benefits), "costs today": m(costs), ...(costs.sign ? { "benefit-cost ratio": { near: benefits.div(costs), by: benefits.div(costs).mul(Q("0.000000000001").add(Q("0.0000000000000000000000001").div(costs))) } } : {}), "at market prices": m(market), "net benefit": m(net) }, none: costs.sign ? [] : ["benefit-cost ratio"],
    tables: { Effects: { columns: ["effect", "kind", "all years", "factor", "today"], rows: own.map((x) => x.slice(0, 5)) }, Years: { columns: ["year", "benefits", "costs", "net", "discount", "today"], rows: [...years.map((x, y) => { const d = x.benefit.sub(x.cost); return [N(y), m(x.benefit), m(x.cost), m(d), F[y], m(d.mul(F[y]))]; }), ["total", null, null, m(sum(years.map((x) => x.benefit.sub(x.cost)))), null, m(net)]] } } });
}
for (const bad of [{ effects: "" }, { effects: "A=good=5=0" }, { effects: "A=cost=-5=0" }, { effects: "A=cost=5=-1" }, { effects: "A=cost=5=101" }, { effects: "A=cost=5=3=2" }, { effects: "A=cost=5=3=101" }, { effects: "A=cost=5=0=0=-1" }, { effects: "A=cost=5=0=0=1001" }, { effects: "A=cost=5=0=0=1=-100" }, { effects: "A=cost=5=0=0=1=1001" }, { effects: "A=cost=5=0;A=benefit=5=0" }, { percent: "-1" }, { percent: "1001" }, { effects: "A=cost=5" }]) t.refuses("social_cost_benefit", { effects: "A=cost=5=0", percent: "5", ...bad });

// Duration ------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 130; n++) {
  const flows = t.chance(5) ? t.flows(60, 201) : t.flows(2, 10), percent = t.rate(), counts = t.one(["inflows", "later"]), given = { flows: t.list_(flows), percent, ...t.maybe("counts", counts, "inflows") }, F = left(percent, flows.length);
  const on = inOrder(flows).filter(([y, x]) => y > 0 && (counts === "later" ? x.sign !== 0 : x.sign > 0)), today = sum(on.map(([y, x]) => x.mul(F[y]))), weighted = sum(on.map(([y, x]) => x.mul(F[y]).mul(y)));
  if (today.sign <= 0) { t.refuses("project_duration", given); continue; }
  const zero = (x) => (x.sign ? x : Q(0)), rows = on.map(([y, x]) => [N(y), x, zero(x.mul(F[y])), zero(x.mul(F[y]).mul(y))]);
  t.ask("project_duration", given, { value: weighted.div(today), steps: { "worth today": today, "weighted by time": weighted, duration: weighted.div(today) }, tables: { Periods: { columns: ["period", "amount", "today", "weighted"], rows: [...rows, ["total", null, today, weighted]] } } });
}
for (const bad of [{ flows: "5" }, { flows: "-5 0" }, { flows: "-5 -5" }, { flows: "-5 5 -5", counts: "later", percent: "0" }, { percent: "-1" }, { percent: "1001" }, { counts: "all" }]) t.refuses("project_duration", { flows: "-10 5 5", percent: "5", ...bad });

const MINE = ["average_accounting_return", "modified_return", "all_returns", "profitability_index", "equivalent_yearly_cost", "replacement_time", "abandonment", "capital_rationing", "project_cash_flow", "project_inflation", "lease_or_buy", "lease_break_even", "lease_rate", "foreign_lease", "foreign_project", "social_cost_benefit", "project_duration"];
examples(t, (f) => MINE.includes(f.name));
console.log(`${unsure} lists of amounts were answered with "not certain", and that is not judged`);
t.end();
