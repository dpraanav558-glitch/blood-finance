// Claim: standards against results, budgets and the numbers of divisions (version 1.5) give what the textbooks of cost
// accounting say, refuse what would mislead, add up to the last digit, and every printed line gives its result again.
//
// How the right values are worked out, with exact fractions, from the descriptions and the textbooks alone:
//   variances        the cost (or the sales) is worked out at every stage on the way from the plan to what really was, and
//                    one thing is changed at each stage: the mixture, the quantity, the speed, the price. A variance is
//                    the step between two stages. Then all steps must add up to the whole difference.
//   master budget    an own small set of books. Every event of every month is posted with a debit and a credit: bills,
//                    money, wages, stock, tax. The balance sheet is what the accounts hold at the end, and it must balance
//                    because every posting does. Goods are kept as layers, and the oldest layer goes out first.
//   cash budget      every amount becomes single payments with a month, the payments of a month are added, and the loan
//                    is moved one multiple of the step at a time.
//   cash by dates    day by day: each day belongs to a period, and each item falls on a day.
//   spreading        one unit after the other is given to the part that is furthest below its exact share.
//   divisions        from the definitions; returns are checked with the product of margin and turnover.
// Money that is rounded must be exactly right, and so must every sum of it. Numbers that are not rounded may be off by 1 in
// 10^14. Cells of the tables are all compared, and so are their names and their order.
//
//   node proof/budgets.mjs             the same cases for everybody
//   node proof/budgets.mjs 7           other cases
//   node proof/budgets.mjs --spoil     changes some replies on purpose, and must find all of these
import { proof, Q, sum, day, dayText } from "./kit.mjs";
import { evaluate, ONE } from "./calculator.mjs";

const t = proof("budgets");
const ZERO = Q(0);

// Helpers ---------------------------------------------------------------------------------------------------------------
const budWays = [undefined, undefined, undefined, "2", "0", "1", "3", "0 up", "2 down", "2 half even", "1 half down", "4 up", "none"];
const budRound = (how) => {
  if (how === "none") return (x) => Q(x);
  const [places, ...words] = (how ?? "2").split(" ");
  return (x) => Q(x).round(Number(places), words.join("-") || "half-up");
};
/** A number with an end is compared to the last digit, and any other one to 1 in 10^14. */
const budEnds = (x) => 10n ** 15n % x.bottom === 0n;
const budSame = (given, want) => {
  const text = String(given ?? "").replace(/(\d),(?=\d)/g, "$1");
  if (!/^-?\d+(\.\d+)?$/.test(text)) return false;
  const off = Q(text).sub(want).abs();
  return budEnds(want) ? off.sign === 0 : off.cmp(Q(1n, 10n ** 14n)) <= 0 || off.cmp(want.abs().mul(Q(1n, 10n ** 14n))) <= 0;
};
const budIsNumber = (x) => typeof x === "object" && x !== null && "top" in x;
/** Compares whole tables: { name: { columns, rows } }; null is an empty cell. Lists the first difference. */
const budTables = (reply, wanted) => {
  const given = reply.answer.tables ?? [];
  const names = given.map((x) => x.name).join(", "), want = Object.keys(wanted).join(", ");
  if (names !== want) return `the tables are "${names}", not "${want}"`;
  for (const g of given) {
    const w = wanted[g.name];
    if (w.columns && g.columns.join("|") !== w.columns.join("|")) return `"${g.name}" has the columns ${g.columns.join("|")}, not ${w.columns.join("|")}`;
    if (g.rows.length !== w.rows.length) return `"${g.name}" has ${g.rows.length} rows, not ${w.rows.length}`;
    for (let r = 0; r < w.rows.length; r++) {
      if (g.rows[r].length !== w.rows[r].length) return `"${g.name}", row ${r + 1} has ${g.rows[r].length} cells, not ${w.rows[r].length}`;
      for (let c = 0; c < w.rows[r].length; c++) {
        const want_ = w.rows[r][c], cell = g.rows[r][c];
        const ok = budIsNumber(want_) ? budSame(cell, want_) : want_ === null ? cell === null || cell === "" : cell === String(want_);
        if (!ok) return `"${g.name}", ${g.rows[r][0]}, ${g.columns[c]} is ${cell}, not ${want_}`;
      }
    }
  }
  return "";
};
const budSteps = (reply, wanted) => {
  for (const [name, want] of Object.entries(wanted)) {
    const at = reply.answer.steps.filter((s) => s.name === name);
    if (want === null) { if (at.length) return `there should be no line "${name}"`; continue; }
    if (!at.length) return `there is no line "${name}" (${reply.answer.steps.map((s) => s.name).join(", ")})`;
    if (!at.some((s) => budSame(s.value, want))) return `the line "${name}" has ${at.map((s) => s.value).join(", ")}, not ${want}`;
  }
  return "";
};
/** Printed lines: as the kit does it, and a line that is cut, or raised, to a place must be just that and say so in its note. */
const budLines = (reply, round) => {
  for (const s of reply.answer.steps) {
    const why = t.line(s);
    if (!why) continue;
    if (!/ (up|down)$/.test(round ?? "") || !/rounded to/.test(s.note)) return why;
    const typed = Q(evaluate(s.formula), ONE);
    if (!budRound(round)(typed.round(15)).eq(s.shown.replace(/,/g, ""))) return why;
  }
  return "";
};
/** Asks and compares the value, lines and whole tables. */
const budCheck = (name, inputs, { value, steps = {}, tables, test }) =>
  t.check(name, inputs, { value, exact: budEnds(Q(value)), lines: false, test: (r) => budSteps(r, steps) || (tables ? budTables(r, tables) : "") || (test ? test(r) : "") || budLines(r, inputs.round) });
/** Rows as objects or as text with = and ;, both are ways to give them. */
const budGive = (columns, rows) => t.chance(50)
  ? rows.map((r) => Object.fromEntries(columns.map((c, i) => [c, r[i]]).filter(([, v]) => v !== undefined).map(([c, v]) => [c, String(v)])))
  : rows.map((r) => r.map((v) => v ?? "").join("=").replace(/=+$/, "")).join(";");
const budWord = (x) => (x.sign > 0 ? "favourable" : x.sign < 0 ? "adverse" : "none");
/** A quantity or a price: often of a usual size, sometimes 0, tiny or very large. */
const budAmount = (zero = true, top = 5000) => {
  const how = t.pick(1, 20);
  if (how === 1 && zero) return "0";
  const x = how === 2 ? t.decimal("0.0001", 1, 6) : how === 3 ? t.decimal(1e5, 1e7, 3) : how < 12 ? String(t.pick(1, top)) : t.decimal(0, top, t.pick(1, 4));
  return zero || Q(x).sign ? x : "1";
};
const budPrice = (zero = true) => budAmount(zero, 300);
const budSigned = (top = 100000) => (t.chance(6) ? "0" : t.decimal(-top, top, t.pick(0, 3)));
const budNames = (n, words) => Array.from({ length: n }, (_, i) => `${t.one(words)} ${i + 1}`);
const budTotals = (rows, from, to) => Array.from({ length: to - from }, (_, k) => sum(rows.map((r) => r[from + k])));
const budMax = (a, b) => (a.cmp(b) >= 0 ? a : b), budMin = (a, b) => (a.cmp(b) <= 0 ? a : b);

// Variances ---------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 260; i++) {
  const n = t.pick(1, 5), names = budNames(n, ["Steel", "Oil", "Wood pulp", "Salt"]), at = t.one([undefined, "use", "purchase"]), round = t.one(budWays), rnd = budRound(round);
  const rows = names.map((name) => [name, budAmount(), budPrice(), budAmount(), budPrice(), at === "purchase" || t.chance(20) ? budAmount() : undefined]);
  if (rows.every((r) => Q(r[1]).sign === 0)) rows[0][1] = "3";
  if (t.chance(6)) for (const r of rows) { r[3] = r[1]; r[4] = r[2]; }
  const allSQ = sum(rows.map((r) => Q(r[1]))), allAQ = sum(rows.map((r) => Q(r[3])));
  const cost = (q, p) => rnd(Q(q).mul(p));
  const out = rows.map(([name, sq, sp, aq, ap, bought]) => {
    // stage after stage: planned use, planned mixture of what was used, real use, real price
    const stages = [cost(sq, sp), rnd(allAQ.mul(sq).div(allSQ).mul(sp)), cost(aq, sp), cost(aq, ap)];
    const yield_ = stages[0].sub(stages[1]), mix = stages[1].sub(stages[2]);
    const price = at === "purchase" ? cost(bought, sp).sub(cost(bought, ap)) : stages[2].sub(stages[3]);
    const usage = yield_.add(mix);
    return { row: [name, price, usage, mix, yield_, price.add(usage)], stages };
  });
  const all = ["total", ...budTotals(out.map((o) => o.row), 1, 6)];
  const standard = sum(out.map((o) => o.stages[0])), real = sum(out.map((o) => o.stages[3]));
  const inputs = { materials: budGive(["name", "standard", "standard_price", "used", "price", "bought"], rows), at, round };
  budCheck("material_variance", inputs, {
    value: all[5],
    steps: { "standard cost": standard, "real cost": real, "price variance": all[1], "usage variance": all[2], "mix variance": all[3], "yield variance": all[4], "total variance": all[5] },
    tables: { Materials: { columns: ["material", "price", "usage", "mix", "yield", "total", "word"], rows: [...out.map((o) => o.row), all].map((r) => [...r, budWord(r[5])]) } },
    test: () => (at !== "purchase" && !all[5].eq(standard.sub(real)) ? "the variances do not add up to the whole difference" : ""),
  });
}
// The usual example of a process with two materials in one mixture: 800 kg at 6 and 200 kg at 4 should have been used, and
// 900 at 7 and 250 at 5 were: price 1,150 A, mix 40 F, yield 840 A, worked out by hand.
budCheck("material_variance", { materials: "A=800=6=900=7;B=200=4=250=5" }, { value: -1950, steps: { "price variance": Q(-1150), "mix variance": Q(40), "yield variance": Q(-840) } });
t.refuses("material_variance", { materials: "A=0=6=900=7" }, /standard/);
t.refuses("material_variance", { materials: "A=1=6=-9=7" }, /below 0|used/);
t.refuses("material_variance", { materials: "A=1=6=9=-7" }, /below 0|price/);
t.refuses("material_variance", { materials: "A=1=6=9=7;A=1=6=9=7" }, /A/);
t.refuses("material_variance", { materials: "A=1=6=9=7", at: "purchase" }, /bought/);
t.refuses("material_variance", { materials: "A=1=6=10000000001=7" }, /./);
t.refuses("material_variance", { materials: "" }, /material/);
t.refuses("material_variance", { materials: "A=1=6=9=7", at: "sale" }, /purchase/);

for (let i = 0; i < 240; i++) {
  const n = t.pick(1, 5), names = budNames(n, ["Skilled", "Unskilled", "Night shift"]), round = t.one(budWays), rnd = budRound(round);
  const rows = names.map((name) => { const hours = budAmount(); return [name, budAmount(), budPrice(), hours, budPrice(), t.chance(40) ? undefined : t.chance(10) ? hours : Q(hours).mul(t.pick(0, 30)).div(100).round(4, "down").text()]; });
  if (rows.every((r) => Q(r[1]).sign === 0)) rows[0][1] = "3";
  const allSH = sum(rows.map((r) => Q(r[1]))), allW = sum(rows.map((r) => Q(r[3]).sub(r[5] ?? 0)));
  const out = rows.map(([name, sh, sr, h, r, idle]) => {
    // on the way from the plan to the wages: planned hours, the planned mixture of the hours worked, hours worked, hours paid, real wages
    const worked = Q(h).sub(idle ?? 0);
    const stages = [Q(sh).mul(sr), allW.mul(sh).div(allSH).mul(sr), worked.mul(sr), Q(h).mul(sr), Q(h).mul(r)].map(rnd);
    const step = (k) => stages[k].sub(stages[k + 1]);
    return { row: [name, step(3), step(2), step(0).add(step(1)), step(1), step(0), stages[0].sub(stages[4])], stages };
  });
  const all = ["total", ...budTotals(out.map((o) => o.row), 1, 7)];
  budCheck("labour_variance", { workers: budGive(["name", "standard", "standard_rate", "hours", "rate", "idle"], rows), round }, {
    value: all[6],
    steps: { "standard cost": sum(out.map((o) => o.stages[0])), "real cost": sum(out.map((o) => o.stages[4])), "rate variance": all[1], "idle variance": all[2], "efficiency variance": all[3], "mix variance": all[4], "yield variance": all[5], "total variance": all[6] },
    tables: { Workers: { columns: ["workers", "rate", "idle", "efficiency", "mix", "yield", "total", "word"], rows: [...out.map((o) => o.row), all].map((r) => [...r, budWord(r[6])]) } },
    test: () => (all[1].add(all[2]).add(all[3]).eq(all[6]) ? "" : "the parts do not add up"),
  });
}
t.refuses("labour_variance", { workers: "A=10=5=3=6=4" }, /idle/);
t.refuses("labour_variance", { workers: "A=0=5=3=6" }, /standard/);
t.refuses("labour_variance", { workers: "A=10=5=3=6=-1" }, /idle/);
t.refuses("labour_variance", { workers: "A=10=-5=3=6" }, /./);
t.refuses("labour_variance", { workers: "A=10=5=3=6;A=10=5=3=6" }, /A/);

for (let i = 0; i < 180; i++) {
  const round = t.one(budWays), rnd = budRound(round), sh = budAmount(), rate = budPrice(), h = budAmount(), paid = t.chance(10) ? rnd(Q(sh).mul(rate)).text(15) : budAmount(true, 100000);
  const stages = [rnd(Q(sh).mul(rate)), rnd(Q(h).mul(rate)), Q(paid)];
  const rows = [["expenditure", stages[1].sub(stages[2])], ["efficiency", stages[0].sub(stages[1])], ["total", stages[0].sub(stages[2])]];
  budCheck("variable_overhead_variance", { standard_hours: sh, rate, hours: h, overhead: paid, round }, {
    value: rows[2][1], steps: { absorbed: stages[0], "at the standard rate": stages[1], "expenditure variance": rows[0][1], "efficiency variance": rows[1][1], "total variance": rows[2][1] },
    tables: { Variances: { columns: ["variance", "amount", "word"], rows: rows.map((r) => [...r, budWord(r[1])]) } },
  });
}
t.refuses("variable_overhead_variance", { standard_hours: "-1", rate: "5", hours: "5", overhead: "6" }, /standard.hours/);
t.refuses("variable_overhead_variance", { standard_hours: "1", rate: "5", hours: "5", overhead: "-6" }, /overhead/);
t.refuses("variable_overhead_variance", { standard_hours: "1", rate: "-5", hours: "5", overhead: "6" }, /rate/);
t.refuses("variable_overhead_variance", { standard_hours: "1", rate: "5", overhead: "6" }, /hours/);

for (let i = 0; i < 220; i++) {
  const round = t.one(budWays), rnd = budRound(round), B = budAmount(true, 500000), bh = budAmount(false), sh = budAmount(), h = budAmount(), paid = budAmount(true, 500000);
  const withDays = t.chance(50), bd = withDays ? String(t.pick(1, 31)) : undefined, d = withDays ? String(t.pick(0, 31)) : undefined;
  // the overhead that would be charged for other measures of the work: output, hours, days, plan
  const charged = { output: rnd(Q(B).mul(sh).div(bh)), hours: rnd(Q(B).mul(h).div(bh)), days: withDays ? rnd(Q(B).mul(d).div(bd)) : Q(B) };
  const rows = [["expenditure", Q(B).sub(paid)], ["efficiency", charged.output.sub(charged.hours)], ["capacity", charged.hours.sub(charged.days)], ...(withDays ? [["calendar", charged.days.sub(B)]] : []),
    ["volume", charged.output.sub(B)], ["total", charged.output.sub(paid)]];
  const reply = budCheck("fixed_overhead_variance", { budget: B, budget_hours: bh, standard_hours: sh, hours: h, overhead: paid, budget_days: bd, days: d, round }, {
    value: rows.at(-1)[1],
    steps: { absorbed: charged.output, "for the hours worked": charged.hours, "for the days worked": withDays ? charged.days : null, "calendar variance": withDays ? rows[3][1] : null, ...Object.fromEntries(rows.map(([n, x]) => [`${n} variance`, x])) },
    tables: { Variances: { columns: ["variance", "amount", "word"], rows: rows.map((r) => [...r, budWord(r[1])]) } },
  });
  if (reply) { const g = Object.fromEntries(reply.answer.tables[0].rows.map((r) => [r[0], Q(r[1])])); t.holds("fixed_overhead_variance", { B, bh, sh, h }, sum([g.efficiency, g.capacity, g.calendar ?? ZERO]).eq(g.volume) && g.volume.add(g.expenditure).eq(g.total), "the parts do not add up"); }
}
t.refuses("fixed_overhead_variance", { budget: "5", budget_hours: "0", standard_hours: "1", hours: "1", overhead: "1" }, /planned hours/);
t.refuses("fixed_overhead_variance", { budget: "5", budget_hours: "1", standard_hours: "1", hours: "1", overhead: "1", days: "4" }, /budget_days/);
t.refuses("fixed_overhead_variance", { budget: "5", budget_hours: "1", standard_hours: "1", hours: "1", overhead: "1", budget_days: "4" }, /days/);
t.refuses("fixed_overhead_variance", { budget: "5", budget_hours: "1", standard_hours: "1", hours: "1", overhead: "1", budget_days: "0", days: "1" }, /planned days/);
t.refuses("fixed_overhead_variance", { budget: "-5", budget_hours: "1", standard_hours: "1", hours: "1", overhead: "1" }, /budget/);

for (let i = 0; i < 240; i++) {
  const n = t.pick(1, 5), names = budNames(n, ["Lamp", "Chair", "Big box"]), on = t.one(["revenue", "margin"]), round = t.one(budWays), rnd = budRound(round);
  const rows = names.map((name) => [name, budAmount(), budPrice(), budAmount(), budPrice(), on === "margin" || t.chance(20) ? budPrice() : undefined]);
  if (rows.every((r) => Q(r[1]).sign === 0)) rows[0][1] = "3";
  const allBQ = sum(rows.map((r) => Q(r[1]))), allAQ = sum(rows.map((r) => Q(r[3])));
  const out = rows.map(([name, bq, bp, aq, ap, cost]) => {
    const unit = on === "margin" ? Q(bp).sub(cost) : Q(bp);
    const a = rnd(Q(bq).mul(unit)), b = rnd(allAQ.mul(bq).div(allBQ).mul(unit)), c = rnd(Q(aq).mul(unit));
    const price = rnd(Q(aq).mul(ap)).sub(rnd(Q(aq).mul(bp)));
    return [name, price, c.sub(a), c.sub(b), b.sub(a), price.add(c).sub(a)];
  });
  const all = ["total", ...budTotals(out, 1, 6)];
  budCheck("sales_variance", { products: budGive(["name", "budget_quantity", "budget_price", "quantity", "price", "cost"], rows), on, round }, {
    value: all[5], steps: { "price variance": all[1], "volume variance": all[2], "mix variance": all[3], "quantity variance": all[4], "total variance": all[5] },
    tables: { Products: { columns: ["product", "price", "volume", "mix", "quantity", "total", "word"], rows: [...out, all].map((r) => [...r, budWord(r[5])]) } },
  });
  if (round === "none") { // the whole difference, taken straight from both ends
    const whole = sum(rows.map(([, bq, bp, aq, ap, cost]) => Q(aq).mul(Q(ap).sub(on === "margin" ? cost : 0)).sub(Q(bq).mul(Q(bp).sub(on === "margin" ? cost : 0)))));
    t.holds("sales_variance", { rows }, whole.eq(all[5]), "the parts do not add up to the whole difference");
  }
}
t.refuses("sales_variance", { products: "A=1=5=3=6", on: "margin" }, /cost/);
t.refuses("sales_variance", { products: "A=0=5=3=6", on: "revenue" }, /plan/);
t.refuses("sales_variance", { products: "A=1=5=3=6" }, /on/);
t.refuses("sales_variance", { products: "A=1=-5=3=6", on: "revenue" }, /./);

for (let i = 0; i < 200; i++) {
  const round = t.one(budWays), rnd = budRound(round), by = t.one(["right", "first"]);
  const [SQ, SP, RQ, RP, AQ, AP] = [budAmount(), budPrice(), budAmount(), budPrice(), budAmount(), budPrice()], c = (q, p) => rnd(Q(q).mul(p));
  const planning = by === "right" ? [c(RQ, SP).sub(c(RQ, RP)), c(SQ, SP).sub(c(RQ, SP))] : [c(AQ, SP).sub(c(AQ, RP)), c(SQ, SP).sub(c(RQ, SP))];
  const running = [c(AQ, RP).sub(c(AQ, AP)), by === "right" ? c(RQ, RP).sub(c(AQ, RP)) : c(RQ, SP).sub(c(AQ, SP))];
  const rows = [["planning price", planning[0]], ["planning usage", planning[1]], ["planning", sum(planning)], ["running price", running[0]], ["running usage", running[1]], ["running", sum(running)], ["total", c(SQ, SP).sub(c(AQ, AP))]];
  budCheck("planning_variance", { quantity: SQ, price: SP, right_quantity: RQ, right_price: RP, used: AQ, paid: AP, by, round }, {
    value: rows[2][1], steps: Object.fromEntries(rows),
    tables: { Variances: { columns: ["variance", "amount", "word"], rows: rows.map((r) => [...r, budWord(r[1])]) } },
    test: () => (sum(planning).add(sum(running)).eq(rows[6][1]) ? "" : "planning and running do not add up to the total"),
  });
}
t.refuses("planning_variance", { quantity: "1", price: "1", right_quantity: "1", right_price: "1", used: "1", paid: "1" }, /by/);
t.refuses("planning_variance", { quantity: "-1", price: "1", right_quantity: "1", right_price: "1", used: "1", paid: "1", by: "right" }, /quantity/);
t.refuses("planning_variance", { quantity: "1", price: "1", right_quantity: "1", right_price: "-1", used: "1", paid: "1", by: "right" }, /right price/);

for (let i = 0; i < 160; i++) {
  const n = t.pick(1, 12), names = budNames(n, ["Sales price", "Material", "Wages"]), steps = names.map((x) => [x, t.chance(5) ? t.decimal(-1e14, 1e14, 2) : budSigned()]), budget = budSigned();
  const end = steps.reduce((a, s) => a.add(s[1]), Q(budget)), real = t.chance(50) ? (t.chance(20) ? end.text(10) : budSigned()) : undefined, last = Q(real ?? end), gap = last.sub(end);
  let so = Q(budget);
  const rows = [["budget profit", so, so, null], ...steps.map(([x, a]) => [x, Q(a), (so = so.add(a)), budWord(Q(a))])];
  if (gap.sign) rows.push(["not explained", gap, last, budWord(gap)]);
  rows.push(["real profit", null, last, null]);
  budCheck("profit_bridge", { budget, steps: budGive(["name", "amount"], steps), real }, {
    value: last, steps: { favourable: sum(steps.map((s) => Q(s[1]).max(0))), adverse: sum(steps.map((s) => Q(s[1]).min(0))), "explained profit": end, "not explained": real === undefined ? null : gap, "real profit": last },
    tables: { Bridge: { columns: ["what", "amount", "profit so far", "word"], rows } },
  });
}
t.refuses("profit_bridge", { budget: "1", steps: "" }, /step/);
t.refuses("profit_bridge", { budget: "1", steps: "a=1;a=2" }, /a/);
t.refuses("profit_bridge", { budget: "10000000000000000", steps: "a=1" }, /./);

for (let i = 0; i < 220; i++) {
  const n = t.pick(1, 8), names = budNames(n, ["Steel", "Power", "Rent"]);
  const rows = names.map((name) => {
    const s = t.chance(8) ? "0" : budSigned(9000), d = t.chance(70) ? t.decimal("0.5", 900, 1) : undefined;
    const real = t.chance(10) ? s : t.chance(15) && d ? Q(s).add(Q(d).mul(2)).text() : Q(s).add(budSigned(2000)).text();
    const risk = t.chance(70);
    return [name, s, real, d, risk ? t.pick(0, 100) : undefined, risk ? t.pick(0, 5000) : undefined];
  });
  const amount = t.chance(60) ? String(t.pick(0, 1500)) : undefined, percent = t.chance(60) ? String(t.pick(0, 40)) : undefined, times = t.chance(50) ? t.one(["1", "2", "3", "2.5"]) : undefined;
  let look = t.chance(50) ? String(t.pick(0, 800)) : undefined;
  if (!amount && !percent && !times && !look) look = "100";
  const correct = look && t.chance(50) ? String(t.pick(0, 900)) : undefined, need = t.one([undefined, "any", "all"]);
  let found = 0;
  const table = rows.map(([name, s, r, d, chance, loss]) => {
    const diff = Q(r).sub(s), size = diff.abs(), passed = [], made = [];
    const test = (name_, ok) => { made.push(name_); if (ok) passed.push(name_); };
    if (amount) test("amount", size.cmp(amount) >= 0);
    if (percent) test("percent", size.mul(100).cmp(Q(s).abs().mul(percent)) >= 0);
    if (times && d) test("times", size.cmp(Q(d).mul(times)) >= 0);
    if (look && loss !== undefined) test("look_cost", Q(look).mul(100).add(Q(correct ?? 0).mul(chance)).cmp(Q(loss).mul(chance)) < 0);
    const yes = made.length > 0 && (need === "all" ? passed.length === made.length : passed.length > 0);
    if (yes) found += 1;
    return [name, Q(s), Q(r), diff, Q(s).sign ? size.mul(100).div(Q(s).abs()) : null, passed.join(", "), yes ? "yes" : "no"];
  });
  budCheck("variance_control", { costs: budGive(["name", "standard", "real", "deviation", "chance", "loss"], rows), amount, percent, times, look_cost: look, correct_cost: correct, need }, {
    value: Q(found), steps: { ...Object.fromEntries(table.map((r) => [r[0], r[3]])), "worth a look": Q(found) },
    tables: { Variances: { columns: ["name", "standard", "real", "difference", "percent", "tests passed", "look"], rows: table } },
  });
}
t.refuses("variance_control", { costs: "a=5=6" }, /limit/);
t.refuses("variance_control", { costs: "a=5=6", amount: "-1" }, /below 0/);
t.refuses("variance_control", { costs: "a=5=6=1=101=3", look_cost: "1" }, /chance|100/);
t.refuses("variance_control", { costs: "a=5=6=0", times: "1" }, /deviation/);
t.refuses("variance_control", { costs: "a=5=6", times: "0" }, /above 0/);

// Budgets ------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const n = t.pick(1, 8), names = budNames(n, ["Sales", "Power", "Rent paid"]), round = t.one(budWays), rnd = budRound(round), withReal = t.chance(60);
  const levels = [...new Set(t.list(1, 5, () => (t.chance(70) ? String(t.pick(0, 20000)) : t.decimal(0, 200, 2))))];
  const rows = names.map((name) => [name, t.one(["income", "cost"]), t.chance(30) ? undefined : budAmount(true, 90000), t.chance(25) ? undefined : budPrice(), withReal ? budAmount(true, 500000) : undefined]);
  const at = (r, level) => rnd(Q(r[2] ?? 0).add(Q(r[3] ?? 0).mul(level))), sign = (r) => (r[1] === "income" ? 1 : -1);
  const profit = (f) => sum(rows.map((r) => Q(f(r)).mul(sign(r)))), last = levels.at(-1), first = levels[0];
  const tables = { Budgets: { columns: ["line", ...levels.map((l) => `at ${l}`)], rows: [...rows.map((r) => [r[0], ...levels.map((l) => at(r, l))]), ["profit", ...levels.map((l) => profit((r) => at(r, l)))]] } };
  const kind = (k, f) => sum(rows.filter((r) => r[1] === k).map(f));
  const steps = { income: kind("income", (r) => at(r, last)), costs: kind("cost", (r) => at(r, last)), profit: profit((r) => at(r, last)) };
  if (withReal) {
    const made = (name, b, f, r, s) => { const activity = f.sub(b).mul(s), spending = Q(r).sub(f).mul(s); return [name, b, f, activity, Q(r), spending, activity.add(spending), budWord(activity.add(spending))]; };
    const all = made("profit", profit((r) => at(r, first)), profit((r) => at(r, last)), profit((r) => r[4]), 1);
    tables.Differences = { columns: ["line", "budget", "flexible budget", "activity", "real", "spending", "together", "word"], rows: [...rows.map((r) => made(r[0], at(r, first), at(r, last), r[4], sign(r))), all] };
    Object.assign(steps, { "real profit": all[4], "activity difference": all[3], "spending difference": all[5] });
  }
  budCheck("flexible_budget", { lines: budGive(["name", "kind", "fixed", "for_one", "real"], rows), levels: levels.join(" "), round }, { value: steps.profit, steps, tables });
}
t.refuses("flexible_budget", { lines: "a=income==5=3;b=cost=5", levels: "8 9" }, /real/);
t.refuses("flexible_budget", { lines: "a=income==5", levels: "8 9 8" }, /./);
t.refuses("flexible_budget", { lines: "a=income==5", levels: "-8 9" }, /level/);
t.refuses("flexible_budget", { lines: "a=income=-1=5", levels: "9" }, /./);
t.refuses("flexible_budget", { lines: "a=income==5", levels: "1 2 3 4 5 6 7 8 9 10 11 12 13" }, /12/);

for (let i = 0; i < 220; i++) {
  const round = t.one(budWays), rnd = budRound(round), np = t.pick(1, 4), nm = t.pick(0, 4), hours = t.chance(80);
  const products = budNames(np, ["Table", "Lamp"]).map((name) => {
    const q = budAmount(), closing = t.chance(70) ? budAmount(true, 500) : undefined;
    return [name, q, budPrice(), t.chance(60) ? Q(q).add(closing ?? 0).mul(t.pick(0, 100)).div(100).round(3, "down").text() : undefined, closing, hours && t.chance(80) ? t.decimal(0, 20, 2) : undefined, hours && t.chance(80) ? budPrice() : undefined];
  });
  const making = products.map((p) => Q(p[1]).add(p[4] ?? 0).sub(p[3] ?? 0));
  const matNames = budNames(nm, ["Wood", "Oil"]), uses = [];
  for (const [k] of products.entries()) for (const m of matNames) if (t.chance(60)) uses.push([products[k][0], m, t.decimal("0.01", t.one([5, 5, 2000]), t.pick(2, 4))]);
  const need = matNames.map((m) => sum(uses.filter((u) => u[1] === m).map((u) => making[products.findIndex((p) => p[0] === u[0])].mul(u[2]))));
  const materials = matNames.map((m, k) => { const closing = t.chance(70) ? budAmount(true, 900) : undefined; return [m, budPrice(), t.chance(60) ? need[k].add(closing ?? 0).mul(t.pick(0, 100)).div(100).round(5, "down").min(1e10).text() : undefined, closing]; });
  const sales = products.map((p) => [p[0], Q(p[1]), Q(p[2]), rnd(Q(p[1]).mul(p[2]))]);
  const wages = products.map((p, k) => [p[0], making[k], making[k].mul(p[5] ?? 0), Q(p[6] ?? 0), rnd(making[k].mul(p[5] ?? 0).mul(p[6] ?? 0))]);
  const bought = materials.map((m, k) => { const b = need[k].add(m[3] ?? 0).sub(m[2] ?? 0); return [m[0], need[k], Q(m[3] ?? 0), Q(m[2] ?? 0), b, Q(m[1]), rnd(b.mul(m[1]))]; });
  const tables = {
    Sales: { columns: ["product", "quantity", "price", "sales"], rows: [...sales, ["total", null, null, sum(sales.map((r) => r[3]))]] },
    Making: { columns: ["product", "sales", "closing", "opening", "making"], rows: products.map((p, k) => [p[0], Q(p[1]), Q(p[4] ?? 0), Q(p[3] ?? 0), making[k]]) },
  };
  if (nm) tables.Materials = { columns: ["material", "need", "closing", "opening", "buying", "price", "cost"], rows: [...bought, ["total", null, null, null, null, null, sum(bought.map((r) => r[6]))]] };
  if (products.some((p) => Q(p[5] ?? 0).sign)) tables.Wages = { columns: ["product", "making", "hours", "rate", "wages"], rows: [...wages.filter((_, k) => Q(products[k][5] ?? 0).sign), ["total", null, null, null, sum(wages.map((r) => r[4]))]] };
  budCheck("functional_budgets", { products: budGive(["name", "quantity", "price", "opening", "closing", "hours", "rate"], products), materials: nm ? budGive(["name", "price", "opening", "closing"], materials) : undefined, uses: uses.length ? budGive(["product", "material", "quantity"], uses) : undefined, round }, {
    value: sum(bought.map((r) => r[6])), tables,
    steps: { sales: sum(sales.map((r) => r[3])), wages: sum(wages.map((r) => r[4])), purchases: sum(bought.map((r) => r[6])), ...Object.fromEntries(bought.map((r) => [`need of ${r[0]}`, r[1]])) },
  });
}
t.refuses("functional_budgets", { products: "A=10=5=20" }, /A/);
t.refuses("functional_budgets", { products: "A=10=5", materials: "M=2=100", uses: "A=M=3" }, /M/);
t.refuses("functional_budgets", { products: "A=10=5", materials: "M=2", uses: "B=M=3" }, /B/);
t.refuses("functional_budgets", { products: "A=10=5", materials: "M=2", uses: "A=N=3" }, /N/);
t.refuses("functional_budgets", { products: "A=10=5", materials: "M=2", uses: "A=M=3;A=M=1" }, /./);
t.refuses("functional_budgets", { products: "A=10=5", materials: "M=2", uses: "A=M=0" }, /./);

/** Single payments of an amount by its shares: [periods later, money]; the parts never lose a unit. */
const budPayments = (amount, shares, rnd) => {
  let so = ZERO, paid = ZERO;
  return shares.map((s, k) => { so = so.add(s); const upTo = rnd(Q(amount).mul(so).div(100)), part = upTo.sub(paid); paid = upTo; return [k, part]; });
};
/** The loan for the gap, moved by one multiple of the step at a time where there is a step. */
const budLoans = (changes, { opening, minimum, loan, percent, step, rnd }) => {
  let cash = Q(opening ?? 0), owed = Q(loan ?? 0);
  return changes.map((change) => {
    const start = cash, interest = rnd(owed.mul(percent ?? 0).div(100));
    cash = cash.add(change).sub(interest);
    let fresh = ZERO, back = ZERO;
    if (minimum !== undefined) {
      const by = Q(step ?? 0), gap = Q(minimum).sub(cash);
      if (gap.sign > 0) fresh = by.sign ? gap.div(by).ceil().mul(by) : gap;
      else if (owed.sign > 0 && gap.sign < 0) { const spare = gap.neg(); back = spare.cmp(owed) >= 0 ? owed : by.sign ? spare.div(by).floor().mul(by) : spare; }
    }
    cash = cash.add(fresh).sub(back); owed = owed.add(fresh).sub(back);
    return { start, change, interest, fresh, back, end: cash, owed };
  });
};
const budShares = (n, whole) => {
  const cuts = Array.from({ length: n - 1 }, () => t.pick(0, 100)).sort((a, b) => a - b), all = [...cuts, whole ? 100 : t.pick(cuts.at(-1) ?? 0, 100)];
  return all.map((x, i) => String(x - (all[i - 1] ?? 0)));
};
for (let i = 0; i < 260; i++) {
  const n = t.pick(1, 12), lines = t.pick(1, 6), round = t.one(budWays), rnd = budRound(round), names = budNames(lines, ["Sales", "Wages", "New machine"]);
  const rows = names.map((name) => [name, t.one(["in", "out"]), Array.from({ length: n }, () => budAmount(true, 20000)).join(" "), t.chance(50) ? budShares(t.pick(1, 5), t.chance(70)).join(" ") : undefined]);
  const opening = t.chance(80) ? budSigned(30000) : undefined, minimum = t.chance(65) ? String(t.pick(0, 10000)) : undefined, loan = t.chance(40) ? budAmount(true, 20000) : undefined;
  const percent = t.chance(70) ? t.decimal(0, 5, 2) : undefined, step = t.chance(40) ? t.one(["1000", "500", "1", "250.5", "0"]) : undefined;
  const moved = rows.map(() => Array(n).fill(ZERO)), later = { in: ZERO, out: ZERO };
  rows.forEach((r, k) => r[2].split(" ").forEach((amount, from) => {
    for (const [late, part] of r[3] ? budPayments(amount, r[3].split(" "), rnd) : [[0, Q(amount)]]) {
      if (from + late < n) moved[k][from + late] = moved[k][from + late].add(r[1] === "in" ? part : part.neg()); else later[r[1]] = later[r[1]].add(part);
    }
  }));
  const changes = Array.from({ length: n }, (_, p) => sum(moved.map((m) => m[p]))), flow = budLoans(changes, { opening, minimum, loan, percent, step, rnd });
  const table = [["at the start", ...flow.map((f) => f.start)], ...rows.map((r, k) => [r[0], ...moved[k]]), ["change", ...changes]];
  if (minimum !== undefined || loan !== undefined && Q(loan).sign) table.push(["interest", ...flow.map((f) => f.interest.neg())], ["new loan", ...flow.map((f) => f.fresh)], ["paid back", ...flow.map((f) => f.back.neg())]);
  table.push(["at the end", ...flow.map((f) => f.end)]);
  if (minimum !== undefined || loan !== undefined && Q(loan).sign) table.push(["loan owed", ...flow.map((f) => f.owed)]);
  budCheck("cash_budget", { lines: budGive(["name", "kind", "amounts", "shares"], rows), opening, minimum, loan, percent_period: percent, step, round }, {
    value: flow.at(-1).end, tables: { Cash: { columns: ["line", ...flow.map((_, p) => `period ${p + 1}`)], rows: table } },
    steps: { ...Object.fromEntries(flow.map((f, p) => [`period ${p + 1}`, f.end])), "lowest cash": flow.map((f) => f.end).reduce(budMin), ...(rows.some((r) => r[3]) ? { "still to come": later.in, "still to pay": later.out } : {}) },
    test: () => (minimum !== undefined && flow.some((f) => f.end.lt(minimum)) ? "the cash falls below the minimum" : ""),
  });
}
t.refuses("cash_budget", { lines: "a=in=1 2;b=out=1" }, /./);
t.refuses("cash_budget", { lines: "a=in=1 2=60 50" }, /100/);
t.refuses("cash_budget", { lines: "a=in=1 -2" }, /below 0/);
t.refuses("cash_budget", { lines: "a=in=1 2", minimum: "-1" }, /lowest cash/);
t.refuses("cash_budget", { lines: "a=in=1 2", loan: "-1" }, /loan/);
t.refuses("cash_budget", { lines: "a=in=1 2", percent_period: "101" }, /one period/);

// The master budget, with an own set of books ------------------------------------------------------------------------------
function budBooks(m) {
  const { n, rnd } = m, held = new Map();
  const post = (debit, credit, amount) => { held.set(debit, (held.get(debit) ?? ZERO).add(amount)); held.set(credit, (held.get(credit) ?? ZERO).sub(amount)); };
  const has = (account) => held.get(account) ?? ZERO;
  const months = Array.from({ length: n }, (_, p) => p);
  const cashLines = new Map(), cash = (name, p, x) => { if (!cashLines.has(name)) cashLines.set(name, Array(n).fill(ZERO)); cashLines.get(name)[p] = cashLines.get(name)[p].add(x); };
  // what stands there at the start; the owners' profits kept are what is left
  const goodsStart = sum(m.products.map((x) => rnd(Q(x.opening).mul(x.opening_cost)))), materialsStart = sum(m.materials.map((x) => rnd(Q(x.opening).mul(x.price))));
  for (const [account, x] of [["cash", m.opening], ["customers", sum(m.receivables.map((x) => Q(x)))], ["materials", materialsStart], ["goods", goodsStart], ["fixed assets", m.fixed_assets]]) post(account, "profits kept", Q(x));
  for (const [account, x] of [["suppliers", sum(m.payables.map((x) => Q(x)))], ["loans", m.loan], ["tax owed", m.tax_owed], ["capital", m.capital]]) post("profits kept", account, Q(x));
  const start = new Map(held);
  // quantities, from the last month of the plan to the first need
  const plan = (out, opening, percent, closing) => {
    let there = Q(opening);
    return months.map((p) => { const wanted = p + 1 < n ? Q(out[p + 1]).mul(percent).div(100) : Q(closing), make = budMax(Q(out[p]).add(wanted).sub(there), ZERO); there = there.add(make).sub(out[p]); return { make, there }; });
  };
  const made = m.products.map((x) => plan(x.sales, x.opening, x.stock_percent, x.closing));
  const need = m.materials.map((x) => months.map((p) => sum(m.uses.filter((u) => u.material === x.name).map((u) => made[m.products.findIndex((y) => y.name === u.product)][p].make.mul(u.quantity)))));
  const bought = m.materials.map((x, k) => plan(need[k], x.opening, x.stock_percent, x.closing));
  const pieces = months.map((p) => sum(made.map((x) => x[p].make))), sold = months.map((p) => sum(m.products.map((x) => Q(x.sales[p])))), hours = months.map((p) => sum(made.map((x, k) => x[p].make.mul(m.products[k].hours))));
  const salesOf = m.products.map((x) => months.map((p) => rnd(Q(x.sales[p]).mul(x.price))));
  const costs = { purchases: [], wages: [], "making overheads": [], "depreciation in making": [], "selling overheads": [], "depreciation in selling": [] };
  const late = (amount, shares, p, pay) => { for (const [k, part] of budPayments(amount, shares, rnd)) if (p + k < n) pay(p + k, part); };
  const due = []; // all that moves in money, as [month, debit, credit, amount, line]
  m.receivables.forEach((x, p) => p < n && due.push([p, "cash", "customers", Q(x), "from old bills"]));
  m.payables.forEach((x, p) => p < n && due.push([p, "suppliers", "cash", Q(x), "old bills of suppliers"]));
  for (const p of months) {
    const s = sum(salesOf.map((x) => x[p]));
    post("customers", "sales", s); late(s, m.collected, p, (at, part) => due.push([at, "cash", "customers", part, "from the sales"]));
    const b = sum(bought.map((x, k) => rnd(x[p].make.mul(m.materials[k].price))));
    costs.purchases.push(b); post("materials", "suppliers", b); late(b, m.paid, p, (at, part) => due.push([at, "suppliers", "cash", part, "purchases"]));
    const w = sum(made.map((x, k) => rnd(x[p].make.mul(m.products[k].hours).mul(m.products[k].rate))));
    costs.wages.push(w); due.push([p, "goods", "cash", w, "wages"]);
    for (const [kind, line, account] of [["making", "making overheads", "goods"], ["selling", "selling overheads", "selling"]]) {
      const own = m.overheads.filter((x) => x.kind === kind);
      const money = sum(own.map((x) => rnd(Q(x.fixed).add(Q(x.for_one).mul(kind === "making" ? pieces[p] : sold[p])).add(Q(x.for_hour).mul(hours[p]))))), worn = sum(own.map((x) => Q(x.depreciation)));
      costs[line].push(money); costs[`depreciation in ${kind}`].push(worn); due.push([p, account, "cash", money, line]); post(account, "fixed assets", worn);
    }
    for (const x of m.others) { const a = Q(x.amounts[p]); due.push([p, "cash", { asset: "fixed assets", loan: "loans", capital: "capital", dividend: "profits kept", tax: "tax owed" }[x.kind], a, x.name]); }
  }
  const changes = months.map(() => ZERO);
  for (const [p, debit, credit, amount, line] of due) { post(debit, credit, amount); const x = debit === "cash" ? amount : amount.neg(); cash(line, p, x); changes[p] = changes[p].add(x); }
  const flow = budLoans(changes, { ...m, percent: m.percent_period });
  for (const f of flow) { post("interest", "cash", f.interest); post("cash", "loans", f.fresh); post("loans", "cash", f.back); }
  // materials that are left stand at their price; what is gone went into the goods
  const materialsEnd = sum(bought.map((x, k) => rnd(x[n - 1].there.mul(m.materials[k].price)))), used = has("materials").sub(materialsEnd);
  post("goods", "materials", used);
  // what one piece costs, and the layers of goods that are left: the newest ones
  const allHours = sum(hours), allPieces = sum(pieces), byHours = allHours.sign > 0, base = byHours ? allHours : allPieces;
  const overhead = sum([...costs["making overheads"], ...costs["depreciation in making"]]);
  if (base.sign === 0 && overhead.sign) return null;
  const one = m.products.map((x) => { const a = sum(m.uses.filter((u) => u.product === x.name).map((u) => Q(u.quantity).mul(m.materials.find((y) => y.name === u.material).price))), w = Q(x.hours).mul(x.rate), o = base.sign ? overhead.mul(byHours ? x.hours : 1).div(base) : ZERO; return [x.name, a, w, o, a.add(w).add(o)]; });
  const goodsEnd = sum(m.products.map((x, k) => {
    const layers = [[Q(x.opening), Q(x.opening_cost)], [sum(made[k].map((y) => y.make)), one[k][4]]];
    let out = sum(x.sales.map((x) => Q(x)));
    for (const layer of layers) { const go = budMin(layer[0], out); layer[0] = layer[0].sub(go); out = out.sub(go); }
    return rnd(sum(layers.map(([q, c]) => q.mul(c))));
  }));
  const allWages = sum(costs.wages), costOfSales = has("goods").sub(goodsEnd);
  post("cost of sales", "goods", costOfSales);
  const sales = has("sales").neg(), before = sales.sub(costOfSales).sub(has("selling")).sub(has("interest")), tax = before.sign > 0 ? rnd(before.mul(m.tax_percent).div(100)) : ZERO;
  post("tax", "tax owed", tax);
  const profit = before.sub(tax);
  for (const a of ["sales", "cost of sales", "selling", "interest", "tax"]) { const x = has(a); post("profits kept", a, x); }
  return { start, end: held, flow, cashLines, costs, one, made, bought, salesOf, sales, costOfSales, before, tax, profit, goodsStart, goodsEnd, used, allWages, overhead, interest: sum(flow.map((f) => f.interest)), selling: sum([...costs["selling overheads"], ...costs["depreciation in selling"]]) };
}
/** Rows that are 0 all over may be left out of a table, and no other ones. */
const budLoose = (table, wanted) => {
  const given = new Map(table.rows.map((r) => [r[0], r.slice(1)]));
  for (const [name, ...cells] of wanted) {
    const g = given.get(name);
    if (!g) { if (cells.some((x) => x.sign)) return `"${table.name}" has no row "${name}" (${cells.join(" ")})`; continue; }
    given.delete(name);
    for (let c = 0; c < cells.length; c++) if (!budSame(g[c], cells[c])) return `"${table.name}", ${name}, ${table.columns[c + 1]} is ${g[c]}, not ${cells[c]}`;
  }
  return given.size ? `"${table.name}" has a row too much: ${[...given.keys()].join(", ")}` : "";
};
let budSkipped = 0;
const budMasterCheck = (m, inputs) => {
  const b = budBooks(m);
  if (!b) { budSkipped += 1; return; }
  const P = m.n, per = Array.from({ length: P }, (_, p) => p), total = (list) => [...list, sum(list)];
  const sheet = (held) => Object.fromEntries(["cash", "customers", "materials", "goods", "fixed assets", "suppliers", "loans", "tax owed", "capital", "profits kept"].map((a, i) => [a, i < 5 ? held.get(a) ?? ZERO : (held.get(a) ?? ZERO).neg()]));
  const s = sheet(b.start), e = sheet(b.end), assets = (x) => sum([x.cash, x.customers, x.materials, x.goods, x["fixed assets"]]), debts = (x) => sum([x.suppliers, x.loans, x["tax owed"], x.capital, x["profits kept"]]);
  t.holds("master_budget", inputs, assets(e).eq(debts(e)) && assets(s).eq(debts(s)), "the own books do not balance");
  budCheck("master_budget", inputs, {
    value: b.profit,
    steps: { sales: b.sales, "cost of sales": b.costOfSales, "gross profit": b.sales.sub(b.costOfSales), "profit before tax": b.before, tax: b.tax, "profit after tax": b.profit, "cash at the end": e.cash, "all assets": assets(e), "all debts and capital": debts(e) },
    test: (r) => {
      const table = (name) => r.answer.tables.find((x) => x.name === name);
      for (const name of ["Sales", "Making", "Cost of one", "Costs", "Cash", "Profit", "Balance sheet"]) if (!table(name)) return `there is no table "${name}"`;
      if (m.materials.length && !table("Buying")) return "there is no table Buying";
      return budLoose(table("Sales"), [...b.salesOf.map((x, k) => [m.products[k].name, ...total(x)]), ["total", ...total(per.map((p) => sum(b.salesOf.map((x) => x[p]))))]])
        || budLoose(table("Making"), b.made.map((x, k) => [m.products[k].name, ...total(x.map((y) => y.make))]))
        || (m.materials.length ? budLoose(table("Buying"), b.bought.map((x, k) => [m.materials[k].name, ...total(x.map((y) => y.make))])) : "")
        || budLoose(table("Cost of one"), b.one)
        || budLoose(table("Costs"), Object.entries(b.costs).map(([name, x]) => [name, ...total(x)]))
        || budLoose(table("Cash"), [["at the start", ...b.flow.map((f) => f.start)], ...[...b.cashLines].map(([name, x]) => [name, ...x]), ["change", ...b.flow.map((f) => f.change)], ["interest", ...b.flow.map((f) => f.interest.neg())], ["new loan", ...b.flow.map((f) => f.fresh)], ["paid back", ...b.flow.map((f) => f.back.neg())], ["at the end", ...b.flow.map((f) => f.end)], ["loan owed", ...b.flow.map((f) => f.owed)]])
        || budLoose(table("Profit"), [["sales", b.sales], ["goods at the start", b.goodsStart.neg()], ["materials used", b.used.neg()], ["wages", b.allWages.neg()], ["making overheads", b.overhead.neg()], ["goods at the end", b.goodsEnd], ["gross profit", b.sales.sub(b.costOfSales)], ["selling overheads", b.selling.neg()], ["interest", b.interest.neg()], ["profit before tax", b.before], ["tax", b.tax.neg()], ["profit after tax", b.profit]])
        || budLoose(table("Balance sheet"), [...Object.keys(s).map((a) => [a, s[a], e[a]]), ["all assets", assets(s), assets(e)], ["all debts and capital", debts(s), debts(e)]]);
    },
  });
};
for (let i = 0; i < 260; i++) {
  const n = t.chance(90) ? t.pick(1, 6) : t.pick(7, 24), round = t.one(budWays), few = (x, other) => (t.chance(65) ? x : other), q = (top) => (t.chance(70) ? String(t.pick(0, top)) : t.decimal(0, top, 2)), withHours = t.chance(75);
  const products = budNames(t.pick(1, 3), ["Lamp", "Desk"]).map((name) => ({ name, price: t.decimal(20, 300, 2), sales: Array.from({ length: n }, () => q(900)), hours: withHours ? few(t.decimal("0.1", 4, 2), "0") : "0", rate: few(t.decimal(5, 30, 2), "0"), opening: few(q(300), "0"), opening_cost: few(t.decimal(1, 90, 2), "0"), stock_percent: few(String(t.pick(0, 150)), "0"), closing: few(q(300), "0") }));
  const materials = budNames(t.pick(0, 3), ["Steel", "Glass"]).map((name) => ({ name, price: t.decimal("0.1", 20, 3), opening: few(q(900), "0"), stock_percent: few(String(t.pick(0, 120)), "0"), closing: few(q(500), "0") }));
  const uses = []; for (const p of products) for (const x of materials) if (t.chance(70)) uses.push({ product: p.name, material: x.name, quantity: t.decimal("0.1", 6, 2) });
  const overheads = budNames(t.pick(0, 4), ["Factory", "Office"]).map((name) => ({ name, kind: t.one(["making", "selling"]), fixed: few(t.decimal(0, 6000, 2), "0"), for_one: few(t.decimal(0, 5, 2), "0"), for_hour: few(t.decimal(0, 4, 2), "0"), depreciation: few(t.decimal(0, 1500, 2), "0") }));
  const kinds = ["asset", "loan", "capital", "dividend", "tax"];
  const others = budNames(t.pick(0, 4), ["Machine", "Owner", "Bank"]).map((name) => { const kind = t.one(kinds); return { name, kind, amounts: Array.from({ length: n }, () => (t.chance(50) ? "0" : String(["asset", "dividend", "tax"].includes(kind) ? -t.pick(0, 900) : t.pick(0, 9000)))) }; });
  const m = {
    n, rnd: budRound(round), products, materials, uses, overheads, others, collected: budShares(t.pick(1, 4), true), paid: budShares(t.pick(1, 4), true),
    receivables: t.chance(70) ? t.list(1, n, () => q(9000)) : [], payables: t.chance(70) ? t.list(1, n, () => q(5000)) : [],
    fixed_assets: t.chance(80) ? String(t.pick(60000, 200000)) : "70000", tax_owed: few("4000", "0"), capital: few(String(t.pick(0, 90000)), "0"), tax_percent: few(t.decimal(0, 40, 1), "0"),
    opening: few(String(t.pick(-5000, 40000)), "0"), minimum: t.chance(65) ? String(t.pick(0, 20000)) : undefined, loan: few(q(20000), "0"), percent_period: few(t.decimal(0, 3, 2), "0"), step: few(t.one(["1000", "500", "100"]), "0"),
  };
  const text = (columns, rows) => (rows.length ? budGive(columns, rows.map((r) => columns.map((c) => (Array.isArray(r[c]) ? r[c].join(" ") : r[c] === "0" && !["price", "sales"].includes(c) && t.chance(50) ? undefined : r[c])))) : undefined);
  const inputs = {
    products: text(["name", "price", "sales", "hours", "rate", "opening", "opening_cost", "stock_percent", "closing"], products), materials: text(["name", "price", "opening", "stock_percent", "closing"], materials), uses: text(["product", "material", "quantity"], uses),
    overheads: text(["name", "kind", "fixed", "for_one", "for_hour", "depreciation"], overheads), others: text(["name", "kind", "amounts"], others), collected: m.collected.join(" "), paid: m.paid.join(" "), receivables: m.receivables.join(" ") || undefined, payables: m.payables.join(" ") || undefined,
    fixed_assets: m.fixed_assets, tax_owed: m.tax_owed, capital: m.capital, tax_percent: m.tax_percent, opening: m.opening, minimum: m.minimum, loan: m.loan, percent_period: m.percent_period, step: m.step, round,
  };
  budMasterCheck(m, inputs);
}
t.refuses("master_budget", { products: "A=5=1 2;B=5=1" }, /./);
t.refuses("master_budget", { products: "A=5=1 2", materials: "M=1", uses: "A=N=1" }, /N/);
t.refuses("master_budget", { products: "A=5=1 2", collected: "50 40" }, /100/);
t.refuses("master_budget", { products: "A=5=1 -2" }, /./);
t.refuses("master_budget", { products: "A=5=1 2", others: "X=asset=5" }, /./);
t.refuses("master_budget", { products: "A=5=1 2", tax_percent: "101" }, /tax must/);

// Moving on, ratios, spreading ------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const n = t.pick(1, 14), done = t.pick(1, n), round = t.one(budWays), rnd = budRound(round), names = budNames(t.pick(1, 6), ["Sales", "Wages", "Adverts"]), many = (k) => Array.from({ length: k }, () => budSigned(3000));
  const rows = names.map((name) => [name, t.one(["income", "cost"]), many(n).join(" "), t.chance(50) ? many(done).join(" ") : undefined, t.chance(50) ? t.decimal(-100, 60, 1) : undefined, t.chance(25) ? many(done).join(" ") : undefined]);
  const line = (r) => { const all = new Map(r[2].split(" ").map((x, k) => [k + 1, Q(x)])), was = new Map(all); (r[3]?.split(" ") ?? []).forEach((x, k) => was.set(k + 1, Q(x)));
    for (let k = 1; k <= done; k++) all.set(n + k, r[5] ? Q(r[5].split(" ")[k - 1]) : r[4] !== undefined ? rnd(was.get(k).mul(Q(100).add(r[4])).div(100)) : ZERO);
    return Array.from({ length: n }, (_, k) => all.get(done + 1 + k)); };
  const made = rows.map(line), sign = (r) => (r[1] === "income" ? 1 : -1), profit = made[0].map((_, k) => sum(made.map((x, j) => x[k].mul(sign(rows[j])))));
  const periods = made[0].map((_, k) => `period ${done + 1 + k}`), kind = (w) => sum(made.filter((_, j) => rows[j][1] === w).map(sum));
  const tables = { "New budget": { columns: ["line", ...periods, "total"], rows: [...made.map((x, j) => [rows[j][0], ...x, sum(x)]), ["profit", ...profit, sum(profit)]] } };
  const known = rows.filter((r) => r[3]);
  if (known.length) tables.Done = { columns: ["line", "budget", "real", "difference", "word"], rows: known.map((r) => { const b = sum(r[2].split(" ").slice(0, done).map((x) => Q(x))), w = sum(r[3].split(" ").map((x) => Q(x))), d = w.sub(b).mul(sign(r)); return [r[0], b, w, d, budWord(d)]; }) };
  budCheck("rolling_budget", { lines: budGive(["name", "kind", "amounts", "real", "percent", "next"], rows), done, round }, { value: sum(profit), steps: { income: kind("income"), costs: kind("cost"), profit: sum(profit) }, tables });
}
t.refuses("rolling_budget", { lines: "a=income=1 2", done: "3" }, /done|2/);
t.refuses("rolling_budget", { lines: "a=income=1 2", done: "0" }, /done/);
t.refuses("rolling_budget", { lines: "a=income=1 2=5", done: "2" }, /real/);
t.refuses("rolling_budget", { lines: "a=income=1 2==-101", done: "1" }, /100/);
t.refuses("rolling_budget", { lines: "a=income=1 2===5", done: "2" }, /next/);

for (let i = 0; i < 160; i++) {
  const sh = budAmount(), h = budAmount(false), bh = budAmount(false), both = t.chance(60), d = both ? String(t.pick(0, 31)) : undefined, bd = both ? String(t.pick(1, 31)) : undefined, most = t.chance(60) ? budAmount(false) : undefined, pc = (a, b) => Q(a).mul(100).div(b);
  const speed = pc(sh, h), full = pc(h, bh);
  t.holds("activity_ratios", { sh, h, bh }, speed.mul(full).div(100).eq(pc(sh, bh)), "efficiency x capacity is not the activity");
  budCheck("activity_ratios", { standard_hours: sh, hours: h, budget_hours: bh, days: d, budget_days: bd, most_hours: most }, {
    value: pc(sh, bh), steps: { "efficiency ratio": speed, "capacity ratio": full, "calendar ratio": both ? pc(d, bd) : null, "planned use of capacity": most ? pc(bh, most) : null, "real use of capacity": most ? pc(h, most) : null },
  });
}
t.refuses("activity_ratios", { standard_hours: "1", hours: "0", budget_hours: "1" }, /hours/);
t.refuses("activity_ratios", { standard_hours: "1", hours: "1", budget_hours: "0" }, /planned hours/);
t.refuses("activity_ratios", { standard_hours: "1", hours: "1", budget_hours: "1", days: "1" }, /budget_days/);
t.refuses("activity_ratios", { standard_hours: "1", hours: "1", budget_hours: "1", most_hours: "0" }, /most hours/);

/** Sharing out: every part is cut, and then one unit after the other goes to the part that is furthest below its share. */
const budShareOut = (amount, weights, places) => {
  const unit = Q(1n, 10n ** BigInt(places)), all = sum(weights.map((x) => Q(x))), exact = weights.map((w) => Q(amount).abs().mul(w).div(all)), parts = exact.map((x) => x.round(places, "down"));
  for (let left = Q(amount).abs().sub(sum(parts)); left.sign > 0; left = left.sub(unit)) { let at = 0; exact.forEach((x, k) => { if (x.sub(parts[k]).cmp(exact[at].sub(parts[at])) > 0) at = k; }); parts[at] = parts[at].add(unit); }
  return Q(amount).sign < 0 ? parts.map((x) => x.neg()) : parts;
};
const budMonths = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
for (let i = 0; i < 200; i++) {
  const first = t.chance(40) ? t.pick(1, 12) : undefined, n = first ? 12 : t.pick(1, 24), places = t.one([undefined, 0, 2, 3, 6]), weights = () => { const w = Array.from({ length: n }, () => (t.chance(50) ? String(t.pick(0, 20)) : t.chance(50) ? "1" : t.decimal(0, 50, 2))); if (w.every((x) => Q(x).sign === 0)) w[0] = "1"; return w; };
  const common = weights(), rows = budNames(t.pick(1, 5), ["Sales", "Rent"]).map((name) => [name, t.chance(5) ? "0" : t.decimal(-500000, 900000, Math.min(places ?? 2, 2)), t.chance(30) ? weights().join(" ") : undefined]);
  const parts = rows.map((r) => budShareOut(r[1], r[2]?.split(" ") ?? common, places ?? 2)), months = common.map((_, k) => sum(parts.map((x) => x[k]))), heads = common.map((_, k) => (first ? budMonths[(first - 1 + k) % 12] : `period ${k + 1}`));
  budCheck("spread_budget", { lines: budGive(["name", "amount", "weights"], rows), weights: common.join(" "), first_month: first, places }, {
    value: sum(rows.map((r) => Q(r[1]))), steps: { ...Object.fromEntries(heads.map((h, k) => [h, months[k]])), total: sum(months) },
    tables: { Months: { columns: ["line", ...heads, "total"], rows: [...parts.map((x, k) => [rows[k][0], ...x, Q(rows[k][1])]), ["total", ...months, sum(months)]] } },
  });
}
t.refuses("spread_budget", { lines: "a=5", weights: "0 0" }, /more than 0/);
t.refuses("spread_budget", { lines: "a=5", weights: "1 -1" }, /./);
t.refuses("spread_budget", { lines: "a=5.123", weights: "1 1" }, /./);
t.refuses("spread_budget", { lines: "a=5", weights: "1 1", first_month: "4" }, /12/);
t.refuses("spread_budget", { lines: "a=5=1 2 3", weights: "1 1" }, /./);
t.refuses("spread_budget", { lines: "a=5", weights: "1 1", first_month: "13" }, /first_month/);

/** The same day some months later, or the last day of a month that is too short. */
const budMonthsLater = (n, months) => {
  const [y, m, d] = dayText(n).split("-").map(Number), at = y * 12 + m - 1 + months, first = day(`${String(Math.floor(at / 12)).padStart(4, "0")}-${String(at % 12 + 1).padStart(2, "0")}-01`), next = day(`${String(Math.floor((at + 1) / 12)).padStart(4, "0")}-${String((at + 1) % 12 + 1).padStart(2, "0")}-01`);
  return first + Math.min(d, next - first) - 1;
};
for (let i = 0; i < 200; i++) {
  const from = t.chance(40) ? t.one(["2026-01-31", "2024-01-30", "2025-08-31", "2023-12-29"]) : t.date("2020-01-01", "2030-12-31"), every = t.one([undefined, "week", "fortnight", "month", "quarter", "half-year", "year"]), count = t.chance(15) ? undefined : t.pick(1, 16), round = t.one(budWays), rnd = budRound(round), n = count ?? 13;
  const months = { month: 1, quarter: 3, "half-year": 6, year: 12 }[every], begins = Array.from({ length: n + 1 }, (_, k) => (months ? budMonthsLater(day(from), months * k) : day(from) + k * (every === "fortnight" ? 14 : 7)));
  const rows = budNames(t.pick(1, 9), ["Bill", "Order", "Rent"]).map((name) => [name, t.one(["in", "out"]), dayText(t.pick(begins[0] - 40, begins[n] + 30)), budAmount(true, 50000), t.chance(40) ? t.pick(0, 90) : undefined, t.chance(40) ? t.pick(0, 100) : undefined]);
  if (t.chance(30)) rows[0][2] = dayText(t.one([begins[1], begins[1] - 1, begins[n], begins[n] - 1]));
  const opening = budSigned(50000), money = Array.from({ length: n }, () => ({ in: ZERO, out: ZERO }));
  let later = ZERO;
  const items = rows.map(([name, kind, due, amount, late, chance]) => {
    const on = day(due) + (late ?? 0), part = rnd(Q(amount).mul(chance ?? 100).div(100));
    let at = 0; while (at < n && on >= begins[at + 1]) at += 1; // the first period whose next one has not begun
    if (at === n) later = later.add(kind === "in" ? part : part.neg()); else money[at][kind] = money[at][kind].add(part);
    return [name, dayText(on), kind === "in" ? part : part.neg(), at === n ? "later" : Q(at + 1)];
  });
  let cash = Q(opening);
  const table = money.map((m, k) => { const start = cash; cash = cash.add(m.in).sub(m.out); return [Q(k + 1), dayText(begins[k]), dayText(begins[k + 1] - 1), start, m.in, m.out, cash]; });
  budCheck("cash_projection", { items: budGive(["name", "kind", "due", "amount", "late", "chance"], rows), opening, from, every, count, round }, {
    value: cash, steps: { ...Object.fromEntries(table.map((r, k) => [`period ${k + 1}`, r[6]])), "lowest cash": table.map((r) => r[6]).reduce(budMin), later },
    tables: { Cash: { columns: ["period", "from", "to", "at the start", "in", "out", "at the end"], rows: table }, Items: { columns: ["item", "expected", "amount", "period"], rows: items } },
  });
}
t.refuses("cash_projection", { items: "a=in=2026-02-30=5", opening: "0", from: "2026-01-01" }, /2026-02-30|date/);
t.refuses("cash_projection", { items: "a=in=2026-02-20=5=3651", opening: "0", from: "2026-01-01" }, /3650/);
t.refuses("cash_projection", { items: "a=in=2026-02-20=-5", opening: "0", from: "2026-01-01" }, /./);
t.refuses("cash_projection", { items: "a=in=2026-02-20=5==101", opening: "0", from: "2026-01-01" }, /100/);
t.refuses("cash_projection", { items: "a=in=2026-02-20=5", opening: "0", from: "2026-01-01", count: "121" }, /120/);

// Divisions --------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const withSales = t.one(["all", "some", "none"]), target = t.chance(50) ? t.decimal(0, 30, 2) : undefined;
  const rows = budNames(t.pick(1, 7), ["North", "South east"]).map((name) => [name, budSigned(500000), budAmount(false, 900000), withSales === "all" || withSales === "some" && t.chance(50) ? budAmount(true, 900000) : undefined]);
  const made = (name, p, a, s) => { const r = Q(p).mul(100).div(a), sold = s !== undefined && Q(s).sign; if (sold) t.holds("division_return", { p, a, s }, Q(p).mul(100).div(s).mul(Q(s).div(a)).eq(r), "margin x turnover"); return [name, Q(p), Q(a), r, sold ? Q(p).mul(100).div(s) : null, sold ? Q(s).div(a) : null, ...(target === undefined ? [] : [r.sub(target)])]; };
  const P = sum(rows.map((r) => Q(r[1]))), A = sum(rows.map((r) => Q(r[2]))), S = rows.every((r) => r[3] !== undefined) ? sum(rows.map((r) => Q(r[3]))) : undefined, table = rows.map((r) => made(...r));
  budCheck("division_return", { divisions: budGive(["name", "profit", "assets", "sales"], rows), target }, {
    value: P.mul(100).div(A), steps: { ...Object.fromEntries(table.map((r) => [r[0], r[3]])), "return of all": P.mul(100).div(A) },
    tables: { Divisions: { columns: ["division", "profit", "assets", "return", "margin", "turnover", ...(target === undefined ? [] : ["above target"])], rows: [...table, made("total", P, A, S)] } },
  });
}
t.refuses("division_return", { divisions: "a=5=0" }, /assets|above 0/);
t.refuses("division_return", { divisions: "a=5=-3" }, /./);
t.refuses("division_return", { divisions: "a=5=3;a=5=3" }, /a/);
t.refuses("division_return", { divisions: "a=5=3=-1" }, /./);

for (let i = 0; i < 180; i++) {
  const round = t.one(budWays), rnd = budRound(round), percent = t.decimal(0, 25, 2);
  const rows = budNames(t.pick(1, 7), ["North", "South"]).map((name) => [name, budSigned(500000), budAmount(false, 900000), t.chance(40) ? t.decimal(0, 30, 2) : undefined]);
  const table = rows.map(([name, p, a, own]) => { const charge = rnd(Q(a).mul(own ?? percent).div(100)); return [name, Q(p), Q(a), Q(own ?? percent), charge, Q(p).sub(charge), Q(p).mul(100).div(a)]; });
  const [P, A, C, R] = [1, 2, 4, 5].map((c) => sum(table.map((r) => r[c])));
  budCheck("residual_income_division", { divisions: budGive(["name", "profit", "assets", "percent"], rows), percent, round }, {
    value: R, steps: { ...Object.fromEntries(table.map((r) => [r[0], r[5]])), "residual income": R },
    tables: { Divisions: { columns: ["division", "profit", "assets", "percent", "charge", "residual income", "return"], rows: [...table, ["total", P, A, null, C, R, P.mul(100).div(A)]] } },
  });
  if (rows.length === 1 && round === "none" && rows[0][3] === undefined) t.holds("residual_income_division", { rows }, R.eq(table[0][6].sub(percent).mul(rows[0][2]).div(100)), "residual income is (return - rate) x assets");
}
t.refuses("residual_income_division", { divisions: "a=5=0", percent: "10" }, /./);
t.refuses("residual_income_division", { divisions: "a=5=3", percent: "-10" }, /percent/);
t.refuses("residual_income_division", { divisions: "a=5=3=1001", percent: "10" }, /1000/);

for (let i = 0; i < 200; i++) {
  const round = t.one(budWays), rnd = budRound(round), op = budSigned(900000), capital = budAmount(true, 3000000), tax = t.decimal(0, 50, 2), percent = t.decimal(0, 25, 2), some = (top) => (t.chance(60) ? budSigned(top) : undefined);
  const rows = t.chance(60) ? budNames(t.pick(1, 5), ["Research", "Goodwill"]).map((name) => [name, some(90000), some(20000), some(90000)]) : [], add = (c) => sum(rows.map((r) => Q(r[c] ?? 0)));
  const K = Q(capital).add(add(3)), inputs = { operating_profit: op, capital, tax_percent: tax, percent, corrections: rows.length ? budGive(["name", "before_tax", "after_tax", "capital"], rows) : undefined, round };
  if (K.sign <= 0) { t.refuses("economic_value_added", inputs, /capital/); continue; }
  const before = Q(op).add(add(1)), taxes = rnd(before.mul(tax).div(100)), after = before.sub(taxes).add(add(2)), charge = rnd(K.mul(percent).div(100));
  budCheck("economic_value_added", inputs, {
    value: after.sub(charge), steps: { "profit before tax": rows.length ? before : null, capital: rows.length ? K : null, tax: taxes, "profit after tax": after, "capital charge": charge, "return on capital": after.mul(100).div(K), "economic value added": after.sub(charge) },
  });
}
t.refuses("economic_value_added", { operating_profit: "5", capital: "5", tax_percent: "101", percent: "5" }, /tax must/);
t.refuses("economic_value_added", { operating_profit: "5", capital: "0", tax_percent: "10", percent: "5" }, /capital/);
t.refuses("economic_value_added", { operating_profit: "5", capital: "5", tax_percent: "10", percent: "-5" }, /percent/);

for (let i = 0; i < 140; i++) {
  const round = t.one(budWays), rnd = budRound(round), shares = budAmount(false, 100000), price = budPrice(), capital = budAmount(false, 9000000), other = t.chance(50) ? budAmount(true, 900000) : undefined, own = rnd(Q(shares).mul(price)), all = own.add(other ?? 0);
  budCheck("market_value_added", { shares, price, capital, other_value: other, round }, { value: all.sub(capital), steps: { "value of the shares": own, "market value": all, "market value added": all.sub(capital), "market value to capital": all.div(capital) } });
}
t.refuses("market_value_added", { shares: "0", price: "5", capital: "5" }, /shares/);
t.refuses("market_value_added", { shares: "5", price: "-5", capital: "5" }, /price/);
t.refuses("market_value_added", { shares: "5", price: "5", capital: "0" }, /capital/);

for (let i = 0; i < 200; i++) {
  const most = t.chance(50) ? t.one(["100", "120", "150", "1000", "1"]) : undefined, grouped = t.one([0, 100, 60]);
  const rows = budNames(t.pick(1, 8), ["Growth", "Faults", "Happy people"]).map((name) => { const from = t.chance(50) ? String(t.pick(-20, 100)) : undefined; let target = t.chance(50) ? String(t.pick(-20, 100)) : t.decimal(1, 90, 2); if (Q(target).eq(from ?? 0)) target = Q(target).add(7).text(); return [name, t.chance(12) ? "0" : t.chance(50) ? t.pick(1, 40) : t.decimal("0.1", 30, 2), target, t.chance(70) ? t.decimal(0, 100, 1) : String(t.pick(-50, 200)), from, t.chance(grouped) ? t.one(["Money", "Work", "People who buy"]) : undefined]; });
  if (rows.every((r) => Q(r[1]).sign === 0)) rows[0][1] = "4";
  const all = sum(rows.map((r) => Q(r[1]))), cap = Q(most ?? 100);
  const score = rows.map(([, , target, real, from]) => budMin(budMax(Q(real).sub(from ?? 0).div(Q(target).sub(from ?? 0)).mul(100), ZERO), cap));
  const value = sum(score.map((s, k) => s.mul(rows[k][1]))).div(all), tables = { Measures: { columns: ["measure", "group", "weight", "target", "real", "score", "part"], rows: [...rows.map((r, k) => [r[0], r[5] ?? null, Q(r[1]), Q(r[2]), Q(r[3]), score[k], score[k].mul(r[1]).div(all)]), ["total", null, all, null, null, null, value]] } };
  const groups = [...new Set(rows.map((r) => r[5]).filter(Boolean))];
  if (groups.length) tables.Groups = { columns: ["group", "weight", "score"], rows: groups.map((g) => { const at = rows.map((r, k) => [r, k]).filter(([r]) => r[5] === g), w = sum(at.map(([r]) => Q(r[1]))); return [g, w, w.sign ? sum(at.map(([r, k]) => score[k].mul(r[1]))).div(w) : null]; }) };
  budCheck("scorecard", { measures: budGive(["name", "weight", "target", "real", "from", "group"], rows), most }, { value, tables });
}
t.refuses("scorecard", { measures: "a=0=5=3" }, /weight/);
t.refuses("scorecard", { measures: "a=1=5=3=5" }, /from|target/);
t.refuses("scorecard", { measures: "a=1=0=3" }, /from|target/);
t.refuses("scorecard", { measures: "a=-1=5=3" }, /./);
t.refuses("scorecard", { measures: "a=1=5=3", most: "1001" }, /1000/);

for (let i = 0; i < 200; i++) {
  const nc = t.pick(1, 7), centres = budNames(nc, ["Cutting", "Plant", "Head office"]), above = [], rows = [];
  for (let k = 1; k < nc; k++) if (t.chance(75)) above.push([centres[k], centres[t.pick(0, k - 1)]]); // a tree: whoever stands above comes earlier
  above.sort(() => t.pick(0, 1) - 0.5);
  for (const c of centres) { const lines = budNames(t.pick(c === centres[0] && nc > 1 ? 0 : 1, 3), ["Wages", "Rent"]); for (const l of lines) rows.push([c, l, t.one(["income", "cost"]), budAmount(true, 90000), budAmount(true, 90000), t.one([undefined, "yes", "no", "yes"])]); }
  if (!rows.length) continue;
  rows.sort(() => t.pick(0, 1) - 0.5);
  const full = rows.map((r) => { const d = Q(r[4]).sub(r[3]).mul(r[2] === "income" ? 1 : -1); return [r[0], r[1], Q(r[3]), Q(r[4]), d, budWord(d)]; }), yes = full.filter((_, k) => rows[k][5] !== "no"), no = full.filter((_, k) => rows[k][5] === "no");
  const own = (c) => sum(yes.filter((r) => r[0] === c).map((r) => r[4])), chief = new Map(above), under = (c, top) => { for (let x = chief.get(c); x; x = chief.get(x)) if (x === top) return true; return false; };
  const order = [...new Set([...rows.map((r) => r[0]), ...above.flat()])];
  const columns = ["centre", "line", "budget", "real", "difference", "word"], all = sum(yes.map((r) => r[4]));
  budCheck("responsibility_report", { lines: budGive(["centre", "name", "kind", "budget", "real", "controlled"], rows), above: above.length ? budGive(["centre", "above"], above) : undefined }, {
    value: all, steps: { controlled: all, "not controlled": no.length ? sum(no.map((r) => r[4])) : null, ...Object.fromEntries([...new Set(yes.map((r) => r[0]))].map((c) => [c, own(c)])) },
    test: (r) => budTables({ answer: { tables: r.answer.tables.filter((x) => x.rows.length) } }, { ...(yes.length ? { Lines: { columns, rows: yes } } : {}), Centres: { columns: ["centre", "own", "below", "together"], rows: order.map((c) => { const b = sum(order.filter((x) => under(x, c)).map(own)); return [c, own(c), b, own(c).add(b)]; }) }, ...(no.length ? { "Not controlled": { columns, rows: no } } : {}) }),
  });
}
t.refuses("responsibility_report", { lines: "a=x=cost=1=2", above: "a=b;b=a" }, /circle|above/);
t.refuses("responsibility_report", { lines: "a=x=cost=1=2", above: "a=a" }, /./);
t.refuses("responsibility_report", { lines: "a=x=cost=1=2", above: "a=b;a=c" }, /./);
t.refuses("responsibility_report", { lines: "a=x=loss=1=2" }, /./);

console.log(`${budSkipped} master budgets were not compared`);
t.end();
