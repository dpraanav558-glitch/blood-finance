// What the proofs of budgets, stock, working capital and pay share: comparing whole tables, lines by name and rounded money
// to the last digit, and giving rows in both ways, as text and as objects.
//
//   const { checkAll, give, roundAs } = tableTools(t);      // t comes from proof("name") of kit.mjs
import { Q, sum } from "./kit.mjs";
import { evaluate, ONE } from "./calculator.mjs";

export function tableTools(t) {
  const ways = [undefined, undefined, undefined, "2", "0", "1", "3", "0 up", "2 down", "2 half even", "1 half down", "4 up", "none"];
  const roundAs = (how) => {
    if (how === "none") return (x) => Q(x);
    const [places, ...words] = (how ?? "2").split(" ");
    return (x) => Q(x).round(40).round(Number(places), words.join("-") || "half-up"); // a root of 60 digits is its number again after 40
  };
  /** A number with an end is compared to the last digit, and any other one to 1 in 10^14. Without rounding, sums are made of
      numbers that were cut after 15 decimals themselves, so there the last digits may be off as well. */
  let unrounded = false;
  const ends = (x) => 10n ** 15n % x.bottom === 0n;
  const same = (given, want) => {
    const text = String(given ?? "").replace(/(\d),(?=\d)/g, "$1");
    if (!/^-?\d+(\.\d+)?$/.test(text)) return false;
    const off = Q(text).sub(want).abs();
    return ends(want) && !unrounded ? off.sign === 0 : off.cmp(Q(1n, 10n ** 14n)) <= 0 || off.cmp(want.abs().mul(Q(1n, 10n ** (unrounded ? 12n : 14n)))) <= 0;
  };
  const isFraction = (x) => typeof x === "object" && x !== null && "top" in x;
  /** Compares whole tables: { name: { columns, rows } }; null is an empty cell. Lists the first difference. */
  const tablesDiffer = (reply, wanted) => {
    const given = reply.answer.tables ?? [];
    const names = given.map((x) => x.name).join(", "), want = Object.keys(wanted).join(", ");
    if (names !== want) return `the tables are "${names}", not "${want}"`;
    for (const g of given) {
      const w = wanted[g.name];
      if (w.columns && g.columns.join("|") !== w.columns.join("|")) return `"${g.name}" has the columns ${g.columns.join("|")}, not ${w.columns.join("|")}`;
      if (g.rows.length !== w.rows.length) return `"${g.name}" has ${g.rows.length} rows, not ${w.rows.length}`;
      for (let r = 0; r < w.rows.length; r++) {
        if (g.rows[r].length !== w.rows[r].length) return `"${g.name}", row ${r + 1} has ${g.rows[r].length} cells, not ${w.rows[r].length}`;
        for (let c = 0; c < w.rows[r].length; c++) {
          const want_ = w.rows[r][c], cell = g.rows[r][c];
          const ok = isFraction(want_) ? same(cell, want_) : want_ === null ? cell === null || cell === "" : cell === String(want_);
          if (!ok) return `"${g.name}", ${g.rows[r][0]}, ${g.columns[c]} is ${cell}, not ${want_}`;
        }
      }
    }
    return "";
  };
  const stepsDiffer = (reply, wanted) => {
    for (const [name, want] of Object.entries(wanted)) {
      const at = reply.answer.steps.filter((s) => s.name === name);
      if (want === null) { if (at.length) return `there should be no line "${name}"`; continue; }
      if (!at.length) return `there is no line "${name}" (${reply.answer.steps.map((s) => s.name).join(", ")})`;
      if (!at.some((s) => same(s.value, want))) return `the line "${name}" has ${at.map((s) => s.value).join(", ")}, not ${want}`;
    }
    return "";
  };
  /** Printed lines: as the kit does it, and a line that is cut, or raised, to a place must be just that and say so in its note. */
  const linesDiffer = (reply, ...rounds) => {
    for (const s of reply.answer.steps) {
      const why = t.line(s);
      if (!why) continue;
      const cut = rounds.filter((x) => / (up|down)$/.test(x ?? ""));
      if (!cut.length || !/rounded to/.test(s.note)) return why;
      const typed = Q(evaluate(s.formula), ONE).round(15);
      if (!cut.some((x) => roundAs(x)(typed).eq(s.shown.replace(/,/g, "")))) return why;
    }
    return "";
  };
  /** Asks and compares the value, lines and whole tables. */
  const checkAll = (name, inputs, { value, steps = {}, tables, test }) => {
    unrounded = inputs.round === "none";
    return t.check(name, inputs, { value, exact: !unrounded && ends(Q(value)), within: Q(1n, 10n ** (unrounded ? 12n : 14n)), lines: false, test: (r) => stepsDiffer(r, steps) || (tables ? tablesDiffer(r, tables) : "") || (test ? test(r) : "") || linesDiffer(r, inputs.round, inputs.round_net) });
  };
  /** Rows as objects or as text with = and ;, both are ways to give them. */
  const give = (columns, rows) => t.chance(50)
    ? rows.map((r) => Object.fromEntries(columns.map((c, i) => [c, r[i]]).filter(([, v]) => v !== undefined).map(([c, v]) => [c, String(v)])))
    : rows.map((r) => r.map((v) => v ?? "").join("=").replace(/=+$/, "")).join(";");
  const word = (x) => (x.sign > 0 ? "favourable" : x.sign < 0 ? "adverse" : "none");
  /** A quantity or a price: often of a usual size, sometimes 0, tiny or very large. */
  const someAmount = (zero = true, top = 5000) => {
    const how = t.pick(1, 20);
    if (how === 1 && zero) return "0";
    const x = how === 2 ? t.decimal("0.0001", 1, 6) : how === 3 ? t.decimal(1e5, 1e7, 3) : how < 12 ? String(t.pick(1, top)) : t.decimal(0, top, t.pick(1, 4));
    return zero || Q(x).sign ? x : "1";
  };
  const somePrice = (zero = true) => someAmount(zero, 300);
  const someSigned = (top = 100000) => (t.chance(6) ? "0" : t.decimal(-top, top, t.pick(0, 3)));
  const someNames = (n, words) => Array.from({ length: n }, (_, i) => `${t.one(words)} ${i + 1}`);
  const totals = (rows, from, to) => Array.from({ length: to - from }, (_, k) => sum(rows.map((r) => r[from + k])));
  const larger = (a, b) => (a.cmp(b) >= 0 ? a : b), smaller = (a, b) => (a.cmp(b) <= 0 ? a : b);
  return { ways, roundAs, ends, same, isFraction, tablesDiffer, stepsDiffer, linesDiffer, checkAll, give, word, someAmount, somePrice, someSigned, someNames, totals, larger, smaller };
}
