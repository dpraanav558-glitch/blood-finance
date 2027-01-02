// A small set of books for the proofs of accounts, and a way to compare whole tables. It posts each entry on its account with
// exact fractions, and knows nothing of the library.
import { Q, sum } from "./kit.mjs";

export const ZERO = Q(0);
const clean = (text) => String(text).replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
const isNumber = (text) => /^-?\d+(\.\d+)?$/.test(clean(text));
export const num = (cell) => (cell === null || cell === undefined || cell === "" ? ZERO : Q(clean(cell)));

/** The table with this name, or nothing. */
export const table = (reply, name) => (reply.answer?.tables ?? []).find((x) => x.name === name);
/** One column of a table as fractions, without the row total. */
export const column = (reply, name, col) => {
  const tb = table(reply, name), c = tb?.columns.indexOf(col) ?? -1;
  return c < 0 ? null : tb.rows.filter((r) => r[0] !== "total").map((r) => num(r[c]));
};
/**
 * Is the whole table right: the same rows in the same order? `columns` are those that are compared, `rows` the right cells.
 * A fraction must be there to the last digit, and an empty cell counts as 0. Words must be the same. `within` allows noise.
 */
export function differs(reply, name, columns, rows, within = null) {
  const tb = table(reply, name);
  if (!tb) return `there is no table "${name}" (${(reply.answer?.tables ?? []).map((x) => x.name).join(", ")})`;
  const at = columns.map((c) => tb.columns.indexOf(c));
  if (at.includes(-1)) return `the table "${name}" has no column "${columns[at.indexOf(-1)]}" (${tb.columns.join(", ")})`;
  if (tb.rows.length !== rows.length) return `the table "${name}" has ${tb.rows.length} rows, not ${rows.length}`;
  for (let r = 0; r < rows.length; r++) for (let c = 0; c < columns.length; c++) {
    const want = rows[r][c], given = tb.rows[r][at[c]];
    if (want === undefined) continue;
    const where = `table "${name}", row ${r + 1} (${tb.rows[r][0]}), ${columns[c]}:`;
    if (want === null || typeof want === "string") {
      const word = given === null ? "" : given;
      if (word !== (want ?? "") && !(want === null && isNumber(word) && num(word).sign === 0)) return `${where} "${given}", not "${want}"`;
    } else {
      if (given !== null && !isNumber(given)) return `${where} "${given}", not ${want}`;
      const off = num(given).sub(want).abs();
      if (within ? off.cmp(Q(within)) > 0 && off.cmp(want.abs().mul(within)) > 0 : off.sign) return `${where} ${given}, not ${want}`;
    }
  }
  return "";
}
/** The first thing that is wrong, or "". */
export const first = (...checks) => { for (const c of checks) { const why = typeof c === "function" ? c() : c; if (why) return why; } return ""; };
/** In a table with debits and credits both columns must add up to the same. */
export function balances(reply, name) {
  const d = column(reply, name, "debit"), c = column(reply, name, "credit");
  if (!d || !c) return `the table "${name}" has no debit and credit`;
  return sum(d).eq(sum(c)) ? "" : `the table "${name}" has debits of ${sum(d)} and credits of ${sum(c)}`;
}
/** A line of the working must have this value. */
export function line(reply, name, want) {
  const at = reply.answer.steps.filter((s) => s.name === name);
  if (!at.length) return `there is no line "${name}" (${reply.answer.steps.map((s) => s.name).join(", ")})`;
  return at.some((s) => Q(clean(s.value)).sub(want).abs().cmp(Q(1n, 10n ** 15n).mul(Q(want).abs().max(1))) <= 0) ? "" : `the line "${name}" has ${at.map((s) => s.value).join(", ")}, not ${want}`;
}

/** Rows for the library, in one of the two ways of writing them: as text with = and ;, or as data. */
export function write(t, names, rows) {
  const cell = (x) => (x === null || x === undefined ? "" : typeof x === "object" ? x.text() : String(x));
  if (t.chance(50)) return rows.map((r) => r.map(cell).join("=").replace(/=+$/, "")).join(";");
  return rows.map((r) => Object.fromEntries(names.map((n, i) => [n, cell(r[i])]).filter(([, v]) => v !== "")));
}

const NAMES = {
  asset: ["Cash", "Bank of Pune", "Customers", "Machine", "Stock", "Land and buildings", "Van", "Loan to Ravi", "Goodwill", "Bank 2"],
  liability: ["Suppliers", "Loan from bank", "Tax to pay", "Salaries due", "Bills payable", "Deposit of a tenant"],
  equity: ["Capital", "Drawings", "Reserves", "Capital of Meera"],
  income: ["Sales", "Interest received", "Rent received", "Commission earned", "Returns outwards"],
  expense: ["Purchases", "Rent", "Salaries", "Fuel", "Returns inwards", "Interest paid", "Advertising", "Repairs", "Café and tea"],
};
export const KINDS = Object.keys(NAMES);
/** On this side an account grows: 1 for debit, -1 for credit. */
export const grows = (kind) => (kind === "asset" || kind === "expense" ? 1 : -1);

/** Money as it stands in books: often whole, often with two places, sometimes very small or very large. */
export function money(t, most = 100000) {
  const k = t.pick(1, 20);
  if (k === 1) return Q(t.pick(1, 99), 100);
  if (k === 2) return Q(t.decimal(1000000, 90000000000, 2));
  if (k <= 9) return Q(t.pick(1, most / 100) * 100);
  return Q(t.decimal(1, most, 2)).max(Q("0.01"));
}
/** Some different things of a list, in a random order. */
export function some(t, list, least, most = list.length) {
  const left = [...list], out = [];
  for (let n = t.pick(least, Math.min(most, left.length)); n > 0; n--) out.push(left.splice(t.pick(0, left.length - 1), 1)[0]);
  return out;
}

/** Books: accounts with a kind, and for each the debits less the credits. */
export class Books {
  constructor() { this.kind = new Map(); this.net = new Map(); }
  open(name, kind, net = ZERO) { this.kind.set(name, kind); this.net.set(name, Q(net)); return this; }
  has(name) { return this.net.has(name); }
  post(debit, credit, amount) { this.add(debit, Q(amount)); this.add(credit, Q(amount).neg()); }
  add(name, net) { if (!this.has(name)) throw new Error(`no account ${name}`); this.net.set(name, this.net.get(name).add(net)); }
  names(...kinds) { return [...this.kind].filter(([, k]) => !kinds.length || kinds.includes(k)).map(([n]) => n); }
  /** Debits less credits of all accounts of these kinds. */
  total(...kinds) { return sum(this.names(...kinds).map((n) => this.net.get(n))); }
  profit() { return this.total("income", "expense").neg(); }
  /** The rows of a trial balance, and its total. */
  trial() {
    const rows = this.names().map((n) => { const x = this.net.get(n); return [n, this.kind.get(n), x.max(0), x.neg().max(0)]; });
    return [...rows, ["total", null, sum(rows.map((r) => r[2])), sum(rows.map((r) => r[3]))]];
  }
  /** A company with random balances that agree. */
  static random(t, { least = 3, most = 12, kinds = KINDS } = {}) {
    const all = kinds.flatMap((k) => NAMES[k].map((n) => [n, k])), b = new Books();
    for (const [n, k] of some(t, all, least, most)) b.open(n, k);
    const names = b.names();
    for (const n of names.slice(0, -1)) if (!t.chance(12)) b.add(n, money(t).mul(grows(b.kind.get(n)) * (t.chance(8) ? -1 : 1)));
    b.add(names.at(-1), b.total().neg());
    return b;
  }
  /** The rows of the input `accounts`. Sometimes an account has both totals and not only its balance. */
  rows(t) {
    return this.names().map((n) => {
      const x = this.net.get(n), more = t.chance(10) ? money(t, 1000) : ZERO, d = x.max(0).add(more), c = x.neg().max(0).add(more);
      return [n, this.kind.get(n), d.sign || t.chance(10) ? d : null, c.sign || t.chance(10) ? c : null];
    });
  }
}
export const ACCOUNT = ["account", "kind", "debit", "credit"];
