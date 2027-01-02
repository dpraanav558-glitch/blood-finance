// Claim: the functions of the group "Working days and coupon dates" give the days that a calendar gives.
//
// How the right values are worked out: with a calendar that is walked, never with a formula.
//   working days      day by day, each one looked at: is it a weekend, is it a holiday?
//   months, years     month by month; the last day of a month is the day before the first of the next one
//   day of the week   counted on from Thursday, 1 January 1970
//   coupon dates      back from the maturity, one after the other, until the day settle is passed
//   months of 30 days from the day numbers, by the words of each rule
// A date is compared as text. With --spoil every 50th date is moved by a day on purpose, and that must be seen.
//
//   node proof/calendar.mjs [seed] [--spoil]
import { proof, ask, Q, day, dayText } from "./kit.mjs";
import { rowsFault, examples } from "./rounding.mjs";

const t = proof("calendar"), SPOIL = process.argv.includes("--spoil");
const maybe = (name, value, standard) => (value === standard && t.chance(50) ? {} : { [name]: value });
let dates = 0, moved = 0, seen = 0;
/** Asks for a date. `right` is the date, and `more` looks at the rest of the reply. */
function date(name, asked, right, more = () => "") {
  dates += 1;
  const move = SPOIL && dates % 50 === 0;
  t.check(name, asked, { test: (reply) => {
    if (move && /^\d{4}-\d\d-\d\d$/.test(reply.value)) { moved += 1; if (dayText(day(reply.value) + 1) !== right) seen += 1; return ""; }
    return reply.value === right ? more(reply) : `the date is ${reply.value}, not ${right}`;
  } });
}
/** A line of the working with these words or this number. */
const says = (...words) => (reply) => { for (const w of words) if (!reply.text.includes(w)) return `the text does not have "${w}"`; return ""; };

// The calendar -----------------------------------------------------------------------------------------------------------
const NAMES = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
const two = (n) => String(n).padStart(2, "0");
const ymd = (n) => dayText(n).split("-").map(Number);
const at = (y, m, d) => day(`${String(y).padStart(4, "0")}-${two(m)}-${two(d)}`);
/** 0 for Monday: seven days are counted off from a Thursday. */
const weekday = (n) => (((n % 7) + 7) % 7 + 3) % 7;
const lastDay = (y, m) => ymd((m === 12 ? at(y + 1, 1, 1) : at(y, m + 1, 1)) - 1)[2];
const isLast = (n) => ymd(n + 1)[2] === 1;
/** So many months on or back, month by month. */
function months(n, count, end) {
  let [y, m, d] = ymd(n);
  for (let k = 0; k < Math.abs(count); k++) { m += count < 0 ? -1 : 1; if (m === 0) { m = 12; y -= 1; } if (m === 13) { m = 1; y += 1; } }
  return at(y, m, end ? lastDay(y, m) : Math.min(d, lastDay(y, m)));
}
const weekends = () => t.one(["saturday sunday", "saturday sunday", "sunday", "friday saturday", "friday", "thursday friday", "none", "sunday saturday"]);
const isOff = (weekend, holidays) => { const off = new Set(weekend === "none" ? [] : weekend.split(" ").map((w) => NAMES.indexOf(w))), free = new Set(holidays); return (n) => off.has(weekday(n)) || free.has(n); };
/** Some holidays around a time, often some in a row, and some twice. */
function holidays(from, to) {
  const list = []; for (let k = t.pick(0, 12); k > 0; k--) { const d = t.pick(from - 5, to + 5); list.push(d); if (t.chance(30)) list.push(d + 1, d + 2); if (t.chance(10)) list.push(d); }
  return list;
}
const words = (list) => (list.length ? list.map(dayText).join(" ") : undefined);

// Working days -----------------------------------------------------------------------------------------------------------
for (let n = 0; n < 220; n++) {
  const from = day(t.date("2000-01-01", "2035-12-31")), to = from + t.one([0, 1, t.pick(0, 14), t.pick(0, 400), t.pick(0, 3000)]), weekend = weekends(), free = holidays(from, to), last_counts = t.one(["yes", "yes", "no"]), off = isOff(weekend, free);
  let count = 0; for (let d = from; last_counts === "yes" ? d <= to : d < to; d++) if (!off(d)) count += 1;
  t.check("working_days", { from: dayText(from), to: dayText(to), weekend, holidays: words(free), ...maybe("last_counts", last_counts, "yes") }, { value: Q(count), exact: true });
}
const free2012 = ["2012-11-22", "2012-12-04", "2013-01-21"]; // Microsoft's page for NETWORKDAYS
for (const [list, right] of [[[], 110], [free2012.slice(0, 1), 109], [free2012, 107]]) t.check("working_days", { from: "2012-10-01", to: "2013-03-01", weekend: "saturday sunday", holidays: list.join(" ") || undefined }, { value: Q(right), exact: true });
t.refuses("working_days", { from: "2026-02-01", to: "2026-01-31", weekend: "none" }); t.refuses("working_days", { from: "2026-02-01", to: "2026-03-31" }, /weekend/); t.refuses("working_days", { from: "2026-02-01", to: "2026-03-31", weekend: "someday" }, /weekend|someday/); t.refuses("working_days", { from: "2026-02-01", to: "2026-03-31", weekend: "sunday", holidays: "2026-02-30" });

for (let n = 0; n < 240; n++) {
  const from = day(t.date("2000-01-01", "2035-12-31")), count = t.one([0, 1, -1, t.pick(-10, 10), t.pick(-300, 300), t.pick(-2000, 2000)]), weekend = weekends(), free = holidays(from + Math.min(0, count * 2), from + Math.max(0, count * 2)), off = isOff(weekend, free);
  let d = from; for (let k = Math.abs(count); k > 0;) { d += Math.sign(count); if (!off(d)) k -= 1; }
  date("add_working_days", { from: dayText(from), count, weekend, holidays: words(free) }, dayText(d));
  if (n % 4 === 0 && count > 0) { // what working_days counts on the way, without the first day, is the count
    const there = ask("working_days", { from: dayText(from + 1), to: dayText(d), weekend, holidays: words(free) });
    t.holds("add_working_days", { from: dayText(from), count, weekend }, Number(there.value) === count, `working_days counts ${there.value ?? there.error} until the day that is ${count} later`);
  }
}
date("add_working_days", { from: "2008-10-01", count: "151", weekend: "saturday sunday" }, "2009-04-30");                                              // Microsoft, WORKDAY
date("add_working_days", { from: "2008-10-01", count: "151", weekend: "saturday sunday", holidays: "2008-11-26 2008-12-04 2009-01-21" }, "2009-05-05");
t.refuses("add_working_days", { from: "2026-01-01", count: "100001", weekend: "sunday" }); t.refuses("add_working_days", { from: "2026-01-01", count: "1.5", weekend: "sunday" }); t.refuses("add_working_days", { from: "2026-01-01", count: "5", weekend: NAMES.join(" ") });

for (let n = 0; n < 240; n++) {
  let on = day(t.date("2000-01-01", "2035-12-31")); if (t.chance(50)) { const [y, m] = ymd(on); on = t.one([at(y, m, 1), at(y, m, 2), at(y, m, lastDay(y, m)), at(y, m, lastDay(y, m)) - 1]); }
  const roll = t.one(["following", "modified-following", "preceding", "modified-preceding"]), weekend = weekends(), free = t.chance(30) ? [] : [...holidays(on - 4, on + 4)], off = isOff(weekend, free);
  const go = (step) => { let d = on; while (off(d)) d += step; return d; }, month = (d) => dayText(d).slice(0, 7);
  let right = go(roll.endsWith("following") ? 1 : -1);
  if (roll.startsWith("modified") && month(right) !== month(on)) right = go(roll.endsWith("following") ? -1 : 1);
  date("business_day", { on: dayText(on), roll, weekend, holidays: words(free) }, dayText(right));
}
t.refuses("business_day", { on: "2026-01-31", roll: "next", weekend: "sunday" }, /roll/); t.refuses("business_day", { on: "2026-01-31", roll: "following", weekend: NAMES.join(" ") }); t.refuses("business_day", { on: "2026-13-31", roll: "following", weekend: "none" });

// Dates ------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 260; n++) {
  let from = day(t.date("1950-01-01", "2060-12-31")); if (t.chance(40)) { const [y, m] = ymd(from); from = at(y, m, lastDay(y, m)) - t.one([0, 0, 1, 2]); }
  const unit = t.one(["day", "week", "month", "month", "year"]), day_ = t.one(["same", "same", "last"]), count = unit === "day" ? t.pick(-20000, 20000) : unit === "week" ? t.pick(-2000, 2000) : unit === "month" ? t.one([0, t.pick(-30, 30), t.pick(-500, 500)]) : t.pick(-40, 40);
  const inMonths = unit === "month" || unit === "year", right = inMonths ? months(from, unit === "year" ? count * 12 : count, day_ === "last") : from + count * (unit === "week" ? 7 : 1);
  date("date_after", { from: dayText(from), count, ...maybe("unit", unit, "day"), ...(inMonths ? maybe("day", day_, "same") : {}) }, dayText(right));
}
date("date_after", { from: "2024-02-29", count: "1", unit: "year" }, "2025-02-28"); date("date_after", { from: "2025-02-28", count: "-12", unit: "month", day: "last" }, "2024-02-29");
t.refuses("date_after", { from: "2026-01-01", count: "1000001" }); t.refuses("date_after", { from: "2026-01-01", count: "0.5" }); t.refuses("date_after", { from: "2026-01-01", count: "5", unit: "hour" }, /unit/); t.refuses("date_after", { from: "2026-01-01", count: "-1000000", unit: "year" });
for (let n = 0; n < 130; n++) { const on = day(t.date("1900-01-01", "2150-12-31")), k = weekday(on); t.check("day_of_week", { on: dayText(on) }, { value: Q(k + 1), exact: true, has: new RegExp(NAMES[k], "i") }); }
t.check("day_of_week", { on: "1969-07-20" }, { value: Q(7), exact: true, has: /Sunday/ }); t.check("day_of_week", { on: "2000-01-01" }, { value: Q(6), exact: true }); t.refuses("day_of_week", { on: "2026-02-29" });

// Financial years --------------------------------------------------------------------------------------------------------
for (let n = 0; n < 200; n++) {
  const start_month = t.one([1, 4, 4, 7, 10, t.pick(1, 12)]), start_day = t.one([1, 1, 1, 6, 28, t.pick(1, 28)]);
  let on = day(t.date("2000-01-01", "2040-12-31")); if (t.chance(40)) on = at(t.pick(2000, 2040), start_month, start_day) + t.one([0, -1, 1]);
  let first = on; while (ymd(first)[1] !== start_month || ymd(first)[2] !== start_day) first -= 1;
  let next = on + 1; while (ymd(next)[1] !== start_month || ymd(next)[2] !== start_day) next += 1;
  let month = 1; for (let d = first + 1; d <= on; d++) if (ymd(d)[2] === start_day) month += 1;
  const numbers = [next - first, on - first + 1, month, Math.ceil(month / 3)];
  date("financial_year", { on: dayText(on), start_month, ...maybe("start_day", start_day, 1) }, dayText(first), (reply) => {
    const lines = reply.answer.steps.map((s) => `${s.shown} ${s.value}`).join(" | ");
    for (const x of numbers) if (!new RegExp(`(^|[^\\d.])${x}([^\\d.]|$)`).test(lines)) return `no line has ${x} (days, day, month and quarter are ${numbers.join(", ")}): ${lines}`;
    return says(dayText(next - 1))(reply);
  });
}
for (const bad of [{ start_month: "0" }, { start_month: "13" }, { start_day: "29" }, { start_day: "0" }, { start_month: undefined }]) t.refuses("financial_year", { on: "2026-02-10", start_month: "4", ...bad });
for (let n = 0; n < 130; n++) {
  const first = at(t.pick(2000, 2040), t.pick(1, 12), t.one([1, 1, 28, t.pick(1, 28)])), every = t.one(["month", "quarter", "half-year", "year"]), step = { month: 1, quarter: 3, "half-year": 6, year: 12 }[every], rows = [];
  for (let m = 0; m < 12; m += step) { const a = months(first, m), b = months(first, m + step) - 1; rows.push([dayText(a), dayText(b), Q(b - a + 1)]); }
  t.check("periods_of_year", { first: dayText(first), every }, { value: rows.reduce((a, r) => a.add(r[2]), Q(0)), exact: true, test: (r) => rowsFault(r, rows) });
}
t.refuses("periods_of_year", { first: "2026-01-29", every: "month" }); t.refuses("periods_of_year", { first: "2026-01-01" }, /every/);

// Coupons ----------------------------------------------------------------------------------------------------------------
const A_YEAR = { month: 12, quarter: 4, "half-year": 2, year: 1 };
/** All coupon dates from the last one on or before settle, by going back from the maturity. */
function coupons(settle, maturity, every, rule) {
  const step = 12 / A_YEAR[every], end = rule === "last" && isLast(maturity), list = [maturity];
  for (let k = 1; list[0] > settle; k++) list.unshift(months(maturity, -k * step, end));
  return list;
}
const february = (n) => ymd(n)[1] === 2 && isLast(n);
function thirty(from, to, rule) {
  let [y1, m1, d1] = ymd(from), [y2, m2, d2] = ymd(to);
  if (rule === "euro") { if (d1 === 31) d1 = 30; if (d2 === 31) d2 = 30; }
  else { if (rule === "us" && february(from)) { if (february(to)) d2 = 30; d1 = 30; } if (d2 === 31 && d1 >= 30) d2 = 30; if (d1 === 31) d1 = 30; }
  return (y2 - y1) * 360 + (m2 - m1) * 30 + d2 - d1;
}
function bond() {
  let maturity = day(t.date("2020-01-01", "2055-12-31")); if (t.chance(45)) { const [y, m] = ymd(maturity); maturity = at(y, m, lastDay(y, m)) - t.one([0, 0, 0, 1, 2]); }
  const every = t.one(Object.keys(A_YEAR)), rule = t.one(["same", "last"]), step = 12 / A_YEAR[every];
  let settle = maturity - t.one([1, t.pick(1, 400), t.pick(1, 4000), t.pick(1, 11000)]);
  if (t.chance(25)) settle = months(maturity, -step * t.pick(1, 20), rule === "last" && isLast(maturity)) + t.one([0, 0, -1, 1]); // at a coupon, or a day beside it
  if (settle >= maturity) settle = maturity - 1;
  return { settle, maturity, every, rule, asked: { settle: dayText(settle), maturity: dayText(maturity), every, ...maybe("day", rule, "same") } };
}
for (let n = 0; n < 240; n++) {
  const b = bond(), list = coupons(b.settle, b.maturity, b.every, b.rule), which = t.one(["next", "last"]);
  date("coupon_dates", { ...b.asked, ...maybe("which", which, "next") }, dayText(list[which === "next" ? 1 : 0]), says(...(list.length < 30 ? list : [list[0], list[1], list.at(-1)]).map(dayText)));
}
for (let n = 0; n < 160; n++) { const b = bond(); t.check("coupon_count", b.asked, { value: Q(coupons(b.settle, b.maturity, b.every, b.rule).length - 1), exact: true }); }
for (let n = 0; n < 400; n++) {
  const b = bond(), [last, next] = coupons(b.settle, b.maturity, b.every, b.rule), count_by = t.one(["actual", "act360", "act365", "us", "euro", "bond"]), which = t.one(["gone", "whole", "left"]), real = /^act/.test(count_by);
  const whole = count_by === "actual" ? Q(next - last) : Q(count_by === "act365" ? 365 : 360).div(A_YEAR[b.every]), gone = Q(real ? b.settle - last : thirty(last, b.settle, count_by)), left = real ? Q(next - b.settle) : whole.sub(gone).max(0);
  const all = { gone, whole, left };
  t.check("coupon_days", { ...b.asked, count_by, ...maybe("which", which, "gone") }, { value: all[which], test: (r) => { for (const [k, x] of Object.entries(all)) if (!r.answer.steps.some((s) => /^-?\d+(\.\d+)?$/.test(s.value) && Q(s.value).sub(x).abs().lt(Q("0.0000001")))) return `no line has ${k}, ${x.text(8)}`; return ""; } });
}
// Microsoft's pages for COUPDAYBS, COUPDAYS, COUPDAYSNC, COUPNCD, COUPPCD and COUPNUM.
const paper = { settle: "2011-01-25", maturity: "2011-11-15", every: "half-year" };
for (const [which, right] of [["gone", 71], ["whole", 181], ["left", 110]]) t.check("coupon_days", { ...paper, count_by: "actual", which }, { value: Q(right), exact: true });
date("coupon_dates", paper, "2011-05-15"); date("coupon_dates", { ...paper, which: "last" }, "2010-11-15");
t.check("coupon_count", { settle: "2007-01-25", maturity: "2008-11-15", every: "half-year" }, { value: Q(4), exact: true });
for (const name of ["coupon_dates", "coupon_days", "coupon_count"]) {
  const good = { ...paper, ...(name === "coupon_days" ? { count_by: "actual" } : {}) };
  t.refuses(name, { ...good, settle: paper.maturity }); t.refuses(name, { ...good, settle: "2012-01-01" }); t.refuses(name, { ...good, every: "week" }, /every/); t.refuses(name, { ...good, every: undefined }, /every/); t.refuses(name, { ...good, day: "first" }, /day/);
}
t.refuses("coupon_days", paper, /count_by/);

examples(t, (f) => f.group === "Working days and coupon dates");
if (SPOIL) { console.log(`${moved} dates were moved on purpose, and ${seen} of these were found`); if (!moved || moved !== seen) process.exit(0); }
t.end();
