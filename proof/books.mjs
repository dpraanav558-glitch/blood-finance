// What the proofs of the books (assets, revenue, equity) share: a proof that also allows "always up" and "always down" in
// a printed line, ways of rounding, random money, names, and rows as text. It is no proof itself.
import { proof, Q } from "./kit.mjs";
import { evaluate, ONE } from "./calculator.mjs";

export const ZERO = Q(0);
const WAYS = [["2", 2, "half-up"], ["2", 2, "half-up"], ["2", 2, "half-up"], ["0", 0, "half-up"], ["1", 1, "half-up"], ["2 half even", 2, "half-even"],
  ["2 half down", 2, "half-down"], ["0 up", 0, "up"], ["2 down", 2, "down"], ["2 up", 2, "up"], ["none", null, ""]];

export function books(title) {
  const t = proof(title), strict = t.check;
  /**
   * A printed line that is rounded always up or always down may be off by one unit of its last place, and by half of one
   * otherwise. A number that is printed with 15 digits and used again may move an exact half by a hair.
   */
  const again = (step, units) => {
    const why = t.line(step), shown = String(step.shown).replace(/%$/, "");
    if (!why || !/^-?\d+(\.\d+)?$/.test(shown)) return why;
    const places = (shown.split(".")[1] ?? "").length;
    try { const typed = Q(evaluate(step.formula), ONE); return typed.sub(shown).abs().cmp(Q(units, 2n * 10n ** BigInt(places)).add(typed.abs().div(10n ** 13n))) <= 0 ? "" : why; } catch { return why; }
  };
  t.check = (name, inputs, right) => strict(name, inputs, right.lines === false ? right : { ...right, lines: false,
    test: (reply) => (right.test ? right.test(reply) : "") || (reply.answer?.steps ?? []).map((s) => again(s, /up|down/.test(inputs.round ?? "") ? 2n : 1n)).find(Boolean) || "" });
  return Object.assign(t, {
    /** A way of rounding: its text, the function, and whether the result must be right to the last digit. */
    way: () => { const [round, places, how] = t.one(WAYS); return { round, exact: places !== null, r: (x) => (places === null ? Q(x) : Q(x).round(places, how)) }; },
    /** An amount of money, and in some cases a small whole number. */
    money: (low = 1, high = 1000000) => (t.chance(15) ? String(t.pick(Math.ceil(low), Math.min(high, 50))) : t.decimal(low, high, t.pick(0, 2))),
    /** A part of an amount, from `low` to `high` thousandths, with two places. */
    some: (x, low = 0, high = 1000, how = "down") => Q(x).mul(t.pick(low, high)).div(1000).round(2, how).text(2),
  });
}
/** Lists of cells as the text that the tool takes: a=b=c;d=e. What is left out at the end of a row is left out. */
export const rows = (list) => list.map((r) => r.map((x) => x ?? "").join("=").replace(/=+$/, "")).join(";");
export const names = (n) => Array.from({ length: n }, (_, i) => `Thing ${String.fromCharCode(65 + (i % 26))}${i >= 26 ? Math.floor(i / 26) : ""}`);
