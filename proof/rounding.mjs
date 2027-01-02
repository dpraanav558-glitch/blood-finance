// What the proofs of money, dates and taxes share: rounding as the inputs say it, periods of a year, and tables. No proof itself.
import { Q, R, ask, catalogue } from "./kit.mjs";

/** All ways of rounding as a caller writes them. */
export const WAYS = ["2", "2", "2", "0", "3", "2 up", "0 up", "2 down", "0 down", "2 half even", "1 half even", "2 half down", "0 half down", "none"];
/** A number rounded as the words say. What lies behind the 21st decimal is noise of divisions and is taken away first. */
export function money(x, how = "2") {
  if (how === "none") return Q(x);
  const [places, ...way] = how.split(" ");
  return Q(x).round(21).round(Number(places), way.join("-") || "half-up");
}
/** What to hand to check(): rounded money must be right to the last digit, and a number that is not rounded nearly so. */
export const paid = (x, how = "2") => ({ value: money(x, how), exact: how !== "none" });

export const PER_YEAR = { week: 52, fortnight: 26, month: 12, quarter: 4, "half-year": 2, year: 1 };
/** The rate of one period as a part of 1, from a yearly rate in percent. */
export const rateOfPeriod = (percent, every, split) => {
  const p = Q(percent).div(100), n = PER_YEAR[every];
  return split === "divided" || n === 1 ? p.div(n) : R.pow(p.add(1), Q(1n, BigInt(n))).sub(1);
};

const plain = (text) => String(text ?? "").replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
/** Compares a table of a reply with the right rows. Each right row is { column: fraction or text }. Gives "" or what is wrong. */
export function tableFault(reply, name, rows, { within = Q(1n, 10n ** 12n), total = 0 } = {}) {
  const table = (reply.answer?.tables ?? []).find((x) => x.name === name);
  if (!table) return `there is no table "${name}" (${(reply.answer?.tables ?? []).map((x) => x.name).join(", ")})`;
  if (table.rows.length !== rows.length + total) return `the table "${name}" has ${table.rows.length} rows, not ${rows.length + total}`;
  for (let i = 0; i < rows.length; i++) for (const [column, want] of Object.entries(rows[i])) {
    const c = table.columns.indexOf(column);
    if (c < 0) return `the table "${name}" has no column "${column}" (${table.columns.join(", ")})`;
    const given = table.rows[i][c];
    if (typeof want === "string") { if ((given ?? "") !== want) return `row ${i + 1}, ${column}: "${given}", not "${want}"`; continue; }
    if (!/^-?\d+(\.\d+)?$/.test(plain(given))) return `row ${i + 1}, ${column}: "${given}", not ${want}`;
    const off = Q(plain(given)).sub(want).abs();
    if (off.gt(within) && off.gt(Q(want).abs().mul(within))) return `row ${i + 1}, ${column}: ${given}, not ${want}`;
  }
  return "";
}

/** Every row of a table must have these cells, in this order, whatever stands between them. Gives "" or what is wrong. */
export function rowsFault(reply, rows, { name, within = Q("0.000001"), more = 0 } = {}) {
  const table = (reply.answer?.tables ?? []).find((x) => name === undefined || x.name === name);
  if (!table) return `there is no table ${name ?? ""} (${(reply.answer?.tables ?? []).map((x) => x.name).join(", ")})`;
  if (table.rows.length !== rows.length + more) return `the table "${table.name}" has ${table.rows.length} rows, not ${rows.length + more}`;
  const same = (given, want) => {
    if (typeof want === "string") return (given ?? "") === want;
    return /^-?\d+(\.\d+)?$/.test(plain(given)) ? Q(plain(given)).sub(want).abs().cmp(within) <= 0 : want.sign === 0 && (given ?? "") === "";
  };
  for (let i = 0; i < rows.length; i++) {
    let at = 0;
    for (const want of rows[i]) {
      while (at < table.rows[i].length && !same(table.rows[i][at], want)) at += 1;
      if (at === table.rows[i].length) return `row ${i + 1} of "${table.name}" is ${table.rows[i].join(" | ")}, and must have ${rows[i].map(String).join(" | ")}`;
      at += 1;
    }
  }
  return "";
}

/** The example of every function in a group gives its value, and each short name gives the same as the main name. */
export function examples(t, belongs) {
  for (const f of catalogue()) {
    if (!belongs(f)) continue;
    const reply = ask(f.name, f.example);
    t.holds(f.name, f.example, reply.ok && (reply.value ?? null) === (f.example_value ?? null), `the example gives ${reply.value ?? reply.error}, and the description says ${f.example_value}`);
    for (const short of f.also ?? []) t.holds(f.name, f.example, ask(short, f.example).value === reply.value, `${short} gives something else`);
  }
}
