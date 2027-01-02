// Claim: the functions of the group "Cost of a product" share out every unit and every amount that went in, once and only once.
//
// How the right values are worked out. All with exact fractions, and where there is one, by another way than the usual formula:
//   shared costs           cut off at the smallest unit of money, and the units that are left given out one by one
//   service departments    the equations are solved by elimination, and the repeated distribution is walked turn by turn
//   processes              the cost of the good units is built up from the work in them; it must be what the others leave over
//   the best batch         the costs of the whole batches around it are compared, and setting up must cost what holding costs
//   the books of costs     every row of a table is worked out, and the two sides must be equal
//   contracts              the whole profit is either taken or kept back
//
//   node proof/costing.mjs [seed] [--spoil]
import { evaluate, ONE } from "./calculator.mjs";
import { proof, ask, Q, R, sum } from "./kit.mjs";
import { WAYS, money, paid, tableFault, examples } from "./rounding.mjs";

const t = proof("costing");
/**
 * A line that was rounded says what it was before; the formula must give that, and what is printed must be that, rounded.
 * Shares that were rounded so that they add up, and products that were rounded first, say so: they may be off by one unit.
 */
function costPrinted(reply) {
  for (const step of reply.answer?.steps ?? []) {
    if (/so that all shares add up|products are rounded first/.test(step.note ?? "")) {
      const typed = Q(evaluate(step.formula), ONE), off = typed.sub(step.value).abs(), unit = Q(10).pow(-(String(step.shown).split(".")[1] ?? "").length);
      if (off.gt(unit.add(typed.abs().div(10n ** 12n)))) return `${step.name}: ${step.formula} is ${typed}, and ${step.shown} is printed`;
      continue;
    }
    const before = /before that it is (-?[\d,]+(?:\.\d+)?)/.exec(step.note ?? "")?.[1].replace(/,/g, "");
    let why = t.line(before === undefined ? step : { ...step, shown: before, value: before });
    // One half at the next place can fall on either side, when the formula has numbers that were cut.
    if (why && before !== undefined && Q(evaluate(step.formula), ONE).sub(before).abs().lt(Q("0.50001").div(Q(10).pow((before.split(".")[1] ?? "").length)))) why = "";
    if (why) return why;
    if (before !== undefined && Q(before).sub(step.value).abs().gt(Q(10).pow(-(String(step.shown).split(".")[1] ?? "").length).max(Q(before).abs().div(10n ** 15n)))) return `${step.name}: ${before} was rounded to ${step.shown}`;
  }
  return "";
}
const check = (name, inputs, right) => t.check(name, inputs, { ...right, lines: false, test: (reply) => right.test?.(reply) || costPrinted(reply) });
const maybe = (name, value, standard) => (value === standard && t.chance(50) ? {} : { [name]: value });
const costRows = (rows) => rows.map((r) => { const cells = r.map((c) => c ?? ""); while (cells.at(-1) === "") cells.pop(); return cells.join("="); }).join(";");
const way = () => t.one(WAYS);
const costCash = (places = 2) => t.one([() => "0", () => t.decimal(0, 100, places), () => t.decimal(0, 100000, places), () => String(t.pick(1, 300) * 500), () => t.decimal(0, 100000000, places), () => "100"])();
const costMore = (places = 2) => { const x = costCash(places); return Q(x).sign ? x : "1"; };
const costCount = () => t.one([() => String(t.pick(1, 20)), () => String(t.pick(1, 10000)), () => t.decimal(0.5, 500, 3), () => String(t.pick(1, 50) * 100)])();
const costPart = () => t.one([() => "0", () => String(t.pick(1, 100)), () => t.decimal(0, 99.99), () => "50", () => "33.33"])();
const costTitles = (n, of = "Part") => Array.from({ length: n }, (_, i) => `${of} ${String.fromCharCode(65 + (i % 26))}${i > 25 ? i : ""}`);
const costHalf = (x, places) => money(x, String(places));
const costTable = (reply, name) => (reply.answer?.tables ?? []).find((x) => x.name === name);
/** The first fault in a list of faults. */
const costFirst = (...faults) => faults.find((x) => x) ?? "";

/** An amount shared out in whole smallest units: cut off, and then the rest given out one by one to those that lost most. */
function costShares(amount, weights, places) {
  const unit = Q(10).pow(places), whole = Q(amount).abs().mul(unit), all = sum(weights.map((w) => Q(w)));
  const right = weights.map((w) => whole.mul(w).div(all)), got = right.map((x) => x.floor());
  for (let left = whole.sub(sum(got)); left.sign > 0; left = left.sub(1)) {
    let best = -1;
    for (let i = 0; i < got.length; i++) if (got[i].lt(right[i]) && (best < 0 || right[i].sub(got[i]).gt(right[best].sub(got[best])))) best = i;
    got[best] = got[best].add(1);
  }
  return got.map((x) => x.div(unit).mul(Q(amount).sign < 0 ? -1 : 1));
}
/** The same reply, with a 0 where a cell of this table is empty. */
const costFilled = (reply, name) => ({ answer: { tables: reply.answer.tables.map((x) => (x.name === name ? { ...x, rows: x.rows.map((r) => r.map((c) => c ?? "0")) } : x)) } });
/** A table of lines and amounts has these lines, each somewhere, and no others. */
function costLines(reply, name, want, column = "amount") {
  const table = costTable(reply, name);
  if (!table) return `there is no table "${name}"`;
  const at = table.columns.indexOf(column), left = table.rows.map((r) => [r[0], Q(String(r[at] ?? 0).replace(/,/g, ""))]);
  for (const [line, amount] of want) {
    const i = left.findIndex((r) => r[0] === line && r[1].sub(amount).abs().cmp("0.000000000001") <= 0);
    if (i < 0) return `"${name}" has no line ${line} with ${amount} (${table.rows.map((r) => `${r[0]}: ${r[at]}`).join(", ")})`;
    left.splice(i, 1);
  }
  return left.length ? `"${name}" has more lines: ${left.map((r) => r[0]).join(", ")}` : "";
}

// Cost sheet -------------------------------------------------------------------------------------------------------------
const SHEET = { "material-start": 1, material: 1, "material-end": -1, wages: 1, direct: 1, works: 1, "work-start": 1, "work-end": -1, scrap: -1, admin: 1, "finished-start": 1, "finished-end": -1, office: 1, selling: 1 };
for (let n = 0; n < 220; n++) {
  const groups = Object.keys(SHEET), lines = t.list(1, 16, (i) => [`Line ${i + 1}`, n < 14 && i === 0 ? groups[n] : t.one(groups), costCash()]), round = way();
  // More cannot be left at the end than there ever was; such lines are added until it fits.
  for (const [ends, all] of [[["material-end"], ["material-start", "material"]], [["work-end", "scrap"], ["material-start", "material", "material-end", "wages", "direct", "works", "work-start"]], [["finished-end"], ["material-start", "material", "material-end", "wages", "direct", "works", "work-start", "work-end", "scrap", "admin", "finished-start"]]]) {
    const short = sum(lines.filter((l) => ends.includes(l[1]) || all.includes(l[1])).map((l) => Q(l[2]).mul(SHEET[l[1]])));
    if (short.sign < 0) lines.push([`Line ${lines.length + 1}`, all[0], short.neg().text()]);
  }
  const sales = t.chance(50) ? costMore() : undefined, units = t.chance(50) ? costCount() : undefined;
  const of = (...names) => sum(lines.filter((l) => names.includes(l[1])).map((l) => Q(l[2]).mul(SHEET[l[1]])));
  const first = ["material-start", "material", "material-end"], prime = [...first, "wages", "direct"], works = [...prime, "works", "work-start", "work-end", "scrap"], made = [...works, "admin"], goods = [...made, "finished-start", "finished-end"];
  const all = of(...groups);
  check("cost_sheet", { lines: costRows(lines), sales, units, ...maybe("round", round, "2") }, {
    ...paid(all, round),
    steps: { "material used": of(...first), "prime cost": of(...prime), "works cost": of(...works), "cost of production": of(...made), "cost of goods sold": of(...goods),
      ...(sales ? { profit: Q(sales).sub(all), "profit in percent of sales": Q(sales).sub(all).div(sales).mul(100) } : {}), ...(units ? { "cost of one unit made": money(of(...made).div(units), round) } : {}) },
    test: (reply) => costLines(reply, "Cost sheet", [...lines.map((l) => [l[0], Q(l[2]).mul(SHEET[l[1]])]), ["material used", of(...first)], ["prime cost", of(...prime)], ["works cost", of(...works)], ["cost of production", of(...made)], ["cost of goods sold", of(...goods)], ["cost of sales", all], ...(sales ? [["sales", Q(sales)], ["profit", Q(sales).sub(all)]] : [])]),
  });
}
for (const bad of [{ lines: "" }, { lines: "A=rent=5" }, { lines: "A=wages=-5" }, { lines: "A=wages=x" }, { lines: "A=wages=5", units: "0" }, { lines: "A=wages" }]) t.refuses("cost_sheet", bad);

// Material ----------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const quantity = costCount(), price = costCash(), extra = costCash(), loss = t.one([() => "0", () => String(t.pick(1, 30)), () => t.decimal(0, 99)])(), scrap_price = t.one(["0", t.decimal(0, 20), t.decimal(0, 500)]), round = way();
  const usual = Q(quantity).percent(loss), lost = t.one([() => "0", () => usual.text(10), () => t.decimal(0, Q(quantity).mul("0.99").round(3, "down").text(), 3)])();
  const cost = Q(quantity).mul(price).add(extra);
  if (usual.mul(scrap_price).gt(cost)) { t.refuses("material_loss", { quantity, price, extra, loss, lost, scrap_price }, /scrap/); continue; }
  const one = cost.sub(usual.mul(scrap_price)).div(Q(quantity).sub(usual)), good = Q(quantity).sub(lost), odd = Q(lost).sub(usual);
  const goodCost = money(good.mul(one), round), oddCost = money(odd.mul(one), round);
  t.holds("material_loss", { quantity, price }, good.mul(one).add(odd.mul(one)).add(usual.mul(scrap_price)).eq(cost), "the parts are not the whole");
  check("material_loss", { quantity, price, ...maybe("extra", extra, "0"), loss, lost, ...maybe("scrap_price", scrap_price, "0"), ...maybe("round", round, "2") }, {
    value: one,
    steps: { cost, "normal loss": usual, "normal scrap": usual.mul(scrap_price), "expected units": Q(quantity).sub(usual), "good units": good, "cost of the good units": goodCost, ...(odd.sign ? { "abnormal loss": odd, "cost of the abnormal loss": oddCost, "into the profit": money(odd.mul(scrap_price), round).sub(oddCost) } : {}) },
    test: (reply) => {
      const table = costTable(reply, "Material"), name = odd.sign < 0 ? "abnormal gain" : "abnormal loss", row = (x) => table?.rows.find((r) => r[0] === x);
      if (!table) return "there is no table Material";
      for (const [x, units, amount] of [["bought", Q(quantity), money(cost, round)], ["normal loss", usual, money(usual.mul(scrap_price), round)], ...(odd.sign ? [[name, odd, oddCost]] : []), ["good units", good, goodCost]])
        if (!row(x) || Q(row(x)[1]).sub(units).abs().gt("0.00000000000001") || (round !== "none" && !Q(row(x)[2]).eq(amount))) return `the row ${x} is ${row(x)}, not ${units}, ${amount}`;
      return "";
    },
  });
}
for (const bad of [{ quantity: "0" }, { loss: "100" }, { lost: "1000" }, { lost: "-1" }, { price: "-1" }, { scrap_price: "-1" }, { loss: "-1" }]) t.refuses("material_loss", { quantity: "1000", price: "5", loss: "10", lost: "100", ...bad });

// Wages and bonus ------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const hours = t.one([() => String(t.pick(1, 80)), () => t.decimal(1, 400), () => "48"])(), normal_hours = t.one([() => "48", () => "0", () => t.decimal(0, 400), () => hours])(), rate = t.one([() => "0", () => t.decimal(1, 500), () => String(t.pick(1, 100))])(), premium = t.one(["0", "50", "100", "25", t.decimal(0, 1000)]), round = way();
  const idle_normal = t.chance(40) ? "0" : t.decimal(0, Q(hours).div(3).round(2, "down").text()), idle_abnormal = t.chance(40) ? "0" : t.decimal(0, Q(hours).div(3).round(2, "down").text());
  const premium_to = t.one(["overhead", "job", "loss"]), idle_to = t.one(["overhead", "job"]);
  const over = Q(hours).sub(normal_hours).max(0), extraPay = over.mul(rate).percent(premium), all = money(Q(hours).mul(rate).add(extraPay), round);
  const purse = { overhead: Q(0), job: Q(0), loss: Q(idle_abnormal).mul(rate) };
  purse[premium_to] = purse[premium_to].add(extraPay);
  purse[idle_to] = purse[idle_to].add(Q(idle_normal).mul(rate));
  const [o, l] = [money(purse.overhead, round), money(purse.loss, round)], worked = Q(hours).sub(idle_normal).sub(idle_abnormal);
  check("wage_cost", { hours, normal_hours, rate, premium, ...maybe("idle_normal", idle_normal, "0"), ...maybe("idle_abnormal", idle_abnormal, "0"), premium_to, idle_to, ...maybe("round", round, "2") }, {
    value: all, exact: round !== "none", steps: { overtime: over, "extra pay for overtime": money(extraPay, round), "hours worked": worked, "one hour worked": all.div(worked) },
    test: (reply) => costFirst(tableFault(reply, "Wages", [["direct wages", all.sub(o).sub(l)], ["factory overhead", o], ["loss", l], ["total", all]].map(([part, amount]) => ({ part, amount })))),
  });
}
const shift = { hours: "50", normal_hours: "48", rate: "10", premium: "50", premium_to: "job", idle_to: "job" };
for (const bad of [{ hours: "0" }, { normal_hours: "-1" }, { rate: "-1" }, { premium: "1001" }, { premium: "-1" }, { idle_normal: "25", idle_abnormal: "25" }, { idle_normal: "50" }, { premium_to: "nobody" }, { idle_to: "loss" }, { idle_to: undefined }]) t.refuses("wage_cost", { ...shift, ...bad });
for (let n = 0; n < 160; n++) {
  const allowed = t.one([() => String(t.pick(1, 100)), () => t.decimal(0.5, 300)])(), taken = t.one([() => allowed, () => t.decimal(0.5, 300), () => Q(allowed).mul(Q(t.pick(40, 110), 100n)).round(4, "up").text()])(), rate = t.one([() => "0", () => t.decimal(1, 900), () => String(t.pick(1, 100))])(), share = t.one(["50", "50", "33.33", "0", "100", t.decimal(0, 100)]), round = way();
  const saved = Q(allowed).sub(taken).max(0), pay = money(Q(taken).mul(rate), round);
  for (const [name, bonus, more] of [["halsey_bonus", saved.mul(rate).percent(share), maybe("share", share, "50")], ["rowan_bonus", Q(taken).mul(rate).mul(saved).div(allowed), {}]]) {
    const b = money(bonus, round);
    check(name, { allowed, taken, rate, ...more, ...maybe("round", round, "2") }, { ...paid(bonus, round), steps: { "time wages": pay, ...(saved.sign ? { "time saved": saved } : {}), earnings: pay.add(b), "earnings of one hour": pay.add(b).div(taken) } });
  }
  // Rowan's bonus is the one of Halsey with the part of the time that was taken, and it is at most the time wages.
  if (saved.sign) { const part = Q(taken).div(allowed).mul(100), a = ask("rowan_bonus", { allowed, taken, rate }), b = ask("halsey_bonus", { allowed, taken, rate, share: part.text(10) }); t.holds("rowan_bonus", { allowed, taken, rate }, a.ok && b.ok && Q(a.value).sub(b.value).abs().cmp("0.01") <= 0 && Q(a.value).cmp(money(Q(taken).mul(rate))) <= 0, `${a.value}, and Halsey ${b.value ?? b.error}`); }
}
// The example that every textbook has: where half the time is saved, both plans give the same.
for (const name of ["halsey_bonus", "rowan_bonus"]) {
  check(name, { allowed: "10", taken: "5", rate: "60" }, { value: Q(150), exact: true });
  for (const bad of [{ allowed: "0" }, { taken: "0" }, { rate: "-1" }, { taken: "x" }]) t.refuses(name, { allowed: "10", taken: "8", rate: "60", ...bad });
}
t.refuses("halsey_bonus", { allowed: "10", taken: "8", rate: "60", share: "101" }); t.refuses("halsey_bonus", { allowed: "10", taken: "8", rate: "60", share: "-1" });

// Staff ---------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 160; n++) {
  const start = t.pick(0, t.one([20, 500, 30000])), joined = t.pick(start ? 0 : 1, t.one([10, 200, 5000])), left = t.one([0, t.pick(0, start + joined), Math.min(t.pick(0, 50), start + joined)]), replaced = t.one([0, t.pick(0, Math.min(joined, left))]), by = t.one(["separation", "replacement", "joining", "flux", "flux-all"]), months = t.one(["12", "1", "3", "6", "24", t.decimal(0.5, 30)]);
  const average = Q(start).add(start + joined - left).div(2), people = { separation: left, replacement: replaced, joining: joined, flux: left + replaced, "flux-all": left + joined };
  if (!average.sign) { t.refuses("staff_turnover", { start, joined, left, by }); continue; }
  const rate = (k) => Q(people[k]).div(average).mul(100);
  check("staff_turnover", { start, joined, left, ...maybe("replaced", replaced, 0), by, ...maybe("months", months, "12") }, { value: rate(by), test: (reply) => tableFault(reply, "Turnover", Object.keys(people).map((k) => ({ method: k, people: Q(people[k]), percent: rate(k), "percent a year": rate(k).mul(12).div(months) }))) });
}
for (const bad of [{ left: 200 }, { replaced: 20 }, { joined: -1 }, { start: 0, joined: 0, left: 0 }, { by: "all" }, { months: 0 }, { start: "1.5" }, { by: undefined }, { months: "1201" }]) t.refuses("staff_turnover", { start: 100, joined: 10, left: 15, by: "flux", ...bad });
t.refuses("staff_turnover", { start: 100, joined: 20, left: 15, replaced: 16, by: "flux" });

// Common costs ----------------------------------------------------------------------------------------------------------------
const costWeights = (n) => { const w = Array.from({ length: n }, t.one([() => () => String(t.pick(0, 9)), () => () => t.decimal(0, 1000), () => () => "1", () => () => String(t.pick(1, 60) * 10)])()); if (w.every((x) => !Q(x).sign)) w[t.pick(0, n - 1)] = "3"; return w; };
for (let n = 0; n < 180; n++) {
  const places = t.one([2, 2, 2, 0, 3, 4]), names = costTitles(t.pick(1, t.one([3, 6, 20])), "Hall"), costs = t.list(1, 8, (i) => [`Cost ${i + 1}`, costCash(places), costWeights(names.length)]);
  const got = costs.map((c) => costShares(c[1], c[2], places)), all = sum(costs.map((c) => Q(c[1])));
  check("overhead_shares", { departments: names.join(";"), costs: costs.map((c) => `${c[0]}=${c[1]}=${c[2].join(" ")}`).join(";"), ...maybe("places", places, 2) }, {
    value: all, exact: true,
    test: (reply) => tableFault(reply, "Overheads", [...costs.map((c, k) => ({ cost: c[0], ...Object.fromEntries(names.map((h, i) => [h, got[k][i]])), total: Q(c[1]) })), { cost: "total", ...Object.fromEntries(names.map((h, i) => [h, sum(got.map((g) => g[i]))])), total: all }]),
  });
}
for (const bad of [{ departments: "A;A" }, { costs: "Rent=5=1" }, { costs: "Rent=5=1 2 3" }, { costs: "Rent=5=0 0" }, { costs: "Rent=5.001=1 2" }, { costs: "Rent=-5=1 2" }, { costs: "Rent=5=1 -2" }, { costs: "Rent=5=1 1;Rent=6=1 1" }, { departments: "" }, { places: 11 }]) t.refuses("overhead_shares", { departments: "A;B", costs: "Rent=5=1 2", ...bad });

// Service departments ------------------------------------------------------------------------------------------------------------
/** Solves equations with exact fractions: each row has its numbers and, at its end, the right side. */
function costSolve(rows) {
  const m = rows.map((r) => r.map((x) => Q(x))), n = m.length;
  for (let c = 0; c < n; c++) {
    const at = m.findIndex((r, i) => i >= c && r[c].sign);
    if (at < 0) return null;
    [m[c], m[at]] = [m[at], m[c]];
    for (let r = 0; r < n; r++) if (r !== c && m[r][c].sign) { const f = m[r][c].div(m[c][c]); m[r] = m[r].map((x, i) => x.sub(m[c][i].mul(f))); }
  }
  return m.map((r, i) => r[n].div(r[i]));
}
function costServed(own, service, method, places) {
  const p = own.length, k = service.length, have = [...own, ...service.map((s) => s[0])].map((x) => Q(x)), moves = [];
  const part = (i, to) => { const w = service[i][1], all = sum(to.map((j) => Q(w[j]))); return all.sign ? to.map((j) => [j, Q(w[j]).div(all)]) : null; };
  const everyone = [...have.keys()], give = (i, amount, to) => {
    const row = have.map(() => Q(0)), parts = part(i, to);
    if (!parts) throw new Error("nobody takes it");
    for (const [j, f] of parts) row[j] = R.trim(amount.mul(f));
    row[p + i] = row[p + i].sub(amount);
    row.forEach((x, j) => { have[j] = have[j].add(x); });
    moves.push([i, row]);
  };
  const whole = [];
  if (method === "direct") service.forEach((_, i) => give(i, have[p + i], everyone.slice(0, p)));
  if (method === "step") service.forEach((_, i) => give(i, have[p + i], everyone.filter((j) => j < p || j > p + i)));
  if (method === "repeated") {
    const small = Q(10).pow(-places - 2);
    for (let i = 0; service.some((_, j) => have[p + j].gt(small)); i = (i + 1) % k) if (have[p + i].gt(small)) give(i, have[p + i], everyone);
  }
  if (method === "equations") {
    const rows = service.map((s, i) => [...service.map((o, j) => (i === j ? Q(1) : Q(o[1][p + i]).div(sum(o[1].map((x) => Q(x)))).neg())), Q(s[0])]);
    whole.push(...costSolve(rows));
    service.forEach((_, i) => give(i, whole[i], everyone));
  }
  return { have, moves, whole };
}
let served = 0;
for (let n = 0; n < 260; n++) {
  const places = t.one([2, 2, 2, 0, 3]), method = ["direct", "step", "repeated", "equations"][n % 4], p = t.pick(1, t.one([2, 4, 8])), k = t.pick(1, t.one([2, 3, 5]));
  const own = Array.from({ length: p }, () => costCash(places)), names = [...costTitles(p, "Hall"), ...costTitles(k, "Service")];
  const style = t.pick(1, 3), service = Array.from({ length: k }, (_, i) => { const w = Array.from({ length: p + k }, (_, j) => (j === p + i ? "0" : style === 1 ? String(t.pick(j < p ? 1 : 0, 10) * 5) : style === 2 ? t.decimal(j < p ? 1 : 0, 100) : String(t.pick(0, 4)))); if (w.slice(0, p).every((x) => x === "0")) w[t.pick(0, p - 1)] = "1"; return [costCash(places), w]; });
  const { have, moves, whole } = costServed(own, service, method, places), all = sum([...own, ...service.map((s) => s[0])].map((x) => Q(x)));
  const totals = own.map((_, i) => costHalf(have[i], places));
  totals[p - 1] = all.sub(sum(totals.slice(0, -1)));
  const given = { production: own.map((x, i) => `${names[i]}=${x}`).join(";"), services: service.map((s, i) => `${names[p + i]}=${s[0]}=${s[1].join(" ")}`).join(";"), method, ...maybe("places", places, 2) };
  const reply = check("service_departments", given, {
    value: all, exact: true, steps: Object.fromEntries(whole.map((x, i) => [`whole cost of ${names[p + i]}`, x])),
    test: (reply) => costFirst(
      tableFault(reply, "Result", [...own.map((x, i) => ({ department: names[i], "own overhead": Q(x), "from service departments": totals[i].sub(x), total: totals[i] })), { department: "total", "own overhead": sum(own.map((x) => Q(x))), "from service departments": all.sub(sum(own.map((x) => Q(x)))), total: all }]),
      tableFault(costFilled(reply, "Distribution"), "Distribution", [{ step: "own overhead", ...Object.fromEntries(names.map((h, i) => [h, Q(i < p ? own[i] : service[i - p][0])])) }, ...moves.map(([i, row]) => ({ step: names[p + i], ...Object.fromEntries(names.map((h, j) => [h, costHalf(row[j], places)])) }))], { total: 1 }),
    ),
  });
  // Repeating it must lead to what the equations give.
  if (reply && method === "repeated") {
    const other = ask("service_departments", { ...given, method: "equations" }), a = costTable(reply, "Result"), b = other.ok && costTable(other, "Result");
    served += 1;
    t.holds("service_departments", given, b && a.rows.every((r, i) => Q(r[3]).sub(b.rows[i][3]).abs().cmp(Q(10).pow(-places).mul(p)) <= 0), "repeating it and the equations give different costs");
  }
}
const plant = { production: "M=100;A=200", services: "P=50=1 1 0 1;R=60=1 2 1 0", method: "equations" };
for (const bad of [{ production: "" }, { services: "" }, { services: "P=50=1 1 5 1;R=60=1 2 1 0" }, { services: "P=50=1 1 0;R=60=1 2 1" }, { services: "P=50=0 0 0 1;R=60=0 0 1 0" }, { services: "P=50=0 0 0 1;R=60=0 0 1 0", method: "repeated" }, { services: "P=50=0 0 0 1;R=60=1 2 1 0", method: "direct" }, { services: "P=50=1 1 0 1;R=60=0 0 1 0", method: "step" }, { services: "P=50=0 0 0 0;R=60=1 2 1 0" }, { services: "P=50=1 1 0 1;M=60=1 2 1 0" }, { services: "P=-50=1 1 0 1;R=60=1 2 1 0" }, { services: "P=50.001=1 1 0 1;R=60=1 2 1 0" }, { method: "other" }, { method: undefined }]) t.refuses("service_departments", { ...plant, ...bad });
// So little leaves the circle in a turn that it would take far more than 2000 turns.
t.refuses("service_departments", { production: "M=1", services: "P=100000=1 0 10000;R=0=0 1 0", method: "repeated" });
check("service_departments", { production: "M=1", services: "P=100000=1 0 10000;R=0=0 1 0", method: "equations" }, { value: Q(100001), exact: true, steps: { "whole cost of P": Q(1000100000), "whole cost of R": Q(1000000000) } });

// Overhead rates ------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 160; n++) {
  const overhead = costCash(), base = t.one([costCount, costMore])(), written = t.one(["each", "percent"]), used = t.chance(50) ? t.one(["0", costCount()]) : undefined, round = way();
  check("overhead_rate", { overhead, base, written, used, ...maybe("round", round, "2") }, { value: Q(overhead).div(base).mul(written === "percent" ? 100 : 1), steps: used === undefined ? {} : { charged: money(Q(used).div(base).mul(overhead), round) } });
}
for (const bad of [{ base: "0" }, { overhead: "-1" }, { written: "part" }, { used: "-1" }, { written: undefined }]) t.refuses("overhead_rate", { overhead: "100", base: "5", written: "each", ...bad });
for (let n = 0; n < 200; n++) {
  const places = t.one([2, 2, 2, 0, 3]), planned = costCash(places), base_planned = costCount(), base_real = t.one([() => base_planned, () => Q(base_planned).mul(Q(t.pick(50, 150), 100n)).text(6), costCount, () => "0"])(), real = t.one([() => costCash(places), () => planned, () => Q(planned).mul(Q(t.pick(80, 120), 100n)).round(places).text()])();
  const names = costTitles(t.pick(1, 6)), weights = costWeights(names.length), parts = t.chance(60);
  const charged = costHalf(Q(base_real).div(base_planned).mul(planned), places), off = charged.sub(real), fix = costShares(off.neg(), weights, places);
  check("overhead_difference", { planned, base_planned, real, base_real, parts: parts ? costRows(names.map((x, i) => [x, weights[i]])) : undefined, ...maybe("places", places, 2) }, {
    value: off, exact: true, steps: { rate: Q(planned).div(base_planned), charged, difference: off, "because of the costs": Q(planned).sub(real), "because of the work": charged.sub(planned), ...(Q(base_real).sign ? { "correction for one": off.neg().div(base_real) } : {}) },
    test: (reply) => (parts ? tableFault(reply, "Parts", [...names.map((x, i) => ({ part: x, "charged on": Q(weights[i]), correction: fix[i] })), { part: "total", "charged on": sum(weights.map((x) => Q(x))), correction: off.neg() }]) : ""),
  });
}
for (const bad of [{ base_planned: "0" }, { planned: "1.001" }, { real: "-1" }, { base_real: "-1" }, { parts: "A=0;B=0" }, { parts: "A=1;A=2" }, { parts: "A=-1;B=2" }]) t.refuses("overhead_difference", { planned: "100", base_planned: "5", real: "90", base_real: "4", ...bad });

// Activities -------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 180; n++) {
  const places = t.one([2, 2, 2, 0, 3]), products = t.list(1, t.one([3, 8]), (i) => [`Good ${i + 1}`, costCount(), costCash(places)]), acts = t.list(1, 6, (i) => [`Work ${i + 1}`, costCash(places), costWeights(products.length)]);
  const got = acts.map((a) => costShares(a[1], a[2], places)), cost = products.map((x, i) => sum([Q(x[2]), ...got.map((g) => g[i])])), all = sum([...products.map((x) => Q(x[2])), ...acts.map((a) => Q(a[1]))]);
  const reply = check("activity_costing", { activities: acts.map((a) => `${a[0]}=${a[1]}=${a[2].join(" ")}`).join(";"), products: costRows(products.map((x) => (x[2] === "0" && t.chance(50) ? x.slice(0, 2) : x))), ...maybe("places", places, 2) }, {
    value: all, exact: true,
    test: (reply) => costFirst(
      tableFault(reply, "Activities", acts.map((a) => { const d = sum(a[2].map((x) => Q(x))); return { activity: a[0], cost: Q(a[1]), driver: d, rate: Q(a[1]).div(d) }; }), { total: costTable(reply, "Activities")?.rows.length > acts.length ? 1 : 0 }),
      tableFault(reply, "Products", [...products.map((x, i) => ({ product: x[0], units: Q(x[1]), "direct costs": Q(x[2]), ...Object.fromEntries(acts.map((a, k) => [a[0], got[k][i]])), cost: cost[i], "for one": cost[i].div(x[1]) })), { product: "total", "direct costs": sum(products.map((x) => Q(x[2]))), ...Object.fromEntries(acts.map((a) => [a[0], Q(a[1])])), cost: all }]),
    ),
  });
  // With one driver for all, it is the plain way of sharing out overheads.
  if (reply && n % 4 === 0) {
    const a = ask("overhead_shares", { departments: products.map((x) => x[0]).join(";"), costs: acts.map((x) => `${x[0]}=${x[1]}=${x[2].join(" ")}`).join(";"), places });
    t.holds("activity_costing", {}, a.ok && acts.every((_, k) => products.every((_, i) => a.answer.tables[0].rows[k][i + 1] === costTable(reply, "Products").rows[i][k + 3])), "overhead_shares shares the same costs in another way");
  }
}
for (const bad of [{ products: "A=0" }, { activities: "W=5=0 0" }, { activities: "W=5=1" }, { activities: "W=-5=1 1" }, { products: "A=1;A=2" }, { activities: "" }, { products: "" }, { activities: "W=5=1 1;W=5=1 1" }]) t.refuses("activity_costing", { activities: "W=5=1 1", products: "A=1;B=2", ...bad });

// Jobs -----------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const lines = t.list(1, 8, (i) => [`Line ${i + 1}`, t.one(["material", "wages", "direct"]), costCash()]), wages_percent = t.one(["0", costPart(), "150"]), hours = t.one(["0", costCount()]), hour_rate = t.one(["0", t.decimal(0, 500)]), office_percent = t.one(["0", costPart()]), profit_on = t.one(["cost", "price"]), profit = t.one([() => "0", () => t.decimal(0, 99.9), () => String(t.pick(1, 60)), () => (profit_on === "cost" ? "250" : "25")])(), units = t.one(["1", costCount()]), round = way();
  const prime = sum(lines.map((l) => Q(l[2]))), onWages = money(sum(lines.filter((l) => l[1] === "wages").map((l) => Q(l[2]))).percent(wages_percent), round), byHour = money(Q(hours).mul(hour_rate), round), works = sum([prime, onWages, byHour]), office = money(works.percent(office_percent), round), all = works.add(office);
  const gain = money(profit_on === "cost" ? all.percent(profit) : all.div(Q(100).sub(profit)).mul(100).sub(all), round), price = all.add(gain);
  check("job_cost", { lines: costRows(lines), ...maybe("wages_percent", wages_percent, "0"), ...maybe("hours", hours, "0"), ...maybe("hour_rate", hour_rate, "0"), ...maybe("office_percent", office_percent, "0"), ...maybe("profit", profit, "0"), ...maybe("profit_on", profit_on, "cost"), ...maybe("units", units, "1"), ...maybe("round", round, "2") }, {
    ...paid(all, round),
    steps: { "prime cost": prime, ...(onWages.sign ? { "overhead on wages": onWages } : {}), ...(byHour.sign ? { "overhead by the hour": byHour } : {}), "works cost": works, ...(office.sign ? { "office overhead": office } : {}), "total cost": all, ...(gain.sign ? { profit: gain, price } : {}) },
    test: (reply) => {
      const one = reply.answer.steps.find((s) => s.name === "cost of one"), each = reply.answer.steps.find((s) => s.name === "price of one");
      if (!Q(units).eq(1) && (!one || Q(one.value).sub(all.div(units)).abs().gt("0.0000000001"))) return `the cost of one is ${one?.value}, not ${all.div(units)}`;
      if (each && Q(each.value).sub(price.div(units)).abs().gt("0.0000000001")) return `the price of one is ${each.value}, not ${price.div(units)}`;
      const table = costTable(reply, "Job"), at = (x) => table.rows.find((r) => r[0] === x)?.[1];
      for (const [x, want] of [...lines.map((l) => [l[0], Q(l[2])]), ["prime cost", prime], ["works cost", works], ["total cost", all], ...(onWages.sign ? [["overhead on wages", onWages]] : []), ...(byHour.sign ? [["overhead by the hour", byHour]] : []), ...(office.sign ? [["office overhead", office]] : []), ...(gain.sign ? [["profit", gain], ["price", price]] : [])])
        if (at(x) === undefined || Q(at(x)).sub(want).abs().gt("0.00000000001")) return `the line ${x} is ${at(x)}, not ${want}`;
      return "";
    },
  });
}
for (const bad of [{ lines: "" }, { lines: "A=paper=5" }, { profit: "100", profit_on: "price" }, { units: "0" }, { hours: "-1" }, { wages_percent: "-1" }, { lines: "A=wages=-5" }, { office_percent: "10001" }]) t.refuses("job_cost", { lines: "A=wages=5", ...bad });

// Batches -------------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const demand = t.one([() => String(t.pick(1, 500) * 100), () => t.decimal(1, 100000), () => String(t.pick(1, 30))])(), setup = t.one([() => t.decimal(1, 5000), () => String(t.pick(1, 50) * 10), () => "0.5"])(), holding = t.one([() => t.decimal(0.1, 100), () => String(t.pick(1, 20))])();
  const makes = t.chance(50) ? Q(demand).mul(Q(t.pick(101, 900), 100n)).round(4, "up").text() : undefined, size = t.chance(50) ? costCount() : undefined;
  const slow = makes ? Q(holding).mul(Q(makes).sub(demand)).div(makes) : Q(holding), ready = (x) => Q(demand).div(x).mul(setup), keep = (x) => Q(x).div(2).mul(slow), both = (x) => ready(x).add(keep(x));
  const best = R.sqrt(Q(2).mul(demand).mul(setup).div(slow));
  t.holds("batch_size", { demand, setup, holding, makes }, ready(best).sub(keep(best)).abs().lt("0.0000000000000000000000001") && both(best.mul("1.001")).gt(both(best)) && both(best.mul("0.999")).gt(both(best)), "this is not the cheapest batch");
  let whole = best.floor().max(1); for (const x of [best.floor().sub(1), best.floor(), best.floor().add(1), best.floor().add(2)]) if (x.cmp(1) >= 0 && (both(x).lt(both(whole)) || (both(x).eq(both(whole)) && x.lt(whole)))) whole = x;
  const row = (batch, x) => ({ batch, units: x, "batches a year": Q(demand).div(x), "setting up": ready(x), holding: keep(x), both: both(x) });
  check("batch_size", { demand, setup, holding, makes, size }, { value: best, steps: { "whole units": whole }, test: (reply) => tableFault(reply, "Costs", [row("best", best), row("whole units", whole), ...(size ? [row("yours", Q(size))] : [])]) });
}
for (const bad of [{ demand: "0" }, { setup: "0" }, { holding: "0" }, { makes: "100" }, { makes: "50" }, { size: "0" }]) t.refuses("batch_size", { demand: "100", setup: "5", holding: "2", ...bad });
// Two batches that cost the same: 6 x 1 / q + q / 2 x 2 is 5 for 2 and for 3.
check("batch_size", { demand: "6", setup: "1", holding: "2" }, { value: R.sqrt(6), steps: { "whole units": Q(2) } });

// Contracts -----------------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 260; n++) {
  const price = t.one([() => String(t.pick(1, 90) * 100000), () => costMore(), () => "1000000"])(), stage = t.one([() => t.one(["0", "0.25", "0.5", "0.9", "1"]), () => Q(t.pick(0, 1000), 1000n).text(), () => Q(t.pick(200, 1000), 1000n).text()])();
  const certified = Q(price).mul(stage).text(6), rule = t.one(["fractions", "fractions", "stage"]), cash = t.one([() => "0", () => certified, () => Q(certified).mul(Q(t.pick(50, 100), 100n)).text(6), () => (rule === "stage" ? Q(certified).mul("1.1").text(6) : Q(certified).mul("0.8").text(6))])();
  const names = costTitles(t.pick(1, 5), "Cost"), spent = Q(price).mul(stage).mul(Q(t.pick(50, 110), 100n)), costs = names.map((x) => [x, spent.mul(Q(t.pick(50, 150), BigInt(100 * names.length))).round(2).text()]), all = sum(costs.map((c) => Q(c[1])));
  const left = t.one(["0", all.mul(Q(t.pick(0, 40), 100n)).round(2, "down").text()]), uncertified = t.one(["0", Q(price).mul(Q(t.pick(0, 60), 1000n)).round(2).text()]), round = way();
  const cost = all.sub(left), worthIt = Q(certified).add(uncertified), soFar = worthIt.sub(cost), degree = Q(certified).div(price);
  const needed = rule === "stage" || degree.cmp("0.9") >= 0, to_complete = needed || t.chance(40) ? Q(price).sub(cost).mul(Q(t.pick(50, 110), 100n)).max(0).round(2).text() : undefined;
  const end = to_complete === undefined ? undefined : Q(price).sub(cost).sub(to_complete);
  let take;
  if (end && end.sign < 0) take = end;
  else if (rule === "stage") take = end.mul(degree);
  else if (soFar.sign < 0) take = soFar;
  else if (degree.lt("0.25")) take = Q(0);
  else if (degree.lt("0.9")) take = soFar.mul(degree.lt("0.5") ? Q(1n, 3n) : Q(2n, 3n)).mul(cash).div(certified);
  else take = end.mul(degree);
  const taken = money(take, round), kept = soFar.sub(taken), work = worthIt.sub(kept);
  t.holds("contract_cost_account", { price }, work.eq(cost.add(taken)), "the work in progress is not its cost and the profit that was taken");
  check("contract_cost_account", { costs: costRows(costs), price, ...maybe("left", left, "0"), certified, ...maybe("uncertified", uncertified, "0"), cash, to_complete, rule, ...maybe("round", round, "2") }, {
    value: taken, exact: round !== "none",
    steps: { "cost of the work": cost, "value of the work": worthIt, "profit so far": soFar, "certified in percent": degree.mul(100), ...(end ? { "cost in the end": cost.add(to_complete), "profit in the end": end } : {}), "profit taken": taken, "kept back": kept, "work in progress": work, "still to get": work.sub(cash) },
    test: (reply) => { const table = costTable(reply, "Contract"); for (const [x, want] of [...costs.map((c) => [c[0], Q(c[1])]), ["cost of the work", cost], ["value of the work", worthIt], ["profit so far", soFar], ["profit taken", taken], ["kept back", kept], ["work in progress", work], ["still to get", work.sub(cash)]]) { const r = table.rows.find((y) => y[0] === x); if (!r || Q(r[1]).sub(want).abs().gt("0.00000000001")) return `the line ${x} is ${r?.[1]}, not ${want}`; } return ""; },
  });
}
const bridge = { costs: "A=50", price: "100", certified: "60", cash: "50", rule: "fractions" };
for (const bad of [{ costs: "" }, { price: "0" }, { certified: "101" }, { cash: "61" }, { left: "51" }, { rule: "stage" }, { certified: "95", costs: "A=80" }, { rule: "none" }, { to_complete: "-1" }, { uncertified: "-1" }, { rule: undefined }]) t.refuses("contract_cost_account", { ...bridge, ...bad });

// Processes ---------------------------------------------------------------------------------------------------------------------------------------------
/** One process, built up from the work in the units. */
function costProcess(x, first, before, by, lossOf, places) {
  const cents = (v) => costHalf(v, places), one = Q(1), start = x.opening, stop = x.closing;
  const came = before.units.add(x.units), openUnits = Q(start?.units ?? 0), closeUnits = Q(stop?.units ?? 0), done = Q(x.done);
  const usual = (lossOf === "input" ? came : openUnits.add(came).sub(closeUnits)).percent(x.loss), odd = openUnits.add(came).sub(done).sub(closeUnits).sub(usual), scrap = cents(usual.mul(x.scrap));
  const kinds = [
    { name: "from before", cost: before.cost, had: Q(start?.before ?? 0), openDone: one, closeDone: one },
    { name: "material", cost: Q(x.material), had: Q(start?.material ?? 0), openDone: Q(start?.material_done ?? 0).div(100), closeDone: Q(stop?.material_done ?? 0).div(100) },
    { name: "conversion", cost: Q(x.conversion), had: Q(start?.conversion ?? 0), openDone: Q(start?.conversion_done ?? 0).div(100), closeDone: Q(stop?.conversion_done ?? 0).div(100) },
  ];
  const bearer = kinds[first ? 1 : 0];
  bearer.cost = bearer.cost.sub(scrap);
  if (bearer.cost.sign < 0) return null;
  const used = first ? kinds.slice(1) : kinds;
  for (const k of used) {
    k.units = done.add(closeUnits.mul(k.closeDone)).add(odd).sub(by === "fifo" ? openUnits.mul(k.openDone) : 0);
    k.pool = by === "fifo" ? k.cost : k.cost.add(k.had);
    if (k.units.sign <= 0 || k.pool.sign < 0) return null;
    k.one = k.pool.div(k.units);
  }
  const fullOne = sum(used.map((k) => k.one)), closeCost = sum(used.map((k) => closeUnits.mul(k.closeDone).mul(k.one))), oddCost = odd.mul(fullOne);
  // The good units: with fifo those of the start with what they had and the work that was missing, and then the new ones.
  const built = by === "fifo" ? sum(used.map((k) => k.had.add(openUnits.mul(one.sub(k.openDone)).mul(k.one)).add(done.sub(openUnits).mul(k.one)))) : done.mul(fullOne);
  const into = sum(used.map((k) => k.cost.add(k.had)));
  if (!built.add(closeCost).add(oddCost).eq(into)) throw new Error("the proof itself lost some money");
  const close = cents(closeCost), oddOne = cents(oddCost), good = into.sub(close).sub(oddOne);
  return { came, usual, odd, scrap, used, close, oddOne, good, done, openUnits, closeUnits, had: sum(used.map((k) => k.had)), bring: before };
}
function costProcessFault(reply, x, r, first, by) {
  const gain = r.odd.sign < 0, rows = [
    ["opening units", r.openUnits, r.had], ["from before", first ? Q(0) : r.bring.units, first ? Q(0) : r.bring.cost], ["units put in", Q(x.units), Q(x.material)], ["conversion", Q(0), Q(x.conversion)], ["abnormal gain", gain ? r.odd.neg() : Q(0), gain ? r.oddOne.neg() : Q(0)],
  ], after = [["normal loss", r.usual, r.scrap], ["abnormal loss", gain ? Q(0) : r.odd, gain ? Q(0) : r.oddOne], ["good units", r.done, r.good], ["closing units", r.closeUnits, r.close]];
  const add = (list, i) => sum(list.map((y) => y[i])), cell = (v) => v;
  const want = [...rows, ["to account for", add(rows, 1), add(rows, 2)], ...after, ["accounted for", add(after, 1), add(after, 2)]].filter((y) => y[1].sign || y[2].sign);
  if (!add(rows, 1).eq(add(after, 1)) || !add(rows, 2).eq(add(after, 2))) throw new Error("the proof itself does not balance");
  const kinds = Object.fromEntries(r.used.map((k) => [k.name, k])), names = r.used.map((k) => k.name), line = (what, f) => ({ what, ...Object.fromEntries(names.map((k) => [k, f(kinds[k])])) });
  const units = [line("good units", () => r.done), line("abnormal loss", () => r.odd), line("closing units", (k) => r.closeUnits.mul(k.closeDone)), ...(by === "fifo" ? [line("less opening units", (k) => r.openUnits.mul(k.openDone).neg())] : []), line("equivalent units", (k) => k.units), line("cost", (k) => k.pool), line("cost of one", (k) => k.one)];
  return costFirst(
    tableFault(reply, `Cost of ${x.name}`, want.map(([l, u, a]) => ({ line: l, ...(l === "conversion" ? {} : { units: cell(u) }), amount: cell(a) }))),
    tableFault(reply, `Units of ${x.name}`, units),
  );
}
const tenth = (low, high) => t.decimal(low, high, 1);
for (let n = 0; n < 420; n++) {
  const places = t.one([2, 2, 2, 0, 3]), by = t.one(["average", "fifo"]), lossOf = t.one(["input", "input", "throughput"]), list = [], results = [];
  let before = { units: Q(0), cost: Q(0) };
  for (let i = 0, m = t.pick(1, t.one([1, 2, 3, 6])); i < m; i++) {
    const open = t.chance(40), close = t.chance(50), size = t.pick(1, 60) * 20;
    const units = i === 0 ? t.one([() => String(size), () => tenth(10, 2000)])() : t.chance(70) ? "0" : tenth(1, 300), came = before.units.add(units), part = (x, high) => x.mul(Q(t.pick(1, high), 100n)).round(1, "up").text();
    const opening = open ? { units: part(came, 25), before: i ? costHalf(before.cost.mul(Q(t.pick(1, 25), 100n)), places).text() : "0", material: costCash(places), conversion: costCash(places), conversion_done: costPart(), material_done: t.one(["100", "100", costPart()]) } : undefined;
    const closing = close ? { units: part(came, 25), conversion_done: costPart(), material_done: t.one(["100", "100", costPart()]) } : undefined;
    const loss = t.one([() => "0", () => String(t.pick(1, 15)), () => t.decimal(0, 20)])(), through = Q(opening?.units ?? 0).add(came).sub(closing?.units ?? 0), usual = (lossOf === "input" ? came : through).percent(loss);
    const done = through.sub(usual).mul(t.chance(40) ? Q(1) : Q(t.pick(90, 104), 100n)).round(4, "down");
    const x = { name: `Step ${i + 1}`, done: done.text(), units, material: costCash(places), conversion: costCash(places), loss, scrap: t.one(["0", t.decimal(0, 3), "1"]), opening, closing };
    if (done.sign <= 0 || (by === "fifo" && done.lt(opening?.units ?? 0)) || done.gt(Q(opening?.units ?? 0).add(came).sub(closing?.units ?? 0))) break;
    const r = costProcess(x, i === 0, before, by, lossOf, places);
    if (!r || r.good.sign < 0) break;
    list.push(x); results.push(r); before = { units: done, cost: r.good };
  }
  if (!list.length) continue;
  const half = (key, cols) => costRows(list.filter((x) => x[key]).map((x) => [x.name, ...cols.map((c) => x[key][c])])) || undefined;
  const name = (i, x) => `${list[i].name}: ${x}`;
  const reply = check("process_cost", {
    processes: costRows(list.map((x) => [x.name, x.done, x.units, x.material, x.conversion, x.loss, x.scrap])), opening: half("opening", ["units", "conversion_done", "before", "material", "conversion", "material_done"]), closing: half("closing", ["units", "conversion_done", "material_done"]),
    ...maybe("by", by, "average"), ...maybe("loss_of", lossOf, "input"), ...maybe("places", places, 2),
  }, {
    value: results.at(-1).good, exact: true,
    steps: Object.assign({}, ...results.map((r, i) => ({ [name(i, "good units")]: r.good, [name(i, "cost of one good unit")]: r.good.div(r.done), ...(r.odd.sign ? { [name(i, r.odd.sign > 0 ? "abnormal loss" : "abnormal gain")]: costHalf(r.odd.mul(list[i].scrap), places).sub(r.oddOne) } : {}) }))),
    test: (reply) => costFirst(...results.map((r, i) => costProcessFault(reply, list[i], r, i === 0, by))),
  });
  // equivalent_units is one single step of it.
  if (reply && n % 3 === 0) {
    const i = t.pick(0, list.length - 1), x = list[i], r = results[i], k = r.used.find((y) => y.name === "conversion");
    if (r.odd.sign >= 0) {
      const one = ask("equivalent_units", { finished: x.done, closing: x.closing?.units, closing_done: x.closing?.conversion_done, opening: x.opening?.units, opening_done: x.opening?.conversion_done, lost: r.odd.text(10), by });
      t.holds("equivalent_units", x, one.ok && Q(one.value).sub(k.units).abs().lt("0.00000001"), `${one.value ?? one.error}, and the process has ${k.units}`);
    }
  }
}
const mill = { processes: "A=900=1000=5000=3000=5=1;B=870=0=10=10=4=0" };
// Scrap of the normal loss that brings in more than the units cost.
t.refuses("process_cost", { processes: "A=5=10=50=0=50=20" }, /scrap/);
for (const bad of [{ processes: "" }, { processes: "A=0=1000=50" }, { processes: "A=900=1000=5;A=800=0=5" }, { processes: "A=900=1000=5.001" }, { processes: "A=900=1000=5=5=100" }, { processes: "A=900=1000=5=5=-1" }, { closing: "C=5=50" }, { closing: "A=5=101" }, { closing: "A=5=50;A=5=50" }, { opening: "A=5=-1=0=1=1" }, { opening: "A=5=50=7=1=1" }, { closing: "A=0=50" }, { by: "lifo" }, { loss_of: "all" }, { processes: "A=900=1000=5=5", opening: "A=901=50=0=1=1", by: "fifo" }, { processes: "A=900=1000=5=-5" }, { processes: "A=900=1000=5=5=5=-1" }]) t.refuses("process_cost", { ...mill, ...bad });

for (let n = 0; n < 180; n++) {
  const by = t.one(["average", "fifo"]), closing = t.one(["0", costCount()]), opening = t.one(["0", costCount()]), finished = Q(t.one(["0", costCount()])).add(t.one([opening, opening, "0"])).text(), lost = t.one(["0", "0", costCount()]), closing_done = costPart(), opening_done = costPart(), cost = t.chance(70) ? costCash() : undefined, opening_cost = t.one(["0", costCash()]);
  const began = sum([finished, lost, closing].map((x) => Q(x))).sub(opening);
  if (began.sign < 0 || (by === "fifo" && Q(opening).gt(finished))) continue;
  // The work in each group of units: those of the start need only what was missing.
  const units = by === "average" ? Q(finished).add(lost).add(Q(closing).percent(closing_done)) : Q(opening).mul(Q(100).sub(opening_done)).div(100).add(Q(finished).sub(opening)).add(lost).add(Q(closing).percent(closing_done));
  const pool = cost === undefined ? null : Q(cost).add(by === "average" ? opening_cost : 0);
  if (!units.sign) { if (cost !== undefined && pool.sign) t.refuses("equivalent_units", { finished, closing, closing_done, opening, opening_done, lost, by, cost, opening_cost }); continue; }
  check("equivalent_units", { finished, ...maybe("closing", closing, "0"), ...maybe("closing_done", closing_done, "0"), ...maybe("opening", opening, "0"), ...maybe("opening_done", opening_done, "0"), ...maybe("lost", lost, "0"), by, cost, ...(cost === undefined ? {} : maybe("opening_cost", opening_cost, "0")) }, { value: units, steps: { ...(pool ? { "cost of one": pool.div(units) } : {}) } });
}
for (const bad of [{ closing: "-1" }, { closing: "5", closing_done: "101" }, { opening: "101", by: "fifo" }, { opening: "200" }, { by: undefined }, { finished: "-1" }, { lost: "-1" }, { cost: "-1" }]) t.refuses("equivalent_units", { finished: "100", by: "average", ...bad });

// Several products ------------------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 320; n++) {
  const places = t.one([2, 2, 2, 0, 3]), by = ["units", "sales", "net", "margin"][n % 4], m = t.pick(1, t.one([3, 8])), cost = costCash(places);
  const goods = Array.from({ length: m }, (_, i) => { const quantity = costCount(), price = by === "net" || by === "margin" || t.chance(50) ? t.one([() => t.decimal(0.01, 500), () => String(t.pick(1, 100))])() : undefined; return [`Good ${i + 1}`, quantity, by === "sales" || t.chance(50) ? t.one([t.decimal(0.01, 300), String(t.pick(1, 50))]) : undefined, price, price === undefined ? costCash(places) : Q(quantity).mul(price).mul(Q(t.pick(0, 99), 100n)).round(places, "down").text()]; });
  const sales = goods.map((g) => (g[3] !== undefined ? Q(g[1]).mul(g[3]) : g[2] !== undefined ? Q(g[1]).mul(g[2]) : null)), further = sum(goods.map((g) => Q(g[4])));
  let shares;
  if (by === "margin") {
    const all = sum(sales);
    // Every product keeps the same part of its sales: what is left of them, less its own costs, is what it bears.
    const keep = Q(cost).add(further).div(all);
    shares = goods.map((g, i) => costHalf(sales[i].mul(keep).sub(g[4]), places));
    shares[m - 1] = Q(cost).sub(sum(shares.slice(0, -1)));
  } else {
    const weights = goods.map((g) => (by === "units" ? Q(g[1]) : by === "sales" ? Q(g[1]).mul(g[2]) : Q(g[1]).mul(g[3]).sub(g[4])));
    if (!sum(weights).sign) continue;
    shares = costShares(cost, weights, places);
  }
  const line = (share, more, sold, q) => ({ "share of the common cost": share, "further costs": more, cost: share.add(more), ...(q ? { "for one": share.add(more).div(q) } : {}), ...(sold ? { sales: sold, profit: sold.sub(share).sub(more), ...(sold.sign ? { "margin in percent": sold.sub(share).sub(more).div(sold).mul(100) } : {}) } : {}) });
  check("joint_products", { cost, products: costRows(goods), by, ...maybe("places", places, 2) }, {
    value: Q(cost).add(further), exact: true,
    test: (reply) => tableFault(reply, "Products", [...goods.map((g, i) => ({ product: g[0], quantity: Q(g[1]), ...line(shares[i], Q(g[4]), sales[i], g[1]) })), { product: "total", ...line(Q(cost), further, sales.every((s) => s) ? sum(sales) : null) }]),
  });
}
for (const bad of [{ products: "" }, { products: "A=0=1=1" }, { products: "A=1=1=1;A=2=1=1" }, { by: "sales", products: "A=1;B=2" }, { by: "net", products: "A=1=1;B=2=1" }, { by: "margin", products: "A=1=1;B=2=1" }, { by: "net", products: "A=1=1=5=6;B=2=1=5" }, { cost: "1.001" }, { cost: "-1" }, { by: "sales", products: "A=1=0;B=2=0" }, { by: undefined }]) t.refuses("joint_products", { cost: "100", products: "A=1=1=1;B=2=1=1", by: "units", ...bad });

for (let n = 0; n < 200; n++) {
  const cost = costCash(), quantity = costCount(), by_quantity = t.one(["0", costCount()]), by_price = t.decimal(0, 30), round = way(), by = t.one(["cost", "income"]), gross = Q(by_quantity).mul(by_price), by_costs = t.one(["0", gross.mul(Q(t.pick(0, 100), 100n)).round(2, "down").text()]), sold = t.chance(60) ? t.one([quantity, "0", Q(quantity).mul(Q(t.pick(0, 100), 100n)).text(6)]) : undefined, price = sold === undefined ? undefined : t.decimal(0, 900);
  const side = money(gross.sub(by_costs), round), main = money(by === "cost" ? Q(cost).sub(side) : Q(cost), round);
  if (main.sign < 0) continue;
  const turnover = sold && money(Q(sold).mul(price), round), gone = sold && money(main.div(quantity).mul(sold), round), profit = sold && turnover.sub(gone).add(by === "income" ? side : 0);
  check("by_product", { cost, quantity, by_quantity, by_price, ...maybe("by_costs", by_costs, "0"), by, sold, price, ...maybe("round", round, "2") }, {
    value: main, exact: round !== "none", steps: { "value of the side product": side, "cost of the main product": main, "cost of one": main.div(quantity), ...(sold ? { sales: turnover, "cost of what was sold": gone, profit } : {}) },
    test: (reply) => { const table = costTable(reply, "Main product"); for (const [x, want] of [["value of the side product", side], ["cost of the main product", main], ...(sold ? [["sales", turnover], ["cost of what was sold", gone], ["profit", profit], ...(by === "income" ? [["other income", side]] : [])] : [])]) { const r = table.rows.find((y) => y[0] === x); if (!r || Q(r[1]).sub(want).abs().gt("0.00000000001")) return `the line ${x} is ${r?.[1]}, not ${want}`; } return ""; },
  });
}
for (const bad of [{ quantity: "0" }, { by_quantity: "-1" }, { sold: "11", price: "1" }, { sold: "5" }, { by: "none" }, { cost: "-1" }, { by_price: "-1" }, { by: undefined }]) t.refuses("by_product", { cost: "100", quantity: "10", by_quantity: "1", by_price: "5", by: "cost", ...bad });

// Services ----------------------------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const costs = t.list(1, 9, (i) => [`Cost ${i + 1}`, t.one(["fixed", "upkeep", "running"]), costCash()]), trips = t.list(1, 8, () => [t.one(["0", t.decimal(0, 40), String(t.pick(1, 60))]), t.one([t.decimal(0.1, 900), String(t.pick(1, 600))]), t.one([undefined, String(t.pick(1, 30)), "2.5"])]), units = t.one(["absolute", "commercial"]), profit_on = t.one(["cost", "price"]), profit = t.one(["0", String(t.pick(1, 60)), t.decimal(0, 99)]), round = way();
  const times = (x) => Q(x[2] ?? 1), service = units === "absolute" ? sum(trips.map((x) => Q(x[0]).mul(x[1]).mul(times(x)))) : sum(trips.map((x) => Q(x[0]).mul(times(x)))).mul(sum(trips.map((x) => Q(x[1]).mul(times(x))))).div(sum(trips.map(times)));
  const given = { costs: costRows(costs), trips: costRows(trips), units, ...maybe("profit", profit, "0"), ...maybe("profit_on", profit_on, "cost"), ...maybe("round", round, "2") };
  if (!service.sign) { t.refuses("service_cost", given); continue; }
  const of = (g) => sum(costs.filter((c) => c[1] === g).map((c) => Q(c[2]))), all = sum(costs.map((c) => Q(c[2]))), gain = money(profit_on === "cost" ? all.percent(profit) : all.div(Q(100).sub(profit)).mul(100).sub(all), round), charge = all.add(gain);
  check("service_cost", given, {
    value: all.div(service), steps: { "all costs": all, "units of service": service, ...(gain.sign ? { profit: gain, "to charge": charge, "price of one": charge.div(service) } : {}) },
    test: (reply) => {
      const table = costTable(reply, "Service");
      for (const [x, want] of [...costs.map((c) => [c[0], Q(c[2])]), ["fixed costs", of("fixed")], ["upkeep", of("upkeep")], ["running costs", of("running")], ["all costs", all], ...(gain.sign ? [["profit", gain], ["to charge", charge]] : [])]) {
        const r = table.rows.find((y) => y[0] === x);
        if (!r ? want.sign : Q(r[1]).sub(want).abs().gt("0.00000000001") || Q(r[2]).sub(want.div(service)).abs().gt("0.00000000001")) return `the line ${x} is ${r}, not ${want}, ${want.div(service)}`;
      }
      return "";
    },
  });
}
for (const bad of [{ costs: "" }, { trips: "" }, { trips: "0=5" }, { trips: "5=0" }, { trips: "5=5=0" }, { units: "all" }, { profit: "100", profit_on: "price" }, { costs: "A=other=5" }, { trips: "-1=5" }]) t.refuses("service_cost", { costs: "A=fixed=5", trips: "2=3", units: "absolute", ...bad });

// Two sets of books ------------------------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const lines = t.list(1, 10, (i) => { const a = costCash(), b = t.one(["0", a, costCash()]); return [`Line ${i + 1}`, t.one(["expense", "income", "opening", "closing"]), ...t.one([[a, b], [b, a]])]; }), from = t.one(["cost", "financial"]), profit = t.one([costCash(), `-${costMore()}`]);
  // Both profits are worked out as whole accounts: what is the same in both is the rest.
  const result = (i) => sum(lines.map((l) => (l[1] === "income" || l[1] === "closing" ? Q(l[i]) : Q(l[i]).neg()))), [a, b] = from === "cost" ? [2, 3] : [3, 2], change = result(b).sub(result(a)), right = Q(profit).add(change);
  const each = lines.map((l) => { const up = l[1] === "income" || l[1] === "closing"; return up ? Q(l[b]).sub(l[a]) : Q(l[a]).sub(l[b]); }), other = t.chance(40) ? t.one([right.text(), costCash()]) : undefined, title = { cost: "profit by the cost books", financial: "profit by the financial books" }, last = title[from === "cost" ? "financial" : "cost"];
  const ups = sum(each.filter((x) => x.sign > 0)), downs = sum(each.filter((x) => x.sign < 0));
  const reply = check("cost_reconciliation", { profit, from, lines: costRows(lines), other }, {
    value: right, exact: true, steps: { ...(ups.sign ? { "what makes it higher": ups } : {}), ...(downs.sign ? { "what makes it lower": downs } : {}), [last]: right, ...(other !== undefined ? { "not explained": Q(other).sub(right) } : {}) },
    test: (reply) => tableFault(reply, "Reconciliation", [{ line: title[from], change: Q(profit) }, ...lines.map((l, i) => ({ line: l[0], "in the cost books": Q(l[2]), "in the financial books": Q(l[3]), change: each[i] })), { line: last, change: right }]),
  });
  if (reply) { const back = ask("cost_reconciliation", { profit: right.text(), from: from === "cost" ? "financial" : "cost", lines: costRows(lines) }); t.holds("cost_reconciliation", lines, back.ok && Q(back.value).eq(profit), `the way back gives ${back.value}, not ${profit}`); }
}
for (const bad of [{ lines: "" }, { from: "tax" }, { lines: "A=gift=1=2" }, { profit: "x" }, { from: undefined }]) t.refuses("cost_reconciliation", { profit: "5", from: "cost", lines: "A=income=1=2", ...bad });

// Backwards ------------------------------------------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const finished = t.one(["0", costCount(), costCount()]), sold = t.one([finished, "0", Q(finished).mul(Q(t.pick(0, 100), 100n)).text(6)]), material_one = t.decimal(0, 300), conversion_one = t.decimal(0, 200), round = way(), points = ["bought-finished-sold", "bought-sold", "finished-sold"][n % 3];
  const bought = Q(finished).mul(material_one).mul(Q(t.pick(100, 130), 100n)).round(2, "up").text(), conversion = t.one([costCash(), Q(finished).mul(conversion_one).mul(Q(t.pick(80, 120), 100n)).round(2).text()]);
  const full = Q(material_one).add(conversion_one), waits = Q(finished).sub(sold);
  const material = points === "finished-sold" ? Q(0) : points === "bought-sold" ? Q(bought).sub(Q(sold).mul(material_one)) : Q(bought).sub(Q(finished).mul(material_one)), goods = points === "bought-sold" ? Q(0) : waits.mul(full), charged = Q(points === "bought-sold" ? sold : finished).mul(conversion_one), gone = Q(sold).mul(full);
  // Everything that was bought and every wage that was charged is in one of the places.
  t.holds("backflush", { points }, sum([material, goods, gone]).eq(charged.add(points === "finished-sold" ? Q(finished).mul(material_one) : bought)), "something was lost");
  check("backflush", { bought, conversion, finished, sold, material_one, conversion_one, points, ...maybe("round", round, "2") }, {
    ...paid(gone, round),
    test: (reply) => {
      const rows = [["material and work in progress", material], ["finished goods", goods], ["cost of sales", gone], ["conversion not charged", Q(conversion).sub(charged)]].map(([line, x]) => ({ line, amount: money(x, round) })), why = tableFault(reply, "Balances", rows);
      if (why) return why;
      if (round !== "none" && round !== "2") return "";
      // The entries, added up for each account, give the balances.
      const book = {}; for (const [, debit, credit, amount] of costTable(reply, "Entries").rows) { book[debit] = (book[debit] ?? Q(0)).add(amount); book[credit] = (book[credit] ?? Q(0)).sub(amount); }
      for (const r of rows.slice(0, 3)) if ((book[r.line] ?? Q(0)).sub(r.amount).abs().gt("0.021")) return `the entries give ${book[r.line]} for ${r.line}, not ${r.amount}`;
      return "";
    },
  });
}
for (const bad of [{ sold: "11" }, { finished: "-1" }, { points: "sold" }, { material_one: "-1" }, { conversion: "-1" }, { points: undefined }]) t.refuses("backflush", { bought: "100", conversion: "50", finished: "10", sold: "5", material_one: "5", conversion_one: "3", points: "bought-finished-sold", ...bad });

examples(t, (f) => f.group === "Cost of a product");
t.end();
