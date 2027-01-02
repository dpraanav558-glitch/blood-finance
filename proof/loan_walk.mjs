// What the proofs of the loans share: money in whole units of its last place, a loan that is walked row by row, the equal
// payment from a linear equation, yearly rates by halving, days by seven rules, and a comparison of every cell.
// This is no proof by itself: loan_shapes.mjs and loan_changes.mjs use it.
//
// The equal payment is found without its usual formula. What is owed after k payments of p is a straight line in p:
// the loan with its interest, less p times (the first payment with its interest + ... + the last one). Both are added up
// period by period as whole numbers, and p is where the line meets 0.
import { Q, day, dayText } from "./kit.mjs";

/** Thrown where the library must say no. */
export class No extends Error {}
export const PERIODS = { week: 52, fortnight: 26, month: 12, quarter: 4, "half-year": 2, year: 1 };

const size = (x) => (x < 0n ? -x : x);
/** top / bottom to a whole number, in the five ways. */
export function whole(top, bottom, how) {
  if (bottom < 0n) [top, bottom] = [-top, -bottom];
  const all = size(top), w = all / bottom, rest = all % bottom, twice = 2n * rest;
  const up = { "half-up": twice >= bottom, "half-even": twice > bottom || (twice === bottom && w % 2n === 1n), "half-down": twice > bottom, up: rest > 0n, down: false }[how];
  return (top < 0n ? -1n : 1n) * (up ? w + 1n : w);
}

const WAYS = { "": "half-up", up: "up", down: "down", "half even": "half-even", "half down": "half-down", "half up": "half-up" };
/** Money by a rounding such as "2", "0 up" or "none": numbers of its last place. `none` keeps 15 places, half to even. */
export function money(round = "2") {
  const m = /^(\d+) ?(.*)$/.exec(round), none = round === "none", places = none ? 15 : Number(m[1]), how = none ? "half-even" : WAYS[m[2]];
  const unit = 10n ** BigInt(places);
  const w = {
    round, none, places, how, unit,
    of: (x) => { const q = Q(x ?? 0); return whole(q.top * unit, q.bottom, how); },
    cut: (x) => { const q = Q(x); return whole(q.top * unit, q.bottom, "down"); },
    raise: (x) => { const q = Q(x); return whole(q.top * unit, q.bottom, "up"); },
    share: (units, top, bottom) => whole(units * top, bottom, how),
    q: (units) => Q(units, unit),
  };
  return w;
}

/** The rate of one period as a fraction a / b without common parts. */
export function rate(percent, every = "month") {
  const q = Q(percent).div(100 * PERIODS[every]);
  return { a: q.top, b: q.bottom, q };
}
/** (1 + i)^k x b^k, and all payments of 1 with their interest x b^(k-1), added up period by period. */
function grown({ a, b }, k) {
  const g = b + a;
  let all = 1n, s = 1n, bs = 1n;
  for (let j = 1; j < k; j++) { bs *= b; s = s * g + bs; }
  for (let j = 0; j < k; j++) all *= g;
  return { all, s, bs };
}
/** The equal payment that brings `owed` to `last` with k payments, as top / bottom in the units of `owed`. */
export function level(owed, i, k, last = 0n) {
  const { all, s, bs } = grown(i, k);
  return [owed * all - last * bs * i.b, i.b * s];
}
export const equal = (w, owed, i, k) => (k < 1 ? 0n : whole(...level(owed, i, k), w.how));
export const interestOf = (w, owed, i) => whole(owed * i.a, i.b, w.how);

/**
 * Walks through a loan. `pay(k, owed, interest)` is what is paid in period k; number `count` takes the rest. Without a
 * count it goes on until nothing is owed, says no when a payment is not above the interest, and takes a small rest with it.
 */
export function walk(w, owed, i, pay, { count, from = 1, given = typeof i === "function" ? i : () => i, free = () => false, strict = count === undefined, most = 5200 } = {}) {
  const rows = [];
  for (let k = from; owed > 0n; k++) {
    if (rows.length > most) throw new No("it takes too long");
    const interest = free(k) ? 0n : interestOf(w, owed, given(k)), due = owed + interest;
    let paid = pay(k, owed, interest);
    if (strict && !free(k) && paid <= interest && paid < due) throw new No("the payment is not above the interest");
    if (k === count || paid >= due) paid = due;
    else if (count === undefined && paid > 0n && (due - paid) * 100n < paid) paid = due;
    rows.push({ n: k, before: owed, interest, principal: paid - interest, paid, after: due - paid });
    owed = due - paid;
    if (k === count) break;
  }
  return rows;
}
export const add = (rows, part) => rows.reduce((all, r) => all + (r[part] ?? 0n), 0n);
/** A loan with equal payments, or with a payment that is given, and `count` of them. */
export const normal = (w, owed, i, count, payment = equal(w, owed, i, count)) => walk(w, owed, i, () => payment, { count });
export const owedAfter = (rows, k, loan) => (k === 0 ? loan : rows[k - 1] ? rows[k - 1].after : 0n);

export const COLUMNS = ["number", "owed before", "interest", "principal", "payment", "owed after"];
export const planRow = (r) => [String(r.n), r.before, r.interest, r.principal, r.paid, r.after];
/** The table Plan: every row, and the total. */
export const planTable = (rows) => ({ columns: COLUMNS, rows: [...rows.map(planRow), ["total", null, add(rows, "interest"), add(rows, "principal"), add(rows, "paid"), null]] });
/** The same with a column more after the number. */
export const planWith = (name, rows, of, total = null) => {
  const { columns, rows: all } = planTable(rows);
  return { columns: ["number", name, ...columns.slice(1)], rows: all.map((r, k) => [r[0], k < rows.length ? of(rows[k]) : total, ...r.slice(1)]) };
};

// A yearly rate, by halving, with 90 decimals -----------------------------------------------------------------------------
const FINE = 10n ** 90n, fine = (x) => (Q(x).top * FINE) / Q(x).bottom;
/** The rate for one period at which k payments of `pay` and `extra` with the last one are worth `today`. */
export function rateOf(today, pay, k, extra = 0) {
  today = fine(today); pay = fine(pay); extra = fine(extra);
  const worth = (r) => {
    const v = (FINE * FINE) / (FINE + r);
    let power = FINE, s = 0n;
    for (const bit of k.toString(2)) {
      s += (s * power) / FINE; power = (power * power) / FINE;
      if (bit === "1") { s = ((FINE + s) * v) / FINE; power = (power * v) / FINE; }
    }
    return (pay * s + extra * power) / FINE;
  };
  if (worth(0n) <= today) return Q(0);
  let low = 0n, high = FINE;
  while (worth(high) > today) high *= 2n;
  while (high - low > 10n ** 50n) { const mid = (low + high) / 2n; if (worth(mid) > today) low = mid; else high = mid; }
  return Q(low, FINE);
}

// Days ------------------------------------------------------------------------------------------------------------------
export const RULES = ["act365", "act360", "actact", "bond", "us", "euro", "isda"];
const parts = (n) => dayText(n).split("-").map(Number);
const monthEnd = (n) => parts(n + 1)[2] === 1;
const leap = (y) => day(`${y + 1}-01-01`) - day(`${y}-01-01`) === 366;
/** Days from a to b (numbers of days since 1970) and the part of a year, by a rule. */
export function between(a, b, rule, matures) {
  if (a === b) return { days: 0, part: Q(0) };
  if (rule === "act365" || rule === "act360") return { days: b - a, part: Q(b - a).div(rule === "act365" ? 365 : 360) };
  if (rule === "actact") {
    let part = Q(0);
    for (let at = a; at < b;) { const y = parts(at)[0], end = Math.min(b, day(`${y + 1}-01-01`)); part = part.add(Q(end - at).div(leap(y) ? 366 : 365)); at = end; }
    return { days: b - a, part };
  }
  const [y1, m1, d1] = parts(a), [y2, m2, d2] = parts(b), february = (n, m) => m === 2 && monthEnd(n);
  let first = d1, last = d2;
  if (rule === "bond") { first = Math.min(first, 30); if (first === 30) last = Math.min(last, 30); }
  else if (rule === "euro") { first = Math.min(first, 30); last = Math.min(last, 30); }
  else if (rule === "us") {
    if (february(a, m1)) { if (february(b, m2)) last = 30; first = 30; }
    if (last === 31 && first >= 30) last = 30;
    first = Math.min(first, 30);
  } else { if (monthEnd(a)) first = 30; if (monthEnd(b) && !(february(b, m2) && b === matures)) last = 30; }
  const days = 360 * (y2 - y1) + 30 * (m2 - m1) + last - first;
  return { days, part: Q(days).div(360) };
}
/** The k-th date after `first`, counted from the first one each time. */
export function later(first, every, k, last = false) {
  if (every === "week" || every === "fortnight") return first + k * (every === "week" ? 7 : 14);
  const [y, m, d] = parts(first), months = y * 12 + (m - 1) + (k * 12) / PERIODS[every];
  const next = day(`${String(Math.floor((months + 1) / 12)).padStart(4, "0")}-${String(((months + 1) % 12) + 1).padStart(2, "0")}-01`), length = parts(next - 1)[2];
  return next - length - 1 + (last && monthEnd(first) ? length : Math.min(d, length));
}

// Comparing ---------------------------------------------------------------------------------------------------------------
const CLOSE = Q(11n, 10n ** 16n);
/** How far a number with 15 decimals may be off: one in the last place, and for very large ones the 24th digit. */
const off = (want) => CLOSE.max(want.abs().div(10n ** 24n));
/** What a cell or line says, against the right one: a whole number of units of `w`, a fraction (15 decimals), words, or nothing. */
export function cellFault(w, given, want) {
  if (want === null || want === "") return given === null || given === "" ? "" : `"${given}" and not empty`;
  if (given === null || given === undefined) return `empty and not ${typeof want === "bigint" ? w.q(want) : want}`;
  if (typeof want === "string") return given === want ? "" : `"${given}" and not "${want}"`;
  const m = /^(-?)(\d+)(?:\.(\d+))?%?$/.exec(String(given).replace(/,(?=\d)/g, ""));
  if (!m) return `"${given}" and not a number`;
  if (typeof want === "number") return !m[3] && Number(m[1] + m[2]) === want ? "" : `${given} and not ${want}`;
  if (typeof want === "bigint" && w.none) return Q(m[0].replace("%", "")).sub(w.q(want)).abs().cmp(Q(w.slack ?? 0n, w.unit)) <= 0 ? "" : `${given} and not ${w.q(want)}`;
  if (typeof want === "bigint") {
    const d = (m[3] ?? "").replace(/0+$/, "");
    if (d.length <= w.places && BigInt(m[1] + m[2] + d.padEnd(w.places, "0")) === want) return m[1] && want === 0n ? "a 0 with a minus" : "";
    return `${given} and not ${w.q(want)}`;
  }
  return Q(m[0].replace("%", "")).sub(want).abs().cmp(w.none ? off(want).max(Q(w.slack ?? 0n, w.unit)) : off(want)) <= 0 ? "" : `${given} and not ${want.text(18)}`;
}

/** A printed line typed into a calculator gives what is printed, or the number that the note tells from before the rounding. */
function lineFault(t, w, step) {
  const why = t.line(step), m = why && /before (?:that|the rounding) it is (-?[\d,]+(?:\.\d+)?)/.exec(step.note ?? "");
  if (!m) return why;
  const before = m[1].replace(/,/g, ""), moved = Q(String(step.shown).replace(/,/g, "")).sub(before), unit = Q(1n, w.unit);
  if (moved.abs().gt(unit) || (w.how === "down" && moved.mul(Q(before).sign || 1).sign > 0) || (w.how === "up" && moved.mul(Q(before).sign || 1).sign < 0)) return `${why}, and the note says ${before}`;
  return t.line({ ...step, shown: before, value: before });
}

/**
 * Asks the library and compares everything: `make()` gives { value, steps: [[name, value], ...], tables: { name: {columns, rows} } },
 * or throws No where the library has to refuse. Money is in units of `w`, a fraction is a number with 15 decimals.
 * The lines must be these, in this order. `cut` names lines that are always rounded down.
 */
export function compare(t, w, name, inputs, make) {
  let right;
  try { right = make(); } catch (e) { if (!(e instanceof No)) throw e; t.refuses(name, inputs); return null; }
  const most = [right.value, ...right.steps.map((s) => s[1]), ...Object.values(right.tables ?? {}).flatMap((x) => x.rows.flat())].reduce((m, x) => (typeof x === "bigint" && size(x) > m ? size(x) : m), 0n) / w.unit;
  // Debts that grow beyond all measure, and 15 decimals behind more than 13 digits, are left out: 28 digits are kept.
  if (most > (w.none ? 10n ** 12n : 10n ** 17n)) return null;
  // Without rounding, one in the 15th place of a payment grows with interest until the end: so much may differ.
  if (w.none) {
    const percents = [inputs.percent, inputs.later_percent, inputs.new_percent, inputs.other_percent, ...String(inputs.changes ?? "").matchAll(/=([\d.]+)/g)].map((x) => Number(Array.isArray(x) ? x[1] : x ?? 0));
    const grows = (1 + Math.max(...percents) / 100 / PERIODS[inputs.every ?? "month"]) ** (Math.max(Number(inputs.count ?? 0), Number(inputs.new_count ?? 0)) + Number(inputs.periods ?? 0));
    if (grows > 1e6) return null;
    w.slack = (1n + most / 10n ** 6n) * BigInt(Math.ceil(grows)) * (right.loose ?? 1n);
  }
  const value = typeof right.value === "bigint" ? w.q(right.value) : Q(right.value);
  const test = (reply) => {
    const bad = cellFault(w, reply.value, right.value);
    if (bad) return `the value is ${bad}`;
    const steps = reply.answer?.steps ?? [], names = right.steps.map((s) => s[0]);
    if (steps.map((s) => s.name).join("; ") !== names.join("; ")) return `the lines are ${steps.map((s) => s.name).join("; ")}\n      and not ${names.join("; ")}`;
    for (const [k, [line, want]] of right.steps.entries()) { const why = cellFault(w, steps[k].value, want); if (why) return `the line "${line}" is ${why}`; }
    const tables = reply.answer?.tables ?? [], wanted = Object.entries(right.tables ?? {});
    if (tables.map((x) => x.name).join("; ") !== wanted.map((x) => x[0]).join("; ")) return `the tables are ${tables.map((x) => x.name).join("; ")}, not ${wanted.map((x) => x[0]).join("; ")}`;
    for (const [k, [title, want]] of wanted.entries()) {
      const table = tables[k];
      if (table.columns.join("; ") !== want.columns.join("; ")) return `the columns of ${title} are ${table.columns.join("; ")}, not ${want.columns.join("; ")}`;
      for (let r = 0; r < Math.max(table.rows.length, want.rows.length); r++) {
        const a = table.rows[r], b = want.rows[r];
        if (!a || !b) return `the table ${title} has ${table.rows.length} rows, not ${want.rows.length}`;
        for (const c of want.columns.keys()) { const why = cellFault(w, a[c], b[c]); if (why) return `${title} / row ${r + 1} (${b[0]}) / ${want.columns[c]} is ${why}`; }
      }
    }
    for (const s of steps) { const why = lineFault(t, right.cut?.includes(s.name) ? { ...w, how: "down" } : w, s); if (why) return why; }
    return right.test?.(reply) ?? "";
  };
  return t.check(name, inputs, { value, exact: typeof right.value === "bigint" && !w.none, within: Q("0.000000000000002"), test, has: right.has, lines: false });
}

/** Random roundings, loans, rates and numbers of payments that the two proofs use. */
export const draws = (t) => ({
  round: () => t.one([undefined, undefined, "2", "2", "0 up", "2 down", "none", "2 half even", "2 half down", "0", "3", "0 down", "2 up", "none"]),
  loan: () => t.one([() => t.decimal(1000, 1000000, 2), () => String(t.pick(1, 99) * 10 ** t.pick(2, 7)), () => t.decimal(50, 5000, 3), () => t.decimal(100000, 90000000, 0), () => t.decimal(1e9, 9e12, 2)])(),
  percent: () => t.one([() => "0", () => t.decimal(1, 24, 2), () => t.decimal(1, 24, 2), () => t.decimal(3, 14, 1), () => String(t.pick(1, 20)), () => t.decimal(0, 1, 4), () => t.decimal(24, 200, 2), () => t.decimal(2, 12, 8)])(),
  count: () => t.one([() => t.pick(1, 3), () => t.pick(2, 24), () => t.pick(2, 24), () => t.pick(12, 72), () => t.pick(60, 240)])(),
  every: () => t.one([undefined, undefined, "month", "week", "fortnight", "quarter", "half-year", "year"]),
});
/** Inputs without those that are left out. */
export const inputsOf = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));
/** A loan has payments for 100 years at most. */
export const fit = (o) => { const most = 100 * PERIODS[o.every ?? "month"]; return o.count > most ? { ...o, count: 1 + (o.count % most) } : o; };
