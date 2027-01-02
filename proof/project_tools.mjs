// What projects.mjs and project_risk.mjs share. No proof itself. Nothing here comes from the code of the library.
//
//   growth, left     1 + a percentage / 100, and what 1 of a later year is worth today
//   place, worth     every payment stands in a list with its year, and each one is discounted by itself
//   zeros            all rates of return: Sturm's theorem on whole numbers counts them, and halving finds each one
//   single           the one rate of a list with one change of sign, by halving with 100 decimals
//   writing          what is written off year by year, with the book value carried along
//   project          adds to a proof a check of whole tables and lines, in which rounded money must be right to the last digit
import { evaluate, ONE } from "./calculator.mjs";
import { proof, Q, sum } from "./kit.mjs";
import { WAYS, money } from "./rounding.mjs";

const isQ = (x) => x !== null && typeof x === "object" && typeof x.top === "bigint";
const plain = (text) => String(text ?? "").replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
const numeric = (x) => /^-?\d+(\.\d+)?$/.test(plain(x));
export const growth = (percent) => Q(percent).div(100).add(1);
const LONG = 10n ** 130n;
/** What 1 of the years 0 to n is worth today. Exact for short times, and with 130 decimals for long ones. */
export function left(percent, n) {
  const g = growth(percent), all = [Q(1)];
  for (let y = 1; y <= n; y++) { const next = all[y - 1].div(g); all.push(y < 30 ? next : Q((next.top * LONG) / next.bottom, LONG)); }
  return all;
}
/** The value today of payments [year, amount]. */
export const worth = (list, percent) => { const f = left(percent, Math.max(0, ...list.map((x) => x[0]))); return sum(list.map(([y, x]) => Q(x).mul(f[y]))); };
export const inOrder = (flows) => flows.map((x, y) => [y, Q(x)]);

// Rates of return --------------------------------------------------------------------------------------------------------
const size = (x) => (x < 0n ? -x : x);
/** The amounts as whole numbers, without the zeros at both ends. */
function wholes(flows) {
  const all = flows.map((x) => Q(x)), gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
  const common = all.reduce((c, x) => (c / gcd(c, x.bottom)) * x.bottom, 1n), list = all.map((x) => x.top * (common / x.bottom));
  while (list.length && list[0] === 0n) list.shift();
  while (list.length && list.at(-1) === 0n) list.pop();
  return list;
}
const turns = (row) => { const s = row.filter((x) => x !== 0n); return s.filter((x, i) => i && x > 0n !== s[i - 1] > 0n).length; };
export const turnsOf = (flows) => turns(wholes(flows));
/** The sign of the amounts at a growth, a fraction above 0. */
export function signAt(list, x) { let total = 0n, scale = 1n; for (const a of list) { total = total * x.top + a * scale; scale *= x.bottom; } return total; }
function chainOf(p) {
  const slim = (q) => { let c = 0n; for (const x of q) for (let r = size(x); r;) [c, r] = [r, c % r]; return q.map((x) => x / c); };
  const rest = (a, b) => { a = [...a]; while (a.length >= b.length) { if (a[0] !== 0n) { const top = b[0] < 0n ? -a[0] : a[0], s = size(b[0]); a = a.map((x, i) => x * s - (b[i] ?? 0n) * top); } a.shift(); } while (a.length && a[0] === 0n) a.shift(); return a; };
  const chain = [slim(p), slim(p.slice(0, -1).map((x, i) => x * BigInt(p.length - 1 - i)))];
  for (;;) { const r = rest(chain.at(-2), chain.at(-1)); if (!r.length) return chain; chain.push(slim(r.map((x) => -x))); }
}
/** All rates of return above -100%, in percent and rising, from the signs of exact numbers. */
export function zeros(flows) {
  const p = wholes(flows);
  if (p.length < 2 || turns(p) === 0) return [];
  if (turns(p) === 1) return [single(flows)];
  const chain = chainOf(p), most = p.reduce((m, x) => (size(x) > m ? size(x) : m), 0n);
  // The ends have a large prime below the line, so that no step of the halving falls on a zero that is a short number.
  const PRIME = 1000000007n, low = Q(1n, (most / size(p.at(-1)) + 2n) * PRIME), high = Q((most / size(p[0]) + 2n) * PRIME + 1n, PRIME);
  const at = (x) => turns(chain.map((q) => signAt(q, x)));
  const found = [];
  const look = (a, va, b, vb, steps) => {
    if (va === vb) return;
    if (steps === 0) { found.push(a.sub(1).mul(100)); return; }
    const mid = a.add(b).div(2), vm = at(mid);
    look(a, va, mid, vm, steps - 1); look(mid, vm, b, vb, steps - 1);
  };
  look(low, at(low), high, at(high), 110 + String(most).length * 3);
  return found;
}
const D = 10n ** 100n;
/** The only rate of amounts with one change of sign, in percent. */
export function single(flows) {
  const p = wholes(flows), most = p.reduce((m, x) => (size(x) > m ? size(x) : m), 0n);
  const value = (x) => p.reduce((v, a) => (v * x) / D + a * D, 0n);
  let low = D / (most / size(p.at(-1)) + 2n), high = (most / size(p[0]) + 2n) * D;
  if (value(D) === 0n) return Q(0);
  const up = value(high) > 0n;
  for (let i = 0; i < 400 && high - low > 1n; i++) { const mid = (low + high) / 2n; if (value(mid) > 0n === up) high = mid; else low = mid; }
  return Q(low - D, D).mul(100);
}
/** The time until the total is no longer below 0, with the money of a year coming in evenly; null when never, and "none" when it never was below 0. */
export function backAfter(flows) {
  let total = Q(0), below = false;
  for (const [y, x] of flows.entries()) {
    const next = total.add(x);
    if (total.sign < 0 && next.sign >= 0) return Q(y - 1).add(total.neg().div(x));
    if (next.sign < 0) below = true;
    total = next;
  }
  return below ? null : "none";
}
export const signsOf = (flows) => wholes(flows);

// Writing off ------------------------------------------------------------------------------------------------------------
/** What is written off in each of the years, and the book value at the end. */
export function writing(price, years, way) {
  const out = []; let book = Q(price);
  const life = way.life === undefined ? years : Number(way.life), residual = Q(way.residual ?? 0);
  for (let y = 1; y <= years; y++) {
    let off = Q(0);
    if (way.method === "straight" && y <= life) off = Q(price).sub(residual).div(life);
    if (way.method === "declining" && y <= life) { const over = book.sub(residual).max(0); off = y === life ? over : book.percent(way.write_percent).min(over); }
    if (way.method === "own") off = Q(way.write_off[y - 1] ?? 0);
    out.push(off); book = book.sub(off);
  }
  return { off: out, book };
}

// The proof with its tools --------------------------------------------------------------------------------------------------
/** A cell or a line with money: right to the last digit when it is rounded. */
export const coin = (x, round, hair = HAIR) => {
  if (round === "none") return Q(x);
  const right = { exact: money(x, round) }, places = Number(round.split(" ")[0]), half = Q(x).mul(2n * 10n ** BigInt(places));
  if (half.bottom === 1n) return right; // exactly on a border: there is one answer
  // A hair beside a border, and not on it: what is smaller than the 15th decimal may be taken for noise.
  const a = money(Q(x).sub(hair), round), b = money(Q(x).add(hair), round);
  return a.eq(b) ? right : new Set([right, { exact: a }, { exact: b }, { exact: money(half.round(0).div(2n * 10n ** BigInt(places)), round) }]);
};
const HAIR = Q("0.000000000000002");
/** An amount as it was typed in. */
export const typed = (x, round) => coin(x, round);
export function project(title) {
  const t = proof(title), SPOIL = process.argv.includes("--spoil");
  let seen = 0, changed = 0, missed = 0;
  t.maybe = (name, value, standard) => (String(value) === String(standard) && t.chance(50) ? {} : { [name]: value });
  t.way = () => t.one(WAYS);
  t.list_ = (list) => (t.chance(50) ? list.map(String).join(" ") : list.map(String));
  /** Rows as objects, or as text with the cells in the order of the columns. */
  t.rows = (columns, rows) => {
    const open = rows.every((r) => columns.every((c) => !/[=;\n]/.test(String(r[c] ?? ""))));
    if (!open || t.chance(40)) return rows.map((r) => Object.fromEntries(Object.entries(r).filter(([, v]) => v !== undefined).map(([k, v]) => [k, String(v)])));
    return rows.map((r) => { const cells = columns.map((c) => String(r[c] ?? "")); while (cells.at(-1) === "") cells.pop(); return cells.join("="); }).join(";");
  };
  t.cash = () => t.one([() => "0", () => t.decimal(0, 100), () => t.decimal(0, 100000), () => String(t.pick(1, 300) * 500), () => t.decimal(0, 50000000), () => "100", () => t.decimal(0, 1000, 5), () => String(t.pick(1, 9))])();
  t.more = () => { const x = t.cash(); return Q(x).sign ? x : "1"; };
  t.rate = () => t.one(["0", "10", "12", "8", "5", "25", "100", () => t.decimal(0, 30), () => t.decimal(0, 20, 4), () => String(t.pick(1, 40)), () => t.decimal(0, 1000, 1)].map((x) => (typeof x === "string" ? () => x : x)))();
  t.taxed = () => t.one(["0", "0", "30", "25", "34", "100", t.decimal(0, 100), String(t.pick(1, 60))]);
  /** Amounts with the first one paid out. */
  t.flows = (least, most) => t.list(least, most, (i) => { const x = t.cash(); return i === 0 ? (t.chance(92) ? `-${Q(x).sign ? x : "1000"}` : x) : t.chance(85) || !Q(x).sign ? x : `-${x}`; });

  const fits = (given, want, within) => {
    if (want === null) return given === null || given === undefined || given === "";
    if (want instanceof Set) return [...want].some((w) => fits(given, w, within));
    if (isQ(want?.rate)) { // a rate of return has 8 decimals, and one less for every ten times more growth
      if (!numeric(given)) return false;
      const whole = growth(want.rate).abs().floor().top, places = Math.max(0, 8 - (whole > 0n ? String(whole).length : 0));
      return Q(plain(given)).sub(want.rate).abs().cmp(Q(1n, 2n * 10n ** BigInt(places))) <= 0;
    }
    if (isQ(want?.near)) return numeric(given) && Q(plain(given)).sub(want.near).abs().cmp(want.by) <= 0; // may be off by this amount
    if (isQ(want?.exact)) return numeric(given) && Q(plain(given)).eq(want.exact);
    if (!isQ(want)) return String(given ?? "") === String(want);
    if (!numeric(given)) return false;
    const off = Q(plain(given)).sub(want).abs();
    if (want.sign === 0) return off.lt("0.000000000001");
    return off.cmp(Q(1n, 10n ** 14n)) <= 0 || off.cmp(want.abs().mul(within)) <= 0;
  };
  const says = (want) => (want instanceof Set ? [...want].map(says).join(" or ") : isQ(want?.exact) ? want.exact.text() : isQ(want?.near) ? want.near.text(18) : isQ(want?.rate) ? `${want.rate.text(12)}, as a rate of return` : isQ(want) ? want.text(18) : want);
  // A result with 15 decimals or 16 digits may be printed with a few more than its value has, and one with 20 digits comes from
  // printed numbers; both are right to the last digit that is given.
  const strict = t.line;
  t.line = (s) => {
    const a = plain(s.shown), b = plain(s.value), digits = (x) => (x.split(".")[1] ?? "").length;
    return digits(a) >= 15 && numeric(a) && numeric(b) && Q(a).sub(b).abs().cmp(Q(1n, 2n * 10n ** 15n).max(Q(a).abs().mul(Q(1n, 2n * 10n ** 15n)))) <= 0 ? strict({ ...s, value: a }) : strict(s);
  };
  /** Every printed formula, typed in; a line that was rounded says what it was before. */
  t.printed = (reply) => {
    for (const s of reply.answer?.steps ?? []) {
      const before = /(?:before (?:that|rounding) it (?:is|was)|rounded from|before that) (-?[\d,]+(?:\.\d+)?)/.exec(s.note ?? "")?.[1].replace(/,/g, "");
      if (before === undefined) { const why = t.line(s); if (why) return why; continue; }
      let typed; try { typed = Q(evaluate(s.formula), ONE); } catch (e) { if (/words/.test(e.message)) continue; return `${s.name}: ${s.formula}: ${e.message}`; }
      const places = (before.split(".")[1] ?? "").length, last = Q(10).pow(-places);
      if (typed.sub(before).abs().gt(last.mul("0.50001").max(typed.abs().div(10n ** 15n)))) return `${s.name}: ${s.formula} is ${typed.text(places + 3)}, and the note says ${before}`;
      if (Q(before).sub(plain(s.shown)).abs().gt(Q(10).pow(-(plain(s.shown).split(".")[1] ?? "").length))) return `${s.name}: ${before} was rounded to ${s.shown}`;
    }
    return "";
  };
  /**
   * right: value and round (money), or value alone; words (what the text of the answer must fit); steps { name: want } or a
   * list of [name, want] in the order in which they must come; none: lines that must not be there; tables { Name: { columns, rows } };
   * open: tables, and judged: a value, that `more` judges, so that --spoil changes these too.
   */
  const fault = (reply, right) => {
    const within = right.within ?? Q(1n, 10n ** 13n), given = reply.answer?.tables ?? [], lines = reply.answer?.steps ?? [];
    if (right.value !== undefined && !fits(reply.value, right.round === undefined ? right.value : coin(right.value, right.round, right.hair), within)) return `the value is ${reply.value}, not ${says(right.round === undefined ? right.value : coin(right.value, right.round, right.hair))}`;
    let at = -1; // right.any_order: the lines may stand in any order, but the last one is the last
    for (const [name, want] of Object.entries(right.steps ?? {})) {
      const i = lines.findIndex((s, k) => (right.any_order || k > at) && plain(s.name) === plain(name));
      if (i < 0) return `there is no line "${name}" after the ones before it (${lines.map((s) => s.name).join(", ")})`;
      if (!fits(lines[i].value, want, within)) return `the line "${name}" has ${lines[i].value}, not ${says(want)}`;
      at = i;
    }
    if (right.any_order && at !== lines.length - 1) return `the last line is "${lines.at(-1)?.name}"`;
    for (const name of right.none ?? []) if (lines.some((s) => s.name === name)) return `there is a line "${name}", and it should not be there`;
    for (const name of right.no_tables ?? []) if (given.some((x) => x.name === name)) return `there is a table "${name}", and it should not be there`;
    for (const [name, want] of Object.entries(right.tables ?? {})) {
      const table = given.find((x) => x.name === name);
      if (!table) return `there is no table "${name}" (${given.map((x) => x.name).join(", ")})`;
      if (table.columns.join("|") !== want.columns.join("|")) return `the table "${name}" has the columns ${table.columns.join(", ")}, not ${want.columns.join(", ")}`;
      if (table.rows.length !== want.rows.length) return `the table "${name}" has ${table.rows.length} rows, not ${want.rows.length}`;
      for (const [r, row] of want.rows.entries()) for (const [c, w] of row.entries()) if (w !== undefined && !fits(table.rows[r][c], w, within)) return `${name}, row ${r + 1}, ${want.columns[c]} is ${table.rows[r][c]}, not ${says(w)}`;
    }
    try { return right.more?.(reply) || ""; } catch (e) { if (/more than 4 decimals/.test(e.message)) return e.message; throw e; }
  };
  t.ask = (name, inputs, right) => {
    let value = right.value;
    if (value !== undefined && right.round !== undefined) { const c = coin(value, right.round, right.hair); value = c instanceof Set ? [...c].map((x) => x.exact) : (c.exact ?? c); }
    const reply = t.check(name, inputs, { value: isQ(value) || Array.isArray(value) ? value : undefined, within: Q(1n, 10n ** 13n), lines: false, test: (r) => fault(r, right) || t.printed(r) });
    if (!SPOIL || !reply || ++seen % 8) return reply;
    const places = [];
    for (const title of Object.keys(right.tables ?? {})) for (const [r, row] of reply.answer.tables.find((x) => x.name === title).rows.entries()) row.forEach((x, i) => { if (numeric(x) && right.tables[title].rows[r][i] !== undefined) places.push([row, i]); });
    for (const s of reply.answer?.steps ?? []) if (Object.keys(right.steps ?? {}).filter((x) => x === s.name).length === 1 && numeric(s.value)) places.push([s, "value"]);
    for (const title of right.open ?? []) for (const row of reply.answer.tables.find((x) => x.name === title)?.rows ?? []) row.forEach((x, i) => { if (numeric(x)) places.push([row, i]); });
    if (right.judged) places.push([reply, "value"], [reply, "value"]);
    if (!places.length) return reply;
    const [where, key] = t.one(places), old = where[key];
    where[key] = Q(plain(old)).mul("1.0001").add("0.013").text(12); changed += 1;
    if (!fault(reply, right)) { missed += 1; t.fault(name, inputs, `a number was changed on purpose from ${old} to ${where[key]}, and nobody saw it`); }
    return null;
  };
  const end = t.end;
  t.end = () => {
    if (SPOIL) { console.log(`${changed} numbers in tables and lines were changed on purpose, and ${changed - missed} of these were found`); if (missed) process.exit(0); }
    end();
  };
  return t;
}
