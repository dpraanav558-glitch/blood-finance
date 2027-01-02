// Claim: paper that pays at the end, bonds with an odd first or last period, bonds that are called, other kinds of bonds,
// their durations, what was earned with them, and their value in the books are right.
//
// How the right values are worked out, with fractions and 60 decimals:
//   parts of a year  counted day by day, or with months of 30 days, from the text of each rule.
//   price            every payment is discounted by itself, and then they are added up.
//   yield            a price is made from a hidden yield and rounded. Then the yield of the rounded price is searched with
//                    the secant method. It is right when it gives this price.
//   duration,        from the price a tiny bit (10^-15) higher and lower: the first and the second derivative.
//   convexity
//   book value       row by row. Without rounding it must be what the payments that are left are worth.
//   returns          the coupons are put into an account and grow there period by period.
// Microsoft's examples of ACCRINTM, PRICEMAT, YIELDMAT, ODDFPRICE, ODDFYIELD, ODDLPRICE, ODDLYIELD, TBILLEQ, RECEIVED and
// INTRATE come first (support.microsoft.com, the page of each function).
//
//   node bonds_more.mjs             the same cases for everybody
//   node bonds_more.mjs 7           other cases
//   node bonds_more.mjs --spoil     changes every 50th reply, and must find all of these
import { proof, ask, catalogue, Q, R, sum, day, dayText } from "./kit.mjs";

const t = proof("bonds_more");
const A_YEAR = { month: 12, quarter: 4, "half-year": 2, year: 1 };
const HAIR = Q(1n, 10n ** 12n), TINY = Q(1n, 10n ** 15n);
const mul = (a, b) => R.trim(Q(a).mul(b)), div = (a, b) => R.trim(Q(a).div(b));
const ROUNDS = ["2", "0", "4", "2 half even", "2 up", "2 down", "3 half down", "none", "1 up", "6"];
/** Rounds like the library: the text of `round`, and the noise of 60 digits taken away first. */
function money(x, how = "2") {
  if (how === "none") return Q(x);
  const [places, ...way] = how.split(" ");
  return Q(x).round(45).round(Number(places), way.join("-") || "half-up");
}
const exact = (how) => how !== "none";
/** As t.check; but with exact: true only the value must be right to the last digit, and the cells to 14 digits. */
function check(name, inputs, right) {
  const { cells, test, ...rest } = right;
  return t.check(name, inputs, { ...rest, test: (reply) => (cells && t.judge(reply, { cells, within: right.within, lines: false })) || (test ? test(reply) : "") });
}
/** Where f is 0, with the secant method and 60 decimals. */
function secant(f, a, b) {
  let [x0, x1] = [Q(a), Q(b)], [y0, y1] = [f(x0), f(x1)];
  for (let i = 0; i < 80; i++) {
    if (y1.sign === 0 || y1.sub(y0).sign === 0) return x1;
    const x2 = R.trim(x1.sub(y1.mul(x1.sub(x0)).div(y1.sub(y0))));
    [x0, y0, x1, y1] = [x1, y1, x2, f(x2)];
    if (x1.sub(x0).abs().cmp(Q(1n, 10n ** 45n)) < 0) return x1;
  }
  throw new Error("the search did not end");
}
/** The printed example of a page: our own number must round to it, and so must the reply. */
function published(name, inputs, own, printed, places = 2) {
  if (!Q(own).round(places).eq(printed)) throw new Error(`${name}: this file gives ${own}, and ${printed} is printed`);
  check(name, inputs, { value: own, within: HAIR, test: (r) => (Q(r.value.replace(/,/g, "")).round(places).eq(printed) ? "" : `${printed} is printed on the page`) });
}

// Parts of a year ------------------------------------------------------------------------------------------------------------
const parts = (date) => date.split("-").map(Number);
const length = (y, m) => new Date(Date.UTC(y, m, 0)).getUTCDate();
function yearPart(rule, from, to, matures) {
  const [[y1, m1, d1], [y2, m2, d2]] = [parts(from), parts(to)], real = day(to) - day(from);
  if (rule === "act365") return Q(real).div(365);
  if (rule === "act360") return Q(real).div(360);
  if (rule === "actact") {
    const count = [0, 0];
    for (let n = day(from); n < day(to); n++) count[length(Number(dayText(n).slice(0, 4)), 2) - 28] += 1;
    return Q(count[0]).div(365).add(Q(count[1]).div(366));
  }
  let a = d1, b = d2;
  const end1 = d1 === length(y1, m1), end2 = d2 === length(y2, m2);
  if (rule === "euro") { a = Math.min(a, 30); b = Math.min(b, 30); }
  if (rule === "bond") { a = Math.min(a, 30); if (a === 30) b = Math.min(b, 30); }
  if (rule === "us") { if (m1 === 2 && end1) { if (m2 === 2 && end2) b = 30; a = 30; } if (a >= 30) { a = 30; b = Math.min(b, 30); } }
  if (rule === "isda") { if (end1) a = 30; if (end2 && !(m2 === 2 && to === matures)) b = 30; }
  return Q(360 * (y2 - y1) + 30 * (m2 - m1) + b - a).div(360);
}
const RULES = ["act365", "act360", "actact", "bond", "us", "euro", "isda"];
/** A date, often one at the end of a month. */
function someDate(from, to) {
  const [y, m, d] = parts(t.date(from, to));
  return dayText(Date.UTC(y, m - 1, t.chance(25) ? length(y, m) : d) / 864e5);
}
const later = (date, least, most) => {
  const n = day(date) + t.pick(least, most), [y, m] = parts(dayText(n)), end = Date.UTC(y, m - 1, length(y, m)) / 864e5;
  return dayText(t.chance(25) && end <= day(date) + most ? end : n);
};

// Interest at the end ---------------------------------------------------------------------------------------------------------
const atMaturity = (q) => { const T = yearPart(q.rule, q.issued, q.maturity, q.matures), L = yearPart(q.rule, q.settle, q.maturity, q.matures), G = yearPart(q.rule, q.issued, q.settle, q.matures); return { T, L, G, end: T.mul(q.coupon).add(100), accrued: G.mul(q.coupon) }; };
published("interest_at_maturity", { amount: "1000", percent: "10", from: "2008-04-01", to: "2008-06-15", rule: "act365", round: "6" }, Q("20.547945"), "20.55");
{
  const paper = { coupon: "6.1", issued: "2007-11-11", settle: "2008-02-15", maturity: "2008-04-13", rule: "us" }, p = atMaturity(paper);
  published("price_at_maturity", { ...paper, percent: "6.1", round: "none" }, div(p.end, p.L.mul("0.061").add(1)).sub(p.accrued), "99.98");
  const other = { coupon: "6.25", issued: "2007-11-08", settle: "2008-03-15", maturity: "2008-11-03", rule: "us" }, o = atMaturity(other);
  published("yield_at_maturity", { ...other, clean: "100.0123" }, o.end.div(o.accrued.add("100.0123")).sub(1).div(o.L).mul(100), "6.10");
  published("received_at_maturity", { amount: "1000000", percent: "5.75", from: "2008-02-15", to: "2008-05-15", rule: "act360" }, Q("1014584.65"), "1014584.65");
  published("invested_rate", { amount: "1000000", received: "1014420", from: "2008-02-15", to: "2008-05-15", rule: "act360" }, Q("5.768"), "5.77");
}
for (let i = 0; i < 210; i++) {
  const rule = RULES[i % 7], issued = someDate("1996-01-01", "2050-12-31"), maturity = later(issued, 3, t.one([300, 800, 4000])), settle = t.chance(10) ? issued : dayText(t.pick(day(issued), day(maturity) - 2));
  const matures = rule === "isda" ? t.one([maturity, maturity, later(maturity, 1, 300)]) : undefined, round = ROUNDS[i % ROUNDS.length];
  const amount = Q(t.decimal(1, t.one([1000, 1e7, 1e11]), 2)).max("0.01"), percent = Q(t.decimal(0, 20, 3)), part = yearPart(rule, issued, maturity, matures), span = { from: issued, to: maturity, rule, matures };
  check("interest_at_maturity", { amount, percent, ...span, round }, { value: money(amount.percent(percent).mul(part), round), exact: exact(round) });
  if (part.sign) {
    const got = amount.mul(t.decimal("0.8", "1.6", 4)).round(2).max("0.01");
    check("invested_rate", { amount, received: got, ...span }, { value: got.sub(amount).div(amount).div(part).mul(100), within: HAIR });
    const left = Q(1).sub(percent.div(100).mul(part));
    // What comes back, less the discount on what comes back, is what was paid.
    if (left.gt("0.01")) check("received_at_maturity", { amount, percent, ...span, round }, { value: money(amount.div(left), round), exact: exact(round) });
    else if (left.sign <= 0) t.refuses("received_at_maturity", { amount, percent, ...span, round });
  }
  const q = { coupon: Q(t.chance(10) ? 0 : t.decimal(0, 15, 3)), issued, settle, maturity, rule, matures }, p = atMaturity(q), y = Q(t.decimal(0, 15, 3));
  if (p.L.sign <= 0) continue;
  const all = p.end.div(p.L.percent(y).add(1)), price = all.sub(p.accrued);
  check("price_at_maturity", { ...q, percent: y, round }, { value: money(price, round), exact: exact(round), steps: { "accrued interest": p.accrued, "with interest": all } });
  const clean = price.round(3);
  check("yield_at_maturity", { ...q, clean }, { value: p.end.div(clean.add(p.accrued)).sub(1).div(p.L).mul(100), within: HAIR });
}
{
  const good = { amount: "100", percent: "5", from: "2026-01-01", to: "2026-07-01", rule: "act365" };
  for (const name of ["interest_at_maturity", "received_at_maturity"]) {
    t.refuses(name, { ...good, to: "2026-01-01" }, /later|after/);
    t.refuses(name, { ...good, amount: "0" }, /amount/);
    t.refuses(name, { ...good, rule: "isda" }, /matures|ends/);
    t.refuses(name, { ...good, percent: "-1" }, /from 0%/);
  }
  t.refuses("received_at_maturity", { ...good, percent: "300" });
  t.refuses("invested_rate", { ...good, percent: undefined, received: "0" }, /received|above 0/);
  t.refuses("invested_rate", { ...good, percent: undefined, received: "5", to: "2025-01-01" }, /later|after/);
  const paper = { coupon: "5", percent: "5", issued: "2026-01-01", settle: "2026-02-01", maturity: "2026-07-01", rule: "act365" };
  t.refuses("price_at_maturity", { ...paper, settle: "2025-12-31" });
  t.refuses("price_at_maturity", { ...paper, settle: "2026-07-01" });
  t.refuses("price_at_maturity", { ...paper, coupon: "-1" });
  t.refuses("yield_at_maturity", { ...paper, percent: undefined, clean: "0" });
  t.refuses("yield_at_maturity", { ...paper, percent: undefined, clean: "99", settle: "2026-08-01" });
}

// Bills compared with bonds
published("bill_bond_yield", { percent: "9.14", days_left: "62" }, Q("365").mul("9.14").div(Q("360").sub(Q("0.0914").mul(62))), "9.42");
for (let i = 0; i < 160; i++) {
  const percent = Q(t.decimal(0, t.one([6, 15, 60]), 3)), year_days = t.one([undefined, "365", "366"]), all = Number(year_days ?? 365), days = t.one([1, 91, 182, 183, all, t.pick(1, all), t.pick(183, all)]), P = Q(100).sub(percent.mul(days).div(360));
  const simple = Q(100).sub(P).div(P).mul(all).div(days).mul(100);
  // The price grows for half a year with half the yield, and then with simple interest for the rest.
  const value = days * 2 <= all || simple.sign === 0 ? simple : secant((y) => R.trim(P.mul(y.div(200).add(1)).mul(y.div(100).mul(Q(days).div(all).sub("0.5")).add(1)).sub(100)), simple, simple.add("0.01"));
  check("bill_bond_yield", { percent, days_left: days, year_days }, { value, within: HAIR });
}
t.refuses("bill_bond_yield", { percent: "5", days_left: "366" }, /days/);
t.refuses("bill_bond_yield", { percent: "5", days_left: "0" }, /days/);
t.refuses("bill_bond_yield", { percent: "5", days_left: "20", year_days: "364" }, /365|366/);
t.refuses("bill_bond_yield", { percent: "400", days_left: "200" });

// Coupon days -----------------------------------------------------------------------------------------------------------------------------
/** k periods after this date (before it when k is below 0). */
function shift(date, every, k, end) {
  const [y, m, d] = parts(date), months = y * 12 + m - 1 + (k * 12) / A_YEAR[every], year = Math.floor(months / 12), month = (((months % 12) + 12) % 12) + 1;
  return dayText(Date.UTC(year, month - 1, end === "last" ? length(year, month) : Math.min(d, length(year, month))) / 864e5);
}
/** Which part of the period from first to next is over on this date. */
function over(b, first, next, date) {
  if (date >= next) return Q(1);
  if (b.days === "actual") return Q(day(date) - day(first)).div(day(next) - day(first));
  return yearPart(b.days, first, date).mul(A_YEAR[b.every]).min(1);
}
/** A bond as it is here, and its inputs. */
function someBond(every) {
  const kind = t.one(["indian", "treasury", "own", "own", "own"]), last = t.chance(30), maturity = (() => { const d = someDate("2027-06-01", "2070-12-31"), [y, m] = parts(d); return last ? dayText(Date.UTC(y, m - 1, length(y, m)) / 864e5) : d; })();
  const b = { maturity, end: last ? "last" : "same", coupon: Q(t.one(["0", "6.33", "8", "0.125", t.decimal(0, 15, 3)])), accrued: t.chance(70) ? undefined : t.one(["4", "6", "2 half even", "3 down"]) };
  if (kind === "indian") Object.assign(b, { every: "half-year", days: "euro", part: "end" });
  if (kind === "treasury") Object.assign(b, { every: "half-year", days: "actual", part: t.one(["compound", "end", "simple"]) });
  if (kind === "own") { b.every = every ?? t.one(["month", "quarter", "half-year", "half-year", "year"]); b.days = t.one(["euro", "bond", "actual"]); b.part = t.one(["compound", "end", "simple"]); }
  b.m = A_YEAR[b.every];
  b.asked = { bond: kind, maturity, coupon: b.coupon, day: last ? "last" : t.one([undefined, "same"]), accrued: b.accrued, ...(kind === "indian" ? {} : { part_period: b.part }), ...(kind === "own" ? { every: b.every, days: b.days } : {}) };
  return b;
}
/** Where settle lies: how many payments are left, and which part of this period is over. */
function place(b, settle, end = b.maturity) {
  let n = 0;
  while (shift(b.maturity, b.every, -n, b.end) > end) n += 1;
  const from = n;
  while (shift(b.maturity, b.every, -n, b.end) > settle) n += 1;
  return { n: n - from, gone: over(b, shift(b.maturity, b.every, -n, b.end), shift(b.maturity, b.every, 1 - n, b.end), settle) };
}
/** The lines of the accrued interest: as it is, and rounded when the caller wants that. */
const accruedLines = (b, periods) => { const x = b.coupon.div(b.m).mul(periods); return { "accrued interest": x, ...(b.accrued ? { "accrued rounded": money(x, b.accrued) } : {}) }; };
const accruedOf = (b, gone) => money(b.coupon.div(b.m).mul(gone), b.accrued ?? "none");
/** All payments of a bond, each one discounted: the worth with accrued interest. */
function worth(b, at, y, back = 100) {
  const g = Q(y).div(100 * b.m).add(1), p = Q(1).sub(at.gone), simple = b.part === "simple" || (b.part === "end" && at.n === 1);
  const first = simple ? g.sub(1).mul(p).add(1) : R.pow(g, p);
  let out = Q(0), grown = first;
  for (let k = 1; k <= at.n; k++) { out = out.add(div(b.coupon.div(b.m).add(k === at.n ? back : 0), grown)); grown = mul(grown, g); }
  return R.trim(out);
}
const settleBefore = (b, periods) => dayText(Math.max(day("2000-01-01"), day(b.maturity) - t.pick(1, Math.round((periods * 365) / b.m))));
const someYield = () => Q(t.one(["0", "6.5", t.decimal(-1, 15, 3), t.decimal(0, 15, 2), t.decimal(2, 9, 4)]));
/** The yield of a price, near one that is known. */
const yieldOf = (f, price, near) => secant((y) => f(y).sub(price), near, near.add("0.01"));

// Odd first and last periods -----------------------------------------------------------------------------------------------------------------
/** The periods from one date to another: the parts of every normal period, added. */
function periodsBetween(b, start, from, to) { // `start(k)` is the day on which the k-th normal period begins, rising with k
  let k = 0, out = Q(0);
  while (start(k) > from) k -= 1;
  while (start(k + 1) <= from) k += 1;
  for (; start(k) < to; k++) out = out.add(over(b, start(k), start(k + 1), to)).sub(from > start(k) ? over(b, start(k), start(k + 1), from) : 0);
  return out;
}
function oddFirst(b, { issued, settle, first }, y) {
  const start = (k) => shift(b.maturity, b.every, k, b.end), g = Q(y).div(100 * b.m).add(1), c = b.coupon.div(b.m);
  let n = 0; while (start(-n) > first) n += 1; // coupons after the first one
  let k = n; while (start(-k) > settle) k += 1; // the period in which settle lies begins k periods before the end
  const p = Q(1).sub(over(b, start(-k), start(1 - k), settle)), whole = k - 1 - n, part = b.part === "simple" ? g.sub(1).mul(p).add(1) : R.pow(g, p);
  const firstCoupon = c.mul(periodsBetween(b, start, issued, first)), accrued = money(c.mul(periodsBetween(b, start, issued, settle)), b.accrued ?? "none");
  let all = Q(0);
  for (let j = 0; j <= n; j++) all = all.add(div((j ? c : firstCoupon).add(j === n ? 100 : 0), mul(part, R.trim(g.pow(whole + j)))));
  return { all: R.trim(all), accrued, firstCoupon, lines: accruedLines(b, periodsBetween(b, start, issued, settle)) };
}
function oddLast(b, { settle, last }, y) {
  const start = (k) => shift(last, b.every, k, b.end), i = Q(y).div(100 * b.m), c = b.coupon.div(b.m);
  const whole = periodsBetween(b, start, last, b.maturity), gone = periodsBetween(b, start, last, settle), p = whole.sub(gone);
  const end = c.mul(whole).add(100), all = b.part === "compound" ? div(end, R.pow(i.add(1), p)) : div(end, i.mul(p).add(1));
  return { all, end, accrued: money(c.mul(gone), b.accrued ?? "none"), p, lines: accruedLines(b, gone) };
}
{
  const own = (coupon, maturity, days, part) => ({ maturity, end: "same", coupon: Q(coupon), every: "half-year", m: 2, days, part, asked: { bond: "own", maturity, coupon, every: "half-year", days, part_period: part } });
  const f = { settle: "2008-11-11", issued: "2008-10-15", first: "2009-03-01" }, asF = { settle: f.settle, issued: f.issued, first_coupon: f.first };
  let b = own("7.85", "2021-03-01", "actual", "compound"), o = oddFirst(b, f, "6.25");
  published("odd_first_price", { ...b.asked, ...asF, percent: "6.25", round: "none" }, o.all.sub(o.accrued), "113.60");
  b = own("5.75", "2021-03-01", "bond", "compound"); o = oddFirst(b, f, "6");
  published("odd_first_yield", { ...b.asked, ...asF, clean: "84.5" }, yieldOf((y) => oddFirst(b, f, y).all, o.accrued.add("84.5"), Q(7)), "7.72");
  b = own("3.75", "2008-06-15", "bond", "end"); o = oddLast(b, { settle: "2008-02-07", last: "2007-10-15" }, "4.05");
  published("odd_last_price", { ...b.asked, settle: "2008-02-07", last_coupon: "2007-10-15", percent: "4.05", round: "none" }, o.all.sub(o.accrued), "99.88");
  const l = { settle: "2008-04-20", last: "2007-12-24" }; o = oddLast(b, l, "4");
  published("odd_last_yield", { ...b.asked, settle: l.settle, last_coupon: l.last, clean: "99.875" }, yieldOf((y) => oddLast(b, l, y).all, o.accrued.add("99.875"), Q(4)), "4.52");
}
for (let i = 0; i < 220; i++) {
  const b = someBond(), round = ROUNDS[i % ROUNDS.length], y = someYield(), start = (k) => shift(b.maturity, b.every, k, b.end);
  // First: n normal coupons after the first one, and an issue up to three periods before it.
  const n = t.pick(1, 40), first = start(-n), low = start(-n - t.one([1, 1, 2, 3])), issued = t.chance(12) ? start(-n - 1) : dayText(t.pick(day(low), day(first) - 1)), settle = t.chance(15) ? issued : dayText(t.pick(day(issued), day(first) - 1));
  const dates = { issued, settle, first }, o = oddFirst(b, dates, y), asked = { ...b.asked, settle, issued, first_coupon: first };
  check("odd_first_price", { ...asked, percent: y, round }, { value: money(o.all.sub(o.accrued), round), exact: exact(round), within: HAIR, steps: { "first coupon": o.firstCoupon, ...o.lines, "with interest": o.all } });
  const clean = o.all.sub(o.accrued).round(4);
  if (clean.gt(1)) check("odd_first_yield", { ...asked, clean }, { value: yieldOf((x) => oddFirst(b, dates, x).all, clean.add(o.accrued), y), within: HAIR });
  if (issued === start(-n - 1)) {
    // A first period of the usual length: the same as any bond.
    const [a, c] = [ask("odd_first_price", { ...asked, percent: y, round: "8" }), ask("bond_price", { ...b.asked, settle, percent: y, round: "8" })];
    t.holds("odd_first_price", asked, a.ok && c.ok && Q(a.value).eq(c.value), `${a.value ?? a.error}, and bond_price gives ${c.value ?? c.error}`);
  }
  // Last: the maturity lies up to three periods after the last normal coupon.
  const last = (() => { const d = dayText(day(b.maturity) - t.pick(3, Math.round(1095 / b.m))), [yy, mm] = parts(d); return b.end === "last" ? dayText(Date.UTC(yy, mm - 1, length(yy, mm)) / 864e5) : d; })();
  if (last >= dayText(day(b.maturity) - 1)) continue;
  const when = { last, settle: t.chance(15) ? last : dayText(t.pick(day(last), day(b.maturity) - 1)) }, e = oddLast(b, when, y), askedLast = { ...b.asked, settle: when.settle, last_coupon: last };
  if (e.p.sign <= 0) { t.refuses("odd_last_yield", { ...askedLast, clean: "99" }); continue; }
  check("odd_last_price", { ...askedLast, percent: y, round }, { value: money(e.all.sub(e.accrued), round), exact: exact(round), within: HAIR, steps: { "last payment": e.end, ...e.lines, "with interest": e.all } });
  const quoted = e.all.sub(e.accrued).round(4), dirty = quoted.add(e.accrued);
  check("odd_last_yield", { ...askedLast, clean: quoted }, { value: (b.part === "compound" ? R.pow(div(e.end, dirty), Q(1).div(e.p)).sub(1) : e.end.div(dirty).sub(1).div(e.p)).mul(100 * b.m), within: e.p.lt("0.05") ? Q(1n, 10n ** 11n) : HAIR });
}
{
  const good = { bond: "indian", maturity: "2036-03-01", coupon: "7", settle: "2026-02-01", issued: "2026-01-10", first_coupon: "2026-09-01" };
  for (const [name, x] of [["odd_first_price", { percent: "7" }], ["odd_first_yield", { clean: "100" }]]) {
    t.refuses(name, { ...good, ...x, first_coupon: "2026-09-02" }, /coupon/);
    t.refuses(name, { ...good, ...x, settle: "2026-01-09" }, /issue/);
    t.refuses(name, { ...good, ...x, settle: "2026-09-01" }, /coupon/);
    t.refuses(name, { ...good, ...x, first_coupon: "2036-03-01" }, /coupon|maturity/);
  }
  t.refuses("odd_first_yield", { ...good, clean: "0" });
  const last = { bond: "indian", maturity: "2026-09-10", coupon: "7", settle: "2026-02-01", last_coupon: "2026-01-10" };
  for (const [name, x] of [["odd_last_price", { percent: "7" }], ["odd_last_yield", { clean: "100" }]]) {
    t.refuses(name, { ...last, ...x, settle: "2026-01-09" }, /coupon/);
    t.refuses(name, { ...last, ...x, settle: "2026-09-10" }, /maturity/);
    t.refuses(name, { ...last, ...x, bond: "own" });
  }
}

// Coupons of a week or a fortnight are not there for bonds.
for (const every of ["week", "fortnight"]) t.refuses("odd_first_price", { bond: "own", every, days: "actual", part_period: "end", maturity: "2036-03-01", coupon: "7", settle: "2035-02-01", issued: "2035-01-10", first_coupon: "2035-03-04", percent: "7" }, /every month/);
// The short names of spreadsheets ask the same question.
for (const [short, name] of Object.entries({ accrintm: "interest_at_maturity", pricemat: "price_at_maturity", yieldmat: "yield_at_maturity", oddfprice: "odd_first_price", oddfyield: "odd_first_yield", oddlprice: "odd_last_price", oddlyield: "odd_last_yield", tbilleq: "bill_bond_yield", received: "received_at_maturity", intrate: "invested_rate", ytc: "yield_to_call", ytw: "yield_to_worst", dv01: "basis_point_value", pvbp: "basis_point_value" })) {
  const known = catalogue().find((f) => f.name === name), a = ask(short, known.example), b = ask(name, known.example);
  t.holds(name, known.example, a.ok && b.ok && a.value === b.value, `${short} gives ${a.value ?? a.error}, and ${name} gives ${b.value ?? b.error}`);
}

// Bonds that can be called ------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 170; i++) {
  const b = someBond(t.one([undefined, "half-year", "year"])), settle = settleBefore(b, 40), y = someYield(), at = place(b, settle), accrued = accruedOf(b, at.gone), round = ROUNDS[i % ROUNDS.length];
  if (at.n === 1 && at.gone.eq(1)) continue;
  const clean = worth(b, at, y).sub(accrued).round(3);
  if (!clean.gt(1)) continue;
  const numbers = at.n > 1 ? [...new Set(t.list(1, 4, () => t.pick(1, at.n - 1)))].sort((x, z) => z - x) : [], dateOf = (k) => shift(b.maturity, b.every, -k, b.end);
  const ends = numbers.map((k) => ({ k, date: dateOf(k), back: Q(t.one(["100", t.decimal(95, 115, 2)])) })).concat([{ k: 0, date: b.maturity, back: Q(100) }]);
  for (const e of ends) { e.at = { n: at.n - e.k, gone: at.gone }; e.dead = e.at.n === 1 && at.gone.eq(1); }
  if (ends.some((e) => e.dead)) continue;
  const yieldTo = (e) => yieldOf((x) => worth(b, e.at, x, e.back), clean.add(accrued), e.k && e.at.n < 4 ? e.back.sub(clean).div(e.at.n).mul(b.m).add(b.coupon).max(-60 * b.m).min(300) : y);
  let yields;
  try { yields = ends.map(yieldTo); } catch { continue; }
  if (yields.some((x) => !x.gt(-90 * b.m) || x.gt(900))) continue;
  const e = t.one(ends.map((_, k) => k));
  check("yield_to_call", { ...b.asked, settle, clean, called: ends[e].date, call_price: ends[e].back }, { value: yields[e], within: HAIR });
  if (ends.length === 1) { const same = ask("bond_yield", { ...b.asked, settle, clean }); t.holds("yield_to_call", { ...b.asked, settle, clean }, same.ok && Q(same.value).sub(yields[0]).abs().cmp(HAIR) < 0, `bond_yield gives ${same.value}`); continue; }
  const calls = ends.slice(0, -1).map((x) => `${x.date}=${x.back.text()}`), cells = {};
  ends.forEach((x, k) => Object.assign(cells, { [`Yields / ${x.date} / yield`]: yields[k], [`Yields / ${x.date} / paid back`]: x.back }));
  if (t.chance(30)) calls.reverse();
  check("yield_to_worst", { ...b.asked, settle, clean, calls: calls.join(";") }, { value: yields.reduce((a, x) => a.min(x)), cells, within: HAIR,
    test: (r) => { const dates = r.answer.tables[0].rows.map((x) => x[0]); return dates.join() === [...dates].sort().join() ? "" : "the dates are not in order"; } });
  const wanted = someYield(), prices = ends.map((x) => money(worth(b, x.at, wanted, x.back).sub(accrued), round)), cellsOf = {};
  ends.forEach((x, k) => Object.assign(cellsOf, { [`Prices / ${x.date} / price`]: prices[k], [`Prices / ${x.date} / paid back`]: x.back }));
  const asked = { ...b.asked, settle, percent: wanted, calls: calls.join(";"), round }, reply = check("callable_price", asked, { value: prices.reduce((a, x) => a.min(x)), exact: exact(round), cells: cellsOf });
  if (reply && i % 3 === 0 && round === "6") {
    const worst = ask("yield_to_worst", { ...asked, percent: undefined, round: undefined, clean: reply.value });
    t.holds("callable_price", asked, worst.ok && Q(worst.value).sub(wanted).abs().cmp("0.001") < 0, `at this price the lowest yield is ${worst.value ?? worst.error}`);
  }
}
{
  const good = { bond: "indian", maturity: "2036-03-01", coupon: "7", settle: "2026-02-01" };
  t.refuses("yield_to_call", { ...good, clean: "100", called: "2030-03-02", call_price: "101" }, /coupon/);
  t.refuses("yield_to_call", { ...good, clean: "100", called: "2025-09-01", call_price: "101" }, /after|settle/);
  t.refuses("yield_to_call", { ...good, clean: "100", called: "2030-03-01", call_price: "0" }, /above 0/);
  t.refuses("yield_to_call", { ...good, clean: "0", called: "2030-03-01", call_price: "100" });
  for (const [name, x] of [["yield_to_worst", { clean: "100" }], ["callable_price", { percent: "7" }]]) {
    t.refuses(name, { ...good, ...x, calls: "" }, /./);
    t.refuses(name, { ...good, ...x, calls: "2030-03-01=101;2030-03-01=102" }, /twice|once/);
    t.refuses(name, { ...good, ...x, calls: "2030-03-04=101" }, /coupon/);
    t.refuses(name, { ...good, ...x, calls: "2036-03-01=101" }, /maturity/);
    t.refuses(name, { ...good, ...x, calls: "2030-03-01=-1" }, /above 0/);
  }
}

// Linked to prices ----------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const b = someBond(), settle = settleBefore(b, 50), at = place(b, settle), y = Q(t.decimal(-1, 6, 3)), accrued = accruedOf(b, at.gone), all = worth(b, at, y), round = ROUNDS[i % ROUNDS.length];
  const index_begin = Q(t.decimal(50, 400, 3)), index_now = index_begin.mul(t.decimal("0.9", "2.5", 3)).round(5), ratio_round = t.one([undefined, "5", "none", "3 down"]), ratio = money(index_now.div(index_begin), ratio_round ?? "none");
  const real = all.sub(accrued);
  check("inflation_bond", { ...b.asked, settle, percent: y, index_begin, index_now, round, ratio_round }, { value: money(all.mul(ratio), round), exact: exact(round), within: HAIR,
    steps: { "index ratio": index_now.div(index_begin), ...(ratio_round && ratio_round !== "none" ? { "index ratio rounded": ratio } : {}), "real price": real, ...accruedLines(b, at.gone), "quoted price with inflation": real.mul(ratio), "face value now": ratio.mul(100), "next coupon now": b.coupon.div(b.m).mul(ratio) } });
}
t.refuses("inflation_bond", { bond: "indian", maturity: "2036-03-01", coupon: "7", settle: "2026-02-01", percent: "1", index_begin: "0", index_now: "5" }, /index/);
t.refuses("inflation_bond", { bond: "indian", maturity: "2036-03-01", coupon: "7", settle: "2026-02-01", percent: "1", index_begin: "5", index_now: "-5" }, /index/);
t.refuses("inflation_bond", { bond: "indian", maturity: "2036-03-01", coupon: "7", settle: "2036-03-01", percent: "1", index_begin: "5", index_now: "5" }, /maturity/);

// Durations --------------------------------------------------------------------------------------------------------------------------------------------------
const COMPOUNDING = ["year", "half-year", "quarter", "month", "continuous"];
const discount = (percent, years, compounding) => (compounding === "continuous" ? R.exp(Q(percent).mul(years).div(-100)) : R.pow(Q(percent).div(100 * A_YEAR[compounding]).add(1), Q(years).mul(-A_YEAR[compounding])));
const step = (percent, compounding) => (compounding === "continuous" ? Q(1) : Q(percent).div(100 * A_YEAR[compounding]).add(1));
/** The modified duration and the convexity of a price, from three prices very near to each other. */
function slopes(price, percent) {
  const [low, mid, high] = [-1, 0, 1].map((k) => price(Q(percent).add(TINY.mul(100 * k))));
  return { price: mid, modified: low.sub(high).div(mid.mul(TINY).mul(2)), convexity: low.add(high).sub(mid.mul(2)).div(mid.mul(TINY).mul(TINY)) };
}
const DERIVED = Q(1n, 10n ** 13n);
for (let i = 0; i < 170; i++) {
  const compounding = t.one([undefined, ...COMPOUNDING]), how = compounding ?? "year", percent = Q(t.one(["0", "8", t.decimal(-2, 20, 3)])), flows = t.list(1, 15, () => [Q(t.decimal(0, t.one([5, 40]), 2)), Q(t.decimal(1, 5000, 2)).max(1)]);
  const all = (y) => R.trim(sum(flows.map(([at, a]) => mul(a, discount(y, at, how))))), s = slopes(all, percent), macaulay = s.modified.mul(step(percent, how)), cells = {};
  for (const [at, a] of flows) if (flows.filter(([z]) => z.eq(at)).length === 1) { const w = mul(a, discount(percent, at, how)); Object.assign(cells, { [`Payments / ${at.text()} / worth today`]: w, [`Payments / ${at.text()} / share`]: w.div(s.price).mul(100) }); }
  check("duration_of_flows", { flows: flows.map(([at, a]) => `${at.text()}=${a.text()}`).join(";"), percent, compounding }, { value: macaulay, within: DERIVED, cells, steps: { "worth today": s.price, "modified duration": s.modified, convexity: s.convexity } });
}
t.refuses("duration_of_flows", { flows: "", percent: "5" });
t.refuses("duration_of_flows", { flows: "1=5;101=5", percent: "5" }, /100/);
t.refuses("duration_of_flows", { flows: "1=5;2=-5.25", percent: "5" });
for (let i = 0; i < 160; i++) {
  const amount = Q(t.decimal(1, t.one([1000, 1e8]), 2)).max("0.01"), duration = Q(t.decimal(0, 25, 4)), points = t.one([undefined, "0.01", "1", "-0.5"]), round = t.one([undefined, "2", "0 up", "4 half even"]), loss = amount.percent(duration.mul(points ?? "0.01"));
  check("basis_point_value", { amount, duration, points, round }, { value: money(loss, round ?? "none"), exact: round !== undefined, steps: { "money duration": amount.mul(duration) } });

  const convexity = Q(t.chance(15) ? 0 : t.decimal(-50, 400, 3)), move = Q(t.decimal(-3, 3, 3)), price = t.chance(60) ? Q(t.decimal(10, 200, 3)) : undefined;
  const change = move.mul(convexity.mul(move).div(200).sub(duration)), after = Q(price ?? 100).mul(change.div(100).add(1));
  check("bond_price_change", { duration, convexity, points: move, price }, { value: change, steps: { "from duration": duration.mul(move).neg(), "from convexity": convexity.mul(move).mul(move).div(200), change, "new price": after } });

  const now = Q(t.decimal(20, 200, 3)), down = now.mul(t.decimal("0.95", "1.3", 3)), up = now.mul(t.decimal("0.7", "1.05", 3)), by = Q(t.decimal("0.01", 2, 2)).max("0.01"), h = by.div(100);
  check("effective_duration", { price: now, price_down: down, price_up: up, points: by }, { value: down.sub(up).div(now.mul(h).mul(2)), steps: { "effective convexity": down.add(up).sub(now.mul(2)).div(now.mul(h).mul(h)) } });
}
// The three prices of a bond without a right to call it: the modified duration comes out, nearly.
{
  const flows = "1=5;2=5;3=105", one = ask("duration_of_flows", { flows, percent: "6" }), prices = ["6", "5.99", "6.01"].map((y) => sum([1, 2, 3].map((n) => Q(n === 3 ? 105 : 5).div(Q(y).div(100).add(1).pow(n)))).round(18));
  const two = ask("effective_duration", { price: prices[0], price_down: prices[1], price_up: prices[2], points: "0.01" }), line = one.ok && one.answer.steps.find((s) => s.name === "modified duration");
  t.holds("effective_duration", { flows }, two.ok && line && Q(two.value).sub(line.value).abs().cmp("0.000001") < 0, `${two.value}, and the modified duration is ${line?.value}`);
}
for (const bad of [{ price: "0" }, { price_down: "0" }, { points: "0" }, { points: "-1" }]) t.refuses("effective_duration", { price: "100", price_down: "101", price_up: "99", points: "1", ...bad }, /above 0/);
t.refuses("basis_point_value", { amount: "0", duration: "5" }, /amount/);
t.refuses("bond_price_change", { duration: "5", convexity: "5", points: "1", price: "0" }, /price/);
for (let i = 0; i < 130; i++) {
  const all = t.chance(60), bonds = t.list(1, 10, (k) => ({ name: `Bond ${k + 1}`, amount: Q(k && t.chance(10) ? "0" : t.decimal(1, 1e6, 2)).max(k ? 0 : 1), duration: Q(t.decimal(0, 25, 3)), convexity: all || t.chance(50) ? Q(t.decimal(0, 400, 2)) : undefined })), total = sum(bonds.map((b) => b.amount)), cells = { "Bonds / total / amount": total };
  const weighted = (key) => sum(bonds.map((b) => b.amount.mul(b[key]))).div(total);
  for (const b of bonds) Object.assign(cells, { [`Bonds / ${b.name} / share`]: b.amount.div(total).mul(100), [`Bonds / ${b.name} / part`]: b.amount.mul(b.duration).div(total) });
  cells["Bonds / total / part"] = weighted("duration"); cells["Bonds / total / share"] = Q(100);
  const full = bonds.every((b) => b.convexity);
  check("portfolio_duration", { bonds: bonds.map((b) => [b.name, b.amount.text(), b.duration.text(), ...(b.convexity ? [b.convexity.text()] : [])].join("=")).join(";") }, { value: weighted("duration"), cells, steps: { amount: total, ...(full ? { convexity: weighted("convexity") } : {}) },
    test: (r) => (!full && r.answer.steps.some((s) => s.name === "convexity") ? "a convexity, and one is not known" : "") });
}
t.refuses("portfolio_duration", { bonds: "a=1=2;a=2=3" }, /twice|once/);
t.refuses("portfolio_duration", { bonds: "a=0=2;b=0=3" }, /0/);
t.refuses("portfolio_duration", { bonds: "a=-1=2;b=5=3" }, /0/);
t.refuses("portfolio_duration", { bonds: "" });

// Other kinds of bonds --------------------------------------------------------------------------------------------------------------------------------------------
const every = () => t.one([undefined, "month", "quarter", "half-year", "year"]);
const rows = (n, f) => Array.from({ length: n }, (_, k) => f(k + 1));
/** 1 / (1 + percent / 100 / m)^k for k = 0 to n. */
function factors(percent, m, n) { const v = div(1, Q(percent).div(100 * m).add(1)), out = [Q(1)]; for (let k = 0; k < n; k++) out.push(mul(out[k], v)); return out; }
for (let i = 0; i < 160; i++) {
  const round = ROUNDS[i % ROUNDS.length], amount = Q(t.decimal(1, t.one([1000, 1e6, 1e10]), 2)).max(1), percent = Q(t.one(["0", "7", t.decimal(-1, 20, 3)])), years = Q(t.one(["0.5", "10", "30", t.decimal("0.01", 50, 2)])).max("0.01"), compounding = t.one([undefined, ...COMPOUNDING]), how = compounding ?? "half-year";
  const zero = (y) => mul(amount, discount(y, years, how)), price = zero(percent);
  check("zero_coupon", { amount, percent, years, compounding, round }, { value: money(price, round), exact: exact(round), within: HAIR, steps: { "modified duration": slopes(zero, percent).modified },
    test: (r) => { const s = r.answer.steps.find((x) => x.name === "gain until the end"); return s && (Q(s.value).sub(amount.sub(money(price, round))).abs().cmp("0.000000001") <= 0 || Q(s.value).sub(amount.sub(price)).abs().cmp("0.000000001") <= 0) ? "" : `gain until the end: ${s?.value}`; } });

  const way = every(), m = A_YEAR[way ?? "half-year"], coupon = Q(t.chance(10) ? 0 : t.decimal(0, 15, 3)), y = Q(t.one(["0", "7", t.decimal(-1, 20, 3)]));
  const list = t.list(1, 24, () => Q(t.chance(30) ? "0" : t.decimal(0, 50000, 2))); list.push(Q(t.decimal(1, 50000, 2)).max(1));
  const f = factors(y, m, list.length), face = sum(list), cells = {}; let owed = face, worthAll = Q(0);
  list.forEach((p, k) => {
    const interest = owed.mul(coupon).div(100 * m), pay = interest.add(p), w = mul(pay, f[k + 1]), row = `Payments / ${k + 1}`;
    Object.assign(cells, { [`${row} / owed`]: owed, [`${row} / interest`]: interest, [`${row} / part`]: p, [`${row} / payment`]: pay, [`${row} / worth today`]: w });
    worthAll = worthAll.add(w); owed = owed.sub(p);
  });
  check("amortising_bond", { parts: list.map((p) => p.text()).join(" "), coupon, percent: y, every: way, round }, { value: money(worthAll, round), exact: exact(round), within: HAIR, cells, steps: { "average life": sum(list.map((p, k) => p.mul(k + 1))).div(face).div(m) } });

  const reference = Q(t.decimal(0, 12, 3)), margin = Q(t.decimal(-1, 4, 2)), wanted = t.chance(20) ? margin : Q(t.decimal(0, 5, 2)), count = t.pick(1, 60), next = t.chance(40) ? Q(t.decimal(0, 14, 3)) : undefined, d = factors(reference.add(wanted), m, count), pays = reference.add(margin).div(m);
  const note = sum(rows(count, (k) => mul((k === 1 && next ? next.div(m) : pays).add(k === count ? 100 : 0), d[k])));
  check("floating_note", { reference, margin, wanted_margin: wanted, count, every: way, next_percent: next, round }, { value: money(note, round), exact: exact(round), within: HAIR, steps: { "rate per period": reference.add(wanted).div(m), ...(next ? {} : { coupon: pays }) } });

  const c = Q(t.decimal(0, 15, 3)), z = Q(t.decimal("0.1", 20, 3)).max("0.1"), forever = amount.mul(c).div(z);
  check("perpetual_bond", { amount, coupon: c, percent: z, round }, { value: money(forever, round), exact: exact(round), steps: { "interest a year": amount.percent(c), "modified duration": slopes((x) => R.trim(Q(100).div(x)), z).modified }, within: HAIR });
  const term = t.chance(65) ? t.pick(1, t.one([10, 60, 200])) : undefined, back = term && t.chance(50) ? amount.mul(t.decimal("0.9", "1.3", 2)).round(2) : undefined, D = amount.percent(c), v = term && factors(z, 1, term);
  const share = term ? sum(rows(term, (k) => mul(D, v[k]))).add(mul(back ?? amount, v[term])) : D.div(z).mul(100);
  check("preference_share", { amount, dividend_percent: c, percent: z, years: term, paid_back: back, round }, { value: money(share, round), exact: exact(round), within: HAIR });
}
{
  const zero = { amount: "100", percent: "5", years: "3" };
  t.refuses("zero_coupon", { ...zero, amount: "0" }, /amount/); t.refuses("zero_coupon", { ...zero, years: "0" }, /years/); t.refuses("zero_coupon", { ...zero, years: "101" }, /100/); t.refuses("zero_coupon", { ...zero, percent: "-200" });
  t.refuses("amortising_bond", { parts: "5 0", coupon: "5", percent: "5" }, /last/); t.refuses("amortising_bond", { parts: "-5 10", coupon: "5", percent: "5" }, /below 0|0 or more/); t.refuses("amortising_bond", { parts: "", coupon: "5", percent: "5" });
  t.refuses("floating_note", { reference: "5", margin: "1", wanted_margin: "1", count: "0" }, /coupons|count/); t.refuses("floating_note", { reference: "5", margin: "1", wanted_margin: "1", count: "1201" }, /1200/);
  t.refuses("perpetual_bond", { amount: "100", coupon: "5", percent: "0" }, /above 0/); t.refuses("perpetual_bond", { amount: "0", coupon: "5", percent: "5" }, /amount/);
  const pref = { amount: "100", dividend_percent: "5", percent: "6" };
  t.refuses("preference_share", { ...pref, percent: "0" }, /above 0/); t.refuses("preference_share", { ...pref, years: "0" }, /years/); t.refuses("preference_share", { ...pref, years: "201" }, /200/); t.refuses("preference_share", { ...pref, paid_back: "105" }, /years/);
}

// In the books -----------------------------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const round = t.one([undefined, "2", "0", "2 half even", "none"]), how = round ?? "2", amount = Q(t.one(["1000", "1000000", t.decimal(1000, 1e8, 2)])), coupon = Q(t.chance(10) ? 0 : t.decimal(0, 14, 3)), percent = t.chance(10) ? coupon : Q(t.decimal(0, 15, 3)), count = t.pick(1, 30), after = t.one([0, count, t.pick(0, count)]), way = t.one([undefined, "effective", "straight"]), often = every(), m = A_YEAR[often ?? "half-year"];
  const pays = money(amount.mul(coupon).div(100 * m), how), v = factors(percent, m, count), exactPay = amount.mul(coupon).div(100 * m), left = (k) => R.trim(sum(rows(count - k, (j) => mul(exactPay, v[j]))).add(mul(amount, v[count - k])));
  const first = money(left(0), how), cells = {}, each = money(amount.sub(first).div(count), how); let book = first; const books = [first];
  for (let k = 1; k <= count; k++) {
    let interest = way === "straight" ? pays.add(each) : money(mul(book, percent).div(100 * m), how);
    if (k === count) interest = amount.sub(book).add(pays);
    const next = book.add(interest).sub(pays), row = `Book value / ${k}`;
    Object.assign(cells, { [`${row} / before`]: book, [`${row} / interest`]: interest, [`${row} / coupon`]: pays, [`${row} / change`]: interest.sub(pays), [`${row} / after`]: next });
    books.push(book = next);
  }
  if (how === "none" && way !== "straight") books.forEach((b, k) => { if (b.sub(left(k)).abs().cmp(HAIR) > 0) throw new Error("the rows do not agree with the payments that are left"); });
  check("bond_book_value", { amount, coupon, percent, count, after, way, every: often, round }, { value: books[after], exact: exact(how), within: HAIR, cells, steps: { "first book value": first, coupon: pays } });
}
{
  const good = { amount: "1000", coupon: "5", percent: "6", count: "10", after: "2" };
  t.refuses("bond_book_value", { ...good, after: "11" }, /after|10/); t.refuses("bond_book_value", { ...good, after: "-1" }); t.refuses("bond_book_value", { ...good, count: "601" }, /600/); t.refuses("bond_book_value", { ...good, count: "0" }); t.refuses("bond_book_value", { ...good, amount: "0" }, /amount/);
}

// What was earned --------------------------------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 170; i++) {
  const price = Q(t.decimal(50, 140, 3)), coupon = Q(t.chance(10) ? 0 : t.decimal(0, 14, 3)), reinvest = Q(t.one(["0", "6", t.decimal(0, 14, 3)])), sold = Q(t.one(["100", t.decimal(40, 140, 3)])), count = t.one([1, t.pick(1, 20), t.pick(1, 120)]), often = every(), m = A_YEAR[often ?? "half-year"], round = ROUNDS[i % ROUNDS.length];
  const pays = coupon.div(m), g = reinvest.div(100 * m).add(1); let account = Q(0);
  for (let k = 0; k < count; k++) account = mul(account, g).add(pays);
  const end = account.add(sold), rate = R.pow(div(end, price), Q(1n, BigInt(count))).sub(1);
  const asked = { price, coupon, reinvest_percent: reinvest, sold, count, every: often };
  check("bond_total_return", asked, { value: rate.mul(100 * m), within: HAIR, steps: { "coupons at the end": account, "money at the end": end, ...(m > 1 ? { "once a year": R.trim(rate.add(1).pow(m)).sub(1).mul(100) } : {}) } });
  const money3 = { coupons: money(pays.mul(count), round), "interest on coupons": money(account.sub(pays.mul(count)), round), price: money(sold.sub(price), round) }, gain = sum(Object.values(money3)), cells = { "Sources / total / money": gain };
  for (const [name, x] of Object.entries(money3)) { cells[`Sources / ${name} / money`] = x; cells[`Sources / ${name} / share`] = gain.gt(0) ? x.div(gain).mul(100) : ""; }
  check("bond_return_sources", { ...asked, round }, { value: gain, exact: exact(round), cells, within: HAIR });
}
for (const name of ["bond_total_return", "bond_return_sources"]) {
  const good = { price: "95", coupon: "8", reinvest_percent: "6", sold: "100", count: "10" };
  t.refuses(name, { ...good, price: "0" }, /price/); t.refuses(name, { ...good, count: "0" }, /count|coupons/); t.refuses(name, { ...good, count: "1201" }, /1200/); t.refuses(name, { ...good, coupon: "-1" }, /coupon/);
}
for (let i = 0; i < 170; i++) {
  const b = someBond(), settle = settleBefore(b, 30), sold_on = t.chance(20) ? b.maturity : dayText(t.pick(day(settle) + 1, day(b.maturity))), a = place(b, settle), e = place(b, sold_on);
  const ends = sold_on === b.maturity, then = ends ? Q(0) : accruedOf(b, e.gone), clean = Q(t.decimal(70, 130, 3)), sold_clean = ends && t.chance(70) ? Q(100) : Q(t.decimal(70, 130, 3));
  let count = 0; for (let k = 0; shift(b.maturity, b.every, -k, b.end) > settle; k++) if (shift(b.maturity, b.every, -k, b.end) <= sold_on) count += 1;
  const paid = clean.add(accruedOf(b, a.gone)), coupons = b.coupon.div(b.m).mul(count), got = sold_clean.add(then).add(coupons), rate = got.div(paid).sub(1).mul(100);
  check("bond_holding_return", { ...b.asked, settle, clean, sold_on, sold_clean }, { value: rate, within: HAIR, steps: { paid, coupons, received: got, "return a year": rate.mul(365).div(day(sold_on) - day(settle)) } });
}
{
  const good = { bond: "indian", maturity: "2036-03-01", coupon: "7", settle: "2026-02-01", clean: "100", sold_on: "2027-02-01", sold_clean: "101" };
  t.refuses("bond_holding_return", { ...good, sold_on: "2026-02-01" }, /after|later/); t.refuses("bond_holding_return", { ...good, sold_on: "2036-03-02" }, /maturity/); t.refuses("bond_holding_return", { ...good, clean: "-5" });
}

// Convertible bonds, and calling back an own bond -----------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const amount = Q(t.one(["1000", "100", t.decimal(100, 100000, 2)])), coupon = Q(t.chance(10) ? 0 : t.decimal(0, 9, 3)), percent = Q(t.decimal(0, 14, 3)), count = t.pick(1, 60), often = every(), m = A_YEAR[often ?? "half-year"], shares = Q(t.decimal(1, 100, 3)).max(1), share_price = amount.div(shares).mul(t.decimal("0.4", "1.6", 2)).round(2).max("0.01"), price = amount.mul(t.decimal("0.8", "1.5", 3)).round(2), round = t.one([undefined, "2", "0", "3 down", "6"]), dividend = t.chance(60) ? Q(t.decimal(0, 3, 2)) : undefined;
  const v = factors(percent, m, count), pays = amount.mul(coupon).div(100 * m), straight = money(sum(rows(count, (k) => mul(pays.add(k === count ? amount : 0), v[k]))), round), changed = money(shares.mul(share_price), round);
  const over = (x) => price.sub(x).div(x).mul(100), more = dividend && amount.percent(coupon).sub(shares.mul(dividend));
  if (!straight.sign || !changed.sign) continue;
  check("convertible_bond", { amount, coupon, percent, count, shares, share_price, price, dividend, every: often, round }, { value: straight.max(changed), exact: true,
    steps: { "bond value": straight, "conversion value": changed, "least value": straight.max(changed), "conversion price": amount.div(shares), "price paid for a share": price.div(shares), "premium over conversion value": over(changed), "premium over bond value": over(straight), ...(more?.gt(0) ? { "years to earn the premium back": price.sub(changed).div(more) } : {}) },
    test: (r) => (!more?.gt(0) && r.answer.steps.some((s) => s.name === "years to earn the premium back" && /^-?\d/.test(s.shown)) ? "the premium is never earned back" : "") });
}
{
  const good = { amount: "1000", coupon: "5", percent: "8", count: "20", shares: "25", share_price: "36", price: "1050" };
  for (const bad of ["amount", "shares", "share_price", "price", "count"]) t.refuses("convertible_bond", { ...good, [bad]: "0" }, /above 0|from 1/);
}
for (let i = 0; i < 160; i++) {
  const amount = Q(t.one(["60000000", t.decimal(1000, 1e9, 2)])), old_percent = Q(t.decimal(2, 16, 3)), new_percent = Q(t.decimal(1, 14, 3)).max("0.5"), years = t.pick(1, 40), or = (x) => (t.chance(75) ? Q(x) : undefined), premium_percent = or(t.decimal(0, 12, 2)), new_costs = or(amount.mul(t.decimal(0, "0.06", 3)).round(2)), old_costs = or(amount.mul(t.decimal(0, "0.05", 3)).round(2)), tax_percent = or(t.one(["0", "40", t.decimal(0, 50, 2)])), overlap_months = or(t.one(["0", "1", "1.5", "3"])), round = ROUNDS[i % ROUNDS.length], zero = (x) => x ?? Q(0);
  const keep = Q(1).sub(zero(tax_percent).div(100)), tax = zero(tax_percent).div(100), yearOld = amount.percent(old_percent), yearNew = amount.percent(new_percent);
  const paid = amount.percent(zero(premium_percent)).mul(keep).add(zero(new_costs)).add(yearOld.div(12).mul(zero(overlap_months)).mul(keep)).sub(zero(old_costs).mul(tax));
  // What the company pays in a year with the old bond and with the new one, after tax.
  const withOld = yearOld.mul(keep).sub(zero(old_costs).div(years).mul(tax)), withNew = yearNew.mul(keep).sub(zero(new_costs).div(years).mul(tax)), saved = withOld.sub(withNew);
  const v = factors(new_percent.mul(keep), 1, years), savings = R.trim(sum(rows(years, (k) => mul(saved, v[k]))));
  check("refunding", { amount, old_percent, new_percent, years, premium_percent, new_costs, old_costs, tax_percent, overlap_months, round }, { value: money(savings.sub(paid), round), exact: exact(round), within: HAIR, steps: { "paid now": paid, "saved each year": saved, "worth of the savings": savings } });
}
{
  const good = { amount: "1000", old_percent: "9", new_percent: "7", years: "10" };
  for (const [k, x] of [["amount", "0"], ["new_percent", "0"], ["years", "0"], ["years", "101"], ["tax_percent", "100"], ["new_costs", "-1"], ["old_costs", "-1"], ["overlap_months", "-1"]]) t.refuses("refunding", { ...good, [k]: x });
}
t.end();
