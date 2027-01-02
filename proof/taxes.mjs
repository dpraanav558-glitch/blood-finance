// Claim: the functions of the group "Taxes without any country" do what their rules say.
//
// How the right values are worked out:
//   marginal relief     the tax is worked out twice: as the law has it, and as the most that may be paid, and the smaller
//                       one is what is left; what the two differ by is the relief
//   surcharge           the limits are climbed one by one; the cess on tax and surcharge each
//   credits and losses  a ledger: one credit or loss after the other, with what is used and what is left of each
//   fees in steps       the amount is looked up in the steps
//   part of a month     the date is moved on month by month until it is reached; or the months are listed by name
//   late days           counted on the calendar
//   tax in parts        what is paid on all dates together must be the tax
//   held back in a year all payments of a year go through, and the last state must be that of one payment of their sum
//   rates of slabs      the tax of slabs by slabs, and the next amount is really added, to see what it costs
//
//   node proof/taxes.mjs [seed] [--spoil]
import { proof, ask, Q, sum, day, dayText } from "./kit.mjs";
import { WAYS, money, paid, rowsFault, tableFault, examples } from "./rounding.mjs";

const t = proof("taxes");
const cash = () => t.one([() => t.decimal(0.01, 1000), () => t.decimal(1, 1000000), () => String(t.pick(1, 200) * 5000), () => t.decimal(1, 1000000000), () => "100000"])();
const orNone = () => (t.chance(12) ? "0" : cash());
const way = () => t.one(WAYS);
const maybe = (name, value, standard) => (value === standard && t.chance(50) ? {} : { [name]: value });
const rate = (most = 40) => t.one([() => String(t.pick(0, most)), () => t.decimal(0, most)])();
const rows = (list) => list.map((r) => r.join("=").replace(/=+$/, "")).join(";");
const near = Q("0.0000001");
/** A line of the working with this value, whatever its name is. 0 may be left out. */
const line = (x, what) => (reply) => (x.sign === 0 || reply.answer.steps.some((s) => /^-?\d+(\.\d+)?%?$/.test(s.value) && Q(s.value.replace("%", "")).sub(x).abs().lt(near)) ? "" : `no line has ${what}, ${x.text(8)}`);
const allOf = (...tests) => (reply) => { for (const f of tests) { const why = f(reply); if (why) return why; } return ""; };

// Relief and surcharge ---------------------------------------------------------------------------------------------------
for (let n = 0; n < 220; n++) {
  const limit = String(t.pick(1, 100) * 100000), tax_at_limit = Q(limit).percent(rate()).round(2).text(), round = way();
  const income = t.one([() => limit, () => Q(limit).add(t.decimal(0, 100000)).text(), () => Q(limit).add(t.decimal(0, 100000)).text(), () => Q(limit).add(1).text(), cash, () => "0"])();
  const tax = t.one([() => Q(tax_at_limit).add(t.decimal(0, 200000)).text(), () => tax_at_limit, cash, () => "0"])();
  const over = Q(income).sub(limit), most = Q(tax_at_limit).add(over), left = over.sign > 0 ? Q(tax).min(most) : Q(tax), relief = Q(tax).sub(left);
  t.check("marginal_relief", { income, tax, limit, tax_at_limit, ...maybe("round", round, "2") }, { ...paid(relief, round), test: line(Q(tax).sub(money(relief, round)), "the tax that is left") });
}
// One rupee, dollar or euro above 50 lakh with 10% surcharge: nobody keeps less than at the limit.
t.check("marginal_relief", { income: "5000001", tax: "1443750.33", limit: "5000000", tax_at_limit: "1312500" }, { value: Q("131249.33"), exact: true });
for (const bad of [{ income: "-1" }, { income: undefined }, { limit: "x" }, { tax: "-1" }]) t.refuses("marginal_relief", { income: "100", tax: "10", limit: "50", tax_at_limit: "5", ...bad });

/** Rising numbers for limits and slabs. */
const rising = (count, first) => { const list = [first ?? t.pick(0, 50) * 10000]; while (list.length < count) list.push(list.at(-1) + t.pick(1, 60) * 25000); return list.map(String); };
for (let n = 0; n < 200; n++) {
  const limits = rising(t.pick(1, 5)).map((a) => [a, rate()]), tax = orNone(), round = way(), cess_percent = t.one(["0", "4", rate(10)]);
  const income = t.one([() => t.one(limits)[0], () => Q(t.one(limits)[0]).add("0.01").text(), () => t.decimal(0, 5000000), cash, () => "0"])();
  let percent = Q(0); for (const [above, p] of limits) if (Q(income).gt(above)) percent = Q(p);
  const extra = Q(tax).percent(percent), total = Q(tax).add(extra).add(Q(tax).percent(cess_percent)).add(extra.percent(cess_percent));
  t.check("surcharge", { tax, income, limits: rows(limits), ...maybe("cess_percent", cess_percent, "0"), ...maybe("round", round, "2") }, paid(total, round));
}
const over50 = { tax: "100", income: "60", limits: "50=10;70=15" };
for (const bad of [{ tax: "-1" }, { income: "-1" }, { limits: "50=10;50=15" }, { limits: "70=10;50=15" }, { limits: "50=101" }, { limits: "50=-1" }, { limits: "" }, { cess_percent: "-1" }]) t.refuses("surcharge", { ...over50, ...bad });

// Ledgers ----------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const tax = orNone(), round = way(), credits = t.list(1, t.one([3, 8, 50]), (k) => [`Credit ${k + 1}`, t.one([orNone, () => Q(tax).mul(Q(t.pick(1, 60), 100n)).text(), () => tax])(), t.one(["carried", "lost", "back"])]);
  let left = Q(tax); const table = [], rest = { carried: Q(0), lost: Q(0), back: Q(0) };
  for (const [name, amount, goes] of credits) { let used = Q(0), still = Q(amount); if (left.sign > 0) { used = still.min(left); still = still.sub(used); left = left.sub(used); } rest[goes] = rest[goes].add(still); table.push([name, Q(amount), used, still]); }
  t.check("tax_credit", { tax, credits: rows(credits), ...maybe("round", round, "2") }, { ...paid(left, round), test: round === "2" || round === "none" ? allOf((r) => rowsFault(r, table, { more: (r.answer.tables?.[0]?.rows.length ?? 0) - table.length }), line(rest.back, "what is paid back")) : () => "" });
}
t.refuses("tax_credit", { tax: "-1", credits: "A=5=lost" }); t.refuses("tax_credit", { tax: "10", credits: "A=-5=lost" }); t.refuses("tax_credit", { tax: "10", credits: "A=5=gone" }, /rest/); t.refuses("tax_credit", { tax: "10", credits: "A=5" }, /rest/);
t.refuses("tax_credit", { tax: "10", credits: "" }); t.refuses("tax_credit", { tax: "10", credits: rows(t.list(51, 51, (k) => [`C${k}`, "1", "lost"])) });

for (let n = 0; n < 240; n++) {
  const year = t.pick(2000, 2035), income = orNone(), most_percent = t.one(["100", "100", "80", "50", "0", rate(100)]), order = t.one(["oldest", "oldest", "given"]), round = way();
  const years = new Set(); while (years.size < t.pick(1, 8)) years.add(year - t.pick(1, 15));
  const losses = [...years].map((y) => [y, t.one([cash, () => (income === "0" ? "5" : Q(income).mul(Q(t.pick(1, 70), 100n)).round(2, "up").text())])(), t.one(["", year, year - 1, y + 8, year + t.pick(1, 5)])]).map((l) => (l[2] !== "" && l[2] < l[0] ? [l[0], l[1], l[0]] : l));
  const may = most_percent === "100" ? Q(income) : money(Q(income).percent(most_percent), round).min(income); let room = may, used = Q(0);
  const line_ = [...losses]; if (order === "oldest") line_.sort((a, b) => a[0] - b[0]);
  const table = new Map();
  for (const [y, amount, last] of line_) {
    if (last !== "" && last < year) { table.set(y, [Q(0), Q(0)]); continue; }
    const take = Q(amount).min(room), still = Q(amount).sub(take); room = room.sub(take); used = used.add(take);
    table.set(y, [take, last === "" || last > year ? still : Q(0)]);
  }
  const left = Q(income).sub(used);
  // The limit is rounded and the losses are as they were given, so the income that is left is shown as it is or rounded.
  t.check("losses_carried", { income, year, losses: rows(losses), ...maybe("most_percent", most_percent, "100"), ...maybe("order", order, "oldest"), ...maybe("round", round, "2") }, { value: round === "2" ? left : [left, money(left, round)], exact: round !== "none",
    test: (r) => tableFault(r, "losses", line_.map(([y, amount]) => { const [take, carried] = table.get(y); return { year: String(y), loss: Q(amount), used: take, lost: Q(amount).sub(take).sub(carried), carried }; })) });
}
const old = { income: "1000", year: "2026", losses: "2020=100=2026;2021=50" };
for (const bad of [{ income: "-1" }, { losses: "2026=5" }, { losses: "2027=5" }, { losses: "2020=5;2020=6" }, { losses: "2020=0" }, { losses: "2020=-5" }, { losses: "" }, { most_percent: "101" }, { most_percent: "-1" }, { order: "new" }, { losses: "2020=5=2019" }]) t.refuses("losses_carried", { ...old, ...bad });
// Year after year, until nothing is left of the losses: what is used, lost and left is what there was.
for (let n = 0; n < 40; n++) {
  let list = t.list(1, 5, (k) => [2018 + k, t.decimal(1, 5000), 2018 + k + t.pick(6, 9)]), total = sum(list.map((l) => Q(l[1]))), used = Q(0), lost = Q(0), fault = "";
  const first = rows(list);
  for (let year = 2023; year < 2036 && list.length; year++) {
    const income = t.decimal(0, 3000), r = ask("losses_carried", { income, year, losses: rows(list), most_percent: "80" });
    if (!r.ok) { fault = r.error; break; }
    let take = Q(income).sub(r.value); used = used.add(take); const now = [];
    for (const [y, a, last] of list) { const u = Q(a).min(take), rest = Q(a).sub(last < year ? 0 : u); if (last >= year) take = take.sub(u); if (last <= year) lost = lost.add(rest); else if (rest.sign) now.push([y, rest.text(), last]); }
    if (take.sign) fault = `in ${year} more was used than there is`;
    list = now;
  }
  t.holds("losses_carried", { first }, !fault && used.add(lost).add(sum(list.map((l) => Q(l[1])))).eq(total), fault || "used, lost and left together are not what there was");
}

// Fees -------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 220; n++) {
  const steps = rising(t.pick(1, 6), 0).map((a) => [a, t.one(["0", t.decimal(0, 5000), String(t.pick(0, 50) * 100)]), t.one(["0", t.decimal(0, 5, 3), String(t.pick(0, 20))])]), on = t.one(["part", "whole"]), round = way();
  const amount = t.one([() => "0", () => t.one(steps)[0], () => Q(t.one(steps)[0]).add("0.01").text(), () => t.decimal(0, 5000000), cash])();
  const at = [...steps].reverse().find((s) => Q(amount).gt(s[0])) ?? steps[0], base = on === "part" ? Q(amount).sub(at[0]) : Q(amount);
  t.check("stepped_fee", { amount, steps: rows(steps), ...maybe("on", on, "part"), ...maybe("round", round, "2") }, paid(Q(at[1]).add(base.percent(at[2])), round));
}
for (const bad of [{ amount: "-1" }, { steps: "5=1=1" }, { steps: "0=1=1;0=2=2" }, { steps: "0=-1=1" }, { steps: "0=1=-1" }, { steps: "" }, { steps: "0=1=1;50=2=2;20=3=3" }, { steps: rows(t.list(51, 51, (k) => [k, 1, 1])) }, { on: "all" }]) t.refuses("stepped_fee", { amount: "10", steps: "0=5=1", ...bad });

const two = (n) => String(n).padStart(2, "0"), ymd = (n) => dayText(n).split("-").map(Number);
const lastDay = (y, m) => ymd(day(m === 12 ? `${y + 1}-01-01` : `${y}-${two(m + 1)}-01`) - 1)[2];
for (let n = 0; n < 240; n++) {
  let from = day(t.date("2000-01-01", "2035-12-31")); if (t.chance(40)) { const [y, m] = ymd(from); from = day(`${y}-${two(m)}-${two(lastDay(y, m))}`) - t.one([0, 0, 1, 2]); }
  let to = from + t.one([0, 1, t.pick(0, 62), t.pick(0, 1500)]); if (t.chance(40)) { const [y, m] = ymd(to), d = day(`${y}-${two(m)}-${two(Math.min(ymd(from)[2], lastDay(y, m)))}`) + t.one([0, 0, 1, -1]); if (d >= from) to = d; }
  const amount = orNone(), percent_month = t.one(["1", "1.5", "0", t.decimal(0, 5)]), month = t.one(["dates", "calendar"]), round = way(), names = new Set();
  let count = 0;
  if (month === "calendar") { for (let d = from; d <= to; d++) names.add(dayText(d).slice(0, 7)); count = from === to ? 0 : names.size; }
  else for (let [y, m, d] = ymd(from), there = from; there < to;) { m += 1; if (m > 12) { m = 1; y += 1; } there = day(`${y}-${two(m)}-${two(Math.min(d, lastDay(y, m)))}`); count += 1; }
  t.check("interest_by_months", { amount, percent_month, from: dayText(from), to: dayText(to), month, ...maybe("round", round, "2") }, { ...paid(Q(amount).percent(percent_month).mul(count), round), test: line(Q(count), "the number of months") });
}
t.refuses("interest_by_months", { amount: "5", percent_month: "1", from: "2026-02-01", to: "2026-01-31", month: "dates" }); t.refuses("interest_by_months", { amount: "-5", percent_month: "1", from: "2026-01-01", to: "2026-01-31", month: "dates" }); t.refuses("interest_by_months", { amount: "5", percent_month: "1", from: "2026-01-01", to: "2026-01-31" }, /month/);

for (let n = 0; n < 200; n++) {
  const due = day(t.date("2020-01-01", "2030-12-31")), done = due + t.one([0, 1, -1, t.pick(-50, 50), t.pick(0, 900)]), a_day = t.one([() => String(t.pick(0, 50) * 10), () => t.decimal(0, 500), () => "0"])(), most = t.one([undefined, "5000", "0", t.decimal(0, 50000)]), free_days = t.one([0, 0, 1, t.pick(0, 40)]);
  let fee = Q(0); for (let d = due + 1, k = 1; d <= done; d++, k++) if (k > free_days) fee = fee.add(a_day);
  if (most !== undefined) fee = fee.min(most);
  t.check("late_fee", { a_day, due: dayText(due), done: dayText(done), most, ...maybe("free_days", free_days, 0) }, { value: fee, exact: true });
}
t.refuses("late_fee", { a_day: "-1", due: "2026-01-01", done: "2026-01-05" }); t.refuses("late_fee", { a_day: "1", due: "2026-01-01", done: "2026-01-05", most: "-1" }); t.refuses("late_fee", { a_day: "1", due: "2026-01-01", done: "2026-01-05", free_days: "-1" }); t.refuses("late_fee", { a_day: "1", due: "2026-02-30", done: "2026-01-05" });

// Smallest tax, parts of a year, tax held back -----------------------------------------------------------------------
for (let n = 0; n < 150; n++) {
  const tax = orNone(), percent = t.one(["15", "0", "100", rate(40)]), round = way(), profit = t.one([orNone, () => `-${cash()}`, () => (percent === "0" ? "7" : Q(tax).mul(100).div(percent).round(2).text())])();
  const least = money(Q(profit).max(0).percent(percent), round), value = Q(tax).max(least);
  // The description says that the second one is rounded. When the normal tax is the larger one, it stays as it is.
  t.check("minimum_tax", { tax, profit, percent, ...maybe("round", round, "2") }, { value, exact: round !== "none", test: line(value.sub(tax), "how much more it is") });
}
t.refuses("minimum_tax", { tax: "-1", profit: "5", percent: "15" }); t.refuses("minimum_tax", { tax: "1", profit: "5", percent: "101" }); t.refuses("minimum_tax", { tax: "1", profit: "5", percent: "-1" });

for (let n = 0; n < 150; n++) {
  const tax = orNone(), round = way(), count = t.pick(1, 8), set = new Set(); while (set.size < count - 1) set.add(t.pick(1, 99)); const percents = [...set].sort((a, b) => a - b).concat(t.chance(85) ? 100 : 99.5).map(String); if (t.chance(15)) percents.splice(t.pick(0, percents.length - 1), 0, percents[0]); percents.sort((a, b) => a - b);
  let d = day(t.date("2020-01-01", "2030-12-31")); const parts = percents.map((p) => [dayText(d += t.pick(1, 120)), p]);
  let before = Q(0); const table = parts.map(([date, p]) => { const all = money(Q(tax).percent(p), round), row = [date, Q(p), all, all.sub(before)]; before = all; return row; });
  t.check("advance_tax_plan", { tax, parts: parts.map((p) => p.join("=")).join(" "), ...maybe("round", round, "2") }, { value: before, exact: round !== "none", test: (r) => { const tb = r.answer.tables?.[0]; return tb ? rowsFault(r, table, { more: tb.rows.length - table.length }) : "there is no table"; } });
}
const parts_ = (parts) => t.refuses("advance_tax_plan", { tax: "100", parts });
parts_("2026-06-15=45 2026-09-15=15"); parts_("2026-09-15=15 2026-06-15=45"); parts_("2026-09-15=101"); parts_("2026-09-15=-1"); parts_(""); parts_("2026-09-15=15 2026-09-15=45"); t.refuses("advance_tax_plan", { tax: "-100", parts: "2026-06-15=100" });

for (let n = 0; n < 280; n++) {
  const amount = cash(), percent = t.one([rate(30), "10", "0", "100"]), by = t.one(["payment", "year"]), on = t.one(["all", "this", "above"]), round = way(), paid_before = by === "year" ? orNone() : undefined, all = Q(amount).add(paid_before ?? 0);
  const limit = t.one([() => "0", () => all.text(), () => all.sub("0.01").text(), () => all.mul(Q(t.pick(1, 99), 100n)).text(), cash])(), held_before = by === "year" ? t.one(["0", "0", Q(paid_before).percent(percent).round(2).text(), t.decimal(0, 1000)]) : undefined;
  let held = Q(0);
  if (all.gt(limit)) held = on === "this" ? Q(amount).percent(percent) : (on === "all" ? all : all.sub(limit)).percent(percent).sub(held_before ?? 0);
  const value = money(held.max(0), round).min(amount); // never more than the payment, also after rounding
  t.check("tax_withheld", { amount, percent, ...maybe("limit", limit, "0"), ...maybe("by", by, "payment"), ...maybe("on", on, "all"), paid_before, held_before, ...maybe("round", round, "2") }, { value, exact: round !== "none", test: line(Q(amount).sub(value), "what is paid out") });
}
for (const bad of [{ amount: "0" }, { amount: "-5" }, { percent: "101" }, { percent: "-1" }, { limit: "-1" }, { by: "month" }, { on: "x" }, { by: "year", paid_before: "-1" }, { by: "year", held_before: "-1" }]) t.refuses("tax_withheld", { amount: "100", percent: "10", ...bad });
t.refuses("tax_withheld", { amount: "100", percent: "10", paid_before: "50" }, /year/); t.refuses("tax_withheld", { amount: "100", percent: "10", held_before: "50" }, /year/);
for (let n = 0; n < 50; n++) { // a whole year, payment by payment: in the end as much is held back as from one payment of the sum
  const on = t.one(["all", "above"]), percent = String(t.pick(1, 20)), limit = String(t.pick(0, 60) * 1000), payments = t.list(2, 8, () => String(t.pick(10, 400) * 100)); let before = Q(0), held = Q(0), fault = "";
  for (const amount of payments) { const r = ask("tax_withheld", { amount, percent, limit, by: "year", on, paid_before: before.text(), held_before: held.text() }); if (!r.ok) { fault = r.error; break; } before = before.add(amount); held = held.add(r.value); }
  const one = ask("tax_withheld", { amount: before.text(), percent, limit, on });
  // With the whole sum taxed, the payment that passes the limit can be too small for all of it. Then the next ones bring the rest.
  const capped = on === "all" && held.lt(one.value ?? 0);
  t.holds("tax_withheld", { on, percent, limit, payments }, !fault && (held.eq(one.value) || (capped && Q(payments.at(-1)).lt(Q(one.value)))), fault || `${held} in parts, ${one.value} at once`);
}

// Abroad, rates, wear ----------------------------------------------------------------------------------------------------
for (let n = 0; n < 160; n++) {
  const income = cash(), foreign_income = t.one([() => "0", () => income, () => Q(income).mul(Q(t.pick(1, 99), 100n)).text()])(), tax = Q(income).percent(rate(45)).round(2).text(), round = way(), share = Q(foreign_income).div(income).mul(tax);
  const foreign_tax = t.one([() => "0", () => Q(foreign_income).percent(rate(45)).text(), cash, () => share.round(2).text()])(), credit = money(share.min(foreign_tax), round).min(foreign_tax).min(tax);
  // The most is the tax that was paid abroad and no more, so what is rounded up beyond that is a fault as well.
  t.check("foreign_tax_credit", { foreign_income, foreign_tax, income, tax, ...maybe("round", round, "2") }, { value: credit, exact: round !== "none", test: allOf(line(Q(tax).sub(credit), "the tax left at home"), line(share.lt(foreign_tax) && credit.cmp(foreign_tax) <= 0 ? Q(foreign_tax).sub(credit).max(0) : Q(0), "the foreign tax without a credit")) });
}
for (const bad of [{ foreign_income: "1001" }, { foreign_income: "-1" }, { income: "0" }, { foreign_tax: "-1" }, { tax: "-1" }]) t.refuses("foreign_tax_credit", { foreign_income: "100", foreign_tax: "10", income: "1000", tax: "200", ...bad });

for (let n = 0; n < 180; n++) {
  const slabs = rising(t.pick(1, 7), 0).map((a) => [a, t.one(["0", rate(45)])]), income = t.one([() => "0", () => t.one(slabs)[0], () => t.decimal(0, 5000000), () => t.decimal(0, 300000)])();
  const taxOf = (x) => slabs.reduce((a, [from, p], k) => { const top = slabs[k + 1] ? Q(slabs[k + 1][0]).min(x) : Q(x); return top.gt(from) ? a.add(top.sub(from).percent(p)) : a; }, Q(0));
  const tax = taxOf(Q(income)), more = Q("0.001"), next = taxOf(Q(income).add(more)).sub(tax).div(more).mul(100);
  t.check("tax_rates_of", { income, slabs: rows(slabs) }, { value: Q(income).sign ? tax.div(income).mul(100) : Q(0), test: line(next, "the rate on the next amount") });
}
for (const bad of [{ income: "-1" }, { slabs: "5=5" }, { slabs: "0=5;0=6" }, { slabs: "0=5;20=6;10=7" }, { slabs: "0=-5" }, { slabs: "" }]) t.refuses("tax_rates_of", { income: "10", slabs: "0=5", ...bad });

const same = (given, want) => Q(given).sub(want).abs().lt(Q("0.000000000001"));
const SCHEDULES = ["20 32 19.2 11.52 11.52 5.76", "33.33 44.45 14.81 7.41", "40 60", "100", "10 20 30", "0 50 50", "14.29 24.49 17.49 12.49 8.93 8.92 8.93 4.46"];
for (let n = 0; n < 170; n++) {
  const cost = cash(), round = way(); let percents = t.one(SCHEDULES).split(" ");
  if (t.chance(40)) { percents = []; let left = Q(100); for (let k = t.pick(1, 12); k > 0; k--) { const p = left.mul(Q(t.pick(0, 90), 100n)).round(2); percents.push(p.text()); left = left.sub(p); } if (t.chance(50) && left.sign) percents.push(left.text()); }
  const full = sum(percents.map((p) => Q(p))).eq(100); let gone = Q(0);
  const table = percents.map((p, k) => { const wear = full && k === percents.length - 1 ? Q(cost).sub(gone) : money(Q(cost).percent(p), round).min(Q(cost).sub(gone)); gone = gone.add(wear); return [String(k + 1), wear, Q(cost).sub(gone)]; });
  const asked = { cost, percents: percents.join(" "), ...maybe("round", round, "2") };
  t.check("depreciation_by_table", asked, { test: (r) => {
    if (r.value !== null) return `the value is ${r.value}`;
    if (r.answer.rows.length !== table.length) return `${r.answer.rows.length} years, not ${table.length}`;
    for (const [k, [year, wear, left]] of table.entries()) { const row = r.answer.rows[k]; if (String(row.year) !== year || !same(row.charge, wear) || !same(row.closing, left) || !same(row.opening, left.add(wear))) return `year ${year} is ${JSON.stringify(row)}, and must wear ${wear} to ${left}`; }
    return full && table.at(-1)[2].sign ? "something is left at the end" : "";
  } });
}
for (const bad of [{ cost: "0" }, { cost: "-5" }, { percents: "60 41" }, { percents: "-1 50" }, { percents: "" }, { percents: Array(101).fill("0.5").join(" ") }]) t.refuses("depreciation_by_table", { cost: "1000", percents: "50 50", ...bad });
examples(t, (f) => f.group === "Taxes without any country");
t.end();
