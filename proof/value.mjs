// Claim: the functions of the group "Time value of money" give what the payments themselves come to, each one discounted
// or grown on its own.
//
// How the right values are worked out. No closed formula of an annuity is used:
//   level, growing, stepped   each payment is discounted by itself, one after the other, and all are added up
//   for ever                  sums of 2, 4, 8 ... payments, doubled until nothing is added any more
//   continuous                the integral of e^(-ct), as its power series
//   interest less often       an account that is kept payment by payment
//   a rate                    put back into the account, and the place where the account ends at 0 is found by halving.
//                             How many rates can fit follows from the signs of the payments (the rule of Descartes)
//   a number of periods       the account is walked period by period; the part of the last one is found by halving
//   changing rates            each part with the days of its own rule
// All with 60 decimals. Money must be right to the last digit, in all ways of rounding.
//
//   node proof/value.mjs [seed] [--spoil]
import { proof, ask, Q, R, sum, day, dayText } from "./kit.mjs";
import { WAYS, money, paid, PER_YEAR, rateOfPeriod, examples } from "./rounding.mjs";

const t = proof("value");
const EVERY = Object.keys(PER_YEAR), ONE = 10n ** 60n;
const fx = (x) => { x = Q(x); return (x.top * ONE) / x.bottom; };
const back = (n) => Q(n, ONE);
const times = (a, b) => (a * b) / ONE;
const over = (a, b) => (a * ONE) / b;
const whole = (x, n) => { let r = ONE; for (let b = x, k = n; k > 0; k = Math.floor(k / 2), b = times(b, b)) if (k % 2) r = times(r, b); return r; };
const cash = () => t.one([() => t.decimal(0.01, 100), () => t.decimal(1, 1000000), () => String(t.pick(1, 200) * 5000), () => t.decimal(1, 1000000000), () => "100"])();
const counts = () => t.one([1, 2, 3, 12, t.pick(1, 30), t.pick(1, 60), t.pick(1, 360)]);
const yearly = () => t.one([() => "0", () => t.decimal(0, 30), () => t.decimal(0.01, 2, 3), () => String(t.pick(1, 24)), () => t.decimal(5, 15, 4)])();
const way = () => t.one(WAYS);
const maybe = (name, value, standard) => (value === standard && t.chance(50) ? {} : { [name]: value });

// Payments one after the other -------------------------------------------------------------------------------------------
/** What payments are worth on the first day and at the end of the last period. `pay(k)` is payment k, from 0. */
function worth(pay, i, count, when, wait = 0) {
  const g = ONE + fx(i), down = over(ONE, g);
  let v = whole(down, wait), now = 0n, end = 0n;
  for (let k = 0; k < count; k++) {
    const p = pay(k);
    if (when !== "beginning") v = times(v, down);
    now += times(p, v);
    end = when === "beginning" ? times(end + p, g) : times(end, g) + p;
    if (when === "beginning") v = times(v, down);
  }
  return { now: back(now), end: back(end) };
}
const LATER = "worth at the end";
/** The library keeps 28 digits, 15 of them for decimals. Plans that come to more than 10,000,000,000,000 are left out: nobody has 20% for 300 years. */
const huge = (x) => x.abs().gt("10000000000000");
const tooLong = (i, periods) => Q(i).mul(periods).gt(30);
for (let n = 0; n < 240; n++) {
  const payment = cash(), percent = yearly(), count = counts(), split = t.one(["divided", "root"]), every = t.one(EVERY), when = t.one(["end", "beginning"]), round = way();
  const wait = t.one([0, 0, t.pick(1, 40)]), i = rateOfPeriod(percent, every, split);
  if (tooLong(i, count + wait)) continue;
  const w = worth(() => fx(payment), i, count, when, wait);
  if (!huge(w.end)) t.check("annuity", { payment, percent, count, split, ...maybe("wait", wait, 0), ...maybe("every", every, "month"), ...maybe("when", when, "end"), ...maybe("round", round, "2") }, { ...paid(w.now, round), steps: { [LATER]: w.end } });
}
for (let n = 0; n < 230; n++) {
  const payment = cash(), percent = yearly(), count = counts(), split = t.one(["divided", "root"]), every = t.one(EVERY), when = t.one(["end", "beginning"]), round = way();
  if (tooLong(rateOfPeriod(percent, every, split), count)) continue;
  // Among them a rise that is just the rate of the period, where the usual formula divides by 0.
  const rise_percent = t.one([() => t.decimal(-10, 12), () => "0", () => String(t.pick(1, 15)), () => (split === "divided" ? Q(percent).div(PER_YEAR[every]).round(4).text() : percent)])();
  const r = ONE + fx(Q(rise_percent).div(100));
  if (count * (r > ONE ? Q(rise_percent).toNumber() / 100 : 0) > 16) continue;
  let p = fx(payment), last = -1;
  const w = worth((k) => { if (k === last + 1 && k > 0) p = times(p, r); last = k; return p; }, rateOfPeriod(percent, every, split), count, when);
  if (!huge(w.end)) t.check("growing_annuity", { payment, percent, rise_percent, count, split, ...maybe("every", every, "month"), ...maybe("when", when, "end"), ...maybe("round", round, "2") }, { ...paid(w.now, round), steps: { [LATER]: w.end } });
}
for (let n = 0; n < 230; n++) {
  const payment = cash(), percent = yearly(), count = counts(), split = t.one(["divided", "root"]), every = t.one(EVERY), when = t.one(["end", "beginning"]), round = way();
  if (tooLong(rateOfPeriod(percent, every, split), count)) continue;
  const most = Q(payment).div(Math.max(count - 1, 1)).round(2, "down");
  const step = t.one([() => t.decimal(0, 1000), () => "0", () => most.neg().text(), () => t.decimal(0, most.text()).replace(/^(?=.*[1-9])/, "-")])();
  const w = worth((k) => fx(Q(payment).add(Q(step).mul(k))), rateOfPeriod(percent, every, split), count, when);
  if (!huge(w.end)) t.check("stepped_annuity", { payment, percent, step, count, split, ...maybe("every", every, "month"), ...maybe("when", when, "end"), ...maybe("round", round, "2") }, { ...paid(w.now, round), steps: { [LATER]: w.end } });
}
t.refuses("stepped_annuity", { payment: "1000", percent: "8", step: "-101", count: 11, split: "divided" });
t.refuses("stepped_annuity", { payment: "1000", percent: "8", step: "-1001", count: 2, split: "root" });
for (const name of ["annuity", "growing_annuity", "stepped_annuity"]) {
  const base = { payment: "1000", percent: "8", count: "10", split: "divided", ...(name === "growing_annuity" ? { rise_percent: "2" } : name === "stepped_annuity" ? { step: "10" } : {}) };
  t.refuses(name, { ...base, count: "0" }); t.refuses(name, { ...base, count: "5201" }); t.refuses(name, { ...base, count: "2.5" });
  t.refuses(name, { ...base, percent: "-100", split: "root" }); t.refuses(name, { ...base, split: "half" }); t.refuses(name, { ...base, payment: "x" }); t.refuses(name, { ...base, split: undefined });
}
for (const [name, more] of [["annuity", { split: "divided", count: "5" }], ["growing_annuity", { split: "divided", count: "5", rise_percent: "1" }], ["perpetuity", { split: "divided" }], ["continuous_annuity", { years: "5", rate: "yearly" }], ["annuity_often", { count: "6", added: "quarter", between: "compound", at: "end" }]])
  for (const payment of ["0", "-5"]) t.refuses(name, { payment, percent: "8", ...more }, /payment/);
t.refuses("stepped_annuity", { payment: "-1", percent: "8", step: "5", count: "5", split: "divided" }, /payment/);
// The longest plan, and a rate of 0.
t.check("annuity", { payment: "100", percent: "5.2", count: "5200", split: "divided", every: "week" }, paid(worth(() => fx(100), Q("0.001"), 5200, "end").now));
t.check("annuity", { payment: "100", percent: "0", count: "5200", split: "divided" }, { value: Q(520000), exact: true });
// A growing annuity that does not grow, and a stepped one without steps, are an annuity.
for (let n = 0; n < 40; n++) {
  const same = { payment: cash(), percent: yearly(), count: counts(), split: t.one(["divided", "root"]), every: t.one(EVERY), when: t.one(["end", "beginning"]) };
  if (Q(same.payment).mul(Q(rateOfPeriod(same.percent, same.every, same.split).add(1).round(20)).pow(same.count)).gt("1000000000000")) continue;
  const [a, b, c] = [ask("annuity", same), ask("growing_annuity", { ...same, rise_percent: "0" }), ask("stepped_annuity", { ...same, step: "0" })];
  t.holds("annuity", same, a.ok && a.value === b.value && a.value === c.value, `${a.value}, growing by 0 ${b.value}, steps of 0 ${c.value}`);
}

// For ever ------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 160; n++) {
  const payment = cash(), split = t.one(["divided", "root"]), every = t.one(EVERY), when = t.one(["end", "beginning"]), round = way();
  const percent = t.one([() => t.decimal(0.5, 30), () => String(t.pick(1, 24))])(), i = rateOfPeriod(percent, every, split);
  const rise_percent = t.one([() => "0", () => i.mul(100).mul(Q(t.pick(1, 95), 100n)).round(4, "down").text(), () => t.decimal(-5, 0)])();
  const q = over(ONE + fx(Q(rise_percent).div(100)), ONE + fx(i));
  let total = ONE, power = q;
  while (power > 0n) { total += times(total, power); power = times(power, power); }
  let value = Q(payment).mul(back(total));
  if (when === "end") value = value.div(i.add(1));
  // So many factors leave the last few of 60 decimals open, and a large sum more of them. Nothing of that reaches the 21st.
  t.check("perpetuity", { payment, percent, split, ...maybe("rise_percent", rise_percent, "0"), ...maybe("every", every, "month"), ...maybe("when", when, "end"), ...maybe("round", round, "2") }, paid(value, round));
}
for (const bad of [{ percent: "0" }, { percent: "6", every: "year", rise_percent: "6" }, { percent: "6", every: "year", rise_percent: "7" }, { percent: "12", rise_percent: "1" }, { percent: "-3" }])
  t.refuses("perpetuity", { payment: "100", split: "divided", ...bad });

// Continuous -----------------------------------------------------------------------------------------------------------
for (let n = 0; n < 140; n++) {
  const payment = cash(), percent = t.one([yearly, yearly, () => t.decimal(-10, 0)])(), years = t.one([() => String(t.pick(1, 40)), () => t.decimal(0.01, 30), () => "2.5", () => String(t.pick(1, 200))])(), rate = t.one(["yearly", "continuous"]), round = way();
  const c = rate === "continuous" ? Q(percent).div(100) : R.ln(Q(percent).div(100).add(1));
  if (c.mul(years).abs().gt(40)) continue;
  const x = -fx(c.mul(years));
  let term = fx(years), total = 0n;
  for (let k = 1n; term !== 0n; k += 1n) { total += term; term = times(term, x) / (k + 1n); }
  const now = Q(payment).mul(back(total));
  if (!huge(now) && !huge(now.mul(R.exp(c.mul(years))))) t.check("continuous_annuity", { payment, percent, years, rate, ...maybe("round", round, "2") }, { ...paid(now, round), steps: { [LATER]: now.mul(R.exp(c.mul(years))) } });
}
t.refuses("continuous_annuity", { payment: "100", percent: "5", years: "201", rate: "yearly" });
t.refuses("continuous_annuity", { payment: "100", percent: "-100", years: "2", rate: "yearly" });
t.refuses("continuous_annuity", { payment: "100", percent: "5", years: "-1", rate: "yearly" });

// Payments and interest at different times ----------------------------------------------------------------------------
for (let n = 0; n < 260; n++) {
  const payment = cash(), percent = yearly(), every = t.one(EVERY), when = t.one(["end", "beginning"]), at = t.one(["start", "end"]), round = way(), between = t.one(["compound", "simple"]);
  let added = t.one(EVERY), count = counts(), end, start;
  const p = PER_YEAR[every];
  if (between === "compound") {
    const m = PER_YEAR[added], j = Q(percent).div(100).div(m), g = R.pow(j.add(1), Q(m).div(p));
    if (tooLong(g.sub(1), count)) continue;
    const w = worth(() => fx(payment), g.sub(1), count, when);
    [start, end] = [w.now, w.end];
  } else {
    added = t.one(EVERY.filter((e) => p % PER_YEAR[e] === 0));
    const m = PER_YEAR[added], each = p / m, j = Q(percent).div(100).div(m), periods = Math.min(t.pick(1, 40), Math.floor(5200 / each));
    count = periods * each;
    let account = Q(0);
    for (let k = 0; k < periods; k++) {
      let interest = account.mul(j), put = Q(0);
      for (let s = 1; s <= each; s++) { const waits = when === "end" ? each - s : each - s + 1; put = put.add(payment); interest = interest.add(Q(payment).mul(j).mul(Q(BigInt(waits), BigInt(each)))); }
      account = R.trim(account.add(interest).add(put));
    }
    end = account; start = account.div(back(whole(ONE + fx(j), periods)));
  }
  if (!huge(end)) t.check("annuity_often", { payment, percent, count, added, between, at, ...maybe("every", every, "month"), ...maybe("when", when, "end"), ...maybe("round", round, "2") }, paid(at === "start" ? start : end, round));
}
t.refuses("annuity_often", { payment: "100", percent: "8", count: "10", added: "quarter", between: "simple", at: "end" });       // 10 months are no whole quarters
t.refuses("annuity_often", { payment: "100", percent: "8", count: "52", added: "month", every: "week", between: "simple", at: "end" });
t.refuses("annuity_often", { payment: "100", percent: "8", count: "4", added: "month", every: "quarter", between: "simple", at: "end" });
t.refuses("annuity_often", { payment: "100", percent: "8", count: "0", added: "month", between: "compound", at: "end" });
t.refuses("annuity_often", { payment: "100", percent: "8", count: "5201", added: "month", between: "compound", at: "end" });
for (let n = 0; n < 30; n++) { // interest as often as payments: the annuity with a divided rate
  const same = { payment: cash(), percent: yearly(), count: counts(), every: t.one(EVERY), when: t.one(["end", "beginning"]) }, [a, b] = [ask("annuity_often", { ...same, added: same.every, between: "compound", at: "start" }), ask("annuity", { ...same, split: "divided" })];
  t.holds("annuity_often", same, a.ok && a.value === b.value, `${a.value}, and annuity gives ${b.value}`);
}

// The five of time_value ----------------------------------------------------------------------------------------------
/** What is there at the end when everything is put in at its time: 0 when the five belong together. */
const ends = (now, pay, later, g, count, when) => {
  let x = now;
  for (let k = 0; k < count; k++) x = when === "beginning" ? times(x + pay, g) : times(x, g) + pay;
  return x + later;
};
/** How many growth factors above 0 can fit: the number of changes of sign, which is the number of roots or 2 more. */
function changes(now, pay, later, count, when) {
  const list = when === "beginning" ? [Q(now).add(pay), ...Array(count - 1).fill(Q(pay)), Q(later)] : [Q(now), ...Array(count - 1).fill(Q(pay)), Q(pay).add(later)];
  const signs = list.map((x) => x.sign).filter(Boolean);
  return signs.slice(1).filter((s, k) => s !== signs[k]).length;
}
/** The rate of a period in percent, by halving, when there is exactly one. Otherwise null. */
function rateBehind(now, pay, later, count, when) {
  if (changes(now, pay, later, count, when) !== 1) return null;
  const f = (g) => ends(fx(now), fx(pay), fx(later), g, count, when);
  let low = ONE / 1000n, high = ONE * 20n;
  const rising = f(high) > 0n;
  if (f(high) === 0n || (f(low) > 0n) === rising) return undefined; // far outside of what anybody would ask for
  for (let k = 0; k < 130; k++) { const mid = (low + high) / 2n; if ((f(mid) > 0n) === rising) high = mid; else low = mid; }
  return back(low).sub(1).mul(100);
}
const signed = (text) => (t.chance(50) && Q(text).sign ? `-${text}` : text);
const perPeriod = () => t.one([() => "0", () => t.decimal(0.01, 3, 4), () => String(t.pick(1, 12)), () => t.decimal(0, 20), () => t.decimal(-5, 0), () => "0.75"])();
for (let n = 0; n < 420; n++) {
  const when = t.one(["end", "beginning"]), round = way(), count = counts(), percent_period = perPeriod(), g = ONE + fx(Q(percent_period).div(100));
  const now = signed(t.one([cash, cash, () => "0"])()), pay = signed(t.one([cash, cash, () => "0"])()), later = signed(t.one([cash, () => "0"])());
  if (tooLong(Q(percent_period).div(100), count)) continue;
  const given = { payment: pay, value_now: now, value_later: later, percent_period, count }, more = { ...maybe("when", when, "end"), ...maybe("round", round, "2") };
  const out = t.one(["payment", "value_now", "value_later"]), asked = { ...given, [out]: undefined, ...more };
  const rest = back(ends(out === "value_now" ? 0n : fx(now), out === "payment" ? 0n : fx(pay), out === "value_later" ? 0n : fx(later), g, count, when));
  const one = back(ends(out === "value_now" ? ONE : 0n, out === "payment" ? ONE : 0n, out === "value_later" ? ONE : 0n, g, count, when));
  const value = rest.neg().div(one), most = [now, pay, later].map((x) => Q(x).abs()).reduce((a, b) => a.max(b));
  if (!huge(value) && !most.mul(back(whole(g, count))).gt("1000000000000000")) t.check("time_value", asked, paid(value, round));
}
/** No rate, or more than one: then there is no value, and the text says why. */
const noRate = (name, asked) => t.check(name, asked, { test: (r) => (r.value !== null ? `it gave ${r.value}, and there is no single rate` : /no rate|\d rates/.test(r.text) ? "" : "the text does not say why there is no rate") });
for (let n = 0; n < 260; n++) {
  const when = t.one(["end", "beginning"]), count = t.one([1, 2, 5, 12, t.pick(1, 24), t.pick(1, 24), t.pick(1, 120)]);
  let now = signed(t.one([cash, cash, () => "0"])()), pay = signed(t.one([cash, cash, () => "0"])()), later;
  if (t.chance(70)) { // from a rate that fits, so the numbers are like those of a real plan
    const g = ONE + fx(Q(perPeriod()).div(100));
    later = back(ends(fx(now), fx(pay), 0n, g, count, when)).neg().round(2).text();
  } else later = signed(t.one([cash, () => "0"])());
  const asked = { payment: pay, value_now: now, value_later: later, count, ...maybe("when", when, "end") };
  const right = rateBehind(now, pay, later, count, when);
  // All are 0, or the only payment and the last amount cancel each other: then every rate fits.
  if (count === 1 ? !(when === "end" ? Q(now).sign || Q(pay).add(later).sign : Q(now).add(pay).sign || Q(later).sign) : !Q(now).sign && !Q(pay).sign && !Q(later).sign) { t.refuses("time_value", asked); continue; }
  if (right === null) noRate("time_value", asked); else if (right !== undefined) t.check("time_value", asked, { value: right, within: Q(1n, 10n ** 13n) });
}
for (let n = 0; n < 200; n++) {
  const when = t.one(["end", "beginning"]), percent_period = perPeriod(), g = ONE + fx(Q(percent_period).div(100));
  const now = signed(t.one([cash, cash, () => "0"])()), pay = signed(t.one([cash, cash, () => "0"])()), some = counts();
  let later = back(ends(fx(now), fx(pay), 0n, g, some, when)).neg().round(2).text();
  if (Q(later).abs().gt("1000000000000")) continue;
  if (t.chance(20)) later = signed(cash());
  // Walk until the sign turns. Then the part of the last period: value x g^part + what the payments give in that part.
  const start = fx(now) + fx(later), move = (x) => (when === "beginning" ? times(x + fx(pay), g) : times(x, g) + fx(pay));
  const asked = { payment: pay, value_now: now, value_later: later, percent_period, ...maybe("when", when, "end") };
  let x = fx(now), k = 0;
  const side = (y) => (y + fx(later) > 0n ? 1 : y + fx(later) < 0n ? -1 : 0), first = side(x);
  if (first === 0) continue; // 0 periods: see below
  const enough = fx("1000000000000000"); // beyond this it never turns back
  while (k < 1200 && side(x) === first && x < enough && x > -enough) { x = move(x); k += 1; }
  if (side(x) === first) { if (g > ONE && k < 1200) t.refuses("time_value", asked); continue; }
  const before = back((() => { let y = fx(now); for (let s = 1; s < k; s++) y = move(y); return y; })());
  const gQ = back(g), i = gQ.sub(1), w = when === "beginning" ? gQ : Q(1);
  const f = (part) => { const up = R.pow(gQ, part); return before.mul(up).add(i.sign ? up.sub(1).div(i).mul(pay).mul(w) : Q(pay).mul(part)).add(later); };
  const part = side(x) === 0 ? Q(1) : R.zero(f, 0, 1, 64);
  t.check("time_value", asked, { value: Q(k - 1).add(part), within: Q(1n, 10n ** 14n) });
}
for (const bad of [{}, { value_now: "100" }, { value_now: "100", count: "12", percent_period: "1", payment: "-10", value_later: "5" }, { value_now: "0", value_later: "0", payment: "0", count: "5" },
  { value_now: "1000", payment: "-10", value_later: "0", percent_period: "1" }, { value_now: "1000", payment: "-5", value_later: "0", percent_period: "1" }, { value_now: "1000", payment: "0", value_later: "-2000", percent_period: "0" }, { value_now: "0", payment: "0", value_later: "0", percent_period: "1" },
  { value_now: "1000", value_later: "0", percent_period: "-100", count: "3" }, { value_now: "1000", value_later: "0", percent_period: "1", count: "0" }, { value_now: "1000", value_later: "0", percent_period: "1", count: "5201" }]) t.refuses("time_value", bad);
// Two rates that fit, 10% and 20%: 1000 now, 2300 back after a period, and 1320 once more after the next (2300 of it goes back again).
t.check("time_value", { value_now: "1000", payment: "-2300", value_later: "3620", count: "2" }, { test: (r) => (r.value === null && /2 rates/.test(r.text) && /10%/.test(r.text) && /20%/.test(r.text) ? "" : `it gave ${r.value}, and both 10% and 20% fit`) });
// The examples on Microsoft's pages for PV, FV, PMT and NPER. Their rates for a month are written here with 20 decimals.
noRate("time_value", { value_now: "100", value_later: "50", payment: "10", count: "5" }); // money only comes in
const month = (percent) => Q(percent).div(12).text(20);
t.check("time_value", { payment: "500", value_later: "0", percent_period: month(8), count: "240" }, { value: Q("-59777.15"), exact: true });
t.check("time_value", { payment: "-200", value_now: "-500", percent_period: "0.5", count: "10", when: "beginning" }, { value: Q("2581.40"), exact: true });
t.check("time_value", { payment: "-1000", value_now: "0", percent_period: "1", count: "12" }, { value: Q("12682.50"), exact: true });
t.check("time_value", { payment: "-2000", value_now: "0", percent_period: month(11), count: "35", when: "beginning" }, { value: Q("82846.25"), exact: true });
t.check("time_value", { payment: "-100", value_now: "-1000", percent_period: "0.5", count: "12", when: "beginning" }, { value: Q("2301.40"), exact: true });
t.check("time_value", { value_now: "10000", value_later: "0", percent_period: month(8), count: "10" }, { value: Q("-1037.03"), exact: true });
t.check("time_value", { value_now: "10000", value_later: "0", percent_period: month(8), count: "10", when: "beginning" }, { value: Q("-1030.16"), exact: true });
t.check("time_value", { value_now: "0", value_later: "50000", percent_period: "0.5", count: "216" }, { value: Q("-129.08"), exact: true });
t.check("time_value", { payment: "-100", value_now: "-1000", value_later: "10000", percent_period: "1", when: "beginning" }, { value: Q("59.6738657"), within: Q("0.0000001") });
t.check("time_value", { payment: "-100", value_now: "-1000", value_later: "10000", percent_period: "1" }, { value: Q("60.0821229"), within: Q("0.0000001") });

// RATE ------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 220; n++) {
  const what = t.one(["loan", "saving"]), when = t.one(["end", "beginning"]), every = t.one(EVERY), count = t.one([2, 12, t.pick(1, 60), t.pick(1, 60), t.pick(1, 360)]);
  const g = ONE + fx(Q(t.one([() => t.decimal(0.01, 3, 4), () => t.decimal(0.5, 15), () => "1", () => "0", () => t.decimal(-2, 0), () => t.decimal(20, 300), () => t.decimal(-60, -2)])()).div(100));
  const amount = what === "saving" && t.chance(50) ? "0" : cash();
  let payment, last;
  if (what === "loan") { last = t.chance(60) ? "0" : Q(amount).mul(Q(t.pick(1, 90), 100n)).round(2).text(); payment = back(ends(fx(amount), 0n, -fx(last), g, count, when)).div(back(ends(0n, ONE, 0n, g, count, when))).round(2).text(); }
  else { payment = cash(); if (amount !== "0" && t.chance(20)) payment = Q(amount).div(t.pick(20, 400)).round(2).neg().text(); last = back(ends(fx(amount), fx(payment), 0n, g, count, when)).round(2).text(); }
  if (huge(Q(last)) || Q(last).sign < 0 || Q(payment).sign === 0) continue;
  const turn = (x) => Q(x).neg().text(), flows = what === "loan" ? [amount, turn(payment), turn(last)] : [turn(amount), turn(payment), last];
  const right = rateBehind(...flows, count, when), asked = { amount, payment, count, what, ...maybe("last", last, "0"), ...maybe("every", every, "month"), ...maybe("when", when, "end") };
  // One payment that is just the amount, on the same day: every rate fits.
  if (count === 1 && (when === "beginning" ? Q(flows[0]).add(flows[1]).sign === 0 && Q(last).sign === 0 : Q(amount).sign === 0 && Q(flows[1]).add(flows[2]).sign === 0)) { t.refuses("rate_of_payments", asked); continue; }
  if (right === null) noRate("rate_of_payments", asked); else if (right !== undefined) t.check("rate_of_payments", asked, { value: right, within: Q(1n, 10n ** 13n), test: (r) => rateLines(r, right, every) });
}
function rateLines(reply, right, every) {
  const n = PER_YEAR[every], lines = reply.answer.steps.map((s) => s.value).filter((v) => /^-?\d+(\.\d+)?%?$/.test(v)).map((v) => Q(v.replace("%", "")));
  const has = (x) => lines.some((v) => v.sub(x).abs().lt(Q("0.000000001")) || v.sub(x).abs().lt(x.abs().div(10000000000n)));
  if (!has(right.mul(n))) return `no line has the yearly rate ${right.mul(n).text(12)} (rate x periods)`;
  const grown = right.div(100).add(1).round(40).pow(n).sub(1).mul(100);
  return grown.gt(1000000) || has(grown) ? "" : `no line has the yearly rate ${grown.text(12)} (interest on interest)`;
}
// Microsoft's page for RATE: 4 years of 200 a month for a loan of 8,000 is 0.77% a month, 9.24% a year.
t.check("rate_of_payments", { amount: "8000", payment: "200", count: "48", what: "loan" }, { value: Q("0.770147"), within: Q("0.000001") });
for (const bad of [{ amount: "1000", payment: "100", count: "0", what: "loan" }, { amount: "1000", payment: "100", count: "5201", what: "loan" }, { amount: "1000", payment: "100", count: "12", what: "gift" }])
  t.refuses("rate_of_payments", bad);
noRate("rate_of_payments", { amount: "1000", payment: "0", count: "12", what: "loan" }); noRate("rate_of_payments", { amount: "0", payment: "100", count: "12", what: "saving" });

// Growth ----------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 160; n++) {
  const amount = cash(), percent = t.one([() => t.decimal(0.01, 2, 3), () => t.decimal(1, 40), () => t.decimal(-30, -0.01), () => String(t.pick(1, 20))])();
  const goal = t.one([() => Q(amount).mul(Q(percent).sign > 0 ? 2 : "0.5").text(), () => Q(amount).mul(Q(1).add(Q(percent).div(100)).pow(t.pick(1, 4))).text(12), () => amount, () => (Q(percent).sign > 0 ? Q(amount).mul(Q(t.pick(101, 9000), 100n)) : Q(amount).mul(Q(t.pick(1, 99), 100n))).text()])();
  const g = Q(percent).div(100).add(1);
  // The whole years by walking, and then the part of the next one.
  const up = g.gt(1), there = (x) => (up ? x.cmp(goal) >= 0 : x.cmp(goal) <= 0);
  let x = Q(amount), years = 0;
  while (!there(x) && years < 20000) { x = R.trim(x.mul(g)); years += 1; }
  if (Q(goal).eq(amount)) { t.check("time_to_reach", { amount, goal, percent }, { value: Q(0) }); continue; }
  const before = x.div(g), part = R.ln(Q(goal).div(before)).div(R.ln(g));
  t.check("time_to_reach", { amount, goal, percent }, { value: Q(years - 1).add(part) });
}
t.check("time_to_reach", { amount: "2000", goal: "2200", percent: "2.5" }, { value: Q("3.86"), within: Q("0.005") });                     // Microsoft, PDURATION
t.check("time_to_reach", { amount: "1000", goal: "1200", percent: month("2.5") }, { value: Q("87.6"), within: Q("0.01") });
for (const bad of [{ amount: "0", goal: "10", percent: "5" }, { amount: "10", goal: "0", percent: "5" }, { amount: "10", goal: "20", percent: "0" }, { amount: "10", goal: "5", percent: "5" }, { amount: "10", goal: "20", percent: "-5" }, { amount: "10", goal: "5", percent: "-100" }, { amount: "-10", goal: "5", percent: "4" }])
  t.refuses("time_to_reach", bad);

for (let n = 0; n < 160; n++) {
  const amount = cash(), rates = t.list(1, t.one([3, 10, 60]), () => t.one([() => t.decimal(-20, 30), () => String(t.pick(0, 12)), () => "0"])()), round = way();
  let x = Q(amount); for (const r of rates) x = R.trim(x.add(x.percent(r)));
  const same = R.exp(R.ln(x.div(amount)).div(rates.length)).sub(1).mul(100);
  t.check("growth_by_rates", { amount, rates: rates.join(" "), ...maybe("round", round, "2") }, { ...paid(x, round), test: (r) => (r.answer.steps.some((s) => /^-?\d+(\.\d+)?%?$/.test(s.value) && Q(s.value.replace("%", "")).sub(same).abs().lt(Q("0.0000000001"))) ? "" : `no line has the one rate ${same.text(12)}`) });
}
t.check("growth_by_rates", { amount: "1", rates: "9 11 10", round: "none" }, { value: Q("1.33089") });                                      // Microsoft, FVSCHEDULE
t.refuses("growth_by_rates", { amount: "100", rates: "" }); t.refuses("growth_by_rates", { amount: "100", rates: "5 -100" }); t.refuses("growth_by_rates", { amount: "100", rates: Array(5201).fill("1").join(" ") });

for (let n = 0; n < 130; n++) {
  const known = t.one(["interest", "discount"]), percent = t.one([() => t.decimal(0, 30, 3), () => t.decimal(-50, 99), () => "0", () => "99.99", () => String(t.pick(1, 50))])(), p = Q(percent).div(100);
  // 1 that is due at the end: what is received at the start, and the interest on it or the discount.
  const received = known === "interest" ? Q(1).div(p.add(1)) : Q(1).sub(p), taken = Q(1).sub(received);
  t.check("discount_rate_of", { percent, known }, { value: (known === "interest" ? taken : taken.div(received)).mul(100) });
}
t.refuses("discount_rate_of", { percent: "100", known: "discount" }); t.refuses("discount_rate_of", { percent: "-100", known: "interest" }); t.refuses("discount_rate_of", { percent: "10" });

// Simple interest with rates that change ------------------------------------------------------------------------------
const lastOfFebruary = (n) => dayText(n).slice(5, 7) === "02" && dayText(n + 1).slice(5, 7) === "03";
/** The part of a year between two days, by each rule. */
function partOfYear(from, to, rule, matures) {
  const a = dayText(from).split("-").map(Number), b = dayText(to).split("-").map(Number);
  const real = BigInt(to - from);
  if (rule === "act365") return Q(real, 365n);
  if (rule === "act360") return Q(real, 360n);
  if (rule === "actact") {
    let long = 0n, short = 0n; // day by day
    for (let d = from; d < to; d++) { const y = Number(dayText(d).slice(0, 4)); if (y % 4 === 0 && (y % 100 || y % 400 === 0)) long += 1n; else short += 1n; }
    return Q(long, 366n).add(Q(short, 365n));
  }
  let [d1, d2] = [a[2], b[2]];
  if (rule === "euro") { d1 = Math.min(d1, 30); d2 = Math.min(d2, 30); }
  if (rule === "isda") { if (d1 === 31 || lastOfFebruary(from)) d1 = 30; if (d2 === 31 || (lastOfFebruary(to) && to !== matures)) d2 = 30; }
  if (rule === "us") { if (lastOfFebruary(from)) { if (lastOfFebruary(to)) d2 = 30; d1 = 30; } }
  if (rule === "us" || rule === "bond") { if (d2 === 31 && d1 >= 30) d2 = 30; if (d1 === 31) d1 = 30; }
  return Q(BigInt((b[0] - a[0]) * 360 + (b[1] - a[1]) * 30 + d2 - d1), 360n);
}
for (let n = 0; n < 200; n++) {
  const amount = cash(), round = way(), rule = t.one(["act365", "act360", "actact", "bond", "us", "euro", "isda"]), from = day(t.date("2019-01-01", "2028-12-31")), to = from + t.one([1, t.pick(1, 60), t.pick(30, 400), t.pick(300, 1500)]);
  const ends_ = t.chance(50) ? to : to + 100, changesAt = new Set([from - t.pick(0, 200)]);
  for (let k = t.pick(0, 5); k > 0; k--) changesAt.add(t.one([from + t.pick(0, to - from + 60), from, to, day(t.one(["2020-02-29", "2024-02-29", "2023-02-28", "2024-01-31", "2023-08-31"]))]));
  const rates = [...changesAt].filter((d) => d >= from - 200).sort((a, b) => a - b).map((d) => [d, t.one([() => t.decimal(0, 15), () => String(t.pick(0, 12))])()]);
  if (rates[0][0] > from) continue;
  let total = Q(0);
  rates.forEach(([d, percent], k) => {
    const a = Math.max(d, from), b = Math.min(rates[k + 1]?.[0] ?? to, to);
    if (a < b) total = total.add(Q(amount).mul(percent).div(100).mul(partOfYear(a, b, rule, ends_)));
  });
  t.check("interest_by_rates", { amount, rates: rates.map(([d, r]) => `${dayText(d)}=${r}`).join(" "), from: dayText(from), to: dayText(to), rule, matures: rule === "isda" ? dayText(ends_) : undefined, ...maybe("round", round, "2") }, paid(total, round));
}
const loanOf = { amount: "1000", rates: "2026-02-01=8", from: "2026-02-01", to: "2026-05-01", rule: "act365" };
t.refuses("interest_by_rates", { ...loanOf, rates: "2026-02-02=8" }); t.refuses("interest_by_rates", { ...loanOf, rates: "" }); t.refuses("interest_by_rates", { ...loanOf, to: "2026-01-01" });
t.refuses("interest_by_rates", { ...loanOf, rule: "isda" }, /matures/); t.refuses("interest_by_rates", { ...loanOf, rule: undefined }, /rule/); t.refuses("interest_by_rates", { ...loanOf, from: "2026-02-30" });
for (let n = 0; n < 40; n++) { // the same rate twice is one rate (the real days of both parts are all days)
  const amount = cash(), percent = t.decimal(0, 12), from = t.date("2024-01-01", "2026-01-01"), to = dayText(day(from) + 300), mid = dayText(day(from) + t.pick(1, 299)), rule = t.one(["act365", "act360", "actact"]), same = { amount, from, to, rule };
  const [a, b] = [ask("interest_by_rates", { ...same, rates: `${from}=${percent}` }), ask("interest_by_rates", { ...same, rates: `${from}=${percent} ${mid}=${percent}` })];
  t.holds("interest_by_rates", { ...same, mid, percent }, a.ok && a.value === b.value, `${a.value} with one rate, ${b.value} when it is given twice`);
}

// Many amounts, one day -------------------------------------------------------------------------------------------------
for (let n = 0; n < 170; n++) {
  const percent_period = t.one([() => t.decimal(0, 12, 3), () => "0", () => String(t.pick(1, 10)), () => t.decimal(-5, 0)])(), settle_at = t.one([0, t.pick(0, 20), t.pick(0, 120)]), round = way();
  const make = () => [t.one([0, settle_at, t.pick(0, 30), t.pick(0, 120)]), t.one([cash, cash, () => "0"])()];
  const owed = t.list(1, 6, make), paidAlready = t.chance(40) ? [] : t.list(1, 5, make), g = ONE + fx(Q(percent_period).div(100));
  // An account from the first period to the last: what is missing at settle_at makes it end at 0.
  const end = Math.max(settle_at, ...owed.map((x) => x[0]), ...paidAlready.map((x) => x[0]));
  let debt = 0n, one = 0n;
  for (let k = 0; k <= end; k++) {
    if (k > 0) { debt = times(debt, g); one = times(one, g); }
    for (const [at, a] of owed) if (at === k) debt += fx(a);
    for (const [at, a] of paidAlready) if (at === k) debt -= fx(a);
    if (k === settle_at) one += ONE;
  }
  const rows = (list) => list.map((x) => x.join("=")).join(";");
  t.check("equation_of_value", { owed: rows(owed), percent_period, settle_at, paid: paidAlready.length ? rows(paidAlready) : undefined, ...maybe("round", round, "2") }, paid(back(debt).div(back(one)), round));
}
t.refuses("equation_of_value", { owed: "", percent_period: "1", settle_at: "0" }); t.refuses("equation_of_value", { owed: "0=-5", percent_period: "1", settle_at: "0" });
t.refuses("equation_of_value", { owed: "-1=5", percent_period: "1", settle_at: "0" }); t.refuses("equation_of_value", { owed: "5201=5", percent_period: "1", settle_at: "0" }); t.refuses("equation_of_value", { owed: "1=5", percent_period: "-100", settle_at: "0" });

for (let n = 0; n < 160; n++) {
  const percent = t.one([() => t.decimal(0, 20), () => "0", () => t.decimal(-40, 0), () => String(t.pick(1, 15))])(), round = way(), on = t.date("2018-01-01", "2032-12-31");
  const flows = t.list(1, 7, () => [t.one([() => on, () => t.date("2015-01-01", "2035-12-31"), () => dayText(day(on) + 365 * t.pick(-5, 5))])(), signed(cash())]), g = Q(percent).div(100).add(1);
  const value = sum(flows.map(([d, a]) => Q(a).mul(R.pow(g, Q(BigInt(day(on) - day(d)), 365n)))));
  t.check("value_at", { percent, flows: flows.map((x) => x.join("=")).join(" "), on, ...maybe("round", round, "2") }, paid(value, round));
}
t.refuses("value_at", { percent: "-100", flows: "2026-01-01=5", on: "2026-01-01" }); t.refuses("value_at", { percent: "5", flows: "", on: "2026-01-01" }); t.refuses("value_at", { percent: "5", flows: "2026-01-01=5" }, /on/);
examples(t, (f) => f.group === "Time value of money");
t.end();
