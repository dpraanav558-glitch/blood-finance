// Claim: plans for retirement, studies and other goals, rules for spending, pensions, gifts and estates (version 1.6) give what
// their descriptions say, refuse what would mislead, add up to the last digit, and every printed line gives its result again.
//
// How the right values are worked out, from the descriptions alone, without any formula for a sum of payments:
//   what is needed     from the last day back to the first one: before each payment there must be what is there after it.
//   retirement plan    period by period, every income by itself. The saving that is said to close the gap is put back into the
//                      plan: with it nothing is missing, and with one hundredth less something is.
//   studies, goals     the payment is put back: it is saved period by period, and every cost is paid from it on its day.
//   withdrawals        the first withdrawal is taken out period by period, and in the end there is what should be left.
//   pensions           two people put away every payment, month by month, until the later pension has caught up.
//   estates            units of money are counted out: whole units first, then those that are left over, one by one.
//   gifts              two pots of money and the taxes, year by year.
// Money that is rounded must be exactly right, and so must every sum of it. Numbers that are not rounded may be off by 1 in
// 10^14. The names, the order and every cell of all tables are compared.
//
//   node proof/life_plans.mjs             the same cases for everybody
//   node proof/life_plans.mjs 7           other cases
//   node proof/life_plans.mjs --spoil     changes some replies on purpose, and must find all of these
import { proof, Q, sum } from "./kit.mjs";
import { tableTools } from "./tables.mjs";
import { purseTools, UNIT, PERIODS, fix, back, times, over, biggest, least as lesser, periodRate, walkSavings, walkGrowth, openEnd, shareUnits } from "./purse.mjs";

const t = proof("life_plans");
const lifeTables = tableTools(t), { ways: lifeWays, roundAs: lifeRound, give: lifeGive } = lifeTables;
const { checkWhole: lifeCheck, purse: lifeMoney, rate: lifeRate, maybe: lifeMaybe, names: lifeNames, split: lifeSplit, every: lifeEvery } = purseTools(t, lifeTables);
const NONE = Q(0), DUST = 10n ** 20n; // what is smaller than 10^-40 is only the end of a long fraction
/** Money from a walk: the dust of its last digits is taken away, then it is rounded as the caller asked. */
const lifeRounder = (how) => { const r = lifeRound(how); return (n) => r((typeof n === "bigint" ? back(n) : Q(n)).round(40)); };
/** A line of the working keeps all digits. It shows 21 of them at most, so a longer number is compared as one without an end. */
const lifeAll = (n) => openEnd(typeof n === "bigint" ? back(n) : Q(n));
const lifeRows = (columns, rows) => ({ columns, rows });
const lifeGrow = (x, p) => x + times(x, fix(Q(p).div(100)));
/** The growth of a year, period after period. */
const yearGrowth = (r, n) => walkGrowth(r, n);
const many = (x, f, count) => { for (let k = 0; k < count; k++) x = f(x); return x; };
const lifePrices = () => lifeRate(t.chance(12) ? -5 : 0, 9), lifeReturn = () => lifeRate(t.chance(12) ? -12 : 0, 12);

// Retirement ----------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 170; i++) {
  const round = t.one(lifeWays), m = lifeRounder(round), spending = lifeMoney(9000, true), years_until = t.chance(10) ? 0 : t.pick(1, 35), years = t.chance(4) ? 100 : t.pick(1, 35), inflation = lifePrices(), percent = lifeReturn(), split = lifeSplit(), income = lifeMaybe(50, () => lifeMoney(7000, true)), left = lifeMaybe(40, () => lifeMoney(300000, true)), every = lifeEvery(), n = PERIODS[every ?? "month"], when = t.one([undefined, "beginning", "end"]);
  const r = periodRate(percent, n, split), need = Q(spending).sub(income ?? 0).max(0), take = []; let now = many(fix(need), (x) => lifeGrow(x, inflation), years_until);
  for (let y = 0; y < years; y++) { take.push(now); now = lifeGrow(now, inflation); }
  const end = many(fix(left ?? 0), (x) => lifeGrow(x, inflation), years_until + years); let must = end;
  for (let y = years - 1; y >= 0; y--) for (let k = 0; k < n; k++) must = when === "end" ? over(must + take[y], UNIT + r) : over(must, UNIT + r) + take[y];
  const today = many(must, (x) => over(x, UNIT + fix(Q(inflation).div(100))), years_until);
  const reply = lifeCheck("retirement_need", { spending, years_until, years, inflation, percent, split, income, left, every, when, round }, { value: m(must), steps: { "needed from savings": need, "first withdrawal": back(take[0]), "kept for the end": Q(left ?? 0).sign ? back(end) : null, "in the money of today": m(today), "needed at retirement": m(must) } });
  if (reply && round === "none") { // put back: with this money everything can be paid, and what should be left is there
    let has = fix(reply.value); for (const x of take) for (let k = 0; k < n; k++) has = when === "end" ? has + times(has, r) - x : has - x + times(has - x, r);
    t.holds("retirement_need", { spending, years }, back(has - end).abs().cmp(back(biggest(UNIT, must) / 10n ** 9n * (walkGrowth(biggest(r, 0n), n * years) / UNIT + 1n))) <= 0, `in the end there is ${back(has)}, not ${back(end)}`);
  }
}
// no interest and no inflation: 100 x 12 x 2, and 500 that stay
lifeCheck("retirement_need", { spending: 100, years_until: 5, years: 2, inflation: 0, percent: 0, split: "root", left: 500 }, { value: Q(2900) });
lifeCheck("retirement_need", { spending: 100, years_until: 1, years: 1, inflation: 10, percent: 10, split: "root", every: "year", left: 100 }, { value: Q(220) }); // 110 at once, and 121 in a year
t.refuses("retirement_need", { spending: -1, years_until: 1, years: 1, inflation: 1, percent: 1, split: "root" }, /spending/);
t.refuses("retirement_need", { spending: 1, years_until: 1, years: 0, inflation: 1, percent: 1, split: "root" }, /years/);
t.refuses("retirement_need", { spending: 1, years_until: 101, years: 1, inflation: 1, percent: 1, split: "root" }, /100/);
t.refuses("retirement_need", { spending: 1, years_until: 1, years: 1, inflation: 1, percent: 1 }, /split/);
t.refuses("retirement_need", { spending: 1, years_until: 1, years: 1, inflation: -91, percent: 1, split: "root" }, /90/);

/** The plan of a life, period by period. */
const lifePlan = (x) => {
  const n = PERIODS[x.every ?? "month"], before = periodRate(x.percent_before, n, x.split), after = periodRate(x.percent_after, n, x.split), first = x.when === "beginning";
  let has = fix(x.have), save = fix(x.save), price = UNIT, atStart = null, sumSo = 0n, most = 0n, worth = UNIT, adds = 0n, adding = UNIT, lasts = null; const rows = [];
  for (let age = x.age; age < x.end_age; age++) {
    const works = age < x.retire_age, r = works ? before : after, row = { paid: 0n, spent: 0n, other: 0n, growth: 0n, missing: 0n }; if (age === x.retire_age) atStart = has;
    const spending = works ? 0n : times(fix(x.spending), price), income = works ? 0n : x.incomes.filter((p) => age >= p[2] && (p[3] === undefined || age < p[3])).reduce((s, p) => s + (p[4] === "no" ? fix(p[1]) : times(fix(p[1]), price)), 0n);
    for (let k = 0; k < n; k++) {
      const pay = () => { if (works) { has += save; row.paid += save; return; } row.spent += spending; row.other += income; has += income - spending; if (has < 0n) { row.missing -= has; has = 0n; } };
      const grow = () => { const g = times(has, r); has += g; row.growth += g; };
      if (works) adds = first ? adds + adding + times(adds + adding, before) : adds + times(adds, before) + adding;
      if (first) { pay(); grow(); } else { grow(); pay(); }
      if (!works) { if (!first) worth = over(worth, UNIT + after); sumSo += times(spending - income, worth); most = biggest(most, sumSo); if (first) worth = over(worth, UNIT + after); }
    }
    if (row.missing > DUST && lasts === null) lasts = age;
    rows.push([age, row.paid, row.spent, row.other, row.growth, row.missing, has]); save = lifeGrow(save, x.save_rise ?? 0); adding = lifeGrow(adding, x.save_rise ?? 0); price = lifeGrow(price, x.inflation);
  }
  if (atStart === null) atStart = has;
  const gap = most > atStart + DUST ? most - atStart : 0n;
  return { rows, atStart, most, gap, more: gap && x.retire_age > x.age ? over(gap, adds) : null, left: has, lasts: lasts ?? x.end_age };
};
const PENSIONS = ["State", "Work", "Rent", "Shop", "Aunt"];
const planInput = (x) => ({ ...x, incomes: x.incomes.length ? lifeGive(["name", "amount", "from_age", "to_age", "rises"], x.incomes) : undefined });
const planCase = (x) => {
  const m = lifeRounder(x.round), p = lifePlan(x), line = lifeAll;
  const reply = lifeCheck("retirement_plan", planInput(x), {
    value: Q(p.lasts), steps: { "at retirement": line(p.atStart), "needed at retirement": line(p.most), "missing at retirement": line(p.gap), "save more each time": p.more === null ? null : m(p.more), "left at the end": m(p.left), "lasts until age": Q(p.lasts) },
    tables: { Years: lifeRows(["age", "paid in", "spending", "other income", "growth", "missing", "left"], p.rows.map(([age, ...rest]) => [Q(age), ...rest.map(m)])) },
  });
  if (!reply || p.more === null || x.round === "none") return;
  const given = Q(reply.answer.steps.find((s) => s.name === "save more each time").value), put = (change) => lifePlan({ ...x, save: Q(x.save).add(given).add(change).text() }), step = Q(t.one(["0.01", "1", "0.5"])).add(1);
  t.holds("retirement_plan", planInput(x), put(step).lasts === x.end_age, `with ${given} more in every period something is still missing`);
  if (given.gt(step)) t.holds("retirement_plan", planInput(x), put(step.neg()).lasts < x.end_age, `${step} less than ${given} more would be enough`);
};
for (let i = 0; i < 150; i++) {
  const age = t.pick(t.chance(5) ? 0 : 20, 70), retire_age = t.chance(15) ? age : t.pick(age, Math.min(age + 40, 90)), end_age = t.pick(retire_age + 1, Math.min(retire_age + 40, 120)), fine = t.chance(50);
  const incomes = lifeNames(t.pick(0, 4), PENSIONS).map((name) => { const from = t.pick(Math.max(0, retire_age - 5), Math.min(end_age + 2, 118)), to = lifeMaybe(40, () => t.pick(from + 1, 120)); return [name, lifeMoney(t.chance(10) ? 9000 : 1500, true), from, to, t.one([undefined, "yes", "no"])]; });
  planCase({ age, retire_age, end_age, have: fine ? lifeMoney(2000000, true) : lifeMoney(80000, true), save: lifeMoney(2000, true), spending: lifeMoney(5000, true), inflation: lifePrices(), percent_before: lifeReturn(), percent_after: lifeReturn(), split: lifeSplit(), save_rise: lifeMaybe(60, () => lifeRate(t.chance(15) ? -10 : 0, 9)), incomes, every: t.one([undefined, undefined, "year", "quarter", "half-year", "week", "fortnight"]), when: t.one([undefined, "beginning", "end"]), round: t.one(lifeWays) });
}
const PLAIN = { inflation: "0", percent_before: "0", percent_after: "0", split: "root", incomes: [] };
planCase({ ...PLAIN, age: 60, retire_age: 60, end_age: 70, have: "12000", save: "0", spending: "100" }); // exactly enough for ten years
planCase({ ...PLAIN, age: 60, retire_age: 60, end_age: 70, have: "11999.99", save: "0", spending: "100" });
planCase({ ...PLAIN, age: 50, retire_age: 60, end_age: 70, have: "0", save: "99.99", spending: "100" }); // one hundredth more each month closes the gap
planCase({ ...PLAIN, age: 50, retire_age: 60, end_age: 70, have: "0", save: "0", spending: "0" });
planCase({ ...PLAIN, age: 60, retire_age: 60, end_age: 64, have: "1200", save: "0", spending: "100", incomes: [["Late", "300", 62]] }); // one year is missing, although in the end there is more
planCase({ ...PLAIN, age: 60, retire_age: 60, end_age: 62, have: "100", save: "0", spending: "100", incomes: [["All", "150", 50, 70]] });
// where nothing is there nothing grows, in no rounding: what is spent and missing then must not leave dust
planCase({ ...PLAIN, age: 55, retire_age: 55, end_age: 66, have: "5000", save: "0", spending: "3276.5", inflation: "4.467", percent_after: "4.696", incomes: [["A", "10.3", 62], ["B", "5", 63]], every: "quarter", round: "0 up" });
t.refuses("retirement_plan", { age: 50, retire_age: 49, end_age: 70, have: 1, save: 1, spending: 1, inflation: 1, percent_before: 1, percent_after: 1, split: "root" }, /age of retirement must not be below/);
t.refuses("retirement_plan", { age: 50, retire_age: 60, end_age: 60, have: 1, save: 1, spending: 1, inflation: 1, percent_before: 1, percent_after: 1, split: "root" }, /above 60/);
t.refuses("retirement_plan", { age: 50, retire_age: 60, end_age: 121, have: 1, save: 1, spending: 1, inflation: 1, percent_before: 1, percent_after: 1, split: "root" }, /120/);
t.refuses("retirement_plan", { age: 50, retire_age: 60, end_age: 70, have: 1, save: 1, spending: 1, inflation: 1, percent_before: 1, percent_after: 1, split: "root", incomes: "A=5=70=70" }, /end later than it begins/);
t.refuses("retirement_plan", { age: 50, retire_age: 60, end_age: 70, have: 1, save: 1, spending: 1, inflation: 1, percent_before: 1, percent_after: 1, split: "root", incomes: "A=5=70;A=5=71" }, /A|name/);
t.refuses("retirement_plan", { age: 50, retire_age: 60, end_age: 70, have: 1, save: 1, spending: 1, inflation: 1, percent_before: 1, percent_after: 1 }, /split/);

// Studies and other goals ---------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const round = t.one(lifeWays), m = lifeRounder(round), cost = lifeMoney(60000), years_until = t.chance(5) ? t.pick(30, 100) : t.pick(1, 20), years = t.pick(1, t.chance(5) ? 30 : 6), inflation = lifePrices(), percent = lifeReturn(), split = lifeSplit(), have = lifeMaybe(60, () => lifeMoney(t.chance(20) ? 900000 : 40000, true)), every = lifeEvery(), n = PERIODS[every ?? "month"], when = t.one([undefined, "beginning", "end"]);
  const r = periodRate(percent, n, split), G = yearGrowth(r, n), costs = []; let c = many(fix(cost), (x) => lifeGrow(x, inflation), years_until);
  for (let y = 0; y < years; y++) { costs.push(c); c = lifeGrow(c, inflation); }
  let need = 0n; for (const x of costs.slice().reverse()) need = over(need, G) + x;
  const mine = many(fix(have ?? 0), (x) => times(x, G), years_until), still = need > mine ? need - mine : 0n, one = walkSavings(0n, UNIT, r, n * years_until, when ?? "end"), payment = over(still, one);
  // the payment is put back: saved period by period, and every cost is paid on its day
  let has = walkSavings(fix(have ?? 0), payment, r, n * years_until, when ?? "end"); const rows = costs.map((x, k) => { const before = has; has -= x; const after = has; has = times(has, G); return [Q(k + 1), m(x), m(before), m(after)]; });
  lifeCheck("education_plan", { cost, years_until, years, inflation, percent, split, have, every, when, round }, {
    value: m(payment), steps: { "needed at the start": back(need), "from what you have": back(mine), "still needed": back(still), "each payment adds": back(one), payment: m(payment) },
    tables: { Studies: lifeRows(["year", "cost", "before", "after"], [...rows, ["total", m(costs.reduce((a, b) => a + b)), null, null]]) },
  });
}
lifeCheck("education_plan", { cost: 1200, years_until: 1, years: 2, inflation: 0, percent: 0, split: "root" }, { value: Q(200), tables: { Studies: { rows: [["1", Q(1200), Q(2400), Q(1200)], ["2", Q(1200), Q(1200), NONE], ["total", Q(2400), null, null]] } } });
lifeCheck("education_plan", { cost: 1200, years_until: 1, years: 1, inflation: 0, percent: 0, split: "root", have: 1500 }, { value: NONE, tables: { Studies: { rows: [["1", Q(1200), Q(1500), Q(300)], ["total", Q(1200), null, null]] } } });
t.refuses("education_plan", { cost: 0, years_until: 1, years: 2, inflation: 0, percent: 0, split: "root" }, /cost/);
t.refuses("education_plan", { cost: 10, years_until: 0, years: 2, inflation: 0, percent: 0, split: "root" }, /years until the studies begin/);
t.refuses("education_plan", { cost: 10, years_until: 1, years: 31, inflation: 0, percent: 0, split: "root" }, /30/);
t.refuses("education_plan", { cost: 10, years_until: 1, years: 3, inflation: 0, percent: 0, split: "root", have: -1 }, /must not be below 0/);

const GOALS = ["Trip", "House", "Studies", "Car", "Shop", "Garden", "Wedding"];
for (let i = 0; i < 160; i++) {
  const round = t.one(lifeWays), m = lifeRounder(round), goals = lifeNames(t.pick(1, 8), GOALS).map((g) => [g, lifeMoney(60000), t.chance(5) ? t.pick(30, 100) : t.pick(1, 20)]), inflation = lifePrices(), percent = lifeReturn(), split = lifeSplit(), every = lifeEvery(), n = PERIODS[every ?? "month"], when = t.one([undefined, "beginning", "end"]), have = lifeMaybe(60, () => lifeMoney(t.chance(15) ? 900000 : 60000, true)), save = lifeMaybe(60, () => lifeMoney(t.chance(20) ? 90000 : 1500, true));
  const r = periodRate(percent, n, split), G = yearGrowth(r, n); let stock = fix(have ?? 0), flow = fix(save ?? 0);
  const all = goals.map(([name, amount, years]) => {
    const then = many(fix(amount), (x) => lifeGrow(x, inflation), years), now = many(then, (x) => over(x, G), years), got = lesser(stock, now); stock -= got;
    const grown = many(got, (x) => times(x, G), years), one = walkSavings(0n, UNIT, r, n * years, when ?? "end"), need = now === got ? 0n : over(biggest(then - grown, 0n), one), gets = lesser(flow, need); flow -= gets;
    return { name, years, then, got, need, gets, done: lesser(over(walkSavings(got, gets, r, n * years, when ?? "end"), then) * 100n, 100n * UNIT) };
  });
  const total = (k) => all.reduce((s, x) => s + x[k], 0n), columns = ["goal", "years", "cost then", "from what you have", "needed each time"], own = save !== undefined;
  lifeCheck("goals_plan", { goals: lifeGive(["name", "amount", "years"], goals), inflation, percent, split, have, save, every, when, round }, {
    value: m(total("need")), steps: { "from what you have": lifeAll(total("got")), "left of what you have": lifeAll(stock), "missing each time": own ? lifeAll(biggest(total("need") - fix(save), 0n)) : null, "needed each time": m(total("need")) },
    tables: { Goals: lifeRows(own ? [...columns, "gets each time", "reached in percent"] : columns, [...all.map((g) => [g.name, Q(g.years), m(g.then), m(g.got), m(g.need), ...(own ? [m(g.gets), back(g.done).round(40)] : [])]), ["total", null, m(total("then")), m(total("got")), m(total("need")), ...(own ? [m(total("gets")), null] : [])]]) },
  });
}
// 1,200 in one year and 2,400 in two years without interest: 100 and 100 a month; 600 are there, so 50 and 100; 120 are saved: 50 and 70
lifeCheck("goals_plan", { goals: "A=1200=1;B=2400=2", inflation: 0, percent: 0, split: "root", have: 600, save: 120 }, { value: Q(150), steps: { "missing each time": Q(30) }, tables: { Goals: { rows: [["A", "1", Q(1200), Q(600), Q(50), Q(50), Q(100)], ["B", "2", Q(2400), NONE, Q(100), Q(70), Q(70)], ["total", null, Q(3600), Q(600), Q(150), Q(120), null]] } } });
t.refuses("goals_plan", { goals: "A=1200=1;A=2400=2", inflation: 0, percent: 0, split: "root" }, /A|name/);
t.refuses("goals_plan", { goals: "A=1200=0", inflation: 0, percent: 0, split: "root" }, /years/);
t.refuses("goals_plan", { goals: "A=0=1", inflation: 0, percent: 0, split: "root" }, /amount/);
t.refuses("goals_plan", { goals: "A=10=1", inflation: 0, percent: 0, split: "root", save: -1 }, /save/);

for (let i = 0; i < 160; i++) {
  const round = t.one(lifeWays), m = lifeRounder(round), have = t.chance(6) ? "0" : lifeMoney(t.one([20000, 300000]), true), goals = lifeNames(t.pick(1, 8), GOALS).map((g) => [g, lifeMoney(60000), t.chance(15) ? 0 : t.pick(1, 30)]), inflation = lifeMaybe(70, lifePrices), far = Math.max(...goals.map((g) => g[2]));
  const ends = [...new Set([...Array.from({ length: t.pick(0, 3) }, () => t.pick(0, 30)), far + t.pick(0, 5)])].sort((a, b) => a - b), buckets = ends.map((e, k) => [["Safe", "Middle", "Growth", "Far", "Farthest"][k], e, lifeReturn()]);
  let stock = fix(have); const all = goals.map(([name, amount, years]) => { const b = buckets.find((x) => x[1] >= years), then = many(fix(amount), (x) => lifeGrow(x, inflation ?? 0), years), now = many(then, (x) => over(x, UNIT + fix(Q(b[2]).div(100))), years), gets = lesser(stock, now); stock -= gets; return { name, years, b: b[0], then, now, gets }; });
  const total = (k, list = all) => list.reduce((s, x) => s + x[k], 0n), need = total("now"), gets = total("gets"), enough = fix(have) - need > DUST;
  lifeCheck("goal_buckets", { have, goals: lifeGive(["name", "amount", "years"], goals), buckets: lifeGive(["name", "up_to", "percent"], buckets), inflation, round }, {
    value: m(need), steps: { have: Q(have), "left over": enough ? lifeAll(fix(have) - need) : null, missing: enough ? null : lifeAll(need - fix(have)), "needed now": m(need) },
    tables: {
      Goals: lifeRows(["goal", "bucket", "years", "cost then", "needed now", "gets"], [...all.map((g) => [g.name, g.b, Q(g.years), m(g.then), m(g.now), m(g.gets)]), ["total", null, null, null, m(need), m(gets)]]),
      Buckets: lifeRows(["bucket", "percent", "needed now", "gets", "part in percent"], buckets.map(([name, , p]) => { const in_ = all.filter((g) => g.b === name); return [name, Q(p), m(total("now", in_)), m(total("gets", in_)), gets ? back(over(total("gets", in_), gets) * 100n).round(40) : null]; })),
    },
  });
}
lifeCheck("goal_buckets", { have: 150, goals: "A=100=0;B=121=2", buckets: "Safe=1=3;Far=2=10" }, { value: Q(200), steps: { missing: Q(50) } });
t.refuses("goal_buckets", { have: 150, goals: "A=100=5", buckets: "Safe=4=3" }, /up_to|bucket/);
t.refuses("goal_buckets", { have: 150, goals: "A=100=5", buckets: "Safe=8=3;Far=8=5" }, /must rise/);
t.refuses("goal_buckets", { have: 150, goals: "A=100=5", buckets: "Safe=101=3" }, /100/);
t.refuses("goal_buckets", { have: -1, goals: "A=100=5", buckets: "Safe=10=3" }, /must not be below 0/);

// Taking money out ----------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const round = t.one(lifeWays), m = lifeRounder(round), amount = lifeMoney(900000), percent = lifeReturn(), rise_percent = lifePrices(), years = t.chance(4) ? 100 : t.pick(1, 35), split = lifeSplit(), every = lifeEvery(), n = PERIODS[every ?? "month"], when = t.one([undefined, "beginning", "end"]), left = lifeMaybe(40, () => Q(amount).mul(t.pick(0, 130)).div(100).round(2).text()), r = periodRate(percent, n, split), first = when === "beginning";
  const input = { amount, percent, rise_percent, years, split, left, every, when, round };
  let worth = 0n; const steps = Array.from({ length: years }).reduce((list) => [...list, lifeGrow(list.at(-1), rise_percent)], [UNIT]).slice(0, years);
  for (const x of steps.slice().reverse()) for (let k = 0; k < n; k++) worth = first ? over(worth, UNIT + r) + x : over(worth + x, UNIT + r);
  const end = many(fix(left ?? 0), (x) => over(x, UNIT + r), n * years), take = over(fix(amount) - end, worth);
  if (take < 0n) { t.refuses("growing_withdrawal", input, /kept for the end/); continue; }
  let has = fix(amount), all = 0n; const rows = steps.map((x, y) => { const each = times(take, x); let growth = 0n; for (let k = 0; k < n; k++) { if (first) has -= each; const g = times(has, r); growth += g; has += g; if (!first) has -= each; } all += each * BigInt(n); return [Q(y + 1), m(each), m(each * BigInt(n)), m(growth), m(has)]; });
  lifeCheck("growing_withdrawal", input, {
    value: m(take), steps: { "kept for the end": Q(left ?? 0).sign ? back(end) : null, "withdrawals of 1 are worth": back(worth), "taken in all": m(all), "first withdrawal": m(take) },
    tables: { Years: lifeRows(["year", "each withdrawal", "taken in the year", "growth", "left"], rows) },
  });
}
lifeCheck("growing_withdrawal", { amount: 2100, percent: 10, rise_percent: 10, years: 2, split: "root", every: "year", when: "beginning" }, { value: Q(1050) }); // 1,050, and 1,155 from the other 1,050 a year later
t.refuses("growing_withdrawal", { amount: 0, percent: 10, rise_percent: 10, years: 2, split: "root" }, /amount/);
t.refuses("growing_withdrawal", { amount: 10, percent: 10, rise_percent: 10, years: 101, split: "root" }, /100/);
t.refuses("growing_withdrawal", { amount: 10, percent: 10, rise_percent: 10, years: 2 }, /split/);

const ruleCase = (x) => {
  const m = lifeRounder(x.round), list = x.returns.length === 1 ? Array(x.years).fill(x.returns[0]) : x.returns, start = fix(Q(x.start_percent).div(100)), part = (p) => fix(Q(p).div(100)), high = times(start, UNIT + part(x.guard_percent ?? "20")), low = times(start, UNIT - part(x.guard_percent ?? "20")), change = part(x.change_percent ?? "10");
  let has = fix(x.amount), before = 0n, price = UNIT, all = 0n, real = 0n, lowest = null, full = 0; const rows = [];
  list.forEach((p, y) => {
    let want = y === 0 || x.rule === "percent" ? times(has, start) : lifeGrow(before, x.inflation), word = null;
    if (y && x.rule === "guard" && has > 0n) { const rate = over(want, has); if (rate > high + DUST / 10n ** 5n) { want -= times(want, change); word = "cut"; } else if (rate < low - DUST / 10n ** 5n) { want += times(want, change); word = "raised"; } }
    if (y && x.rule === "guard" && has === 0n && before > 0n) want = lifeGrow(before, x.inflation);
    const taken = lesser(want, has); if (want > has + DUST / 10n ** 5n) word = has ? "all that is left" : "nothing left"; else full += 1;
    const now = over(taken, price); has -= taken; has = lifeGrow(has, p); all += taken; real += now; lowest = lowest === null ? now : lesser(lowest, now); before = want; price = lifeGrow(price, x.inflation);
    rows.push([Q(y + 1), m(taken), m(now), Q(p), m(has), word]);
  });
  const input = { ...x, returns: x.returns.join(" ") };
  return lifeCheck("spending_rule", input, {
    value: m(has), steps: { "taken in all": m(all), "taken in the money of today": m(real), "lowest in the money of today": m(lowest), "years paid in full": Q(full), "left at the end": m(has) },
    tables: { Years: lifeRows(["year", "taken", "in the money of today", "return", "left", "change"], rows) },
  });
};
for (let i = 0; i < 200; i++) {
  const rule = t.one(["fixed", "percent", "guard", "guard"]), one = t.chance(20), count = t.chance(4) ? 100 : t.pick(1, 35), wild = t.chance(30);
  ruleCase({ amount: lifeMoney(900000), start_percent: t.chance(6) ? "100" : t.decimal("0.5", t.chance(30) ? 20 : 7, 2), rule, returns: one ? [lifeRate(-5, 11)] : Array.from({ length: count }, () => (t.chance(1) ? "-100" : t.decimal(wild ? -40 : -12, wild ? 45 : 18, 1))), inflation: lifePrices(), years: one || count === 1 ? count : lifeMaybe(40, () => count), guard_percent: rule === "guard" ? lifeMaybe(50, () => t.one(["5", "10", "30", "100", "12.5"])) : undefined, change_percent: rule === "guard" ? lifeMaybe(50, () => t.one(["5", "20", "100", "7.5"])) : undefined, round: t.one(lifeWays) });
}
// small steps, and then exactly at a limit, where nothing changes
ruleCase({ amount: "1000", start_percent: "10", rule: "guard", returns: ["0", "0", "0", "0"], inflation: "0", guard_percent: "25" });
ruleCase({ amount: "1000", start_percent: "50", rule: "guard", returns: ["60", "0"], inflation: "0", guard_percent: "25" }); // 500 of 800 is 62.5%, the limit
ruleCase({ amount: "1000", start_percent: "50", rule: "guard", returns: ["100", "60", "0"], inflation: "0", guard_percent: "0.5" });
ruleCase({ amount: "1000", start_percent: "50", rule: "guard", returns: ["100", "0"], inflation: "0" }); // 500 of 1,000 is what it was
ruleCase({ amount: "1000", start_percent: "50", rule: "fixed", returns: ["0", "0", "0"], inflation: "0" }); // it ends exactly, and then nothing is there
ruleCase({ amount: "1000", start_percent: "40", rule: "fixed", returns: ["0"], inflation: "0", years: 4 });
t.refuses("spending_rule", { amount: 1000, start_percent: 0, rule: "fixed", returns: "5 5", inflation: 1 }, /first year must be above 0/);
t.refuses("spending_rule", { amount: 1000, start_percent: 4, rule: "fixed", returns: "5", inflation: 1 }, /years/);
t.refuses("spending_rule", { amount: 1000, start_percent: 4, rule: "fixed", returns: "5 5", inflation: 1, years: 3 }, /years|returns/);
t.refuses("spending_rule", { amount: 1000, start_percent: 4, rule: "fixed", returns: "5 5", inflation: 1, guard_percent: 20 }, /guard/);
t.refuses("spending_rule", { amount: 1000, start_percent: 4, rule: "percent", returns: "5 5", inflation: 1, change_percent: 20 }, /change_percent|guard/);
t.refuses("spending_rule", { amount: 1000, start_percent: 4, rule: "fixed", returns: "5 -101", inflation: 1 }, /100/);
t.refuses("spending_rule", { amount: 1000, start_percent: 4, rule: "guard", returns: "5 5", inflation: 1, guard_percent: 0 }, /above 0/);

const pensionCase = (x) => {
  const m = lifeRounder(x.round), end_age = x.end_age ?? 100, r = periodRate(x.percent ?? "0", 12, x.split ?? "root"), wait = (x.later_age - x.age) * 12, N = (end_age - x.age) * 12;
  const walk = (rate) => { let a = 0n, b = 0n, one = fix(x.first), two = fix(x.second), at = 0; const rows = []; for (let k = 1; k <= N; k++) { a += times(a, rate) + one; b += times(b, rate) + (k > wait ? two : 0n); if (!at && b + DUST >= a) at = k; if (k % 12 === 0) { one = lifeGrow(one, x.rise_percent ?? 0); two = lifeGrow(two, x.rise_percent ?? 0); if (k >= wait) rows.push([Q(x.age + k / 12), m(a), m(b), m(b - a)]); } } return { a, b, at: at ? Q(x.age).add(Q(at).div(12)) : NONE, rows }; };
  const mine = walk(r), plain = walk(0n);
  lifeCheck("pension_start", x, {
    value: mine.at, steps: { "without interest": Q(x.percent ?? 0).sign ? plain.at : null, "early pension until the end": m(mine.a), "later pension until the end": m(mine.b), "waiting pays off at age": mine.at },
    tables: { Ages: lifeRows(["age", "early pension", "later pension", "later less early"], mine.rows) },
  });
};
for (let i = 0; i < 170; i++) {
  const age = t.chance(6) ? t.pick(0, 110) : t.pick(55, 70), later_age = t.pick(age + 1, Math.min(age + 10, 119)), end_age = t.chance(50) && later_age < 100 ? undefined : t.pick(later_age + 1, 120), first = lifeMoney(3000);
  pensionCase({ first, age, second: Q(first).mul(t.chance(10) ? t.pick(50, 100) : t.pick(100, 220)).div(100).round(2, "up").text(), later_age, percent: lifeMaybe(70, () => lifeRate(0, 8)), rise_percent: lifeMaybe(70, () => lifeRate(0, 5)), split: lifeMaybe(50, lifeSplit), end_age, round: t.one(lifeWays) });
}
pensionCase({ first: "100", age: 60, second: "200", later_age: 61 }); // 1,200 behind, 100 a month faster: exactly after 12 more months, at 62
pensionCase({ first: "100", age: 60, second: "200", later_age: 61, end_age: 62 });
pensionCase({ first: "100", age: 60, second: "199.99", later_age: 61, end_age: 62 }); // one hundredth too little: never until then
t.refuses("pension_start", { first: 100, age: 60, second: 200, later_age: 60 }, /not later than/);
t.refuses("pension_start", { first: 100, age: 60, second: 200, later_age: 65, end_age: 65 }, /end_age/);
t.refuses("pension_start", { first: 0, age: 60, second: 200, later_age: 65 }, /above 0/);
t.refuses("pension_start", { first: 10, age: 60, second: 200, later_age: 65, percent: -1 }, /percent|rate/);

// Families --------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const round = t.one(lifeWays), m = lifeRounder(round), owned = lifeMoney(300000, true), owed = lifeMoney(200000, true), percent = lifeReturn(), when = t.one([undefined, "beginning", "end"]), D = UNIT + fix(Q(percent).div(100));
  const list = (words) => lifeMaybe(85, () => lifeNames(t.pick(1, 5), words).map((name) => { const from = t.pick(1, t.chance(5) ? 100 : 25); return [name, lifeMoney(40000, true), from, t.pick(from, Math.min(from + 30, 100)), lifeMaybe(70, () => lifeRate(t.chance(15) ? -10 : 0, 8))]; }));
  const incomes = list(["Pay", "Pension", "Rent", "Shop"]), spending = list(["Living", "School", "Car", "Trips"]), columns = ["name", "amount", "from_year", "to_year", "rise_percent"];
  const worth = ([, amount, from, to, rise]) => { const paid = [many(fix(amount), (x) => lifeGrow(x, rise ?? 0), from - 1)]; while (paid.length <= to - from) paid.push(lifeGrow(paid.at(-1), rise ?? 0)); let w = 0n; for (const x of paid.reverse()) w = when === "beginning" ? over(w, D) + x : over(w + x, D); return many(w, (x) => over(x, D), from - 1); };
  const ins = (incomes ?? []).map(worth), outs = (spending ?? []).map(worth), total = (l) => l.reduce((a, b) => a + b, 0n), all = fix(owned) - fix(owed) + total(ins) - total(outs);
  lifeCheck("family_balance", { owned, owed, percent, incomes: incomes && lifeGive(columns, incomes), spending: spending && lifeGive(columns, spending), when, round }, {
    value: m(all), steps: { "future income": lifeAll(total(ins)), "future spending": lifeAll(total(outs)), "family balance": m(all) },
    tables: { Balance: lifeRows(["line", "amount"], [["owned", m(owned)], ...ins.map((x, k) => [incomes[k][0], m(x)]), ["owed", m(Q(owed).neg())], ...outs.map((x, k) => [spending[k][0], m(-x)]), ["family balance", m(all)]]) },
  });
}
lifeCheck("family_balance", { owned: 100, owed: 50, percent: 10, incomes: "Pay=110=1=2=10", spending: "Living=121=2=2" }, { value: Q(150) }); // 110/1.1 + 121/1.21 - 121/1.21
t.refuses("family_balance", { owned: -1, owed: 50, percent: 10 }, /owned/);
t.refuses("family_balance", { owned: 1, owed: 50, percent: 10, incomes: "Pay=5=3=2" }, /not before the first one/);
t.refuses("family_balance", { owned: 1, owed: 50, percent: 10, incomes: "Pay=5=0=2" }, /from 1 to 100/);
t.refuses("family_balance", { owned: 1, owed: 50, percent: 10, spending: "Pay=5=1=101" }, /100/);

const DUE = ["Funeral", "Home loan", "Bills", "Taxes"], THERE = ["Accounts", "Insurance", "Deposits"];
for (let i = 0; i < 160; i++) {
  const round = t.one(lifeWays), m = lifeRounder(round), now = lifeNames(t.pick(1, 6), DUE).map((x) => [x, lifeMoney(50000, true)]), family = lifeMoney(30000, true), years = t.chance(8) ? 0 : t.chance(4) ? 100 : t.pick(1, 35), percent = lifeReturn(), inflation = lifePrices(), other_income = lifeMaybe(60, () => lifeMoney(30000, true)), there = lifeMaybe(75, () => lifeNames(t.pick(1, 5), THERE).map((x) => [x, lifeMoney(t.chance(20) ? 900000 : 90000, true)]));
  let w = 0n; const need = [fix(Q(family).sub(other_income ?? 0).max(0))]; while (need.length < years) need.push(lifeGrow(need.at(-1), inflation)); for (const x of need.slice(0, years).reverse()) w = over(w, UNIT + fix(Q(percent).div(100))) + x;
  const due = now.map((r) => m(r[1])), has = (there ?? []).map((r) => m(r[1])), money = m(w), N = sum(due).add(money), H = sum(has), value = N.sub(H).max(0), some = there !== undefined;
  lifeCheck("cash_at_death", { now: lifeGive(["name", "amount"], now), family, years, percent, inflation, other_income, there: there && lifeGive(["name", "amount"], there), round }, {
    value, steps: { "money for the family": money, needed: N, "left over": H.gt(N) ? H.sub(N) : null, missing: value, ...(some ? { there: H } : {}) },
    tables: { Needed: lifeRows(["name", "amount"], [...now.map((r, k) => [r[0], due[k]]), ["money for the family", money], ["total", N]]), ...(some ? { There: lifeRows(["name", "amount"], [...there.map((r, k) => [r[0], has[k]]), ["total", H]]) } : {}) },
  });
}
lifeCheck("cash_at_death", { now: "A=100", family: 110, years: 2, percent: 10, inflation: 0, other_income: 0, there: "B=10" }, { value: Q(300) }); // 100 + 110 + 110/1.1 - 10
t.refuses("cash_at_death", { now: "A=100;A=5", family: 110, years: 2, percent: 10, inflation: 0 }, /A|name/);
t.refuses("cash_at_death", { now: "A=-1", family: 110, years: 2, percent: 10, inflation: 0 }, /amount|below 0|0 or more/);
t.refuses("cash_at_death", { now: "A=1", family: 110, years: 101, percent: 10, inflation: 0 }, /100/);

const HEIRS = ["Spouse", "Son", "Daughter", "Sister", "Friend", "School", "Temple"];
const part = (text) => { const [a, b] = String(text).split("/"); return b ? Q(BigInt(a), BigInt(b)) : Q(a); };
const estateCase = ({ owned, owed, gifts, shares, add_up, places }) => {
  const unit = 10n ** BigInt(places ?? 2), units = (x) => Q(x).mul(unit), money = (x) => x.div(unit), O = sum(owned.map((r) => Q(r[1]))), D = sum((owed ?? []).map((r) => Q(r[1]))), left = O.sub(D).max(0), G = sum((gifts ?? []).map((r) => Q(r[1])));
  const paid = !gifts ? [] : G.cmp(left) <= 0 ? gifts.map((r) => Q(r[1])) : left.sign ? shareUnits(units(left), gifts.map((r) => Q(r[1]))).map(money) : gifts.map(() => NONE), rest = left.sub(sum(paid));
  const given = shares.map((s) => part(s[1])), all = sum(given), input = { owned: lifeGive(["name", "amount"], owned), shares: lifeGive(["name", "share"], shares), owed: owed && lifeGive(["name", "amount"], owed), gifts: gifts && lifeGive(["name", "amount"], gifts), add_up, places };
  if (add_up !== "scale" && !all.eq(1)) { t.refuses("share_estate", input, /shares|1/); return; }
  const gets = shareUnits(units(rest), given).map(money);
  if (!sum(gets).eq(rest)) throw new Error("the shares do not add up");
  lifeCheck("share_estate", input, {
    value: rest, steps: { owned: O, owed: D, "left after debts": left, "not covered": D.gt(O) ? D.sub(O) : null, gifts: sum(paid), "shared out": rest },
    tables: { Shares: lifeRows(["name", "share", "part in percent", "amount"], [...shares.map((s, k) => [s[0], String(s[1]), given[k].div(all).mul(100), gets[k]]), ["total", lifeAny, Q(100), rest]]), ...(gifts ? { Gifts: lifeRows(["name", "promised", "gets"], [...gifts.map((r, k) => [r[0], Q(r[1]), paid[k]]), ["total", G, sum(paid)]]) } : {}) },
  });
};
const lifeAny = null;
for (let i = 0; i < 220; i++) {
  const places = t.one([undefined, undefined, 0, 2, 3, 6]), cut = (x) => Q(x).round(places ?? 2).text(), owned = lifeNames(t.pick(1, 5), ["House", "Deposits", "Gold", "Car", "Cash"]).map((x) => [x, cut(lifeMoney(90000, true))]), owed = lifeMaybe(70, () => lifeNames(t.pick(1, 4), ["Loan", "Funeral", "Taxes", "Costs"]).map((x) => [x, cut(lifeMoney(t.chance(12) ? 300000 : 9000, true))])), gifts = lifeMaybe(60, () => lifeNames(t.pick(1, 5), ["Aunt", "Cook", "Library", "Nephew", "Club"]).map((x) => [x, cut(lifeMoney(t.chance(30) ? 90000 : 4000, true))]));
  const names = lifeNames(t.pick(1, 7), HEIRS), how = t.one(["fractions", "decimals", "loose"]); let shares;
  if (how === "fractions") { const w = names.map(() => t.pick(1, 9)), W = w.reduce((a, b) => a + b), k = t.one([1, 1, 2, 3]); shares = names.map((x, j) => { const q = Q(BigInt(w[j]), BigInt(W)); return [x, t.chance(50) ? `${w[j] * k}/${W * k}` : `${q.top}/${q.bottom}`]; }); }
  else if (how === "decimals") { let rest = Q(1); shares = names.map((x, j) => { const s = j === names.length - 1 ? rest : rest.mul(t.pick(10, 60)).div(100).round(t.pick(2, 6), "up"); rest = rest.sub(s); return [x, s.text()]; }); if (shares.some((s) => !Q(s[1]).sign)) continue; }
  else shares = names.map((x) => [x, t.chance(50) ? `${t.pick(1, 5)}/${t.pick(2, 9)}` : t.decimal("0.05", 1, 2)]);
  estateCase({ owned, owed, gifts, shares, places, add_up: how === "loose" ? t.one(["scale", "scale", undefined]) : t.one([undefined, "exact", "scale"]) });
}
// 100 in three thirds: 33.34, 33.33, 33.33. And with 0.33, 0.33 and 0.34 the last one gets 34.
estateCase({ owned: [["Cash", "100"]], shares: [["A", "1/3"], ["B", "1/3"], ["C", "1/3"]] });
estateCase({ owned: [["Cash", "100"]], shares: [["A", "0.33"], ["B", "0.33"], ["C", "0.34"]] });
estateCase({ owned: [["Cash", "100"]], shares: [["A", "0.33"], ["B", "0.33"], ["C", "0.33"]] });
estateCase({ owned: [["Cash", "100"]], gifts: [["X", "100"], ["Y", "100"], ["Z", "100"]], shares: [["A", "1"]] }); // gifts of 300 from 100
estateCase({ owned: [["Cash", "100"]], owed: [["Loan", "100"]], gifts: [["X", "100"]], shares: [["A", "1"]] });
estateCase({ owned: [["Cash", "100"]], owed: [["Loan", "130"]], shares: [["A", "1/2"], ["B", "1/2"]] });
t.refuses("share_estate", { owned: "A=100", shares: "S=1/0" }, /share|fraction|0/);
t.refuses("share_estate", { owned: "A=100", shares: "S=0" }, /above 0|share/);
t.refuses("share_estate", { owned: "A=100", shares: "S=-1/2;T=3/2" }, /above 0|share|fraction/);
t.refuses("share_estate", { owned: "A=100.005", shares: "S=1" }, /decimals|places/);
t.refuses("share_estate", { owned: "A=100", shares: "S=1/2;S=1/2" }, /S|name/);
t.refuses("share_estate", { owned: "A=100", shares: "S=half;T=1/2" }, /half/);
t.refuses("share_estate", { owned: "A=100", shares: "S=1/1000001;T=1" }, /1000000|share/);
t.refuses("share_estate", { owned: "A=100", shares: "S=0.3333333;T=0.6666667" }, /6|decimals/);

for (let i = 0; i < 170; i++) {
  const round = t.one(lifeWays), m = lifeRounder(round), amount = lifeMoney(900000), years = t.chance(4) ? t.pick(40, 100) : t.pick(1, 20), gift = Q(amount).mul(t.pick(1, t.chance(20) ? 400 : 90)).div(100).div(years).round(2, "up").text(), percent = lifeReturn();
  const x = { amount, gift, years, percent, gift_rise: lifeMaybe(50, () => lifeRate(t.chance(15) ? -10 : 0, 7)), end_tax: lifeMaybe(75, () => (t.chance(5) ? "100" : String(t.pick(0, 50)))), end_free: lifeMaybe(60, () => Q(amount).mul(t.pick(0, 150)).div(100).round(0).text()), gift_tax: lifeMaybe(50, () => (t.chance(5) ? "100" : String(t.pick(0, 40)))), gift_free: lifeMaybe(50, () => Q(gift).mul(t.pick(0, 150)).div(100).round(1).text()), round };
  const above = (v, free, tax) => times(biggest(v - fix(free ?? 0), 0n), fix(Q(tax ?? 0).div(100)));
  let has = fix(amount), others = 0n, g = fix(gift), alone = has, taxes = 0n, short = false; const rows = [];
  for (let y = 1; y <= years && !short; y++) { const tax = above(g, x.gift_free, x.gift_tax); if (g + tax > has) { short = true; break; } has = lifeGrow(has - g - tax, percent); others = lifeGrow(others + g, percent); alone = lifeGrow(alone, percent); taxes += tax; rows.push([Q(y), m(g), m(tax), m(has), m(others)]); g = lifeGrow(g, x.gift_rise ?? 0); }
  if (short) { t.refuses("gifts_over_time", x, /gift|enough|money/); continue; }
  const end = above(has, x.end_free, x.end_tax), without = above(alone, x.end_free, x.end_tax), value = others + has - end - (alone - without);
  lifeCheck("gifts_over_time", x, {
    value: m(value), steps: { "with the others": lifeAll(others), "rest after tax": lifeAll(has - end), "without gifts after tax": lifeAll(alone - without), "tax saved": lifeAll(without - taxes - end), "more for the others": m(value) },
    tables: { Years: lifeRows(["year", "gift", "tax on the gift", "left with you", "with the others"], rows) },
  });
}
lifeCheck("gifts_over_time", { amount: 1000, gift: 100, years: 2, percent: 0, end_tax: 50, gift_tax: 10 }, { value: Q(90), steps: { "tax saved": Q(90) } }); // 200 + (780 - 390) = 590, without 500
t.refuses("gifts_over_time", { amount: 1000, gift: 1001, years: 1, percent: 0 }, /gift|enough/);
t.refuses("gifts_over_time", { amount: 1000, gift: 1000, years: 1, percent: 0, gift_tax: 1 }, /gift|enough/);
t.refuses("gifts_over_time", { amount: 1000, gift: 0, years: 1, percent: 0 }, /gift/);
t.refuses("gifts_over_time", { amount: 1000, gift: 10, years: 1, percent: 0, end_tax: 101 }, /100/);

t.end();
