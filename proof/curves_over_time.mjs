// Claim: spot, forward and par rates, the price and the spread of payments on a curve, key rates, swaps, forward rate
// agreements, caps, floors, futures, matching of money and debts, and options on currencies, forwards and hedges are right.
//
// How the right values are worked out, with fractions and 60 decimals:
//   curve            a curve is a function here: the time goes in, and the logarithm of what 1 is worth comes out. Every
//                    factor is e^(that logarithm), whatever the compounding is.
//   rates from       the prices of bonds are made from a hidden curve first. Then each rate is searched with the secant
//   prices           method, so that the bond, paid out coupon by coupon, costs its price. At the end all quotes are
//                    priced again with the curve that the library gives.
//   swap             two bonds: one with the fixed coupon, and one that is worth its face value on the next day of payment.
//   caps and floors  each option by Black's formula, and cap less floor must be the swap from the second period on.
//   spread           put back into the price.
//   matching         the bonds are bought, and then all their coupons and ends are added up period by period.
//   immunisation     worth, duration and convexity from their definitions; the two amounts from the two equations.
//   collar, put      the price at the end is held between the strikes, and less what was paid. No option is counted.
//
//   node curves_over_time.mjs             the same cases for everybody
//   node curves_over_time.mjs 7           other cases
//   node curves_over_time.mjs --spoil     changes every 50th reply, and must find all of these
import { proof, ask, Q, R, sum } from "./kit.mjs";

const t = proof("curves_over_time");
/** As t.check; but with exact: true only the value must be right to the last digit, and the cells to 14 digits. */
function check(name, inputs, right) {
  const { cells, test, ...rest } = right;
  return t.check(name, inputs, { ...rest, test: (reply) => (cells && t.judge(reply, { cells, within: right.within, lines: false })) || (test ? test(reply) : "") });
}
const A_YEAR = { month: 12, quarter: 4, "half-year": 2, year: 1 };
const HUNDRED = Q(100), HAIR = Q(1n, 10n ** 12n);
const mul = (a, b) => R.trim(Q(a).mul(b)), div = (a, b) => R.trim(Q(a).div(b));
/** Rounds like the library: the text of `round`, and the noise of 60 digits taken away first. */
const ROUNDS = ["2", "0", "4", "2 half even", "2 up", "2 down", "3 half down", "none", "1 up", "0 half even"];
function money(x, how = "2") {
  if (how === "none") return Q(x);
  const [places, ...way] = how.split(" ");
  return Q(x).round(45).round(Number(places), way.join("-") || "half-up");
}
const exact = (how) => how !== "none";

// A curve ----------------------------------------------------------------------------------------------------------------
/** ln of the growth of 1 in one year at this rate. */
const force = (percent, compounding) => {
  if (compounding === "continuous") return Q(percent).div(100);
  const n = A_YEAR[compounding];
  return R.ln(Q(percent).div(100 * n).add(1)).mul(n);
};
const rateOf = (f, compounding) => {
  if (compounding === "continuous") return R.trim(Q(f).mul(100));
  const n = A_YEAR[compounding];
  return R.exp(Q(f).div(n)).sub(1).mul(100 * n);
};
class Curve {
  constructor(points, compounding, between) {
    this.points = points.map(([y, p]) => [Q(y), Q(p)]).sort((a, b) => a[0].cmp(b[0]));
    Object.assign(this, { compounding, between, known: new Map() });
  }
  rate(time) {
    time = Q(time);
    const at = this.points, k = at.findIndex(([y]) => y.cmp(time) >= 0);
    if (k === 0) return at[0][1];
    if (k < 0) return at.at(-1)[1];
    const [[y0, p0], [y1, p1]] = [at[k - 1], at[k]], part = time.sub(y0).div(y1.sub(y0));
    if (y1.eq(time)) return p1;
    if (this.between === "rates") return R.trim(p0.add(p1.sub(p0).mul(part)));
    const [l0, l1] = [force(p0, this.compounding).mul(y0), force(p1, this.compounding).mul(y1)];
    return rateOf(R.trim(l0.add(l1.sub(l0).mul(part))).div(time), this.compounding);
  }
  /** What 1 is worth today that comes after this time. */
  factor(time, spread = 0) {
    time = Q(time);
    if (time.sign === 0) return Q(1);
    const key = `${time.top}/${time.bottom}/${Q(spread).text(60)}`;
    if (!this.known.has(key)) this.known.set(key, R.exp(R.trim(force(this.rate(time).add(spread), this.compounding).mul(time)).neg()));
    return this.known.get(key);
  }
  text(mixed = false) {
    const rows = this.points.map(([y, p]) => `${y.text()}=${p.text()}`);
    if (mixed) rows.reverse();
    return rows.join(";");
  }
  get asked() { return { curve: this.text(t.chance(20)), compounding: this.compounding, between: this.between }; }
}
/** Different times, as fractions with an end. */
function times(count, top, unit = Q(1n, 4n)) {
  const all = new Set();
  while (all.size < count) all.add(t.pick(1, top));
  return [...all].sort((a, b) => a - b).map((k) => unit.mul(k));
}
function someCurve(low = -2, high = 15, most = 6) {
  const count = t.pick(1, most), step = t.one([1, 2, 3]);
  const at = times(count, 10 * count, t.one([Q("0.25"), Q("0.5"), Q(1), Q("0.1")]));
  let rate = Q(t.decimal(low, high, 3));
  return new Curve(at.map((y) => {
    rate = rate.add(t.decimal(-step, step, 3)).max(low).min(high);
    return [y, rate];
  }), t.one(["year", "half-year", "quarter", "month", "continuous"]), t.one(["rates", "factors"]));
}
/** A number of payments and their years, as a decimal that ends. */
function periods(every, most, least = 1) {
  const m = A_YEAR[every], n = every === "month" ? 3 * t.pick(Math.ceil(least / 3), Math.max(1, Math.floor(most / 3))) : t.pick(least, most);
  return { m, n, years: Q(n).div(m) };
}
const everyOne = () => t.one(["month", "quarter", "half-year", "half-year", "year"]);
/** Exactly between two rates with 8 decimals, such as 7.189474845: the printed formula, with its shorter numbers, can lie a hair on the other side. */
const between8 = (x) => { const y = Q(x).abs().mul(100000000); return y.sub(y.floor()).sub("0.5").abs().cmp("0.00001") < 0; };
/** Where f is 0, with the secant method and 60 decimals. */
function secant(f, a, b) {
  let [x0, x1] = [Q(a), Q(b)], [y0, y1] = [f(x0), f(x1)];
  for (let i = 0; i < 60; i++) {
    if (y1.sign === 0 || y1.sub(y0).sign === 0) return x1;
    const x2 = R.trim(x1.sub(y1.mul(x1.sub(x0)).div(y1.sub(y0))));
    [x0, y0, x1, y1] = [x1, y1, x2, f(x2)];
    if (x1.sub(x0).abs().cmp(Q(1n, 10n ** 45n)) < 0) return x1;
  }
  throw new Error("the search did not end");
}

// Rates between the points, forward rates, par rates -----------------------------------------------------------------------
check("curve_rate", { curve: "1=5;2=6", years: "1.5" }, { value: Q("5.5") });
check("forward_rate", { curve: "1=5;2=6", years_from: "1", years_to: "2" }, { value: Q("1.06").pow(2).div("1.05").sub(1).mul(100) });
check("par_rate", { curve: "1=5", years: "3", every: "year" }, { value: Q(5) });
for (let i = 0; i < 160; i++) {
  const c = someCurve(), on = t.chance(20) ? t.one(c.points)[0] : Q(t.decimal("0.01", t.one([1, 5, 30]), 2)).max("0.01");
  check("curve_rate", { ...c.asked, years: on }, { value: c.rate(on), steps: { factor: c.factor(on) } });

  const from = t.chance(20) ? Q(0) : Q(t.decimal(0, 12, 2)), to = from.add(Q(t.decimal("0.05", 9, 2)).max("0.05"));
  const f = rateOf(div(R.ln(div(c.factor(from), c.factor(to))), to.sub(from)), c.compounding);
  check("forward_rate", { ...c.asked, years_from: from, years_to: to }, { value: f, within: Q(1n, 10n ** 13n) });

  const every = everyOne(), { m, n, years } = periods(every, 24);
  const coupon = Array.from({ length: n }, (_, k) => c.factor(Q(k + 1).div(m)));
  const par = div(Q(1).sub(coupon.at(-1)).mul(100 * m), sum(coupon));
  check("par_rate", { ...c.asked, years, every }, { value: par, lines: !between8(par) });
  if (every === "half-year" && i < 40) {
    // A bond with this coupon costs 100.
    const r = ask("par_rate", { ...c.asked, years, every }).value, flows = coupon.map((_, k) => `${Q(k + 1).div(m).text()}=${Q(r).div(m).add(k + 1 === n ? 100 : 0).text()}`).join(";");
    const back = ask("price_on_curve", { ...c.asked, flows, round: "10" });
    t.holds("par_rate", { ...c.asked, years, every, flows }, back.ok && Q(back.value).eq(100), `a bond with this coupon costs ${back.value ?? back.error}`);
  }
}
// One rate for all times: every forward rate is this rate, and so is the par rate when interest is added as often as it is paid.
for (const every of Object.keys(A_YEAR)) for (const percent of ["0", "4.5", "-1", "12"]) for (const between of ["rates", "factors"]) {
  const c = { curve: `1=${percent};7=${percent}`, compounding: every, between };
  check("forward_rate", { ...c, years_from: "0.5", years_to: "3.25" }, { value: Q(percent) });
  check("par_rate", { ...c, years: "3", every }, { value: Q(percent) });
}
for (const name of ["forward_rate", "par_rate", "curve_rate", "price_on_curve"]) {
  const more = { forward_rate: { years_from: "1", years_to: "2" }, par_rate: { years: "2" }, curve_rate: { years: "2" }, price_on_curve: { flows: "1=5" } }[name];
  t.refuses(name, { curve: "1=5;1=6", ...more }, /twice/);
  t.refuses(name, { curve: "0=5;1=6", ...more }, /above 0/);
  t.refuses(name, { curve: "101=5", ...more }, /100/);
  t.refuses(name, { curve: "1=-100", ...more }, /-100/);
  t.refuses(name, { curve: "", ...more }, /point/);
}
t.refuses("forward_rate", { curve: "1=5", years_from: "2", years_to: "2" }, /later/);
t.refuses("forward_rate", { curve: "1=5", years_from: "-1", years_to: "2" }, /0 or more/);
t.refuses("curve_rate", { curve: "1=5", years: "0" }, /above 0/);
t.refuses("par_rate", { curve: "1=5", years: "1.3" }, /whole number/);
t.refuses("par_rate", { curve: "1=5", years: "0" }, /above 0/);

// Payments on a curve, and the spread ----------------------------------------------------------------------------------------
const someFlows = (signs = true, most = 12) => t.list(1, most, () => [Q(t.chance(8) ? "0" : t.decimal("0.01", 20, 2)), Q(t.decimal(signs && t.chance(25) ? -500 : 0, t.one([10, 1000, 100000]), 2))]);
const flowText = (flows) => flows.map(([y, a]) => `${y.text()}=${a.text()}`).join(";");
const worthOn = (c, flows, spread = 0) => R.trim(sum(flows.map(([y, a]) => mul(a, c.factor(y, spread)))));
check("price_on_curve", { flows: "1=6;2=6;3=106", curve: "1=5;2=6;3=6.5" }, { value: money(Q(6).div("1.05").add(Q(6).div(Q("1.06").pow(2))).add(Q(106).div(Q("1.065").pow(3)))), exact: true });
for (let i = 0; i < 160; i++) {
  const c = someCurve(), flows = someFlows(), spread = t.one([undefined, Q(0), Q(t.decimal(-1, 6, 3))]), round = ROUNDS[i % ROUNDS.length];
  const right = worthOn(c, flows, spread ?? 0), cells = {};
  for (const [y, a] of flows) {
    if (flows.filter(([z]) => z.eq(y)).length > 1) continue;
    const row = y.text();
    cells[`Payments / ${row} / factor`] = c.factor(y, spread ?? 0);
    cells[`Payments / ${row} / worth today`] = mul(a, c.factor(y, spread ?? 0));
    if (y.sign) cells[`Payments / ${row} / rate`] = c.rate(y).add(spread ?? 0);
  }
  check("price_on_curve", { ...c.asked, flows: flowText(flows), spread, round }, { value: money(right, round), exact: exact(round), cells });

  // A spread is hidden, the price is rounded, and the spread of this price is asked for.
  const owed = someFlows(false).concat([[Q(t.decimal(1, 20, 2)), Q(100)]]), hidden = Q(t.decimal(-2, 8, 3));
  const price = worthOn(c, owed, hidden).round(3);
  const start = hidden.add("0.01"), value = secant((s) => worthOn(c, owed, s).sub(price), hidden, start);
  check("curve_spread", { ...c.asked, flows: flowText(owed), price }, { value, within: HAIR });
}
t.refuses("price_on_curve", { flows: "101=5", curve: "1=5" }, /100/);
t.refuses("price_on_curve", { flows: "-1=5", curve: "1=5" }, /0 or more/);
t.refuses("price_on_curve", { flows: "", curve: "1=5" }, /amounts/);
t.refuses("curve_spread", { flows: "1=5;2=-5", price: "3", curve: "1=5" }, /below 0/);
t.refuses("curve_spread", { flows: "0=5", price: "3", curve: "1=5" }, /after today/);
t.refuses("curve_spread", { flows: "1=5", price: "0", curve: "1=5" }, /above 0/);
t.refuses("curve_spread", { flows: "1=100", price: "1", curve: "1=5" }, /spread/);

// One point of the curve moves ------------------------------------------------------------------------------------------------
for (let i = 0; i < 110; i++) {
  const c = someCurve(0, 12, 5), flows = someFlows(false, 8).concat([[Q(t.decimal(1, 15, 1)), Q(100)]]), points = t.one([undefined, "0.01", "0.5", "1"]);
  const step = Q(points ?? "0.01"), price = worthOn(c, flows), cells = {};
  let all = Q(0);
  c.points.forEach(([y], k) => {
    const moved = (by) => new Curve(c.points.map(([z, p], j) => [z, j === k ? p.add(by) : p]), c.compounding, c.between);
    const down = worthOn(moved(step.neg()), flows), up = worthOn(moved(step), flows), d = div(down.sub(up), price.mul(step).div(50));
    cells[`Key rates / ${y.text()} / price when down`] = down; cells[`Key rates / ${y.text()} / price when up`] = up; cells[`Key rates / ${y.text()} / duration`] = d;
    all = all.add(d);
  });
  cells["Key rates / total / duration"] = all;
  check("key_rate_duration", { ...c.asked, flows: flowText(flows), points }, { value: all, cells, within: HAIR });
}
t.refuses("key_rate_duration", { flows: "1=100", curve: "1=5", points: "0" }, /above 0/);
t.refuses("key_rate_duration", { flows: "", curve: "1=5" }, /amounts/);

// Spot rates from market prices -------------------------------------------------------------------------------------------------
check("rate_curve", { quotes: "deposit=1=5;bond=2=6", every: "year" }, { value: R.sqrt(Q(106).div(Q(100).sub(Q(6).div("1.05")))).sub(1).mul(100) });
for (let i = 0; i < 130; i++) {
  const hidden = someCurve(0, 12, 5), every = everyOne(), m = A_YEAR[every], { compounding, between } = hidden;
  const count = t.pick(1, 5), unit = every === "year" ? Q(1) : every === "half-year" ? Q("0.5") : Q("0.25"), at = times(count, t.one([6, 10, 16]), unit);
  const quotes = at.map((y) => {
    const kind = t.one(["bond", "bond", "bond", y.cmp(2) <= 0 ? "deposit" : "bond", "spot"]);
    if (kind === "spot") return { kind, y, percent: hidden.rate(y).round(3) };
    if (kind === "deposit") { const price = t.chance(30) ? Q(t.decimal(97, 101, 2)) : Q(100); return { kind, y, price, percent: div(div(price, hidden.factor(y)).sub(100), y).round(3) }; }
    const n = Number(y.mul(m).text()), f = Array.from({ length: n }, (_, k) => hidden.factor(Q(k + 1).div(m)));
    const par = t.chance(40), percent = par ? div(Q(1).sub(f.at(-1)).mul(100 * m), sum(f)).round(3) : Q(t.decimal(0, 12, 2));
    return { kind, y, n, percent, price: par ? Q(100) : mul(sum(f).div(m), percent).add(f.at(-1).mul(100)).round(4) };
  });
  const points = [];
  for (const q of quotes) {
    if (q.kind === "spot") points.push([q.y, q.percent]);
    else if (q.kind === "deposit") points.push([q.y, rateOf(div(R.ln(div(Q(100).add(q.percent.mul(q.y)), q.price)), q.y), compounding)]);
    else {
      const last = points.at(-1)?.[0] ?? Q(0), fixed = new Curve(points.length ? points : [[1, 0]], compounding, between), dates = Array.from({ length: q.n }, (_, k) => Q(k + 1).div(m));
      const before = sum(dates.filter((d) => d.cmp(last) <= 0).map((d) => fixed.factor(d))), later = dates.filter((d) => d.gt(last));
      const off = (r) => {
        const c = new Curve([...points, [q.y, r]], compounding, between);
        return R.trim(before.add(sum(later.map((d) => c.factor(d)))).mul(q.percent).div(m).add(c.factor(q.y).mul(100)).sub(q.price));
      };
      const near = hidden.rate(q.y);
      points.push([q.y, secant(off, near, near.add("0.01"))]);
    }
  }
  const c = new Curve(points, compounding, between), cells = {};
  points.forEach(([y, p], k) => {
    const from = k ? points[k - 1][0] : Q(0), row = `Curve / ${Q(y).text()}`, n = Q(y).mul(m);
    cells[`${row} / spot`] = p; cells[`${row} / factor`] = c.factor(y);
    cells[`${row} / forward`] = rateOf(div(R.ln(div(c.factor(from), c.factor(y))), Q(y).sub(from)), compounding);
    if (n.bottom === 1n) { const f = Array.from({ length: Number(n.top) }, (_, j) => c.factor(Q(j + 1).div(m))); cells[`${row} / par`] = div(Q(1).sub(f.at(-1)).mul(100 * m), sum(f)); }
    else cells[`${row} / par`] = "";
  });
  const rows = quotes.map((q) => [q.kind, q.y.text(), q.percent.text(), ...(q.kind === "spot" || (q.price.eq(100) && t.chance(50)) ? [] : [q.price.text()])].join("="));
  if (t.chance(25)) rows.reverse();
  const asked = { quotes: rows.join(";"), every, compounding, between }, reply = check("rate_curve", asked, { value: points.at(-1)[1], cells, within: HAIR });
  // Every quote is priced again, with the printed curve.
  if (reply && i < 60) {
    const spots = reply.answer.tables[0].rows.map((r) => `${r[0]}=${r[2]}`).join(";");
    for (const q of quotes.filter((x) => x.kind === "bond")) {
      const flows = Array.from({ length: q.n }, (_, k) => `${Q(k + 1).div(m).text()}=${q.percent.div(m).add(k + 1 === q.n ? 100 : 0).text()}`).join(";");
      const back = ask("price_on_curve", { curve: spots, compounding, between, flows, round: "9" });
      t.holds("rate_curve", asked, back.ok && Q(back.value).eq(q.price), `the bond of ${q.y.text()} years costs ${q.price.text()}, and with the curve ${back.value ?? back.error}`);
    }
  }
}
t.refuses("rate_curve", { quotes: "bond=2=6;spot=2=5" }, /two quotes/);
t.refuses("rate_curve", { quotes: "bond=1.3=6" }, /whole number/);
t.refuses("rate_curve", { quotes: "deposit=0=6" }, /above 0/);
t.refuses("rate_curve", { quotes: "deposit=51=6" }, /50/);
t.refuses("rate_curve", { quotes: "deposit=1=6=0" }, /price/);
t.refuses("rate_curve", { quotes: "note=1=6" }, /deposit|bond|spot/);
t.refuses("rate_curve", { quotes: "" }, /quote/);

// Swaps, forward rate agreements ---------------------------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const c = someCurve(0, 14), every = everyOne(), { m, n, years } = periods(every, 20), amount = Q(t.decimal(1, t.one([1000, 1e6, 1e9]), 2)), percent = Q(t.decimal(-1, 14, 3));
  const side = t.one(["pays_fixed", "gets_fixed"]), known = t.chance(40) ? Q(t.decimal(-1, 14, 3)) : undefined, round = ROUNDS[i % ROUNDS.length];
  const f = Array.from({ length: n }, (_, k) => c.factor(Q(k + 1).div(m))), all = R.trim(sum(f));
  // The bond with a floating rate is worth 1 on the next day of payment, after its coupon. Today it is worth 1 when that coupon is a fair one.
  const noteToday = known ? mul(known.div(100 * m).add(1), f[0]) : Q(1), fixedBond = mul(all, percent.div(100 * m)).add(f.at(-1));
  const gets = mul(amount, fixedBond.sub(noteToday)), worth = side === "gets_fixed" ? gets : gets.neg();
  const fair = div(noteToday.sub(f.at(-1)).mul(100 * m), all), cells = {};
  for (let k = 0; k < n; k++) {
    const row = `Payments / ${Q(k + 1).div(m).text()}`, rate = k === 0 && known ? known : div(k ? f[k - 1] : 1, f[k]).sub(1).mul(100 * m);
    if (Q(k + 1).div(m).text().length > 8) continue;
    const a = amount.mul(percent).div(100 * m), b = mul(amount, rate).div(100 * m);
    Object.assign(cells, { [`${row} / factor`]: f[k], [`${row} / fixed`]: a, [`${row} / forward`]: rate, [`${row} / floating`]: b, [`${row} / worth`]: mul(side === "gets_fixed" ? a.sub(b) : b.sub(a), f[k]) });
  }
  const asked = { ...c.asked, amount, percent, side, years, every, float_percent: known, round };
  check("interest_swap", asked, { value: money(worth, round), exact: exact(round), within: HAIR,
    steps: { "fixed side": mul(amount, fixedBond.sub(f.at(-1))), "floating side": mul(amount, noteToday.sub(f.at(-1))), "fair rate": fair }, cells, lines: !between8(fair) });
  if (i < 50) {
    // With the fair rate it is worth nothing.
    const r = ask("interest_swap", asked), line = r.ok && r.answer.steps.find((s) => s.name === "fair rate"), zero = line && ask("interest_swap", { ...asked, percent: Q(line.value).text(18), round: "4" });
    t.holds("interest_swap", asked, zero?.ok && Q(zero.value).sign === 0, `with the fair rate it is worth ${zero?.value}`);
  }
}
t.refuses("interest_swap", { amount: "0", percent: "5", side: "pays_fixed", years: "1", curve: "1=5" }, /above 0/);
t.refuses("interest_swap", { amount: "1", percent: "5", side: "pays_fixed", years: "1.2", curve: "1=5" }, /whole number/);
t.refuses("interest_swap", { amount: "1", percent: "5", side: "other", years: "1", curve: "1=5" }, /side/);

for (let i = 0; i < 160; i++) {
  const amount = Q(t.decimal(1, t.one([1000, 1e7, 1e10]), 2)), percent = Q(t.decimal(-1, 15, 3)), market = t.chance(10) ? percent : Q(t.decimal(-1, 15, 3)), days = t.one([t.pick(1, 400), 91, 360, 3660]);
  const side = t.one(["buyer", "seller"]), year_days = t.one([undefined, "360", "365"]), round = ROUNDS[i % ROUNDS.length], part = Q(days).div(year_days ?? 360);
  // Money lent at the market rate from the start on grows to what the difference is at the end.
  const end = amount.mul(market.sub(percent)).percent(1).mul(part).mul(side === "buyer" ? 1 : -1), start = end.div(market.div(100).mul(part).add(1));
  check("forward_rate_agreement", { amount, percent, market_percent: market, days, side, year_days, round }, { value: money(start, round), exact: exact(round), steps: { "difference at the end": end } });
}
t.refuses("forward_rate_agreement", { amount: "1", percent: "5", market_percent: "6", days: "0", side: "buyer" }, /days/);
t.refuses("forward_rate_agreement", { amount: "1", percent: "5", market_percent: "6", days: "3661", side: "buyer" }, /3660/);
t.refuses("forward_rate_agreement", { amount: "1", percent: "5", market_percent: "6", days: "90", side: "buyer", year_days: "364" }, /360 or 365/);
t.refuses("forward_rate_agreement", { amount: "0", percent: "5", market_percent: "6", days: "90", side: "buyer" }, /amount/);

// Caps and floors --------------------------------------------------------------------------------------------------------------------
function options(c, m, n, strike, volatility) {
  const out = [];
  for (let k = 1; k < n; k++) {
    const [a, b] = [c.factor(Q(k).div(m)), c.factor(Q(k + 1).div(m))], F = div(a, b).sub(1).mul(m), K = Q(strike).div(100), s = mul(Q(volatility).div(100), R.sqrt(Q(k).div(m)));
    if (F.sign <= 0) return null;
    const d1 = div(R.ln(div(F, K)), s).add(s.div(2)), d2 = d1.sub(s);
    const cap = mul(b, mul(F, R.normal(d1)).sub(mul(K, R.normal(d2)))).div(m), floor = mul(b, mul(K, R.normal(d2.neg())).sub(mul(F, R.normal(d1.neg())))).div(m);
    out.push({ from: Q(k).div(m), to: Q(k + 1).div(m), F: F.mul(100), factor: b, rate_cap: cap, rate_floor: floor });
  }
  return out;
}
for (let i = 0; i < 130; i++) {
  const c = someCurve(2, 12, 4), every = everyOne(), { m, n, years } = periods(every, 12, 2), amount = Q(t.decimal(1, t.one([1000, 1e6, 1e9]), 2)), strike = Q(t.decimal("0.5", 14, 2)).max("0.5"), volatility = Q(t.decimal(1, t.one([30, 80]), 1)).max(1);
  const all = options(c, m, n, strike, volatility);
  // The library keeps 20 decimals, so an option that is worth less than that is worth 0, and "always up" leaves it there.
  const none = all?.some((x) => [x.rate_cap, x.rate_floor].some((y) => y.lt(Q(1n, 10n ** 16n))));
  const round = none && / up/.test(ROUNDS[i % ROUNDS.length]) ? "2" : ROUNDS[i % ROUNDS.length], asked = { ...c.asked, amount, strike, volatility, years, every };
  if (!all) { for (const name of ["rate_cap", "rate_floor"]) t.refuses(name, asked, /above 0/); continue; }
  for (const name of ["rate_cap", "rate_floor"]) {
    const prices = all.map((x) => money(mul(amount, x[name]), round)), cells = {};
    all.forEach((x, k) => {
      if (x.from.text().length > 8) return;
      const row = `Periods / ${x.from.text()}`;
      Object.assign(cells, { [`${row} / forward`]: x.F, [`${row} / factor`]: x.factor, [`${row} / price`]: prices[k] });
      if (x.to.text().length <= 8) cells[`${row} / to`] = x.to;
    });
    check(name, { ...asked, round }, { value: sum(prices), exact: exact(round), cells, within: HAIR });
  }
  if (i < 60) {
    // Cap less floor: the floating side less the strike, from the second period on.
    const [cap, floor] = ["rate_cap", "rate_floor"].map((name) => ask(name, { ...asked, round: "10" }));
    const f = Array.from({ length: n }, (_, k) => c.factor(Q(k + 1).div(m)));
    const swap = mul(amount, f[0].sub(f.at(-1)).sub(mul(strike.div(100 * m), sum(f.slice(1)))));
    t.holds("rate_cap", asked, cap.ok && floor.ok && Q(cap.value).sub(floor.value).sub(swap).abs().cmp(Q(1n, 10n ** 7n)) < 0, `cap ${cap.value} less floor ${floor.value} is not the swap, ${swap.text(10)}`);
  }
}
for (const name of ["rate_cap", "rate_floor"]) {
  const good = { amount: "1000", strike: "5", volatility: "20", years: "2", curve: "1=5" };
  t.refuses(name, { ...good, strike: "0" }, /above 0/);
  t.refuses(name, { ...good, volatility: "0" }, /above 0/);
  t.refuses(name, { ...good, amount: "0" }, /amount/);
  t.refuses(name, { ...good, years: "0.5" }, /2 periods/);
  t.refuses(name, { ...good, curve: "1=9;2=3", every: "year" }, /above 0/);
}

// Futures ------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const amount = Q(t.decimal(1, t.one([1e6, 1e8, 1e10]), 0)).max(1), months = Q(t.one([3, 6, 12, t.pick(1, 24), "4.5"])), side = t.one(["borrow", "lend"]);
  const contract_amount = t.one([undefined, "500000", "1000000", "2000000"]), contract_months = t.one([undefined, "1", "3"]), size = Q(contract_amount ?? 1000000), long = Q(contract_months ?? 3);
  const round = t.one([undefined, "0 up", "0 down", "2", "none"]), then = t.chance(70), now = Q(t.decimal(85, 99, 3)), later = Q(t.decimal(85, 99, 3)), percent = Q(t.decimal(0, 15, 3));
  const contracts = amount.mul(months).div(size.mul(long)), bought = money(contracts, round ?? "0"), steps = {};
  if (then) {
    // Money lent and borrowed through futures: the gain is the change of the rate on what the contracts stand for.
    const kept = round === "none" ? contracts : bought, gain = kept.mul(size).mul(side === "borrow" ? now.sub(later) : later.sub(now)).div(100).mul(long).div(12);
    const interest = amount.percent(percent).mul(months).div(12);
    const end = side === "borrow" ? interest.sub(gain) : interest.add(gain);
    Object.assign(steps, { interest, "gain on futures": gain, "rate in the end": end.div(amount).div(months).mul(1200) });
  }
  check("rate_futures_hedge", { amount, months, side, contract_amount, contract_months, round, ...(then ? { price_now: now, price_then: later, percent_then: percent } : {}) }, { value: bought, exact: round !== "none", steps, within: HAIR });
}
t.refuses("rate_futures_hedge", { amount: "1", months: "3", side: "borrow", price_then: "95" }, /price_now/);
t.refuses("rate_futures_hedge", { amount: "0", months: "3", side: "borrow" }, /amount/);
t.refuses("rate_futures_hedge", { amount: "1", months: "0", side: "borrow" }, /months/);

// Exact matching --------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const every = t.one(["year", "half-year", "quarter", "month", undefined]), m = A_YEAR[every ?? "year"], n = t.pick(1, 15), round = t.one([undefined, "2", "0 up", "4"]);
  const debts = Array.from({ length: n }, (_, k) => Q(k + 1 < n && t.chance(25) ? "0" : t.decimal(1, t.one([1000, 1e6]), 2)).max(k + 1 < n ? 0 : 1));
  const bonds = debts.map((_, k) => ({ name: `Bond ${k + 1}`, price: Q(t.decimal(70, 120, 2)), coupon: Q(t.chance(15) ? "0" : t.decimal(0, 12, 2)), ends: k + 1 }));
  if (t.chance(15)) bonds.push({ name: "Later", price: Q(90), coupon: Q(3), ends: n + t.pick(1, 5) });
  // Face values with exact fractions, from the back; the proof of it is that all payments added up pay all debts.
  const faces = new Map(bonds.map((b) => [b.name, Q(0)]));
  for (let k = n; k >= 1; k--) {
    const got = sum(bonds.filter((b) => b.ends > k).map((b) => faces.get(b.name).percent(b.coupon).div(m))), need = debts[k - 1].sub(got);
    if (need.gt(0)) faces.set(`Bond ${k}`, R.trim(need.div(bonds[k - 1].coupon.div(100 * m).add(1))));
  }
  const unused = bonds.filter((b) => b.ends <= n && faces.get(b.name).sign === 0 && t.chance(50)), offered = bonds.filter((b) => !unused.includes(b));
  if (t.chance(40)) offered.reverse();
  const cells = {}, cost = (b) => money(faces.get(b.name).percent(b.price), round);
  for (const b of offered) Object.assign(cells, { [`Bonds / ${b.name} / face value`]: faces.get(b.name), [`Bonds / ${b.name} / cost`]: cost(b) });
  cells["Bonds / total / cost"] = sum(offered.map(cost));
  for (let k = 1; k <= n; k++) {
    const paid = sum(offered.map((b) => (b.ends < k ? Q(0) : faces.get(b.name).percent(b.coupon).div(m).add(b.ends === k ? faces.get(b.name) : 0))));
    Object.assign(cells, { [`Periods / ${k} / owed`]: debts[k - 1], [`Periods / ${k} / paid by bonds`]: R.trim(paid), [`Periods / ${k} / left over`]: R.trim(paid.sub(debts[k - 1])).round(40) });
  }
  const asked = { debts: debts.map((d) => d.text()).join(" "), bonds: offered.map((b) => [b.name, b.price.text(), b.coupon.text(), b.ends].join("=")).join(";"), every, round };
  check("cash_matching", asked, { value: sum(offered.map(cost)), exact: true, cells });
  const needed = offered.filter((b) => faces.get(b.name).sign > 0);
  if (i < 30) { const gone = t.one(needed); if (offered.length > 1) t.refuses("cash_matching", { ...asked, bonds: offered.filter((b) => b !== gone).map((b) => [b.name, b.price.text(), b.coupon.text(), b.ends].join("=")).join(";") }, new RegExp(`period ${gone.ends} needs`)); }
}
t.refuses("cash_matching", { debts: "10", bonds: "A=99=5=1;B=98=5=1" }, /both end/);
t.refuses("cash_matching", { debts: "10 0", bonds: "A=99=5=1" }, /last debt/);
t.refuses("cash_matching", { debts: "-1 5", bonds: "A=99=5=1" }, /below 0/);
t.refuses("cash_matching", { debts: "5", bonds: "A=0=5=1" }, /price/);

// Immunisation -------------------------------------------------------------------------------------------------------------------------------
const side = (flows, percent, compounding) => {
  const f = force(percent, compounding), worth = flows.map(([y, a]) => mul(a, R.exp(R.trim(f.mul(y)).neg()))), all = sum(worth);
  return { worth, all: R.trim(all), duration: div(sum(flows.map(([y], k) => worth[k].mul(y))), all), convexity: div(sum(flows.map(([y], k) => worth[k].mul(y).mul(y))), all) };
};
const MILLIONTH = Q(1n, 1000000n);
function judge(assets, debts, percent, compounding) {
  const a = side(assets, percent, compounding), d = side(debts, percent, compounding), yes = (x) => (x ? "yes" : "no");
  const less = (x, y) => { const off = x.sub(y).abs(); return off.round(40).sign === 0 || off.lt(y.mul(MILLIONTH)); };
  const worth = less(a.all, d.all), duration = less(a.all.mul(a.duration), d.all.mul(d.duration)), convexity = a.convexity.gt(d.convexity.mul(MILLIONTH.add(1)).round(40));
  const cells = {};
  for (const [name, s] of [["assets", a], ["debts", d]]) Object.assign(cells, { [`Sides / ${name} / worth today`]: s.all, [`Sides / ${name} / duration`]: s.duration, [`Sides / ${name} / convexity`]: s.convexity });
  assets.forEach(([y, x], k) => { if (assets.filter(([z]) => z.eq(y)).length === 1) Object.assign(cells, { [`Assets / ${y.text()} / amount`]: x, [`Assets / ${y.text()} / worth today`]: a.worth[k] }); });
  const oneDay = debts.every(([y]) => y.eq(debts[0][0]));
  Object.assign(cells, { "Tests / worth fits / answer": yes(worth), "Tests / duration fits / answer": yes(duration), "Tests / convexity is larger / answer": yes(convexity), "Tests / Redington / answer": yes(worth && duration && convexity), "Tests / full / answer": yes(worth && duration && oneDay) });
  return { value: a.all, cells, fits: worth && duration, oneDay, within: HAIR };
}
for (let i = 0; i < 170; i++) {
  const compounding = t.one(["year", "half-year", "quarter", "month", "continuous"]), percent = Q(t.decimal(-1, 15, 3));
  const debts = t.list(1, t.one([1, 5]), () => [Q(t.decimal(1, 15, 1)).max(1), Q(t.decimal(1, 10000, 2)).max(1)]);
  const d = side(debts, percent, compounding), f = force(percent, compounding);
  const low = d.duration.sub(t.decimal("0.1", 5, 2)).max("0.05").round(2), high = d.duration.add(t.decimal("0.1", 9, 2)).add("0.02").round(2);
  // worth 1 + worth 2 = W, and years 1 x worth 1 + years 2 x worth 2 = W x duration
  const second = div(d.all.mul(d.duration.sub(low)), high.sub(low)), first = d.all.sub(second);
  const both = [[low, mul(first, R.exp(R.trim(f.mul(low))))], [high, mul(second, R.exp(R.trim(f.mul(high))))]];
  const asked = { debts: flowText(debts), percent, compounding };
  let reply;
  if (i % 3 === 0 && first.gt(0) && second.gt(0)) {
    const right = judge(both, debts, percent, compounding);
    reply = check("immunise", { ...asked, assets: `${low.text()};${high.text()}` }, right);
    // When the rate moves, the assets are still worth at least as much as one debt.
    if (reply && right.oneDay) for (const by of ["-0.9", "0.5", "6"]) {
      const a = side(both, percent.add(by), compounding).all, o = side(debts, percent.add(by), compounding).all;
      t.holds("immunise", asked, a.add(HAIR).cmp(o) >= 0, `at a rate ${by} points away the assets are worth less`);
    }
    continue;
  }
  // The right amounts, a little beside or far off, so that both answers of each test come.
  const shift = t.one(["1", "1", "1.0000005", "0.9999995", "1.000002", "0.999998", "1.3"]), alone = t.chance(50);
  let assets = both.filter(([, a]) => a.gt(1)).map(([y, a], k) => [y, a.mul(alone && k ? 1 : shift).round(9)]);
  if (t.chance(20) || !assets.length) assets = debts;
  if (t.chance(15)) assets = t.list(1, 5, () => [Q(t.decimal(0, 20, 1)), Q(t.decimal(1, 10000, 2)).max(1)]);
  check("immunise", { ...asked, assets: flowText(assets) }, judge(assets, debts, percent, compounding));
}
t.refuses("immunise", { assets: "6;8", debts: "5=100", percent: "7" }, /between|below 0/);
t.refuses("immunise", { assets: "6;6", debts: "5=100", percent: "7" }, /different/);
t.refuses("immunise", { assets: "2;5=10", debts: "3=100", percent: "7" }, /amount/);
t.refuses("immunise", { assets: "2;4;5", debts: "3=100", percent: "7" }, /two/);
t.refuses("immunise", { assets: "2;4", debts: "3=-100", percent: "7" }, /above 0/);
t.refuses("immunise", { assets: "2;101", debts: "3=100", percent: "7" }, /100/);

// Gaps, and a sudden move of rates ---------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 130; i++) {
  const rows = t.list(1, 12, (k) => ({ name: `time ${k + 1}`, assets: Q(t.chance(15) ? "0" : t.decimal(0, 100000, 2)), debts: Q(t.chance(15) ? "0" : t.decimal(0, 100000, 2)) })), cells = {};
  const all = (key, upto = rows.length) => sum(rows.slice(0, upto).map((r) => r[key])), far = rows.map((_, k) => all("assets", k + 1).sub(all("debts", k + 1)));
  const cellsOf = (name, a, d, so) => Object.assign(cells, { [`Gaps / ${name} / assets`]: a, [`Gaps / ${name} / debts`]: d, [`Gaps / ${name} / gap`]: a.sub(d), [`Gaps / ${name} / gap so far`]: so, [`Gaps / ${name} / ratio`]: d.sign ? a.div(d) : "" });
  rows.forEach((r, k) => cellsOf(r.name, r.assets, r.debts, far[k]));
  cellsOf("total", all("assets"), all("debts"), "");
  const low = far.reduce((a, b) => a.min(b)), high = far.reduce((a, b) => a.max(b));
  check("maturity_gap", { times: rows.map((r) => `${r.name}=${r.assets.text()}=${r.debts.text()}`).join(";") }, { value: all("assets").sub(all("debts")), exact: true, cells,
    steps: { assets: all("assets"), debts: all("debts"), gap: all("assets").sub(all("debts")), "lowest gap so far": low, "highest gap so far": high } });
}
t.refuses("maturity_gap", { times: "a=1=2;a=3=4" }, /twice/);
t.refuses("maturity_gap", { times: "a=-1=2" }, /below 0/);
t.refuses("maturity_gap", { times: "" }, /./);

for (let i = 0; i < 160; i++) {
  const round = ROUNDS[i % ROUNDS.length], points = Q(t.one(["1", "-1", "0.5", "2", "-2.5", "0", t.decimal(-3, 3, 3)]));
  const lines = t.list(1, 8, (k) => ({ name: `Line ${k + 1}`, kind: t.one(["asset", "debt"]), amount: Q(t.decimal(0, t.one([100, 1e6, 1e9]), 2)), duration: Q(t.chance(10) ? "0" : t.decimal(0, 15, 2)),
    reset: t.chance(50) ? Q(t.one([0, 12, 15, t.decimal(0, 14, 1)])) : undefined, convexity: t.chance(50) ? Q(t.decimal(-50, 200, 1)) : undefined })), cells = {};
  const p = points.div(100), own = (l) => (l.kind === "asset" ? l.amount : l.amount.neg());
  // The part of the next 12 months after the new rate came, and the worth from a parabola.
  const income = (l) => money(l.reset && l.reset.lt(12) ? own(l).mul(p).mul(Q(1).sub(l.reset.div(12))) : Q(0), round);
  const worth = (l) => money(own(l).mul(p.mul((l.convexity ?? Q(0)).mul(p).div(2).sub(l.duration))), round);
  for (const l of lines) Object.assign(cells, { [`Lines / ${l.name} / amount`]: l.amount, [`Lines / ${l.name} / change of income`]: income(l), [`Lines / ${l.name} / change of worth`]: worth(l) });
  const net = sum(lines.map(own)), all = sum(lines.map(worth));
  Object.assign(cells, { "Lines / total / amount": net, "Lines / total / change of income": sum(lines.map(income)), "Lines / total / change of worth": all });
  const row = (l) => { const c = [l.name, l.kind, l.amount.text(), l.duration.text(), l.reset?.text() ?? "", l.convexity?.text() ?? ""]; while (c.at(-1) === "") c.pop(); return c.join("="); };
  check("rate_shock", { lines: lines.map(row).join(";"), points, round }, { value: all, exact: exact(round), cells,
    steps: { "change of income": sum(lines.map(income)), "change of worth": all, ...(net.gt(0) ? { "change of worth in percent": all.div(net).mul(100) } : {}) },
    test: (r) => (net.gt(0) || !r.answer.steps.some((s) => s.name === "change of worth in percent") ? "" : "a percentage of something that is not above 0") });
}
t.refuses("rate_shock", { lines: "a=asset=-5=1", points: "1" }, /amount|below 0/);
t.refuses("rate_shock", { lines: "a=asset=5=-1", points: "1" }, /duration/);
t.refuses("rate_shock", { lines: "a=other=5=1", points: "1" }, /asset|debt/);
t.refuses("rate_shock", { lines: "a=asset=5=1=-1", points: "1" }, /months|new rate/);

// Options on a currency, forwards -------------------------------------------------------------------------------------------------------------------
// Hull, Options, Futures and Other Derivatives: a pound at 1.6000, strike 1.6000, 8% and 11%, four months: a call at a volatility of 14.1% costs 0.0430.
check("currency_option", { kind: "call", spot: "1.6", strike: "1.6", years: "0.333333333333333333", percent: "8", foreign_percent: "11", volatility: "14.1", round: "4" }, { value: Q("0.0430"), exact: true });
// A large amount shows whether the price of one unit was rounded before it was multiplied.
for (const [spot, amount] of [["83.1", "1000000000000"], ["92.8", "100000000000"], ["85", "1000000000000"]]) {
  const s = mul("0.08", R.sqrt("0.5")), away = R.exp(Q("-0.0225")), own = R.exp(Q("-0.0325")), d1 = div(R.ln(div(mul(spot, away), mul(87, own))), s).add(s.div(2));
  check("currency_option", { kind: "call", spot, strike: "87", years: "0.5", percent: "6.5", foreign_percent: "4.5", volatility: "8", amount }, { value: money(mul(spot, mul(away, R.normal(d1))).sub(mul(87, mul(own, R.normal(d1.sub(s))))).mul(amount)), exact: true });
}
for (let i = 0; i < 160; i++) {
  const spot = Q(t.decimal("0.5", t.one([2, 150]), 3)).max("0.5"), strike = t.chance(15) ? spot : spot.mul(t.decimal("0.7", "1.4", 2)).round(3), years = Q(t.decimal("0.02", 5, 2)).max("0.02");
  const r = Q(t.decimal(-1, 12, 2)), f = Q(t.decimal(-1, 12, 2)), volatility = Q(t.decimal(2, 50, 1)).max(2), amount = t.one([undefined, "1", "100000", "2500.5"]), round = t.one(["2", "4", "none", "0 up"]);
  const s = mul(volatility.div(100), R.sqrt(years)), own = R.exp(r.mul(years).div(-100)), away = R.exp(f.mul(years).div(-100));
  // With the forward price: both sides of the option, discounted together.
  const F = div(spot.mul(away), own), d1 = div(R.ln(div(F, strike)), s).add(s.div(2)), d2 = d1.sub(s);
  const price = { call: mul(own, mul(F, R.normal(d1)).sub(mul(strike, R.normal(d2)))) };
  price.put = price.call.sub(mul(own, F.sub(strike)));
  const asked = { spot, strike, years, percent: r, foreign_percent: f, volatility, amount };
  for (const kind of ["call", "put"]) check("currency_option", { kind, ...asked, round: price[kind].lt(Q(1n, 10n ** 15n)) && round === "0 up" ? "0" : round }, { value: money(price[kind].mul(amount ?? 1), price[kind].lt(Q(1n, 10n ** 15n)) && round === "0 up" ? "0" : round), exact: exact(round), within: HAIR });
}
{
  const good = { kind: "call", spot: "1", strike: "1", years: "1", percent: "5", foreign_percent: "5", volatility: "10" };
  for (const [name, bad] of [["spot", "0"], ["spot", "-1"], ["strike", "-1"], ["years", "-1"], ["volatility", "-1"], ["amount", "0"]]) t.refuses("currency_option", { ...good, [name]: bad });
}
for (let i = 0; i < 160; i++) {
  const spot = Q(t.decimal(1, t.one([100, 50000]), 2)).max(1), percent = Q(t.decimal(-1, 15, 3)), years = Q(t.decimal("0.02", 10, 2)).max("0.02"), compounding = t.one([undefined, "year", "half-year", "quarter", "month", "continuous"]), how = compounding ?? "year";
  const earns = t.chance(50) ? Q(t.decimal(-3, 10, 3)) : undefined, incomes = t.chance(50) ? t.list(1, 5, () => [years.mul(t.decimal(0, 1, 2)).round(4).min(years), Q(t.decimal(-1, 2, 2)).mul(spot).div(100).round(2)]).filter(([, a]) => a.sign) : [], round = ROUNDS[i % ROUNDS.length];
  const g = force(percent, how), h = force(earns ?? 0, how);
  // Carried to the end: the thing is bought with borrowed money, and every income pays back a part of the loan on its day.
  const loan = mul(spot, R.exp(R.trim(g.mul(years)))).sub(sum(incomes.map(([y, a]) => mul(a, R.exp(R.trim(g.mul(years.sub(y)))))))), price = mul(loan, R.exp(R.trim(h.mul(years)).neg()));
  check("forward_price", { spot, percent, years, compounding, income_percent: earns, incomes: incomes.length ? flowText(incomes) : undefined, round }, { value: money(price, round), exact: exact(round), within: HAIR,
    steps: { growth: R.exp(R.trim(g.mul(years))), "forward price": price, ...(incomes.length ? { "worth of the incomes": sum(incomes.map(([y, a]) => mul(a, R.exp(R.trim(g.mul(y)).neg())))) } : {}) } });
}
t.refuses("forward_price", { spot: "0", percent: "5", years: "1" }, /above 0/);
t.refuses("forward_price", { spot: "10", percent: "5", years: "0" }, /above 0/);
t.refuses("forward_price", { spot: "10", percent: "5", years: "101" }, /100/);
t.refuses("forward_price", { spot: "10", percent: "5", years: "1", incomes: "2=1" }, /after|sale/);

// A share with options ---------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const spot = Q(t.decimal(1, 500, 2)).max(1), put = spot.mul(t.decimal("0.6", "1.1", 2)).round(2).max("0.5"), call = put.add(t.chance(10) ? "0" : t.decimal(0, 80, 2)), paid = Q(t.decimal(0, 20, 2)), got = Q(t.decimal(0, 20, 2));
  const later = t.one([put, call, Q(0), Q(t.decimal(0, 900, 2)), spot]), shares = t.one([undefined, "1", "200", "12.5"]), n = Q(shares ?? 1), profit = (end) => end.sub(spot).sub(paid).add(got).mul(n);
  const end = later.max(put).min(call);
  check("collar", { spot, put_strike: put, put_paid: paid, call_strike: call, call_got: got, later, shares }, { value: profit(end), exact: true,
    steps: { share: later.sub(spot), put: put.sub(later).max(0), call: later.sub(call).max(0), "cost of the options": paid.sub(got), "profit for one": profit(end).div(n), "worst result": profit(put), "best result": profit(call) } });
  const safe = later.max(put), alone = (x) => x.sub(spot).sub(paid).mul(n), even = spot.add(paid);
  check("protective_put", { spot, strike: put, paid, later, shares }, { value: alone(safe), exact: true,
    steps: { share: later.sub(spot), put: put.sub(later).max(0), "profit for one": alone(safe).div(n), "worst result": alone(put), ...(even.cmp(put) >= 0 ? { "break-even": even } : {}) },
    test: (r) => (even.lt(put) && r.answer.steps.some((s) => s.name === "break-even" && /^\d/.test(s.shown)) ? "there is no break-even here" : "") });
}
t.refuses("collar", { spot: "10", put_strike: "9", put_paid: "1", call_strike: "8", call_got: "1", later: "10" }, /call_strike|strike/);
t.refuses("collar", { spot: "0", put_strike: "9", put_paid: "1", call_strike: "18", call_got: "1", later: "10" }, /above 0/);
t.refuses("collar", { spot: "10", put_strike: "9", put_paid: "-1", call_strike: "18", call_got: "1", later: "10" }, /0 or more|below 0/);
t.refuses("protective_put", { spot: "10", strike: "9", paid: "1", later: "-1" }, /0 or more|below 0/);
t.refuses("protective_put", { spot: "10", strike: "9", paid: "1", later: "1", shares: "0" }, /above 0/);
t.end();
