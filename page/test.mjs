// Checks the pure functions of page.js against the library: node page/test.mjs [another finance.wasm]
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import * as page from "./page.js";

import { load } from "./finance.js";

const wasm = process.argv[2] ?? new URL("./finance.wasm", import.meta.url);
const run = await load(readFileSync(wasm));
const text = (parts) => parts.map((p) => (p.power ? `^${p.text}` : p.text)).join("");

let count = 0;
const test = (name, body) => { body(); count += 1; console.log("good:", name); };

test("numbers are grouped as in the library", () => {
  for (const [plain, indian, western] of [
    ["1000000", "10,00,000", "1,000,000"], ["999", "999", "999"], ["1000", "1,000", "1,000"],
    ["-1234567.891234", "-12,34,567.891234", "-1,234,567.891234"], ["0.0075", "0.0075", "0.0075"],
    ["1.093806897671", "1.093806897671", "1.093806897671"], ["(1 + 0.0075)^1200", "(1 + 0.0075)^1200", "(1 + 0.0075)^1200"],
    ["5000/1.1^1000 + 5000", "5,000/1.1^1000 + 5,000", "5,000/1.1^1000 + 5,000"], ["2025-01-15", "2025-01-15", "2025-01-15"],
    ["1000000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1)", "10,00,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1)", "1,000,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1)"],
    ["10000000000", "10,00,00,00,000", "10,000,000,000"],
  ]) {
    assert.equal(page.group(plain, "indian"), indian);
    assert.equal(page.group(plain, "western"), western);
  }
});

test("grouping changes nothing but commas, in every line of the library", () => {
  const requests = ["emi|98765432|8.75|360", "explain|12345678|11.5|240|200", "irr|-1000000 300000 420000 680000", "adds_up|1000000 2500000|3500001|1000"];
  for (const request of requests) for (const s of run(request).steps) for (const style of ["indian", "western"]) {
    for (const line of [s.formula, s.shown, s.note]) assert.equal(page.group(line, style).replaceAll(/,(?=\d)/g, ""), line.replaceAll(/,(?=\d)/g, ""));
    assert.ok(!/\.\d*,/.test(page.group(s.formula, style)), s.formula);
    assert.ok(!/\^\(?\d+,/.test(page.group(s.formula, style)), s.formula);
  }
});

test("formulas are typeset, and exponents stand high", () => {
  const [, growth, emi] = run("emi|10,00,000|9|12").steps;
  assert.deepEqual(page.pieces(growth.formula, "indian"), [{ text: "(1 + 0.0075)" }, { text: "12", power: true }]);
  assert.equal(text(page.pieces(emi.formula, "indian")), "10,00,000 × 0.0075 × 1.093806897671 / (1.093806897671 − 1)");
  assert.equal(text(page.pieces("-5 + 10.5/0.12979875^1 - 8/0.1^3", "indian")), "−5 + 10.5/0.12979875^1 − 8/0.1^3");
  assert.equal(text(page.pieces("0.05^(1/3)", "indian")), "0.05^1/3");
  assert.equal(page.typeset("to 2 places, half up"), "to 2 places, half up");
  assert.equal(page.typeset("-87.02012475%"), "−87.02012475%");
});

test("one digit for each square, and the points below each other", () => {
  assert.equal(page.squares("87,451.48").filter((s) => !s.between).length, 7);
  assert.equal(page.squares("87,451.48").map((s) => s.sign).join(""), "87,451.48");
  assert.deepEqual(page.indents(["−87.02012475%", "8.85983385%", "70.95595277%"]), [0, 2, 1]);
  assert.deepEqual(page.indents(["10%", "1,000.5%"]), [2, 0]);
  assert.deepEqual(page.indents([]), []);
});

test("money has at least two places in a column", () => {
  assert.deepEqual(["12000", "0.5", "8039.73", "1.234", "-3"].map(page.money), ["12000.00", "0.50", "8039.73", "1.234", "-3.00"]);
});

test("a long plan shows its first and last months", () => {
  assert.deepEqual(page.visible(12, false).map((l) => l.row ?? l.gap), [1, 2, 3, 4, [5, 10], 11, 12]);
  assert.equal(page.visible(12, true).length, 12);
  for (const n of [1, 2, 6, 7, 8]) assert.deepEqual(page.visible(n, false).map((l) => l.row), Array.from({ length: n }, (_, i) => i + 1));
  assert.deepEqual(page.visible(9, false)[4].gap, [5, 7]);
  for (const n of [9, 360, 1200]) { const l = page.visible(n, false); assert.equal(l.length, 7); assert.equal(l.at(-1).row, n); }
});

test("lists can be typed in many ways", () => {
  for (const typed of ["-5, 10.5, 1, -8, 1", "-5 10.5 1 -8 1", " −5  10.5\n1 ; -8;1 ", "-5,\n10.5,\t1, –8, 1,"]) assert.equal(page.list(typed), page.EXAMPLE_RETURN);
  assert.equal(page.list("10,00,000 20,000"), "10,00,000 20,000");
  assert.equal(page.list(""), "");
  assert.equal(page.tidy("5|9"), "5¦9");
});

test("a loan starts with 87,451.48 and four lines", () => {
  const r = run(["emi", ...["10,00,000", "9", "12"].map(page.tidy)].join("|"));
  assert.equal(page.group(r.steps.at(-1).shown, "indian"), "87,451.48");
  assert.equal(page.group(r.title, "indian"), "EMI for a loan of 10,00,000 at 9% a year, 12 months");
  assert.deepEqual(r.steps.map((s) => s.name), ["rate per month", "growth", "EMI", "rounded"]);
});

test("every interest number of a plan is explained by lines that give it", () => {
  for (const loan of ["10,00,000|9|12", "12000|12|3", "5000000|8.75|240", "1000|0|5"]) {
    const plan = run(`plan|${loan}`);
    for (const r of plan.rows) {
      const why = run(`explain|${loan}|${r.number}`);
      const find = (name) => why.steps.find((s) => s.name === name);
      assert.equal(find("interest rounded").shown, r.interest);
      assert.equal(find("principal").shown, r.principal);
      assert.equal(find("still owed").shown, r.balance);
      assert.ok(why.steps[0].formula.endsWith(" / 1200"));
    }
    assert.equal(Number(plan.rows.at(-1).balance), 0);
  }
});

test("the five amounts have three rates, and one of them is 8.86%", () => {
  const amounts = page.list("-5, 10.5, 1, -8, 1"), r = run(`irr|${amounts}`);
  const rates = r.steps.filter((s) => s.name === "rate");
  assert.equal(rates.length, 3);
  assert.equal(r.rates.length, 3);
  assert.equal(Number(r.rates[1]).toFixed(2), "8.86");
  assert.match(page.aboutRates(r, amounts), /8\.86%.*three/);
  assert.doesNotMatch(page.aboutRates(run("irr|-1000 2500 -1540"), "-1000 2500 -1540"), /8\.86/);
  assert.equal(page.aboutRates(run("irr|-100 110"), "-100 110"), "");
});

test("the number of rate lines is the number of rates", () => {
  for (const a of ["-100 110", "100 100", "-1000 2500 -1540", "-5 10.5 1 -8 1", "-1 1", "5"]) {
    const r = run(`irr|${a}`);
    if (r.answer !== "unsure") assert.equal(r.steps.filter((s) => s.name === "rate").length, r.rates.length, a);
  }
});

test("the 24 amounts of the Reserve Bank miss by 1, and that is rounding", () => {
  const [parts, total, unit] = page.EXAMPLE_SUM.split("|");
  const r = run(["adds_up", page.list(parts), total, unit].join("|"));
  assert.equal(r.steps[0].shown, "19999");
  assert.equal(page.verdict(r, "indian"), "The difference of 1 is only rounding.");
  assert.match(page.group(page.aboutSum(r, page.EXAMPLE_SUM), "indian"), /19,999, but the loan is 20,000/);
  assert.equal(page.verdict(run("adds_up|1250 3400 980|4650|0"), "indian"), "It does not add up. The difference is −980.");
  assert.equal(page.verdict(run("adds_up|1 2|3|0"), "indian"), "It adds up exactly.");
  assert.equal(page.verdict(run("adds_up|10 20 31|60|1"), "indian"), "The difference of 1 is only rounding.");
});

test("each field gets its own complaint, in the words of the library", () => {
  const at = (kind, ...fields) => page.troubles(run, kind, fields);
  assert.deepEqual(at("emi", "1000", "9", "12"), []);
  assert.deepEqual(at("emi", "abc", "9", "12"), [{ at: 0, words: "\"abc\" is not a number that I can read." }]);
  assert.deepEqual(at("emi", "1000", "9", "0"), [{ at: 2, words: "A loan needs at least one month." }]);
  assert.deepEqual(at("emi", "x", "y", "1.5").map((t) => t.at), [0, 1, 2]);
  assert.deepEqual(at("emi", "", "9", "12"), [{ at: 0, words: "Type a number here." }]);
  assert.equal(at("emi", page.tidy("5|9"), "9", "12")[0].at, 0);
  assert.equal(at("irr", "1 x")[0].at, 0);
  assert.equal(at("irr", "")[0].at, 0);
  assert.deepEqual(at("adds_up", "1 2", "5", "-1"), [{ at: 2, words: "A number cannot be rounded to less than 0." }]);
  assert.equal(at("adds_up", "1 2", "zero", "0")[0].at, 1);
  const all = at("emi", "1000", "9999", "1200");
  assert.equal(all.length, 1);
  assert.equal(all[0].at, -1);
});

test("a late payment, a bond and a lease give the published numbers", () => {
  const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
  const start = (id) => page.tidy(html.match(new RegExp(`id="${id}"[^>]* value="([^"]*)"`))[1]);
  const late = run(["late", ...["late-amount", "late-rate", "late-due", "late-paid", "late-penal"].map(start)].join("|"));
  assert.equal(late.value, "230.13");
  assert.match(page.aboutLate(late), /164\.38 normal interest and 65\.75 penal charge/);
  const bond = run(["bond", ...["bond-maturity", "bond-coupon", "bond-settle", "bond-price"].map(start)].join("|"));
  assert.equal(Number(bond.value).toFixed(4), "6.3024");
  const lease = run(["lease", ...["lease-payment", "lease-rate", "lease-years"].map(start), "beginning"].join("|"));
  assert.equal(Math.round(Number(lease.liability)), 355391);
  assert.equal(lease.rows.length, 10);
  assert.equal(Number(lease.rows.at(-1).closing), 0);
  assert.equal(Number(lease.rows.at(-1).asset), 0);
  assert.ok(page.aboutLease(lease).includes(lease.asset));
});

test("the new questions complain in the right field", () => {
  const at = (kind, ...fields) => page.troubles(run, kind, fields);
  assert.deepEqual(at("late", "1000", "9", "", "2026-02-01", "8"), [{ at: 2, words: "Choose a date here." }]);
  assert.equal(at("late", "1000", "9", "2026-03-01", "2026-02-01", "8")[0].at, -1);
  assert.deepEqual(at("late", "x", "9", "2026-01-01", "2026-02-01", "y").map((t) => t.at), [0, 4]);
  assert.equal(at("bond", "2035-05-05", "6.33", "2036-01-01", "100")[0].at, -1);
  assert.equal(at("bond", "2035-05-05", "", "2025-06-30", "100")[0].at, 1);
  assert.equal(at("lease", "1000", "5", "0", "end")[0].at, 2);
  assert.deepEqual(at("lease", "1000", "5", "3", "beginning"), []);
});

const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const code = readFileSync(new URL("./page.js", import.meta.url), "utf8");
/** What stands in the fields of a question when the page opens, as the page sends it. */
const first = (kind, lists = []) => {
  const inputs = code.match(new RegExp(`kind: "${kind}",\\s+inputs: \\[([^\\]]+)\\]`))[1].match(/[\w-]+/g);
  return inputs.map((id, at) => {
    const typed = html.match(new RegExp(`id="${id}"[^>]* value="([^"]*)"`))?.[1] ?? html.match(new RegExp(`<textarea id="${id}"[^>]*>([^<]*)`))?.[1]
      ?? html.match(new RegExp(`<select id="${id}"[^>]*>\\s*<option value="([^"]*)"`))[1];
    return lists.includes(at) ? page.list(typed) : page.tidy(typed);
  });
};
const ask = (kind, lists) => run([kind, ...first(kind, lists)].join("|"));

test("saving: the plan, the goal and how long it lasts", () => {
  const plan = ask("save");
  assert.equal(page.resultOf(plan.worked), "1161695.38");
  assert.equal(plan.table.rows.length, 10);
  assert.equal(plan.table.rows.at(-1).value, "1161695.38");
  assert.equal(page.group(page.aboutSave(plan, "6"), "indian").split(" No fund")[0], "You pay in 6,00,000. The other 5,61,695.38 is what it earned. With 6% inflation it buys what 6,48,684.63 buys today.");
  assert.doesNotMatch(page.aboutSave(plan, "0"), /inflation/);
  assert.match(page.aboutSave(run("save|100|-10|5|0|0"), "0"), /less than you paid in/);
  assert.equal(run("save|5000|12|10|10|6").worked.value, "1687163.26");
  const goal = ask("goal");
  assert.equal(page.resultOf(goal), "19819");
  assert.ok(Number(goal.steps.at(-1).value) >= 10000000);
  const last = ask("last");
  assert.equal(page.lasting(last), "It lasts for 12 years and 6 months.");
  assert.equal(page.aboutLasting(last), "Then 5183.91 is left for a last time.");
  assert.equal(page.lasting(run("last|1000000|1000|7")), "It never runs out.");
  assert.equal(page.lasting(run("last|100|1000|7")), "It is not enough for one month.");
  assert.deepEqual([1, 11, 12, 13, 24, 150].map(page.months), ["1 month", "11 months", "1 year", "1 year and 1 month", "2 years", "12 years and 6 months"]);
});

test("the values of a holding, and what to trade", () => {
  const risk = ask("risk", [0]);
  assert.deepEqual(risk.readings.map((r) => r.name), ["return a year", "volatility a year", "Sharpe ratio", "deepest fall"]);
  assert.equal(page.aboutRisk(risk), "It brought 18% a year, and once it fell by 6.73%.");
  assert.equal(page.aboutRisk(run("risk|100 90 80|year|6")), "It lost 10.56% a year, and once it fell by 20%.");
  assert.match(page.aboutRisk(run("risk|1 2 3|year|6")), /and it never fell\.$/);
  assert.match(run("risk|5 5 5|year|6").readings[2].error, /never change/);
  const back = ask("rebalance");
  assert.deepEqual(page.trades(back), ["Sell 15000 of Shares.", "Buy 42500 of Bonds.", "Buy 22500 of Gold."]);
  assert.equal(back.trades.reduce((sum, t) => sum + Number(t.trade), 0), 50000);
  assert.deepEqual(page.trades(run("rebalance|a|50|50|b|30|30|c|20|20|0")), ["Nothing to do."]);
});

test("a company and what it is worth", () => {
  const company = ask("company");
  assert.equal(company.readings.length, 8);
  for (const r of [...company.readings, ...ask("risk", [0]).readings]) { assert.ok(page.meaning(r.name), r.name); assert.ok(page.resultOf(r.worked), r.name); }
  assert.equal(page.aboutCompany(company), "Every 100 of the owners\u2019 money earned 26.21.");
  assert.match(page.aboutCompany(run("company|9450|6050|1180|165|-760|5600|2600|1500|1400|2900")), /lost 26\.21\.$/);
  assert.equal(page.aboutCompany(run("company|9450|6050|1180|165|760|5600|2600|1500|1400|0")), "There is no return on equity, because equity must be above 0.");
  const worth = ask("worth", [0]);
  assert.equal(page.resultOf(worth.worked), "14.48");
  assert.equal(worth.table.cells[1][1], "14.48");
  assert.match(page.aboutWorth(worth), /71\.70% of the worth/);
  assert.match(page.aboutWorth(run("worth|1|11|3|200|0|100")), /worth nothing/);
});

test("short numbers for sentences are rounded half up", () => {
  assert.deepEqual(["26.206896551724138", "18", "0", "-0.004", "1.005", "-2.675", "9.999", "100", "0.1", "120.50"].map(page.brief), ["26.21", "18", "0", "0", "1.01", "-2.68", "10", "100", "0.1", "120.5"]);
});

test("the questions of saving, risk and companies complain in the right field", () => {
  const at = (kind, ...fields) => page.troubles(run, kind, fields).map((t) => t.at);
  assert.deepEqual(at("save", "x", "12", "0", "", "6"), [0, 2, 3]);
  assert.deepEqual(at("goal", "100", "200", "12", "5"), [-1]);
  assert.deepEqual(at("risk", "1 2", "month", "6"), [0]);
  assert.deepEqual(at("risk", "1 2 3", "month", ""), [2]);
  assert.deepEqual(at("company", "1", "1", "1", "1", "1", "1", "1", "1", "1", ""), [9]);
  assert.deepEqual(at("worth", "100", "10", "2", "0", "0", "0"), [5]);
  assert.deepEqual(at("worth", "100", "10", "9", "0", "0", "1"), []);
  assert.deepEqual(at("rebalance", "a", "1", "50", "b", "1", "20", "c", "1", "20", "0"), [-1]);
  assert.deepEqual(at("rebalance", "a", "z", "60", "b", "1", "20", "c", "1", "", "0"), [1, 8]);
});

test("an option: its price, and what moves it", () => {
  const call = ask("option");
  assert.equal(call.worked.title, "Price of a call at 95 on a share at 100, 0.5 years, 5% interest, 0% dividend, 20% volatility");
  assert.equal(page.resultOf(call.worked), "9.87");
  assert.equal(page.nearly(call.moves.delta, 4), "0.7291");
  assert.ok(Number(call.moves.theta) < 0);
  // Put-call parity: 9.87 - 2.53 is what the share costs more than the strike of the last day.
  assert.equal(page.resultOf(run("option|put|100|95|0.5|20|5").worked), "2.53");
});

test("startups: a round, a sale, the cash and a customer", () => {
  const round = ask("round");
  assert.equal(page.brief(round.holders[0].percent), "63");
  assert.equal(page.aboutRound(round), "A new share costs 126. With the new money in it the company is worth 200000000. The early money turns into shares at 90 each, because of its cap.");
  assert.doesNotMatch(page.aboutRound(run("round|1000|1000000|1000|0|0|0|0")), /early/);
  assert.match(page.aboutRound(run("round|1000|1000000|1000|0|1000|0|10")), /because of its discount/);
  assert.match(page.aboutRound(run("round|1000|1000000|1000|0|1000|900000000|0")), /the same as the new money/);
  const sale = ask("sale");
  assert.deepEqual(sale.payouts.map((p) => p.amount), ["40000000", "20000000"]);
  const how = (...fields) => page.aboutSale(run(["sale", ...fields].join("|")));
  assert.match(page.aboutSale(sale), /comes first, because its part of all would be less/);
  assert.match(how("30000", "60", "20", "2000", "1", "plain"), /its part of all, because that is more/);
  assert.match(how("3000", "60", "20", "2000", "1", "both"), /and then also/);
  assert.match(how("1000", "60", "20", "2000", "1", "plain"), /^All of it goes to the investor/);
  const cash = ask("cash");
  assert.equal(page.lastingCash(cash), "The cash lasts for 1 year and 3 months.");
  assert.equal(page.aboutCash(cash), "The income would cover the costs from month 21 on. With 426030 more at the start you would get there.");
  assert.equal(page.lastingCash(run("cash|100|50|10|0|0")), "The cash never runs out.");
  assert.equal(page.aboutCash(run("cash|100|50|10|0|0")), "The income covers the costs from the start.");
  assert.equal(page.lastingCash(run("cash|100|0|1000|0|0")), "It does not last one month.");
  assert.equal(page.aboutCash(run("cash|100|0|10|0|0")), "At this pace the income never covers the costs.");
  const customer = ask("customer");
  assert.equal(page.aboutCustomer(customer), "A customer brings 2.92 times what it costs to win them.");
  for (const r of customer.readings) assert.ok(page.meaning(r.name), r.name);
});

test("India: income tax, GST and the two funds", () => {
  const tax = ask("tax");
  assert.deepEqual([tax.new, tax.old, tax.better], ["97500", "210600", "new"]);
  assert.equal(page.group(page.aboutTax(tax), "indian"), "The new regime is lower by 1,13,100.");
  // By hand, old regime: 12500 + 100000 + 30% of 225000 = 180000, and 4% on top.
  assert.equal(page.aboutTax(run("tax|1275000|0|0|under60")), "The new regime is lower by 187200.");
  assert.equal(run("tax|1275000|0|0|under60").new, "0");
  assert.equal(page.aboutTax(run("tax|100000|0|0|under60")), "Both regimes take the same.");
  for (const r of tax.readings) assert.ok(page.meaning(r.name), r.name);
  const inside = ask("gst");
  assert.deepEqual([inside.value, inside.tax].map(Number), [1000, 180]);
  assert.equal(Number(run("gst|1000|18|without|other").total), 1180);
  const ppf = ask("ppf");
  assert.deepEqual([ppf.value, ppf.paid, ppf.gain], ["4068208", "2250000", "1818208"]);
  const epf = ask("epf");
  assert.equal(epf.value, "3917");
  assert.match(epf.title, /wage limit 25000/);
  assert.match(run("epf|40000|2026-09-16|limit|yes").title, /wage limit 15000/);
});

test("a report: the invented company, its one fault, and every kind of answer", () => {
  const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8"), filing = { report: read("./tea.xml"), links: read("./tea_cal.xml") };
  const reply = run(page.askReport(filing));
  assert.deepEqual([reply.sums, reply.good, reply.wrong], [3, 1, 1]);
  assert.equal(page.aboutReport(reply), "1 of 3 totals does not add up.");
  assert.equal(reply.shown[0].total, "Profit");
  assert.equal(reply.shown[0].check.difference, "90000");
  assert.match(reply.shown[0].check.could_be[0], /two digits swapped/);
  // Letters that take several bytes, and the sign that parts a request.
  const odd = run(page.askReport({ report: filing.report.replace("TEA", "\u091a\u093e\u092f | 1"), links: filing.links }));
  assert.equal(odd.words, reply.words);
  const good = run(page.askReport({ report: filing.report.replace("2210000", "2120000"), links: filing.links }));
  assert.equal(page.aboutReport(good), "All 3 totals add up.");
  const short = run(page.askReport({ report: filing.report.replace(/<tea:Loans.*/, ""), links: filing.links }));
  assert.equal(short.shown.length, 2);
  assert.equal(short.shown[0].missing, "");
  assert.equal(short.shown[1].missing, "Loans");
  assert.match(run(page.askReport({ report: "<html><body>1</body></html>", links: filing.links })).error, /inline/i);
  assert.match(run("report|99999|<a/>").error, /not complete/);
  assert.equal(page.aboutReport({ sums: 0, wrong: 0 }), "There is no total to check.");
  // The guide shows the same company.
  const code = read("../example/report.blood");
  for (const text of Object.values(filing)) assert.ok(code.includes(text.trim()));
});

test("the questions of options, startups and India complain in the right field", () => {
  const at = (kind, ...fields) => page.troubles(run, kind, fields).map((t) => t.at);
  assert.deepEqual(at("option", "call", "0", "95", "x", "20", "5"), [1, 3]);
  assert.deepEqual(at("round", "0", "1000", "", "100", "0", "0", "100"), [0, 2, 3]);
  assert.deepEqual(at("sale", "100", "10", "0", "x", "-1", "plain"), [2, 3, 4]);
  assert.deepEqual(at("cash", "", "0", "10", "x", "0"), [0, 3]);
  assert.deepEqual(at("customer", "100", "0", "10", "101", "0"), [1, 3, 4]);
  assert.deepEqual(at("tax", "-1", "-1", "-1", "under60"), [0, 1, 2]);
  assert.deepEqual(at("gst", "100", "-5", "inside", "same"), [1]);
  assert.deepEqual(at("ppf", "499", "0", "7.1"), [0, 1]);
  assert.deepEqual(page.troubles(run, "epf", ["40000", "", "limit", "yes"]), [{ at: 1, words: "Choose a date here." }]);
});

test("every question has its tab, its topic and a way for its link", () => {
  const names = [...code.slice(code.indexOf("const QUESTIONS")).matchAll(/^    (\w+): \{\n      kind:/gm)].map((m) => m[1]);
  assert.equal(names.length, 23);
  for (const name of names) for (const id of [name, `tab-${name}`, `${name}-work`, `${name}-answer`]) assert.ok(html.includes(`id="${id}"`), id);
  assert.equal(html.match(/class="topic"/g).length, 6);
});

test("an address can hold the question, the numbers, and the wish for one question alone", () => {
  assert.deepEqual(page.wanted("#loan"), { name: "loan", only: false, fields: {} });
  assert.deepEqual(page.wanted("#loan?amount=50,00,000&rate=8.5&only"), { name: "loan", only: true, fields: { "loan-amount": "50,00,000", "loan-rate": "8.5" } });
  assert.deepEqual(page.wanted("#sum?parts=1%202%203&total=6").fields, { "sum-parts": "1 2 3", "sum-total": "6" });
  assert.deepEqual(page.wanted(""), { name: "", only: false, fields: {} });
});

test("the switch rewrites what was typed", () => {
  assert.equal(page.regroup("10,00,000", "western"), "1,000,000");
  assert.equal(page.regroup("1,000,000", "indian"), "10,00,000");
  assert.equal(page.regroup("-5, 10.5, 1, -8, 1", "western"), "-5, 10.5, 1, -8, 1");
  assert.equal(page.regroup("2035-05-05", "western"), "2035-05-05");
  assert.equal(page.regroup("beginning", "indian"), "beginning");
  assert.equal(page.regroup("1000 25,00,000\n0.12345", "western"), "1,000 2,500,000\n0.12345");
  for (const style of ["indian", "western"]) for (const n of ["7", "1234567", "98765432.123456"]) assert.equal(run(`adds_up|${page.regroup(n, style)}|${n}|0`).verdict, "adds");
});

test("the page has every element that the script asks for, and no HTML from text", () => {
  const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
  const code = readFileSync(new URL("./page.js", import.meta.url), "utf8");
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]));
  assert.equal(ids.size, [...html.matchAll(/ id="/g)].length, "an id is there twice");
  for (const m of code.matchAll(/(?:\$|write)\("([^"]+)"/g)) assert.ok(ids.has(m[1]), `no element ${m[1]}`);
  for (const m of code.matchAll(/inputs: \[([^\]]+)\]/g)) for (const id of m[1].match(/[\w-]+/g)) for (const x of [id, `${id}-trouble`]) assert.ok(ids.has(x), `no element ${x}`);
  for (const m of html.matchAll(/(?:for|aria-controls|aria-labelledby|aria-describedby)="([^"]+)"/g)) for (const id of m[1].split(" ")) assert.ok(ids.has(id), `no element ${id}`);
  assert.doesNotMatch(code, /innerHTML|insertAdjacentHTML|outerHTML|document\.write|eval\(/);
  assert.doesNotMatch(html, / style=| on[a-z]+=|<style|<script(?![^>]*src=)/);
  const outside = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]).filter((u) => /^https?:/.test(u));
  assert.deepEqual(outside, ["https://github.com/dpraanav558-glitch/blood-finance/blob/main/docs/reports.md#how-to-get-the-two-files", "https://github.com/dpraanav558-glitch/blood-finance#use-it-anywhere", "https://github.com/dpraanav558-glitch/blood-finance", "https://pranavdhabale.vercel.app"]);
});

console.log(`${count} tests, all good`);
