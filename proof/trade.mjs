// What the proofs of markets, of making and of selling share: comparing all steps and whole tables to the last decimal,
// reading the notes about rounding, giving rows in several ways, and numbers of every size.
//
//   const { tradeCheck, tradeRows, ... } = tradeTools(t);      // t comes from proof("name") of kit.mjs
import { Q } from "./kit.mjs";
import { evaluate, ONE } from "./calculator.mjs";

export function tradeTools(t) {
  const tradeWays = [undefined, undefined, undefined, undefined, "2", "0", "1", "3", "0 up", "2 down", "2 half even", "1 half down", "4 up", "none"];
  /** The rounding that an input `round` asks for. */
  const tradeRound = (way) => {
    if (way === "none") return (x) => Q(x);
    const [places, ...words] = (way ?? "2").split(" ");
    return (x) => Q(x).round(Number(places), words.join("-") || "half-up");
  };
  const plainNumber = (text) => String(text ?? "").replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
  const readNumber = (text) => { const p = plainNumber(text); return /^-?\d+(\.\d+)?$/.test(p) ? Q(p) : null; };
  const tradeFraction = (x) => typeof x === "object" && x !== null && "top" in x;
  /** A number with 15 decimals or fewer must be there to the last digit, and 20 digits are enough for a very long one. Any other
      one is right to its 15th decimal, and `slack` allows more where the parts of a sum end at the 15th decimal themselves. */
  const tradeSame = (given, want, slack) => {
    const g = readNumber(given); if (!g) return false;
    const off = g.sub(want).abs(); if (off.sign === 0 || off.cmp(want.abs().div(10n ** 20n)) <= 0) return true;
    if (slack && off.cmp(slack) <= 0) return true;
    return 10n ** 15n % want.bottom !== 0n && off.cmp(Q(11n, 10n ** 16n)) <= 0;
  };
  /** All steps, in this order. null: the line is there, and its value is not looked at. */
  const tradeSteps = (reply, wanted, slack) => {
    const given = [...reply.answer.steps];
    for (const [name, want] of Object.entries(wanted)) {
      const one = given.shift();
      if (!one || one.name !== name) return `instead of the line "${name}" there is "${one?.name}" (${reply.answer.steps.map((s) => s.name).join(", ")})`;
      if (want !== null && !tradeSame(one.value, want, slack)) return `the line "${name}" has ${one.value}, not ${want}`;
    }
    return given.length ? `there are more lines than described: ${given.map((s) => s.name).join(", ")}` : "";
  };
  /** Whole tables: { name: { columns, rows } }. null is an empty cell, undefined is not looked at. */
  const tradeTables = (reply, wanted, slack) => {
    const given = reply.answer.tables ?? [], names = (list) => list.join(", ");
    if (names(given.map((x) => x.name)) !== names(Object.keys(wanted))) return `the tables are "${names(given.map((x) => x.name))}", not "${names(Object.keys(wanted))}"`;
    for (const g of given) {
      const w = wanted[g.name];
      if (g.columns.join("|") !== w.columns.join("|")) return `"${g.name}" has the columns ${g.columns.join("|")}, not ${w.columns.join("|")}`;
      if (g.rows.length !== w.rows.length) return `"${g.name}" has ${g.rows.length} rows, not ${w.rows.length}`;
      for (let r = 0; r < w.rows.length; r++) for (let c = 0; c < g.columns.length; c++) {
        const want = w.rows[r][c], cell = g.rows[r][c];
        if (want === undefined) continue;
        const fits = tradeFraction(want) ? tradeSame(cell, want, slack) : want === null ? (cell ?? "") === "" : cell === String(want);
        if (!fits) return `"${g.name}", row ${r + 1} (${g.rows[r][0]}), ${g.columns[c]}: ${cell}, not ${want}`;
      }
    }
    return "";
  };
  /** Every printed formula gives what is printed. Where a note says "before that it is ...", it gives the number in the note. */
  const tradeLines = (reply) => {
    for (const s of reply.answer.steps) {
      const before = /before that it is (-?[\d,.]*\d)/.exec(s.note)?.[1];
      if (!before) {
        // A number below 1 is printed with 16 digits, because a later line uses it again; its value in the data has 15 decimals.
        const shown = readNumber(s.shown), value = readNumber(s.value);
        const why = t.line(shown && value && shown.sub(value).abs().cmp(Q(6n, 10n ** 16n)) <= 0 ? { ...s, value: plainNumber(s.shown) } : s);
        if (why) return why;
        continue;
      }
      let typed; try { typed = Q(evaluate(s.formula), ONE); } catch (e) { if (/words/.test(e.message)) continue; return `${s.name}: ${s.formula}: ${e.message}`; }
      const half = Q(1n, 2n * 10n ** BigInt((before.split(".")[1] ?? "").length));
      const off = typed.sub(plainNumber(before)).abs(), long = (before.split(".")[1] ?? "").length > 6; // a long number comes from printed ones with 12 decimals
      if (off.cmp(half.add(typed.abs().div(10n ** 20n))) > 0 && !(long && off.mul(10n ** 11n).cmp(typed.abs()) <= 0)) return `${s.name}: ${s.formula} is ${typed.text(12)}, and the note says ${before}`;
      if (readNumber(s.shown).sub(s.value).sign !== 0) return `${s.name}: ${s.shown} is printed, and the value is ${s.value}`;
    }
    return "";
  };
  /** Asks, and compares the value, all steps, all tables, all printed formulas and the notes { "name of a line": /what it says/ }. */
  const tradeCheck = (name, inputs, { value, steps, tables = {}, slack = inputs.round === "none" ? Q(1n, 10n ** 13n) : undefined, notes = {}, test }) => {
    // Unrounded amounts of 13 digits and more need more than the 28 digits that the library works with, and it says so.
    const all = [value, ...Object.values(steps ?? {}), ...Object.values(tables ?? {}).flatMap((x) => x.rows.flat())];
    if (inputs.round === "none" && all.some((x) => tradeFraction(x) && x.abs().gt(10n ** 12n))) return null;
    return t.check(name, inputs, { value, lines: false, within: Q(1n, 10n ** 9n), test: (r) => {
      if (!tradeSame(r.value, value, slack)) return `the value is ${r.value}, not ${value}`;
      for (const [line, says] of Object.entries(notes)) { const s = r.answer.steps.find((x) => x.name === line); if (!s || !says.test(s.note)) return `the note of "${line}" is "${s?.note}", not ${says}`; }
      return (steps ? tradeSteps(r, steps, slack) : "") || (tables ? tradeTables(r, tables, slack) : "") || (test ? test(r) : "") || tradeLines(r);
    } });
  };
  /** Rows as text with = and ;, as objects, or as lists: three ways to give them. */
  const tradeRows = (columns, rows) => {
    const way = t.pick(1, 3), heads = columns.split(" ");
    if (way === 1) return rows.map((r) => r.map((v) => v ?? "").join("=").replace(/=+$/, "")).join(";");
    if (way === 2) return rows.map((r) => Object.fromEntries(heads.map((c, i) => [c, r[i]]).filter(([, v]) => v !== undefined).map(([c, v]) => [c, String(v)])));
    return rows.map((r) => r.map((v) => (v === undefined ? null : String(v))));
  };
  /** A number of any size: 0, tiny, whole, with decimals, or very large. */
  const tradeNumber = (zero = true, top = 5000) => {
    const how = t.pick(1, 20);
    if (how === 1 && zero) return "0";
    const x = how === 2 ? t.decimal("0.0001", 1, 6) : how === 3 ? t.decimal(1e5, 1e7, 3) : how < 12 ? String(t.pick(1, top)) : t.decimal(0, top, t.pick(1, 4));
    return zero || Q(x).sign ? x : "1";
  };
  const tradePercent = (zero = true) => t.one([zero ? "0" : "5", "100", "50", "18", "2.5", "12.5", t.decimal("0.01", 100, 2), String(t.pick(1, 99))]);
  const tradeMaybe = (make, percent = 50) => (t.chance(percent) ? make() : undefined);
  const tradeNames = (n, words) => Array.from({ length: n }, (_, i) => `${t.one(words)} ${i + 1}`);
  /** The place of the largest one, the first one when several are equal. */
  const tradeFirstBest = (list, better) => { let at = 0; for (let i = 1; i < list.length; i++) if (better(list[i], list[at])) at = i; return at; };
  return { tradeWays, tradeRound, tradeSame, tradeCheck, tradeRows, tradeNumber, tradePercent, tradeMaybe, tradeNames, tradeFirstBest, tradeLines, readNumber };
}
