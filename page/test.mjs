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
  assert.deepEqual(outside, ["https://github.com/dpraanav558-glitch/blood-finance", "https://pranavdhabale.vercel.app"]);
});

console.log(`${count} tests, all good`);
