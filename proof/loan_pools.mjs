// Claim: what many loans and big loans bring is right to the last digit: groups and lenders that share, pools where some
// loans fail and some are paid early, tranches and who bears the losses, loans that are written off, late or sold, promises
// to a bank, and rates that follow goals.
//
// How the right values are worked out (loan_walk.mjs has what the proofs of the loans share), with exact fractions only:
//   pools           period by period: failed, interest, principal, early and lost money, each rounded from the exact part.
//                   The rate of a period comes from the yearly one with a root that is found digit by digit (90 decimals).
//   tranches        a purse: the cash of a period and the reserve are put into it, everybody takes in the order of the
//                   contract, and the purse must be empty at the end. Small purses are emptied coin by coin. Losses are
//                   taken from the last tranche up. In every reply, all that comes in must go out exactly once.
//   yearly rates    by halving, with every payment put back to the first day on its own.
//   shares          one after the other, and the last one takes what is left.
// Every cell of every table and every line is compared.
//
//   node loan_pools.mjs             the same cases for everybody
//   node loan_pools.mjs 7           others
//   node loan_pools.mjs --spoil     changes every 50th value, and must find all of these
import { proof, Q, R, ask, day, dayText } from "./kit.mjs";
import { No, PERIODS, add, compare, draws, equal, fit, inputsOf, interestOf, money, normal, planTable, rate, walk, whole } from "./loan_walk.mjs";

const t = proof("loan_pools"), draw = draws(t);
const NO = /^(?!not built)/;
const refuses = (name, good, ...bad) => { for (const change of bad) t.refuses(name, inputsOf({ ...good, ...change }), NO); };
const valueOf = (name, inputs) => { const r = ask(name, inputsOf(inputs)); return r.ok ? Q(String(r.value).replace(/,/g, "")) : null; };
const plain = (text) => Q(String(text ?? 0).replace(/,/g, ""));
const total = (list) => list.reduce((a, b) => a + b, 0n), small = (a, b) => (a < b ? a : b), least0 = (x) => (x > 0n ? x : 0n);
const part = (w, units, percent) => w.of(w.q(units).percent(percent));
const yearsOf = (o) => PERIODS[o.every ?? "month"], most = (o) => 100 * yearsOf(o);
const rows = (list) => list.map((x) => x.map((v) => v ?? "").join("=").replace(/=+$/, "")).join(";");

/** The rate for one period at which the payments are worth `today`, by halving. Payments and today are fractions. */
const FINE = 10n ** 70n, fine = (x) => (Q(x).top * FINE) / Q(x).bottom;
function yieldOf(today, paid) {
  const list = paid.map(fine).reverse(); today = fine(today);
  const above = (r) => { const v = (FINE * FINE) / (FINE + r); let s = 0n; for (const x of list) s = ((s + x) * v) / FINE; return s > today; };
  if (!above(0n)) return Q(0);
  let low = 0n, high = FINE; while (above(high)) high *= 2n;
  while (high - low > 10n ** 42n) { const mid = (low + high) / 2n; if (above(mid)) low = mid; else high = mid; }
  return Q(low, FINE);
}

// One loan, several people ----------------------------------------------------------------------------------------------------
const NAMES = ["Asha", "Meena", "Rani", "Devi", "Lata", "Uma", "Zoya"];
/** The flat plan of one member: the same interest in every payment, and the last one has what is left of both. */
function flatPlan(w, L, o) {
  const all = w.share(L * Q(o.percent).top, BigInt(o.count), Q(o.percent).bottom * 100n * BigInt(yearsOf(o))), P = w.share(L + all, 1n, BigInt(o.count)), each = w.share(all, 1n, BigInt(o.count)), list = [];
  let owed = L, left = all;
  for (let k = 1; k <= o.count && owed + left > 0n; k++) {
    const ends = k === o.count || P >= owed + left, paid = ends ? owed + left : P, interest = ends ? left : small(left, each > paid - owed ? each : paid - owed);
    list.push({ n: k, before: owed, interest, principal: paid - interest, paid, after: owed + interest - paid }); owed += interest - paid; left -= interest;
  }
  return { list, P };
}
/** Several plans added, number by number. */
const together = (plans) => Array.from({ length: Math.max(...plans.map((p) => p.length)) }, (_, k) => plans.reduce((s, p) => (p[k] ? { n: k + 1, before: s.before + p[k].before, interest: s.interest + p[k].interest, principal: s.principal + p[k].principal, paid: s.paid + p[k].paid, after: s.after + p[k].after } : s), { n: k + 1, before: 0n, interest: 0n, principal: 0n, paid: 0n, after: 0n }));
for (let c = 0; c < 170; c++) {
  const o = fit({ percent: draw.percent(), count: draw.count(), kind: t.one(["flat", "reducing"]), every: draw.every() ?? "week", round: draw.round() }), w = money(o.round), i = rate(o.percent, o.every);
  const members = t.list(1, 7, (k) => ({ name: NAMES[k], loan: t.one([() => String(t.pick(5, 90) * 1000), () => t.decimal(500, 90000, 3)])() }));
  o.members = rows(members.map((m) => [m.name, m.loan])); if (t.chance(60)) o.fee_percent = t.decimal(0, 4, 2); if (t.chance(50)) o.deposit_percent = t.one([t.decimal(0, 20, 1), "5", "10"]);
  compare(t, w, "group_loan", inputsOf(o), () => {
    const all = members.map((m) => {
      const L = w.of(m.loan), fee = part(w, L, o.fee_percent ?? 0), deposit = part(w, L, o.deposit_percent ?? 0), { list, P } = o.kind === "flat" ? flatPlan(w, L, o) : { list: normal(w, L, i, o.count), P: equal(w, L, i, o.count) };
      if (L - fee - deposit <= 0n) throw new No();
      return { name: m.name, L, got: L - fee - deposit, P, last: list.at(-1).paid, interest: add(list, "interest"), fee, deposit, list };
    });
    const sum = (k) => total(all.map((x) => x[k])), plan = together(all.map((x) => x.list)), flows = plan.map((r) => w.q(r.paid)); for (const x of all) flows[x.list.length - 1] = flows[x.list.length - 1].sub(w.q(x.deposit));
    const line = (x) => [x.L, x.got, x.P, x.last, x.interest, x.fee, x.deposit];
    return { value: sum("P"), steps: [["lent in all", sum("L")], ["received in all", sum("got")], ["interest", sum("interest")], ["fees", sum("fee")], ["cost in all", sum("interest") + sum("fee")], ["yearly cost in percent", yieldOf(w.q(sum("got")), flows).mul(yearsOf(o) * 100)], ["payment of the group", sum("P")]], tables: {
      Members: { columns: ["name", "loan", "received", "payment", "last payment", "interest", "fee", "deposit"], rows: [...all.map((x) => [x.name, ...line(x)]), ["total", ...["L", "got", "P", "last", "interest", "fee", "deposit"].map(sum)]] }, Plan: planTable(plan) } };
  });
}
const COMMON = [{ percent: -1 }, { percent: 1001 }, { percent: undefined }, { count: 0 }, { count: 1201 }, { count: "1.5" }, { count: undefined }, { every: "day" }, { round: "two" }], LOANS = [{ loan: 0 }, { loan: -1 }, { loan: undefined }, { loan: "1000000000000001" }, { loan: "1.12345678901" }];
const many = (n, rest) => Array.from({ length: n }, (_, k) => `N${k}=${rest}`).join(";");
refuses("group_loan", { members: "A=100;B=200", percent: 12, count: 10, kind: "flat", every: "month" }, ...COMMON, { count: 5201, every: undefined }, { members: undefined }, { members: "" }, { members: "A=100;A=200" }, { members: "A=0" }, { members: "A=-5" }, { members: many(101, 100) }, { kind: "round" }, { kind: undefined }, { fee_percent: -1 }, { fee_percent: 101 }, { deposit_percent: -1 }, { deposit_percent: 101 }, { fee_percent: 50, deposit_percent: 50 });

/** An amount by parts: each one rounded, never more than is left, and the last one takes the rest. */
const shared = (w, units, parts, all) => { let left = units; return parts.map((p, k) => { const x = k === parts.length - 1 ? left : small(left, w.of(w.q(units).mul(p).div(all))); left -= x; return x; }); };
for (let c = 0; c < 150; c++) {
  const o = fit({ loan: draw.loan(), count: draw.count(), every: draw.every(), round: draw.round() }); if (c % 5 === 0) { o.loan = t.pick(300, 3000); o.round = t.one(["0", "0 up", "0 down"]); }
  const w = money(o.round), L = w.of(o.loan), n = t.pick(2, 5), parts = []; let left = Q(100);
  for (let k = 0; k < n; k++) { const x = k === n - 1 ? left : left.mul(t.decimal("0.1", "0.9", 1)).round(t.one([0, 1, 3]), "up").min(left.sub("0.01")); parts.push(x); left = left.sub(x); }
  const lenders = parts.map((share, k) => ({ name: ["Fund", "Bank", "Trust", "Union", "Pool"][k], share, percent: t.chance(80) ? t.decimal(4, 18, t.one([0, 2, 4])) : draw.percent() }));
  o.lenders = rows(lenders.map((x) => [x.name, x.share.text(), x.percent])); if (t.chance(60)) o.percent = draw.percent();
  compare(t, w, "shared_loan", inputsOf(o), () => {
    const blended = lenders.reduce((s, x) => s.add(x.share.percent(x.percent)), Q(0)), i = rate(o.percent ?? blended, o.every), P = equal(w, L, i, o.count), plan = normal(w, L, i, o.count);
    const split = (owed, was) => {
      // No lender is owed more than before: what would be too much goes to the first one that has room for it.
      const x = shared(w, owed, parts, 100); if (!was) return x;
      let over = 0n; for (const k of x.keys()) if (x[k] > was[k]) { over += x[k] - was[k]; x[k] = was[k]; }
      for (const k of x.keys()) { const more = small(over, was[k] - x[k]); x[k] += more; over -= more; }
      return x;
    };
    let before = split(L); const lent = before, got = plan.map((r) => { const after = split(r.after, before), x = { n: r.n, principal: before.map((b, k) => b - after[k]), interest: before.map((b, k) => interestOf(w, b, rate(lenders[k].percent, o.every))) }; x.extra = r.interest - total(x.interest); before = after; return x; });
    const sums = lenders.map((_, k) => ({ principal: total(got.map((x) => x.principal[k])), interest: total(got.map((x) => x.interest[k])) })), extra = total(got.map((x) => x.extra)), theirs = total(sums.map((x) => x.interest)), pairs = (x) => lenders.flatMap((_, k) => [x.principal[k], x.interest[k]]);
    return { value: P, steps: [["blended rate in percent", blended], ["interest", add(plan, "interest")], ["interest of the lenders", theirs], ["extra for the first lender", extra], ["payment", P]], tables: {
      Plan: planTable(plan), Shares: { columns: ["number", ...lenders.flatMap((x) => [`${x.name} principal`, `${x.name} interest`]), "extra"], rows: [...got.map((x) => [String(x.n), ...pairs(x), x.extra]), ["total", ...sums.flatMap((x) => [x.principal, x.interest]), extra]] },
      Lenders: { columns: ["name", "share", "percent", "lent", "interest", "extra", "gets in all"], rows: [...lenders.map((x, k) => [x.name, x.share, Q(x.percent), lent[k], sums[k].interest, k ? 0n : extra, lent[k] + sums[k].interest + (k ? 0n : extra)]), ["total", Q(100), null, L, theirs, extra, L + theirs + extra]] } } };
  });
}
refuses("shared_loan", { loan: 1000, count: 12, lenders: "A=20=14;B=80=9" }, ...LOANS, ...COMMON.filter((x) => x.percent !== undefined || !("percent" in x)), { lenders: undefined }, { lenders: "A=100=9" }, { lenders: "A=20=14;B=79=9" }, { lenders: "A=20=14;B=81=9" }, { lenders: "A=0=14;B=100=9" }, { lenders: "A=-20=14;B=120=9" }, { lenders: "A=20=14;A=80=9" }, { lenders: "A=20=-1;B=80=9" }, { lenders: many(21, "4=9") });

// Pools -----------------------------------------------------------------------------------------------------------------------
const roots = new Map();
/** 1 - (1 - percent / 100)^(1/n): the root is found digit by digit with whole numbers. */
function ofPeriod(percent, n) {
  const key = `${percent}/${n}`; if (roots.has(key)) return roots.get(key);
  const x = Q(1).sub(Q(percent).div(100)), ONE = 10n ** 90n, N = BigInt(n), want = (x.top * ONE ** N) / x.bottom; let root = 0n;
  if (n === 1) root = null; else for (let step = ONE; step > 0n; step /= 10n) while (root + step <= ONE && (root + step) ** N <= want) root += step;
  const r = root === null ? Q(1).sub(x) : Q(ONE - root, ONE); roots.set(key, r); return r;
}
const perYear = (text, k, n) => { const list = String(text ?? "0").split(" "); return list[Math.min(Math.floor((k - 1) / n), list.length - 1)]; };
const levels = new Map();
/** What the equal payment for 1 and k periods has of principal, as top / bottom, for all k up to count: added up once. */
function principals({ a, b }, count) {
  const key = `${a}/${b}`; let list = levels.get(key); if (!list) levels.set(key, (list = [null, { g: a + b, s: 1n, bs: 1n }]));
  for (let k = list.length; k <= count; k++) { const o = list[k - 1], bs = o.bs * b; list.push({ g: o.g * (a + b), s: o.s * (a + b) + bs, bs }); }
  return (k) => [list[k].g - a * list[k].s, b * list[k].s]; // g / (b s) is the payment, and a / b the interest
}
/** The pool, period by period. `early(k)` is the early rate of period k. */
function poolOf(w, L, { percent, count, every, fails, loss = "100", early }) {
  const i = rate(percent, every), n = PERIODS[every ?? "month"], list = [], share = principals(i, count), keep = Q(1).sub(Q(loss).div(100)); let pool = L;
  for (let k = 1; k <= count && pool > 0n; k++) {
    const f = ofPeriod(perYear(fails, k, n), n), e = typeof early === "function" ? early(k) : ofPeriod(perYear(early, k, n), n);
    const failed = small(pool, w.share(pool, f.top, f.bottom)), go = pool - failed, [top, bottom] = share(count - k + 1), last = k === count;
    const interest = interestOf(w, go, i), principal = last ? go : small(go, w.share(go, top, bottom)), soon = last ? 0n : small(go - principal, w.share(go - principal, e.top, e.bottom)), back = small(failed, w.share(failed, keep.top, keep.bottom));
    const after = go - principal - soon; list.push({ n: k, before: pool, failed, interest, principal, early: soon, back, lost: failed - back, after, e, cash: interest + principal + soon + back }); pool = after;
  }
  return list;
}
const yearly = (high) => t.one([() => "0", () => t.decimal(0, high, 2), () => t.decimal(0, high, 1), () => t.list(2, 4, () => t.decimal(0, high, 1)).join(" "), () => t.one(["100", "19", "50", "36"])])();
const poolTable = (list) => { const cols = ["failed", "interest", "principal", "early", "back", "lost"]; return { columns: ["number", "pool before", ...cols, "pool after"], rows: [...list.map((r) => [String(r.n), r.before, ...cols.map((c) => r[c]), r.after]), ["total", null, ...cols.map((c) => add(list, c)), null]] }; };
/** A loan whose debt would grow more than a million times until the end gets a smaller rate: its first principal is almost 0. */
const calm = (x, n) => (x.count * Math.log(1 + Number(x.percent) / 100 / n) > 13 ? { ...x, percent: "7.5" } : x);
const poolLoan = () => { const o = fit({ loan: draw.loan(), percent: draw.percent(), count: draw.count(), every: draw.every(), round: draw.round() }); return calm(o, yearsOf(o)); };
const LOOSE = 40n; // without rounding, so many units of the 15th place may be lost in the roots and divisions of the library

for (let c = 0; c < 170; c++) {
  const o = { ...poolLoan(), fails: yearly(12), loss_percent: t.one(["100", "0", t.decimal(20, 90, 1)]) }; if (t.chance(60)) o.early = yearly(15);
  const w = money(o.round), L = w.of(o.loan);
  compare(t, w, "pool_losses", inputsOf(o), () => {
    const list = poolOf(w, L, { ...o, loss: o.loss_percent }), lost = add(list, "lost");
    return { value: lost, loose: LOOSE, steps: [["failing rate of a period in percent", ofPeriod(perYear(o.fails, 1, yearsOf(o)), yearsOf(o)).mul(100)], ["failed", add(list, "failed")], ["back", add(list, "back")], ["interest", add(list, "interest")], ["lost in percent of the pool", w.q(lost).div(w.q(L)).mul(100)], ["lost", lost]], tables: { Pool: poolTable(list) } };
  });
  if (c < 25) { const a = valueOf("pool_losses", { ...o, early: undefined, fails: o.fails.split(" ")[0] }), r = ask("portfolio_cash_flow", inputsOf({ loans: `X=${o.loan}=${o.percent}=${o.count}=${o.fails.split(" ")[0]}=${o.loss_percent}`, every: o.every, round: o.round })); t.holds("portfolio_cash_flow", o, a && r.ok && plain(r.answer.steps.find((s) => s.name === "lost").value).eq(a), `the pool loses ${a}, and the loan by itself another sum`); }
}
const POOL = { loan: 1000, percent: 12, count: 24, fails: 5, loss_percent: 60 };
refuses("pool_losses", POOL, ...LOANS, ...COMMON, { fails: undefined }, { fails: -1 }, { fails: 101 }, { fails: "5 101" }, { loss_percent: undefined }, { loss_percent: -1 }, { loss_percent: 101 }, { early: -1 }, { early: 101 });

for (let c = 0; c < 170; c++) {
  const by = t.one(["cpr", "psa"]), o = { ...poolLoan(), by }; if (by === "psa") { o.every = t.one([undefined, "month"]); o.rate = t.one(["100", "150", String(t.pick(0, 600)), "1600", t.decimal(0, 300, 1)]); if (t.chance(60)) o.age = t.pick(0, 40); } else o.rate = yearly(30);
  const w = money(o.round), L = w.of(o.loan), n = yearsOf(o);
  const early = by === "cpr" ? o.rate : (k) => ofPeriod(Q(Math.min(30, (o.age ?? 0) + k)).div(5).percent(o.rate).text(), 12);
  compare(t, w, "pool_prepayment", inputsOf(o), () => {
    const list = poolOf(w, L, { ...o, early }), slow = poolOf(w, L, o), life = (p) => w.q(total(p.map((r) => (r.principal + r.early) * BigInt(r.n)))).div(n).div(w.q(L)), first = typeof early === "function" ? early(1) : ofPeriod(perYear(early, 1, n), n);
    return { value: life(list), loose: LOOSE, steps: [["early rate of a period in percent", first.mul(100)], ["paid early", add(list, "early")], ["interest", add(list, "interest")], ["interest without early payments", add(slow, "interest")], ["average life without early payments", life(slow)], ["average life in years", life(list)]], tables: {
      Pool: { columns: ["number", "pool before", "early rate in percent", "interest", "principal", "early", "pool after"], rows: [...list.map((r) => [String(r.n), r.before, r.e.mul(100), r.interest, r.principal, r.early, r.after]), ["total", null, null, add(list, "interest"), add(list, "principal"), add(list, "early"), null]] } } };
  });
  if (c < 25 && by === "psa") { const p = t.pick(1, 300), a = valueOf("pool_prepayment", { ...o, rate: p, age: 30 }), b = valueOf("pool_prepayment", { ...o, age: undefined, by: "cpr", rate: Q(6).percent(p).text() }); t.holds("pool_prepayment", { ...o, rate: p }, a && b && a.eq(b), `after month 30 the ramp is flat: ${a} and ${b}`); }
}
// A yearly rate of 6% is 0.5143% of the pool in a month: the top of the ramp, as every textbook on mortgage pools prints it.
t.check("pool_prepayment", { loan: 1000000, percent: 9, count: 120, by: "psa", rate: 100, age: 30 }, { lines: false, test: (r) => (Q(r.answer.steps[0].value).round(4).eq("0.5143") ? "" : `the rate of a month is ${r.answer.steps[0].value}`) });
refuses("pool_prepayment", { loan: 1000, percent: 9, count: 24, by: "psa", rate: 100 }, ...LOANS, ...COMMON, { by: "smm" }, { by: undefined }, { rate: undefined }, { rate: -1 }, { rate: 1601 }, { rate: "100 150" }, { every: "quarter" }, { age: -1 }, { age: 1201 }, { by: "cpr", rate: 101 }, { by: "cpr", rate: 6, age: 5 });

// Tranches: everybody takes out of one purse -----------------------------------------------------------------------------------
class Purse {
  constructor(units) { this.left = units; this.out = 0n; this.all = units; }
  /** Gives what is asked for, as far as it goes: coin by coin when there are few. */
  take(wanted) {
    let got = 0n; if (this.all < 3000n) while (got < wanted && this.left > 0n) { got++; this.left--; } else { got = least0(small(wanted, this.left)); this.left -= got; }
    this.out += got; return got;
  }
  close() { if (this.left !== 0n || this.out !== this.all) throw new Error("the purse of this proof is not empty"); }
}
function waterfall(w, L, o, tranches) {
  const pool = poolOf(w, L, { ...o, loss: o.loss_percent }), n = BigInt(yearsOf(o)), full = w.of(o.reserve ?? 0), T = tranches.map((x) => ({ ...x, i: rate(x.percent, o.every), units: w.of(x.amount), owed: w.of(x.amount), open: 0n, interest: 0n, principal: 0n, gone: 0n, years: 0n })), fee = Q(o.fee_percent ?? 0).div(100).div(yearsOf(o)), list = [];
  if (total(T.map((x) => x.units)) > L || T.some((x) => x.units <= 0n)) throw new No();
  let reserve = full;
  for (const r of pool) {
    const purse = new Purse(r.cash + reserve), row = { n: r.n, cash: r.cash, balances: [] }, at = T.map((x) => x.owed), all = total(at), last = r === pool.at(-1);
    row.fee = purse.take(w.share(r.before, fee.top, fee.bottom));
    row.interest = 0n; for (const x of T) { const due = interestOf(w, x.owed, x.i) + x.open, got = purse.take(due); x.open = due - got; x.interest += got; row.interest += got; }
    row.principal = 0n; const give = (x, units) => { const got = purse.take(units); x.owed -= got; x.principal += got; x.years += got * BigInt(r.n); row.principal += got; return got; };
    let due = small(small(r.principal + r.early + r.failed, all), purse.left);
    if (o.pay === "together") { const whole_ = due; for (const [k, x] of T.entries()) due -= give(x, small(small(all ? w.share(whole_, at[k], all) : 0n, x.owed), due)); }
    for (const x of T) due -= give(x, small(due, x.owed));
    const alive = T.some((x) => x.owed > 0n);
    reserve = last || !alive ? 0n : purse.take(full); row.reserve = reserve;
    row.seller = purse.take(purse.left); purse.close();
    row.gone = 0n; let less = least0(total(T.map((x) => x.owed)) - r.after); for (const x of [...T].reverse()) { const cut = small(less, x.owed); x.owed -= cut; x.gone += cut; row.gone += cut; less -= cut; }
    row.balances = T.map((x) => x.owed); list.push(row);
  }
  return { pool, list, T, n };
}
for (let c = 0; c < 260; c++) {
  const o = { ...poolLoan(), fails: t.chance(75) ? yearly(t.one([5, 25])) : undefined, early: t.chance(60) ? yearly(15) : undefined, loss_percent: t.chance(70) ? t.decimal(20, 100, 1) : undefined, fee_percent: t.chance(60) ? t.decimal(0, 2, 2) : undefined, pay: t.one([undefined, "in-order", "together"]) };
  if (c % 6 === 0) { o.loan = t.decimal(200, 2500, 0); o.round = t.one(["0", "0 up", "0 down"]); o.count = Math.min(o.count, 40); }
  const w = money(o.round), L = w.of(o.loan), n = t.pick(1, 5), tranches = []; let left = Q(o.loan).mul(t.one(["1", "1", "0.95", "0.8", "1.01"])).round(Math.min(w.places, 2), "down");
  for (let k = 0; k < n; k++) { const x = k === n - 1 ? left : left.mul(t.decimal("0.2", "0.9", 2)).round(Math.min(w.places, 2), "down"); if (x.sign <= 0) break; tranches.push({ name: `${"ABCDE"[k]}`, amount: x.text(4), percent: t.chance(15) ? draw.percent() : t.decimal(0, Math.max(2, Number(o.percent)), 2) }); left = left.sub(x); }
  o.tranches = rows(tranches.map((x) => [x.name, x.amount, x.percent])); if (t.chance(50)) o.reserve = Q(o.loan).mul(t.decimal(0, "0.05", 3)).round(2).text(2);
  const reply = compare(t, w, "securitisation", inputsOf(o), () => {
    const { pool, list, T } = waterfall(w, L, o, tranches), sum = (k) => total(list.map((r) => r[k])), all = (k) => total(T.map((x) => x[k])), life = (x) => (x.principal ? w.q(x.years).div(yearsOf(o)).div(w.q(x.principal)) : null);
    return { value: sum("seller"), loose: LOOSE, steps: [["cash of the pool", sum("cash")], ["fee", sum("fee")], ["interest to the tranches", sum("interest")], ["principal to the tranches", sum("principal")], ["written off", sum("gone")], ["for the seller", sum("seller")]], tables: {
      Pool: poolTable(pool), Cash: { columns: ["number", "cash", "fee", "interest", "principal", "written off", "reserve", "for the seller"], rows: [...list.map((r) => [String(r.n), r.cash, r.fee, r.interest, r.principal, r.gone, r.reserve, r.seller]), ["total", sum("cash"), sum("fee"), sum("interest"), sum("principal"), sum("gone"), null, sum("seller")]] },
      Balances: { columns: ["number", ...T.map((x) => x.name)], rows: list.map((r) => [String(r.n), ...r.balances]) },
      Tranches: { columns: ["name", "amount", "percent", "interest", "principal", "written off", "interest not paid", "average life in years"], rows: [...T.map((x) => [x.name, x.units, Q(x.percent), x.interest, x.principal, x.gone, x.open, life(x)]), ["total", all("units"), null, all("interest"), all("principal"), all("gone"), all("open"), null]] } } };
  });
  if (!reply) continue;
  // Only from the reply: what comes in goes out once in every period, and each tranche is paid back, written off or still there.
  const [, cash, balances, sold] = reply.answer.tables.map((x) => x.rows.map((r) => r.map((v, k) => (k ? plain(v) : v)))); let kept = w.q(w.of(o.reserve ?? 0)), fine_ = true;
  for (const r of cash.slice(0, -1)) { if (!r[1].add(kept).eq(r[2].add(r[3]).add(r[4]).add(r[6]).add(r[7]))) fine_ = false; kept = r[6]; }
  t.holds("securitisation", o, fine_ && kept.sign === 0, "in a period, the money that comes in is not the money that goes out");
  t.holds("securitisation", o, sold.slice(0, -1).every((x, k) => x[1].eq(x[4].add(x[5]).add(balances.at(-1)[k + 1]))), "a tranche is not what was paid back, written off and left");
}
for (let c = 0; c < 30; c++) {
  const o = { ...poolLoan(), early: yearly(15) }, r = ask("securitisation", inputsOf({ ...o, tranches: `All=${money(o.round).q(money(o.round).of(o.loan)).text(10)}=${o.percent}` })), rest = r.ok && r.answer.tables[0].rows.at(-1), steps = r.ok && Object.fromEntries(r.answer.steps.map((s) => [s.name, plain(s.value)]));
  t.holds("securitisation", o, r.ok && plain(r.value).sign === 0 && steps["interest to the tranches"].eq(plain(rest[3])) && steps["principal to the tranches"].eq(plain(rest[4]).add(plain(rest[5]))), "one tranche with all of the pool and its rate does not get exactly what the pool gives");
}
refuses("securitisation", { loan: 1000, percent: 12, count: 24, tranches: "A=800=7;B=200=9" }, ...LOANS, ...COMMON, { tranches: undefined }, { tranches: "A=800=7;B=201=9" }, { tranches: "A=800=7;A=200=9" }, { tranches: "number=800=7" }, { tranches: "A=0=7" }, { tranches: "A=800=-7" }, { tranches: many(21, "10=5") }, { fails: -1 }, { fails: 101 }, { loss_percent: -1 }, { loss_percent: 101 }, { early: 101 }, { fee_percent: -1 }, { fee_percent: 101 }, { reserve: -1 }, { pay: "never" });

for (let c = 0; c < 150; c++) {
  const o = { every: draw.every(), round: draw.round() }, w = money(o.round), loans = t.list(1, 7, (k) => calm({ name: `Loan ${k + 1}`, loan: draw.loan(), percent: draw.percent(), count: Math.min(draw.count(), most(o)), fails: t.chance(70) ? t.one(["0", "100", t.decimal(0, 20, 2)]) : "", loss: t.chance(60) ? t.decimal(0, 100, 1) : "" }, yearsOf(o)));
  o.loans = rows(loans.map((x) => [x.name, x.loan, x.percent, x.count, x.fails, x.loss])); if (t.chance(60)) o.early_percent = t.decimal(0, 30, 1); if (t.chance(60)) o.worth_percent = draw.percent();
  compare(t, w, "portfolio_cash_flow", inputsOf(o), () => {
    const all = loans.map((x) => { const L = w.of(x.loan), a = { ...x, loss: undefined, every: o.every }, p = poolOf(w, L, { ...a, fails: x.fails || 0, loss: x.loss || "100", early: o.early_percent }); return { L, name: x.name, p, cash: add(p, "cash"), agreed: add(poolOf(w, L, { ...a, fails: 0 }), "cash"), lost: add(p, "lost") }; }), sum = (k) => total(all.map((x) => x[k])), cols = ["interest", "principal", "early", "back", "cash"];
    const months = Array.from({ length: Math.max(...all.map((x) => x.p.length)) }, (_, k) => cols.map((c) => total(all.map((x) => x.p[k]?.[c] ?? 0n))));
    let worth = []; if (o.worth_percent) { const { a, b } = rate(o.worth_percent, o.every); let top = 0n, bottom = 1n; for (const r of [...months].reverse()) { top = (top + r[4] * bottom) * b; bottom *= a + b; } worth = [["worth today", whole(top, bottom, w.how)]]; }
    return { value: sum("cash"), loose: LOOSE, steps: [["lent in all", sum("L")], ["cash as agreed", sum("agreed")], ["lost", sum("lost")], ...worth, ["cash", sum("cash")]], tables: {
      Cash: { columns: ["number", ...cols], rows: [...months.map((r, k) => [String(k + 1), ...r]), ["total", ...cols.map((_, k) => total(months.map((r) => r[k])))]] }, Loans: { columns: ["name", "loan", "cash", "cash as agreed", "lost"], rows: [...all.map((x) => [x.name, x.L, x.cash, x.agreed, x.lost]), ["total", sum("L"), sum("cash"), sum("agreed"), sum("lost")]] } } };
  });
}
refuses("portfolio_cash_flow", { loans: "A=100=9=12;B=200=9=12=5=50" }, { loans: undefined }, { loans: "" }, { loans: "A=100=9=12;A=200=9=12" }, { loans: "A=0=9=12" }, { loans: "A=100=-9=12" }, { loans: "A=100=9=0" }, { loans: "A=100=9=1201" }, { loans: "A=100=9=12=101" }, { loans: "A=100=9=12=5=101" }, { loans: many(101, "100=9=12") }, { early_percent: -1 }, { early_percent: 101 }, { worth_percent: -1 }, { worth_percent: 1001 }, { every: "day" }, { round: "two" });

// Written off, late, promised ------------------------------------------------------------------------------------------------------
for (let c = 0; c < 200; c++) {
  const o = { loan: draw.loan(), on: t.date("2018-01-01", "2030-12-31"), round: draw.round() }, w = money(o.round), L = w.of(o.loan), back = [];
  for (let k = t.pick(0, 7), left = Q(o.loan); k > 0; k--) { const x = left.mul(t.chance(12) ? 1 : t.decimal("0.05", "0.5", 2)).round(t.one([0, 2, 3]), "down"); if (x.sign > 0) back.push({ on: day(o.on) + t.one([0, 365, t.pick(1, 90), t.pick(1, 2500)]), amount: x.text(3) }); left = left.sub(x); }
  if (t.chance(4)) back.push({ on: day(o.on) + 9, amount: o.loan });
  if (back.length) o.back = back.map((x) => `${dayText(x.on)}=${x.amount}`).join(" ");
  if (t.chance(65)) o.percent = draw.percent(); if (t.chance(50)) o.cost_percent = t.one(["100", t.decimal(0, 40, 2)]); if (t.chance(50)) o.set_aside = Q(o.loan).mul(t.decimal(0, "1.2", 2)).round(3).text(3);
  compare(t, w, "write_off", inputsOf(o), () => {
    let left = L; const list = [...back].sort((a, b) => a.on - b.on).map((x) => { const amount = w.of(x.amount), cost = part(w, amount, o.cost_percent ?? 0), net = amount - cost; left -= amount; if (left < 0n) throw new No();
      const worth = w.of(w.q(net).div(R.pow(Q(1).add(Q(o.percent ?? 0).div(100)), Q(x.on - day(o.on)).div(365))).round(45, "half-even")); return [dayText(x.on), amount, cost, net, worth, left]; }), sum = (k) => total(list.map((r) => r[k])), value = L - sum(4);
    return { value, loose: LOOSE, steps: [["charge now", L - w.of(o.set_aside ?? 0)], ["back in all", sum(1)], ["back in percent", w.q(sum(1)).div(w.q(L)).mul(100)], ["cost of collecting", sum(2)], ["loss in the books", L - sum(1) + sum(2)], ["loss", value]], tables: { "Money back": { columns: ["date", "amount", "cost", "left", "worth", "not back"], rows: [...list, ["total", sum(1), sum(2), sum(3), sum(4), null]] } } };
  });
}
refuses("write_off", { loan: 1000, on: "2026-04-01", back: "2026-12-31=100" }, ...LOANS, { on: undefined }, { back: "2026-03-31=5" }, { back: "2026-12-31=0" }, { back: "2026-12-31=-5" }, { back: "2026-12-31=1000.01" }, { percent: -1 }, { percent: 1001 }, { cost_percent: -1 }, { cost_percent: 101 }, { set_aside: -1 }, { round: "two" });

for (let c = 0; c < 200; c++) {
  const o = { round: draw.round() }, w = money(o.round); if (t.chance(50)) o.days = t.pick(0, 120); if (t.chance(50)) o.bands = [...new Set(t.list(1, 6, () => t.pick(1, 400)))].sort((a, b) => a - b).join(" ");
  const ends = (o.bands ?? "30 60 90 180").split(" ").map(Number), loans = t.list(1, 25, (k) => ({ name: `L${k + 1}`, loan: t.chance(6) ? "0" : t.decimal(100, 900000, t.one([0, 2, 3])), days: t.one(["", 0, t.pick(1, 250), t.one(ends), t.one(ends) + 1, o.days ?? 30]), renewed: t.one(["", "", "no", "yes"]) }));
  o.loans = rows(loans.map((x) => [x.name, x.loan, x.days, x.renewed])); if (t.chance(60)) o.losses = Array.from({ length: ends.length + 2 }, () => t.decimal(0, 100, 1)).join(" "); if (t.chance(50)) o.set_aside = t.decimal(0, 500000, 3);
  compare(t, w, "portfolio_at_risk", inputsOf(o), () => {
    const all = loans.map((x) => ({ L: w.of(x.loan), d: Number(x.days || 0), new: x.renewed === "yes" })), whole_ = total(all.map((x) => x.L)), risky = all.filter((x) => x.new || x.d > (o.days ?? 30)), risk = total(risky.map((x) => x.L)), losses = o.losses?.split(" "); if (whole_ === 0n) throw new No();
    const names = ["not late", ...ends.map((e, k) => `${(ends[k - 1] ?? 0) + 1}-${e}`), `more than ${ends.at(-1)}`], band = (x) => (x.d === 0 ? 0 : ends.filter((e) => e < x.d).length + 1);
    const list = names.map((name, k) => { const of = all.filter((x) => band(x) === k), owed = total(of.map((x) => x.L)); return [name, of.length, owed, w.q(owed).div(w.q(whole_)).mul(100), ...(losses ? [part(w, owed, losses[k])] : [])]; }), aside = losses && total(list.map((r) => r[4])), value = w.q(risk).div(w.q(whole_)).mul(100);
    return { value, steps: [["all loans", whole_], ["at risk", risk], ["loans at risk", risky.length], ...(losses ? [["to set aside", aside]] : []), ...(o.set_aside !== undefined && risk ? [["covered in percent", w.q(w.of(o.set_aside)).div(w.q(risk)).mul(100)]] : []), ["portfolio at risk in percent", value]], tables: { Bands: { columns: ["band", "loans", "owed", "percent of all", ...(losses ? ["set aside"] : [])], rows: [...list, ["total", all.length, whole_, Q(100), ...(losses ? [aside] : [])]] } } };
  });
}
refuses("portfolio_at_risk", { loans: "A=100;B=50=40" }, { loans: undefined }, { loans: "" }, { loans: "A=0;B=0" }, { loans: "A=-1;B=50" }, { loans: "A=100;A=50" }, { loans: "A=100=-1" }, { loans: "A=100=1.5" }, { loans: "A=100=5=maybe" }, { days: -1 }, { bands: "60 30" }, { bands: "30 30" }, { bands: "0 30" }, { bands: "30.5" }, { losses: "1 2 3" }, { losses: "1 2 3 4 5 101" }, { losses: "1 2 3 4 5 -6" }, { set_aside: -1 }, { bands: Array.from({ length: 21 }, (_, k) => k + 1).join(" ") });

const RULE = { "at-least": "at least", "at-most": "at most" }, holds = (rule, value, limit) => (rule === "at-least" ? value.cmp(limit) >= 0 : value.cmp(limit) <= 0);
for (let c = 0; c < 200; c++) {
  const o = {}; if (t.chance(50)) o.close_percent = t.decimal(0, 40, 1);
  const list = t.list(1, 10, (k) => { const limit = t.chance(8) ? "0" : t.decimal(-5, 20, t.one([0, 1, 2, 4])), rule = t.one(Object.keys(RULE)); return { name: `Promise ${k + 1}`, rule, limit, value: t.chance(12) ? limit : t.chance(15) ? Q(limit).mul(Q(1).add(Q(o.close_percent ?? 10).div(rule === "at-least" ? 100 : -100))).text(10) : t.chance(50) ? Q(limit).mul(t.decimal("0.8", "1.2", 3)).text(10) : t.decimal(-30, 30, 4) }; });
  o.promises = rows(list.map((x) => [x.name, x.value, x.rule, x.limit]));
  compare(t, money("none"), "covenant_check", inputsOf(o), () => {
    const all = list.map((x) => { const v = Q(x.value), l = Q(x.limit), ok = holds(x.rule, v, l), room = x.rule === "at-least" ? v.sub(l) : l.sub(v), p = l.sign ? room.div(l.abs()).mul(100) : null; return { x, v, l, ok, room, p, close: ok && p !== null && p.lt(o.close_percent ?? 10) }; }), some = all.filter((a) => a.p);
    const broken = all.filter((a) => !a.ok).length, least = some.length && some.reduce((a, b) => (b.p.lt(a.p) ? b : a));
    return { value: broken, has: least ? new RegExp(least.x.name) : undefined, steps: [["kept", all.length - broken], ["close", all.filter((a) => a.close).length], ...(least ? [["least room in percent", least.p]] : []), ["broken", broken]], tables: { Promises: { columns: ["name", "value", "rule", "limit", "room", "room in percent", "kept"], rows: all.map((a) => [a.x.name, a.v, RULE[a.x.rule], a.l, a.room, a.p, a.ok ? (a.close ? "close" : "yes") : "no"]) } } };
  });
}
refuses("covenant_check", { promises: "A=3=at-most=4" }, { promises: undefined }, { promises: "" }, { promises: "A=3=at-most=4;A=3=at-most=5" }, { promises: "A=3=about=4" }, { promises: "A=x=at-most=4" }, { promises: "A=3=at-most" }, { promises: "A=1000000000000001=at-most=4" }, { promises: many(101, "3=at-most=4") }, { close_percent: -1 }, { close_percent: 1001 });

// Loans that are sold, wrapped and shared by banks --------------------------------------------------------------------------------------
/** What the buyer of a loan gets in each period. */
function bought(w, o) {
  const L = w.of(o.loan), i = rate(o.percent, o.every), P = o.payment ? w.of(o.payment) : equal(w, L, i, o.count); if (o.payment && P <= interestOf(w, L, i)) throw new No();
  const plan = walk(w, L, i, () => P, { count: o.ends ?? o.count }).map((r) => ({ ...r, service: interestOf(w, r.before, rate(o.service_percent ?? 0, o.every)) })); for (const r of plan) r.net = r.paid - r.service;
  return { L, P, plan };
}
const aSale = () => { const o = poolLoan(), w = money(o.round); if (t.chance(40)) o.payment = w.q(equal(w, w.of(o.loan), rate(o.percent, o.every), o.count)).mul(t.one(["1", "1.2", "0.97", "2"])).round(t.one([0, 2, 3]), "up").text(3); if (t.chance(50)) o.service_percent = Q(o.percent).mul(t.one(["0", "0.05", "0.1", "1"])).round(3, "down").text(3); if (t.chance(40)) o.ends = t.pick(1, o.count); return o; };
for (let c = 0; c < 180; c++) {
  const o = aSale(), w = money(o.round); o.yield_percent = draw.percent();
  compare(t, w, "loan_price", inputsOf(o), () => {
    const { L, P, plan } = bought(w, o), { a, b } = rate(o.yield_percent, o.every); let top = 1n, bottom = 1n, all = Q(0);
    const worth = plan.map((r) => { top *= b; bottom *= a + b; const x = Q(whole(r.net * top * 10n ** 60n, bottom * w.unit, "half-even"), 10n ** 60n); all = all.add(x); return x; }), price = w.of(all.round(50, "half-even")), net = add(plan, "net");
    return { value: price, loose: LOOSE, steps: [["payment", P], ["cash still to come", net], ["price in percent of what is owed", all.div(w.q(L)).mul(100)], ["price", price]], tables: { Cash: { columns: ["number", "owed before", "payment", "service", "for the buyer", "worth", "owed after"], rows: [...plan.map((r, k) => [String(r.n), r.before, r.paid, r.service, r.net, worth[k], r.after]), ["total", null, add(plan, "paid"), add(plan, "service"), net, all, null]] } } };
  });
  if (c < 30 && Number(o.percent) < 60 && Number(o.yield_percent) < 60) { const s = { ...o, round: "10", yield_percent: undefined }, price = valueOf("loan_price", { ...s, yield_percent: o.yield_percent }), y = price?.sign > 0 ? valueOf("loan_yield", { ...s, price }) : null; if (price?.sign > 0) t.holds("loan_yield", o, y && y.sub(o.yield_percent).abs().lt("0.0001"), `the price ${price} gives the yield ${y}`); const par = valueOf("loan_price", { ...s, service_percent: undefined, payment: undefined, yield_percent: o.percent }); t.holds("loan_price", o, par && par.sub(o.loan).abs().cmp(Q(o.loan).div(1000000)) <= 0, `at its own rate the loan is worth ${par}`); }
}
const SALE = { loan: 1000, percent: 9, count: 12 }, BOUGHT = [...LOANS, ...COMMON, { payment: 7 }, { payment: "7.5" }, { service_percent: -1 }, { service_percent: "9.01" }, { ends: 0 }, { ends: 13 }];
refuses("loan_price", { ...SALE, yield_percent: 10 }, ...BOUGHT, { yield_percent: -1 }, { yield_percent: 1001 }, { yield_percent: undefined });
for (let c = 0; c < 180; c++) {
  const o = aSale(), w = money(o.round); o.price = Q(o.loan).mul(t.one(["1", "0.98", t.decimal("0.5", "1.1", 3)])).round(t.one([0, 2, 3]), "down").max(1).text(3);
  compare(t, w, "loan_yield", inputsOf(o), () => {
    const { L, P, plan } = bought(w, o), price = w.of(o.price), net = add(plan, "net"); if (price > net) throw new No();
    const r = yieldOf(w.q(price), plan.map((x) => w.q(x.net))), value = r.mul(yearsOf(o) * 100);
    return { value, loose: LOOSE, steps: [["payment", P], ["cash still to come", net], ["gain", net - price], ["price in percent of what is owed", w.q(price).div(w.q(L)).mul(100)], ["yield of a period in percent", r.mul(100)], ["yield", value]], tables: { Cash: { columns: ["number", "owed before", "payment", "service", "for the buyer", "owed after"], rows: [...plan.map((x) => [String(x.n), x.before, x.paid, x.service, x.net, x.after]), ["total", null, add(plan, "paid"), add(plan, "service"), net, null]] } } };
  });
}
refuses("loan_yield", { ...SALE, price: 900 }, ...BOUGHT, { price: 0 }, { price: -1 }, { price: undefined }, { price: 1100 });

for (let c = 0; c < 170; c++) {
  const o = poolLoan(), w = money(o.round), L = w.of(o.loan); o.new_loan = Q(o.loan).mul(t.decimal("1.05", 3, 2)).round(2, "up").text(2); o.new_percent = t.chance(80) ? Q(o.percent).add(t.decimal(0, 6, 2)).text(8) : draw.percent(); o.new_count = Math.min(o.count + t.one([0, t.pick(0, 80)]), most(o));
  if (t.chance(40)) o.payment = w.q(equal(w, L, rate(o.percent, o.every), o.count)).mul(t.one(["1", "1.05", "0.97"])).round(t.one([0, 2, 3]), "up").text(3);
  compare(t, w, "wrap_loan", inputsOf(o), () => {
    const i = rate(o.percent, o.every), j = rate(o.new_percent, o.every), M = w.of(o.new_loan), P = o.payment ? w.of(o.payment) : equal(w, L, i, o.count), N = equal(w, M, j, o.new_count);
    if (M <= L || (o.payment && P <= interestOf(w, L, i)) || N < P) throw new No();
    const old = normal(w, L, i, o.count, P), fresh = normal(w, M, j, o.new_count), list = Array.from({ length: Math.max(old.length, fresh.length) }, (_, k) => { const a = fresh[k], b = old[k]; return [String(k + 1), a?.paid ?? 0n, b?.paid ?? 0n, (a?.paid ?? 0n) - (b?.paid ?? 0n), a?.after ?? 0n, b?.after ?? 0n]; }), sum = (k) => total(list.map((r) => r[k])), kept = sum(3); if (kept < M - L) throw new No();
    const value = yieldOf(w.q(M - L), list.map((r) => w.q(r[3]))).mul(yearsOf(o) * 100);
    return { value, loose: LOOSE, steps: [["new money", M - L], ["old payment", P], ["new payment", N], ["kept each time", N - P], ["kept in all", kept], ["gain", kept - (M - L)], ["yield of a period in percent", value.div(yearsOf(o))], ["yield", value]], tables: { Cash: { columns: ["number", "new payment", "old payment", "kept", "new loan after", "old loan after"], rows: [...list, ["total", sum(1), sum(2), kept, null, null]] } } };
  });
}
refuses("wrap_loan", { ...SALE, new_loan: 2000, new_percent: 11, new_count: 24 }, ...LOANS, ...COMMON, { new_loan: 1000 }, { new_loan: 900 }, { new_loan: undefined }, { new_percent: -1 }, { new_percent: undefined }, { new_count: 11 }, { new_count: 1201 }, { new_count: undefined }, { payment: 7 }, { new_count: 240 }, { new_loan: 1001, new_percent: 0, new_count: 12 });

for (let c = 0; c < 200; c++) {
  const o = { percent: draw.percent(), days: t.one([90, t.pick(1, 400)]), year_days: t.one([undefined, 360, 365, 366]), round: draw.round() }, w = money(o.round), banks = t.list(1, 7, (k) => ({ name: `Bank ${k + 1}`, amount: t.decimal(1000, 900000000, t.one([0, 2, 3])) })), C = banks.map((b) => w.of(b.amount)), all = total(C);
  o.lenders = rows(banks.map((b) => [b.name, b.amount])); o.used = t.chance(10) ? "0" : t.chance(12) ? banks.reduce((s, b) => s.add(b.amount), Q(0)).text() : w.q(all).mul(t.decimal(0, 1, 2)).round(2, "down").text(2);
  for (const k of ["commitment_percent", "upfront_percent", "arranger_percent"]) if (t.chance(60)) o[k] = t.decimal(0, 2, 3); if (t.chance(50)) o.agent_fee = t.decimal(0, 90000, 3);
  compare(t, w, "syndicated_loan", inputsOf(o), () => {
    const U = w.of(o.used); if (U > all) throw new No(); const time = (units, percent) => w.of(w.q(units).percent(percent ?? 0).mul(o.days).div(o.year_days ?? 360)), interest = time(U, o.percent), wait = time(all - U, o.commitment_percent), up = part(w, all, o.upfront_percent ?? 0), lead = part(w, all, o.arranger_percent ?? 0) + w.of(o.agent_fee ?? 0), cost = interest + wait + up + lead, parts = C.map((x) => w.q(x)), split = (x) => shared(w, x, parts, w.q(all)), cols = [U, interest, wait, up].map(split);
    return { value: cost, steps: [["whole loan", all], ["not used", all - U], ["interest", interest], ["commitment fee", wait], ["upfront fee", up], ["arranger and agent", lead], ...(U ? [["cost in percent of what is used", w.q(cost).div(w.q(U)).mul(100)]] : []), ["cost", cost]], tables: { Lenders: { columns: ["name", "committed", "share in percent", "used", "interest", "commitment fee", "upfront fee", "arranger and agent", "gets in all"], rows: [...banks.map((b, k) => { const x = cols.map((y) => y[k]), a = k ? 0n : lead; return [b.name, C[k], parts[k].div(w.q(all)).mul(100), ...x, a, x[1] + x[2] + x[3] + a]; }), ["total", all, Q(100), U, interest, wait, up, lead, cost]] } } };
  });
}
refuses("syndicated_loan", { lenders: "A=500;B=300", used: 600, percent: 8, days: 90 }, { lenders: undefined }, { lenders: "" }, { lenders: "A=500;A=300" }, { lenders: "A=0;B=900" }, { used: "800.01" }, { used: -1 }, { used: undefined }, { percent: -1 }, { percent: undefined }, { days: 0 }, { days: 36601 }, { days: undefined }, { year_days: 359 }, { year_days: 367 }, { commitment_percent: -1 }, { commitment_percent: 101 }, { upfront_percent: 101 }, { arranger_percent: 101 }, { agent_fee: -1 }, { lenders: many(101, 100) }, { round: "two" });

for (let c = 0; c < 200; c++) {
  const o = { loan: draw.loan(), percent: draw.percent(), first_percent: draw.percent(), round: draw.round() }, w = money(o.round), L = w.of(o.loan); o.first = Q(o.loan).mul(t.decimal("0.05", "0.95", 2)).round(2).text(2); if (t.chance(70)) o.first_percent = Q(o.percent).mul(t.decimal("0.5", 1, 2)).text(8);
  if (t.chance(60)) o.worth = Q(o.loan).mul(t.decimal(0, "1.3", 2)).round(3).text(3); if (t.chance(60)) o.earnings = Q(o.loan).div(t.pick(1, 12)).round(t.one([0, 2])).text(2);
  compare(t, w, "unitranche", inputsOf(o), () => {
    const F = w.of(o.first); if (F <= 0n || F >= L) throw new No(); const all = w.q(L).percent(o.percent), one = w.q(F).percent(o.first_percent); if (one.gt(all)) throw new No();
    const value = all.sub(one).div(w.q(L - F)).mul(100), E = o.earnings && w.q(w.of(o.earnings)), W = o.worth && w.of(o.worth);
    return { value, steps: [["paid last", L - F], ["interest of the loan", w.of(all)], ["interest of the first part", w.of(one)], ["interest of the last part", w.of(all) - w.of(one)], ...(E ? [["first part in years of earnings", w.q(F).div(E)], ["loan in years of earnings", w.q(L).div(E)]] : []), ...(W !== undefined ? [["first part gets back", small(W, F)], ["last part gets back", small(least0(W - F), L - F)]] : []), ["rate of the last part", value]] };
  });
}
refuses("unitranche", { loan: 1000, percent: 11, first: 400, first_percent: 8 }, ...LOANS, { percent: -1 }, { percent: undefined }, { first: 0 }, { first: 1000 }, { first: undefined }, { first_percent: -1 }, { first_percent: undefined }, { first_percent: 28 }, { worth: -1 }, { earnings: 0 }, { earnings: -1 }, { round: "two" });

for (let c = 0; c < 200; c++) {
  const o = { loan: draw.loan(), base_percent: t.decimal(0, 9, 3), margin_percent: t.decimal(0, 4, 3), round: draw.round() }, w = money(o.round), L = w.of(o.loan), small_ = () => t.decimal("-0.5", "0.5", 3);
  const goals = t.list(1, 8, (k) => { const goal = t.decimal(-10, 2000, t.one([0, 2])); return { name: `Goal ${k + 1}`, rule: t.one(Object.keys(RULE)), goal, result: t.chance(20) ? goal : Q(goal).mul(t.decimal("0.8", "1.2", 3)).text(6), reached: small_(), missed: t.chance(70) ? small_() : "" }; });
  o.goals = rows(goals.map((g) => [g.name, g.rule, g.goal, g.result, g.reached, g.missed])); if (t.chance(50)) o.most = t.decimal(0, "0.6", 2);
  compare(t, w, "goal_linked_loan", inputsOf(o), () => {
    const all = goals.map((g) => { const ok = holds(g.rule, Q(g.result), Q(g.goal)); return { g, ok, change: Q((ok ? g.reached : g.missed) || 0) }; }), sum = all.reduce((s, x) => s.add(x.change), Q(0)), change = o.most === undefined ? sum : sum.min(o.most).max(Q(o.most).neg()), margin = Q(o.margin_percent).add(change).max(0), value = margin.add(o.base_percent), now = part(w, L, value);
    return { value, steps: [["goals reached", all.filter((x) => x.ok).length], ["change of the margin", change], ["new margin", margin], ["interest for a year", now], ["saved in a year", part(w, L, Q(o.base_percent).add(o.margin_percent)) - now], ["new rate", value]], tables: { Goals: { columns: ["name", "rule", "goal", "result", "reached", "change"], rows: [...all.map((x) => [x.g.name, RULE[x.g.rule], Q(x.g.goal), Q(x.g.result), x.ok ? "yes" : "no", x.change]), ["total", null, null, null, null, sum]] } } };
  });
}
refuses("goal_linked_loan", { loan: 1000, base_percent: 6, margin_percent: 2, goals: "A=at-most=10=9=-0.05=0.05" }, ...LOANS, { base_percent: -1 }, { base_percent: undefined }, { margin_percent: -1 }, { margin_percent: undefined }, { goals: undefined }, { goals: "" }, { goals: "A=about=10=9=-0.05" }, { goals: "A=at-most=10=9" }, { goals: "A=at-most=10=9=-101" }, { goals: "A=at-most=10=9=1=101" }, { goals: "A=at-most=10=9=1;A=at-most=10=9=1" }, { most: -1 }, { goals: many(51, "at-most=10=9=1") });

for (let c = 0; c < 220; c++) {
  const o = { loans: draw.loan(), percent: t.decimal(0, 15, 2), every: draw.every() ?? "quarter", round: draw.round() }, w = money(o.round), A = w.of(o.loans), n = t.pick(1, 6), tranches = []; let left = Q(o.loans).mul(t.decimal("0.7", "1.1", 2));
  for (let k = 0; k < n; k++) { const x = left.mul(t.decimal("0.2", "0.8", 2)).round(t.one([0, 2, 3]), "up"); left = left.sub(x); if (left.sign <= 0) break; tranches.push({ name: "ABCDEF"[k], amount: x.text(3), percent: t.chance(8) ? "0" : t.decimal(1, 14, 2), a: t.chance(70) ? t.decimal(80, 180, 1) : "", b: t.chance(70) ? t.decimal(80, 220, 1) : "" }); }
  if (!tranches.length) continue; if (tranches.every((x) => !x.a && !x.b)) tranches[0].a = "120";
  if (t.chance(50)) o.cash = Q(o.loans).mul(t.decimal(0, "0.1", 3)).round(3).text(3); if (t.chance(50)) o.fees = Q(o.loans).percent(o.percent).div(yearsOf(o)).mul(t.one(["0.05", "0.2", "1.1"])).round(3).text(3);
  if (t.chance(10)) { const x = tranches[0]; x.a = "125"; x.amount = Q(o.loans).add(o.cash ?? 0).mul("0.8").text(10); tranches.length = 1; }
  o.tranches = rows(tranches.map((x) => [x.name, x.amount, x.percent, x.a, x.b]));
  compare(t, w, "coverage_tests", inputsOf(o), () => {
    const H = A + w.of(o.cash ?? 0), income = least0(interestOf(w, A, rate(o.percent, o.every)) - w.of(o.fees ?? 0)), list = []; let amount = 0n, due = 0n;
    const T = tranches.map((x) => ({ ...x, units: w.of(x.amount), i: rate(x.percent, o.every) }));
    for (const [k, x] of T.entries()) {
      amount += x.units; due += interestOf(w, x.units, x.i);
      if (x.a) { const ratio = w.q(H).div(w.q(amount)).mul(100), ok = ratio.cmp(x.a) >= 0; list.push([`${x.name} loans`, ratio, Q(x.a), ratio.sub(x.a), ok ? "yes" : "no", ok ? 0n : w.raise(w.q(amount).sub(w.q(H).mul(100).div(x.a)))]); }
      if (x.b) {
        const ratio = due ? w.q(income).div(w.q(due)).mul(100) : null, ok = !ratio || ratio.cmp(x.b) >= 0; let paid = Q(0), need = w.q(due).sub(w.q(income).mul(100).div(x.b));
        if (!ok) for (const y of T.slice(0, k + 1)) { const whole_ = w.q(y.units), less = whole_.mul(y.i.q); if (less.cmp(need) >= 0 && y.i.a) { paid = paid.add(need.div(y.i.q)); need = Q(0); break; } paid = paid.add(whole_); need = need.sub(less); }
        list.push([`${x.name} interest`, ratio, Q(x.b), ratio && ratio.sub(x.b), ok ? "yes" : "no", ok ? 0n : w.raise(paid)]);
      }
    }
    const failed = list.filter((r) => r[4] === "no").length;
    return { value: failed, steps: [["behind the tranches", H], ["interest that comes in", income], ["tests", list.length], ["most to repair", list.reduce((m, r) => (r[5] > m ? r[5] : m), 0n)], ["failed", failed]], tables: { Tests: { columns: ["test", "ratio", "limit", "room", "passed", "to repair"], rows: list } } };
  });
}
refuses("coverage_tests", { loans: 1000, percent: 9, tranches: "A=700=6=130=150;B=150=8=115" }, { loans: 0 }, { loans: -1 }, { loans: undefined }, { percent: -1 }, { percent: undefined }, { tranches: undefined }, { tranches: "A=700=6" }, { tranches: "A=0=6=130" }, { tranches: "A=700=-6=130" }, { tranches: "A=700=6=0" }, { tranches: "A=700=6=100001" }, { tranches: "A=700=6=130;A=100=6=110" }, { tranches: many(21, "10=6=110") }, { cash: -1 }, { fees: -1 }, { every: "day" }, { round: "two" });

t.end();
