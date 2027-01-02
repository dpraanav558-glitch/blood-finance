// Claim: the financial statements of a company, a trader and a town have the right sums in every table and every line,
// they fit together, and they refuse what cannot be right.
//
// How the right values are worked out, from the descriptions and the standards alone, with exact fractions:
//   the sums          every line is added by its group, and every table is compared cell by cell, or added up from above
//   all statements    a small company is run for two years in a journal, where each entry has two sides. Its trial balances
//                     are the input. The cash flow that must come out is added up from the entries of the cash account
//                     itself, each with its reason, and not from the profit. The same journal feeds the single functions
//   parts             shares that are cut off, and the units left over given out one after the other
//   periods           every amount is looked at by itself: in which month does it fall, and does that month count?
//
//   node proof/statements.mjs 7          other cases
//   node proof/statements.mjs --spoil    changes some replies on purpose, and must find all of these
import { proof, Q, sum, ask } from "./kit.mjs";
import * as fine from "./calculator.mjs";

const t = proof("statements");
const O = Q(0), H = Q(100);
const N = 120;

// What the cases need ------------------------------------------------------------------------------------------------

/** An amount above or at 0, as text. */
const plus = () => t.one([() => "0", () => `${t.pick(1, 99999)}`, () => `${t.pick(1, 99999)}`, () => t.decimal(0, 1000000, 2), () => t.decimal(0, 1000000, 2), () => t.decimal(0, 90, t.pick(3, 10)), () => `${t.pick(1, 999)}000000`, () => t.decimal(1, 900000000, 2)])();
const any = () => { const x = plus(); return x !== "0" && t.chance(30) ? `-${x}` : x; };
const above = () => { for (;;) { const x = plus(); if (Q(x).sign > 0) return x; } };
const WORDS = ["Goods", "Rent", "Lamps and wires", "R&D", "सामान", "Tax (old)", "Müller", "Line", "No. 5/a", "50% part"];
const names = (n) => Array.from({ length: n }, (_, i) => `${t.one(WORDS)} ${i + 1}`);
/** Rows, in one of the three ways in which they can be written. */
function rows(columns, list) {
  const heads = columns.split(" "), way = t.pick(1, 3), word = (c) => (c === undefined || c === null ? "" : String(c));
  if (way === 1) return list.map((r) => r.map(word).join("=")).join(";");
  if (way === 2) return list.map((r) => r.map((c) => (c === undefined ? null : word(c))));
  return list.map((r) => Object.fromEntries(r.map((c, i) => [heads[i], c]).filter(([, c]) => c !== undefined).map(([h, c]) => [h, word(c)])));
}
const plain = (x) => String(x ?? "").replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
const isNumber = (x) => /^-?\d+(\.\d+)?$/.test(plain(x));
const close = (given, want) => { if (!isNumber(given)) return false; const off = Q(plain(given)).sub(want).abs(); return off.cmp(Q(11n, 10n ** 16n)) <= 0 || off.cmp(want.abs().div(10n ** 20n)) <= 0; };
const table = (reply, name) => (reply.answer?.tables ?? []).find((x) => x.name === name);
/** One whole table: its columns, and all its rows in their order. A cell is a fraction, a text, or null for an empty one. */
function whole(reply, name, columns, want, anyOrder) {
  const tb = table(reply, name);
  if (!tb) return `there is no table "${name}" (${(reply.answer?.tables ?? []).map((x) => x.name).join(", ")})`;
  if (tb.columns.join("|") !== columns.join("|")) return `"${name}" has the columns ${tb.columns.join("|")}, not ${columns.join("|")}`;
  if (tb.rows.length !== want.length) return `"${name}" has ${tb.rows.length} rows, not ${want.length}: ${tb.rows.map((r) => r[0]).join(", ")} against ${want.map((r) => r[0]).join(", ")}`;
  const same = (given, right) => (right === null ? (given ?? "") === "" : typeof right === "string" ? given === right : close(given, right)), rest = [...tb.rows];
  for (let i = 0; i < want.length; i++) {
    if (anyOrder) { const at = rest.findIndex((r) => r.every((c, k) => same(c, want[i][k]))); if (at < 0) return `"${name}" has no row ${want[i].join("/")}, but ${rest.map((r) => r.join("/")).join(", ")}`; rest.splice(at, 1); continue; }
    for (let k = 0; k < columns.length; k++) if (!same(rest[i][k], want[i][k])) return `"${name}", row ${i + 1} (${want[i][0]}), ${columns[k]}: ${rest[i][k]}, not ${want[i][k]}`;
  }
  return "";
}
/** The printed lines. Where a note says that a line was rounded up or down, what is typed in may be one unit away. */
function typed(reply) {
  for (const s of reply.answer.steps) {
    // A number below 1 is printed with 16 digits, because a later line uses it again; its value in the data has 15 decimals.
    const same = isNumber(s.shown) && Q(plain(s.shown)).sub(plain(s.value)).abs().cmp(Q(6n, 10n ** 16n)) <= 0;
    const why = t.line(same ? { ...s, value: plain(s.shown) } : s); if (!why) continue;
    if (!/rounded to .*(always up|cut off|half)|cut off or one smallest unit more/.test(s.note)) return why;
    const shown = plain(s.shown), off = Q(fine.evaluate(s.formula), fine.ONE).sub(shown).abs();
    if (off.cmp(Q(1n, 10n ** BigInt((shown.split(".")[1] ?? "").length))) > 0) return why;
  }
  return "";
}
const first = (...checks) => { for (const c of checks) { const why = c(); if (why) return why; } return ""; };
const byGroup = (list, groups) => groups.flatMap((g) => list.filter((r) => r.group === g));
const of = (list, ...groups) => sum(list.filter((r) => groups.includes(r.group)).map((r) => Q(r.amount)));
const line = (name, amount, group) => ({ name, amount, group });
const three = (list) => rows("name amount group", list.map((r) => [r.name, r.amount, r.group]));
const some = (groups, make, most = 14) => { const n = t.pick(1, most), label = names(n); return label.map((name) => { const g = t.one(groups); return line(name, make(g), g); }); };
const ways = { 2: [2, "half-up"], "0 up": [0, "up"], "2 down": [2, "down"], "2 half even": [2, "half-even"], "2 half down": [2, "half-down"], none: null, "0": [0, "half-up"], "3": [3, "half-up"] };
const how = () => t.one([undefined, undefined, ...Object.keys(ways)]);
const rounded = (x, way) => (ways[way ?? "2"] ? x.round(...ways[way ?? "2"]) : x);
const percent = () => t.one(["0", "25", "30", "100", "18.5", t.decimal(0, 100, 2), t.decimal(0, 60, 4)]);
/** Is a percentage possible? Then the percentage, otherwise an empty cell. */
const share = (part, all) => (Q(all).sign > 0 ? Q(part).mul(100).div(all) : null);

// Profit and loss ----------------------------------------------------------------------------------------------------

const INCOME = ["revenue", "cost", "income", "expense", "finance-income", "finance-cost", "associate", "tax", "discontinued", "other-comprehensive"];
const MINUS = new Set(["cost", "expense", "finance-cost", "tax"]);
function incomeOf(list) {
  const gross = of(list, "revenue").sub(of(list, "cost"));
  const operating = gross.add(of(list, "income")).sub(of(list, "expense"));
  const before = operating.add(of(list, "finance-income")).sub(of(list, "finance-cost")).add(of(list, "associate"));
  const going = before.sub(of(list, "tax")), year = going.add(of(list, "discontinued"));
  return { gross, operating, before, going, year, all: year.add(of(list, "other-comprehensive")), other: list.some((r) => r.group === "other-comprehensive") };
}
/** All lines of a table with sums between them: each line once with its amount, and each sum is the sum of what stands above it. */
function addsDown(tb, lines, sums, name = tb?.name) {
  if (!tb) return `there is no table "${name}"`;
  const wait = new Map(lines), left = new Map(sums);
  let all = O;
  for (const [label, amount] of tb.rows) {
    if (wait.has(label)) { if (!close(amount, wait.get(label))) return `"${name}", ${label}: ${amount}, not ${wait.get(label)}`; all = all.add(plain(amount)); wait.delete(label); }
    else if (left.has(label)) { if (!close(amount, left.get(label))) return `"${name}", ${label}: ${amount}, not ${left.get(label)}`; if (!close(amount, all)) return `"${name}", ${label}: ${amount}, and the lines above it add up to ${all}`; left.delete(label); }
    else return `"${name}" has a row ${label} that nobody asked for`;
  }
  if (wait.size) return `"${name}" has no row ${[...wait.keys()].join(", ")}`;
  return "";
}
const incomeLines = (list) => list.map((r) => [r.name, MINUS.has(r.group) ? Q(r.amount).neg() : Q(r.amount)]);
function checkIncome(list) {
  const w = incomeOf(list);
  const steps = { "gross profit": w.gross, "operating profit": w.operating, "profit before tax": w.before, "profit from continuing business": w.going, "profit for the year": w.year };
  if (w.other) steps["total comprehensive income"] = w.all;
  return t.check("income_statement", { lines: three(list) }, { value: w.year, exact: true, steps, test: (r) => first(
    () => addsDown(table(r, "Profit and loss"), incomeLines(list), Object.entries(steps), "Profit and loss"),
    () => (r.answer.steps.some((s) => s.name === "total comprehensive income") === w.other ? "" : "total comprehensive income stands there, or is missing")) });
}
for (let i = 0; i < N; i++) checkIncome(some(INCOME, any));
checkIncome(INCOME.map((g, i) => line(`L${i}`, "0", g)));
checkIncome([line("Loss", "5", "expense")]);
checkIncome([line("Big", "1000000000000000", "revenue"), line("Small", "0.0000000001", "cost")]);
// The example of IAS 1 (implementation guidance, part I, year 20X7): profit for the year 121 250.
checkIncome([line("Revenue", "390000", "revenue"), line("Cost of sales", "245000", "cost"), line("Other income", "20667", "income"), line("Distribution costs", "9000", "expense"), line("Administrative expenses", "20000", "expense"), line("Other expenses", "2100", "expense"), line("Finance costs", "8000", "finance-cost"), line("Share of profit of associates", "35100", "associate"), line("Income tax expense", "40417", "tax")]);
{ // the same, and the printed result
  const r = ask("income_statement", { lines: "Revenue=390000=revenue;Cost=245000=cost;Other=20667=income;Distribution=9000=expense;Administration=20000=expense;Other expenses=2100=expense;Interest=8000=finance-cost;Associates=35100=associate;Tax=40417=tax" }); t.holds("income_statement", {}, r.value === "121250", `IAS 1 has 121250, and ${r.value} comes out`); }
const TWENTY = "10000000000000000", FINE = "0.12345678901";
for (const [name, bad] of [["income_statement", "revenue"], ["balance_sheet", "equity"], ["cash_flow_direct", "operating"], ["income_statement_groups", "operating"]]) {
  t.refuses(name, { lines: "" }, /lines/); t.refuses(name, {}, /lines/);
  t.refuses(name, { lines: `A=${TWENTY}=${bad}` }); t.refuses(name, { lines: `A=-${TWENTY}=${bad}` }); t.refuses(name, { lines: `A=${FINE}=${bad}` }, /decimals/);
  t.refuses(name, { lines: "A=5=nothing" }, /group|one of/); t.refuses(name, { lines: "A=5" }, /group/); t.refuses(name, { lines: `A=five=${bad}` }, /amount|number/); t.refuses(name, { lines: `=5=${bad}` }, /name/);
  t.refuses(name, { lines: `A=5=${bad}=7` }, /cells/); t.refuses(name, { lines: Array.from({ length: 1001 }, (_, i) => `A${i}=1=${bad}`).join(";") }, /1000/);
}

// The new groups of IFRS 18 -------------------------------------------------------------------------------------------

const NEW = ["operating", "investing", "financing", "tax", "discontinued"];
for (let i = 0; i < N; i++) {
  const list = some(NEW, any), at = [];
  NEW.reduce((a, g) => { a = a.add(of(list, g)); at.push(a); return a; }, O);
  const sums = [["operating profit", at[0]], ["profit before financing and income taxes", at[1]], ["profit before income taxes", at[2]], ["profit from continuing business", at[3]], ["profit for the year", at[4]]];
  const reply = t.check("income_statement_groups", { lines: three(list) }, { value: at[0], exact: true, steps: Object.fromEntries(sums), test: (r) => first(
    () => addsDown(table(r, "Profit and loss"), list.map((l) => [l.name, Q(l.amount)]), sums, "Profit and loss"),
    () => { const order = table(r, "Profit and loss").rows.map((x) => x[0]).filter((x) => list.some((l) => l.name === x)); return order.join("|") === byGroup(list, NEW).map((l) => l.name).join("|") ? "" : `the lines are not sorted by group: ${order}`; }) });
  // The same company in the old groups has the same profit.
  if (reply && i % 4 === 0) {
    const old = list.map((l) => l.group === "tax" || l.group === "discontinued" ? line(l.name, l.group === "tax" ? Q(l.amount).neg().text() : l.amount, l.group) : line(l.name, l.amount, { operating: "income", investing: "finance-income", financing: "associate" }[l.group]));
    const o = ask("income_statement", { lines: three(old) });
    t.holds("income_statement_groups", { list }, o.ok && Q(o.value).eq(at[4]), `the old groups give ${o.value ?? o.error}, the new ones ${at[4]}`);
  }
}

// Balance sheet -------------------------------------------------------------------------------------------------------

const BALANCE = ["long-asset", "current-asset", "equity", "long-liability", "current-liability"];
function checkBalance(list) {
  const [long, current, equity, far, near] = BALANCE.map((g) => of(list, g)), total = long.add(current), against = equity.add(far).add(near);
  const steps = { "long-term assets": long, "current assets": current, "total assets": total, equity, "long-term liabilities": far, "current liabilities": near, "equity and liabilities": against, difference: total.sub(against), "working capital": current.sub(near) };
  return t.check("balance_sheet", { lines: three(list) }, { value: total, exact: true, steps, test: (r) => {
    const tb = table(r, "Balance sheet"); if (!tb) return "no table";
    if (tb.columns.join("|") !== "line|amount") return `the columns are ${tb.columns}`;
    const want = new Map([...list.map((l) => [l.name, Q(l.amount)]), ...Object.entries(steps)]);
    for (const [name, amount] of tb.rows) { if (!want.has(name)) return `a row ${name} that nobody asked for`; if (!close(amount, want.get(name))) return `${name}: ${amount}, not ${want.get(name)}`; }
    for (const name of [...list.map((l) => l.name), "total assets", "equity and liabilities"]) if (!tb.rows.some((x) => x[0] === name)) return `no row ${name}`;
    const order = tb.rows.map((x) => x[0]).filter((x) => list.some((l) => l.name === x));
    return order.join("|") === byGroup(list, BALANCE).map((l) => l.name).join("|") ? "" : `the lines are not in the order of the groups: ${order}`;
  } });
}
for (let i = 0; i < N; i++) {
  const list = some(BALANCE, any);
  if (t.chance(50)) { const off = of(list, "long-asset", "current-asset").sub(of(list, "equity", "long-liability", "current-liability")); list.push(line("Plug", off.text(), "equity")); }
  checkBalance(list);
}
checkBalance([line("Hole", "-5", "equity")]);
checkBalance(BALANCE.map((g, i) => line(`L${i}`, "1000000000000000", g)));

// Cash flow ----------------------------------------------------------------------------------------------------------

const DIRECT = ["operating", "investing", "financing", "exchange"];
function cashRight(reply, list, [ops, inv, fin], lead, opening, closing, exchange) {
  const change = ops.add(inv).add(fin), end = Q(opening ?? 0).add(change).add(exchange);
  const steps = { "cash from operations": ops, "cash from investing": inv, "cash from financing": fin, "change in cash": change, "cash at the end": end };
  const has = list.some((l) => l.group === "exchange");
  if (has) steps["effect of exchange rates"] = exchange;
  if (closing !== undefined) steps.difference = Q(closing).sub(end);
  return { value: change, exact: true, steps, test: (r) => first(
    () => (r.answer.steps.some((s) => s.name === "difference") === (closing !== undefined) ? "" : "a difference without closing, or none with it"),
    () => {
      const tb = table(r, "Cash flow"); if (!tb) return "no table"; if (tb.columns.join("|") !== "line|amount") return `the columns are ${tb.columns}`;
      // The effect of exchange rates is one row, after the change in cash.
      const signed = new Map([...lead, ...list.filter((l) => l.group !== "exchange").map((l) => [l.name, l.group === "asset-rise" ? Q(l.amount).neg() : Q(l.amount)])]), seen = new Set();
      let part = O;
      for (const [name, amount] of tb.rows) {
        if (signed.has(name)) { if (!close(amount, signed.get(name))) return `${name}: ${amount}, not ${signed.get(name)}`; part = part.add(plain(amount)); }
        else if (/^cash from /.test(name)) { if (!close(amount, steps[name])) return `${name}: ${amount}, not ${steps[name]}`; if (!close(amount, part)) return `${name}: ${amount}, and its lines add up to ${part}`; part = O; }
        else if (steps[name]) { if (!close(amount, steps[name])) return `${name}: ${amount}, not ${steps[name]}`; }
        else if (/opening|at the start/.test(name)) { if (!close(amount, Q(opening ?? 0))) return `${name}: ${amount}, not ${opening}`; }
        else return `a row ${name} that nobody asked for`;
        seen.add(name);
      }
      for (const name of [...signed.keys(), "cash from operations", "cash from investing", "cash from financing", "change in cash"]) if (!seen.has(name)) return `no row ${name}`;
      return "";
    }) };
}
const INDIRECT = ["non-cash", "asset-rise", "liability-rise", "operating", "investing", "financing", "exchange"];
const checkDirect = (list, opening, closing) => t.check("cash_flow_direct", { lines: three(list), opening, closing }, cashRight(null, list, DIRECT.slice(0, 3).map((g) => of(list, g)), [], opening, closing, of(list, "exchange")));
const checkIndirect = (profit, list, opening, closing, lead = [["profit", Q(profit)]]) => t.check("cash_flow_indirect", { profit, lines: three(list), opening, closing }, cashRight(null, list, [Q(profit).add(of(list, "non-cash", "liability-rise", "operating")).sub(of(list, "asset-rise")), of(list, "investing"), of(list, "financing")], lead, opening, closing, of(list, "exchange")));
const maybe = (make) => (t.chance(60) ? make() : undefined);
for (let i = 0; i < N; i++) {
  checkDirect(some(DIRECT, any), maybe(any), maybe(any));
  checkIndirect(any(), some(INDIRECT, any), maybe(any), maybe(any));
}
// IAS 7, illustrative example A, direct method: operations 1 380, investing -480, financing -790, together 110, from 120 to 230.
checkDirect([line("Customers", "30150", "operating"), line("Suppliers", "-27600", "operating"), line("Interest paid", "-270", "operating"), line("Taxes paid", "-900", "operating"), line("Subsidiary", "-550", "investing"), line("Equipment", "-350", "investing"), line("Equipment sold", "20", "investing"), line("Interest received", "200", "investing"), line("Dividends received", "200", "investing"), line("Shares", "250", "financing"), line("Loans", "250", "financing"), line("Leases", "-90", "financing"), line("Dividends", "-1200", "financing")], "120", "230");
t.refuses("cash_flow_indirect", { profit: "5", lines: "" }, /lines/); t.refuses("cash_flow_indirect", { lines: "A=5=operating" }, /profit/); t.refuses("cash_flow_indirect", { profit: "5", lines: "A=5=stock" }, /group|one of/);
t.refuses("cash_flow_indirect", { profit: TWENTY, lines: "A=5=operating" }); t.refuses("cash_flow_indirect", { profit: "5", lines: "A=5=operating", opening: "much" }, /opening/); t.refuses("cash_flow_direct", { lines: "A=5=non-cash" }, /group|one of/);

const CONVERT = ["line", "in the profit", "without cash", "rise of assets", "rise of liabilities", "cash"];
function checkConvert(list) {
  const made = list.map(([name, ...x]) => { const [a, n, s, l] = [0, 1, 2, 3].map((k) => Q(x[k] ?? 0)); return [name, a, n, s, l, a.sub(n).sub(s).add(l)]; });
  const all = [1, 2, 3, 4, 5].map((k) => sum(made.map((r) => r[k])));
  return t.check("cash_flow_convert", { lines: rows("name amount non_cash asset_rise liability_rise", list) }, { value: all[4], exact: true,
    test: (r) => first(
      () => whole(r, "Cash by line", CONVERT, [...made, ["total", ...all]]),
      () => { for (const [name, want] of [["profit", all[0]], ["without cash", all[1]], ["rise of assets", all[2]], ["rise of liabilities", all[3]], ["cash from operations", all[4]]]) { const s = r.answer.steps.find((x) => x.name === name); if (!s) return `no line ${name}`; if (!close(s.value, want) && !close(s.value, want.neg())) return `${name}: ${s.value}, not ${want}`; } return ""; }) });
}
for (let i = 0; i < N; i++) { const label = names(t.pick(1, 10)); checkConvert(label.map((n) => [n, any(), ...(t.chance(70) ? [t.one(["0", any()]), ...(t.chance(70) ? [any(), ...(t.chance(70) ? [any()] : [])] : [])] : [])])); }
t.refuses("cash_flow_convert", { lines: "" }, /lines/); t.refuses("cash_flow_convert", { lines: "A" }, /amount/); t.refuses("cash_flow_convert", { lines: `A=${TWENTY}` }); t.refuses("cash_flow_convert", { lines: "A=1=2=3=4=5" }, /cells/);

// Equity --------------------------------------------------------------------------------------------------------------

const WHY = [["correction", "corrections"], ["profit", "profit for the year"], ["other-comprehensive", "other comprehensive income"], ["shares", "shares"], ["dividend", "dividends"], ["transfer", "transfers"], ["other", "other changes"]];
function checkEquity(opening, changes) {
  const parts = opening.map((r) => r[0]), start = opening.map((r) => Q(r[1])), out = [["at the start", ...start, sum(start)]];
  let now = start;
  for (const [key, label] of WHY) {
    const mine = changes.filter((c) => c[1] === key); if (!mine.length) continue;
    const add = parts.map((p) => sum(mine.filter((c) => c[0] === p).map((c) => Q(c[2]))));
    now = now.map((x, k) => x.add(add[k]));
    out.push([label, ...add, sum(add)]);
    if (key === "correction") out.push(["at the start corrected", ...now, sum(now)]);
  }
  out.push(["at the end", ...now, sum(now)]);
  return t.check("equity_changes", { opening: rows("part amount", opening), changes: rows("part why amount", changes) }, { value: sum(now), exact: true, test: (r) => { const tb = table(r, "Changes in equity"); return tb ? whole(r, "Changes in equity", [tb.columns[0], ...parts, "total"], out) : "no table"; } });
}
for (let i = 0; i < N; i++) {
  const parts = names(t.pick(1, 6)), changes = t.list(1, 12, () => [t.one(parts), t.one(WHY.filter((w) => w[0] !== "transfer"))[0], any()]);
  if (parts.length > 1 && t.chance(60)) { const a = any(); changes.push([parts[0], "transfer", a], [parts[1], "transfer", Q(a).neg().text()]); }
  checkEquity(parts.map((p) => [p, any()]), changes);
}
const eq = (opening, changes) => ({ opening, changes });
t.refuses("equity_changes", eq("A=5;A=6", "A=profit=1"), /once|twice|two/); t.refuses("equity_changes", eq("A=5", "B=profit=1"), /B/); t.refuses("equity_changes", eq("A=5;B=6", "A=transfer=1"), /transfer/i); t.refuses("equity_changes", eq("A=5", "A=gift=1"), /why|one of/);
t.refuses("equity_changes", eq("", "A=profit=1"), /opening|parts of equity/); t.refuses("equity_changes", eq(Array.from({ length: 21 }, (_, i) => `P${i}=1`).join(";"), "P1=profit=1"), /20/);

// All statements of one company, from a journal ------------------------------------------------------------------------

/** Runs a company for two years. An entry is [debit account, credit account, amount, why cash moved]. */
function company() {
  const cents = (high) => Q(BigInt(t.pick(0, high * 100)), 100n);
  const kinds = { Sales: "revenue", Repairs: "revenue", "Goods sold": "cost", "Rent received": "income", Wages: "expense", Offices: "expense", Depreciation: "depreciation", "Machines sold": "sale-gain", "Interest received": "finance-income", "Interest paid": "finance-cost", "Income tax": "tax", Bank: "cash", Till: "cash", Customers: "current-asset", Stock: "current-asset", Machines: "fixed-asset", "Depreciation so far": "fixed-asset", Bonds: "investment", Suppliers: "current-liability", "Tax to pay": "current-liability", Overdraft: "short-loan", Loan: "long-loan", Capital: "capital", Premium: "capital", Retained: "retained", Dividends: "dividend" };
  const book = Object.fromEntries(Object.keys(kinds).map((k) => [k, O]));
  const profitOrLoss = new Set(["revenue", "cost", "income", "expense", "depreciation", "sale-gain", "finance-income", "finance-cost", "tax"]);
  const years = [];
  for (let y = 0; y < 2; y++) {
    const flow = { operations: O, investing: O, financing: O }, received = []; let sold = O, paid = O;
    // Every line of the profit and loss with its own accounts, for the direct method.
    const by = {};
    const post = (debit, credit, amount, why) => {
      if (amount.sign === 0) return;
      book[debit] = book[debit].add(amount); book[credit] = book[credit].sub(amount);
      for (const [account, side] of [[debit, 1], [credit, -1]]) if (kinds[account] === "cash" && why) { flow[why] = flow[why].add(amount.mul(side)); received.push([why, amount.mul(side)]); }
    };
    const box = () => t.one(["Bank", "Bank", "Till"]);
    if (y === 0 || t.chance(40)) { const a = cents(90000); post(box(), "Capital", a, "financing"); if (t.chance(50)) post(box(), "Premium", cents(20000), "financing"); }
    if (t.chance(70)) post(box(), "Loan", cents(50000), "financing");
    if (t.chance(40)) post("Loan", box(), cents(9000), "financing");
    if (t.chance(40)) post(box(), "Overdraft", cents(9000), "financing");
    for (let k = t.pick(0, 3); k > 0; k--) post("Machines", box(), cents(30000), "investing");
    for (let k = t.pick(0, 4); k > 0; k--) { post("Stock", "Suppliers", cents(20000)); if (t.chance(50)) post("Stock", box(), cents(5000), "operations"); }
    for (let k = t.pick(0, 4); k > 0; k--) { post("Customers", t.one(["Sales", "Repairs"]), cents(40000)); if (t.chance(50)) post(box(), "Sales", cents(8000), "operations"); post("Goods sold", "Stock", cents(15000)); }
    post(box(), "Customers", cents(30000), "operations"); post("Suppliers", box(), cents(20000), "operations");
    post("Wages", box(), cents(15000), "operations"); post("Offices", "Suppliers", cents(5000));
    if (t.chance(40)) post(box(), "Rent received", cents(3000), "operations");
    if (t.chance(40)) { post("Bonds", box(), cents(9000), "investing"); post(box(), "Interest received", cents(500), "operations"); }
    if (t.chance(30)) post(box(), "Bonds", cents(2000), "investing");
    post("Interest paid", box(), cents(2500), "operations");
    post("Depreciation", "Depreciation so far", cents(4000));
    if (t.chance(50)) { // a machine is sold: its cost and its depreciation go, and the rest is a gain or a loss
      const cost = cents(9000), gone = cost.mul(t.pick(0, 10)).div(10).round(2), price = cents(9000);
      post(box(), "Machines", price, "investing"); sold = sold.add(price);
      post("Machines sold", "Machines", cost.sub(gone)); post("Machines", "Machines sold", price); post("Depreciation so far", "Machines", gone);
    }
    post("Income tax", "Tax to pay", cents(6000)); post("Tax to pay", box(), cents(4000), "operations");
    if (t.chance(60)) { const d = cents(5000); post("Dividends", box(), d, "financing"); paid = paid.add(d); }
    years.push({ trial: { ...book }, flow, received, sold, paid });
    if (y === 0) for (const k of Object.keys(book)) if (profitOrLoss.has(kinds[k]) || kinds[k] === "dividend") { book.Retained = book.Retained.add(book[k]); book[k] = O; }
  }
  return { kinds, years };
}
const added = (kinds, trial, ...groups) => sum(Object.keys(kinds).filter((k) => groups.includes(kinds[k])).map((k) => trial[k]));
const PL = ["revenue", "cost", "income", "expense", "depreciation", "sale-gain", "finance-income", "finance-cost", "tax"];
function numbers(kinds, trial) {
  const g = (...x) => added(kinds, trial, ...x);
  const gross = g("revenue", "cost").neg(), operating = gross.sub(g("income", "expense", "depreciation", "sale-gain")), before = operating.sub(g("finance-income", "finance-cost")), year = before.sub(g("tax"));
  const long = g("fixed-asset", "investment"), current = g("cash", "current-asset"), retained = g("retained").neg().add(year).sub(g("dividend")), equity = g("capital").neg().add(retained), far = g("long-loan").neg(), near = g("current-liability", "short-loan").neg();
  return { gross, operating, before, year, long, current, total: long.add(current), retained, equity, far, near, against: equity.add(far).add(near) };
}
/** Checks the whole reply. `flow` is right from somewhere else; when it is missing, it is worked out from the accounts. */
function checkStatements(kinds, now, earlier, flow, sold, sure) {
  const names_ = Object.keys(kinds), a = numbers(kinds, now), b = numbers(kinds, earlier);
  const d = (...x) => added(kinds, now, ...x).sub(added(kinds, earlier, ...x)), g = (...x) => added(kinds, now, ...x);
  const mine = { operations: a.year.add(g("depreciation")).add(g("sale-gain")).sub(d("current-asset", "current-liability")), investing: d("fixed-asset", "investment").add(g("depreciation")).add(g("sale-gain")).neg(), financing: d("short-loan", "long-loan", "capital").neg().sub(g("dividend")) };
  flow ??= mine;
  const change = flow.operations.add(flow.investing).add(flow.financing);
  const start = added(kinds, earlier, "cash"), end = g("cash");
  const list = names_.map((k) => [k, kinds[k], now[k].text(), t.chance(8) && earlier[k].sign === 0 ? undefined : earlier[k].text()]);
  const capital0 = added(kinds, earlier, "capital").neg(), capital1 = g("capital").neg(), retained0 = g("retained").neg();
  const pair = (r, name, lines, sums, needed) => {
    const tb = table(r, name); if (!tb) return `no table ${name}`; if (tb.columns.join("|") !== "line|this year|year before") return `${name} has the columns ${tb.columns}`;
    for (const [label, x, y] of tb.rows) { const want = lines.get(label) ?? sums[label]; if (!want) return `${name}: a row ${label} that nobody asked for`; if (!close(x, want[0]) || !close(y, want[1])) return `${name}, ${label}: ${x} and ${y}, not ${want[0]} and ${want[1]}`; }
    for (const label of [...lines.keys(), ...needed]) if (!tb.rows.some((x) => x[0] === label)) { const want = lines.get(label); if (!want || want[0].sign || want[1].sign) return `${name}: no row ${label}`; }
    return "";
  };
  return t.check("statements", { trial: rows("account group now before", list), sold: sold?.sign ? sold.text() : undefined }, { value: a.year, exact: true, test: (r) => first(
    () => pair(r, "Profit and loss", new Map(names_.filter((k) => PL.includes(kinds[k])).map((k) => [k, [now[k].neg(), earlier[k].neg()]])), { "gross profit": [a.gross, b.gross], "operating profit": [a.operating, b.operating], "profit before tax": [a.before, b.before], "profit for the year": [a.year, b.year] }, ["gross profit", "operating profit", "profit before tax", "profit for the year"]),
    () => { const owed = ["capital", "current-liability", "short-loan", "long-loan"]; return pair(r, "Balance sheet", new Map(names_.filter((k) => !PL.includes(kinds[k]) && !["retained", "dividend"].includes(kinds[k])).map((k) => [k, owed.includes(kinds[k]) ? [now[k].neg(), earlier[k].neg()] : [now[k], earlier[k]]])), { "long-term assets": [a.long, b.long], "current assets": [a.current, b.current], "total assets": [a.total, b.total], "retained earnings": [a.retained, b.retained], equity: [a.equity, b.equity], "long-term liabilities": [a.far, b.far], "current liabilities": [a.near, b.near], "equity and liabilities": [a.against, b.against] }, ["long-term assets", "current assets", "total assets", "retained earnings", "equity", "long-term liabilities", "current liabilities", "equity and liabilities"]); },
    () => {
      const tb = table(r, "Cash flow"); if (!tb) return "no cash flow"; let part = O, found = false;
      const want = { "cash from operations": flow.operations, "cash from investing": flow.investing, "cash from financing": flow.financing, "change in cash": change, "cash at the start": start, "cash at the end": start.add(change) }, seen = new Set();
      if (tb.rows[0][0] !== "profit for the year" || !close(tb.rows[0][1], a.year)) return `the cash flow starts with ${tb.rows[0]}`;
      for (const [label, amount] of tb.rows) { if (want[label]) { seen.add(label); if (!close(amount, want[label])) return `Cash flow, ${label}: ${amount}, not ${want[label]}`; if (/^cash from/.test(label)) { if (!close(amount, part)) return `${label}: ${amount}, and its lines add up to ${part}`; part = O; } } else { part = part.add(plain(amount)); if (sold?.sign && close(amount, sold)) found = true; } }
      for (const label of Object.keys(want)) if (!seen.has(label)) return `Cash flow: no row ${label}`;
      return sold?.sign && !found ? "what fixed assets were sold for has no line of its own" : "";
    },
    () => {
      const tb = table(r, "Changes in equity"); if (!tb) return "no changes in equity"; if (tb.columns.join("|") !== "what|capital|retained earnings|total") return `the columns are ${tb.columns}`;
      const want = { "at the start": [capital0, retained0], "profit for the year": [O, a.year], shares: [capital1.sub(capital0), O], dividends: [O, g("dividend").neg()], "at the end": [capital1, a.retained] };
      for (const [label, [c, e]] of Object.entries(want)) { const row = tb.rows.find((x) => x[0] === label); if (!row) return `Changes in equity: no row ${label}`; if (!close(row[1] ?? "0", c) || !close(row[2] ?? "0", e) || !close(row[3], c.add(e))) return `Changes in equity, ${label}: ${row}, not ${c}, ${e}`; }
      return tb.rows.length === 5 ? "" : "more rows than five";
    },
    () => {
      const tb = table(r, "Checks"); if (!tb) return "no checks"; if (tb.rows.length !== 4) return `${tb.rows.length} checks`;
      const want = [a.total.sub(a.against), b.total.sub(b.against), start.add(change).sub(end), retained0.sub(b.retained)];
      for (let k = 0; k < 4; k++) { const [label, off, fits] = tb.rows[k]; if (!close(off, want[k]) && !close(off, want[k].neg())) return `Checks, ${label}: ${off}, not ${want[k]}`; if (fits !== (want[k].sign ? "no" : "yes")) return `Checks, ${label}: ${off} fits: ${fits}`; if (sure && fits !== "yes") return `${label} must fit`; }
      return "";
    }) });
}
for (let i = 0; i < N; i++) {
  const { kinds, years: [one, two] } = company();
  checkStatements(kinds, two.trial, one.trial, two.flow, two.sold, true);
  // The single functions, from the same journal.
  const a = numbers(kinds, two.trial), before = numbers(kinds, one.trial), k = Object.keys(kinds), cash = [added(kinds, one.trial, "cash"), added(kinds, two.trial, "cash")];
  const signed = (x, g) => (["cost", "expense", "finance-cost", "tax"].includes(g) ? x : x.neg()).text();
  const pl = k.filter((x) => PL.includes(kinds[x])).map((x) => { const g = { depreciation: "expense", "sale-gain": "income" }[kinds[x]] ?? kinds[x]; return line(x, signed(two.trial[x], g), g); });
  const r = checkIncome(pl); if (r) t.holds("income_statement", { pl }, Q(r.value).eq(a.year), "another profit than the journal");
  const s = checkBalance([...k.filter((x) => !PL.includes(kinds[x]) && !["retained", "dividend"].includes(kinds[x])).map((x) => { const g = { cash: "current-asset", "current-asset": "current-asset", "fixed-asset": "long-asset", investment: "long-asset", "current-liability": "current-liability", "short-loan": "current-liability", "long-loan": "long-liability", capital: "equity" }[kinds[x]]; return line(x, (/asset/.test(g) ? two.trial[x] : two.trial[x].neg()).text(), g); }), line("Kept", a.retained.text(), "equity")]);
  if (s) t.holds("balance_sheet", {}, Q(s.answer.steps.find((x) => x.name === "difference").value).sign === 0, "a journal with two sides does not balance");
  const direct = checkDirect([...two.received.map(([why, x], n) => line(`Entry ${n + 1}`, x.text(), { operations: "operating" }[why] ?? why)), line("Nothing", "0", "operating")], cash[0].text(), cash[1].text());
  const d = (x) => two.trial[x].sub(one.trial[x]).text(), up = (x) => one.trial[x].sub(two.trial[x]).text();
  const flows = [line("Depreciation added", two.trial.Depreciation.text(), "non-cash"), line("Gain", two.trial["Machines sold"].text(), "non-cash"), line("Customers", d("Customers"), "asset-rise"), line("Stock", d("Stock"), "asset-rise"), line("Suppliers", up("Suppliers"), "liability-rise"), line("Tax to pay", up("Tax to pay"), "liability-rise"), line("Investing", two.flow.investing.text(), "investing"), line("Financing", two.flow.financing.text(), "financing")];
  const indirect = checkIndirect(a.year.text(), flows, cash[0].text(), cash[1].text());
  if (direct && indirect) { t.holds("cash_flow_indirect", {}, direct.value === indirect.value && ["difference"].every((n) => [direct, indirect].every((x) => Q(x.answer.steps.find((q) => q.name === n).value).sign === 0)), `direct ${direct.value}, indirect ${indirect.value}`); }
  const n = (x) => two.trial[x].neg();
  const turned = checkConvert([["Customers", n("Sales").add(n("Repairs")).text(), "0", d("Customers")], ["Suppliers", n("Goods sold").add(n("Offices")).text(), "0", d("Stock"), up("Suppliers")], ["Depreciation", n("Depreciation").text(), n("Depreciation").text()], ["Machines", n("Machines sold").text(), n("Machines sold").text()], ["Tax", n("Income tax").text(), "0", "0", up("Tax to pay")], ["Others", sum(["Rent received", "Wages", "Interest received", "Interest paid"].map(n)).text()]]);
  if (turned) t.holds("cash_flow_convert", {}, Q(turned.value).eq(two.flow.operations), `${turned.value}, and the cash account has ${two.flow.operations}`);
  const gone = two.trial.Dividends.neg(), e = [["Capital", before && added(kinds, one.trial, "capital").neg().text()], ["Kept", before.retained.text()]], ch = [["Kept", "profit", a.year.text()], ["Kept", "dividend", gone.text()], ["Capital", "shares", added(kinds, two.trial, "capital").sub(added(kinds, one.trial, "capital")).neg().text()]];
  const q = checkEquity(e, ch); if (q) t.holds("equity_changes", {}, Q(q.value).eq(a.equity), "another equity than the balance sheet");
}
// Any two columns that add up to 0: what does not fit must be told.
for (let i = 0; i < 60; i++) {
  const all = [...PL, "cash", "current-asset", "fixed-asset", "investment", "current-liability", "short-loan", "long-loan", "capital", "retained", "dividend"], kinds = {};
  for (const n of names(t.pick(1, 25))) kinds[n] = t.one(all);
  kinds["Cash box"] = "cash";
  const make = () => { const b = Object.fromEntries(Object.keys(kinds).map((k) => [k, Q(any())])); b["Cash box"] = O; b["Cash box"] = sum(Object.values(b)).neg(); return b; };
  checkStatements(kinds, make(), t.chance(20) ? Object.fromEntries(Object.keys(kinds).map((k) => [k, O])) : make(), undefined, undefined, false);
}
t.refuses("statements", { trial: "Cash=cash=5=0;Capital=capital=-4=0" }, /0|debit|add up/i); t.refuses("statements", { trial: "Cash=cash=5=3;Capital=capital=-5=-2" }, /0|debit|add up/i); t.refuses("statements", { trial: "Cash=cash=5=0;Cash=capital=-5=0" }, /once|twice/);
t.refuses("statements", { trial: "" }, /trial|accounts/); t.refuses("statements", { trial: "Cash=gold=5=0;Capital=capital=-5=0" }, /group|one of/); t.refuses("statements", { trial: `Cash=cash=${TWENTY};Capital=capital=-${TWENTY}` }); t.refuses("statements", { trial: "Cash=cash=5;Capital=capital=-5", sold: "-1" }, /sold/);

// Percentages and several years --------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  const list = names(t.pick(1, 15)).map((n) => [n, any()]), at = t.pick(0, list.length - 1); list[at][1] = above();
  const base = Q(list[at][1]), cells = list.map(([n, x]) => [n, Q(x), share(x, base)]);
  t.check("common_size", { lines: rows("name amount", list), base: list[at][0] }, { value: cells.at(-1)[2], steps: Object.fromEntries(cells.map((c) => [c[0], c[2]])), test: (r) => whole(r, "Common size", ["line", "amount", "percent"], cells) });
}
{ const input = { lines: "A=5;B=6", base: "A " }, r = ask("common_size", input); t.holds("common_size", input, r.value === "120", "a blank after the name of the base must not matter"); }
t.refuses("common_size", { lines: "A=5;B=6", base: "C" }, /C|base/); t.refuses("common_size", { lines: "A=0;B=6", base: "A" }, /above 0/); t.refuses("common_size", { lines: "A=-3;B=6", base: "A" }, /above 0/); t.refuses("common_size", { lines: "A=5;A=6", base: "A" }, /once|twice/); t.refuses("common_size", { lines: "A=5" }, /base/);

for (let i = 0; i < N; i++) {
  const lines = names(t.pick(1, 7)), periods = Array.from({ length: t.pick(2, 7) }, (_, k) => `${2018 + k}`), cell = new Map(), list = [];
  lines.forEach((l, a) => periods.forEach((p, b) => { if (a === 0 && b === 0) cell.set(`${l}|${p}`, above()); else if ((a === 0 && b === periods.length - 1) || a === 0 || t.chance(80)) cell.set(`${l}|${p}`, a === 0 && t.chance(50) ? above() : any()); }));
  // by line, or by period: the order of both stays the same, because the first line has every period.
  for (const l of lines) for (const p of periods) if (cell.has(`${l}|${p}`)) list.push([l, p, cell.get(`${l}|${p}`)]);
  const there = lines.filter((l) => periods.some((p) => cell.has(`${l}|${p}`)));
  const v = (l, p) => (cell.has(`${l}|${p}`) ? Q(cell.get(`${l}|${p}`)) : null);
  const of_ = (x, y) => (x && y && y.sign > 0 ? x.mul(100).div(y) : null), change = (x, y) => { const z = of_(x, y); return z && z.sub(100); };
  t.check("trend_table", { amounts: rows("line period amount", list) }, { value: of_(v(lines[0], periods.at(-1)), v(lines[0], periods[0])), test: (r) => { const head = table(r, "Amounts")?.columns[0]; return first(
    () => whole(r, "Amounts", [head, ...periods], there.map((l) => [l, ...periods.map((p) => v(l, p))])),
    () => whole(r, "Change in percent", [head, ...periods], there.map((l) => [l, ...periods.map((p, k) => (k ? change(v(l, p), v(l, periods[k - 1])) : null))])),
    () => whole(r, "Trend", [head, ...periods], there.map((l) => [l, ...periods.map((p) => of_(v(l, p), v(l, periods[0])))]))); } });
}
t.refuses("trend_table", { amounts: "A=1=5;A=1=6;A=2=5" }, /twice|one amount|once|two amounts/); t.refuses("trend_table", { amounts: "A=1=0;A=2=6" }, /above 0/); t.refuses("trend_table", { amounts: "A=1=5;B=1=5;B=2=6" }, /last|A/); t.refuses("trend_table", { amounts: "" }, /amounts/); t.refuses("trend_table", { amounts: "A=1=x" }, /number|amount/);

// Earlier years put right (IAS 8) ---------------------------------------------------------------------------------------

function checkRestate(list, before, pct, way) {
  const net = (x) => { x = Q(x ?? 0); return x.sub(rounded(x.percent(Q(pct ?? 0)), way)); };
  let all = net(before), last = all; const out = [];
  for (const [p, profit, equity, c] of list) { last = all; const e = net(c); all = all.add(e); out.push([p, Q(profit), e, Q(profit).add(e), Q(equity), all, Q(equity).add(all)]); }
  return t.check("restate_earlier", { periods: rows("period profit equity correction", list), before, percent: pct, round: way }, { value: last, exact: way !== "none", lines: false, test: (r) => typed(r) || whole(r, "Restated", ["period", "profit reported", "effect on profit", "profit restated", "equity reported", "effect on equity", "equity restated"], out) });
}
for (let i = 0; i < N; i++) checkRestate(t.list(1, 8, (k) => [`${2015 + k}`, any(), any(), ...(t.chance(70) ? [any()] : [])]), maybe(any), maybe(percent), how());
// IAS 8, implementation guidance, example 1 (Beta): stock of 6 500 too high at the end of 20X1, tax 30%. The profit of 20X1 goes from
// 14 000 to 9 450 and retained earnings from 34 000 to 29 450; the profit of 20X2 is 16 800, and retained earnings end at 46 250.
{ const r = checkRestate([["20X1", "14000", "34000", "-6500"], ["20X2", "12250", "46250", "6500"]], undefined, "30"), rows_ = r && table(r, "Restated").rows;
  if (r) t.holds("restate_earlier", {}, r.value === "-4550.00" || r.value === "-4550", "IAS 8 has 4550");
  if (r) t.holds("restate_earlier", {}, [[0, 3, 9450], [0, 6, 29450], [1, 3, 16800], [1, 6, 46250]].every(([a, b, x]) => close(rows_[a][b], Q(x))), `IAS 8 has other numbers: ${rows_}`); }
t.refuses("restate_earlier", { periods: "" }, /periods/); t.refuses("restate_earlier", { periods: "A=1=2;A=1=2" }, /once|twice/); t.refuses("restate_earlier", { periods: "A=1=2", percent: "101" }, /percent|100/); t.refuses("restate_earlier", { periods: "A=1=2", percent: "-1" }, /percent|0/); t.refuses("restate_earlier", { periods: Array.from({ length: 101 }, (_, i) => `P${i}=1=1`).join(";") }, /100/);

// Segments (IFRS 8) ---------------------------------------------------------------------------------------------------

function checkSegments(list) {
  const n = list.map(([name, ...x]) => [name, ...x.map((v) => Q(v))]), out = sum(n.map((s) => s[1])), sales = out.add(sum(n.map((s) => s[2]))), gains = sum(n.filter((s) => s[3].sign > 0).map((s) => s[3])), losses = sum(n.filter((s) => s[3].sign < 0).map((s) => s[3].neg())), assets = sum(n.map((s) => s[4]));
  const big = (x) => x && x.cmp(10) >= 0;
  const cells = n.map(([name, o, i, p, a]) => { const x = [share(o.add(i), sales), share(p.abs(), gains.max(losses)), share(a, assets)]; return [name, ...x, x.some(big) ? "yes" : "no"]; });
  const told = sum(n.filter((_, k) => cells[k][4] === "yes").map((s) => s[1]));
  if (out.sign === 0) return t.refuses("segment_report", { segments: rows("name outside inside profit assets", list) }, /outside|sales/);
  const value = told.mul(100).div(out);
  return t.check("segment_report", { segments: rows("name outside inside profit assets", list) }, { value, test: (r) => first(
    () => whole(r, "Segments", ["segment", "sales in percent", "profit in percent", "assets in percent", "report"], cells),
    () => (/75/.test((r.answer.steps ?? []).map((s) => s.note).join(" ")) === (value.cmp(75) < 0) || value.cmp(75) >= 0 ? "" : "there is no note about the 75%")) });
}
for (let i = 0; i < N; i++) {
  const small = t.chance(50), x = () => (small ? `${t.pick(0, 20)}` : plus());
  checkSegments(names(t.pick(1, 14)).map((n) => [n, x(), x(), t.chance(30) ? `-${x()}`.replace(/^-0$/, "0") : x(), x()]));
}
// 20 segments that are all below 10%, and one of exactly 10%.
checkSegments(Array.from({ length: 20 }, (_, i) => [`S${i}`, "5", "0", "5", "5"])); checkSegments([["Ten", "10", "0", "0", "0"], ...Array.from({ length: 10 }, (_, i) => [`S${i}`, "9", "0", "1", "1"])]);
checkSegments([["A", "1", "0", "0", "0"], ["B", "1", "0", "0", "0"]]);
t.refuses("segment_report", { segments: "A=1=0=1=1;A=1=0=1=1" }, /once|twice/); t.refuses("segment_report", { segments: "A=-1=0=1=1" }, /0/); t.refuses("segment_report", { segments: "A=1=0=1=-1" }, /0/); t.refuses("segment_report", { segments: "A=1=-2=1=1" }, /0/); t.refuses("segment_report", { segments: "" }, /segments/); t.refuses("segment_report", { segments: Array.from({ length: 201 }, (_, i) => `S${i}=1=0=1=1`).join(";") }, /200/);

// Part of the year (IAS 34) --------------------------------------------------------------------------------------------

function checkInterim(list, pct, paid, way) {
  const sign = (g) => (g === "income" ? 1 : -1), made = list.map(([n, g, to, e]) => [n, Q(to).sub(Q(e ?? 0)).mul(sign(g)), Q(to).mul(sign(g))]), part = sum(made.map((r) => r[1])), date = sum(made.map((r) => r[2]));
  const tax = rounded(date.percent(pct), way), old = paid !== undefined ? Q(paid) : rounded(date.sub(part).percent(pct), way), mine = tax.sub(old), value = part.sub(mine);
  return t.check("interim_report", { lines: rows("name group to_date earlier", list), percent: pct, earlier_tax: paid, round: way }, { value, exact: way !== "none", lines: false, test: (r) => typed(r) || whole(r, "Part of the year", ["line", "this part", "year to date"], [...made, ["profit before tax", part, date], ["tax", mine.neg(), tax.neg()], ["profit after tax", value, date.sub(tax)]]) });
}
for (let i = 0; i < N; i++) checkInterim(names(t.pick(1, 8)).map((n) => [n, t.one(["income", "expense"]), plus(), ...(t.chance(70) ? [plus()] : [])]), percent(), maybe(any), how());
t.refuses("interim_report", { lines: "", percent: "25" }, /lines/); t.refuses("interim_report", { lines: "A=income=5", percent: "100.5" }, /percent|100/); t.refuses("interim_report", { lines: "A=income=5" }, /percent/); t.refuses("interim_report", { lines: "A=tax=5", percent: "5" }, /group|one of/);

// A stopped business (IFRS 5) -------------------------------------------------------------------------------------------

function checkStopped(list, gain, tax) {
  const sign = (g) => (g === "income" ? 1 : -1), made = list.map(([n, g, a, s]) => { const x = Q(a).mul(sign(g)), y = Q(s ?? 0).mul(sign(g)); return [n, g, x, y, x.sub(y)]; });
  const add = (k, ...g) => sum(made.filter((r) => g.includes(r[1])).map((r) => r[k])), net = Q(gain ?? 0).sub(Q(tax ?? 0));
  const before = [2, 3, 4].map((k) => add(k, "income", "expense")), after = [2, 3, 4].map((k) => add(k, "income", "expense", "tax")), one = after[1].add(net);
  return t.check("discontinued_part", { lines: rows("name group total stopped", list), gain, gain_tax: tax }, { value: one, exact: true, test: (r) => first(
    () => { const sale = table(r, "With and without the stopped business")?.rows.some((z) => z[0] === "gain of the sale after tax");
      if (net.sign && !sale) return "the gain of the sale has no row";
      return whole(r, "With and without the stopped business", ["line", "whole company", "stopped", "going on"], [...made.map((m) => [m[0], ...m.slice(2)]), ["profit before tax", ...before], ["profit after tax", ...after], ...(sale ? [["gain of the sale after tax", net, net, null]] : []), ["stopped business", null, one, one], ["profit for the year", after[0].add(net), null, after[2].add(one)]], true); },
    () => (after[2].add(one).eq(after[0].add(net)) ? "" : "the two ways differ")) });
}
for (let i = 0; i < N; i++) checkStopped(names(t.pick(1, 8)).map((n) => [n, t.one(["income", "income", "expense", "tax"]), plus(), ...(t.chance(70) ? [any()] : [])]), maybe(any), maybe(any));
t.refuses("discontinued_part", { lines: "" }, /lines/); t.refuses("discontinued_part", { lines: "A=cost=5" }, /group|one of/); t.refuses("discontinued_part", { lines: "A=income=5", gain: TWENTY });

// Fund flow ------------------------------------------------------------------------------------------------------------

const FUND = ["add-back", "take-off", "source", "use"];
function checkFund(profit, list, accounts) {
  const made = accounts.map(([n, g, b, a]) => [n, Q(b), Q(a), g === "asset" ? Q(a).sub(b) : Q(b).sub(a)]), side = (k) => sum(accounts.map(([, g, ...x]) => (g === "asset" ? Q(x[k]) : Q(x[k]).neg())));
  const was = side(0), is = side(1), change = is.sub(was), funds = Q(profit).add(of(list, "add-back")).sub(of(list, "take-off")), net = funds.add(of(list, "source")).sub(of(list, "use"));
  const steps = { "working capital before": was, "working capital now": is, "change in working capital": change, "funds from operations": funds, "sources less uses": net, difference: net.sub(change) };
  const signed = (g) => list.filter((l) => l.group === g).map((l) => [l.name, ["take-off", "use"].includes(g) ? Q(l.amount).neg() : Q(l.amount)]);
  return t.check("fund_flow", { profit, lines: three(list), balances: rows("name group before now", accounts) }, { value: change, exact: true, steps, test: (r) => first(
    () => whole(r, "Working capital", ["account", "before", "now", "effect"], [...made, ["working capital", was, is, change]], true),
    () => whole(r, "Funds from operations", ["line", "amount"], [["profit", Q(profit)], ...signed("add-back"), ...signed("take-off"), ["funds from operations", funds]], true),
    () => whole(r, "Sources and uses", ["line", "amount"], [["funds from operations", funds], ...signed("source"), ...signed("use"), ["sources less uses", net]], true)) });
}
for (let i = 0; i < N; i++) {
  const label = names(20), list = label.slice(0, t.pick(1, 10)).map((n) => { const g = t.one(FUND); return line(n, plus(), g); }), acc = Array.from({ length: t.pick(1, 8) }, (_, k) => [`Account ${k}`, t.one(["asset", "liability"]), plus(), plus()]), profit = any();
  checkFund(profit, list, acc);
}
for (const g of FUND) t.refuses("fund_flow", { profit: "5", lines: `A=-5=${g}`, balances: "B=asset=1=2" }, /below 0.*group/);
for (const g of ["asset", "liability"]) { t.refuses("fund_flow", { profit: "5", lines: "A=5=source", balances: `B=${g}=-1=2` }, /below 0.*other group/); t.refuses("fund_flow", { profit: "5", lines: "A=5=source", balances: `B=${g}=1=-2` }, /below 0.*other group/); }
checkFund("-5", [line("A", "0", "source")], [["B", "asset", "0", "0"]]);
t.refuses("fund_flow", { profit: "5", lines: "A=5=source", balances: "" }, /balances|from 1 to 1000/); t.refuses("fund_flow", { lines: "A=5=source", balances: "A=asset=1=2" }, /profit/); t.refuses("fund_flow", { profit: "5", lines: "A=5=gift", balances: "A=asset=1=2" }, /group|one of/); t.refuses("fund_flow", { profit: "5", lines: "A=5=source", balances: "A=asset=1" }, /now/);

// Value added -----------------------------------------------------------------------------------------------------------

const MADE = ["sales", "income", "bought", "depreciation"], GOT = ["employees", "government", "lenders", "owners", "kept"];
function checkValueAdded(list, by) {
  const gross = of(list, "sales", "income").sub(of(list, "bought")), value = by === "gross" ? gross : gross.sub(of(list, "depreciation")), got = [...list.filter((l) => GOT.includes(l.group) || (by === "gross" && l.group === "depreciation"))], given = sum(got.map((l) => Q(l.amount)));
  return t.check("value_added_statement", { lines: three(list), by }, { value, exact: true, steps: { difference: value.sub(given) }, test: (r) => first(
    () => { const tb = table(r, "Who got it"); if (!tb) return "no table"; if (tb.columns.join("|") !== "line|amount|percent") return `the columns are ${tb.columns}`; if (tb.rows.length !== got.length + 1) return `${tb.rows.length} rows, not ${got.length + 1}`;
      for (const [n, x] of [...got.map((l) => [l.name, Q(l.amount)]), ["total", given]]) { const row = tb.rows.find((z) => z[0] === n), p = share(x, value); if (!row) return `no row ${n}`; if (!close(row[1], x) || (p ? !close(row[2], p) : (row[2] ?? "") !== "")) return `${row}, not ${x}, ${p}`; } return ""; },
    () => whole(r, "Value added", ["line", "amount"], [...list.filter((l) => MADE.includes(l.group) && (l.group !== "depreciation" || by === "net")).map((l) => [l.name, ["bought", "depreciation"].includes(l.group) ? Q(l.amount).neg() : Q(l.amount)]), ["gross value added", gross], ...(by === "net" ? [["net value added", value]] : [])], true)) });
}
for (let i = 0; i < N; i++) {
  const n = t.pick(1, 10), label = names(n + 2), list = label.slice(0, n).map((x) => { const g = t.one([...MADE, ...GOT]); return line(x, g === "kept" ? any() : plus(), g); });
  list.push(line(label[n], above(), "sales"));
  if (t.chance(50)) list.push(line(label[n + 1], of(list, "sales", "income").sub(of(list, "bought", ...GOT, "depreciation")).text(), "kept")); // all of it is shared out
  checkValueAdded(list, t.one(["gross", "net"]));
}
for (const g of [...MADE, ...GOT].filter((x) => x !== "kept")) t.refuses("value_added_statement", { lines: `A=50=sales;B=-5=${g}`, by: t.one(["gross", "net"]) }, /below 0/);
checkValueAdded([line("A", "50", "sales"), line("B", "60", "employees"), line("C", "-10", "kept")], "net");
t.refuses("value_added_statement", { lines: "", by: "net" }, /lines/); t.refuses("value_added_statement", { lines: "A=5=sales" }, /by/); t.refuses("value_added_statement", { lines: "A=5=sales", by: "half" }, /by|one of/); t.refuses("value_added_statement", { lines: "A=5=gift", by: "net" }, /group|one of/);

// A trader -------------------------------------------------------------------------------------------------------------

const DEBIT = ["opening-stock", "purchases", "sales-returns", "direct", "expense", "drawings", "fixed-asset", "current-asset"], CREDIT = ["purchase-returns", "sales", "income", "capital", "loan", "liability"], PUT = { unpaid: -1, prepaid: 1, "income-due": 1, "income-early": -1, depreciation: -1, doubtful: -1 };
function checkTrader(list, closing, put) {
  const g = (...x) => of(list, ...x), p = (...x) => of(put, ...x);
  const sold = g("opening-stock").add(g("purchases")).sub(g("purchase-returns")).add(g("direct")).sub(closing), gross = g("sales").sub(g("sales-returns")).sub(sold);
  const net = sum([gross, g("income"), g("expense").neg(), ...put.map((a) => Q(a.amount).mul(PUT[a.group]))]);
  const assets = g("fixed-asset", "current-asset").sub(p("depreciation", "doubtful")).add(closing).add(p("prepaid", "income-due")), end = g("capital").add(net).sub(g("drawings")), against = end.add(g("loan", "liability")).add(p("unpaid", "income-early"));
  const want = { "cost of goods sold": sold, "gross profit": gross, "net profit": net, "total assets": assets, "capital at the end": end, "capital and liabilities": against };
  const at = (sign, ...groups) => list.filter((l) => groups.includes(l.group)).map((l) => [l.name, Q(l.amount).mul(sign)]), later = (sign, ...groups) => put.filter((l) => groups.includes(l.group)).map((l) => [l.name, Q(l.amount).mul(sign)]);
  const books = {
    "Trading account": [...at(1, "sales", "purchase-returns"), ...at(-1, "sales-returns", "opening-stock", "purchases", "direct"), ["closing stock", Q(closing)], ["cost of goods sold", sold.neg()], ["gross profit", gross]],
    "Profit and loss": [["gross profit", gross], ...at(1, "income"), ...at(-1, "expense"), ...put.map((a) => [a.name, Q(a.amount).mul(PUT[a.group])]), ["net profit", net]],
    "Balance sheet": [...at(1, "fixed-asset", "current-asset", "capital", "loan", "liability"), ...at(-1, "drawings"), ["closing stock", Q(closing)], ...later(-1, "depreciation", "doubtful"), ...later(1, "prepaid", "income-due", "unpaid", "income-early"), ["total assets", assets], ["net profit", net], ["capital at the end", end], ["capital and liabilities", against]] };
  return t.check("trader_accounts", { trial: three(list), closing_stock: closing, adjustments: put.length ? three(put) : undefined }, { value: net, exact: true, steps: want, test: (r) => first(
    () => (assets.eq(against) ? "" : "the proof itself does not balance"),
    () => first(...Object.entries(books).map(([name, wanted]) => () => whole(r, name, ["line", "amount"], wanted, true)))) });
}
for (let i = 0; i < N; i++) {
  const list = some([...DEBIT, ...CREDIT], any, 18), off = of(list, ...DEBIT).sub(of(list, ...CREDIT));
  list.push(line("Own money", off.text(), "capital"));
  checkTrader(list, plus(), t.chance(70) ? some(Object.keys(PUT), plus, 7).map((a) => ({ ...a, name: `${a.name} later` })) : []);
}
for (const g of Object.keys(PUT)) t.refuses("trader_accounts", { trial: "A=5=sales;B=5=purchases", closing_stock: "1", adjustments: `X=-5=${g}` }, /below 0/);
t.refuses("trader_accounts", { trial: "A=5=sales;B=4=purchases", closing_stock: "0" }, /credit|debit|add up/i); t.refuses("trader_accounts", { trial: "A=5=sales;B=5=purchases" }, /closing_stock/); t.refuses("trader_accounts", { trial: "A=5=sales;B=5=purchases", closing_stock: "-1" }, /closing_stock|0/); t.refuses("trader_accounts", { trial: "A=5=sales;B=5=purchases", closing_stock: "1", adjustments: "X=5=gift" }, /group|one of/);

// Parts, and what they share ----------------------------------------------------------------------------------------

/** Cut off, and the units left over one by one to the part that lost most, the first one of equals. */
function cutUp(amount, weights, places) {
  const unit = Q(1n, 10n ** BigInt(places)), all = sum(weights), exact = weights.map((w) => amount.mul(w).div(all)), out = exact.map((x) => x.round(places, "down")), given = weights.map(() => false);
  for (let left = amount.sub(sum(out)); left.sign > 0; left = left.sub(unit)) { let best = -1; for (let k = 0; k < out.length; k++) if (!given[k] && (best < 0 || exact[k].sub(exact[k].round(places, "down")).gt(exact[best].sub(exact[best].round(places, "down"))))) best = k; given[best] = true; out[best] = out[best].add(unit); }
  return out;
}
for (let i = 0; i < N; i++) {
  const by = t.one([undefined, "sales", "key", "equal"]), places = t.one([undefined, 0, 2, 3, 6]), way = by ?? "sales", label = names(t.pick(1, 12)), same = t.chance(20) ? `${t.pick(1, 99999)}.25` : null;
  const short = (x) => (i % 3 ? Q(x).round(4, "down").text() : Q(x).text()), list = label.map((n, k) => [n, same ? short(same) : way === "sales" ? (k ? short(plus()) : `${t.pick(1, 9999)}`) : any(), any(), ...(way === "key" ? [k ? short(plus()) : `${t.pick(1, 99)}`] : [])]);
  const shared = t.chance(85) ? Q(plus()).round(Math.min(places ?? 2, 8), "down").text() : undefined;
  const parts = cutUp(Q(shared ?? 0), list.map((l) => Q(way === "sales" ? l[1] : way === "key" ? l[3] : 1)), places ?? 2);
  const made = list.map(([n, s, c], k) => { const before = Q(s).sub(c), p = before.sub(parts[k]); return [n, Q(s), Q(c), before, parts[k], p, share(p, s)]; }), all = [1, 2, 3, 4, 5].map((k) => sum(made.map((m) => m[k])));
  t.check("profit_by_part", { parts: rows("name sales costs key", list), shared, by, places }, { value: all[4], exact: true, test: (r) => (whole(r, "Profit by part", ["part", "sales", "own costs", "before shared costs", "shared costs", "profit", "profit in percent"], [...made, ["total", ...all, share(all[4], all[0])]])) });
}
{ // the products of the shared costs and the sales have more than 28 digits
  const sales = ["498552031.4428981672", "3"].map((x) => Q(x)), parts = cutUp(Q("1000000.123456"), sales, 6);
  t.check("profit_by_part", { parts: "A=498552031.4428981672=0;B=3=0", shared: "1000000.123456", places: "6" }, { value: sum(sales).sub("1000000.123456"), exact: true, cells: { "Profit by part / A / shared costs": parts[0], "Profit by part / B / shared costs": parts[1] } });
}
t.refuses("profit_by_part", { parts: "" }, /parts/); t.refuses("profit_by_part", { parts: "A=-5=1;B=10=1", shared: "5" }, /sales|0/); t.refuses("profit_by_part", { parts: "A=5=1", shared: "5.005" }, /decimal|shared/); t.refuses("profit_by_part", { parts: "A=5=1", shared: "-5" }, /shared|0/); t.refuses("profit_by_part", { parts: "A=5=1", shared: "5", by: "key" }, /key/); t.refuses("profit_by_part", { parts: "A=0=1;B=0=1", shared: "5" }, /0/); t.refuses("profit_by_part", { parts: "A=5=1", places: "11" }, /places|10/);

// A period against others ------------------------------------------------------------------------------------------------

function checkPeriods(list, on, firstMonth) {
  const m = (d) => { const [y, x] = d.split("-").map(Number); return y * 12 + x - 1; }, now = m(on), f = (firstMonth ?? 1) - 1;
  const yearAt = now - ((((now - f) % 12) + 12) % 12), quarterAt = yearAt + Math.floor((now - yearAt) / 3) * 3;
  const between = (from, to) => { let all = O; for (const [d, a] of list) { const x = m(d); if (x >= from && x <= to) all = all.add(a); } return all; };
  const against = (x, y) => [y, x.sub(y), share(x.sub(y), y)];
  const row = (from, before) => { const x = between(from, now); return [x, ...(before === null ? [null, null, null] : against(x, between(before, before + now - from))), ...against(x, between(from - 12, now - 12))]; };
  const want = [["month", ...row(now, now - 1)], ["quarter to date", ...row(quarterAt, quarterAt - 3)], ["year to date", ...row(yearAt, null)]];
  return t.check("compare_periods", { amounts: list.map(([d, a]) => `${d}=${a}`).join(" "), on, first_month: firstMonth }, { value: want[2][1], exact: true, test: (r) => whole(r, "Comparison", ["period", "now", "before", "change", "change in percent", "a year ago", "change in a year", "change in a year in percent"], want) });
}
for (let i = 0; i < N; i++) { const on = t.date("2019-01-01", "2026-12-31"), y = Number(on.slice(0, 4)); checkPeriods(t.list(1, 40, () => [t.date(`${y - 2}-01-01`, `${y + 1}-12-31`), any()]), on, t.one([undefined, 1, 4, 7, 10, t.pick(1, 12)])); }
// The last day of a month, a leap day, and the first and the last day of the year.
checkPeriods([["2024-02-29", "10"], ["2023-02-28", "4"], ["2024-01-31", "3"], ["2024-03-01", "1000"]], "2024-02-01"); checkPeriods([["2024-12-31", "10"], ["2025-01-01", "7"], ["2024-01-01", "5"], ["2023-12-31", "3"]], "2025-01-31"); checkPeriods([["2025-04-01", "0"], ["2024-04-30", "6"]], "2025-04-30", 4);
t.refuses("compare_periods", { amounts: "", on: "2024-01-01" }, /amounts/); t.refuses("compare_periods", { amounts: "2024-01-01=5" }, /on/); t.refuses("compare_periods", { amounts: "2024-01-01=5", on: "2024-01-01", first_month: "13" }, /first_month|12/); t.refuses("compare_periods", { amounts: "2024-01-01=5", on: "2024-01-01", first_month: "0" }, /first_month|1/);

// Funds of a town -----------------------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  const funds = names(t.pick(1, 6)), opening = funds.map((f) => [f, any()]), list = names(t.pick(1, 15)).map((n) => { const g = t.one(["revenue", "revenue", "spending", "borrowing"]); return [n, t.one(funds), g, plus()]; });
  if (funds.length > 1 && t.chance(60)) { const a = above(), [x, y] = [funds[0], funds.at(-1)]; list.push(["Moved out", x, "transfer", `-${a}`], ["Moved in", y, "transfer", a]); }
  const at = (g) => funds.map((f) => sum(list.filter((l) => l[1] === f && l[2] === g).map((l) => Q(l[3])))), start = opening.map((o) => Q(o[1])), r = at("revenue"), s = at("spending").map((x) => x.neg()), tr = at("transfer"), b = at("borrowing"), plus2 = (...x) => funds.map((_, k) => sum(x.map((y) => y[k])));
  const row = (n, x) => [n, ...x, sum(x)], end = plus2(start, r, s, tr, b);
  t.check("government_funds", { opening: rows("fund amount", opening), lines: rows("name fund group amount", list) }, { value: sum(end), exact: true, test: (x) => { const head = table(x, "Funds")?.columns[0]; return first(
    () => whole(x, "Funds", [head, ...funds, "total"], [row("revenue", r), row("spending", s), row("revenue less spending", plus2(r, s)), row("transfers", tr), row("borrowing", b), row("change", plus2(r, s, tr, b)), row("at the start", start), row("at the end", end)]),
    () => { const order = ["revenue", "spending", "transfer", "borrowing"]; return whole(x, "Lines", ["line", "fund", "amount"], order.flatMap((o) => list.filter((l) => l[2] === o)).map(([n, f, g, a]) => [n, f, g === "spending" ? Q(a).neg() : Q(a)])); },
    () => { const notes = `${x.steps}`; for (let k = 0; k < funds.length; k++) if (end[k].sign < 0 && !notes.includes(funds[k])) return `no note names ${funds[k]}, which ends at ${end[k]}`; return ""; }); } });
}
for (const g of ["revenue", "spending", "borrowing"]) t.refuses("government_funds", { opening: "A=5", lines: `X=A=${g}=-5` }, /below 0/);
t.refuses("government_funds", { opening: "A=5;A=6", lines: "X=A=revenue=5" }, /once|twice/); t.refuses("government_funds", { opening: "A=5", lines: "X=B=revenue=5" }, /B/); t.refuses("government_funds", { opening: "A=5;B=5", lines: "X=A=transfer=5" }, /transfer/i); t.refuses("government_funds", { opening: "", lines: "X=A=revenue=5" }, /opening|from 1 to 50/); t.refuses("government_funds", { opening: "A=5", lines: "X=A=gift=5" }, /group|one of/); t.refuses("government_funds", { opening: Array.from({ length: 51 }, (_, i) => `F${i}=1`).join(";"), lines: "X=F1=revenue=5" }, /50/);

t.end();
