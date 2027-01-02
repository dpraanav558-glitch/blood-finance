// Claim: returns, prices over time, and the small functions of price, cost and percentages give the numbers of their
// definitions.
//
// How the right values are worked out:
//   values at the end     an account with interest, period by period; on dates each amount is grown by itself
//   returns               put back: the amount at the start with the return must give the amount at the end
//   Dietz                 the money that was there, added up day by day, and divided by the days
//   fees and taxes        an account of 1 that is kept year by year; the rate is the root of what is there at the end
//   indexes               each number from the prices themselves; the change of a period from the two prices
//   baskets               one good after the other, with exact fractions
//   prices in fractions   the whole and the parts are read as text, digit by digit
//   margin and markup     the two numbers are turned into price and cost, and the other two come from those
//
//   node proof/gains.mjs [seed] [--spoil]
import { proof, ask, Q, R, sum, day, dayText } from "./kit.mjs";
import { WAYS, money, paid, tableFault, examples } from "./rounding.mjs";

const t = proof("gains");
const cash = () => t.one([() => t.decimal(0.01, 100), () => t.decimal(1, 1000000), () => String(t.pick(1, 200) * 5000), () => t.decimal(1, 1000000000), () => "100"])();
const signed = (text) => (t.chance(40) && Q(text).sign ? `-${text}` : text);
const way = () => t.one(WAYS);
const maybe = (name, value, standard) => (value === standard && t.chance(50) ? {} : { [name]: value });
const rate = () => t.one([() => t.decimal(0, 20), () => "0", () => String(t.pick(1, 20)), () => t.decimal(-40, 0), () => t.decimal(0, 3, 4)])();
/** --spoil turns -100 into -100 (x 1.0001, and 0.01 more), so a loss of everything is compared as text. */
const check = (name, asked, right) => t.check(name, asked, right.value.eq(-100) ? { test: (r) => (r.value === "-100" ? "" : `the value is ${r.value}, not -100`) } : right);
/** A line of the working with this value, whatever its name is. */
const line = (x, what, off = "0.0000000001") => (reply) => (reply.answer.steps.some((s) => /^-?\d+(\.\d+)?%?$/.test(s.value) && Q(s.value.replace("%", "")).sub(x).abs().cmp(Q(off).mul(x.abs().max(1))) <= 0) ? "" : `no line has ${what}, ${x.text(12)}`);

// Values at the end ---------------------------------------------------------------------------------------------------
for (let n = 0; n < 160; n++) {
  const percent = rate(), flows = t.list(1, t.one([4, 12, 80]), () => t.one([() => signed(cash()), () => "0"])()), round = way();
  let x = Q(0); for (const f of flows) x = R.trim(x.add(x.percent(percent))).add(f);
  t.check("future_value_of_flows", { percent, flows: flows.join(" "), ...maybe("round", round, "2") }, paid(x, round));
}
for (let n = 0; n < 150; n++) {
  const percent = rate(), round = way(), start = day(t.date("2015-01-01", "2030-12-31"));
  const flows = t.list(1, 8, () => [start + t.one([0, 365, 366, 730, t.pick(0, 3000), t.pick(0, 90)]), signed(cash())]), last = Math.max(...flows.map((x) => x[0]));
  const value = sum(flows.map(([d, a]) => Q(a).mul(R.pow(Q(percent).div(100).add(1), Q(BigInt(last - d), 365n))))), list = flows.map(([d, a]) => `${dayText(d)}=${a}`).join(" ");
  const reply = t.check("future_value_on_dates", { percent, flows: list, ...maybe("round", round, "2") }, paid(value, round));
  if (n % 4 === 0 && reply) { const there = ask("value_at", { percent, flows: list, on: dayText(last), round }); t.holds("future_value_on_dates", { percent, list }, there.value === reply.value, `${reply.value}, and value_at gives ${there.value ?? there.error}`); }
}
for (const name of ["future_value_of_flows", "future_value_on_dates"]) { const flows = name === "future_value_of_flows" ? "5 6" : "2026-01-01=5 2026-02-01=6"; t.refuses(name, { percent: "-100", flows }); t.refuses(name, { percent: "5", flows: "" }); t.refuses(name, { percent: "5" }, /flows/); }

// Returns ---------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 130; n++) {
  const begin = cash(), end = t.one([cash, () => begin, () => "0", () => Q(begin).mul(Q(t.pick(50, 180), 100n)).round(2).text()])(), income = t.one([() => "0", cash, () => Q(begin).mul(Q(t.pick(0, 20), 100n)).text()])();
  const r = Q(end).add(income).div(begin).sub(1).mul(100); // begin x (1 + r) = end + income
  check("holding_return", { begin, end, ...maybe("income", income, "0") }, { value: r });
}
check("holding_return", { begin: "100", end: "90", income: "-5" }, { value: Q(-15) });
t.refuses("holding_return", { begin: "0", end: "5" }); t.refuses("holding_return", { begin: "-5", end: "5" }); t.refuses("holding_return", { begin: "5", end: "-1" });
for (let n = 0; n < 120; n++) { const cost = cash(), returned = t.one([cash, () => cost, () => "0"])(); check("return_on_investment", { cost, returned }, { value: Q(returned).mul(100).div(cost).sub(100) }); }
t.refuses("return_on_investment", { cost: "0", returned: "5" }); t.refuses("return_on_investment", { cost: "-3", returned: "5" }); t.refuses("return_on_investment", { cost: "3" }, /returned/);

for (let n = 0; n < 160; n++) {
  const by = t.one(["compound", "simple"]), year_days = t.one([365, 365, 360, 252, 366, 12]), count = year_days === 12 ? t.pick(1, 60) : t.one([1, 30, 90, year_days, t.pick(1, 400), t.pick(20, 4000)]), percent = t.one([() => t.decimal(0, 5), () => t.decimal(0, 1, 4), () => "0", () => t.decimal(-5, 0), () => t.decimal(0, 60)])();
  const asked = { percent, count, by, ...maybe("year_days", year_days, 365) };
  if (by === "simple") { t.check("yearly_from_short", asked, { value: Q(percent).div(count).mul(year_days) }); continue; }
  const big = R.ln(Q(percent).div(100).add(1)).mul(year_days).div(count);
  if (big.gt(25)) continue;
  t.check("yearly_from_short", asked, { value: R.exp(big).sub(1).mul(100), within: Q(1n, 10n ** 13n) });
}
t.check("yearly_from_short", { percent: "1", count: "1", by: "compound", year_days: "12" }, { value: Q("1.01").pow(12).sub(1).mul(100) });
for (const bad of [{ count: "0" }, { count: "36601" }, { percent: "-101" }, { year_days: "0" }, { year_days: "367" }, { by: "x" }, { count: "1.5" }]) t.refuses("yearly_from_short", { percent: "2", count: "90", by: "compound", ...bad });

for (let n = 0; n < 130; n++) {
  const first = cash(), prices = [first]; for (let k = t.pick(1, t.one([2, 10, 60])); k > 0; k--) prices.push(t.one([() => cash(), () => prices.at(-1), () => Q(prices.at(-1)).mul(Q(t.pick(80, 125), 100n)).round(2, "up").text()])());
  // e^(sum / 100) x first = last; each line too.
  const r = R.ln(Q(prices.at(-1)).div(first)).mul(100), each = t.pick(1, prices.length - 1);
  t.check("log_returns", { prices: prices.join(" ") }, { value: r, test: (reply) => { const one = R.ln(Q(prices[each]).div(prices[each - 1])).mul(100), why = line(one, `the return to price ${each + 1}`)(reply); return why && reply.answer.tables?.length ? (JSON.stringify(reply.answer.tables).includes(one.text(6).slice(0, -1)) ? "" : why) : why; } });
}
t.refuses("log_returns", { prices: "5" }); t.refuses("log_returns", { prices: "5 0" }); t.refuses("log_returns", { prices: "5 -1" }); t.refuses("log_returns", { prices: Array(5001).fill("7").join(" ") });

for (let n = 0; n < 170; n++) {
  const from = day(t.date("2020-01-01", "2028-12-31")), to = from + t.one([1, t.pick(2, 31), t.pick(28, 366), t.pick(300, 2000)]), way_ = t.one(["modified", "modified", "simple"]), begin = t.one([cash, cash, () => "0"])();
  const deposits = t.list(begin === "0" ? 1 : 0, 6, () => [t.one([from, to, t.pick(from, to), t.pick(from, to)]), begin === "0" ? cash() : t.one([() => signed(Q(begin).mul(Q(t.pick(1, 30), 100n)).round(2, "up").text()), () => "0"])()]);
  const end = begin === "0" ? t.decimal(1, 1000000) : Q(begin).mul(Q(t.pick(20, 300), 100n)).round(2).text(), asked = { begin, end, from: dayText(from), to: dayText(to), way: way_, deposits: deposits.length ? deposits.map(([d, a]) => `${dayText(d)}=${a}`).join(" ") : undefined };
  const put = sum(deposits.map((x) => Q(x[1])));
  let there = Q(0);
  if (way_ === "simple") there = Q(begin).add(Q(begin).add(put)).div(2);
  else { for (let d = from + 1; d <= to; d++) there = there.add(begin).add(sum(deposits.filter((x) => x[0] < d).map((x) => Q(x[1])))); there = there.div(to - from); }
  if (there.sign > 0 && put.abs().gt(there.mul(10000))) continue; // almost all of the money came on the last day
  if (there.sign <= 0) { t.refuses("dietz_return", asked); continue; }
  t.check("dietz_return", asked, { value: Q(end).sub(begin).sub(put).div(there).mul(100) });
}
const fund = { begin: "1000", end: "1100", from: "2026-01-01", to: "2026-04-01", way: "modified" };
t.refuses("dietz_return", { ...fund, deposits: "2025-12-31=5" }); t.refuses("dietz_return", { ...fund, deposits: "2026-04-02=5" }); t.refuses("dietz_return", { ...fund, to: "2026-01-01" }); t.refuses("dietz_return", { ...fund, to: "2025-01-01" });
t.refuses("dietz_return", { ...fund, begin: "0" }); t.refuses("dietz_return", { ...fund, begin: "-1" }); t.refuses("dietz_return", { ...fund, way: undefined }, /way/); t.refuses("dietz_return", { ...fund, deposits: "2026-01-01=-1000" });

const root = (x, years) => (x.sign === 0 ? Q(-100) : R.exp(R.ln(x).div(years)).sub(1).mul(100));
for (let n = 0; n < 160; n++) {
  const percent = rate(), fee_percent = t.one([() => t.decimal(0, 3), () => "0", () => t.decimal(0, 99)])(), entry = t.one([() => "0", () => t.decimal(0, 6), () => t.decimal(0, 90)])(), exit = t.one([() => "0", () => t.decimal(0, 6)])(), years = t.one([1, 10, t.pick(1, 40), t.pick(1, 200)]);
  let x = Q(1).sub(Q(entry).div(100));
  for (let y = 0; y < years; y++) { const grown = x.add(x.percent(percent)); x = R.trim(grown.sub(grown.percent(fee_percent))); }
  if (x.lt(Q(1n, 10n ** 18n))) continue; // 60 decimals would not be enough for the proof
  x = x.sub(x.percent(exit));
  check("return_after_fees", { percent, fee_percent, years, ...maybe("entry_percent", entry, "0"), ...maybe("exit_percent", exit, "0") }, { value: root(x, years), within: Q(1n, 10n ** 13n) });
}
for (const bad of [{ percent: "-100" }, { fee_percent: "100" }, { fee_percent: "-1" }, { years: "0" }, { years: "201" }, { entry_percent: "100" }, { exit_percent: "100" }, { entry_percent: "-1" }]) t.refuses("return_after_fees", { percent: "8", fee_percent: "1", years: "10", ...bad });
for (let n = 0; n < 160; n++) {
  const percent = rate(), tax_percent = t.one([() => String(t.pick(0, 50)), () => t.decimal(0, 100), () => "0", () => "100"])(), years = t.one([1, 10, t.pick(1, 40), t.pick(1, 200)]), taxed = t.one(["yearly", "end"]);
  let x = Q(1);
  for (let y = 0; y < years; y++) { const gain = x.percent(percent); x = R.trim(x.add(taxed === "yearly" && gain.sign > 0 ? gain.sub(gain.percent(tax_percent)) : gain)); }
  if (x.lt(Q(1n, 10n ** 18n))) continue;
  if (taxed === "end" && x.gt(1)) x = x.sub(x.sub(1).percent(tax_percent));
  check("return_after_tax", { percent, tax_percent, years, taxed }, { value: root(x, years), within: Q(1n, 10n ** 13n) });
}
for (const bad of [{ percent: "-100" }, { tax_percent: "101" }, { tax_percent: "-1" }, { years: "0" }, { years: "201" }, { taxed: undefined }]) t.refuses("return_after_tax", { percent: "8", tax_percent: "20", years: "10", taxed: "end", ...bad });

// Indexes ----------------------------------------------------------------------------------------------------------------

for (let n = 0; n < 220; n++) {
  const name = n % 2 ? "price_index" : "rebase_index", rows = []; let p = t.decimal(1, 500);
  for (let k = t.one([1, 2, t.pick(2, 12), t.pick(2, 40)]), y = t.pick(1950, 2000); k > 0; k--, y++) { rows.push([String(y), p]); p = t.one([() => t.decimal(1, 500), () => p, () => Q(p).mul(Q(t.pick(95, 115), 100n)).round(2, "up").text()])(); }
  const at = t.pick(0, rows.length - 1), base_value = t.one(["100", "100", "1000", "1", t.decimal(1, 500)]), round = t.one(["none", "none", ...WAYS]);
  const numbers = rows.map((r) => money(Q(r[1]).div(rows[at][1]).mul(base_value), round));
  t.check(name, { [name === "price_index" ? "prices" : "numbers"]: rows.map((r) => r.join("=")).join(";"), base: rows[at][0], ...maybe("base_value", base_value, "100"), ...maybe("round", round, "none") },
    { value: numbers.at(-1), exact: round !== "none", test: (reply) => indexTable(reply, rows, numbers, name) });
}
function indexTable(reply, rows, numbers, name) {
  const kept = name === "price_index" ? "price" : "old index";
  return tableFault(reply, "index", rows.map((r, k) => ({ period: r[0], [kept]: Q(r[1]), index: numbers[k], ...(k ? { "change in percent": Q(r[1]).div(rows[k - 1][1]).sub(1).mul(100) } : { "change in percent": "" }) })));
}
for (const [name, list] of [["price_index", "prices"], ["rebase_index", "numbers"]]) {
  const good = { [list]: "2020=5;2021=6", base: "2020" };
  t.refuses(name, { ...good, base: "2019" }); t.refuses(name, { ...good, [list]: "2020=5;2020=6" }); t.refuses(name, { ...good, [list]: "2020=5;2021=0" }); t.refuses(name, { ...good, [list]: "2020=-5;2021=1" }); t.refuses(name, { ...good, [list]: "" }); t.refuses(name, { ...good, base_value: "0" }); t.refuses(name, { ...good, base: undefined }, /base/);
}
for (let n = 0; n < 40; n++) { // the other base and back again gives the numbers of before
  const rows = t.list(3, 9, (k) => [String(2000 + k), t.decimal(5, 300)]), list = rows.map((r) => r.join("=")).join(";");
  const a = ask("price_index", { prices: list, base: "2000" }), b = ask("price_index", { prices: list, base: "2001" }), c = ask("rebase_index", { numbers: rows.map((r) => `${r[0]}=${Q(r[1]).div(rows[1][1]).mul(100).text(18)}`).join(";"), base: "2000" });
  t.holds("rebase_index", { list }, a.ok && b.ok && c.ok && Q(a.value).sub(c.value).abs().lt(Q("0.000000000001")), `${c.value ?? c.error}, and the index with that base is ${a.value}`);
}
for (let n = 0; n < 200; n++) {
  const by = t.one(["laspeyres", "paasche", "fisher"]), goods = t.list(1, t.one([3, 12, 50]), (k) => ({ name: `Good ${k + 1}`, before: t.decimal(0.1, 900), now: t.decimal(0.1, 900), q0: t.one([() => t.decimal(0.1, 100), () => String(t.pick(1, 50)), () => "0"])(), q1: t.one([() => t.decimal(0.1, 100), () => String(t.pick(1, 50))])() }));
  goods[0].q0 = "3.5";
  const part = (q) => { let a = Q(0), b = Q(0); for (const g of goods) { a = a.add(Q(g.now).mul(g[q])); b = b.add(Q(g.before).mul(g[q])); } return a.div(b); };
  const value = by === "laspeyres" ? part("q0").mul(100) : by === "paasche" ? part("q1").mul(100) : R.sqrt(part("q0").mul(part("q1"))).mul(100);
  t.check("basket_index", { goods: goods.map((g) => [g.name, g.before, g.now, g.q0, g.q1].join("=")).join(";"), by }, { value });
}
t.check("basket_index", { goods: "Rice=40=50=10;Milk=50=55=20", by: "laspeyres" }, { value: Q(1600n, 14n) });
t.refuses("basket_index", { goods: "Rice=40=50=10", by: "paasche" }, /quantity/); t.refuses("basket_index", { goods: "Rice=40=50=10", by: "fisher" }, /quantity/); t.refuses("basket_index", { goods: "Rice=0=50=10", by: "laspeyres" }); t.refuses("basket_index", { goods: "Rice=40=0=10", by: "laspeyres" });
t.refuses("basket_index", { goods: "Rice=40=50=0", by: "laspeyres" }); t.refuses("basket_index", { goods: "Rice=40=50=-1", by: "laspeyres" }); t.refuses("basket_index", { goods: "", by: "laspeyres" }); t.refuses("basket_index", { goods: Array.from({ length: 201 }, (_, k) => `G${k}=1=2=3=4`).join(";"), by: "fisher" });

for (let n = 0; n < 150; n++) {
  const begin = t.decimal(1, 500), end = t.one([() => t.decimal(1, 900), () => begin, () => Q(begin).mul(Q(t.pick(101, 140), 100n)).text()])(), y = t.pick(1990, 2025), m = t.pick(1, 12), months = t.one([1, 12, 24, t.pick(1, 400)]), d = () => String(t.pick(1, 28)).padStart(2, "0");
  let [ly, lm] = [y, m]; for (let k = 0; k < months; k++) { lm += 1; if (lm > 12) { lm = 1; ly += 1; } }
  const text = (a, b) => `${a}-${String(b).padStart(2, "0")}-${d()}`, whole = Q(end).div(begin), r = R.ln(whole).mul(12).div(months);
  if (r.abs().gt(20)) continue;
  t.check("inflation_rate", { begin, end, from: text(y, m), to: text(ly, lm) }, { value: R.exp(r).sub(1).mul(100), within: Q(1n, 10n ** 13n), test: line(whole.sub(1).mul(100), "the inflation of the whole time", "0.000001") });
}
t.refuses("inflation_rate", { begin: "100", end: "110", from: "2026-01-01", to: "2026-01-31" }); t.refuses("inflation_rate", { begin: "100", end: "110", from: "2026-03-01", to: "2026-01-31" }); t.refuses("inflation_rate", { begin: "0", end: "110", from: "2026-01-01", to: "2027-01-31" }); t.refuses("inflation_rate", { begin: "10", end: "0", from: "2026-01-01", to: "2027-01-31" });

// Prices in fractions --------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const parts = t.one([8, 16, 32, 64, 2, 10, 11, 100, 101, t.pick(2, 1000)]), digits = String(parts - 1).length, whole = t.pick(0, 2000), minus = t.chance(10) && whole ? "-" : "";
  const k = t.pick(0, parts - 1), more = t.chance(30) ? String(t.pick(1, 9)) : "", count = Q(more ? `${k}.${more}` : k);
  const written = `${minus}${whole}.${String(k).padStart(digits, "0")}${more}`, size = Q(whole).add(count.div(parts)), value = minus ? size.neg() : size;
  t.check("price_from_fraction", { price: written, parts }, { value });
  // The other way: a decimal number that ends, so that it can be typed.
  const typed = value.text(12), part = Q(typed).abs().sub(Q(typed).abs().floor()), right = Q(typed).abs().floor().add(part.mul(parts).div(10 ** digits));
  t.check("price_to_fraction", { price: typed, parts }, { value: minus ? right.neg() : right });
}
t.check("price_from_fraction", { price: "1.1", parts: "32" }, { value: Q("1.3125") }); t.check("price_from_fraction", { price: "1.02", parts: "16" }, { value: Q("1.125") });                       // Microsoft, DOLLARDE
t.check("price_to_fraction", { price: "1.125", parts: "16" }, { value: Q("1.02") }); t.check("price_to_fraction", { price: "1.125", parts: "32" }, { value: Q("1.04") });                          // Microsoft, DOLLARFR
for (const name of ["price_from_fraction", "price_to_fraction"]) { t.refuses(name, { price: "1.1", parts: "1" }); t.refuses(name, { price: "1.1", parts: "0" }); t.refuses(name, { price: "1.1", parts: "1000001" }); t.refuses(name, { price: "1.1", parts: "2.5" }); }
// 40 parts of 32 are strange: it is worked out, as spreadsheets do, and the working says so.
t.check("price_from_fraction", { price: "101.40", parts: "32" }, { value: Q("102.25"), has: /strange/ });

// Percentages ------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 120; n++) { const amount = t.one([() => signed(cash()), () => "0"])(), total = signed(cash()); t.check("percent_of_total", { amount, total }, { value: Q(amount).mul(100).div(total) }); }
t.refuses("percent_of_total", { amount: "5", total: "0" }); t.refuses("percent_of_total", { amount: "5" }, /total/);
for (let n = 0; n < 260; n++) {
  const round = way(), given = t.one([["price", "cost"], ["price", "margin_percent"], ["price", "markup_percent"], ["cost", "margin_percent"], ["cost", "markup_percent"]]);
  const price = cash(), cost = t.one([cash, () => price, () => Q(price).mul(Q(t.pick(10, 99), 100n)).round(2, "up").text()])(), margin_percent = t.one([() => t.decimal(0, 99), () => "0", () => t.decimal(-80, 0), () => String(t.pick(1, 60))])(), markup_percent = t.one([() => t.decimal(0, 300), () => "0", () => t.decimal(-99, 0), () => String(t.pick(1, 100))])();
  const all = { price, cost, margin_percent, markup_percent }, asked = Object.fromEntries(given.map((k) => [k, all[k]]));
  let p = Q(price), c = Q(cost);
  if (given[1] === "margin_percent") { if (given[0] === "price") c = p.sub(p.percent(margin_percent)); else p = c.div(Q(1).sub(Q(margin_percent).div(100))); }
  if (given[1] === "markup_percent") { if (given[0] === "price") p = Q(price), c = p.div(Q(markup_percent).div(100).add(1)); else p = c.add(c.percent(markup_percent)); }
  const margin = p.sub(c).mul(100).div(p), markup = p.sub(c).mul(100).div(c);
  const right = given[0] === "cost" ? paid(p, round) : given[1] === "cost" ? { value: margin } : paid(c, round);
  t.check("margin_markup", { ...asked, ...maybe("round", round, "2") }, { ...right, test: (r) => (given.includes("margin_percent") ? "" : line(margin, "the margin")(r)) || (given.includes("markup_percent") ? "" : line(markup, "the markup")(r)) });
}
for (const bad of [{}, { price: "5" }, { margin_percent: "5", markup_percent: "6" }, { price: "5", cost: "4", margin_percent: "20" }, { price: "0", cost: "4" }, { price: "4", cost: "0" }, { cost: "4", margin_percent: "100" }, { price: "4", markup_percent: "-100" }, { price: "-4", cost: "3" }]) t.refuses("margin_markup", bad);
const MINE = ["future_value_of_flows", "future_value_on_dates", "holding_return", "return_on_investment", "yearly_from_short", "log_returns", "dietz_return", "return_after_fees", "return_after_tax", "percent_of_total", "margin_markup"];
examples(t, (f) => f.group === "Prices over time" || MINE.includes(f.name));
t.end();
