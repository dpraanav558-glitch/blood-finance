// Claim: the stock of goods, its cost and its tables are right for every method, what came in is what went out and what is
// left, in quantity and in money, and what cannot be right is refused.
//
// How the right values are worked out, from the descriptions, IAS 2 and the textbooks alone, with exact fractions:
//   first in, first out   a queue. Small whole quantities are single pieces in a row, each with its own price; others are lots
//   last in, first out    the same as a stack
//   moving average        row by row: the value that is there and its quantity
//   places and batches    every lot knows its place, its batch, its first day and the row in which it came
//   missing goods         a queue of gaps beside the queue of goods
//   shares                cut off, and the units left over given out one after the other
//
//   node proof/stock.mjs 7          other cases
//   node proof/stock.mjs --spoil    changes some replies on purpose, and must find all of these
import { proof, Q, sum, ask, day, dayText } from "./kit.mjs";
import * as fine from "./calculator.mjs";

const t = proof("stock");
const O = Q(0), N = 120;

// What the cases need ------------------------------------------------------------------------------------------------

const WORDS = ["Goods", "Lamps and wires", "R&D", "सामान", "Milk (old)", "Müller", "No. 5/a", "50% part"];
const names = (n) => Array.from({ length: n }, (_, i) => `${t.one(WORDS)} ${i + 1}`);
function rows(columns, list) {
  const heads = columns.split(" "), way = t.pick(1, 3), word = (c) => (c === undefined || c === null ? "" : String(c));
  if (way === 1) return list.map((r) => r.map(word).join("=")).join(";");
  if (way === 2) return list.map((r) => r.map((c) => (c === undefined ? null : word(c))));
  return list.map((r) => Object.fromEntries(r.map((c, i) => [heads[i], c]).filter(([, c]) => c !== undefined).map(([h, c]) => [h, word(c)])));
}
const plain = (x) => String(x ?? "").replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
const isNumber = (x) => /^-?\d+(\.\d+)?$/.test(plain(x));
let slack = Q(11n, 10n ** 16n); // how far a cell may be off: the last one of 15 decimals
const close = (given, want) => { if (!isNumber(given)) return false; const off = Q(plain(given)).sub(want).abs(); return off.cmp(slack) <= 0 || off.cmp(Q(want).abs().div(10n ** 20n)) <= 0; };
const table = (reply, name) => (reply.answer?.tables ?? []).find((x) => x.name === name);
const sameCell = (given, right) => (right === null ? (given ?? "") === "" : typeof right === "string" ? (given ?? "") === right : close(given, right));
function whole(reply, name, columns, want, anyOrder) {
  const tb = table(reply, name);
  if (!tb) return `there is no table "${name}" (${(reply.answer?.tables ?? []).map((x) => x.name).join(", ")})`;
  if (tb.columns.join("|") !== columns.join("|")) return `"${name}" has the columns ${tb.columns.join("|")}, not ${columns.join("|")}`;
  if (tb.rows.length !== want.length) return `"${name}" has ${tb.rows.length} rows, not ${want.length}: ${tb.rows.map((r) => r.join("/")).join(", ")} against ${want.map((r) => r.join("/")).join(", ")}`;
  const given = [...tb.rows];
  for (let i = 0; i < want.length; i++) {
    if (anyOrder) { const at = given.findIndex((r) => r.every((c, k) => sameCell(c, want[i][k]))); if (at < 0) return `"${name}" has no row ${want[i].join("/")}, but ${given.map((r) => r.join("/")).join(", ")}`; given.splice(at, 1); continue; }
    for (let k = 0; k < columns.length; k++) if (!sameCell(given[i][k], want[i][k])) return `"${name}", row ${i + 1} (${want[i][0]}), ${columns[k]}: ${given[i][k]}, not ${want[i][k]}`;
  }
  return "";
}
/** The ratios of a table to their last decimal, also where the amounts beside them are not rounded. */
const sharp = (reply, name, want, columns) => { const tb = table(reply, name); for (let i = 0; i < want.length; i++) for (const k of columns) { const given = tb.rows[i][k], right = want[i][k]; if (right ? !isNumber(given) || Q(plain(given)).sub(right).abs().cmp(Q(11n, 10n ** 16n)) > 0 : (given ?? "") !== "") return `"${name}", row ${i + 1}, ${tb.columns[k]}: ${given}, not ${right}`; } return ""; };
const first = (...checks) => { for (const c of checks) { const why = c(); if (why) return why; } return ""; };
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
const ways = { 2: [2, "half-up"], "0 up": [0, "up"], "2 down": [2, "down"], "2 half even": [2, "half-even"], "2 half down": [2, "half-down"], none: null, "0": [0, "half-up"], "3": [3, "half-up"] };
const how = () => t.one([undefined, undefined, ...Object.keys(ways)]);
const rounded = (x, way) => (ways[way ?? "2"] ? Q(x).round(...ways[way ?? "2"]) : Q(x));
const share = (part, all) => (Q(all).sign > 0 ? Q(part).mul(100).div(all) : null);
const maybe = (make) => (t.chance(60) ? make() : undefined);
const percent = () => t.one(["0", "25", "30", "100", "18.5", t.decimal(0, 100, 2)]);
const money = () => t.one([() => "0", () => `${t.pick(1, 99999)}`, () => t.decimal(0, 100000, 2), () => t.decimal(0, 90, t.pick(3, 8)), () => `${t.pick(1, 999)}0000`])();
const price = () => t.one([() => "0", () => `${t.pick(1, 500)}`, () => `${t.pick(1, 20)}`, () => t.decimal(0, 1000, 2), () => t.decimal(0, 9, 4), () => `${t.pick(1, 90)}000`])();
const moreThan0 = (make) => { for (;;) { const x = make(); if (Q(x).sign > 0) return x; } };
const COLUMNS = "date kind quantity price";
/** Random moves of one product: [date, kind, quantity, price]. Never more out than there is. */
function moves(most = 14, sell = false) {
  const small = t.chance(50), list = []; let on = day("2024-01-01") + t.pick(0, 400), have = O;
  const amount = () => (small ? `${t.pick(1, 30)}` : moreThan0(() => t.one([() => `${t.pick(1, 5000)}`, () => t.decimal(0, 900, 2), () => t.decimal(0, 50, 5)])()));
  for (let n = t.pick(1, most); n > 0; n--) {
    on += t.pick(0, 2) ? t.pick(0, 25) : 0;
    if (have.sign === 0 || t.chance(50)) { const q = amount(); have = have.add(q); list.push([dayText(on), "in", q, price()]); }
    else { let q = t.chance(25) ? have.text() : amount(); if (Q(q).gt(have)) q = have.text(); have = have.sub(q); list.push([dayText(on), "out", q, ...(sell ? [price()] : t.chance(10) ? ["77"] : [])]); }
  }
  return list;
}

// The methods ---------------------------------------------------------------------------------------------------------

/** Takes `q` goods from a list of lots [{ q, p, ... }], from its start or its end, and gives the lots that were taken. */
function take(lots, q, end) {
  const out = [];
  while (q.sign > 0) { const k = end ? lots.length - 1 : 0, lot = lots[k]; if (!lot) throw new Error("not enough"); const n = lot.q.min(q); out.push({ ...lot, q: n }); lot.q = lot.q.sub(n); q = q.sub(n); if (lot.q.sign === 0) lots.splice(k, 1); }
  return out;
}
const worth = (lots) => sum(lots.map((l) => l.q.mul(l.p)));
/** One method, row by row: what each row costs, what is left in quantity and in value, and the lots at the end. Nothing is rounded. */
function run(list, by) {
  const out = []; let came = O, went = O, cameQ = O, wentQ = O;
  const pieces = by !== "average" && list.length < 100 && list.every((r) => /^\d+$/.test(r[2]) && Number(r[2]) <= 30);
  let row = [], lots = [], quantity = O, value = O;
  for (const [date, kind, q_, p_] of list) {
    const q = Q(q_), p = Q(kind === "in" ? p_ : 0); let cost;
    if (kind === "in") {
      cost = q.mul(p); came = came.add(cost); cameQ = cameQ.add(q);
      if (pieces) for (let k = 0; k < Number(q_); k++) row.push({ date, p }); else lots.push({ date, q, p });
      quantity = quantity.add(q); value = value.add(cost);
    } else {
      if (by === "average") cost = q.eq(quantity) ? value : value.mul(q).div(quantity);
      else if (pieces) { const n = Number(q_); cost = sum((by === "fifo" ? row.splice(0, n) : row.splice(row.length - n, n)).map((x) => x.p)); }
      else cost = worth(take(lots, q, by === "lifo"));
      went = went.add(cost); wentQ = wentQ.add(q); quantity = quantity.sub(q); value = value.sub(cost);
    }
    out.push({ date, kind, q, p: kind === "in" ? p : null, cost, left: quantity, value });
  }
  if (pieces) for (const one of row) { const last = lots.at(-1); if (last && last.date === one.date && last.p.eq(one.p)) last.q = last.q.add(1); else lots.push({ date: one.date, q: Q(1), p: one.p }); }
  return { rows: out, came, went, cameQ, wentQ, quantity, value, lots };
}
/** Lots that came on the same day at the same price may stand in one row or in two. */
const together = (lots) => { const out = []; for (const l of lots) { const last = out.find((x) => x.date === l.date && x.p.eq(l.p)); if (last) last.q = last.q.add(l.q); else out.push({ ...l }); } return out; };
function leftTable(reply, lots, way) {
  const tb = table(reply, "Left"); if (!tb) return 'no table "Left"';
  if (tb.columns.join("|") !== "date|quantity|price|value") return `"Left" has the columns ${tb.columns}`;
  let before = ""; for (const r of tb.rows) { if (r[0] < before) return '"Left" is not in the order of the days'; before = r[0]; if (!close(r[3], rounded(Q(plain(r[1])).mul(plain(r[2])), way))) return `"Left": ${r}`; }
  const given = together(tb.rows.map((r) => ({ date: r[0], q: Q(plain(r[1])), p: Q(plain(r[2])) }))), want = together(lots);
  return given.length === want.length && want.every((w) => given.some((g) => g.date === w.date && g.p.eq(w.p) && g.q.eq(w.q))) ? "" : `"Left" has ${tb.rows.map((r) => r.join("/"))}, not ${want.map((w) => [w.date, w.q, w.p].join("/"))}`;
}
const MOVES = ["date", "kind", "quantity", "price", "cost", "quantity left", "value left"];
function checkMethod(name, list, when, way) {
  const by = { stock_fifo: "fifo", stock_average: "average", stock_lifo: "lifo" }[name], r = run(list, by);
  let { value, lots } = r, average = r.quantity.sign ? r.value.div(r.quantity) : null;
  let cells = r.rows.map((x) => [x.date, x.kind, x.q, x.p, rounded(x.cost, way), x.left, rounded(x.value, way)]);
  if (by === "average") { let q = O, v = O, a = O; for (const x of r.rows) { if (x.kind === "in") { q = q.add(x.q); v = v.add(x.cost); a = v.div(q); } else { q = q.sub(x.q); v = q.sign ? v.sub(x.cost) : O; } } average = a; }
  if (when === "period") {
    if (by === "average") { average = r.came.div(r.cameQ); value = average.mul(r.quantity); cells = r.rows.map((x) => [x.date, x.kind, x.q, x.p, rounded(x.kind === "in" ? x.cost : x.q.mul(average), way), x.left, "?"]); }
    else { lots = []; let need = r.quantity; for (const x of r.rows) if (x.kind === "in" && need.sign > 0) { const n = x.q.min(need); lots.push({ date: x.date, q: n, p: x.p }); need = need.sub(n); } value = worth(lots); cells = r.rows.map((x) => [x.date, x.kind, x.q, x.p, x.kind === "in" ? rounded(x.cost, way) : null, x.left, null]); }
  }
  const a = rounded(r.came, way), b = rounded(value, way);
  const steps = { "came in": a, left: b, "cost of sales": a.sub(b) }; if (average) steps["average cost"] = average; if (by !== "average") delete steps["average cost"];
  const reply = t.check(name, { moves: rows(COLUMNS, list), when, round: way }, { value: b, exact: way !== "none", steps, lines: false, test: (x) => first(
    () => typed(x),
    () => { const tb = table(x, "Moves"); if (cells[0][6] === "?" && tb) cells = cells.map((c, k) => [...c.slice(0, 6), (tb.rows[k]?.[6] ?? "") === "" ? null : rounded(c[5].mul(average), way)]); return whole(x, "Moves", MOVES, cells); },
    () => whole(x, "Totals", [table(x, "Totals")?.columns[0], "quantity", "cost"], [["came in", r.cameQ, a], ["went out", r.wentQ, a.sub(b)], ["left", r.quantity, b]]),
    () => (by === "average" ? "" : leftTable(x, lots, way))) });
  return reply && { reply, came: a, left: b };
}
for (let i = 0; i < N; i++) {
  const list = moves(), way = how();
  const f = checkMethod("stock_fifo", list, undefined, way), a = checkMethod("stock_average", list, "moving", way), p = checkMethod("stock_average", list, "period", way), l = checkMethod("stock_lifo", list, "moving", way); checkMethod("stock_lifo", list, "period", way);
  // The single price of all goods makes all methods the same.
  const flat = moves().map((m) => (m[1] === "in" ? [m[0], m[1], m[2], "7.25"] : m)), same = [["stock_fifo"], ["stock_average", "moving"], ["stock_average", "period"], ["stock_lifo", "moving"], ["stock_lifo", "period"]].map(([n, when]) => ask(n, { moves: rows(COLUMNS, flat), when }).value);
  t.holds("stock_fifo", { flat }, same.every((v) => v === same[0]), `one price, and five values: ${same}`);
  if (f && a && p && l) t.holds("stock_average", { list }, [f, a, p, l].every((x) => x.came.eq(f.came)), "what came in is not the same by all methods");
  // All goods go out: nothing is left, and everything is in the cost of sales.
  const have = run(list, "fifo").quantity; if (have.sign > 0) { const n = t.one(["stock_fifo", "stock_average", "stock_lifo"]); checkMethod(n, [...list, [list.at(-1)[0], "out", have.text()]], n === "stock_fifo" ? undefined : "moving", way); }
}
// Kieso, Weygandt, Warfield, Intermediate Accounting, chapter on inventories (Call-Mart): 27 100, 26 700, 26 340, 26 300 and 25 600.
{ const m = [["2024-03-02", "in", "2000", "4"], ["2024-03-15", "in", "6000", "4.4"], ["2024-03-19", "out", "4000"], ["2024-03-30", "in", "2000", "4.75"]];
  for (const [n, when, right] of [["stock_fifo", undefined, 27100], ["stock_average", "moving", 26700], ["stock_average", "period", 26340], ["stock_lifo", "moving", 26300], ["stock_lifo", "period", 25600]]) { const r = checkMethod(n, m, when); if (r) t.holds(n, { m, when }, r.left.eq(right), `the book has ${right}`); } }
checkMethod("stock_fifo", [["2024-01-01", "in", "10000000000", "10000000"]]); checkMethod("stock_average", [["2024-01-01", "in", "0.0000000001", "10000000000"]], "moving", "none"); checkMethod("stock_average", [["2024-01-01", "in", "3", "3.335"], ["2024-01-01", "in", "3", "3.335"], ["2024-01-01", "out", "1"]], "moving", "2 half even");
// Many digits, and as many rows as there may be.
for (const q of ["1234567890.1234567891", "12345.1234567891"]) checkMethod("stock_fifo", [["2024-01-01", "in", q, q], ["2024-01-02", "out", "3.3"]]);
{ const long = Array.from({ length: 1000 }, (_, i) => (i < 700 ? ["2024-01-01", "in", `${i + 1}.25`, `${i % 90}.37`] : ["2024-02-01", "out", `${i - 699}.5`]));
  checkMethod("stock_fifo", long); checkMethod("stock_lifo", long, "moving"); checkMethod("stock_lifo", long, "period"); checkMethod("stock_average", long, "moving"); checkMethod("stock_average", long, "period"); }
for (const way of Object.keys(ways)) checkMethod("stock_average", [["2024-01-01", "in", "1", "10"], ["2024-01-02", "in", "2", "10.0075"], ["2024-01-03", "out", "1"], ["2024-01-04", "out", "1"]], "moving", way);
const MOVE = [["stock_fifo", {}], ["stock_average", { when: "moving" }], ["stock_average", { when: "period" }], ["stock_lifo", { when: "moving" }], ["stock_lifo", { when: "period" }], ["stock_method_effect", { sales: "5", when: "moving" }], ["stock_method_effect", { sales: "5", when: "period" }], ["gross_profit_by_sale", { by: "fifo" }], ["stock_age", { on: "2024-02-01" }]];
const A = "2024-01-01", B = "2024-01-02";
for (const [name, more] of MOVE) {
  const say = (moves_, why) => t.refuses(name, { moves: moves_, ...more }, why);
  say(`${A}=in=5=1;${B}=out=6=1`, /2024-01-02|2 Jan|more|only/); say(`${A}=out=1=1;${A}=in=5=1`, /more|only|there/); say(`${B}=in=5=1;${A}=in=5=1`, /date|day|before|order/); say(`${A}=in=0=1`, /0/); say(`${A}=in=-5=1`, /0/); say(`${A}=in=5=-1`, /0/); say(`${A}=in=5`, /price/);
  say(`${A}=lost=5=1`, /kind|one of/); say("", /moves|rows|from 1/); say(`2024-02-30=in=5=1`, /date/); say(`${A}=in=10000000001=1`, /quantity|large|above/); say(`${A}=in=1=10000000001`, /price|large|above/); say(`${A}=in=0.12345678901=1`, /decimals/); say(Array.from({ length: 1001 }, () => `${A}=in=1=1`).join(";"), /1000/);
}
t.refuses("stock_average", { moves: `${A}=in=5=1` }, /when/); t.refuses("stock_lifo", { moves: `${A}=in=5=1`, when: "yearly" }, /when|one of/); t.refuses("stock_fifo", { moves: `${A}=in=5=1`, round: "2 sideways" }, /round/);

// LIFO reserve ----------------------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  const lifo = money(), fifo = money(), before = maybe(() => (t.chance(20) ? `-${moreThan0(money)}` : money())), cost = maybe(money), pct = maybe(percent), way = how(), reserve = Q(fifo).sub(lifo), change = reserve.sub(Q(before ?? 0)), tax = rounded(reserve.percent(pct ?? 0), way);
  t.check("lifo_reserve", { lifo, fifo, before, cost, percent: pct, round: way }, { value: reserve, exact: true, lines: false, steps: { "change of the reserve": change, "cost of sales by FIFO": Q(cost ?? 0).sub(change), "tax on the reserve": tax, "equity by FIFO is higher by": reserve.sub(tax) }, test: (r) => typed(r) || whole(r, "LIFO and FIFO", [table(r, "LIFO and FIFO")?.columns[0], "LIFO", "FIFO", "difference"], [["stock", Q(lifo), Q(fifo), reserve], ["cost of sales", Q(cost ?? 0), Q(cost ?? 0).sub(change), change.neg()]]) });
}
t.refuses("lifo_reserve", { lifo: "-1", fifo: "5" }, /lifo|0/); t.refuses("lifo_reserve", { lifo: "1", fifo: "-5" }, /fifo|0/); t.refuses("lifo_reserve", { lifo: "1" }, /fifo/); t.refuses("lifo_reserve", { lifo: "1", fifo: "5", percent: "101" }, /percent|100/);

// Each thing by itself ----------------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  const list = names(t.pick(1, 12)).map((n) => [n, money(), ...(t.chance(55) ? [money()] : [])]), made = list.map(([n, c, s]) => (s === undefined ? [n, Q(c), null, null, Q(c)] : [n, Q(c), Q(s), Q(s).sub(c), null]));
  const add = (k) => sum(made.map((m) => m[k] ?? O)), left = add(4), cost = add(1).sub(left);
  t.check("stock_by_item", { items: rows("name cost sold_for", list) }, { value: left, exact: true, steps: { left, "cost of sales": cost, sales: add(2), profit: add(2).sub(cost) }, test: (r) => whole(r, "Items", ["item", "cost", "sold for", "profit", "left"], [...made, ["total", add(1), add(2), add(3), left]]) });
}
t.refuses("stock_by_item", { items: "A=5;A=6" }, /once|twice|two/); t.refuses("stock_by_item", { items: "A=-5" }, /0/); t.refuses("stock_by_item", { items: "A=5=-6" }, /0/); t.refuses("stock_by_item", { items: "" }, /items|things|from 1/); t.refuses("stock_by_item", { items: "A" }, /cost/);

// The stock of a shop --------------------------------------------------------------------------------------------------------

function checkRetail(x, by, way) {
  const g = Object.fromEntries(["cost", "retail", "sales", "opening_cost", "opening_retail", "markups", "markdowns"].map((k) => [k, Q(x[k] ?? 0)]));
  const bought = g.retail.add(g.markups).sub(g.markdowns), all = g.opening_retail.add(bought), end = all.sub(g.sales), total = g.opening_cost.add(g.cost);
  if (end.sign < 0) return t.refuses("stock_retail", { ...x, by, round: way });
  // Nothing was bought this year: what is there can only be from the opening stock, whatever its prices are now.
  const none = by === "fifo" && g.cost.sign === 0 && g.retail.sign === 0;
  const under = { average: all, conventional: all.add(g.markdowns), fifo: none ? all : bought }[by];
  if (under.sign <= 0 || (by === "fifo" && !none && end.gt(bought) && g.opening_retail.sign === 0)) return null;
  const part = (by === "fifo" && !none ? g.cost : total).div(under), old = by === "fifo" && !none && end.gt(bought);
  const stock = rounded(old ? g.cost.add(end.sub(bought).mul(g.opening_cost).div(g.opening_retail)) : end.mul(part), way);
  return t.check("stock_retail", { ...x, by, round: way }, { value: stock, exact: way !== "none", lines: false, test: (r) => typed(r) || whole(r, "Stock", [table(r, "Stock")?.columns[0], "amount"], [["stock at sale prices", end], ["stock at cost", stock], ["cost of sales", total.sub(stock)]]), steps: { "stock at sale prices": end, "share of cost": part.mul(100), "stock at cost": stock, "cost of sales": total.sub(stock) } });
}
for (let i = 0; i < 2 * N; i++) {
  const big = () => t.one([() => `${t.pick(1, 900)}00`, () => t.decimal(1, 90000, 2)])(), some = (x) => t.decimal(0, Math.max(1, Math.floor(Number(x) / 5)), 2);
  const retail = big(), x = { retail, cost: t.chance(90) ? Q(retail).mul(t.pick(20, 95)).div(100).round(2).text() : money() };
  if (t.chance(75)) { x.opening_retail = big(); x.opening_cost = Q(x.opening_retail).mul(t.pick(20, 95)).div(100).round(2).text(); }
  if (t.chance(60)) x.markups = some(retail); if (t.chance(60)) x.markdowns = some(retail);
  const all = Q(retail).add(x.opening_retail ?? 0).add(x.markups ?? 0).sub(x.markdowns ?? 0);
  x.sales = all.mul(t.one([0, 10, 50, 80, 95, 100, 100, 104])).div(100).round(2, "down").text();
  checkRetail(x, t.one(["average", "conventional", "fifo"]), how());
  if (i % 6 === 0 && x.opening_retail && Q(x.opening_retail).add(x.markups ?? 0).sub(x.markdowns ?? 0).sign > 0) { // a year in which nothing was bought
    const there = Q(x.opening_retail).add(x.markups ?? 0).sub(x.markdowns ?? 0);
    checkRetail({ ...x, retail: "0", cost: "0", sales: there.mul(t.one([0, 30, 100])).div(100).round(2, "down").text() }, "fifo", how());
  }
}
{ // the whole opening stock is still there, at its cost
  checkRetail({ cost: "0", retail: "0", sales: "0", opening_cost: "5", opening_retail: "10" }, "fifo", "2");
}
t.refuses("stock_retail", { cost: "-1", retail: "5", sales: "1", by: "average" }, /cost|0/); t.refuses("stock_retail", { cost: "1", retail: "5", sales: "6", by: "average" }, /0|sales|more/); t.refuses("stock_retail", { cost: "1", retail: "5", sales: "1" }, /by/); t.refuses("stock_retail", { cost: "1", retail: "5", sales: "1", markdowns: "-1", by: "fifo" }, /markdowns|0/); t.refuses("stock_retail", { cost: "1", retail: "0", sales: "0", by: "average" });

// Cost or what it will bring (IAS 2) -----------------------------------------------------------------------------------------

function checkLower(list, by, way) {
  const made = list.map(([n, q, c, p, s, g]) => { const net = Q(p).sub(Q(s ?? 0)).max(0); return { n, g, cost: rounded(Q(q).mul(c), way), brings: rounded(Q(q).mul(net), way) }; });
  const key = (m) => (by === "group" ? m.g : by === "all" ? "all" : m), keys = [...new Set(made.map(key))];
  const cells = keys.map((k) => { const mine = made.filter((m) => key(m) === k), c = sum(mine.map((m) => m.cost)), b = sum(mine.map((m) => m.brings)), v = c.min(b); return [by === "group" ? k : by === "all" ? "all stock" : k.n, c, b, v, c.sub(v)]; }), all = [1, 2, 3, 4].map((k) => sum(cells.map((c) => c[k])));
  return t.check("stock_lower_value", { items: rows("name quantity cost price selling group", list), by, round: way }, { value: all[2], exact: way !== "none", lines: false, steps: { cost: all[0], "write-down": all[3], value: all[2] }, test: (r) => first(() => typed(r), () => { const head = table(r, "Stock")?.columns[0]; return /item|group|stock/.test(head) ? whole(r, "Stock", [head, "cost", "will bring", "value", "write-down"], [...cells, ["total", ...all]]) : `the first column is ${head}`; }) });
}
for (let i = 0; i < N; i++) {
  const groups = ["Food", "Tools", "Toys"], list = names(t.pick(1, 10)).map((n) => { const c = price(), p = t.chance(50) ? price() : Q(c).mul(t.pick(50, 150)).div(100).round(4).text(); return [n, t.one(["0", `${t.pick(1, 900)}`, t.decimal(0, 90, 3)]), c, p, t.chance(60) ? price() : t.chance(50) ? "0" : undefined, t.one(groups)]; }), way = how();
  const made = Object.fromEntries([undefined, "item", "group", "all"].map((by) => [by, checkLower(list, by, way)]));
  if (made.item && made.group && made.all) t.holds("stock_lower_value", { list }, Q(made.item.value).cmp(made.group.value) <= 0 && Q(made.group.value).cmp(made.all.value) <= 0 && (!made.undefined || made.undefined.value === made.item.value), "by item must be the lowest, and everything together the highest");
}
t.refuses("stock_lower_value", { items: "A=1=2=3", by: "group" }, /group/); t.refuses("stock_lower_value", { items: "A=-1=2=3" }, /0/); t.refuses("stock_lower_value", { items: "A=1=-2=3" }, /0/); t.refuses("stock_lower_value", { items: "A=1=2=-3" }, /0/); t.refuses("stock_lower_value", { items: "A=1=2=3=-4" }, /0/); t.refuses("stock_lower_value", { items: "" }, /items|goods|from 1/); t.refuses("stock_lower_value", { items: "A=1=2" }, /price/);

// What the method does to the profit -------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  const list = moves(), when = t.one(["moving", "period"]), way = how(), sales = money(), expenses = maybe(money), pct = maybe(percent), other = maybe(money), debts = maybe(() => moreThan0(money));
  const left = (name) => { const r = run(list, { stock_fifo: "fifo", stock_average: "average", stock_lifo: "lifo" }[name]); if (when === "moving" || name === "stock_fifo") return r.value; if (name === "stock_average") return r.came.div(r.cameQ).mul(r.quantity); let need = r.quantity, v = O; for (const x of r.rows) if (x.kind === "in") { const n = x.q.min(need); v = v.add(n.mul(x.p)); need = need.sub(n); } return v; };
  const came = rounded(run(list, "fifo").came, way);
  const cells = [["FIFO", "stock_fifo"], ["average", "stock_average"], ["LIFO", "stock_lifo"]].map(([label, n]) => {
    const stock = rounded(left(n), way), cost = came.sub(stock), gross = Q(sales).sub(cost), profit = gross.sub(Q(expenses ?? 0)), tax = profit.sign > 0 ? rounded(profit.percent(pct ?? 0), way) : O;
    return [label, stock, cost, gross, share(gross, sales), tax, profit.sub(tax), stock.sign ? cost.div(stock) : null, other !== undefined && debts !== undefined ? Q(other).add(stock).div(debts) : null]; });
  // Money that is not rounded has 15 decimals too, and a ratio of two such amounts is less sharp.
  slack = way === "none" ? Q(1n, 10n ** 13n) : Q(11n, 10n ** 16n);
  t.check("stock_method_effect", { moves: rows(COLUMNS, list), sales, when, expenses, percent: pct, other_assets: other, liabilities: debts, round: way }, { value: cells[0][6].sub(cells[2][6]), exact: way !== "none", lines: false, test: (r) => first(() => typed(r), () => whole(r, "Methods", [table(r, "Methods")?.columns[0], "stock left", "cost of sales", "gross profit", "gross margin in percent", "tax", "profit after tax", "stock turned over", "current ratio"], cells), () => sharp(r, "Methods", cells, [4, 7, 8])) });
  slack = Q(11n, 10n ** 16n);
}
t.refuses("stock_method_effect", { moves: `${A}=in=5=1`, sales: "-1", when: "moving" }, /sales|0/); t.refuses("stock_method_effect", { moves: `${A}=in=5=1`, sales: "1", when: "moving", other_assets: "5", liabilities: "0" }, /liabilities|0/); t.refuses("stock_method_effect", { moves: `${A}=in=5=1`, when: "moving" }, /sales/); t.refuses("stock_method_effect", { moves: `${A}=in=5=1`, sales: "1", when: "moving", percent: "-3" }, /percent|0/);

// Counting -----------------------------------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  const much = () => t.one(["0", `${t.pick(1, 900)}`, t.decimal(0, 500, 3)]), list = names(t.pick(1, 12)).map((n) => { const b = much(); return [n, b, t.chance(40) ? b : much(), price()]; }), way = how();
  const made = list.map(([n, b, c, p]) => [n, Q(b), Q(c), Q(c).sub(b), Q(p), rounded(Q(c).sub(b).mul(p), way)]), v = made.map((m) => m[5]), up = sum(v.filter((x) => x.sign > 0)), down = sum(v.filter((x) => x.sign < 0));
  t.check("stock_count", { items: rows("name books counted cost", list), round: way }, { value: up.add(down), exact: way !== "none", lines: false, steps: { "too much": up, missing: down, difference: up.add(down), books: sum(made.map((m) => rounded(m[1].mul(m[4]), way))), "items that fit": Q(made.filter((m) => m[3].sign === 0).length).mul(100).div(made.length) }, test: (r) => first(() => typed(r), () => whole(r, "Count", ["item", "books", "counted", "difference", "cost", "value"], [...made, ["total", null, null, null, null, up.add(down)]])) });
}
t.refuses("stock_count", { items: "A=-1=2=3" }, /0/); t.refuses("stock_count", { items: "A=1=-2=3" }, /0/); t.refuses("stock_count", { items: "A=1=2=-3" }, /0/); t.refuses("stock_count", { items: "" }, /items|goods|from 1/); t.refuses("stock_count", { items: "A=1=2" }, /cost/);

// All products of a month ----------------------------------------------------------------------------------------------------------

const SUMMARY = ["item", "opening quantity", "opening value", "in quantity", "in value", "out quantity", "out value", "closing quantity", "closing value"];
for (let i = 0; i < N; i++) {
  const label = names(t.pick(1, 5)), each = label.map(() => moves(10)), list = [], left = each.map((m) => [...m]);
  while (left.some((m) => m.length)) { const k = t.pick(0, left.length - 1); if (left[k].length) list.push([label[k], ...left[k].shift()]); }
  const days = list.map((r) => r[1]).sort(), from = t.chance(70) ? t.one(days) : t.date(days[0], days.at(-1)), to = dayText(t.pick(day(from), day(days.at(-1)) + 5)), by = t.one(["fifo", "average", "lifo"]), way = how();
  const cells = [...new Set(list.map((r) => r[0]))].map((n) => {
    const mine = each[label.indexOf(n)], a = run(mine.filter((m) => m[0] < from), by), b = run(mine.filter((m) => m[0] <= to), by), inside = mine.filter((m) => m[0] >= from && m[0] <= to), q = (k) => sum(inside.filter((m) => m[1] === k).map((m) => Q(m[2])));
    const open = rounded(a.value, way), came = rounded(sum(inside.filter((m) => m[1] === "in").map((m) => Q(m[2]).mul(m[3]))), way), close_ = rounded(b.value, way);
    return [n, a.quantity, open, q("in"), came, q("out"), open.add(came).sub(close_), b.quantity, close_]; });
  const add = (k) => sum(cells.map((c) => c[k]));
  t.check("stock_summary", { moves: rows("item date kind quantity price", list), from, to, by, round: way }, { value: add(8), exact: way !== "none", lines: false, test: (r) => first(() => typed(r), () => whole(r, "Summary", SUMMARY, [...cells, ["total", null, add(2), null, add(4), null, add(6), null, add(8)]])) });
}
const S = (m, more) => ({ moves: m, from: A, to: "2024-01-31", by: "fifo", ...more });
t.refuses("stock_summary", S(`X=${A}=in=5=1;X=${B}=out=6`), /X|more|only/); t.refuses("stock_summary", S(`X=${B}=in=5=1;X=${A}=in=5=1`), /date|day|before|order/); t.refuses("stock_summary", S(`X=${A}=in=5=1`, { to: "2023-12-31" }), /from|to|before|after/); t.refuses("stock_summary", S("")); t.refuses("stock_summary", S(`X=${A}=in=5=1`, { by: "hifo" }), /by|one of/); t.refuses("stock_summary", S(`X=${A}=in=5`), /price/); t.refuses("stock_summary", S(`X=${A}=in=5=1`, { from: undefined }), /from/);

// Shares that add up ------------------------------------------------------------------------------------------------------------------

/** Cut off, and the units left over one by one to the part that lost most, the first one of equals. */
function cutUp(amount, weights, places) {
  const unit = Q(1n, 10n ** BigInt(places)), all = sum(weights), exact = weights.map((w) => amount.mul(w).div(all)), out = exact.map((x) => x.round(places, "down")), given = weights.map(() => false), lost = exact.map((x, k) => x.sub(out[k]));
  for (let left = amount.sub(sum(out)); left.sign > 0; left = left.sub(unit)) { let best = -1; for (let k = 0; k < out.length; k++) if (!given[k] && (best < 0 || lost[k].gt(lost[best]))) best = k; given[best] = true; out[best] = out[best].add(unit); }
  return out;
}
for (let i = 0; i < N; i++) {
  const places = t.one([undefined, 0, 2, 3, 6]), fit = (x) => Q(x).round(places ?? 2, "down").text(), same = t.chance(25) ? [`${t.pick(1, 50)}`, fit(`${t.pick(1, 999)}`), `${t.pick(1, 99)}`] : null;
  const list = names(t.pick(1, 10)).map((n, k) => [n, ...(same ?? [moreThan0(() => t.one([`${t.pick(1, 900)}`, t.decimal(0, 90, 3)])), k ? fit(money()) : fit(`${t.pick(1, 9999)}`), k ? price() : `${t.pick(1, 99)}`])]);
  const costs = Array.from({ length: t.pick(1, 5) }, (_, k) => [`${t.one(["Freight", "Duty", "Insurance"])} ${k + 1}`, fit(money()), t.one(["value", "weight", "quantity"])]), at = { quantity: 1, value: 2, weight: 3 };
  const parts = costs.map(([, a, by]) => cutUp(Q(a), list.map((l) => Q(l[at[by]])), places ?? 2)), landed = list.map((l, k) => sum([Q(l[2]), ...parts.map((p) => p[k])])), all = sum(landed), quantity = sum(list.map((l) => Q(l[1])));
  const cells = list.map((l, k) => [l[0], Q(l[1]), Q(l[2]), ...parts.map((p) => p[k]), landed[k], landed[k].div(l[1])]), total = (last, q) => ["total", q, sum(list.map((l) => Q(l[2]))), ...costs.map((c) => Q(c[1])), all, last];
  if (!costs.some((c) => c[2] === "weight") && t.chance(50)) for (const l of list) l.length = 3;
  t.check("landed_cost", { items: rows("name quantity amount weight", list), costs: rows("name amount by", costs), places }, { value: all, exact: true, test: (r) => { const row = table(r, "Landed cost")?.rows.at(-1) ?? []; return whole(r, "Landed cost", ["item", "quantity", "amount", ...costs.map((c) => c[0]), "landed cost", "for one"], [...cells, total((row.at(-1) ?? "") === "" ? null : all.div(quantity), (row[1] ?? "") === "" ? null : quantity)]); } });
}
const L = (items, costs, places) => ({ items, costs, places });
t.refuses("landed_cost", L("A=1=5", "F=5=weight"), /weight/); t.refuses("landed_cost", L("A=0=5", "F=5=value"), /0/); t.refuses("landed_cost", L("A=1=5.005", "F=5=value"), /decimal|places/); t.refuses("landed_cost", L("A=1=5", "F=5.005=value"), /decimal|places/); t.refuses("landed_cost", L("A=1=0", "F=5=value"), /0|value/); t.refuses("landed_cost", L("A=1=5", "F=5=value;F=6=value"), /once|twice|two/); t.refuses("landed_cost", L("A=1=-5", "F=5=value"), /0/); t.refuses("landed_cost", L("A=1=5", "F=-5=value"), /0/); t.refuses("landed_cost", L("A=1=5", "F=5=size"), /by|one of/); t.refuses("landed_cost", L("A=1=5", "F=5=value", 11), /places|10/); t.refuses("landed_cost", L("", "F=5=value")); t.refuses("landed_cost", L("A=1=5", Array.from({ length: 21 }, (_, i) => `F${i}=5=value`).join(";")), /20/);

// Places and batches -------------------------------------------------------------------------------------------------------------------

function warehouse(list, by, way) {
  const lots = [], cells = [], came = new Map(); let bad = false; // a lot: { item, place, batch, date, row, q, p }
  const here = (item, place) => lots.filter((l) => l.item === item && l.place === place && l.q.sign > 0);
  const level = (item, place) => { const l = here(item, place), q = sum(l.map((x) => x.q)); if (q.sign) { const a = worth(l).div(q); for (const x of l) x.p = a; } };
  list.forEach(([date, kind, item, place, quantity, p, to, batch], row) => {
    const q = Q(quantity); let cost = O;
    if (kind === "in") { lots.push({ item, place, batch: batch ?? "", date, row, q, p: Q(p) }); cost = q.mul(p); came.set(item, [...(came.get(item) ?? [O, O]).map((x, k) => x.add(k ? cost : q))]); if (by === "average") level(item, place); }
    else {
      const mine = here(item, place).filter((l) => !batch || l.batch === batch).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.row - b.row)); let need = q;
      if (sum(mine.map((l) => l.q)).lt(q)) { bad = true; return; }
      for (const l of mine) { if (need.sign === 0) break; const n = l.q.min(need); l.q = l.q.sub(n); need = need.sub(n); cost = cost.add(n.mul(l.p)); if (kind === "move") lots.push({ ...l, place: to, q: n }); }
      if (kind === "move" && by === "average") level(item, to);
    }
    cells.push([date, kind, item, place, to ?? "", batch ?? "", q, rounded(cost, way), sum(here(item, place).map((l) => l.q))]);
  });
  if (bad) return null;
  const left = lots.filter((l) => l.q.sign > 0), group = (key) => { const m = new Map(); for (const l of left) { const k = JSON.stringify(key(l)); m.set(k, [...(m.get(k) ?? []), l]); } return [...m].map(([k, v]) => [JSON.parse(k), v]); };
  const batches = group((l) => [l.item, l.place, l.batch]).map(([k, v]) => [...k, sum(v.map((l) => l.q)), rounded(worth(v), way)]);
  const some = (n, test) => { const rows_ = batches.filter(test); return [sum(rows_.map((b) => b[3])), sum(rows_.map((b) => b[4]))]; };
  const places = [...new Set(batches.map((b) => JSON.stringify(b.slice(0, 2))))].map((k) => { const [a, b] = JSON.parse(k); return [a, b, ...some(0, (x) => x[0] === a && x[1] === b)]; });
  const products = [...came].map(([item, [, v]]) => { const [q, value] = some(0, (x) => x[0] === item), a = rounded(v, way); return [item, a, a.sub(value), q, value]; });
  return { cells, batches, places, products, value: sum(batches.map((b) => b[4])) };
}
function checkLedger(list, by, way) {
  const w = warehouse(list, by, way), input = { moves: rows("date kind item place quantity price to batch", list), by, round: way };
  if (!w) return t.refuses("stock_ledger", input, /more|only|there|enough/);
  return t.check("stock_ledger", input, { value: w.value, exact: way !== "none", lines: false, test: (r) => first(
    () => typed(r), () => whole(r, "Moves", ["date", "kind", "item", "place", "to", "batch", "quantity", "cost", "left in place"], w.cells),
    () => whole(r, "Batches", ["item", "place", "batch", "quantity", "value"], w.batches, true), () => whole(r, "Places", ["item", "place", "quantity", "value"], w.places, true),
    () => whole(r, "Products", ["item", "came in", "went out", "quantity left", "value left"], w.products, true)) });
}
for (let i = 0; i < 2 * N; i++) {
  const items = names(t.pick(1, 3)), places = ["Pune", "Mumbai", "Shop 3"].slice(0, t.pick(1, 3)), codes = [undefined, "B1", "B2", "C/7"], list = [], have = new Map(), small = t.chance(50); let on = day("2024-05-01");
  const key = (a, b, c) => `${a}|${b}|${c ?? ""}`, add = (a, b, c, q) => have.set(key(a, b, c), (have.get(key(a, b, c)) ?? O).add(q)), many = () => (small ? `${t.pick(1, 20)}` : moreThan0(() => t.decimal(0, 300, 3)));
  for (let n = t.pick(1, 22); n > 0; n--) {
    on += t.pick(0, 3); const date = dayText(on), item = t.one(items), place = t.one(places), there = [...have].filter(([k, q]) => k.startsWith(`${item}|${place}|`) && q.sign > 0);
    if (!there.length || t.chance(40)) { const batch = t.chance(50) ? t.one(codes) : undefined, q = many(); add(item, place, batch, q); list.push([date, "in", item, place, q, price(), undefined, batch]); continue; }
    const kind = places.length > 1 && t.chance(50) ? "move" : "out", to = kind === "move" ? t.one(places.filter((p) => p !== place)) : undefined;
    // With a batch the proof knows what is there; without one it follows the oldest goods, so it asks the warehouse itself.
    const named = t.chance(40) ? there.find(([k]) => k.split("|")[2] !== "") : undefined, batch = named ? named[0].split("|")[2] : undefined, room = named ? named[1] : sum(there.map((x) => x[1]));
    let q = t.chance(25) ? room : Q(many()).min(room); if (t.chance(1)) q = room.add(1);
    const next = [...list, [date, kind, item, place, q.text(), undefined, to, batch]]; if (!warehouse(next, "fifo")) { checkLedger(next, "fifo"); continue; }
    list.push(next.at(-1)); have.clear(); for (const b of warehouse(list, "fifo", "none").batches) add(b[0], b[1], b[2], b[3]);
  }
  const way = how(), by = t.one(["fifo", "average"]), r = checkLedger(list, by, way);
  // In one place without batches it is the same as the single functions.
  if (r && i % 3 === 0) { const m = moves(), one = ask("stock_ledger", { moves: m.map(([d, k, q, p]) => [d, k, "X", "Y", q, k === "in" ? p : ""].join("=")).join(";"), by, round: way }), two = ask(by === "fifo" ? "stock_fifo" : "stock_average", { moves: rows(COLUMNS, m), when: by === "fifo" ? undefined : "moving", round: way }); t.holds("stock_ledger", { m, by }, one.ok && two.ok && Q(one.value).eq(two.value), `${one.value ?? one.error}, and ${two.value ?? two.error} by the single function`); }
}
const G = (moves_, by = "fifo") => ({ moves: moves_, by });
for (const [round, want] of [["2", "0.00"], ["0", "0"], ["none", "0"]]) { const input = { moves: `${A}=in=X=P=5=2;${B}=out=X=P=5`, by: "fifo", round }, r = ask("stock_ledger", input); t.holds("stock_ledger", input, r.value === want, `an empty store is ${r.value}, and ${want} has the decimals that were asked for`); }
t.refuses("stock_ledger", G(`${A}=in=X=P=5=1;${B}=out=X=R=1`), /X|R|more|only/); t.refuses("stock_ledger", G(`${A}=in=X=P=5=1==B1;${B}=out=X=P=1===B2`), /B2/); t.refuses("stock_ledger", G(`${A}=in=X=P=5=1;${B}=move=X=P=1`), /to/); t.refuses("stock_ledger", G(`${A}=in=X=P=5`), /price/); t.refuses("stock_ledger", G(`${B}=in=X=P=5=1;${A}=in=X=P=5=1`), /date|day|before|order/); t.refuses("stock_ledger", G(`${A}=in=X=P=0=1`), /0/); t.refuses("stock_ledger", G("")); t.refuses("stock_ledger", G(`${A}=in=X=P=5=1;${B}=move=X=P=1==P`), /P to P/); t.refuses("stock_ledger", G(`${A}=in=X=P=5=1`, "lifo"), /by|one of/);

// Goods that are not there ---------------------------------------------------------------------------------------------------------------

function checkShort(list, way) {
  const goods = [], gaps = []; let last = O, quantity = O, most = O, cost = O, came = O;
  const cells = list.map(([date, kind, q_, p_]) => {
    const q = Q(q_); let here = O, fix = null, left = q;
    if (kind === "in") {
      const p = Q(p_); here = q.mul(p); came = came.add(here); last = p; fix = O;
      while (left.sign > 0 && gaps.length) { const g = gaps[0], n = g.q.min(left); fix = fix.add(n.mul(p.sub(g.p))); g.q = g.q.sub(n); left = left.sub(n); if (g.q.sign === 0) gaps.shift(); }
      if (left.sign > 0) goods.push({ q: left, p }); quantity = quantity.add(q); cost = cost.add(fix);
    } else {
      const there = sum(goods.map((g) => g.q)).min(q); here = worth(take(goods, there)); const miss = q.sub(there);
      if (miss.sign > 0) { gaps.push({ q: miss, p: last }); here = here.add(miss.mul(last)); } quantity = quantity.sub(q); cost = cost.add(here); most = most.max(quantity.neg());
    }
    return [date, kind, q, kind === "in" ? Q(p_) : null, rounded(here, way), fix, quantity]; });
  const value = worth(goods).sub(worth(gaps));
  if (!came.eq(cost.add(value))) throw new Error("the proof itself does not add up");
  return t.check("stock_short", { moves: rows(COLUMNS, list), round: way }, { value: most, exact: true, lines: false, steps: { "largest gap": most, "quantity left": quantity, "cost of sales": rounded(cost, way), "value left": rounded(value, way) }, test: (r) => first(() => typed(r), () => { const tb = table(r, "Moves"); const want = cells.map((c, k) => { const given = tb?.rows[k]?.[5] ?? ""; return [...c.slice(0, 5), given === "" && (!c[5] || c[5].sign === 0) ? null : rounded(c[5] ?? O, way), c[6]]; }); return whole(r, "Moves", ["date", "kind", "quantity", "price", "cost", "correction", "quantity left"], want); }) });
}
for (let i = 0; i < 2 * N; i++) {
  let on = day("2024-01-01"); const small = t.chance(50), many = () => (small ? `${t.pick(1, 30)}` : moreThan0(() => t.decimal(0, 900, t.pick(0, 4))));
  const list = t.list(1, 16, () => { on += t.pick(0, 9); return t.chance(45) ? [dayText(on), "in", many(), price()] : [dayText(on), "out", many(), ...(t.chance(10) ? ["77"] : [])]; }), way = how();
  checkShort(list, way);
  const enough = moves(), a = checkShort(enough, way), b = ask("stock_fifo", { moves: rows(COLUMNS, enough), round: way });
  if (a) t.holds("stock_short", { enough }, a.value === "0" && a.answer.steps.find((s) => s.name === "value left").value === b.value, `with enough goods it is first in, first out: ${b.value}`);
}
t.refuses("stock_short", { moves: "" }); t.refuses("stock_short", { moves: `${A}=in=5` }, /price/); t.refuses("stock_short", { moves: `${B}=in=5=1;${A}=out=5` }, /date|day|before|order/); t.refuses("stock_short", { moves: `${A}=out=0` }, /0/);

// How old ---------------------------------------------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  let list = moves(); const days = list.map((m) => day(m[0])), on = dayText(t.pick(days[0], days.at(-1) + t.one([0, 40, 200]))), r = run(list.filter((m) => m[0] <= on), "fifo"), way = how();
  let bands = maybe(() => t.one(["0", "10", "30 60", "0 1 2 3", "7 30 90 180 365"]));
  const input = { moves: rows(COLUMNS, list), on, bands, round: way };
  if (r.quantity.sign === 0) { t.refuses("stock_age", input, /left|nothing/); continue; }
  const ends = (bands ?? "30 60 90").split(" ").map(Number), age = (l) => day(on) - day(l.date);
  const cells = [...ends, Infinity].map((end, k) => { const from = k ? ends[k - 1] + 1 : 0, mine = r.lots.filter((l) => age(l) >= from && age(l) <= end), q = sum(mine.map((l) => l.q)); return [end === Infinity ? `over ${ends.at(-1)}` : `${from} to ${end}`, q, rounded(worth(mine), way), share(q, r.quantity)]; });
  t.check("stock_age", input, { value: sum(r.lots.map((l) => l.q.mul(age(l)))).div(r.quantity), lines: false, test: (x) => first(() => typed(x), () => { const tb = table(x, "Age"); if (tb && ends.some((e, k) => e === (k ? ends[k - 1] + 1 : 0))) for (let k = 0; k < cells.length - 1; k++) if (tb.rows[k] && /^\d+$/.test(tb.rows[k][0]) && cells[k][0] === `${tb.rows[k][0]} to ${tb.rows[k][0]}`) cells[k][0] = tb.rows[k][0]; return whole(x, "Age", ["days", "quantity", "value", "percent"], [...cells, ["total", r.quantity, sum(cells.map((c) => c[2])), Q(100)]]); }) });
}
const AGE = { moves: `${A}=in=5=1`, on: B };
t.refuses("stock_age", { ...AGE, bands: "30 30" }, /bands|larger|later/); t.refuses("stock_age", { ...AGE, bands: "60 30" }, /bands|larger|later/); t.refuses("stock_age", { ...AGE, bands: "-1 30" }, /bands|0/); t.refuses("stock_age", { ...AGE, bands: "1.5" }, /bands|whole/); t.refuses("stock_age", { ...AGE, on: "2023-12-31" }, /left|nothing|no goods/); t.refuses("stock_age", { moves: AGE.moves }, /on/); t.refuses("stock_age", { ...AGE, bands: Array.from({ length: 21 }, (_, i) => i).join(" ") }, /20/);

// Prices ------------------------------------------------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  const list = names(t.pick(1, 15)).map((_, k) => [k ? t.one(["bought", "sold"]) : "bought", moreThan0(() => t.one([`${t.pick(1, 900)}`, t.decimal(0, 900, 4)])), price()]); if (t.chance(50)) list.reverse();
  const at = (k) => { const mine = list.filter((l) => l[0] === k); return mine.length ? sum(mine.map((l) => Q(l[1]).mul(l[2]))).div(sum(mine.map((l) => Q(l[1])))) : null; }, buy = at("bought"), sell = at("sold");
  t.check("average_prices", { trades: rows("kind quantity price", list) }, { value: buy, steps: sell ? { "average selling price": sell, difference: sell.sub(buy) } : {}, test: (r) => (!sell && r.answer.steps.some((s) => /selling|difference/.test(s.name)) ? "nothing was sold, and there is a selling price" : whole(r, "Average prices", [table(r, "Average prices")?.columns[0], "quantity", "amount", "average price"], [["bought", buy], ["sold", sell]].filter((x) => x[1]).map(([k, p]) => { const q = sum(list.filter((l) => l[0] === k).map((l) => Q(l[1]))); return [k, q, q.mul(p), p]; }))) });
}
t.refuses("average_prices", { trades: "sold=5=1" }, /bought/); t.refuses("average_prices", { trades: "bought=0=1" }, /0/); t.refuses("average_prices", { trades: "bought=5=-1" }, /0/); t.refuses("average_prices", { trades: "" }); t.refuses("average_prices", { trades: "given=5=1" }, /kind|one of/);

// Each sale ----------------------------------------------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  let list = moves(14, true); if (!list.some((m) => m[1] === "out")) list = [...list, [list.at(-1)[0], "out", list[0][2], price()]];
  const by = t.one(["fifo", "average", "lifo"]), way = how(), r = run(list, by);
  const cells = r.rows.map((x, k) => [x, k]).filter(([x]) => x.kind === "out").map(([x, k]) => { const p = Q(list[k][3]), s = rounded(x.q.mul(p), way), c = rounded(x.cost, way); return [x.date, x.q, p, s, c, s.sub(c), share(s.sub(c), s)]; }), add = (k) => sum(cells.map((c) => c[k]));
  slack = way === "none" ? Q(1n, 10n ** 13n) : Q(11n, 10n ** 16n);
  t.check("gross_profit_by_sale", { moves: rows(COLUMNS, list), by, round: way }, { value: add(5), exact: way !== "none", lines: false, test: (x) => first(() => typed(x), () => { const last = table(x, "Sales")?.rows.at(-1) ?? []; return whole(x, "Sales", ["date", "quantity", "price", "sales", "cost", "profit", "margin in percent"], [...cells, ["total", (last[1] ?? "") === "" ? null : add(1), null, add(3), add(4), add(5), share(add(5), add(3))]]); }, () => sharp(x, "Sales", cells, [6])) });
  slack = Q(11n, 10n ** 16n);
}
t.refuses("gross_profit_by_sale", { moves: `${A}=in=5=1;${B}=out=5`, by: "fifo" }, /price/); t.refuses("gross_profit_by_sale", { moves: `${A}=in=5=1;${B}=out=5=2` }, /by/);

// The real cost after the month -------------------------------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  const many = () => t.one(["0", `${t.pick(1, 900)}`, t.decimal(0, 900, 3)]), standard = price(), opening = many(), received = Q(opening).sign ? many() : moreThan0(many), all = Q(opening).add(received), sold = t.one([O, all, all.mul(t.pick(1, 99)).div(100).round(4, "down")]).text(), way = how();
  const signed = () => (t.chance(40) ? `-${moreThan0(money)}` : money()), first_ = maybe(signed), list = t.chance(80) ? names(t.pick(1, 6)).map((n) => [n, signed()]) : undefined;
  const d = sum([Q(first_ ?? 0), ...(list ?? []).map((l) => Q(l[1]))]), one = d.div(all), sales = rounded(d.mul(sold).div(all), way), stock = d.sub(sales);
  const at = [rounded(Q(sold).mul(standard), way), rounded(all.sub(sold).mul(standard), way)];
  t.check("actual_costing", { standard, opening, received, sold, opening_difference: first_, differences: list && rows("name amount", list), round: way }, { value: Q(standard).add(one), lines: false, steps: { differences: d, "difference for one": one, "real cost of one": Q(standard).add(one), "difference for sales": sales, "difference for stock": stock, "cost of sales": at[0].add(sales), "stock left": at[1].add(stock) },
    test: (r) => typed(r) || whole(r, "Real cost", [table(r, "Real cost")?.columns[0], "quantity", "at the standard price", "difference", "at real cost"], [["sold", Q(sold), at[0], sales, at[0].add(sales)], ["left", all.sub(sold), at[1], stock, at[1].add(stock)], ["total", all, at[0].add(at[1]), d, at[0].add(at[1]).add(d)]]) });
}
const C = { standard: "5", opening: "1", received: "2", sold: "3" };
t.refuses("actual_costing", { ...C, sold: "4" }, /sold|more/); t.refuses("actual_costing", { ...C, opening: "0", received: "0", sold: "0" }, /0|received|opening/); t.refuses("actual_costing", { ...C, standard: "-5" }, /standard|0/); t.refuses("actual_costing", { ...C, received: "-2" }, /received|0/); t.refuses("actual_costing", { ...C, standard: undefined }, /standard/);

// The parts of the cost of sales --------------------------------------------------------------------------------------------------------------------

for (let i = 0; i < N; i++) {
  const places = t.one([undefined, 0, 2, 3, 6]), fit = (x) => Q(x).round(places ?? 2, "down").text(), list = names(t.pick(1, 8)).map((n, k) => [n, fit(money()), k ? fit(money()) : `${t.pick(1, 9999)}`]), a = t.one(["0", `${t.pick(1, 900)}`, t.decimal(0, 90, 3)]), b = moreThan0(() => t.one([`${t.pick(1, 900)}`, t.decimal(0, 90, 3)])), all = Q(a).add(b), sold = t.one([O, all, all.mul(t.pick(1, 99)).div(100).round(4, "down")]).text();
  const weights = list.map((l) => Q(l[1]).add(l[2])), total = sum(weights), cost = total.mul(sold).div(all).round(places ?? 2), parts = cutUp(cost, weights, places ?? 2);
  const cells = list.map((l, k) => [l[0], Q(l[1]), Q(l[2]), parts[k], weights[k].sub(parts[k]), share(weights[k], total)]), add = (k) => sum(cells.map((c) => c[k]));
  t.check("cost_split", { parts: rows("name opening added", list), opening_quantity: a, added_quantity: b, sold, places }, { value: cost, exact: true, lines: false, test: (r) => first(() => typed(r), () => whole(r, "Parts", ["part", "opening", "added", "cost of sales", "left", "percent"], [...cells, ["total", add(1), add(2), cost, add(4), Q(100)]])) });
}
const P = { parts: "A=5=6", opening_quantity: "1", added_quantity: "2", sold: "3" };
t.refuses("cost_split", { ...P, sold: "4" }, /sold|more/); t.refuses("cost_split", { ...P, parts: "A=5.005=6" }, /decimal|places/); t.refuses("cost_split", { ...P, parts: "A=-5=6" }, /0/); t.refuses("cost_split", { ...P, opening_quantity: "0", added_quantity: "0", sold: "0" }, /0|quantity/); t.refuses("cost_split", { ...P, parts: "" }); t.refuses("cost_split", { ...P, places: 11 }, /places|10/);

t.end();
