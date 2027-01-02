// Claim: what is paid for a loan is right to the last digit, whatever its shape: the parts of one payment and of several,
// flat rates, equal principal, interest only, balloon and drop payments, steps, holidays, changing rates, several payouts,
// offers that are compared, and the loan that an income can carry.
//
// How the right values are worked out (in loan_walk.mjs), with exact fractions and whole numbers only:
//   every plan           is walked row by row in an account of its own: the interest of each period is rounded, the last
//                        payment takes the rest. Every cell of every table and every line is compared.
//   the equal payment    comes from a linear equation: what is owed at the end is a straight line in the payment.
//   interest, principal  of a payment (IPMT, PPMT, CUMIPMT, CUMPRINC) without rounding: what is owed is carried on as one
//                        exact fraction from payment to payment.
//   yearly rates         by halving, with all payments put back to the first day at each rate that is tried.
// Numbers of Microsoft's help pages for IPMT, PPMT, CUMIPMT, CUMPRINC and ISPMT are cases of their own.
//
//   node loan_shapes.mjs             the same loans for everybody
//   node loan_shapes.mjs 7           other loans
//   node loan_shapes.mjs --spoil     changes every 50th value, and must find all of these
import { proof, Q, ask, sum } from "./kit.mjs";
import { No, PERIODS, add, compare, draws, equal, fit, inputsOf, interestOf, level, money, normal, owedAfter, planTable, planWith, rate, rateOf, walk, whole } from "./loan_walk.mjs";

const t = proof("loan_shapes"), draw = draws(t);
const NO = /^(?!not built)/;
const refuses = (name, good, ...bad) => { for (const change of bad) t.refuses(name, inputsOf({ ...good, ...change }), NO); };
const number = (x) => String(x);
/** The value of a reply as a fraction, for what must hold between two replies. */
const valueOf = (name, inputs) => { const r = ask(name, inputsOf(inputs)); return r.ok ? Q(String(r.value).replace(/,/g, "")) : null; };
const closeTo = (a, b, within = "0.00000000001") => a && b && a.sub(b).abs().cmp(within) <= 0;

// The parts of a payment ------------------------------------------------------------------------------------------------

/** A long fraction with 60 decimals. */
const long = (top, bottom) => Q(whole(top * 10n ** 60n, bottom, "half-even"), 10n ** 60n);
/** The payments of a loan: [{ before, interest, principal, paid, after }], as fractions. */
function partsOf({ loan, percent, count, every, when = "end", last = "0", round = "none" }) {
  const i = rate(percent, every), { a, b } = i, g = a + b, start = when === "beginning", rows = [];
  if (round === "none") {
    // All amounts are top / (bottom x b^k), with one bottom for the whole loan. Each is divided only when it is asked for,
    // with 60 decimals.
    const L = Q(loan), B = Q(last), unit = L.bottom * B.bottom, [p0, q0] = level(L.top * B.bottom, i, count, B.top * L.bottom);
    const P = start ? p0 * b : p0, scale = start ? q0 * g : q0, D = scale * unit;
    let owed = L.top * B.bottom * scale, power = 1n;
    for (let k = 1; k <= count; k++) {
      const free = start && k === 1, now = owed, old = power, next = free ? power : power * b;
      const interest = free ? 0n : owed * a, after = (free ? owed : owed * g) - P * next, off = P * next - interest;
      rows.push({ get before() { return long(now, D * old); }, get interest() { return long(interest, D * next); }, get principal() { return long(off, D * next); }, paid: null, get after() { return long(after, D * next); } });
      owed = after; power = next;
    }
    return { payment: long(P, D), rows };
  }
  const w = money(round), L = w.of(loan), B = w.of(last), q = w.q;
  const [p0, q0] = level(L, i, count, B), payment = start ? whole(p0 * b, q0 * g, w.how) : whole(p0, q0, w.how), rest = start ? whole(B * b, g, w.how) : B;
  let owed = L;
  for (let k = 1; k <= count; k++) {
    const interest = start && k === 1 ? 0n : interestOf(w, owed, i), due = owed + interest - rest, paid = k === count || payment > due ? due : payment;
    rows.push({ before: q(owed), interest: q(interest), principal: q(paid - interest), paid: q(paid), after: q(owed + interest - paid) });
    owed += interest - paid;
  }
  return { payment: q(payment), rows };
}

const aLoan = (most = 300) => {
  const every = draw.every(), o = fit({ loan: draw.loan(), percent: draw.percent(), count: Math.min(draw.count(), most), every, when: t.one([undefined, "end", "beginning"]), round: t.one(["none", undefined, undefined, draw.round()]) });
  if (t.chance(35)) o.last = t.one([o.loan, "0", String(t.pick(1, 40)), t.decimal(1, 49, 2)]);
  return o;
};
for (let c = 0; c < 260; c++) {
  const o = aLoan(), { payment, rows } = partsOf(o), none = (o.round ?? "none") === "none", w = money(o.round ?? "none");
  const n = t.one([1, o.count, t.pick(1, o.count)]), r = rows[n - 1];
  const cell = (x) => (none ? x : w.of(x));
  const head = [["payment", cell(payment)], ["owed before", cell(r.before)], ["interest", cell(r.interest)]];
  const one = { ...o, number: n };
  if (c % 2) compare(t, w, "interest_part", inputsOf(one), () => ({ value: cell(r.interest), steps: head }));
  else compare(t, w, "principal_part", inputsOf(one), () => ({ value: cell(r.principal), steps: [...head, ...(none || cell(r.paid) === cell(payment) ? [] : [["this payment", cell(r.paid)]]), ["principal", cell(r.principal)]] }));
  const first = t.one([1, t.pick(1, o.count)]), until = t.one([o.count, t.pick(first, o.count), first]), some = rows.slice(first - 1, until);
  const steps = [["payment", cell(payment)], ["owed before", cell(some[0].before)], ["owed after", cell(some.at(-1).after)], ["principal", cell(sum(some.map((x) => x.principal)))]];
  const interest = cell(sum(some.map((x) => x.interest))), both = { ...o, first, until };
  if (c % 2) compare(t, w, "interest_between", inputsOf(both), () => ({ value: interest, steps: [...steps, ["paid", none ? payment.mul(some.length) : cell(sum(some.map((x) => x.paid)))], ["interest", interest]] }));
  else compare(t, w, "principal_between", inputsOf(both), () => ({ value: steps[3][1], steps }));
}
for (let c = 0; c < 25; c++) {
  const o = aLoan(40), all = { ...o, first: 1, until: o.count }, a = [], b = [];
  for (let n = 1; n <= o.count; n++) { a.push(valueOf("interest_part", { ...o, number: n })); b.push(valueOf("principal_part", { ...o, number: n })); }
  if (a.includes(null) || b.includes(null)) { t.fault("interest_part", o, "refused"); continue; }
  t.holds("interest_part", o, closeTo(sum(a), valueOf("interest_between", all)), "the interest of every payment is not the interest of all");
  t.holds("principal_part", o, closeTo(sum(b), valueOf("principal_between", all)), "the principal of every payment is not the principal of all");
  if ((o.when ?? "end") === "end" && o.round !== undefined ? o.round === "none" : (o.when ?? "end") === "end") t.holds("principal_between", o, closeTo(sum(b), Q(o.loan).sub(o.last ?? 0)), "the principal is not the loan less what is paid at the end");
}
// Long loans, and the whole range of every.
for (const o of [{ loan: "2500000", percent: "6.875", count: 1200 }, { loan: "81234.56", percent: "11.4", count: 5200, every: "week" }, { loan: "1000000000000000", percent: "7.1234567891", count: 120 }, { loan: "0.01", percent: "1000", count: 100, every: "year" }, { loan: "1", percent: "0.0000000001", count: 360 }]) {
  const { rows, payment } = partsOf(o), w = money("none"), n = t.pick(1, o.count), r = rows[n - 1];
  compare(t, w, "interest_part", { ...o, number: n }, () => ({ value: r.interest, steps: [["payment", payment], ["owed before", r.before], ["interest", r.interest]] }));
  const until = t.pick(n, o.count), pr = r.before.sub(rows[until - 1].after);
  compare(t, w, "interest_between", { ...o, first: n, until }, () => { const v = payment.mul(until - n + 1).sub(pr); return { value: v, steps: [["payment", payment], ["owed before", r.before], ["owed after", rows[until - 1].after], ["principal", pr], ["paid", payment.mul(until - n + 1)], ["interest", v]] }; });
}
// Microsoft's help pages (the sign is the other way round here). IPMT: 10% a year, 8000 for 3 years. PPMT: 2000 at 10% for
// 2 years, 200000 at 8% for 10 years. CUMIPMT and CUMPRINC: 125000 at 9% for 30 years.
const printed = (name, inputs, text) => { const places = text.split(".")[1].length; t.check(name, inputs, { value: Q(text), within: Q(1n, 2n * 10n ** BigInt(places)).div(Q(text)) }); };
printed("interest_part", { loan: 8000, percent: 10, count: 36, number: 1 }, "66.67");
printed("interest_part", { loan: 8000, percent: 10, count: 3, number: 3, every: "year" }, "292.45");
printed("principal_part", { loan: 2000, percent: 10, count: 24, number: 1 }, "75.62");
printed("principal_part", { loan: 200000, percent: 8, count: 10, number: 10, every: "year" }, "27598.05");
printed("interest_between", { loan: 125000, percent: 9, count: 360, first: 13, until: 24 }, "11135.23213");
printed("interest_between", { loan: 125000, percent: 9, count: 360, first: 1, until: 1 }, "937.50");
printed("principal_between", { loan: 125000, percent: 9, count: 360, first: 13, until: 24 }, "934.1071234");
printed("principal_between", { loan: 125000, percent: 9, count: 360, first: 1, until: 1 }, "68.27827118");
// ISPMT: 8000000 for 3 years at 10%, for the payment that Excel calls number 1: it counts from 0, so it is the second one.
printed("equal_principal", { loan: 8000000, percent: 10, count: 36, number: 2, round: "4" }, "64814.8148");
printed("equal_principal", { loan: 8000000, percent: 10, count: 3, number: 2, every: "year" }, "533333.33");

const LOANS = [{ loan: 0 }, { loan: -5 }, { loan: "1000000000000001" }, { loan: "1.12345678901" }, { percent: -1 }, { percent: "1000.1" }, { percent: "1.12345678901" }, { count: 0 }, { count: 1201 }, { count: "2.5" }, { every: "day" }, { round: "2 sideways" }, { loan: undefined }, { percent: undefined }, { count: undefined }];
const PLAIN = { loan: 1000, percent: 9, count: 12 };
for (const name of ["interest_part", "principal_part"]) refuses(name, { ...PLAIN, number: 3 }, ...LOANS, { number: 0 }, { number: 13 }, { number: undefined }, { last: -1 }, { last: 1001 }, { when: "middle" }, { count: 5201, every: "week" }, { count: 101, every: "year" });
for (const name of ["interest_between", "principal_between"]) refuses(name, { ...PLAIN, first: 3, until: 5 }, ...LOANS, { first: 0 }, { first: 6 }, { until: 13 }, { until: undefined }, { last: 1001 });

// Flat rates --------------------------------------------------------------------------------------------------------------
for (let c = 0; c < 170; c++) {
  const given = t.one(["flat", "flat", "reducing"]), o = fit({ loan: draw.loan(), percent: draw.percent(), count: draw.count(), given, every: draw.every(), round: draw.round() });
  if (t.chance(50)) o.after = t.one([0, o.count, t.pick(0, o.count)]);
  const w = money(o.round), L = Q(o.loan), n = PERIODS[o.every ?? "month"];
  compare(t, w, "flat_rate", inputsOf(o), () => {
    const pay = given === "flat" ? L.add(L.percent(o.percent).mul(o.count).div(n)).div(o.count) : Q(...level(L.top, rate(o.percent, o.every), o.count)).div(L.bottom);
    const interest = pay.mul(o.count).sub(L), steps = [["payment", w.of(pay)], ["interest in all", w.of(interest)]];
    if (o.after !== undefined) {
      const m = o.count - o.after, back = w.of(interest.mul(m * (m + 1)).div(o.count * (o.count + 1)));
      steps.push(["interest given back", back], ["to pay now", BigInt(m) * w.of(pay) - back]);
    }
    if (given === "flat") { const r = rateOf(L, pay, o.count); return { value: r.mul(n * 100), steps: [...steps, ["rate for one period", r.mul(100)], ["reducing rate", r.mul(n * 100)]] }; }
    const value = interest.div(L).mul(n * 100).div(o.count);
    return { value, steps: [...steps, ["flat rate", value]] };
  });
  if (c < 40) {
    const other = valueOf("flat_rate", o), back = other && valueOf("flat_rate", { ...o, given: given === "flat" ? "reducing" : "flat", percent: other.text(10) });
    t.holds("flat_rate", o, closeTo(back, Q(o.percent), "0.00000001"), `there and back gives ${back}`);
  }
}
// The rate that comes out has 15 decimals, and it can be put in again.
refuses("flat_rate", { ...PLAIN, given: "flat" }, ...LOANS.filter((x) => x.percent !== "1.12345678901"), { percent: "1.1234567890123456" }, { given: "both" }, { given: undefined }, { after: -1 }, { after: 13 }, { after: "1.5" });

// Plans of every shape ------------------------------------------------------------------------------------------------------
for (let c = 0; c < 130; c++) {
  const o = fit({ loan: draw.loan(), percent: draw.percent(), count: draw.count(), every: draw.every(), round: draw.round() }), w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan);
  const each = w.share(L, 1n, BigInt(o.count)), rows = walk(w, L, i, (k, owed, interest) => each + interest, { count: o.count });
  if (t.chance(40)) o.number = t.pick(1, t.chance(90) ? rows.length : o.count);
  compare(t, w, "equal_principal", inputsOf(o), () => {
    if (o.number > rows.length) throw new No();
    const all = add(rows, "interest"), value = o.number ? rows[o.number - 1].interest : all;
    return { value, steps: [["principal each time", each], ["first payment", rows[0].paid], ["last payment", rows.at(-1).paid], ...(o.number ? [["all interest", all]] : []), ["interest", value]], tables: { Plan: planTable(rows) } };
  });
}
refuses("equal_principal", PLAIN, ...LOANS, { number: 0 }, { number: 13 });

for (let c = 0; c < 130; c++) {
  const o = fit({ loan: draw.loan(), percent: draw.percent(), count: draw.count(), every: draw.every(), round: draw.round() }), w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan);
  if (t.chance(80)) o.only = t.one([1, o.count, t.pick(1, o.count)]);
  const only = o.only ?? o.count, pay = equal(w, L, i, o.count - only), rows = walk(w, L, i, (k, owed, interest) => (k <= only ? interest : pay), { count: o.count });
  compare(t, w, "interest_only", inputsOf(o), () => {
    const all = add(rows, "interest"), plain = add(normal(w, L, i, o.count), "interest");
    return { value: all, steps: [["interest each time", interestOf(w, L, i)], ...(only < o.count ? [["payment after that", pay]] : []), ["last payment", rows.at(-1).paid], ["interest with equal payments", plain], ["more interest", all - plain], ["interest", all]], tables: { Plan: planTable(rows) } };
  });
}
refuses("interest_only", PLAIN, ...LOANS, { only: 0 }, { only: 13 });

/** Whole payments, as long as they are not more than all that is owed. */
function wholes(w, L, i, P, most) {
  const rows = [], first = interestOf(w, L, i);
  if (P <= first) throw new No();
  let owed = L;
  for (let k = 1; owed > 0n; k++) {
    const interest = interestOf(w, owed, i);
    if (P > owed + interest) break;
    if (k > most) throw new No();
    rows.push({ n: k, before: owed, interest, principal: P - interest, paid: P, after: owed + interest - P }); owed += interest - P;
  }
  return { rows, owed };
}
for (let c = 0; c < 170; c++) {
  const o = { loan: draw.loan(), percent: draw.percent(), every: draw.every(), round: draw.round() }, w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan), count = Math.min(draw.count(), 100 * PERIODS[o.every ?? "month"]);
  const level_ = Q(...level(Q(o.loan).top, i, count)).div(Q(o.loan).bottom), part = t.one(["0.2", "0.5", "0.8", "0.95", "1", "1", "1.05", "1.5"]);
  o.payment = level_.mul(part).round(t.one([0, 2, 2, 5]), t.one(["up", "down"])).text(5);
  if (c % 20 === 7) o.payment = "0";
  if (c % 3) o.count = count;
  const P = w.of(o.payment);
  compare(t, w, "balloon_payment", inputsOf(o), () => {
    let rows, owed;
    if (o.count) { rows = []; owed = L; for (let k = 1; k <= o.count && owed > 0n; k++) { const interest = interestOf(w, owed, i), due = owed + interest, paid = P < due ? P : due; rows.push({ n: k, before: owed, interest, principal: paid - interest, paid, after: due - paid }); owed = due - paid; } }
    else { if (P > L + interestOf(w, L, i)) throw new No(); ({ rows, owed } = wholes(w, L, i, P, 100 * PERIODS[o.every ?? "month"])); }
    const all = owed ? [...rows, { n: "balloon", before: owed, interest: null, principal: owed, paid: owed, after: 0n }] : rows, interest = add(rows, "interest");
    const table = planTable(all); if (owed) table.rows.at(-2)[2] = 0n;
    return { value: owed, steps: [["payments", rows.length], ["interest", interest], ["last payment with it", rows.at(-1).paid + owed], ["balloon", owed]], tables: { Plan: table } };
  });
}
refuses("balloon_payment", { ...PLAIN, payment: 50 }, ...LOANS.filter((x) => !("count" in x) || x.count !== undefined), { payment: -1 }, { payment: undefined }, { count: undefined, payment: "7.5" }, { count: undefined, payment: "1007.51" }, { count: undefined, payment: 0 });

for (let c = 0; c < 170; c++) {
  const o = { loan: draw.loan(), percent: draw.percent(), every: draw.every(), round: draw.round() }, w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan), count = Math.min(draw.count(), 100 * PERIODS[o.every ?? "month"]);
  const level_ = Q(...level(Q(o.loan).top, i, count)).div(Q(o.loan).bottom);
  o.payment = (c % 15 === 3 ? Q(o.loan).mul(3) : c % 15 === 4 ? Q(o.loan).mul(i.q.add(1)) : level_.mul(t.one(["0.9", "1", "1", "1.02", "1.3"]))).round(t.one([0, 2, 2, 6]), t.one(["up", "down"])).text(6);
  const P = w.of(o.payment);
  compare(t, w, "drop_payment", inputsOf(o), () => {
    const { rows, owed } = wholes(w, L, i, P, 100 * PERIODS[o.every ?? "month"]), interest = interestOf(w, owed, i), drop = owed + interest;
    const all = owed ? [...rows, { n: rows.length + 1, before: owed, interest, principal: owed, paid: drop, after: 0n }] : rows;
    if (all.length > 100 * PERIODS[o.every ?? "month"]) throw new No();
    return { value: drop, steps: [["whole payments", rows.length], ["interest", add(all, "interest")], ["drop payment", drop]], tables: { Plan: planTable(all) } };
  });
}
refuses("drop_payment", { ...PLAIN, count: undefined, payment: 90 }, ...LOANS.filter((x) => !("count" in x)), { payment: "7.5" }, { payment: 7 }, { payment: -1 }, { payment: undefined }, { payment: "7.51", loan: 1000000, percent: 0 });

// Steps: what the first payment has to be, with 150 decimals, and the noise of these divisions taken away.
const FINE = 10n ** 150n, fine = (q) => (q.top * FINE) / q.bottom;
const quiet = (x) => whole(x, 10n ** 70n, "half-even"), QUIET = 10n ** 80n;
for (let c = 0; c < 200; c++) {
  const by = t.one(["percent", "amount"]), o = fit({ loan: draw.loan(), percent: draw.percent(), count: draw.count(), by, each: t.one([undefined, 1, 12, t.pick(1, 30)]), every: draw.every(), round: draw.round() });
  const w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan), each = o.each ?? 12;
  o.step = by === "percent" ? t.one([t.decimal(0, 10, 2), t.decimal(-10, 0, 2), "0", String(t.pick(1, 10)), t.decimal(-60, 60, 1)]) : Q(o.loan).div(o.count).mul(t.decimal("-0.3", "0.3", 3)).div(Math.max(1, (o.count / each) * 1)).round(t.one([0, 2, 3])).text(3);
  if (by === "percent" && Number(o.step) < -10 && o.count / each > 30) o.step = "-2.5";
  const levels = Math.ceil(o.count / each), S = by === "amount" ? w.of(o.step) : 0n;
  compare(t, w, "step_payments", inputsOf(o), () => {
    const v = fine(Q(i.b, i.b + i.a)), up = Q(1).add(Q(o.step).div(100));
    let power = FINE, flat = 0n, steps = 0n, rise = FINE;
    for (let k = 0; k < o.count; k++) {
      const j = Math.floor(k / each); power = (power * v) / FINE;
      if (by === "percent") { if (k && k % each === 0) rise = (rise * up.top) / up.bottom; flat += (power * rise) / FINE; } else { flat += power; steps += power * BigInt(j); }
    }
    const top = by === "percent" ? L * FINE : L * FINE - S * steps, exact = quiet((top * FINE) / flat), lastOne = by === "percent" ? exact : exact + S * BigInt(levels - 1) * QUIET;
    if (exact <= 0n || lastOne <= 0n) throw new No();
    const first = whole(exact, QUIET, w.how), at = [first];
    for (let j = 1; j < levels; j++) { const q = up.pow(j); at.push(by === "percent" ? whole(first * q.top, q.bottom, w.how) : first + S * BigInt(j)); }
    const rows = walk(w, L, i, (k) => at[Math.floor((k - 1) / each)], { count: o.count }), all = add(rows, "interest");
    return { value: first, steps: [["levels", levels], ["payment on the last level", at.at(-1)], ["highest debt", rows.reduce((m, r) => (r.after > m ? r.after : m), L)], ["interest", all], ["first payment", first]], tables: { Plan: planTable(rows) } };
  });
}
refuses("step_payments", { ...PLAIN, step: 5, by: "percent", each: 4 }, ...LOANS, { step: -100 }, { step: "1000.1" }, { step: undefined }, { by: "level" }, { by: undefined }, { each: 0 }, { by: "amount", step: 200 }, { by: "amount", step: -100 });
for (let c = 0; c < 30; c++) {
  const o = fit({ loan: draw.loan(), percent: draw.percent(), count: draw.count(), round: draw.round() });
  const a = valueOf("step_payments", { ...o, step: 0, by: t.one(["percent", "amount"]) }), b = valueOf("step_payments", { ...o, step: 7, by: "percent", each: o.count }), w = money(o.round), right = w.q(equal(w, w.of(o.loan), rate(o.percent), o.count));
  t.holds("step_payments", o, a?.eq(right) && b?.eq(right), `without a step it is ${a} and ${b}, not ${right}`);
}

for (let c = 0; c < 220; c++) {
  const o = fit({ loan: draw.loan(), percent: draw.percent(), count: t.chance(5) ? 1 : 1 + draw.count(), during: t.one(["added", "paid"]), afterwards: t.one(["longer", "same-end", "same-payment"]), every: draw.every(), round: draw.round() });
  o.made = t.one([0, t.pick(0, o.count - 1)]); o.periods = t.one([1, t.pick(1, 12), t.pick(1, 40)]);
  const w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan), old = equal(w, L, i, o.count), end = o.made + o.periods;
  if (normal(w, L, i, o.count).length <= o.made) { t.refuses("payment_holiday", inputsOf(o), /before the holiday/); continue; }
  compare(t, w, "payment_holiday", inputsOf(o), () => {
    const left = o.afterwards === "same-end" ? o.count - end : o.count - o.made;
    if (left < 1) throw new No();
    let now = old;
    const before = walk(w, L, i, () => old, { count: o.made + 1 }).slice(0, o.made), start = owedAfter(before, o.made, L);
    const rest = walk(w, start, i, (k, owed, interest) => (o.during === "added" ? 0n : interest), { from: o.made + 1, count: end + 1 }).slice(0, o.periods), owed = rest.at(-1).after;
    if (o.afterwards !== "same-payment") now = equal(w, owed, i, left);
    const then = walk(w, owed, i, () => now, { from: end + 1, count: o.afterwards === "same-payment" ? undefined : end + left });
    const rows = [...before, ...rest, ...then], all = add(rows, "interest"), plain = add(normal(w, L, i, o.count), "interest");
    return { value: all - plain, steps: [["payment before", old], ["owed at its start", start], ["owed at its end", owed], ["payment after", now], ["periods in all", rows.length], ["interest", all], ["interest without it", plain], ["extra interest", all - plain]], tables: { Plan: planTable(rows) } };
  });
}
refuses("payment_holiday", { loan: 10, percent: 0, count: 24, made: 12, periods: 2, during: "added", afterwards: "longer", round: "0 up" }, {});
refuses("hybrid_loan", { loan: 10, percent: 0, count: 24, fixed: 12, later_percent: 5, round: "0 up" }, {});
refuses("payment_holiday", { ...PLAIN, made: 3, periods: 2, during: "added", afterwards: "longer" }, ...LOANS, { made: -1 }, { made: 12 }, { periods: 0 }, { periods: 1201 }, { during: "none" }, { afterwards: "never" }, { afterwards: "same-end", periods: 9 }, { afterwards: "same-payment", percent: 120, periods: 30 });

// Rates that change -----------------------------------------------------------------------------------------------------------
for (let c = 0; c < 220; c++) {
  const o = fit({ loan: draw.loan(), percent: draw.percent(), count: 1 + draw.count(), keep: t.one(["time", "payment"]), every: draw.every(), round: draw.round() });
  const numbers = [...new Set(t.list(1, 5, () => t.pick(2, o.keep === "time" ? o.count : o.count + 5)))].sort((a, b) => a - b);
  const changes = numbers.map((n) => ({ n, percent: t.chance(70) ? Q(o.percent).add(t.decimal(-2, 2, 2)).max(0).text(8) : draw.percent() }));
  o.changes = changes.map((x) => `${x.n}=${x.percent}`).join(";");
  const w = money(o.round), i = rate(o.percent, o.every), L = w.of(o.loan), first = equal(w, L, i, o.count), at = new Map(changes.map((x) => [x.n, x]));
  compare(t, w, "floating_loan", inputsOf(o), () => {
    let now = first; const made = [], used = (k) => changes.filter((x) => x.n <= k).at(-1)?.percent ?? o.percent, given = (k) => rate(used(k), o.every);
    const rows = walk(w, L, i, (k, owed) => { if (o.keep === "time" && at.has(k)) { now = equal(w, owed, given(k), o.count - k + 1); made.push([`payment from ${k}`, now]); } return now; }, { given, count: o.keep === "time" ? o.count : undefined });
    const all = add(rows, "interest"), plain = add(normal(w, L, i, o.count), "interest");
    return { value: all, steps: [["payment", first], ...made, ["payments in all", rows.length], ["interest at the first rate", plain], ["extra interest", all - plain], ["interest", all]], tables: { Plan: planWith("percent", rows, (r) => Q(used(r.n))) } };
  });
}
refuses("floating_loan", { ...PLAIN, changes: "4=10", keep: "time" }, ...LOANS, { changes: "1=10" }, { changes: "5=9;4=10" }, { changes: "4=9;4=10" }, { changes: "13=9" }, { changes: "4=-1" }, { changes: "4=1001" }, { changes: undefined }, { keep: "rate" }, { keep: "payment", changes: "2=150" });

for (let c = 0; c < 140; c++) {
  const o = fit({ loan: draw.loan(), percent: draw.percent(), count: 1 + draw.count(), later_percent: draw.percent(), every: draw.every(), round: draw.round() });
  o.fixed = t.one([1, o.count - 1, t.pick(1, o.count - 1)]);
  const w = money(o.round), i = rate(o.percent, o.every), j = rate(o.later_percent, o.every), L = w.of(o.loan), first = equal(w, L, i, o.count);
  if (normal(w, L, i, o.count).length <= o.fixed) { t.refuses("hybrid_loan", inputsOf(o), /before the fixed rate ends/); continue; }
  compare(t, w, "hybrid_loan", inputsOf(o), () => {
    let now = first;
    const rows = walk(w, L, i, (k, owed) => { if (k === o.fixed + 1) now = equal(w, owed, j, o.count - o.fixed); return now; }, { given: (k) => (k > o.fixed ? j : i), count: o.count });
    return { value: now, steps: [["payment while fixed", first], ["owed when it ends", rows[o.fixed - 1].after], ["interest", add(rows, "interest")], ["change of the payment", now - first], ["payment later", now]], tables: { Plan: planWith("percent", rows, (r) => Q(r.n > o.fixed ? o.later_percent : o.percent)) } };
  });
  if (c < 30) {
    const f = ask("floating_loan", inputsOf({ loan: o.loan, percent: o.percent, count: o.count, every: o.every, round: o.round, keep: "time", changes: `${o.fixed + 1}=${o.later_percent}` })), h = ask("hybrid_loan", inputsOf(o));
    t.holds("hybrid_loan", o, f.ok && h.ok && JSON.stringify(f.answer.tables[0].rows) === JSON.stringify(h.answer.tables[0].rows), "the floating loan with one change has another plan");
  }
}
refuses("hybrid_loan", { ...PLAIN, fixed: 5, later_percent: 10 }, ...LOANS, { fixed: 0 }, { fixed: 12 }, { later_percent: -1 }, { later_percent: 1001 }, { later_percent: undefined });

for (let c = 0; c < 170; c++) {
  const o = fit({ percent: draw.percent(), count: draw.count(), before: t.one([undefined, "paid", "added"]), every: draw.every(), round: draw.round() });
  const parts = [{ n: 1, amount: draw.loan() }, ...t.list(0, 6, () => ({ n: t.pick(1, 30), amount: draw.loan() }))]; if (t.chance(50)) parts.reverse();
  const last = Math.max(...parts.map((p) => p.n)); if (t.chance(40)) o.starts = last + t.pick(0, 12);
  o.payouts = parts.map((p) => `${p.n}=${p.amount}`).join(";");
  const w = money(o.round), i = rate(o.percent, o.every), starts = o.starts ?? last, out = (k) => parts.filter((p) => p.n === k).reduce((s, p) => s + w.of(p.amount), 0n);
  compare(t, w, "staged_loan", inputsOf(o), () => {
    const rows = []; let owed = 0n;
    for (let k = 1; k < starts; k++) { owed += out(k); const interest = interestOf(w, owed, i), paid = o.before === "added" ? 0n : interest; rows.push({ n: k, before: owed, interest, principal: paid - interest, paid, after: owed + interest - paid }); owed += interest - paid; }
    owed += out(starts);
    const early = add(rows, "interest"), pay = equal(w, owed, i, o.count), all = [...rows, ...walk(w, owed, i, () => pay, { from: starts, count: starts + o.count - 1 })], sumOut = parts.reduce((s, p) => s + w.of(p.amount), 0n), interest = add(all, "interest");
    return { value: interest, steps: [["paid out in all", sumOut], ["interest before the equal payments", early], ["payment", pay], ["interest", interest]], tables: { Plan: planWith("paid out", all, (r) => out(r.n) || null, sumOut) } };
  });
}
refuses("staged_loan", { payouts: "1=1000;3=500", percent: 9, count: 12 }, ...LOANS.filter((x) => !("loan" in x)), { payouts: "2=1000" }, { payouts: "1=0" }, { payouts: "1=-5" }, { payouts: "0=5;1=5" }, { payouts: undefined }, { payouts: "" }, { starts: 2 }, { starts: 1201 }, { before: "later" });

// Offers, and the loan for an income --------------------------------------------------------------------------------------------
for (let c = 0; c < 130; c++) {
  const by = t.one(["cost", "yearly"]), o = { loan: draw.loan(), by, every: draw.every(), round: draw.round() }, w = money(o.round), L = w.of(o.loan), n = PERIODS[o.every ?? "month"];
  const offers = t.list(2, 6, (k) => ({ name: `Bank ${"ABCDEF"[k]}`, percent: draw.percent(), count: Math.min(draw.count(), 100 * n), fee: t.chance(60) ? Q(o.loan).mul(t.decimal(0, "0.05", 4)).round(t.one([0, 2, 4])).text(4) : "0", fee_percent: t.chance(50) ? t.decimal(0, 4, 2) : "" }));
  if (t.chance(15)) offers[1] = { ...offers[0], name: "Bank B" };
  if (t.chance(4)) offers[0].fee = o.loan;
  o.offers = offers.map((x) => [x.name, x.percent, x.count, x.fee, x.fee_percent].join("=").replace(/=+$/, "")).join(";");
  compare(t, w, "compare_loans", inputsOf(o), () => {
    const all = offers.map((x) => {
      const i = rate(x.percent, o.every), pay = equal(w, L, i, x.count), rows = normal(w, L, i, x.count), fees = w.of(x.fee) + w.share(L, Q(x.fee_percent || 0).top, Q(x.fee_percent || 0).bottom * 100n), interest = add(rows, "interest");
      if (fees >= L) throw new No();
      const end = rows.at(-1).paid, r = rows.length === 1 ? rateOf(w.q(L - fees), w.q(end), 1) : rateOf(w.q(L - fees), w.q(pay), rows.length, w.q(end - pay));
      return { name: x.name, pay, times: rows.length, interest, fees, cost: interest + fees, yearly: r.mul(n * 100) };
    });
    const look = (x) => (by === "cost" ? w.q(x.cost) : x.yearly), best = all.reduce((a, b) => (look(b).lt(look(a)) ? b : a)), cell = (x) => (by === "cost" ? x.cost : x.yearly);
    return { value: cell(best), has: new RegExp(best.name), steps: [...all.map((x) => [`${by === "cost" ? "cost" : "yearly cost"} of ${x.name}`, cell(x)]), [by === "cost" ? "lowest cost" : "lowest yearly cost in percent", cell(best)]],
      tables: { Offers: { columns: ["name", "payment", "payments", "interest", "fees", "cost", "yearly cost in percent", "more than the best"], rows: all.map((x) => [x.name, x.pay, x.times, x.interest, x.fees, x.cost, x.yearly, by === "cost" ? x.cost - best.cost : x.yearly.sub(best.yearly)]) } } };
  });
}
refuses("compare_loans", { loan: 1000, offers: "A=9=12;B=8=12=5", by: "cost" }, ...LOANS.filter((x) => "loan" in x || "every" in x || "round" in x), { offers: "A=9=12" }, { offers: "A=9=12;A=8=12" }, { offers: "A=9=0;B=8=12" }, { offers: "A=-9=12;B=8=12" }, { offers: "A=9=12;B=8=12=-5" }, { offers: "A=9=12;B=8=12=0=100" }, { offers: "A=9=12;B=8=12=1000" }, { offers: "A=9=12;B=8=12=500=50" }, { by: "name" }, { by: undefined }, { offers: Array.from({ length: 51 }, (_, k) => `O${k}=9=12`).join(";") });

for (let c = 0; c < 200; c++) {
  const o = fit({ income: draw.loan(), percent: draw.percent(), count: draw.count(), income_percent: t.one([t.decimal(1, 100, 2), "50", "40", "100"]), every: draw.every(), round: draw.round() });
  const I = Q(o.income), part = (p) => I.percent(p).round(t.one([0, 2, 10])).text(10);
  if (t.chance(60)) o.other = t.one([part(t.pick(1, 60)), I.percent(o.income_percent).text(10), "0", o.income]);
  if (t.chance(40)) o.own_percent = t.decimal(1, 100, 1);
  if (t.chance(50)) { o.security = I.mul(t.pick(1, 100)).text(3); o.value_percent = t.decimal(10, 100, 2); }
  const w = money(o.round), i = rate(o.percent, o.every);
  compare(t, w, "loan_i_can_afford", inputsOf(o), () => {
    const most = I.percent(o.income_percent), left = most.sub(o.other ?? 0).max(0), own = o.own_percent && I.percent(o.own_percent), pay = own ? left.min(own) : left;
    const one = level(1n, i, o.count), loan = pay.mul(one[1]).div(one[0]), house = o.security && Q(o.security).percent(o.value_percent), free = whole(pay.top * one[1] * w.unit, pay.bottom * one[0], "down"), safe = house && w.cut(house), value = house && safe < free ? safe : free;
    return { value, cut: ["loan"], steps: [["most for all loans", most], ["left for this one", left], ...(own ? [["most for this one alone", own]] : []), ["payment", pay], ["loan for this payment", loan], ...(house ? [["most on the security", house]] : []), ["loan", value]] };
  });
}
refuses("loan_i_can_afford", { income: 1000, percent: 9, count: 12, income_percent: 50 }, ...LOANS.filter((x) => !("loan" in x)), { income: 0 }, { income: -1 }, { income_percent: 0 }, { income_percent: 101 }, { income_percent: undefined }, { other: -1 }, { own_percent: 0 }, { own_percent: 101 }, { security: 5000 }, { value_percent: 80 }, { security: 0, value_percent: 80 }, { security: 5000, value_percent: 0 }, { security: 5000, value_percent: 101 });

t.end();
