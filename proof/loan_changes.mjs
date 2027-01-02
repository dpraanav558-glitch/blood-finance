// Claim: what a debt costs is right to the last digit when it does not go as planned: overdrafts, credit lines and limits
// that change, early payments with daily interest, interest that is waived, paused or added to the debt, payments that are
// missed, loans that are made longer, taken to another bank, raised or put together, and security that is worth too little.
//
// How the right values are worked out (loan_walk.mjs has what both proofs of the loans share), with exact fractions only:
//   daily balances    an account day by day: on every single day the moves are booked and the charges of the month before,
//                     and the part of the year that ends there is counted by the rule. Days with the same balance are put
//                     together only for the comparison with the table.
//   plans             are walked row by row, each interest rounded, the last payment takes the rest.
//   today's money     every payment is put back to the first day on its own, as an exact fraction.
// Every cell of every table and every line is compared.
//
//   node loan_changes.mjs             the same cases for everybody
//   node loan_changes.mjs 7           others
//   node loan_changes.mjs --spoil     changes every 50th value, and must find all of these
import { proof, Q, ask, day, dayText } from "./kit.mjs";
import { No, PERIODS, RULES, add, between, compare, draws, equal, fit, inputsOf, interestOf, later, level, money, normal, owedAfter, planTable, rate, walk, whole } from "./loan_walk.mjs";

const t = proof("loan_changes"), draw = draws(t);
const NO = /^(?!not built)/;
const refuses = (name, good, ...bad) => { for (const change of bad) t.refuses(name, inputsOf({ ...good, ...change }), NO); };
const valueOf = (name, inputs) => { const r = ask(name, inputsOf(inputs)); return r.ok ? Q(String(r.value).replace(/,/g, "")) : null; };
const big = (a, b) => (a > b ? a : b), small = (a, b) => (a < b ? a : b), least0 = (x) => big(x, 0n);

// Daily balances --------------------------------------------------------------------------------------------------------------
/**
 * Goes through an account day by day. `costs(balance, day)` gives what it costs in a whole year, one fraction for each
 * kind of charge, `book(charges)` what the balance changes by when they are charged. Gives the stretches and the charges.
 */
function daily(w, { opening, moves, from, to, rule, matures, monthly, cuts = [], costs, book, allowed = () => true }) {
  const a = day(from), z = day(to), byDay = new Map(), breaks = new Set(cuts);
  for (const m of moves) byDay.set(day(m.on), (byDay.get(day(m.on)) ?? 0n) + w.of(m.amount));
  let balance = opening, anchor = a, open = null, sums = null;
  const rows = [], charges = [];
  const close = (d) => {
    if (!open) return;
    const x = between(anchor, open.at, rule, day(matures ?? to)), y = between(anchor, d, rule, day(matures ?? to)), part = y.part.sub(x.part);
    const cost = costs(open.balance, open.at).map((year) => year.mul(part));
    sums = sums ? sums.map((s, k) => s.add(cost[k])) : cost;
    rows.push({ from: open.at, to: d, days: y.days - x.days, balance: open.balance, costs: cost }); open = null;
  };
  const charge = (d) => { const c = sums.map((s) => w.of(s)); balance += book(c); charges.push({ on: d, costs: c, balance }); sums = null; anchor = d; };
  for (let d = a; d <= z; d++) {
    const first = monthly && d > a && dayText(d).endsWith("-01");
    if (d === z || first || byDay.has(d) || breaks.has(d)) close(d);
    if (d === z || first) charge(d);
    if (d === z) break;
    if (byDay.has(d)) { if (!allowed(balance, byDay.get(d), d)) throw new No(); balance += byDay.get(d); }
    open ??= { at: d, balance };
  }
  return { rows, charges, balance };
}
const total = (list) => list.reduce((a, b) => a + b, 0n);
const when = () => { const from = t.date("2019-01-01", "2029-12-28"), long = t.one([t.pick(1, 5), t.pick(20, 100), t.pick(20, 100), t.pick(100, 500)]); return { from, to: t.chance(25) ? `${dayText(day(from) + long + 31).slice(0, 7)}-01` : dayText(day(from) + long) }; };
const anyDay = (o) => { const d = t.date(o.from, dayText(day(o.to) - 1)), first = `${d.slice(0, 7)}-01`; return t.chance(20) && first >= o.from ? first : d; };
const matures = (o) => (o.rule === "isda" ? { matures: t.one([o.to, o.to, dayText(day(o.to) + 100)]) } : {});
const text = (moves) => moves.map((m) => `${m.on ?? m.from}=${m.amount}`).join(t.one([" ", "; "]));

const sorted = (from) => (r) => [dayText(r.from), dayText(r.to), r.days, ...from(r)];
const sumOf = (charges, k) => total(charges.map((x) => x.costs[k]));

for (let c = 0; c < 220; c++) {
  const span = when(), o = { ...span, percent: draw.percent(), rule: t.one(RULES), charged: t.one([undefined, "month", "end"]), round: draw.round() };
  const scale = t.one([500, 50000, 5000000]), moves = t.list(1, 12, () => ({ on: anyDay(o), amount: t.decimal(-scale, scale * 0.8, t.one([0, 2, 3])) }));
  o.moves = text(moves); Object.assign(o, matures(o));
  if (t.chance(70)) o.opening = t.decimal(-scale, scale, 2);
  if (t.chance(60)) { o.limit = t.one(["0", t.decimal(0, scale * 2, 2)]); if (t.chance(80)) o.over_percent = t.decimal(0, 20, 2); }
  const w = money(o.round), limit = o.limit && w.of(o.limit), over = (b) => (limit === undefined ? 0n : least0(-b - limit));
  compare(t, w, "overdraft", inputsOf(o), () => {
    // Interest and what is above the limit are one charge: they are added before they are rounded.
    const { rows, charges, balance } = daily(w, { ...o, moves, opening: w.of(o.opening ?? 0), monthly: o.charged !== "end", costs: (b) => [w.q(least0(-b)).percent(o.percent).add(w.q(over(b)).percent(o.over_percent ?? 0))], book: ([x]) => -x });
    const interest = sumOf(charges, 0);
    return { value: interest, steps: [["days overdrawn", rows.reduce((s, r) => s + (r.balance < 0n ? r.days : 0), 0)], ["highest overdraft", rows.reduce((m, r) => big(m, -r.balance), 0n)], ["balance at the end", balance], ["interest", interest]], tables: {
      Days: { columns: ["from", "to", "days", "balance", "above the limit", "interest"], rows: rows.map(sorted((r) => [r.balance, limit === undefined ? null : over(r.balance), r.costs[0]])) },
      Charges: { columns: ["date", "interest", "balance"], rows: charges.map((x) => [dayText(x.on), x.costs[0], x.balance]) } } };
  });
}
const OPEN = { moves: "2026-04-10=-500", percent: 12, from: "2026-04-01", to: "2026-06-01", rule: "act365" };
const DATES = [{ from: undefined }, { to: undefined }, { to: "2026-04-01" }, { to: "2026-03-01" }, { from: "2026-02-30" }, { rule: "act364" }, { rule: undefined }, { rule: "isda" }, { percent: -1 }, { percent: 1001 }, { percent: undefined }, { charged: "week" }, { to: "2126-04-02" }, { round: "two" }];
refuses("overdraft", OPEN, ...DATES, { moves: "2026-03-31=-500" }, { moves: "2026-06-01=-500" }, { moves: undefined }, { moves: "soon=5" }, { limit: -1 }, { over_percent: 2 }, { limit: 5, over_percent: -1 }, { limit: 5, over_percent: 1001 });

/** Moves that never draw more than is left and never pay back more than is used, seen without charges. */
function lineMoves(o, limitOn, used, count) {
  const days = [...new Set(t.list(1, count, () => anyDay(o)))].sort(), moves = []; let now = Q(used);
  for (const on of days) { const top = Q(limitOn(on)), x = Q(t.decimal(0, top.text(4), t.one([0, 2, 3]))).sub(now).round(3, "down"); if (x.sign) { moves.push({ on, amount: x.text(3) }); now = now.add(x); } }
  return t.chance(50) ? moves.reverse() : moves;
}
for (let c = 0; c < 200; c++) {
  const span = when(), o = { ...span, limit: t.one([t.decimal(100, 9000, 2), "500000", String(t.pick(1, 90) * 100000)]), percent: draw.percent(), rule: t.one(RULES), charged: t.one([undefined, "month", "end"]), interest: t.one([undefined, "paid", "added"]), round: draw.round() };
  if (t.chance(60)) o.used = Q(o.limit).mul(t.decimal(0, 1, 2)).round(2, "down").text(2);
  if (t.chance(70)) o.fee_percent = t.decimal(0, 3, 2);
  const moves = lineMoves(o, () => o.limit, o.used ?? 0, 10); if (!moves.length) continue;
  if (t.chance(6)) moves.push({ on: moves[0].on, amount: t.one([o.limit, `-${o.limit}`]) });
  o.moves = text(moves); Object.assign(o, matures(o));
  const w = money(o.round), limit = w.of(o.limit);
  compare(t, w, "credit_line", inputsOf(o), () => {
    if (w.of(o.used ?? 0) > limit) throw new No();
    const { rows, charges, balance } = daily(w, { ...o, moves, opening: w.of(o.used ?? 0), monthly: o.charged !== "end", costs: (b) => [w.q(b).percent(o.percent), w.q(least0(limit - b)).percent(o.fee_percent ?? 0)], book: ([x, y]) => (o.interest === "added" ? x + y : 0n), allowed: (b, m) => b + m >= 0n && (m <= 0n || b + m <= limit) });
    const interest = sumOf(charges, 0), fee = sumOf(charges, 1), days = rows.reduce((s, r) => s + r.days, 0), average = days ? w.q(total(rows.map((r) => r.balance * BigInt(r.days)))).div(days) : Q(0);
    return { value: interest + fee, steps: [...(days ? [["used on average", average]] : []), ["used at the end", balance], ["interest", interest], ["fee", fee], ["cost", interest + fee]], tables: {
      Days: { columns: ["from", "to", "days", "used", "unused", "interest", "fee"], rows: rows.map(sorted((r) => [r.balance, least0(limit - r.balance), ...r.costs])) },
      Charges: { columns: ["date", "interest", "fee", "used"], rows: charges.map((x) => [dayText(x.on), ...x.costs, x.balance]) } } };
  });
}
compare(t, money("2"), "credit_line", { limit: 1000, used: 100, moves: "2026-01-30=50", from: "2026-01-30", to: "2026-01-31", rule: "bond", percent: 10 }, () => ({ value: 0n, steps: [["used at the end", 15000n], ["interest", 0n], ["fee", 0n], ["cost", 0n]], tables: {
  Days: { columns: ["from", "to", "days", "used", "unused", "interest", "fee"], rows: [["2026-01-30", "2026-01-31", 0, 15000n, 85000n, Q(0), Q(0)]] }, Charges: { columns: ["date", "interest", "fee", "used"], rows: [["2026-01-31", 0n, 0n, 15000n]] } } }));
const LINE = { ...OPEN, limit: 1000, moves: "2026-04-10=500" };
refuses("credit_line", LINE, ...DATES, { limit: 0 }, { limit: -1 }, { limit: undefined }, { moves: "2026-03-31=500" }, { moves: "2026-06-01=500" }, { moves: "2026-04-10=1000.01" }, { moves: "2026-04-10=-1" }, { used: 501 }, { used: 1001 }, { used: -1 }, { fee_percent: -1 }, { fee_percent: 1001 }, { interest: "never" });

for (let c = 0; c < 200; c++) {
  const span = when(), o = { ...span, percent: draw.percent(), rule: t.one(RULES), charged: t.one([undefined, "month", "end"]), interest: t.one([undefined, "paid", "added"]), round: draw.round() }, scale = t.one([500, 50000, 5000000]);
  const limits = [{ from: t.one([o.from, dayText(day(o.from) - t.pick(1, 400))]), amount: t.decimal(scale / 5, scale, 2) }];
  for (const d of new Set(t.list(0, 5, () => anyDay(o)))) if (d !== limits[0].from) limits.push({ from: d, amount: t.chance(10) ? "0" : t.decimal(scale / 5, scale, t.one([0, 2, 3])) });
  limits.sort((a, b) => (a.from < b.from ? -1 : 1));
  const on = (d) => limits.filter((x) => x.from <= d).at(-1).amount;
  if (t.chance(60)) o.used = t.decimal(0, scale, 2);
  if (t.chance(60)) o.over_percent = t.decimal(0, 12, 2);
  if (t.chance(60)) o.fee_percent = t.decimal(0, 3, 2);
  const moves = lineMoves(o, (d) => Q(on(d)).mul("1.3").text(3), o.used ?? 0, 10); if (!moves.length) continue;
  if (t.chance(5)) moves.push({ on: moves[0].on, amount: -scale * 2 });
  o.limits = text(t.chance(50) ? [...limits].reverse() : limits); o.moves = text(moves); Object.assign(o, matures(o));
  const w = money(o.round), limit = (n) => w.of(on(dayText(n)));
  compare(t, w, "changing_limit", inputsOf(o), () => {
    const { rows, charges, balance } = daily(w, { ...o, moves, opening: w.of(o.used ?? 0), monthly: o.charged !== "end", cuts: limits.map((x) => day(x.from)), costs: (b, d) => [w.q(b).percent(o.percent), w.q(least0(b - limit(d))).percent(o.over_percent ?? 0), w.q(least0(limit(d) - b)).percent(o.fee_percent ?? 0)], book: (x) => (o.interest === "added" ? total(x) : 0n), allowed: (b, m) => b + m >= 0n });
    const sums = [0, 1, 2].map((k) => sumOf(charges, k)), above = (r) => least0(r.balance - limit(r.from));
    return { value: total(sums), steps: [["days above the limit", rows.reduce((s, r) => s + (above(r) ? r.days : 0), 0)], ["most above the limit", rows.reduce((m, r) => big(m, above(r)), 0n)], ["free at the end", least0(limit(day(o.to) - 1) - balance)], ["interest", sums[0]], ["extra interest", sums[1]], ["fee", sums[2]], ["cost", total(sums)]], tables: {
      Days: { columns: ["from", "to", "days", "limit", "used", "free", "above the limit", "interest", "extra interest", "fee"], rows: rows.map(sorted((r) => [limit(r.from), r.balance, least0(limit(r.from) - r.balance), above(r), ...r.costs])) },
      Charges: { columns: ["date", "interest", "extra interest", "fee", "used"], rows: charges.map((x) => [dayText(x.on), ...x.costs, x.balance]) } } };
  });
  if (c < 30) {
    const same = { ...o, limits: undefined, over_percent: undefined, limit: String(scale * 4) }, a = valueOf("credit_line", same), b = valueOf("changing_limit", { ...o, over_percent: 3, limits: `${o.from}=${scale * 4}` });
    t.holds("changing_limit", o, a === null ? b === null : b !== null && a.eq(b), `with one limit the cost is ${b}, and the credit line costs ${a}`);
    if (o.rule !== "isda" || o.matures) {
      const turned = text(moves.map((m) => ({ on: m.on, amount: Q(m.amount).neg().text(3) }))), e = { from: o.from, to: o.to, percent: o.percent, rule: o.rule, charged: o.charged, round: o.round, matures: o.matures };
      const x = valueOf("overdraft", { ...e, moves: turned, opening: o.used === undefined ? undefined : Q(o.used).neg().text(2) }), y = valueOf("credit_line", { ...e, moves: o.moves, used: o.used, limit: String(scale * 4), interest: "added" });
      if (y) t.holds("overdraft", o, x?.eq(y), `an overdraft costs ${x}, and the same credit line ${y}`);
    }
  }
}
const CHANGING = { ...OPEN, limits: "2026-04-01=500 2026-05-01=300", moves: "2026-04-10=450" };
refuses("changing_limit", CHANGING, ...DATES.filter((x) => x.to !== "2026-03-01"), { limits: undefined }, { limits: "2026-04-02=500" }, { limits: "2026-04-01=500 2026-06-01=300" }, { limits: "2026-04-01=500 2026-04-01=300" }, { limits: "2026-04-01=-5" }, { moves: "2026-04-10=-1" }, { moves: "2026-03-31=1" }, { moves: "2026-06-01=1" }, { used: -1 }, { over_percent: -1 }, { over_percent: 1001 }, { fee_percent: -1 }, { fee_percent: 1001 }, { interest: "never" });

// Early payments with daily interest ---------------------------------------------------------------------------------------------
/** With `wait`, an early payment only counts from the next due date on; one on the first day makes the loan smaller at once. */
function resting(w, o, early, wait = false) {
  const first = day(o.first_due), end = day(o.matures ?? "2999-12-31"), P = w.of(o.payment), rows = [];
  let last = day(o.from), owed = w.of(o.loan), left = [...early].sort((a, b) => a.on - b.on), exact;
  for (let k = 1; owed > 0n; k++) {
    if (k > 100 * PERIODS[o.every ?? "month"]) throw new No();
    const due = later(first, o.every ?? "month", k - 1, o.day === "last"), before = owed; let paid = 0n, at = last; exact = Q(0);
    const step = (to) => { const a = between(last, at, o.rule, end), b = between(last, to, o.rule, end); exact = exact.add(w.q(owed).percent(o.percent).mul(b.part.sub(a.part))); at = to; };
    while (left.length && left[0].on < due && (!wait || (k === 1 && left[0].on === last))) { const e = left.shift(), x = w.of(e.amount); step(e.on); if (x > owed) throw new No(); owed -= x; paid += x; }
    step(due);
    const interest = w.of(exact), all = owed + interest; let pay = P;
    if (owed === 0n || P >= all) pay = all; else if (P <= interest) throw new No();
    owed = all - pay;
    rows.push({ n: k, due, before, early: paid, interest, principal: pay - interest, paid: pay, after: owed });
    if (wait) while (left.length && left[0].on <= due) owed -= small(owed, w.of(left.shift().amount));
    last = due;
  }
  if (!wait && left.length) throw new No();
  return rows;
}
for (let c = 0; c < 200; c++) {
  const from = t.date("2019-01-01", "2029-12-28"), every = draw.every(), o = { loan: draw.loan(), percent: t.one(["0", t.decimal(1, 30, 2), t.decimal(1, 15, 1), t.decimal(3, 15, 6)]), from, every, rule: t.one(RULES), day: t.one([undefined, "same", "last"]), round: draw.round() };
  o.first_due = dayText(day(from) + t.one([t.pick(1, 5), t.pick(20, 45), t.pick(20, 45), t.pick(80, 200)]));
  if (t.chance(40)) { const d = day(`${o.first_due.slice(0, 7)}-01`); o.first_due = dayText(later(d, "month", 1) - 1); }
  const count = t.pick(1, 40), months = Q(1).div(PERIODS[every ?? "month"]), pay = Q(...level(Q(o.loan).top, rate(o.percent, every), count)).div(Q(o.loan).bottom).mul("1.02").max(Q(o.loan).percent(o.percent).mul(months.add(Q(day(o.first_due) - day(from)).div(360))).mul("1.03"));
  o.payment = pay.round(t.one([0, 2, 3]), "up").text(3);
  if (o.rule === "isda") o.matures = "2999-12-31";
  if (o.day === "last" && (every === "week" || every === "fortnight" || !dayText(day(o.first_due) + 1).endsWith("-01"))) { if (t.chance(80)) o.day = undefined; else { t.refuses("daily_rest_loan", inputsOf(o), /last/); continue; } }
  const wanted = t.one([0, 1, 3, 8]), early = [];
  for (let k = 0; k < wanted; k++) { const d = t.chance(25) ? later(day(o.first_due), every ?? "month", t.pick(0, count - 1), o.day === "last") : t.chance(8) ? day(from) : t.pick(day(from), day(from) + Math.ceil((count * 365) / PERIODS[every ?? "month"])); early.push({ on: d, amount: Q(o.loan).mul(t.decimal("0.001", "0.2", 3)).round(t.one([0, 2, 3]), "up").text(3) }); }
  const w = money(o.round);
  if (c % 12 === 5) { // all that is owed, on a day in the middle
    early.length = 0; let rows; try { rows = resting(w, o, []); } catch { continue; }
    const r = t.one(rows); early.push({ on: t.one([r.due - 1 > (rows[r.n - 2]?.due ?? day(from)) ? r.due - 1 : (rows[r.n - 2]?.due ?? day(from)), rows[r.n - 2]?.due ?? day(from)]), amount: w.q(r.before).text(10) });
  }
  if (early.length) o.early = early.map((e) => `${dayText(e.on)}=${e.amount}`).join(" ");
  compare(t, w, "daily_rest_loan", inputsOf(o), () => {
    const rows = resting(w, o, early), all = add(rows, "interest"), plain = add(resting(w, o, []), "interest"), slow = add(resting(w, o, early, true), "interest");
    return { value: all, steps: [["payments", rows.length], ["interest without early payments", plain], ["interest when they wait", slow], ["saved by paying early", plain - all], ["saved by daily interest", slow - all], ["interest", all]], tables: {
      Plan: { columns: ["number", "due", "owed before", "early", "interest", "principal", "payment", "owed after"], rows: [...rows.map((r) => [String(r.n), dayText(r.due), r.before, r.early, r.interest, r.principal, r.paid, r.after]), ["total", null, null, add(rows, "early"), all, add(rows, "principal"), add(rows, "paid"), null]] } } };
  });
}
const REST = { loan: 1000, percent: 9, payment: 100, from: "2026-01-05", first_due: "2026-02-05", rule: "act365" };
const LOANS = [{ loan: 0 }, { loan: -5 }, { loan: "1000000000000001" }, { loan: "1.12345678901" }, { percent: -1 }, { percent: "1000.1" }, { every: "day" }, { round: "2 sideways" }, { loan: undefined }, { percent: undefined }], COUNTS = [{ count: 0 }, { count: 1201 }, { count: "2.5" }, { count: undefined }];
refuses("daily_rest_loan", REST, ...LOANS, { payment: 7 }, { payment: 0 }, { payment: undefined }, { first_due: "2026-01-05" }, { first_due: "2025-12-05" }, { from: undefined }, { rule: undefined }, { rule: "isda" }, { early: "2026-01-04=5" }, { early: "2026-01-10=0" }, { early: "2026-01-10=-5" }, { early: "2026-01-10=1000.01" }, { early: "2027-06-01=5" }, { day: "first" }, { percent: 0, payment: "0.5" }, { day: "last" }, { day: "last", first_due: "2026-01-31", every: "week" });

// Interest that is not paid, and payments that are missed --------------------------------------------------------------------------
const aLoan = (least = 1) => fit({ loan: draw.loan(), percent: draw.percent(), count: least + draw.count(), every: draw.every(), round: draw.round() });
for (let c = 0; c < 200; c++) {
  const o = aLoan(0); o.first = t.one([1, t.pick(1, o.count)]); o.periods = t.pick(1, Math.min(t.one([3, 12, 1200]), o.count - o.first + 1)); o.what = t.one(["waived", "paused"]); o.payments = t.one(["go-on", "stop"]);
  const w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan), P = equal(w, L, i, o.count), inside = (k) => k >= o.first && k < o.first + o.periods;
  compare(t, w, "waive_interest", inputsOf(o), () => {
    const rows = walk(w, L, i, (k) => (o.payments === "stop" && inside(k) ? 0n : P), { free: inside }), apart = total(rows.filter((r) => inside(r.n)).map((r) => interestOf(w, r.before, i)));
    const late = o.what === "paused" ? apart : 0n, all = add(rows, "interest") + late, plain = add(normal(w, L, i, o.count), "interest"), table = planTable(rows);
    if (late) table.rows.splice(-1, 1, ["set apart", 0n, late, 0n, late, 0n], ["total", null, all, add(rows, "principal"), add(rows, "paid") + late, null]);
    return { value: plain - all, steps: [["payment", P], ["interest of these periods", apart], ["payments in all", rows.filter((r) => r.paid > 0n).length], ["interest", all], ["interest without it", plain], ["saved", plain - all]], tables: { Plan: table } };
  });
}
const PLAIN = { loan: 1000, percent: 9, count: 12 };
refuses("waive_interest", { ...PLAIN, first: 3, periods: 2, what: "waived", payments: "stop" }, ...LOANS, ...COUNTS, { first: 0 }, { first: 13 }, { first: 11, periods: 3 }, { periods: 0 }, { periods: undefined }, { what: "both" }, { what: undefined }, { payments: "later" }, { payments: undefined });

for (let c = 0; c < 200; c++) {
  const o = aLoan(); o.to = t.one(["next", "end", "spread"]); o.missed = t.one([undefined, 1, t.pick(1, 4)]); const m = o.missed ?? 1, last = o.to === "end" ? o.count : o.count - 1;
  if (m > last) continue;
  o.number = t.one([1, last - m + 1, t.pick(1, last - m + 1)]); if (t.chance(50)) o.fee = t.decimal(0, 900, 3);
  const w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan), plan = normal(w, L, i, o.count), P = equal(w, L, i, o.count), fee = w.of(o.fee ?? 0), next = o.number + m;
  if (plan.length < o.number) { t.refuses("move_payment", inputsOf(o), /before payment/); continue; }
  compare(t, w, "move_payment", inputsOf(o), () => {
    let now = P, owes;
    const rows = walk(w, L, i, (k, owed, interest) => {
      if (k === next) { owes = owed; if (o.to === "spread") now = equal(w, owed, i, o.count - next + 1); if (o.to === "next") return owed + interest - owedAfter(plan, k, L); }
      return k >= o.number && k < next ? 0n : now;
    }, { count: o.to === "end" ? o.count + m : o.count });
    const all = add(rows, "interest"), plain = add(plan, "interest"), line = { next: ["next payment", rows[next - 1].paid], end: ["last payment", rows.at(-1).paid], spread: ["new payment", now] }[o.to];
    return { value: all - plain + fee, steps: [["payment", P], ["owed after what was missed", owes], line, ["interest", all], ["interest without it", plain], ["extra interest", all - plain], ["cost", all - plain + fee]], tables: { Plan: planTable(rows) } };
  });
}
refuses("move_payment", { loan: 10, percent: 0, count: 24, number: 12, to: "end", round: "0 up" }, {});
refuses("move_payment", { ...PLAIN, number: 3, to: "next" }, ...LOANS, ...COUNTS, { number: 0 }, { number: 12 }, { number: 12, to: "spread" }, { number: 13, to: "end" }, { number: 11, missed: 3, to: "end" }, { number: 10, missed: 3 }, { missed: 0 }, { number: undefined }, { to: undefined }, { to: "never" }, { fee: -1 });

/** What payments are worth on the first day at the rate i, as top / bottom: put back one period after another, from the end. */
function today(paid, { a, b }) {
  const g = a + b; let top = 0n, bottom = 1n;
  for (const x of [...paid].reverse()) { top = (top + x * bottom) * b; bottom *= g; }
  return [top, bottom];
}
for (let c = 0; c < 180; c++) {
  const o = aLoan(0); o.new_count = Math.min(draw.count(), 100 * PERIODS[o.every ?? "month"]); if (t.chance(70)) o.new_percent = draw.percent();
  if (t.chance(60)) o.overdue = Q(o.loan).mul(t.decimal(0, "0.2", 3)).round(t.one([0, 2, 3])).text(3); if (t.chance(60)) o.write_off = Q(o.loan).mul(t.decimal(0, "0.9", 3)).round(t.one([0, 2, 3])).text(3);
  const w = money(o.round), i = rate(o.percent, o.every), j = rate(o.new_percent ?? o.percent, o.every), L = w.of(o.loan), owes = L + w.of(o.overdue ?? 0), fresh = owes - w.of(o.write_off ?? 0);
  compare(t, w, "restructure_loan", inputsOf(o), () => {
    if (fresh <= 0n) throw new No();
    const P = equal(w, L, i, o.count), N = equal(w, fresh, j, o.new_count), rows = normal(w, fresh, j, o.new_count), [top, bottom] = today(rows.map((r) => r.paid), i);
    return { value: N, steps: [["payment before", P], ["owed in the new loan", fresh], ["interest before", add(normal(w, L, i, o.count), "interest")], ["interest of the new loan", add(rows, "interest")], ["change of the payment", N - P], ["lost for the bank in today's money", whole(owes * bottom - top, bottom, w.how)], ["new payment", N]], tables: { Plan: planTable(rows) } };
  });
}
refuses("restructure_loan", { ...PLAIN, new_count: 24 }, ...LOANS, ...COUNTS, { new_count: 0 }, { new_count: 1201 }, { new_count: undefined }, { new_percent: -1 }, { new_percent: 1001 }, { overdue: -1 }, { write_off: -1 }, { write_off: 1000 }, { write_off: 1100, overdue: 100 });

for (let c = 0; c < 180; c++) {
  const o = { loan: draw.loan(), percent: draw.percent(), periods: t.one([1, t.pick(1, 24), t.pick(1, 60)]), adds: t.one(["each", "end"]), every: draw.every(), round: draw.round() };
  if (t.chance(60)) o.count = Math.min(draw.count(), 100 * PERIODS[o.every ?? "month"]);
  const w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan);
  if (t.chance(50)) o.pays = w.q(interestOf(w, L, i)).mul(t.one(["0.5", "0.9", "1", "1", "1.01"])).round(2, "down").text(2);
  const pays = w.of(o.pays ?? 0);
  compare(t, w, "capitalise_interest", inputsOf(o), () => {
    const rows = []; let owed = L, apart = 0n;
    for (let k = 1; k <= o.periods; k++) {
      const interest = interestOf(w, owed, i), unpaid = interest - pays; if (unpaid < 0n) throw new No(); apart += unpaid;
      const added = o.adds === "each" ? unpaid : k === o.periods ? apart : 0n; rows.push([String(k), owed, interest, pays, unpaid, added, owed + added]); owed += added;
    }
    const col = (k) => total(rows.map((r) => r[k])), tables = { Unpaid: { columns: ["number", "owed before", "interest", "payment", "unpaid", "added", "owed after"], rows: [...rows, ["total", null, col(2), col(3), col(4), col(5), null]] } }, steps = [["interest added", owed - L]];
    if (o.count) { const P = equal(w, owed, i, o.count), plain = equal(w, L, i, o.count); steps.push(["payment after that", P], ["payment if nothing were added", plain], ["more each time", P - plain]); tables.Plan = planTable(walk(w, owed, i, () => P, { from: o.periods + 1, count: o.periods + o.count })); }
    return { value: owed, steps: [...steps, ["owed", owed]], tables };
  });
}
refuses("capitalise_interest", { ...PLAIN, periods: 3, adds: "each" }, ...LOANS, { count: 0 }, { count: 1201 }, { periods: 0 }, { periods: 1201 }, { periods: undefined }, { adds: "never" }, { adds: undefined }, { pays: -1 }, { pays: "7.51" });

// Another bank, more money, one loan for several ------------------------------------------------------------------------------------
for (let c = 0; c < 200; c++) {
  const o = aLoan(0); o.new_percent = t.chance(60) ? Q(o.percent).sub(t.decimal(-1, 3, 2)).max(0).text(8) : draw.percent(); if (t.chance(50)) o.new_count = Math.min(draw.count(), 100 * PERIODS[o.every ?? "month"]);
  const w = money(o.round), i = rate(o.percent, o.every), j = rate(o.new_percent, o.every), L = w.of(o.loan);
  if (t.chance(40)) o.payment = w.q(equal(w, L, i, o.count)).mul(t.one(["1", "1.2", "0.99", "1.7"])).round(t.one([0, 2, 3]), "up").text(3);
  if (t.chance(60)) o.fee = t.one([t.decimal(0, 5000, 3), Q(o.loan).mul("0.003").text(3)]); if (t.chance(50)) o.fee_percent = t.decimal(0, 2, 2); if (t.chance(40)) o.exit_percent = t.decimal(0, 3, 2); if (t.chance(50)) o.discount_percent = draw.percent();
  compare(t, w, "switch_loan", inputsOf(o), () => {
    const P = o.payment ? w.of(o.payment) : equal(w, L, i, o.count), count = o.new_count ?? o.count, N = equal(w, L, j, count);
    if (o.payment && P <= interestOf(w, L, i)) throw new No();
    const old = normal(w, L, i, o.count, P), fresh = normal(w, L, j, count), part = (p) => w.of(w.q(L).percent(p ?? 0)), fees = w.of(o.fee ?? 0) + part(o.fee_percent) + part(o.exit_percent);
    const saved = Array.from({ length: Math.max(old.length, fresh.length) }, (_, k) => (old[k]?.paid ?? 0n) - (fresh[k]?.paid ?? 0n)), [top, bottom] = today(saved, rate(o.discount_percent ?? o.new_percent, o.every));
    let so = 0n, back = fees ? null : 0; for (const [k, x] of saved.entries()) { so += x; if (back === null && so >= fees) back = k + 1; }
    const a = add(old, "paid"), b = add(fresh, "paid") + fees, value = whole(top - fees * bottom, bottom, w.how), [x, y] = [old, fresh].map((r) => add(r, "interest"));
    return { value, steps: [["payment now", P], ["new payment", N], ["fees", fees], ["saved in all", a - b], ...(back === null ? [] : [["fees earned back after", back]]), ["saved in today's money", value]], tables: {
      Compare: { columns: ["what", "now", "new", "saved"], rows: [["payment", P, N, P - N], ["payments", old.length, fresh.length, old.length - fresh.length], ["interest", x, y, x - y], ["fees", 0n, fees, -fees], ["paid in all", a, b, a - b]] }, Plan: planTable(fresh) } };
  });
}
refuses("switch_loan", { ...PLAIN, new_percent: 8 }, ...LOANS, ...COUNTS, { new_percent: -1 }, { new_percent: undefined }, { new_percent: 1001 }, { new_count: 0 }, { new_count: 1201 }, { payment: 7 }, { payment: "7.5" }, { fee: -1 }, { fee_percent: -1 }, { fee_percent: 101 }, { exit_percent: -1 }, { exit_percent: 101 }, { discount_percent: -1 }, { discount_percent: 1001 });

for (let c = 0; c < 180; c++) {
  const o = aLoan(0), most = 100 * PERIODS[o.every ?? "month"]; o.extra = draw.loan(); o.new_percent = draw.percent(); o.new_count = Math.min(draw.count(), most); if (t.chance(50)) o.fee = t.decimal(0, 5000, 3);
  if (t.chance(60)) { o.other_percent = draw.percent(); if (t.chance(60)) o.other_count = Math.min(draw.count(), most); }
  const w = money(o.round), i = rate(o.percent, o.every), j = rate(o.new_percent, o.every), L = w.of(o.loan), E = w.of(o.extra), fee = w.of(o.fee ?? 0), count = o.other_count ?? o.new_count;
  compare(t, w, "top_up_loan", inputsOf(o), () => {
    const P = equal(w, L, i, o.count), N = equal(w, L + E, j, o.new_count), rows = normal(w, L + E, j, o.new_count), now = add(normal(w, L, i, o.count), "interest"), fresh = add(rows, "interest"), steps = [["payment now", P], ["interest now", now], ["owed with the top-up", L + E], ["interest of the new loan", fresh], ["extra cost", fresh + fee - now], ["more each time", N - P]];
    if (o.other_percent) { const z = rate(o.other_percent, o.every), two = now + add(normal(w, E, z, count), "interest"); steps.push(["payment with a second loan", P + equal(w, E, z, count)], ["interest with a second loan", two], ["saved against a second loan", two - fresh - fee]); }
    return { value: N, steps: [...steps, ["new payment", N]], tables: { Plan: planTable(rows) } };
  });
}
refuses("top_up_loan", { ...PLAIN, extra: 500, new_percent: 10, new_count: 24 }, ...LOANS, ...COUNTS, { extra: 0 }, { extra: -1 }, { extra: undefined }, { new_percent: -1 }, { new_percent: undefined }, { new_count: 0 }, { new_count: undefined }, { fee: -1 }, { other_count: 12 }, { other_percent: -1 }, { other_percent: 9, other_count: 0 });

for (let c = 0; c < 180; c++) {
  const o = fit({ percent: draw.percent(), count: draw.count(), every: draw.every(), round: draw.round() }), w = money(o.round), most = 100 * PERIODS[o.every ?? "month"];
  if (t.chance(60)) o.fee = t.decimal(0, 5000, 3); if (t.chance(60)) o.fee_added = t.one(["yes", "no"]);
  const loans = t.list(1, 6, (k) => {
    const x = { name: `${t.one(["Card", "Car", "House"])} ${k + 1}`, loan: draw.loan(), percent: draw.percent(), count: Math.min(draw.count(), most) };
    if (t.chance(40)) x.payment = w.q(equal(w, w.of(x.loan), rate(x.percent, o.every), x.count)).mul(t.one(["1", "1.1", "0.98", "2"])).round(t.one([0, 2, 3]), "up").text(3);
    return x;
  });
  o.loans = loans.map((x) => [x.name, x.loan, x.percent, x.count, x.payment].filter((v) => v !== undefined).join("=")).join(";");
  compare(t, w, "merge_loans", inputsOf(o), () => {
    const all = loans.map((x) => {
      const i = rate(x.percent, o.every), L = w.of(x.loan), P = x.payment ? w.of(x.payment) : equal(w, L, i, x.count);
      if (x.payment && P <= interestOf(w, L, i)) throw new No();
      const rows = normal(w, L, i, x.count, P); return { ...x, L, P, times: rows.length, interest: add(rows, "interest") };
    });
    const sum = (k) => total(all.map((x) => x[k])), fee = w.of(o.fee ?? 0), owed = sum("L") + (o.fee_added === "yes" ? fee : 0n), j = rate(o.percent, o.every), rows = normal(w, owed, j, o.count), N = equal(w, owed, j, o.count), fresh = add(rows, "interest"), value = sum("interest") - fresh - fee;
    const average = all.reduce((s, x) => s.add(w.q(x.L).mul(x.percent)), Q(0)).div(w.q(sum("L")));
    return { value, steps: [["owed together", sum("L")], ["average rate in percent", average], ["payments now", sum("P")], ["new payment", N], ["less each time", sum("P") - N], ["interest of the old loans", sum("interest")], ["interest of the new loan", fresh], ["saved", value]], tables: {
      Loans: { columns: ["name", "owed", "percent", "payment", "payments", "interest"], rows: [...all.map((x) => [x.name, x.L, Q(x.percent), x.P, x.times, x.interest]), ["total", sum("L"), null, sum("P"), null, sum("interest")]] }, Plan: planTable(rows) } };
  });
}
refuses("merge_loans", { loans: "A=1000=9=12;B=500=20=6", percent: 10, count: 12 }, ...LOANS.filter((x) => !("loan" in x)), ...COUNTS, { loans: undefined }, { loans: "" }, { loans: "A=1000=9=12;A=500=20=6" }, { loans: "A=0=9=12" }, { loans: "A=1000=-9=12" }, { loans: "A=1000=9=0" }, { loans: "A=1000=9=12=7.5" }, { fee: -1 }, { fee_added: "maybe" }, { loans: Array.from({ length: 101 }, (_, k) => `L${k}=100=9=12`).join(";") });

// Security ---------------------------------------------------------------------------------------------------------------------------
const long = (top, bottom) => Q(whole(top * 10n ** 60n, bottom, "half-even"), 10n ** 60n);
for (let c = 0; c < 200; c++) {
  const o = fit({ security: draw.loan(), value_percent: t.one([t.decimal(10, 100, 2), "75", "100"]), percent: draw.percent(), count: draw.count(), pay: t.one(["end", "interest", "equal"]), every: draw.every(), round: draw.round() });
  if (o.pay === "end" && Number(o.percent) * o.count / PERIODS[o.every ?? "month"] > 1500) o.percent = "9";
  const w = money(o.round), i = rate(o.percent, o.every), S = w.of(o.security), most = w.cut(w.q(S).percent(o.value_percent));
  if (t.chance(50)) o.loan = w.q(most).mul(t.one(["1", "0.5", t.decimal("0.1", 1, 3)])).round(Math.min(w.places, 3), "down").max("0.5").text(3);
  if (t.chance(70)) o.change_percent = o.count > 40 ? t.decimal(-1, 1, 3) : t.one([t.decimal(-5, 5, 2), t.decimal(-1, 1, 3), "-20"]);
  if (t.chance(60)) o.call_percent = t.decimal(50, 120, 1);
  const L = o.loan ? w.of(o.loan) : most, up = Q(1).add(Q(o.change_percent ?? 0).div(100)), P = equal(w, L, i, o.count);
  compare(t, w, "secured_loan", inputsOf(o), () => {
    if (L <= 0n || L > most) throw new No();
    const rows = walk(w, L, i, (k, owed, interest) => (o.pay === "end" ? 0n : o.pay === "interest" ? interest : P), { count: o.count });
    let top = S, bottom = 1n; const worth = [], ltv = [];
    for (const r of rows) { top *= up.top; bottom *= up.bottom; worth.push(w.share(1n, top, bottom)); ltv.push(long((r.before + r.interest) * bottom * 100n, top)); }
    const highest = ltv.reduce((m, x) => m.max(x)), call = o.call_percent === undefined ? -1 : ltv.findIndex((x) => x.gt(o.call_percent)), table = planTable(rows);
    return { value: L, cut: ["most that is possible", "loan"], steps: [["most that is possible", most], ["interest", add(rows, "interest")], ["security at the end", worth.at(-1)], ["highest loan to value in percent", highest], ...(call < 0 ? [] : [["too little security from", call + 1]]), ["loan", L]], tables: { Plan: { columns: [...table.columns, "security", "loan to value in percent"], rows: table.rows.map((r, k) => [...r, worth[k] ?? null, ltv[k] ?? null]) } } };
  });
}
refuses("secured_loan", { security: 1000, value_percent: 75, percent: 9, count: 12, pay: "end" }, ...LOANS.filter((x) => x.loan !== undefined || !("loan" in x)), ...COUNTS, { security: 0 }, { security: -1 }, { security: undefined }, { value_percent: 0 }, { value_percent: 101 }, { value_percent: undefined }, { pay: "never" }, { pay: undefined }, { loan: "750.01" }, { change_percent: -100 }, { change_percent: 101 }, { call_percent: 0 });

for (let c = 0; c < 220; c++) {
  const list = t.list(1, 7, (k) => ({ name: `${t.one(["Shares", "Gold", "House"])} ${k + 1}`, worth: t.chance(5) ? "0" : t.decimal(100, 900000, t.one([0, 2, 3])), percent: t.one([t.decimal(1, 99, 1), "50", "75", "100", "0"]) })), round = draw.round(), w = money(round);
  const each = list.map((x) => ({ ...x, units: w.of(x.worth), counts: w.of(w.q(w.of(x.worth)).percent(x.percent)) })), counted = total(each.map((x) => x.counts));
  const loan = (t.chance(8) ? w.q(counted) : w.q(counted).mul(t.decimal("0.5", "1.6", 3)).round(t.one([0, 2, 3]))).max("0.5").text(3), o = { loan, securities: list.map((x) => `${x.name}=${x.worth}=${x.percent}`).join(";"), round }, L = w.of(loan);
  compare(t, w, "security_shortfall", inputsOf(o), () => {
    if (L <= 0n) throw new No();
    const gap = least0(L - counted), g = w.q(gap);
    const rows = each.map((x) => {
      const more = x.percent === "0" ? null : w.raise(g.mul(100).div(x.percent)), sell = Q(x.percent).eq(100) ? null : w.raise(g.div(Q(100).sub(x.percent)).mul(100));
      return [x.name, x.units, Q(x.percent), x.counts, gap || more === null ? more : 0n, gap ? (sell !== null && sell <= x.units ? sell : null) : 0n];
    });
    return { value: gap, steps: [["counted", counted], ...(gap ? [] : [["to spare", counted - L], ["can fall by percent", Q(100).sub(w.q(L).div(w.q(counted)).mul(100))]]), ["shortfall", gap]], tables: { Securities: { columns: ["name", "worth", "percent", "counts", "more of it", "sell of it"], rows: [...rows, ["total", total(each.map((x) => x.units)), null, counted, null, null]] } } };
  });
}
refuses("security_shortfall", { loan: 1000, securities: "A=500=50;B=400=75" }, { loan: 0 }, { loan: -1 }, { loan: undefined }, { securities: undefined }, { securities: "" }, { securities: "A=-5=50" }, { securities: "A=5=-50" }, { securities: "A=5=101" }, { securities: "A=5=50;A=6=50" }, { round: "two" }, { securities: Array.from({ length: 101 }, (_, k) => `S${k}=100=50`).join(";") });

t.end();
