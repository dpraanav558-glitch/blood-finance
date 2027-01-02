// Claim: money that comes late, a sinking fund, savings accounts and the dividend of a co-operative (version 1.6) give what their
// descriptions say, refuse what would mislead, add up to the last digit, and every printed line gives its result again.
//
// How the right values are worked out, from the descriptions alone:
//   payment order      the payment is a heap of money, and every open part is a pot. All pots are put in a row, and the heap fills them.
//   days late          the days are walked on a calendar, and each bill is put into its group by its own day.
//   dunning            every day of a bill has its rate; days that follow each other with the same step are one stretch.
//   sinking fund       an account, period by period. With no rounding the payment alone must end at the goal.
//   savings account    day by day, for every way: the interest of a day, the lowest or the average balance of a month are looked up
//                      in the list of all days.
//   steps of interest  the balance is filled into the steps from below.
//   co-operative       units of money are counted out one by one, so that nothing is left.
// Money that is rounded must be exactly right, and so must every sum of it. Numbers that are not rounded may be off by 1 in
// 10^14. The names, the order and every cell of all tables are compared.
//
//   node proof/late_money.mjs             the same cases for everybody
//   node proof/late_money.mjs 7           other cases
//   node proof/late_money.mjs --spoil     changes some replies on purpose, and must find all of these
import { proof, ask, Q, sum, day, dayText } from "./kit.mjs";
import { tableTools } from "./tables.mjs";
import { purseTools, openEnd, fix, back, times, over, periodRate, walkSavings, walkGrowth, shareUnits, PERIODS } from "./purse.mjs";

const t = proof("late_money");
const lateTables = tableTools(t), { ways: lateWays, roundAs: lateRound, give: lateGive } = lateTables;
const { checkWhole: lateCheck, purse: lateMoney, rate: lateRate, maybe: lateMaybe, names: lateNames, split: lateSplit, every: lateEvery } = purseTools(t, lateTables);
const NOUGHT = Q(0), DOT = Q(1n, 10n ** 45n);
const lateRounder = (how) => { const r = lateRound(how); return (x) => r((typeof x === "bigint" ? back(x) : Q(x)).round(40)); };
const lateAll = (x) => openEnd(typeof x === "bigint" ? back(x) : Q(x));
const byDay = (a, b) => (a < b ? -1 : a > b ? 1 : 0);

// Money that comes late --------------------------------------------------------------------------------------------------------------
const ORDERS = ["charges-interest-principal", "interest-charges-principal", "interest-principal-charges", "charges-principal-interest", "principal-interest-charges", "principal-charges-interest"];
for (let i = 0; i < 190; i++) {
  const round = t.one(lateWays), m = lateRounder(round), few = ["2026-05-05", "2026-06-05", "2026-07-05", "2025-12-31"], part = (top) => (t.chance(25) ? undefined : lateMoney(top, true));
  const items = lateNames(t.pick(1, 8), ["May", "June", "July", "Rent", "Card"]).map((n) => [n, part(500), part(2000), part(9000), t.chance(20) ? undefined : t.chance(50) ? t.one(few) : t.date("2025-01-01", "2026-12-31")]), order = t.one(ORDERS), by = t.one(["item", "part"]), all = sum(items.flatMap((x) => x.slice(1, 4).map((v) => Q(v ?? 0))));
  const payment = t.chance(6) ? "0" : t.chance(8) ? m(all).text() : all.mul(t.pick(1, 120)).div(100).round(t.pick(0, 3)).text();
  // the pots in the order in which they are filled
  const sorted = items.map((x, k) => ({ name: x[0], charges: m(x[1] ?? 0), interest: m(x[2] ?? 0), principal: m(x[3] ?? 0), due: x[4] ?? "9999", k })).sort((a, b) => byDay(a.due, b.due) || a.k - b.k), words = order.split("-");
  const pots = by === "item" ? sorted.flatMap((x) => words.map((w) => [x, w])) : words.flatMap((w) => sorted.map((x) => [x, w])); let heap = m(payment); const paid = new Map(sorted.map((x) => [x, { charges: NOUGHT, interest: NOUGHT, principal: NOUGHT }]));
  for (const [x, w] of pots) { const p = heap.min(x[w]); paid.get(x)[w] = p; heap = heap.sub(p); }
  const rows = sorted.map((x) => { const p = paid.get(x); return [x.name, p.charges, p.interest, p.principal, x.charges.add(x.interest).add(x.principal).sub(p.charges).sub(p.interest).sub(p.principal)]; }), total = [1, 2, 3, 4].map((c) => sum(rows.map((r) => r[c]))), owed = sum(sorted.flatMap((x) => [x.charges, x.interest, x.principal]));
  lateCheck("payment_order", { payment, items: lateGive(["name", "charges", "interest", "principal", "due"], items), order, by, round }, {
    value: total[3], steps: { "owed before": owed, "paid for charges": total[0], "paid for interest": total[1], "paid for principal": total[2], "left over": heap, "still owed": total[3] },
    tables: { Items: { columns: ["item", "charges", "interest", "principal", "still owed"], rows: [...rows, ["total", ...total]] } },
  });
}
t.refuses("payment_order", { payment: -1, items: "A=1=1=1", order: ORDERS[0], by: "item" }, /below 0/);
t.refuses("payment_order", { payment: 1, items: "A=1=1=1;A=2", order: ORDERS[0], by: "item" }, /A/);
t.refuses("payment_order", { payment: 1, items: "A=1=1=1", order: "charges", by: "item" }, /charges/);
t.refuses("payment_order", { payment: 1, items: "A=1=-1=1", order: ORDERS[0], by: "item" }, /below 0|0 or more/);

const aroundDay = (on) => dayText(day(on) + (t.chance(20) ? t.pick(0, 40) : -t.pick(0, t.chance(20) ? 700 : 130)));
for (let i = 0; i < 160; i++) {
  const on = t.date("2024-01-01", "2028-12-31"), own = t.chance(50), limits = own ? [...new Set(t.list(1, 6, () => t.pick(1, 200)))].sort((a, b) => a - b) : [30, 60, 90], bills = t.list(1, 14, (k) => [`Bill ${k + 1}`, t.chance(12) ? dayText(day(on) - t.one(limits) - t.pick(0, 1)) : aroundDay(on), lateMoney(9000, true)]);
  const groups = ["not late", ...limits.map((l, k) => `${k ? limits[k - 1] + 1 : 1} to ${l}`), `more than ${limits.at(-1)}`], rows = bills.map(([n, d, a]) => { let late = 0; for (let x = day(d); x < day(on); x++) late += 1; let g = 0; if (late) { g = 1; while (g <= limits.length && late > limits[g - 1]) g += 1; } return [n, d, Q(a), Q(late), groups[g]]; });
  const open = sum(rows.map((r) => r[2])), lateOnes = rows.filter((r) => r[3].sign), late = sum(lateOnes.map((r) => r[2])), part = (x) => (open.sign ? x.div(open).mul(100) : null), longest = Math.max(0, ...rows.map((r) => r[3].toNumber()));
  lateCheck("days_late", { on, bills: lateGive(["name", "due", "amount"], bills), limits: own ? limits.join(" ") : undefined }, {
    value: late, steps: { open, "late in percent": part(late), "average days late": late.sign ? lateAll(sum(lateOnes.map((r) => r[2].mul(r[3]))).div(late)) : null, longest: Q(longest), late },
    tables: { Bills: { columns: ["bill", "due", "amount", "days late", "group"], rows }, Groups: { columns: ["group", "bills", "amount", "part in percent"], rows: [...groups.map((g) => { const in_ = rows.filter((r) => r[4] === g), a = sum(in_.map((r) => r[2])); return [g, Q(in_.length), a, part(a)]; }), ["total", Q(rows.length), open, open.sign ? Q(100) : null]] } },
  });
}
t.refuses("days_late", { on: "2026-07-15", bills: "" }, /bill/);
t.refuses("days_late", { on: "2026-07-15", bills: "A=2026-07-01=-5" }, /below 0|0 or more/);
t.refuses("days_late", { on: "2026-07-15", bills: "A=2026-07-01=5", limits: "30 30" }, /rise|higher/);
t.refuses("days_late", { on: "2026-07-15", bills: "A=2026-07-01=5", limits: "30.5" }, /whole/);
t.refuses("days_late", { on: "2026-02-30", bills: "A=2026-07-01=5" }, /2026-02-30|day/);

const leap = (y) => (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
/** The part of a year between two days, by each rule of counting. */
const yearPart = (rule, from, to, matures) => {
  if (rule === "act365" || rule === "act360") return Q(day(to) - day(from)).div(rule === "act365" ? 365 : 360);
  if (rule === "actact") { const count = new Map(); for (let d = day(from); d < day(to); d++) { const y = Number(dayText(d).slice(0, 4)); count.set(y, (count.get(y) ?? 0) + 1); } return sum([...count].map(([y, n]) => Q(n).div(leap(y) ? 366 : 365))); }
  let [y1, m1, d1] = from.split("-").map(Number), [y2, m2, d2] = to.split("-").map(Number); const endOfFeb = (y, m, d) => m === 2 && d === (leap(y) ? 29 : 28);
  if (rule === "euro") { d1 = Math.min(d1, 30); d2 = Math.min(d2, 30); }
  else if (rule === "isda") { if (endOfFeb(y1, m1, d1) || d1 === 31) d1 = 30; if ((endOfFeb(y2, m2, d2) && to !== matures) || d2 === 31) d2 = 30; }
  else { if (rule === "us" && endOfFeb(y1, m1, d1)) { if (endOfFeb(y2, m2, d2)) d2 = 30; d1 = 30; } if (d1 === 31) d1 = 30; if (d2 === 31 && d1 === 30) d2 = 30; }
  return Q((y2 - y1) * 360 + (m2 - m1) * 30 + d2 - d1).div(360);
};
for (let i = 0; i < 190; i++) {
  const round = t.one(lateWays), m = lateRounder(round), on = t.date("2024-01-01", "2028-12-31"), rule = t.one(["act365", "act360", "actact", "bond", "us", "euro", "isda"]), matures = rule === "isda" ? (t.chance(20) ? on : "2035-02-28") : undefined, percent = lateRate(0, 20), bills = t.list(1, 8, (k) => [`Bill ${k + 1}`, aroundDay(on), lateMoney(20000, true)]);
  const reminders = lateMaybe(75, () => [...new Set(t.list(1, 4, () => t.chance(15) ? Math.max(1, day(on) - day(bills[0][1])) : t.pick(1, 120)))].sort((a, b) => a - b).map((d) => [String(d), lateMaybe(75, () => lateMoney(300, true)), lateMaybe(60, () => lateRate(0, 24))]));
  const rows = bills.map(([n, due, a]) => {
    const late = Math.max(0, day(on) - day(due)), reached = (reminders ?? []).filter((r) => late > 0 && late >= Number(r[0])), cuts = [[due, percent]]; for (const r of reached) if (r[2] !== undefined) cuts.push([dayText(day(due) + Number(r[0])), r[2]]); // a step with a fee only changes no interest, and so it cuts nothing
    const interest = late ? m(sum(cuts.map(([from, rate], k) => m(a).mul(rate).div(100).mul(yearPart(rule, from, cuts[k + 1]?.[0] ?? on, matures))))) : NOUGHT, fees = sum(reached.map((r) => m(r[1] ?? 0)));
    return [n, due, m(a), Q(late), Q(reached.length), interest, fees, m(a).add(interest).add(fees)];
  }), total = (c) => sum(rows.map((r) => r[c]));
  lateCheck("dunning", { on, bills: lateGive(["name", "due", "amount"], bills), percent, rule, reminders: reminders && lateGive(["days", "fee", "percent"], reminders), matures, round }, {
    value: total(7), steps: { bills: total(2), interest: total(5), fees: total(6), "to pay": total(7) },
    tables: { Bills: { columns: ["bill", "due", "amount", "days late", "step", "interest", "fees", "to pay"], rows: [...rows, ["total", null, total(2), null, null, total(5), total(6), total(7)]] } },
  });
}
// 36,500 at 10% is 10 a day: 10 days, then 5 days at 20%, and a fee on the tenth day
lateCheck("dunning", { on: "2026-07-16", bills: "A=2026-07-01=36500", percent: 10, rule: "act365", reminders: "10=7=20" }, { value: Q(36707) });
lateCheck("dunning", { on: "2026-07-11", bills: "A=2026-07-01=36500", percent: 10, rule: "act365", reminders: "10=7=20" }, { value: Q(36607) });
lateCheck("dunning", { on: "2026-07-01", bills: "A=2026-07-01=36500", percent: 10, rule: "act365", reminders: "10=7=20" }, { value: Q(36500) });
// a reminder on the 31st that only asks for a fee: from 14 August to 2 September are 18 days of 30E or bond, with the fee and without it
for (const rule of ["bond", "us", "euro"]) for (const reminders of [undefined, "17=5"]) lateCheck("dunning", { on: "2027-09-02", bills: "A=2027-08-14=36000", percent: 10, rule, reminders }, { value: Q(reminders ? 36185 : 36180) });
t.refuses("dunning", { on: "2026-07-16", bills: "A=2026-07-01=36500", percent: 10, rule: "act365", reminders: "10=7=20;10=8" }, /rise|higher|after/);
t.refuses("dunning", { on: "2026-07-16", bills: "A=2026-07-01=36500", percent: 10, rule: "isda" }, /matures/);
t.refuses("dunning", { on: "2026-07-16", bills: "A=2026-07-01=36500", percent: 10, rule: "act365", matures: "2026-09-09" }, /matures|isda/);
t.refuses("dunning", { on: "2026-07-16", bills: "A=2026-07-01=36500", percent: -1, rule: "act365" }, /percent|rate|below 0/);

// Saving --------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const round = t.one(lateWays), m = lateRounder(round), goal = lateMoney(900000), count = t.chance(8) ? t.pick(60, 200) : t.pick(1, 30), percent = lateRate(t.chance(10) ? -12 : 0, 14), split = lateSplit(), start_amount = lateMaybe(45, () => Q(goal).mul(t.pick(0, 108)).div(100).round(2).text()), every = lateEvery(), n = PERIODS[every ?? "month"], when = t.one([undefined, "end", "beginning"]), first = when === "beginning", r = periodRate(percent, n, split);
  const input = { goal, percent, count, split, start_amount, every, when, round }, G = m(goal), S = m(start_amount ?? 0), growth = walkGrowth(r, count), ready = times(fix(S), growth), one = walkSavings(0n, 10n ** 60n, r, count, when ?? "end"); if (!G.sign || (round === "none" && count > 30)) continue; // without rounding each interest is cut after 15 decimals, and that grows with the years
  if (ready >= fix(G)) { t.refuses("sinking_fund", input, /start|already|reach/); continue; }
  const P = m(over(fix(G) - ready, one)); let fund = S; const rows = [];
  for (let k = 1; k <= count; k++) {
    let pay, interest;
    if (first) { const need = m(back(over(fix(G), 10n ** 60n + r)).sub(fund)).max(0); pay = k === count ? need : P.min(need); interest = k === count && need.sign ? G.sub(fund).sub(pay) : m(times(fix(fund.add(pay)), r)); }
    else { interest = m(times(fix(fund), r)); const need = G.sub(fund).sub(interest).max(0); pay = k === count ? need : P.min(need); }
    fund = fund.add(interest).add(pay); rows.push([Q(k), interest, pay, fund]);
  }
  lateCheck("sinking_fund", input, {
    value: P, steps: { growth: lateAll(growth).add(DOT), "from the start": S.sign ? lateAll(ready).add(DOT) : null, "still needed": S.sign ? lateAll(fix(G) - ready).add(DOT) : null, "each payment adds": lateAll(one), "interest in all": sum(rows.map((x) => x[1])), "last payment": rows.at(-1)[2], payment: P },
    tables: { Fund: { columns: ["number", "interest", "payment", "fund"], rows: [...rows, ["total", sum(rows.map((x) => x[1])), sum(rows.map((x) => x[2])), null]] } },
  });
  const other = ask("savings_needed", { goal: G, percent, count, split, start_amount: S, every, when, round });
  if (other.ok && round !== "none") t.holds("sinking_fund", input, Q(other.value).eq(P), `savings_needed gives ${other.value}`);
}
lateCheck("sinking_fund", { goal: 1000, percent: 0, count: 3, split: "root" }, { value: Q("333.33"), tables: { Fund: { rows: [["1", NOUGHT, Q("333.33"), Q("333.33")], ["2", NOUGHT, Q("333.33"), Q("666.66")], ["3", NOUGHT, Q("333.34"), Q(1000)], ["total", NOUGHT, Q(1000), null]] } } });
lateCheck("sinking_fund", { goal: 210, percent: 10, count: 2, split: "root", every: "year" }, { value: Q(100) });
t.refuses("sinking_fund", { goal: 210, percent: 10, count: 2, split: "root", start_amount: 300 }, /./);
t.refuses("sinking_fund", { goal: 0, percent: 10, count: 2, split: "root" }, /goal|above 0/);
t.refuses("sinking_fund", { goal: 10, percent: 10, count: 1201, split: "root" }, /1200/);

const lastOf = (d) => { const x = new Date(d * 864e5); return Math.round(Date.UTC(x.getUTCFullYear(), x.getUTCMonth() + 1, 0) / 864e5); };
const MONTHS = { month: 1, quarter: 3, "half-year": 6, year: 12 };
for (let i = 0; i < 230; i++) {
  const round = t.one(lateWays), m = lateRounder(round), by = t.one(["daily", "daily", "lowest", "average"]), added = t.one(["end", "month", "quarter", "half-year", "year"]); let a = t.pick(day("2023-06-01"), day("2028-03-31")), b = a + (t.chance(10) ? t.pick(0, 3) : t.pick(0, t.chance(15) ? 800 : 220));
  if (by !== "daily") { a = day(`${dayText(a).slice(0, 7)}-01`); b = lastOf(b); }
  const balance = lateMoney(90000, true), percent = lateRate(0, 9), year = by === "daily" ? t.one([undefined, "365", "360", "actual"]) : undefined, low_from = by === "lowest" ? lateMaybe(70, () => t.one([1, 5, 10, 10, 28, t.pick(1, 28)])) : undefined, moves = lateMaybe(85, () => t.list(1, 10, () => [dayText(t.chance(15) ? t.one([a, b, lastOf(a) <= b ? lastOf(a) : a]) : t.pick(a, b)), (t.chance(40) ? "-" : "") + lateMoney(20000)]));
  const input = { balance, percent, from: dayText(a), to: dayText(b), by, added, moves: moves && moves.map((x) => x.join("=")).join(" "), year, low_from, round };
  const M = (moves ?? []).map(([d, x]) => [day(d), m(x)]), perDay = new Map(); for (const [d, x] of M) perDay.set(d, (perDay.get(d) ?? NOUGHT).add(x));
  let has = m(balance), open = NOUGHT, whole = NOUGHT, short = false, list = []; // `open`: the interest that is not added yet
  const rows = [], add = [], month = [];
  const closeRow = (d) => { if (list.length) rows.push([dayText(list[0][0]), dayText(d), list[0][1], Q(list.length), sum(list.map((x) => x[2]))]); list = []; };
  for (let d = a; d <= b; d++) {
    has = has.add(perDay.get(d) ?? 0); if (has.sign < 0) { short = true; break; }
    const text = dayText(d), Y = Number(text.slice(0, 4)), date = Number(text.slice(8)), ends = d === lastOf(d), mm = Number(text.slice(5, 7));
    if (by === "daily") { if (list.length && !list[0][1].eq(has)) closeRow(d - 1); const x = has.mul(percent).div(100).div(year === "360" ? 360 : year === "actual" && leap(Y) ? 366 : 365); list.push([d, has, x]); open = open.add(x); }
    else { month.push([date, has]); if (ends) { const from = month.filter((x) => x[0] >= (low_from ?? 1)), counts = by === "lowest" ? from.map((x) => x[1]).reduce((p, q) => p.min(q)) : sum(month.map((x) => x[1])).div(month.length), x = counts.mul(percent).div(1200); rows.push([`${text.slice(0, 7)}-01`, text, lateAll(counts), Q(month.length), x]); open = open.add(x); month.length = 0; } }
    if (d === b || (added !== "end" && ends && mm % MONTHS[added] === 0)) { if (by === "daily") closeRow(d); const x = m(open); has = has.add(x); whole = whole.add(x); open = NOUGHT; add.push([text, x, has]); }
  }
  if (short) { t.refuses("savings_interest", input, /below 0|more than|not enough/); continue; }
  lateCheck("savings_interest", input, {
    value: whole, steps: { "paid in and out": sum(M.map((x) => x[1])), "balance at the end": has, interest: whole },
    tables: { Interest: { columns: ["from", "to", "balance", "days", "interest"], rows: rows.map((r) => [...r.slice(0, 4), lateAll(r[4])]) }, Added: { columns: ["date", "interest", "balance"], rows: add } },
  });
}
// 36,500 at 10% is 10 a day. 31 days; then 30 days in which the last ten have 73,000
lateCheck("savings_interest", { balance: 36500, percent: 10, from: "2026-01-01", to: "2026-01-31", by: "daily", added: "month" }, { value: Q(310) });
lateCheck("savings_interest", { balance: 36500, percent: 10, from: "2026-04-01", to: "2026-04-30", by: "daily", added: "end", moves: "2026-04-21=36500" }, { value: Q(400) });
lateCheck("savings_interest", { balance: 12000, percent: 10, from: "2026-04-01", to: "2026-04-30", by: "lowest", low_from: 10, added: "end", moves: "2026-04-05=-6000 2026-04-10=6000 2026-04-30=-2400" }, { value: Q(80) });
lateCheck("savings_interest", { balance: 12000, percent: 10, from: "2026-04-01", to: "2026-04-30", by: "average", added: "end", moves: "2026-04-16=12000" }, { value: Q(150) });
t.refuses("savings_interest", { balance: 100, percent: 10, from: "2026-04-02", to: "2026-04-30", by: "lowest", added: "end" }, /first|month/);
t.refuses("savings_interest", { balance: 100, percent: 10, from: "2026-04-01", to: "2026-04-29", by: "average", added: "end" }, /last|month/);
t.refuses("savings_interest", { balance: 100, percent: 10, from: "2026-04-01", to: "2026-04-29", by: "daily", added: "end", moves: "2026-05-01=5" }, /2026-05-01/);
t.refuses("savings_interest", { balance: 100, percent: 10, from: "2026-04-01", to: "2026-03-29", by: "daily", added: "end" }, /to|before/);
t.refuses("savings_interest", { balance: 100, percent: 10, from: "2026-04-01", to: "2026-04-30", by: "daily", added: "end", low_from: 10 }, /low_from|lowest/);
t.refuses("savings_interest", { balance: 100, percent: 10, from: "2026-04-01", to: "2026-04-30", by: "average", added: "end", year: "360" }, /year|daily/);

for (let i = 0; i < 170; i++) {
  const round = t.one(lateWays), m = lateRounder(round), n = t.pick(1, 6), ends = [...new Set(Array.from({ length: n }, () => t.chance(20) ? t.decimal(1, 90000, 2) : String(t.pick(1, 90) * 1000)))].sort((a, b) => Q(a).cmp(b)), open = t.chance(65), steps = ends.map((e, k) => [k === ends.length - 1 && open ? undefined : e, lateRate(0, 9)]), top = steps.at(-1)[0];
  const balance = t.chance(5) ? "0" : t.chance(25) ? t.one(ends) : lateMoney(120000), by = t.one(["whole", "parts"]), days = lateMaybe(60, () => t.pick(1, 500)), year_days = lateMaybe(50, () => t.one([360, 365, 366])), input = { balance, steps: steps.map((s) => `${s[0] ?? ""}=${s[1]}`).join(";"), by, days, year_days, round };
  if (top !== undefined && Q(balance).gt(top)) { t.refuses("tiered_interest", input, /last step/); continue; }
  let below = NOUGHT; const filled = []; for (const [e, p] of steps) { const upTo = e === undefined ? null : Q(e), part = Q(balance).sub(below).max(0), mine = upTo ? part.min(upTo.sub(below)) : part; filled.push([below, upTo, mine, Q(p)]); below = upTo ?? below; }
  const used = filled.filter((x) => x[2].sign), list = by === "parts" || !used.length ? used : [[used.at(-1)[0], used.at(-1)[1], Q(balance), used.at(-1)[3]]], rows = list.map((x) => [...x, x[2].mul(x[3]).div(100).mul(days ?? 365).div(year_days ?? 365)]), all = sum(rows.map((r) => r[4]));
  lateCheck("tiered_interest", input, {
    value: m(all), steps: { "rate on the whole in percent": Q(balance).sign ? lateAll(sum(rows.map((r) => r[2].mul(r[3]))).div(balance)) : null, interest: m(all) },
    ...(Q(balance).sign ? { tables: { Steps: { columns: ["above", "up to", "part", "percent", "interest"], rows: [...rows.map((r) => r.map((x, c) => (c === 4 ? lateAll(x) : x))), ["total", null, Q(balance), null, lateAll(all)]] } } } : {}),
  });
}
lateCheck("tiered_interest", { balance: 1000, steps: "1000=3;=6", by: "whole" }, { value: Q(30) });
lateCheck("tiered_interest", { balance: "1000.01", steps: "1000=3;=6", by: "whole", round: "4" }, { value: Q("60.0006") });
t.refuses("tiered_interest", { balance: 10, steps: "1000=3;1000=6", by: "whole" }, /above|rise|higher/);
t.refuses("tiered_interest", { balance: 10, steps: "=3;1000=6", by: "whole" }, /last/);
t.refuses("tiered_interest", { balance: 10, steps: "=3", by: "whole", year_days: 364 }, /360|365/);
t.refuses("tiered_interest", { balance: -10, steps: "=3", by: "whole" }, /below 0|0 or more/);

for (let i = 0; i < 180; i++) {
  const round = t.one(lateWays), m = lateRounder(round), places = round === "none" ? 10 : Number((round ?? "2").split(" ")[0]), members = lateNames(t.pick(1, 12), ["Asha", "Ravi", "Meena", "Otto", "Ines"]).map((n) => [n, lateMoney(20000, true), lateMaybe(60, () => (t.chance(70) ? String(t.pick(0, 12)) : t.decimal(0, 12, 2))), lateMaybe(80, () => lateMoney(50000, true))]), percent = lateRate(0, 15), how = t.one(["percent", "pool", "none"]);
  const bought = members.map((x) => Q(x[3] ?? 0)), refund_percent = how === "percent" ? t.decimal(0, 9, 2) : undefined, refund_pool = how === "pool" ? Q(lateMoney(9000, true)).round(places, "down").text(places) : undefined, unit = 10n ** BigInt(places);
  const dividend = members.map((x) => m(Q(x[1]).mul(percent).div(100).mul(x[2] ?? 12).div(12))), input = { members: lateGive(["name", "shares", "months", "purchases"], members), percent, refund_percent, refund_pool, round };
  if (how === "pool" && !sum(bought).sign) { t.refuses("cooperative_dividend", input, /purchases/); continue; }
  const refund = how === "percent" ? bought.map((x) => m(x.mul(refund_percent).div(100))) : how === "pool" ? shareUnits(Q(refund_pool).mul(unit), bought).map((x) => x.div(unit)) : bought.map(() => NOUGHT), D = sum(dividend), F = sum(refund), all = D.add(F);
  if (how === "pool" && !F.eq(refund_pool)) throw new Error("the refunds do not add up");
  const surplus = lateMaybe(50, () => (t.chance(20) ? all.text(20) : all.mul(t.pick(90, 200)).div(100).round(Math.min(places, 4)).text())); if (surplus !== undefined && !m(surplus).eq(surplus)) continue;
  if (surplus !== undefined && Q(surplus).cmp(all) < 0) { t.refuses("cooperative_dividend", { ...input, surplus }, /surplus/); continue; }
  lateCheck("cooperative_dividend", { ...input, surplus }, {
    value: all, steps: { dividend: D, refund: F, "left of the surplus": surplus === undefined ? null : Q(surplus).sub(all), "paid to members": all },
    tables: { Members: { columns: ["member", "dividend", "refund", "together"], rows: [...members.map((x, k) => [x[0], dividend[k], refund[k], dividend[k].add(refund[k])]), ["total", D, F, all]] } },
  });
}
t.refuses("cooperative_dividend", { members: "A=100=12=5", percent: 5, refund_percent: 5, refund_pool: 5 }, /refund_p|together|not both/);
t.refuses("cooperative_dividend", { members: "A=100=13=5", percent: 5 }, /12/);
t.refuses("cooperative_dividend", { members: "A=100;A=5", percent: 5 }, /A/);
t.refuses("cooperative_dividend", { members: "A=100", percent: 5, surplus: "4.99" }, /surplus/);
t.refuses("cooperative_dividend", { members: "A=100=12=10", percent: 5, refund_pool: "4.999" }, /decimals|places/);

t.end();
