// What every newer proof needs, in one place: asking the library, exact fractions, 60-digit functions, random numbers,
// comparing a reply, and counting. A proof made with it asks the core of all ways in (`tool/`), so it proves those too.
//
//   blood build tool.exports --target wasm32-unknown-unknown --emit cdylib --dev -o tool/finance.wasm
//
//   import { proof, Q, R } from "./kit.mjs";
//   const t = proof("statistics");                  // reads the seed and --spoil from the command line
//   for (let i = 0; i < 200; i++) {
//     const list = t.list(2, 30, () => t.decimal(-1000, 1000, 2));
//     t.check("median", { amounts: list.join(" ") }, { value: medianOf(list.map((x) => Q(x))) });
//   }
//   t.refuses("median", { amounts: "" }, /amounts/);
//   t.end();
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { load } from "../tool/host.mjs";
import * as fine from "./calculator.mjs";

// Exact fractions ---------------------------------------------------------------------------------------------------

const abs = (x) => (x < 0n ? -x : x);
/** An exact fraction. Q("12.5"), Q(3), Q(1n, 3n). Every method gives a new one. */
export const Q = (top, bottom = 1n) => (top instanceof Fraction && bottom === 1n ? top : new Fraction(top, bottom));
class Fraction {
  constructor(top, bottom) {
    if (typeof top !== "bigint") {
      const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(String(top).replace(/(\d),(?=\d)/g, "$1"));
      if (!m) throw new Error(`not a number: ${top}`);
      bottom = BigInt(bottom) * 10n ** BigInt((m[3] ?? "").length);
      top = BigInt(m[2] + (m[3] ?? "")) * (m[1] ? -1n : 1n);
    }
    bottom = BigInt(bottom);
    if (bottom === 0n) throw new Error("a division by 0");
    if (bottom < 0n) [top, bottom] = [-top, -bottom];
    let a = abs(top), b = bottom;
    while (b) [a, b] = [b, a % b];
    this.top = top / (a || 1n); this.bottom = bottom / (a || 1n);
  }
  add(x) { x = Q(x); return new Fraction(this.top * x.bottom + x.top * this.bottom, this.bottom * x.bottom); }
  sub(x) { return this.add(Q(x).neg()); }
  mul(x) { x = Q(x); return new Fraction(this.top * x.top, this.bottom * x.bottom); }
  div(x) { x = Q(x); return new Fraction(this.top * x.bottom, this.bottom * x.top); }
  neg() { return new Fraction(-this.top, this.bottom); }
  abs() { return new Fraction(abs(this.top), this.bottom); }
  /** To a whole power, also below 0. */
  pow(n) { n = BigInt(n); return n < 0n ? new Fraction(this.bottom ** -n, this.top ** -n) : new Fraction(this.top ** n, this.bottom ** n); }
  percent(p) { return this.mul(p).div(100); }
  cmp(x) { const d = this.sub(x).top; return d > 0n ? 1 : d < 0n ? -1 : 0; }
  eq(x) { return this.cmp(x) === 0; }
  lt(x) { return this.cmp(x) < 0; }
  gt(x) { return this.cmp(x) > 0; }
  min(x) { return this.cmp(x) <= 0 ? this : Q(x); }
  max(x) { return this.cmp(x) >= 0 ? this : Q(x); }
  get sign() { return this.top > 0n ? 1 : this.top < 0n ? -1 : 0; }
  /** The whole number below or at it. */
  floor() { const w = this.top / this.bottom; return new Fraction(this.top < 0n && this.top % this.bottom ? w - 1n : w, 1n); }
  ceil() { return this.neg().floor().neg(); }
  /** Rounded to places: half-up (away from 0), half-even, half-down, up (away from 0), down (towards 0). */
  round(places = 2, how = "half-up") {
    const unit = 10n ** BigInt(places), all = abs(this.top) * unit, whole = all / this.bottom, rest = all % this.bottom, twice = 2n * rest;
    const up = { "half-up": twice >= this.bottom, "half-even": twice > this.bottom || (twice === this.bottom && whole % 2n === 1n), "half-down": twice > this.bottom, up: rest > 0n, down: false }[how];
    if (up === undefined) throw new Error(`no rounding ${how}`);
    return new Fraction((this.top < 0n ? -1n : 1n) * (up ? whole + 1n : whole), unit);
  }
  /** As text with up to this many places. */
  text(places = 20) {
    const r = this.round(places), d = String(abs(r.top) * (10n ** BigInt(places) / r.bottom)).padStart(places + 1, "0");
    const at = d.length - places, t = places ? `${d.slice(0, at)}.${d.slice(at)}`.replace(/\.?0+$/, "") : d;
    return (r.top < 0n ? "-" : "") + t;
  }
  toString() { return this.text(); }
  toNumber() { return Number(this.text(20)); }
}
export const sum = (list) => list.reduce((a, b) => a.add(b), Q(0));
export const mean = (list) => sum(list).div(list.length);

// Functions that are no fractions, with 60 decimals -------------------------------------------------------------------

const toFine = (x) => { x = Q(x); return (x.top * fine.ONE) / x.bottom; };
const fromFine = (n) => new Fraction(n, fine.ONE);
/** e^x, ln x, the normal distribution, any power and any root. They take and give fractions, right to about 55 digits. */
export const R = {
  exp: (x) => fromFine(fine.exp(toFine(x))),
  ln: (x) => fromFine(fine.ln(toFine(x))),
  normal: (x) => fromFine(fine.normal(toFine(x))),
  pi: fromFine(fine.pi),
  pow: (x, y) => { y = Q(y); return y.bottom === 1n && abs(y.top) < 2000n ? R.trim(Q(x).pow(y.top)) : Q(x).sign === 0 ? Q(0) : R.exp(R.ln(x).mul(y)); },
  sqrt: (x) => { const n = toFine(x) * fine.ONE; if (n < 0n) throw new Error("the root of a number below 0"); if (n === 0n) return Q(0); let g = 1n << BigInt((n.toString(2).length + 1) >> 1); for (;;) { const h = (g + n / g) >> 1n; if (h >= g) return fromFine(g); g = h; } },
  /** Cuts a long fraction to 60 decimals, so that it stays fast. */
  trim: (x) => fromFine(toFine(x)),
  /** The place where a rising or falling function is 0, between two places with different signs. */
  zero: (f, low, high, steps = 200) => {
    low = Q(low); high = Q(high); const a = f(low).sign;
    if (a === 0) return low; if (a === f(high).sign) throw new Error("no change of sign");
    for (let i = 0; i < steps; i++) { const mid = R.trim(low.add(high).div(2)); if (f(mid).sign === a) low = mid; else high = mid; }
    return low;
  },
};

// Dates, as days since 1970-01-01 -------------------------------------------------------------------------------------
export const day = (text) => Math.round(Date.parse(`${text}T00:00:00Z`) / 864e5);
export const dayText = (n) => new Date(n * 864e5).toISOString().slice(0, 10);

// Asking, comparing, counting -----------------------------------------------------------------------------------------

const ask_ = await load(fileURLToPath(new URL("../tool/finance.wasm", import.meta.url)));
/** One question: { ok, value, text, steps, answer } or { ok: false, error, input }. */
export function ask(name, inputs) {
  const given = Object.fromEntries(Object.entries(inputs).filter(([, v]) => v !== undefined).map(([k, v]) => [k, v instanceof Fraction ? v.text() : Array.isArray(v) && v.every((x) => x instanceof Fraction || typeof x !== "object") ? v.map(String) : typeof v === "object" ? v : String(v)]));
  return JSON.parse(ask_(JSON.stringify({ do: name, with: given })));
}
export const catalogue = () => JSON.parse(ask_('{"catalog":true}')).functions;

const clean = (text) => String(text).replace(/(\d),(?=\d)/g, "$1").replace(/%$/, "");
const isNumber = (text) => /^-?\d+(\.\d+)?$/.test(clean(text));

/** Is the number that was given the right one? `within`: how far it may be off, as a part of its size. */
function near(text, right, within) {
  if (!isNumber(text)) return false;
  const off = Q(clean(text)).sub(right).abs();
  return off.cmp(within) <= 0 || off.cmp(right.abs().mul(within)) <= 0;
}

export function proof(title) {
  const SPOIL = process.argv.includes("--spoil");
  let state = (Number(process.argv.slice(2).find((w) => /^\d+$/.test(w)) ?? 1) * 7919 + 1) % 2147483646 + 1;
  const count = new Map();
  let total = 0, wrong = 0, replies = 0, spoiled = 0, caught = 0, lines = 0, wordLines = 0;

  const t = {
    /** A whole number from low to high. */
    pick: (low, high) => low + Math.floor(((state = (state * 48271) % 2147483647) / 2147483647) * (high - low + 1)),
    one: (list) => list[t.pick(0, list.length - 1)],
    chance: (percent) => t.pick(1, 100) <= percent,
    /** A decimal as text, from low to high, with these places at most. */
    decimal: (low, high, places = 2) => Q(BigInt(t.pick(0, 2 ** 30)), BigInt(2 ** 30)).mul(Q(high).sub(low)).add(low).round(places, "down").text(places),
    list: (least, most, make) => Array.from({ length: t.pick(least, most) }, (_, i) => make(i)),
    date: (from, to) => dayText(t.pick(day(from), day(to))),

    fault(name, inputs, why) {
      wrong += 1;
      if (wrong <= (process.env.ALLFAULTS ? 1e9 : 25)) console.log(`WRONG ${name} ${JSON.stringify(inputs, (_, v) => (v instanceof Fraction ? v.text() : v))}\n      ${why}`);
    },
    /**
     * Asks, and compares. `right` has any of these:
     *   value   the number that must come out (a fraction), or a list of numbers of which one must
     *   exact   true: to the last digit, as for rounded money. Otherwise it may be off by `within`, 1e-14 of its size
     *   steps   { "name of a line": fraction }   lines that must be there with this value
     *   cells   { "table / row / column": fraction or text }   cells of an engine's tables
     *   has     a regular expression that the text of the reply must fit
     *   test    (reply) => "" or what is wrong
     * It also types every printed formula into the calculator. `lines: false` leaves that out.
     */
    check(name, inputs, right) {
      total += 1;
      count.set(name, (count.get(name) ?? 0) + 1);
      let reply;
      try { reply = ask(name, inputs); } catch (e) { t.fault(name, inputs, `a crash: ${e.message}`); return null; }
      if (!reply.ok) { t.fault(name, inputs, `refused: ${reply.error}`); return null; }
      replies += 1;
      const spoil = SPOIL && right.value !== undefined && reply.value !== null && replies % 50 < 1;
      if (spoil) { spoiled += 1; reply.value = Q(clean(reply.value)).mul("1.0001").add("0.013").text(12); }
      const why = t.judge(reply, right);
      if (spoil) { if (why) caught += 1; else t.fault(name, inputs, "this reply was changed on purpose, and nobody saw it"); return null; }
      if (why) { t.fault(name, inputs, why); return null; }
      return reply;
    },
    judge(reply, right) {
      const within = Q(right.within ?? Q(1n, 10n ** 14n));
      const same = (given, want) => (right.exact ? isNumber(given) && Q(clean(given)).eq(want) : near(given, Q(want), within));
      if (right.value !== undefined) {
        const all = Array.isArray(right.value) ? right.value : [right.value];
        if (reply.value === null || !all.some((w) => same(reply.value, w))) return `the value is ${reply.value}, not ${all.map(String).join(" or ")}`;
      }
      const steps = reply.answer?.steps ?? [];
      for (const [name, want] of Object.entries(right.steps ?? {})) {
        const at = steps.filter((s) => clean(s.name) === clean(name));
        if (!at.length) return `there is no line "${name}" (${steps.map((s) => s.name).join(", ")})`;
        if (!at.some((s) => near(s.value, Q(want), within))) return `the line "${name}" has ${at.map((s) => s.value).join(", ")}, not ${want}`;
      }
      for (const [place, want] of Object.entries(right.cells ?? {})) {
        const [table, row, column] = place.split(" / ");
        const tb = (reply.answer?.tables ?? []).find((x) => x.name === table);
        if (!tb) return `there is no table "${table}" (${(reply.answer?.tables ?? []).map((x) => x.name).join(", ")})`;
        const c = tb.columns.indexOf(column), r = tb.rows.find((x) => clean(x[0]) === clean(row));
        if (c < 0) return `the table "${table}" has no column "${column}" (${tb.columns.join(", ")})`;
        if (!r) return `the table "${table}" has no row "${row}"`;
        const given = r[c];
        if (want instanceof Fraction) { if (given === null ? want.sign !== 0 : !same(given, want)) return `${place} is ${given}, not ${want}`; }
        else if ((given ?? "") !== want) return `${place} is "${given}", not "${want}"`;
      }
      if (right.has && !right.has.test(`${reply.text}\n${reply.steps ?? ""}`)) return `the text does not say ${right.has}`;
      if (right.test) { const why = right.test(reply); if (why) return why; }
      if (right.lines !== false) for (const s of steps) { const why = t.line(s); if (why) return why; }
      return "";
    },
    /** One printed line: what stands there, typed into a calculator, gives what is printed. */
    line(step) {
      const shown = clean(step.shown);
      if (!isNumber(shown)) return "";
      const places = (shown.split(".")[1] ?? "").length, half = Q(1n, 2n * 10n ** BigInt(places));
      const value = Q(clean(step.value));
      if (Q(shown).sub(value).abs().cmp(half.add(value.abs().div(10n ** 21n))) > 0) return `${step.name}: the value ${step.value} is printed as ${step.shown}`;
      let typed;
      try { typed = fromFine(fine.evaluate(step.formula)); } catch (e) {
        if (/words/.test(e.message)) { wordLines += 1; return ""; }
        return `${step.name}: ${step.formula}: ${e.message}`;
      }
      lines += 1;
      const off = typed.sub(shown).abs();
      if (off.cmp(half.add(typed.abs().div(10n ** 20n))) <= 0) return "";
      if (places > 6 && off.mul(10n ** 11n).cmp(typed.abs()) <= 0) return "";
      return `${step.name}: ${step.formula} is ${typed.text(places + 3)}, and ${step.shown} is printed`;
    },
    /** The library must say no, for this reason. */
    refuses(name, inputs, why = /./) {
      total += 1;
      count.set(`${name}, refused`, (count.get(`${name}, refused`) ?? 0) + 1);
      let reply;
      try { reply = ask(name, inputs); } catch (e) { t.fault(name, inputs, `a crash: ${e.message}`); return; }
      if (reply.ok) t.fault(name, inputs, `it gave ${reply.value}, and it must say no`);
      else if (!why.test(reply.error)) t.fault(name, inputs, `it says "${reply.error}", which is not ${why}`);
    },
    /** Something that must hold between replies. */
    holds(name, inputs, true_, why) {
      total += 1;
      count.set(`${name}, between replies`, (count.get(`${name}, between replies`) ?? 0) + 1);
      if (!true_) t.fault(name, inputs, why);
    },
    end() {
      for (const [name, n] of count) console.log(name.padEnd(44), String(n).padStart(6));
      console.log(`${lines} printed lines worked out again, ${wordLines} in words`);
      if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${caught} of these were found`);
      console.log(`${total} cases, ${wrong} wrong`);
      process.exit(SPOIL ? (spoiled && caught === spoiled ? 1 : 0) : wrong || !total ? 1 : 0);
    },
    title,
  };
  return t;
}
