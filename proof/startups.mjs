// Claim: cap tables, rounds of funding with SAFEs and notes, dilution, the money of a sale, runway and the measures of
// customers (version 0.6) give the numbers of their definitions, refuse what would mislead, and every printed line gives
// its result again.
//
// How the right values are worked out, from the specification alone, with fractions of whole numbers (BigInt):
//   a round         the shares F(X) that everything converts into grow with X, and F is made of straight pieces. Every
//                   place where a piece can change is collected (two prices of a SAFE cross, or the pool stops being
//                   large enough), the places are sorted, and the first one where F(X) is no longer above X is taken.
//                   Between two places a straight line is solved. This is the smallest solution, and it is not found in
//                   the way in which the specification describes it.
//   a sale          what one common share gets is closed in on by halving, then the straight equation at that place is
//                   solved, and it must give the amount exactly.
//   runway          month by month with whole numbers, which grow as long as they must. Nothing is ever cut.
//   monthly growth  a root, as e^(ln(x) / months) with the 60 decimals of calculator.mjs.
//   rounding        in all seven ways. What lies behind the 21st digit is cut first, as the guide of the library says.
// A number of the reply may differ from the fraction by what a cut after 15 places can do, and by 1 in 10^12 of itself.
// A rounded number must be exactly right. Each printed formula is typed into calculator.mjs and must give the printed
// result within half a unit of the last place (of the sixth place when fewer are printed: zeros at the end are left
// out). A line with more than six places is an input of a later line, and there 1 in 10^11 of the number is enough.
//
// Where the specification is silent, these readings of the library are accepted: common owners are paid out first in the
// list; a plain class exactly at its corner says "preference", a class exactly at its cap "cap", and a class with times 0
// "shares"; tables of a round and of a sale end in a row `all`; the rows of a runway that runs out go to that month; and
// what 28 digits cannot hold may be refused.
//
// Cross-checks need no formula: a cap table adds up to all shares; in a round the shares of a SAFE are its amount by its
// price, and with a post-money cap and no pool its share is amount by cap; diluted_share of one round agrees with a
// round of funding; all payouts of a sale are exactly the amount; a larger amount never gives a share less; the money
// that a runway says is missing is just enough.
//
//   node startups.mjs             the same cases for everybody
//   node startups.mjs 7           other cases
//   node startups.mjs --spoil     changes a number in every 50th reply, and must find all of these
import { call } from "./lab.mjs";
import { evaluate, parse, exp, ln, ONE as FIXED } from "./calculator.mjs";

const SPOIL = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 1) % 2147483646 + 1;
/** A random whole number from `low` to `high`. */
const pick = (low, high) => low + Math.floor((state = state * 48271 % 2147483647) / 2147483647 * (high - low + 1));
const one = (list) => list[pick(0, list.length - 1)];
const list = (n, make) => Array.from({ length: n }, (_, k) => make(k));

// Fractions [top, bottom] with bottom > 0, always shortened. ---------------------------------------------------------
const abs = (x) => (x < 0n ? -x : x);
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const frac = (top, bottom = 1n) => {
  if (bottom < 0n) [top, bottom] = [-top, -bottom];
  const by = gcd(abs(top), bottom);
  return [top / by, bottom / by];
};
const F = (text) => frac(BigInt(String(text).replace(".", "")), 10n ** BigInt((String(text).split(".")[1] ?? "").length));
const add = ([a, b], [c, d]) => frac(a * d + c * b, b * d);
const sub = (x, [c, d]) => add(x, [-c, d]);
const mul = ([a, b], [c, d]) => frac(a * c, b * d);
const div = ([a, b], [c, d]) => frac(a * d, b * c);
const sign = ([a]) => (a > 0n ? 1 : a < 0n ? -1 : 0);
const cmp = ([a, b], [c, d]) => { const x = a * d - c * b; return x > 0n ? 1 : x < 0n ? -1 : 0; };
const size = ([a, b]) => [abs(a), b];
const max = (x, y) => (cmp(x, y) < 0 ? y : x);
const min = (x, y) => (cmp(x, y) > 0 ? y : x);
const ZERO = [0n, 1n], ONE = [1n, 1n], HUNDRED = [100n, 1n];
const N = (x) => [BigInt(x), 1n];
const E = (power) => (power < 0 ? [1n, 10n ** BigInt(-power)] : [10n ** BigInt(power), 1n]);
const sum = (x) => x.reduce(add, ZERO);
const percentOf = (part, all) => div(mul(part, HUNDRED), all);

/** A fraction with this many places, half away from 0. */
function fixed([top, bottom], places) {
  const all = abs(top) * 10n ** BigInt(places), n = all / bottom + (2n * (all % bottom) >= bottom ? 1n : 0n);
  const digits = String(n).padStart(places + 1, "0"), at = digits.length - places;
  return `${top < 0n && n ? "-" : ""}${digits.slice(0, at)}.${digits.slice(at)}`.replace(/\.$/, "");
}
const show = (x) => { const text = fixed(x, 18); return text.includes(".") ? text.replace(/\.?0+$/, "") : text; };

const WAYS = [..."ehztacf"]; // half to even, half up, half down, cut off, away from 0, up, down
const asRound = (text) => ({ places: Number(text.slice(0, -1)), way: text.at(-1) });
function roundedAs([top, bottom], { places, way }) {
  const unit = 10n ** BigInt(places), all = abs(top) * unit, whole = all / bottom, rest = all % bottom, twice = 2n * rest;
  const up = { e: twice > bottom || twice === bottom && whole % 2n === 1n, h: twice >= bottom, z: twice > bottom,
    t: false, a: rest > 0n, c: rest > 0n && top > 0n, f: rest > 0n && top < 0n }[way];
  return frac((top < 0n ? -1n : 1n) * (up ? whole + 1n : whole), unit);
}
/** Rounded to places. First it is cut to 21 digits (up to 23 when the places need them), because the guide of the
 *  library says that what lies behind them is noise. */
function rounded(exact, round) {
  const long = String(abs(exact[0]) / exact[1]).length, { places } = round;
  const more = long + places <= 19 ? 21 - long : long + places <= 23 ? 24 - long : 0;
  return roundedAs(more ? roundedAs(exact, { places: more, way: "h" }) : exact, round);
}

// Checking a reply. ------------------------------------------------------------------------------------------------
const cases = {}, wordsSeen = {};
let total = 0, replies = 0, wrong = 0, spoiled = 0, found = 0, lines = 0, either = 0;

const NUMBER = /^-?\d+(\.\d+)?$/;
/** Is the text this fraction? A cut after 15 places and 28 digits of a Decimal are allowed for, not more. */
function near(text, [top, bottom]) {
  if (!NUMBER.test(String(text))) return false;
  const [a, b] = F(text), off = abs(a * bottom - top * b), whole = b * bottom;
  return off * 10n ** 15n <= whole || off * 10n ** 12n <= abs(top) * b;
}
/** Exactly this number? With 18 digits and more the last one may be one off. */
function same(text, [top, bottom]) {
  if (!NUMBER.test(String(text))) return false;
  const [a, b] = F(text), off = abs(a * bottom - top * b);
  return off === 0n || b > 1n && String(text).replace(/\D/g, "").length >= 18 && off <= bottom;
}
const plain = (text) => String(text).replace(/(\d),(?=\d)/g, "$1");
/** The numbers that a remark or a table holds. */
const numbersIn = (text) => (plain(text).match(/-?\d+(\.\d+)?/g) ?? []).map(F);

/** May the printed text stand for this number? `least` places count when fewer are printed. */
function within(shown, value, least) {
  const printed = shown.split(".")[1]?.length ?? 0, off = size(sub(F(shown), value)), whole = size(value);
  const half = [1n, 2n * 10n ** BigInt(Math.max(least, printed))];
  // Noise: what lies behind the 21st digit, and what the cut of the value after 15 places takes before it is printed.
  return cmp(sub(sub(off, mul(whole, E(-21))), E(-15)), half) <= 0 || printed > 6 && cmp(off, mul(whole, E(-11))) <= 0;
}

/** One expected line. `value` may be a list of values that are all right. */
const line = (name, value, more = {}) => ({ name, value, least: 6, ...more });
const pct = (name, value, more = {}) => line(name, value, { percent: true, ...more });

/** The printed formula again: the fault in words, or "". Formulas in words are counted by name. */
function recalculated(step, want) {
  const shown = step.shown.replace(/%$/, "");
  let formula = String(step.formula);
  const cut = /cut off/.test(formula);
  if (want.cutOff) formula = formula.replace(/,? *\(?cut off\)?/, "");
  let value;
  try { value = evaluate(formula); } catch (error) {
    if (!error.message.startsWith("words")) return `${step.name}: ${step.formula}: ${error.message}`;
    wordsSeen[want.kind ?? step.name] = (wordsSeen[want.kind ?? step.name] ?? 0) + 1;
    return want.words ? "" : `${step.name}: "${step.formula}" are words where a formula belongs`;
  }
  lines += 1;
  const exact = [value, FIXED];
  if (want.cutOff) {
    if (!cut && !/cut off/.test(step.note)) return `${step.name}: nothing says "cut off"`;
    return value / FIXED === BigInt(shown) ? "" : `${step.name}: ${formula}, cut off, is not ${step.shown}`;
  }
  if (want.formula) return want.formula(exact, shown) ? "" : `${step.name}: ${step.formula} does not give ${step.shown}`;
  if (within(shown, exact, want.least)) return "";
  // A long number whose last places happen to be 0 is printed short: then the printed one is the right one, and the
  // formula, with its inputs cut, comes within 1 in 10^11 of it.
  const right = Array.isArray(want.value[0]) ? want.value : [want.value];
  const short = right.some((v) => cmp(size(sub(F(shown), v)), mul(size(v), E(-20))) <= 0) && cmp(size(sub(exact, F(shown))), mul(size(exact), E(-11))) <= 0;
  return short ? "" : `${step.name}: ${step.formula} is not ${step.shown}`;
}

/** The steps of a reply against the expected ones. An optional line may be left out. */
function stepsFault(steps, right) {
  let j = 0, before = null;
  for (const step of steps) {
    while (j < right.length && right[j].name !== step.name && right[j].optional) j += 1;
    const want = right[j];
    j += 1;
    if (!want || want.name !== step.name) break;
    const shown = String(step.shown).replace(/%$/, "");
    if (/%$/.test(step.shown) !== Boolean(want.percent)) return `${step.name}: "${step.shown}" ${want.percent ? "lacks" : "has"} a %`;
    if (!NUMBER.test(shown)) return `${step.name}: "${step.shown}" is not a number`;
    const values = Array.isArray(want.value[0]) ? want.value : [want.value];
    if (!values.some((v) => (want.exact ? same(step.value, v) : near(step.value, v)))) return `${step.name} has the value ${step.value}, not ${show(values[0])}`;
    if (!values.some((v) => (want.exact ? same(shown, v) : within(shown, v, want.least)))) return `${step.name} shows ${step.shown}, not ${show(values[0])}`;
    // A money line before its rounding may well say 0: it shows only what the rounding needs.
    if (!want.exact && !want.money && sign(F(shown)) === 0 && cmp(size(values[0]), E(-12)) > 0) return `${step.name} shows 0 for a number that is not 0`;
    if (want.rounding) {
      if (!/^to /.test(step.formula)) return `rounded: "${step.formula}" does not say how`;
      if (!before || !same(shown, rounded(F(before), want.rounding))) return `rounded: ${before} ${step.formula} is not ${step.shown}`;
    } else {
      const fault = recalculated(step, want);
      if (fault) return fault;
    }
    for (const note of want.note ?? []) {
      if (note instanceof RegExp ? !note.test(step.note) : !numbersIn(step.note).some((x) => cmp(size(sub(x, note.number)), note.by ?? ZERO) <= 0)) {
        return `${step.name}: the remark "${step.note}" does not have ${note instanceof RegExp ? note : show(note.number)}`;
      }
    }
    before = shown;
  }
  const missing = right.slice(j).filter((x) => !x.optional);
  if (missing.length || j > right.length || steps.some((s) => !right.some((w) => w.name === s.name))) {
    return `the steps are ${steps.map((x) => x.name).join(", ")}, not ${right.map((x) => x.name).join(", ")}`;
  }
  return "";
}
/** Does the text show every line with its result? Long lists of steps are cut in the middle. */
function textFault(text, steps) {
  const all = plain(text), shownOnes = steps.length > 40 ? [...steps.slice(0, 20), ...steps.slice(-10)] : steps;
  const missing = shownOnes.find((s) => !all.includes(`= ${plain(s.shown)}`) || !all.includes(plain(s.name)));
  return missing ? `the text has no line "${missing.name} = ${missing.shown}"` : "";
}
/** A Worked: the value, the lines and the text. */
function worked(reply, right) {
  const json = reply.json, value = right.value ?? right.steps.at(-1).value;
  if (!(right.exact ? same(json.value, value) : near(json.value, value))) return `the value is ${json.value}, not ${show(value)}`;
  return stepsFault(json.steps, right.steps) || textFault(reply.text, json.steps);
}
/** A printed table: for every row a line with its name and then its numbers. */
function tableFault(text, rows) {
  const all = plain(text).split("\n");
  for (const row of rows) {
    const found_ = all.some((printed) => {
      const at = printed.indexOf(row.name);
      if (at < 0 || printed.slice(0, at).trim() !== "") return false;
      const cells = printed.slice(at + row.name.length).trim().split(/\s+/);
      return cells.length === row.cells.length && cells.every((cell, k) => row.cells[k].some((x) => same(cell.replace(/%$/, ""), x)));
    });
    if (!found_) return `the table has no line ${row.name}  ${row.cells.map((c) => show(c[0])).join("  ")}`;
  }
  return "";
}
const twoPlaces = (x) => roundedAs(x, { places: 2, way: "h" });
/** The percentage of a table: rounded from the exact one or from the one of the JSON. */
const percentCells = (x) => [twoPlaces(x), twoPlaces(F(fixed(x, 15)))];

// --spoil ------------------------------------------------------------------------------------------------------------
/** Every number in a reply that --spoil may change, as [object, key]. Words and names are left alone. */
function numbers(object, out = []) {
  for (const [key, value] of Object.entries(object)) {
    if (["name", "formula", "note", "title", "text", "worked", "table", "sources", "by", "how"].includes(key)) continue;
    if (value !== null && typeof value === "object") numbers(value, out);
    else if (typeof value === "number" || /^-?\d+(\.\d+)?%?$/.test(String(value))) out.push([object, key]);
  }
  return out;
}
function spoil(reply) {
  if (reply.error !== undefined) return { json: { value: "1", steps: [] }, text: "", worked: "", table: "" };
  const copy = structuredClone(reply), places = numbers(copy), [object, key] = places[spoiled * 7 % places.length];
  object[key] = typeof object[key] === "number" ? object[key] + 1 : object[key].replace(/^-?/, "$&9");
  return copy;
}

/** Sends a request and judges the reply. `right` is { refused } or an answer; with `either`, both may be. */
function check(kind, request, right, judge = worked) {
  let reply = call(request);
  const given = reply;
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  replies += 1;
  if (right.either) either += 1;
  const changed = SPOIL && replies % 50 === 0;
  if (changed) { reply = spoil(reply); spoiled += 1; }
  let fault;
  try {
    if (reply.trap) fault = `the program stopped: ${reply.trap}`;
    else if (reply.error !== undefined) {
      fault = /division by (zero|0)/i.test(reply.error) ? "refused only as a division by zero"
        : !(right.refused || right.either) ? `refused: ${reply.error}`
          : right.reason && !right.reason.test(reply.error) ? `the reason is "${reply.error}", not ${right.reason}`
            : /[a-z]+ [a-z]+/i.test(reply.error) ? "" : `a refusal without words: "${reply.error}"`;
    } else fault = !right.refused ? judge(reply, right) : right.either ? "" : `it was not refused; expected a reason about "${right.refused}"`;
  } catch (error) { fault = `the reply cannot be read: ${error.message}`; }
  if (!fault) return changed ? null : given;
  wrong += 1;
  found += changed;
  if (wrong - found <= 5 && (!SPOIL || !changed)) console.log(`WRONG   ${request}\n  ${fault}`);
  return null;
}
/** A cross-check between replies. */
function cross(kind, ok, what) {
  cases[kind] = (cases[kind] ?? 0) + 1;
  total += 1;
  if (ok) return;
  wrong += 1;
  if (wrong - found <= 5) console.log(`WRONG   ${kind}: ${what}`);
}
const refused = (why, reason) => ({ refused: why, reason });
const style = () => one(["P", "I", "W"]);
const ask = (kind, args, right, judge, label = kind) =>
  check(right.refused ? `${label}, to refuse` : label, `${style()}|${kind}|${args.join("|")}`, right, judge);
/** `good` cases from `make`. */
function run(kind, compute, make, judge, good = 220) {
  for (let done = 0, tries = 0; done < good && tries < good * 30; tries += 1) {
    const args = make(), right = compute(...args);
    if (right.unseen) continue;
    ask(kind, args, right, judge);
    done += 1;
  }
}
/** Requests at a limit, and requests to refuse. */
const limits = (kind, compute, all, judge, label = `${kind} at a limit`) => all.forEach((args) => ask(kind, args, compute(...args), judge, label));

// Random inputs. -------------------------------------------------------------------------------------------------
const cents = (n) => `${n < 0 ? "-" : ""}${Math.floor(Math.abs(n) / 100)}.${String(Math.abs(n) % 100).padStart(2, "0")}`;
const NAMES = ["Founder", "Team", "Asha", "Ravi", "Angel", "Seed fund", "Family", "Mentor", "Early hire", "Advisor"];
const names = (n) => {
  const from = one([0, 1, 2, 3]);
  return list(n, (k) => (k + from < NAMES.length ? NAMES[k + from] : `Holder ${k + from}`));
};
const someShares = () => one([() => `${pick(1, 10)}000000`, () => `${pick(1, 9999999)}`, () => `${pick(1, 100)}`, () => `${pick(0, 2000)}000`,
  () => `${pick(1, 99999)}.${pick(1, 99)}`, () => "0"])();
const holdersText = (x) => x.map(([name, shares]) => `${name}=${shares}`).join(";");
function someHolders(n = one([1, 2, 2, 3, 3, 4, pick(1, 8)])) {
  const out = names(n).map((name) => [name, someShares()]);
  if (out.every(([, s]) => !sign(F(s)))) out[0][1] = "1000";
  return holdersText(out);
}
const holdersOf = (text) => (text === "" ? [] : text.split(";").map((part) => { const [name, shares] = part.split("="); return { name, shares: F(shares) }; }));
const unique = (x) => new Set(x).size === x.length;

// 1. The cap table. ----------------------------------------------------------------------------------------------
function capTable(text) {
  const holders = holdersOf(text);
  if (holders.length < 1 || holders.length > 100) return refused("1 to 100 holders");
  if (holders.some((h) => h.name === "" || sign(h.shares) < 0) || !unique(holders.map((h) => h.name))) return refused("name");
  const all = sum(holders.map((h) => h.shares));
  if (!sign(all)) return refused("no shares");
  return { holders, all, percents: holders.map((h) => percentOf(h.shares, all)),
    steps: [line("all shares", all, { kind: "sum", words: holders.length > 12 }),
      ...holders.map((h) => pct(h.name, percentOf(h.shares, all), { kind: "share" }))] };
}
function holdersFault(got, holders, percents) {
  if (got.length !== holders.length) return `${got.length} holders, not ${holders.length}`;
  for (const [k, h] of holders.entries()) {
    if (got[k].name !== h.name) return `holder ${k + 1} is ${got[k].name}, not ${h.name}`;
    if (!same(got[k].shares, h.shares)) return `${h.name} has ${got[k].shares} shares, not ${show(h.shares)}`;
    if (!near(got[k].percent, percents[k])) return `${h.name} has ${got[k].percent}%, not ${show(percents[k])}`;
  }
  return "";
}
const holderRows = (holders, percents) => holders.map((h, k) => ({ name: h.name, cells: [[h.shares], percentCells(percents[k])] }));
const capJudge = (reply, right) => holdersFault(reply.json.holders, right.holders, right.percents)
  || stepsFault(reply.json.steps, right.steps)
  || tableFault(reply.text, [...holderRows(right.holders, right.percents), { name: "all", cells: [[right.all], [HUNDRED]] }])
  || textFault(reply.worked, reply.json.steps);
run("cap_table", capTable, () => [someHolders()], capJudge);
limits("cap_table", capTable, [["A=1"], ["A=60;B=40"], ["A=0;B=1"], ["A=1;B=1;C=1"], [holdersText(list(100, (k) => [`H${k}`, "3"]))],
  ["A=79000000000;B=0.000001"], ["A=0.0000000001;B=9000000000000"]], capJudge);
limits("cap_table", capTable, [[""], ["A=0"], ["A=0;B=0"], ["A=-1;B=5"], ["A=1;A=2"], ["=5;B=1"], [holdersText(list(101, (k) => [`H${k}`, "3"]))]], capJudge);

// 2. A round of funding. -----------------------------------------------------------------------------------------
const NO_PRICE = /take more than everything/;
function convertiblesOf(text) {
  if (text === "") return [];
  return text.split(";").map((part) => {
    const [name, amount, cap, discount, basis] = part.split("=");
    return { name, amount: F(amount), cap: cap === "" ? null : F(cap), discount: F(discount || "0"), basis };
  });
}
/** The smallest X with X = F(X), or null when there is none. */
function smallest(pieces, places) {
  const h = (x) => sub(sum(pieces(x).map((choices) => choices.reduce(max))), x);
  let from = ZERO, at = h(ZERO);
  if (!sign(at)) return ZERO;
  for (const place of places) {
    const here = h(place);
    if (sign(here) <= 0) return add(from, div(mul(at, sub(place, from)), sub(at, here)));
    [from, at] = [place, here];
  }
  const slope = sub(h(add(from, ONE)), at);
  return sign(slope) < 0 ? add(from, div(at, sub(ZERO, slope))) : null;
}
function fundingRound(holdersText_, convertiblesText, preText, investmentText, investor, poolText, roundText) {
  const holders = holdersOf(holdersText_), convertibles = convertiblesOf(convertiblesText), round = asRound(roundText);
  const pre = F(preText), investment = F(investmentText);
  const pool = poolText === "" ? null : { name: poolText.split("=")[0], percent: F(poolText.split("=")[1]) };
  const held = pool ? holders.find((h) => h.name === pool.name) : undefined;
  if (holders.length < 1 || holders.length > 100 || holders.some((h) => h.name === "" || sign(h.shares) < 0)) return refused("holders");
  if (!sign(sum(holders.map((h) => h.shares)))) return refused("no shares");
  if (sign(pre) <= 0 || sign(investment) <= 0) return refused("pre-money and investment above 0");
  if (convertibles.length > 30) return refused("at most 30 convertibles");
  if (convertibles.some((c) => sign(c.amount) <= 0 || c.cap && sign(c.cap) <= 0 || sign(c.discount) < 0 || cmp(c.discount, HUNDRED) >= 0)) return refused("amount, cap or discount");
  if (pool && (sign(pool.percent) < 0 || cmp(pool.percent, HUNDRED) >= 0)) return refused("pool percent");
  const all = [...holders.map((h) => h.name), ...convertibles.map((c) => c.name), investor, ...(pool && !held ? [pool.name] : [])];
  if (!unique(all)) return refused("names all different");
  if (all.includes("") || pool && pool.name === "") return { either: true, unseen: true, refused: "a name" };
  const E0 = held ? held.shares : ZERO, O = sub(sum(holders.map((h) => h.shares)), E0);
  const f = div(investment, add(pre, investment)), g = sub(ONE, f), q = pool ? div(pool.percent, HUNDRED) : ZERO;
  if (pool && cmp(q, g) >= 0) {
    if (!sign(O) && !convertibles.length) return { either: true, unseen: true, refused: "the pool takes everything" };
    return refused("more than everything", NO_PRICE);
  }
  const filled = div(g, sub(g, q)); // C / (O + X) when the pool is filled up
  const C = (x) => max(add(add(O, x), E0), mul(add(O, x), filled));
  const pieces = (x) => convertibles.map((c) => [
    ...(c.cap ? [div(mul(c.amount, c.basis === "post" ? add(add(O, E0), x) : add(O, E0)), c.cap)] : []),
    ...(sign(c.discount) ? [div(mul(c.amount, C(x)), mul(pre, sub(ONE, div(c.discount, HUNDRED))))] : []),
    div(mul(c.amount, C(x)), pre)]);
  // Every place where F may change its slope.
  const kink = sign(q) ? sub(div(mul(E0, sub(g, q)), q), O) : ZERO;
  const ends = [ZERO, ...(sign(kink) > 0 ? [kink] : [])];
  const places = sign(kink) > 0 ? [kink] : [];
  for (const [at, from] of ends.entries()) {
    const to = ends[at + 1];
    // Within one stretch C is straight, so every piece is straight: two points give it.
    const second = to ?? add(from, ONE), a = pieces(from), b = pieces(second);
    for (let k = 0; k < convertibles.length; k += 1) {
      for (let i = 0; i < a[k].length; i += 1) {
        for (let j = i + 1; j < a[k].length; j += 1) {
          const first = sub(a[k][i], a[k][j]), other = sub(b[k][i], b[k][j]), change = sub(other, first);
          if (!sign(change)) continue;
          const x = sub(from, div(mul(first, sub(second, from)), change));
          if (cmp(x, from) > 0 && (!to || cmp(x, to) < 0)) places.push(x);
        }
      }
    }
  }
  places.sort(cmp);
  const X = smallest(pieces, places);
  if (X === null) return refused("more than everything", NO_PRICE);
  const before = C(X), price = div(pre, before), K = add(add(O, E0), X), after = div(before, g);
  const converted = convertibles.map((c) => {
    const cap = c.cap ? div(c.cap, c.basis === "post" ? K : add(O, E0)) : null;
    const discount = sign(c.discount) ? mul(price, sub(ONE, div(c.discount, HUNDRED))) : null;
    const choices = [["cap", cap], ["discount", discount], ["round price", price]].filter(([, p]) => p);
    const lowest = choices.map(([, p]) => p).reduce(min);
    const by = choices.find(([, p]) => !cmp(p, lowest))[0];
    // Two prices that differ only behind the 20th digit cannot be told apart by 28 digits.
    const close = choices.filter(([, p]) => cmp(sub(p, lowest), mul(lowest, E(-20))) <= 0).map(([w]) => w);
    const shares = div(c.amount, lowest);
    return { name: c.name, cap, discount, price: lowest, by, words: close, exact: shares, shares: rounded(shares, round) };
  });
  if (cmp(sum(converted.map((c) => c.exact)), X)) throw new Error(`no solution: ${holdersText_} ${convertiblesText}`);
  const P = pool ? max(E0, mul(q, after)) : ZERO, newPool = pool ? rounded(sub(P, E0), round) : ZERO;
  const newExact = div(investment, price), newShares = rounded(newExact, round);
  const table = [...holders.map((h) => ({ name: h.name, shares: h === held ? add(E0, newPool) : h.shares })),
    ...converted.map((c) => ({ name: c.name, shares: c.shares })), ...(pool && !held ? [{ name: pool.name, shares: newPool }] : []),
    { name: investor, shares: newShares }];
  const everything = sum(table.map((h) => h.shares)), percents = table.map((h) => percentOf(h.shares, everything));
  const post = add(pre, investment);
  const steps = [line("shares before the round", add(O, E0), { kind: "sum", words: holders.length > 12 }),
    line("post-money", post), pct("the investor gets", mul(f, HUNDRED)),
    line("shares before the new money", before, { words: true }), line("price per share", price),
    ...(convertibles.some((c) => c.cap && c.basis === "post") ? [line("shares that count for the caps", K, { words: convertibles.length > 12 })] : []),
    ...converted.flatMap((c) => [
      ...(c.cap ? [line(`${c.name}, cap price`, c.cap, { kind: "cap price" })] : []),
      ...(c.discount ? [line(`${c.name}, discount price`, c.discount, { kind: "discount price" })] : []),
      line(c.name, c.exact, { kind: "converted", note: [new RegExp(c.words.join("|")), { number: c.shares }] })]),
    ...(pool ? [line(pool.name, P, { kind: "pool", words: !cmp(P, E0),
      note: sign(sub(P, E0)) ? [{ number: newPool }] : [] })] : []),
    line(investor, newExact, { kind: "investor", note: [{ number: newShares }] }),
    ...table.map((h, k) => pct(`${h.name} after`, percents[k], { kind: "after" }))];
  const answer = { price, post, newShares, newPool, converted, holders: table, percents, steps, X, value: price };
  // Beyond 10^21 shares, 28 digits are not sure any more.
  if (cmp(everything, E(21)) > 0 || cmp(price, E(-9)) < 0) answer.either = answer.unseen = true;
  return answer;
}
function roundJudge(reply, right) {
  const json = reply.json;
  if (!near(json.price, right.price)) return `the price is ${json.price}, not ${show(right.price)}`;
  if (!same(json.post_money, right.post)) return `post_money is ${json.post_money}, not ${show(right.post)}`;
  if (!same(json.new_shares, right.newShares)) return `new_shares is ${json.new_shares}, not ${show(right.newShares)}`;
  if (!same(json.pool_shares, right.newPool)) return `pool_shares is ${json.pool_shares}, not ${show(right.newPool)}`;
  if (json.converted.length !== right.converted.length) return `${json.converted.length} converted`;
  for (const [k, c] of right.converted.entries()) {
    const got = json.converted[k];
    if (got.name !== c.name) return `converted ${k + 1} is ${got.name}, not ${c.name}`;
    if (!near(got.price, c.price)) return `${c.name}: the price is ${got.price}, not ${show(c.price)}`;
    if (!c.words.includes(got.by)) return `${c.name}: by ${got.by}, not ${c.by}`;
    if (!same(got.shares, c.shares)) return `${c.name}: ${got.shares} shares, not ${show(c.shares)}`;
  }
  return holdersFault(json.holders, right.holders, right.percents) || stepsFault(json.steps, right.steps)
    || tableFault(reply.text, [...holderRows(right.holders, right.percents), { name: "all", cells: [[sum(right.holders.map((h) => h.shares))], [HUNDRED]] }])
    || textFault(reply.worked, json.steps);
}

const roundShares = () => one(["0t", "0t", "0t", "0h", "0e", "0z", "0a", "0c", "0f", "2h", "4t"]);
const amount = () => one([() => `${pick(1, 200)}0000`, () => `${pick(1, 50)}00000`, () => `${pick(1000, 2000000)}`, () => cents(pick(1, 1e8))])();
const preMoney = () => one([() => `${pick(1, 100)}000000`, () => `${pick(10, 500)}00000`, () => cents(pick(1e7, 2e9))])();
const discountText = () => one(["0", "0", "10", "20", "25", "50", "15.5", `${pick(1, 60)}`]);
const CONVERTIBLE_NAMES = ["SAFE A", "SAFE B", "SAFE C", "Note", "Note B", "Bridge"];
function someConvertibles(pre, n = one([0, 0, 1, 1, 2, 2, 3, 3, pick(1, 6)])) {
  return list(n, (k) => {
    const cap = pick(0, 3) ? fixed(mul(F(pre), frac(BigInt(pick(20, 300)), 100n)), 2).replace(/\.00$/, "") : "";
    return `${k < 6 ? CONVERTIBLE_NAMES[k] : `C${k}`}=${amount()}=${cap}=${discountText()}=${one(["post", "post", "pre"])}`;
  }).join(";");
}
function roundArgs() {
  const holders = someHolders(), pre = preMoney(), kind = pick(0, 5);
  let all = holders, pool = "";
  if (kind === 1 || kind === 2) pool = `Pool=${one(["10", "15", "20", "5", "0", `${pick(1, 40)}`, cents(pick(1, 4000))])}`;
  if (kind === 2) all = `${holders};Pool=${one(["0", "100000", `${pick(1, 5000000)}`, "50000000"])}`;
  const investment = one([() => fixed(mul(F(pre), frac(BigInt(pick(1, 60)), 100n)), 2).replace(/\.00$/, ""), () => `${pick(1, 300)}00000`])();
  return [all, someConvertibles(pre), pre, investment, one(["Series A", "Seed round", "New fund"]), pool, roundShares()];
}
run("funding_round", fundingRound, roundArgs, roundJudge, 700);
// Many convertibles at once.
run("funding_round", fundingRound, () => {
  const pre = `${pick(50, 100)}000000`;
  const some = list(pick(10, 30), (k) => `C${k}=${pick(1, 100)}0000=${pick(0, 3) ? `${pick(30, 200)}000000` : ""}=${discountText()}=${one(["post", "pre"])}`);
  return [someHolders(), some.join(";"), pre, `${pick(1, 30)}000000`, "Series A", one(["", "Pool=10"]), "0t"];
}, roundJudge, 30);
// Prices that are exactly equal: a cap equal to the pre-money value, after the money or before it.
run("funding_round", fundingRound, () => {
  const pre = pick(2, 60) * 1000000, amount_ = pick(1, 20) * 50000, discount = one([0, 20, 25, 50]);
  const cap = one([
    () => [pre, "0", "post"],
    () => [pre - amount_, "0", "pre"],
    () => [pre * (100 - discount) / 100, String(discount), "post"],
  ])();
  return [someHolders(), `SAFE=${amount_}=${cap[0]}=${cap[1]}=${cap[2]}`, `${pre}`, `${pick(1, 20)}000000`, "Series A", "", "0t"];
}, roundJudge, 150);
const BASE = ["Founders=10000000", "SAFE=500000=10000000=0=post", "15000000", "5000000", "Series A", "Pool=10", "0t"];
const withArg = (at, value) => BASE.map((x, k) => (k === at ? value : x));
limits("funding_round", fundingRound, [BASE, withArg(1, ""), withArg(5, ""), withArg(5, "Pool=0"), withArg(1, "SAFE=500000==0=post"),
  withArg(1, "SAFE=500000==20=pre"), withArg(1, "SAFE=500000=10000000=0=pre"), withArg(0, "Founders=10000000;Pool=3000000"),
  withArg(0, "Pool=1000000"), withArg(1, "SAFE=9999999=10000000=0=post"), withArg(5, "Pool=74.99"),
  withArg(1, "SAFE=500000=10000000=99.99=post"), withArg(6, "6h"), withArg(1, "SAFE=500000=10000000==post"),
  withArg(1, list(30, (k) => `S${k}=100000=20000000=10=post`).join(";")),
  ["A=1000;Pool=250", "", "3000000", "1000000", "New", "Pool=15", "0t"],
  ["A=600;B=400", "N=100000=2000000=20=pre;M=100000=2000000=20=post", "3000000", "1000000", "New", "Pool=20", "2h"]], roundJudge);
// Everything or more than everything is taken: no price. Also every other refusal.
limits("funding_round", fundingRound, [withArg(1, "SAFE=10000000=10000000=0=post"), withArg(1, "SAFE=12000000=10000000=0=post"),
  withArg(1, "A=6000000=10000000=0=post;B=4000000=10000000=0=post"), withArg(5, "Pool=75"), withArg(5, "Pool=80"), withArg(5, "Pool=99.99"),
  withArg(1, "SAFE=15000000==0=post"), withArg(1, "SAFE=20000000==0=pre"), withArg(1, "SAFE=12000000==20=pre"),
  withArg(0, ""), withArg(0, "Founders=0"), withArg(0, "A=-1;B=5"), withArg(0, "A=1;A=1"), withArg(2, "0"), withArg(2, "-1"), withArg(3, "0"),
  withArg(3, "-5"), withArg(1, "SAFE=0=10000000=0=post"), withArg(1, "SAFE=-5=10000000=0=post"), withArg(1, "SAFE=500000=0=0=post"),
  withArg(1, "SAFE=500000=-1=0=post"), withArg(1, "SAFE=500000=10000000=100=post"), withArg(1, "SAFE=500000=10000000=-1=post"),
  withArg(5, "Pool=100"), withArg(5, "Pool=-1"), withArg(1, "S=1=100000000=0=post;S=2=100000000=0=post"), withArg(4, "Founders"),
  withArg(4, "SAFE"), withArg(4, "Pool"), withArg(1, "Founders=500000=10000000=0=post"), withArg(1, "Pool=500000=10000000=0=post"),
  withArg(1, list(31, (k) => `S${k}=1000=20000000=0=post`).join(";"))], roundJudge);

// What a SAFE with a post-money cap is worth, and one round against diluted_share.
for (let done = 0; done < 120;) {
  const safe = pick(1, 40) * 50000, cap = pick(5, 60) * 1000000, pre = cap + pick(0, 40) * 1000000, investment = pick(1, 20) * 1000000;
  const args = [someHolders(), `SAFE=${safe}=${cap}=0=post`, `${pre}`, `${investment}`, "Series A", "", "15h"], right = fundingRound(...args);
  if (right.refused || right.either) continue;
  done += 1;
  const reply = ask("funding_round", args, right, roundJudge);
  if (!reply) continue;
  // With a post-money cap the SAFE has amount / cap of the company before the new money.
  const before = reply.json.holders.slice(0, -1), held = sum(before.map((h) => F(h.shares)));
  const got = div(F(reply.json.converted[0].shares), held);
  cross("cross: a SAFE has amount / cap", cmp(size(sub(got, frac(BigInt(safe), BigInt(cap)))), E(-9)) <= 0, `${args.join("|")}: ${show(got)}`);
  const f = percentOf(F(`${investment}`), F(`${pre + investment}`));
  const start = reply.json.converted[0].shares, whole = percentOf(F(start), held);
  const diluted = call(`P|diluted_share|${fixed(whole, 20)}|${fixed(f, 20)}`);
  const safeRow = reply.json.holders.find((h) => h.name === "SAFE");
  cross("cross: diluted like diluted_share", !diluted.error && cmp(size(sub(F(diluted.json.value), F(safeRow.percent))), E(-9)) <= 0,
    `${args.join("|")}: ${safeRow.percent} and ${diluted.json?.value ?? diluted.error}`);
}

// 3. Dilution. ---------------------------------------------------------------------------------------------------
function dilutedShare(percentText, soldText) {
  const percent = F(percentText), sold = soldText === "" ? [] : soldText.split(" ").map(F);
  if (sign(percent) <= 0 || cmp(percent, HUNDRED) > 0) return refused("share above 0 and at most 100");
  if (sold.length < 1 || sold.length > 50 || sold.some((s) => sign(s) < 0 || cmp(s, HUNDRED) >= 0)) return refused("rounds");
  let left = percent;
  const steps = sold.map((s, k) => {
    left = mul(left, sub(ONE, div(s, HUNDRED)));
    return pct(`after round ${k + 1}`, left, { kind: "after round" });
  });
  const answer = { value: left, steps };
  // 28 places cannot hold what is left of next to nothing.
  // Below 10^-14 the library refuses.
  if (cmp(left, E(-12)) < 0) answer.either = answer.unseen = true;
  return answer;
}
const soldOne = () => one(["20", "25", "10", "0", "0.5", "99.99", `${pick(1, 60)}`, cents(pick(0, 5000))]);
run("diluted_share", dilutedShare, () => [one(["100", "60", "50", `${pick(1, 100)}`, cents(pick(1, 10000)), "0.000001"]),
  list(one([1, 2, 3, 4, pick(1, 12), pick(1, 50)]), soldOne).join(" ")], worked);
limits("diluted_share", dilutedShare, [["100", "0"], ["100", "99.999999"], ["0.01", list(50, () => "99").join(" ")], ["60", "20 15 20"],
  ["100", list(50, () => "1").join(" ")]], worked);
limits("diluted_share", dilutedShare, [["0", "20"], ["-1", "20"], ["100.01", "20"], ["60", ""], ["60", "100"], ["60", "-1"], ["60", "20 101"],
  ["60", list(51, () => "1").join(" ")]], worked);

// 4. A sale. -----------------------------------------------------------------------------------------------------
function preferredOf(text) {
  if (text === "") return [];
  return text.split(";").map((part) => {
    const [name, shares, invested, times, kind] = part.split("=");
    return { name, shares: F(shares), invested: F(invested), times: F(times), kind: kind.split(":")[0], cap: kind.includes(":") ? F(kind.split(":")[1]) : null };
  });
}
/** The ways in which a class can be at x: the fixed part, the shares that grow with x, and the words for it. */
function ways(c, x) {
  const L = mul(c.invested, c.times), sx = mul(c.shares, x);
  // `rank` decides the word where two ways meet: the lower one is said. A class without preference holds only shares.
  const way = (fixed_, slope, word, rank) => ({ fixed: fixed_, slope, how: [sign(L) ? word : "shares"], rank });
  const pref = way(L, ZERO, "preference", 0), shares = way(ZERO, c.shares, "shares", 2), both = way(L, c.shares, "both", 1);
  if (c.kind === "plain") return cmp(L, sx) > 0 ? [pref] : cmp(L, sx) < 0 ? [shares] : [pref, shares];
  if (c.kind === "participating") return [both];
  const K = mul(c.invested, c.cap), cap = way(K, ZERO, "cap", 0);
  if (cmp(sx, K) > 0) return [shares];
  if (!cmp(sx, K)) return [cap, shares];
  const grown = add(L, sx);
  return cmp(grown, K) < 0 ? [both] : cmp(grown, K) > 0 ? [cap] : [both, cap];
}
const gets = (c, x) => { const [w] = ways(c, x); return add(w.fixed, mul(w.slope, x)); };
function exitPayout(amountText, commonText, preferredText, roundText) {
  const money = F(amountText), common = holdersOf(commonText), preferred = preferredOf(preferredText), round = asRound(roundText);
  if (sign(money) <= 0) return refused("amount above 0");
  if (common.length > 100 || preferred.length > 30 || common.some((h) => h.name === "" || sign(h.shares) < 0)
    || !common.some((h) => sign(h.shares) > 0)) return refused("common holders");
  if (preferred.some((c) => c.name === "" || sign(c.shares) <= 0 || sign(c.invested) <= 0 || sign(c.times) < 0
    || c.kind === "capped" && cmp(c.cap, c.times) < 0)) return refused("classes");
  if (!unique([...common, ...preferred].map((h) => h.name))) return refused("names different");
  const L = preferred.map((c) => mul(c.invested, c.times)), preferences = sum(L), commons = sum(common.map((h) => h.shares));
  const enough = cmp(money, preferences) > 0;
  let x = ZERO;
  if (enough) {
    const all = (y) => add(mul(commons, y), sum(preferred.map((c) => gets(c, y))));
    let low = ZERO, high = div(money, commons);
    for (let step = 0; ; step += 1) {
      const middle = mul(add(low, high), [1n, 2n]);
      if (cmp(all(middle), money) < 0) low = middle; else high = middle;
      if (step < 60 || step % 20) continue;
      const at = preferred.map((c) => ways(c, middle)[0]);
      const y = div(sub(money, sum(at.map((w) => w.fixed))), add(commons, sum(at.map((w) => w.slope))));
      if (!cmp(all(y), money)) { x = y; break; }
      if (step > 2000) throw new Error(`x is not found: ${amountText} ${preferredText}`);
    }
  }
  const everybody = [
    ...common.map((h) => ({ name: h.name, kind: "common", exact: mul(h.shares, x), how: ["shares"], common: h })),
    ...preferred.map((c, k) => {
      if (enough) return { name: c.name, kind: "preferred", exact: gets(c, x), how: ways(c, x).reduce((a, b) => (b.rank < a.rank ? b : a)).how, ways: ways(c, x) };
      const K = c.kind === "capped" ? mul(c.invested, c.cap) : null;
      return { name: c.name, kind: "preferred", exact: div(mul(money, L[k]), preferences),
        how: sign(L[k]) ? (K && !cmp(K, L[k]) && !cmp(money, preferences) ? ["preference", "cap"] : ["preference"]) : ["shares"] };
    })];
  if (cmp(sum(everybody.map((p) => p.exact)), money)) throw new Error(`the payouts do not add up: ${amountText} ${preferredText}`);
  /** The payouts, rounded. `by` says how the largest one is judged: before rounding or after it. */
  const payouts = (by) => {
    const out = everybody.map((p) => ({ ...p, rounded: rounded(p.exact, round) }));
    const rest = sub(money, sum(out.map((p) => p.rounded)));
    let taker = 0;
    out.forEach((p, k) => { if (cmp(p[by], out[taker][by]) > 0) taker = k; });
    out.forEach((p, k) => { p.takes = k === taker && sign(rest) !== 0; p.amount = k === taker ? add(p.rounded, rest) : p.rounded; });
    return out;
  };
  const answer = { x, preferences, enough, money, round, payouts, everybody, preferred, commons };
  if (payouts("rounded").some((p) => sign(p.amount) < 0)) answer.either = answer.unseen = true;
  // An amount for each share that 28 places cannot hold may be refused.
  if (sign(x) && cmp(x, E(-15)) < 0) answer.either = answer.unseen = true;
  return answer;
}
function exitSteps(right, out) {
  const head = [line("preferences together", right.preferences, { kind: "sum", words: right.preferred.length > 12 })];
  const place = Math.min(6, right.round.places + 2);
  const payLine = (p) => line(p.name, p.amount, { kind: "payout", exact: true, optional: !right.enough && p.kind === "common",
    least: place, words: !right.enough && p.kind === "common",
    // The formula gives the amount before rounding, or the amount that is paid with what rounding leaves.
    formula: (value, shown) => cmp(size(sub(value, p.exact)), add(mul(size(p.exact), E(-10)), E(-9))) <= 0 || within(shown, value, place),
    note: p.takes ? [/round/i] : [] });
  if (!right.enough) return [[...head, ...out.map(payLine)]];
  // A class exactly at a corner may count among the fixed amounts or among the shares.
  let choices = [{ fixed: ZERO, slope: right.commons }];
  for (const p of out.filter((p) => p.kind === "preferred")) {
    choices = choices.flatMap((c) => p.ways.map((w) => ({ fixed: add(c.fixed, w.fixed), slope: add(c.slope, w.slope) }))).slice(0, 64);
  }
  return choices.map((c) => [...head,
    line("fixed amounts", c.fixed, { kind: "fixed", words: right.preferred.length > 12 }),
    line("shares that share", c.slope, { kind: "sharing", words: right.preferred.length + right.commons[0].toString().length > 12 }),
    line("for each share", right.x),
    ...out.map(payLine)]);
}
function exitJudge(reply, right) {
  const json = reply.json;
  if (!near(json.per_share, right.x)) return `per_share is ${json.per_share}, not ${show(right.x)}`;
  const names_ = json.payouts.map((p) => p.name).join(";");
  let fault = "";
  {
    for (const by of ["rounded", "exact"]) {
      const out = right.payouts(by);
      if (out.map((p) => p.name).join(";") !== names_) { fault ||= `the payouts are ${names_}`; continue; }
      fault = "";
      for (const [k, p] of out.entries()) {
        const got = json.payouts[k];
        if (!same(got.amount, p.amount)) { fault = `${p.name} gets ${got.amount}, not ${show(p.amount)}`; break; }
        if (!near(got.percent, percentOf(p.amount, right.money))) { fault = `${p.name}: ${got.percent}%, not ${show(percentOf(p.amount, right.money))}`; break; }
        if (!p.how.includes(got.how)) { fault = `${p.name}: how is "${got.how}", not ${p.how.join(" or ")}`; break; }
      }
      if (!fault) {
        const all = exitSteps(right, out).map((steps) => stepsFault(json.steps, steps));
        fault = all.includes("") ? "" : all[0];
      }
      if (!fault) {
        return tableFault(reply.text, [...out.map((p) => ({ name: p.name, cells: [[p.amount], percentCells(percentOf(p.amount, right.money))] })),
          { name: "all", cells: [[right.money], [HUNDRED]] }])
          || textFault(reply.worked, json.steps);
      }
    }
  }
  return fault;
}
const investorNames = ["Series A", "Series B", "Series C", "Angels", "Seed"];
const times = () => one(["1", "1", "1", "2", "1.5", "0", "3", cents(pick(0, 300))]);
function aClass(k) {
  const t = times(), kind = one(["plain", "plain", "participating", "capped"]);
  const cap = kind === "capped" ? `:${fixed(add(F(t), one([ZERO, ONE, [2n, 1n], F(cents(pick(0, 500)))])), 2).replace(/\.?0+$/, "")}` : "";
  return `${k < 5 ? investorNames[k] : `P${k}`}=${pick(1, 40)}00000=${pick(1, 100)}00000=${t}=${kind}${cap}`;
}
const someMoney = () => one([() => `${pick(1, 100)}00000`, () => `${pick(1, 300)}000000`, () => cents(pick(1, 1e9)), () => `${pick(1, 1000000)}`])();
const exitRound = () => one(["2h", "2h", "2h", "0h", "0t", "0f", "2e", "2a", "2c", "2z", "4h", "6h", "0e"]);
const exitArgs = () => {
  const common = holdersText(names(one([1, 1, 2, 3, pick(1, 5)])).map((n) => [n, `${pick(1, 100)}00000`]));
  return [someMoney(), common, list(one([0, 1, 1, 2, 2, 3, 3, pick(1, 6)]), aClass).join(";"), exitRound()];
};
run("exit_payout", exitPayout, exitArgs, exitJudge, 700);
run("exit_payout", exitPayout, () => [someMoney(), "Founders=5000000", list(pick(8, 30), aClass).join(";"), "2h"], exitJudge, 25);
// At every corner, just below it and just above it.
for (let done = 0; done < 150;) {
  const [, common, preferred, round] = exitArgs();
  const classes = preferredOf(preferred);
  if (!classes.length) continue;
  const c = one(classes), L = mul(c.invested, c.times);
  const corners = [...(c.kind === "plain" ? [div(L, c.shares)] : []),
    ...(c.kind === "capped" ? [div(sub(mul(c.invested, c.cap), L), c.shares), div(mul(c.invested, c.cap), c.shares)] : [])];
  const commons = sum(holdersOf(common).map((h) => h.shares));
  const x = corners.length ? one(corners) : ZERO;
  const together = add(mul(commons, x), sum(classes.map((d) => gets(d, x))));
  const at = sign(x) ? together : sum(classes.map((d) => mul(d.invested, d.times)));
  const value = add(at, one([ZERO, ZERO, E(-2), sub(ZERO, E(-2))]));
  const text = show(value);
  if (sign(value) <= 0 || cmp(F(text), value)) continue;
  done += 1;
  ask("exit_payout", [text, common, preferred, round], exitPayout(text, common, preferred, round), exitJudge, "exit_payout at a corner");
}
const SALE = ["10000000", "Founders=8000000", "Series A=2000000=5000000=1=plain", "2h"];
const sale = (at, value) => SALE.map((x, k) => (k === at ? value : x));
limits("exit_payout", exitPayout, [SALE, sale(0, "0.01"), sale(0, "5000000"), sale(0, "25000000"), sale(0, "5000000.01"),
  sale(2, ""), sale(2, "Series A=2000000=5000000=0=plain"), sale(2, "Series A=2000000=5000000=1=capped:1"),
  sale(2, "Series A=2000000=5000000=0=participating"), sale(1, "Founders=8000000;Gone=0"), sale(0, "100.005"),
  ["100", "A=1;B=1;C=1", "", "2h"], ["1000000", "A=3", "X=1=100=1=plain;Y=1=100=1=plain;Z=1=100=1=plain", "2h"],
  ["200", "A=3", "X=1=100=1=plain;Y=1=100=1=plain;Z=1=100=1=plain", "2h"],
  ["50000000", holdersText(list(100, (k) => [`H${k}`, "1000"])), list(30, (k) => `P${k}=1000=100000=1=participating`).join(";"), "2h"]], exitJudge);
limits("exit_payout", exitPayout, [sale(0, "0"), sale(0, "-1"), sale(1, ""), sale(1, "Founders=0"), sale(1, "Founders=-1"),
  sale(1, "A=1;A=1"), sale(2, "Series A=0=5000000=1=plain"), sale(2, "Series A=2000000=0=1=plain"), sale(2, "Series A=2000000=5000000=-1=plain"),
  sale(2, "Series A=2000000=5000000=2=capped:1.99"), sale(2, "Founders=2000000=5000000=1=plain"),
  sale(2, list(31, (k) => `P${k}=1=1=1=plain`).join(";")), sale(1, holdersText(list(101, (k) => [`H${k}`, "1"])))], exitJudge);
// A larger sale never gives anybody less, and all payouts are the amount.
for (let done = 0; done < 100;) {
  const [, common, preferred] = exitArgs();
  const a = pick(1, 100000) * 1000, b = a + pick(1, 100000) * 1000;
  done += 1;
  const [small, large] = [a, b].map((money) => ask("exit_payout", [`${money}`, common, preferred, "15h"], exitPayout(`${money}`, common, preferred, "15h"), exitJudge));
  if (!small || !large) continue;
  cross("cross: payouts are the amount", !cmp(sum(small.json.payouts.map((p) => F(p.amount))), N(a)), `${a}|${common}|${preferred}`);
  cross("cross: never less", small.json.payouts.every((p, k) => cmp(sub(F(large.json.payouts[k].amount), F(p.amount)), sub(ZERO, E(-6))) >= 0),
    `${a} and ${b}|${common}|${preferred}`);
}

// 5. Runway. -----------------------------------------------------------------------------------------------------
const decimals = (text) => (text.split(".")[1] ?? "").length;
const scaled = (text, places) => BigInt(text.replace(".", "")) * 10n ** BigInt(places - decimals(text));
const TOO_LONG = /more than 600 months/;
function runway(cashText, incomeText, costsText, incomeGrowth, costGrowth, roundText) {
  const values = [cashText, incomeText, costsText], growths = [incomeGrowth, costGrowth], round = asRound(roundText);
  const [cash, income, costs] = values.map(F), [gi, gc] = growths.map(F);
  if (sign(cash) < 0 || sign(income) < 0 || sign(costs) < 0 || !sign(income) && !sign(costs)) return refused("cash, income, costs");
  if (growths.some((g) => cmp(F(g), [-100n, 1n]) <= 0 || cmp(F(g), [1000n, 1n]) > 0)) return refused("growth");
  const places = Math.max(...values.map(decimals)), a = Math.max(...growths.map(decimals)) + 2;
  const step = 10n ** BigInt(a);
  const [up, down] = growths.map((g) => step + scaled(g, a - 2));
  let [having, in_, out_] = values.map((v) => scaled(v, places));
  let bottom = 10n ** BigInt(places), gone = null, pays = null, never = false, everLowest = cash, most = ZERO, faded = false;
  const walked = [];
  for (let k = 1; k <= 600; k += 1) {
    if (k > 1) { in_ *= up; out_ *= down; bottom *= step; having *= step; }
    having += in_ - out_;
    // Income or costs that shrink below what 28 places can hold are 0 for the library, and not here.
    if ([in_, out_].some((v) => v > 0n && v * 10n ** 20n < bottom)) faded = true;
    const now = [having, bottom];
    walked.push({ month: k, income: [in_, bottom], costs: [out_, bottom], cash: now });
    if (pays === null && in_ >= out_) pays = k;
    if (gone === null && having < 0n) gone = k;
    // Month by month the cash only falls until the business pays for itself, so this is the lowest of the whole way.
    if (cmp(now, everLowest) < 0) everLowest = now;
    for (const v of [now, [in_, bottom], [out_, bottom]]) if (cmp(size(v), most) > 0) most = size(v);
    if (gone === null && in_ >= out_ && cmp(gi, gc) >= 0) never = true;
    if (never || gone !== null && (pays !== null || cmp(gi, gc) <= 0 && in_ < out_)) break;
  }
  if (!never && gone === null) {
    const answer = refused("600 months", TOO_LONG);
    if (cmp(most, E(19)) > 0) answer.reason = undefined;
    if (faded) answer.either = answer.unseen = true;
    return answer;
  }
  // The rows go to the month in which the cash is gone, and when it never is, to the month that pays for itself.
  const rows = walked.slice(0, never ? pays : gone);
  let lowest = cash, lowestMonth = 0;
  for (const row of rows) if (cmp(row.cash, lowest) < 0) [lowest, lowestMonth] = [row.cash, row.month];
  const months = never ? null : gone - 1;
  const missing = !never && pays !== null && pays >= gone && cmp(gi, gc) >= 0 ? rounded(sub(ZERO, everLowest), { places: round.places, way: "c" }) : null;
  const first = sub(income, costs), earned = sign(first) >= 0;
  const flat = !sign(gi) && !sign(gc) && cmp(costs, income) > 0;
  const by = [1n, 10n ** BigInt(Math.min(round.places, 2))];
  const steps = [
    line(earned ? "earned in the first month" : "lost in the first month", earned ? first : sub(ZERO, first)),
    line("full months", N(months ?? 0), { exact: true, words: !flat || never, cutOff: flat && !never,
      note: never ? [/[a-z]/i] : [{ number: gone > 1 ? rows[gone - 2].cash : cash, by }, { number: rows[gone - 1].cash, by }] }),
    ...(pays === null ? [] : [line("pays for itself", N(pays), { exact: true, words: true })]),
    line("lowest cash", [lowest, rounded(lowest, round)], { words: true }),
    ...(missing === null ? [] : [line("missing", missing, { words: true, exact: true })])];
  const answer = { months, lowest, lowestMonth, pays, missing, rows, steps, round };
  if (cmp(most, E(19)) > 0 || faded) answer.either = answer.unseen = true;
  return answer;
}
function runwayJudge(reply, right) {
  const json = reply.json, round = right.round;
  if (json.months !== right.months) return `months is ${json.months}, not ${right.months}`;
  if (json.pays_for_itself !== right.pays) return `pays_for_itself is ${json.pays_for_itself}, not ${right.pays}`;
  if (!same(json.lowest, rounded(right.lowest, round))) return `lowest is ${json.lowest}, not ${show(rounded(right.lowest, round))}`;
  if (json.lowest_month !== right.lowestMonth) return `lowest_month is ${json.lowest_month}, not ${right.lowestMonth}`;
  if (right.missing === null ? json.missing !== null : !same(json.missing, right.missing)) return `missing is ${json.missing}, not ${right.missing && show(right.missing)}`;
  if (json.rows.length !== right.rows.length) return `${json.rows.length} rows, not ${right.rows.length}`;
  const table = plain(reply.table).split("\n").map((x) => x.trim().split(/\s+/));
  for (const [k, want] of right.rows.entries()) {
    const row = json.rows[k];
    if (row.month !== want.month) return `row ${k + 1} is month ${row.month}`;
    const printed = table.find((x) => x.length === 4 && x[0] === String(want.month));
    if (!printed) return `the table has no month ${want.month}`;
    for (const [c, name] of ["income", "costs", "cash"].entries()) {
      const value = rounded(want[name], round);
      if (!same(row[name], value)) return `month ${want.month}: ${name} is ${row[name]}, not ${show(value)}`;
      if (![twoPlaces(value), twoPlaces(want[name])].some((x) => same(printed[c + 1], x))) return `month ${want.month}: the table has ${printed[c + 1]} as ${name}`;
    }
  }
  return stepsFault(json.steps, right.steps) || textFault(reply.text, json.steps);
}
const runRound = () => one(["2h", "2h", "0h", "0t", "2a", "2c", "2f", "2e", "2z", "4h", "6h"]);
const flow = () => one([() => `${pick(1, 100)}0000`, () => `${pick(1, 5000)}00`, () => cents(pick(1, 1e8)), () => `${pick(1, 1000)}`, () => "0"])();
const growth = () => one(["0", "0", "8", "2", "5", "10", "1", "-2", "15", "0.5", "-10", "3.25", `${pick(-5, 20)}`, cents(pick(-500, 1500))]);
const runArgs = () => {
  const income = flow(), costs = flow();
  const cash = one([() => `${pick(1, 100)}00000`, () => `${pick(1, 100)}000`, () => "0", () => cents(pick(1, 1e9)),
    () => show(mul(sub(F(costs), F(income)), N(pick(1, 40)))).replace(/^-.*/, "5000")])();
  return [cash, income, costs, growth(), growth(), runRound()];
};
run("runway", runway, runArgs, runwayJudge, 500);
// The business pays for itself after the cash is gone: something is missing.
run("runway", runway, () => [`${pick(0, 300)}0000`, `${pick(1, 30)}0000`, `${pick(31, 90)}0000`, `${pick(5, 25)}`, one(["0", "1", "2", "5"]), runRound()], runwayJudge, 120);
const LONG = (cash, income, costs, gi = "0", gc = "0") => [cash, income, costs, gi, gc, "2h"];
limits("runway", runway, [["5000000", "200000", "600000", "8", "2", "2h"], LONG("0", "0", "100"), LONG("0", "100", "100"), LONG("0", "101", "100"),
  LONG("100", "0", "100"), LONG("99.99", "0", "100"), LONG("100.01", "0", "100"), LONG("1000", "100", "200"), LONG("1050", "100", "200"),
  LONG("59900", "0", "100"), LONG("59999.99", "0", "100"), LONG("100", "0", "100", "100", "100"), LONG("100", "50", "100", "100", "0"),
  LONG("50", "50", "100", "100", "0"), LONG("49.99", "50", "100", "100", "0"), LONG("100", "100", "50", "-5", "10"),
  LONG("1000", "100", "100", "0", "1"), LONG("0", "5", "0"), LONG("1000000", "0", "10", "0", "-50"), LONG("100", "1", "10", "1000", "0"),
  LONG("5000", "100", "200", "-99.99", "-99.99"), ["100", "0", "30", "0", "0", "0h"], LONG("100", "100", "50", "-5", "10"),
  LONG("10", "60", "50", "0", "5")], runwayJudge);
limits("runway", runway, [LONG("60000", "0", "100"), LONG("60100", "0", "100"), LONG("1000000", "100", "100", "0", "0").map((x, k) => (k === 3 ? "-1" : x)),
  LONG("-1", "1", "1"), LONG("1", "-1", "1"), LONG("1", "1", "-1"), LONG("1", "0", "0"), LONG("1", "1", "1", "-100", "0"),
  LONG("1", "1", "1", "0", "-100"), LONG("1", "1", "1", "1000.01", "0"), LONG("1", "1", "1", "0", "1001"), LONG("1000000000", "0", "1", "0", "-10")], runwayJudge);
// With what is missing the cash just lasts, and with one unit less it does not.
for (let done = 0, tries = 0; done < 60 && tries < 3000; tries += 1) {
  const args = [`${pick(0, 300)}0000`, `${pick(1, 30)}0000`, `${pick(31, 90)}0000`, `${pick(5, 25)}`, one(["0", "1", "2"]), "2h"];
  const right = runway(...args);
  if (right.refused || right.either || right.missing === null) continue;
  done += 1;
  const reply = ask("runway", args, right, runwayJudge);
  if (!reply) continue;
  const more = add(F(args[0]), F(reply.json.missing));
  const enough = call(`P|runway|${show(more)}|${args.slice(1).join("|")}`);
  const less = call(`P|runway|${show(sub(more, E(-2)))}|${args.slice(1).join("|")}`);
  cross("cross: the missing money is enough", !enough.error && enough.json.months === null, `${args.join("|")}: ${reply.json.missing}`);
  cross("cross: one paisa less is not", !less.error && less.json.months !== null, `${args.join("|")}: ${reply.json.missing}`);
}

// 6. Customers. --------------------------------------------------------------------------------------------------
const small = () => one([() => `${pick(1, 100000)}`, () => cents(pick(1, 1e8)), () => `${pick(1, 5000)}00`, () => cents(pick(1, 99)), () => `${pick(1, 100)}`])();
const margin = () => one(["80", "75", "100", `${pick(1, 100)}`, cents(pick(1, 10000))]);
const moneyRound = () => one(["2h", "2h", "0h", "0t", "2a", "2c", "2f", "2e", "2z", "4h", "6h"]);
const answerOf = (steps) => ({ steps, value: steps.at(-1).value });
/** The library refuses extreme ratios here. Ordinary ones, between 10^-9 and 10^9, must be answered. */
const extreme = (answer, ratio) => (cmp(ratio, E(9)) > 0 || cmp(ratio, E(-9)) < 0 ? { ...answer, either: true, unseen: true } : answer);
/** The two last lines of money: the exact one with enough places, and the rounded one. */
const money = (name, exact, round) => {
  const result = rounded(exact, round);
  return { value: result, exact: true, steps: [line(name, exact, { money: true, least: Math.min(6, round.places + 2) }),
    line("rounded", result, { rounding: round, exact: true })] };
};
function customers(kind, compute, make, good, bad) {
  run(kind, compute, make, worked, 160);
  limits(kind, compute, good, worked);
  limits(kind, compute, bad, worked);
}
customers("burn_multiple", (burned, revenue) => {
  if (sign(F(burned)) <= 0 || sign(F(revenue)) <= 0) return refused("above 0");
  return answerOf([line("burn multiple", div(F(burned), F(revenue)), { note: [/1/] })]);
}, () => [small(), small()], [["1", "3"], ["10000000", "0.01"], ["0.01", "9000000000"]], [["0", "1"], ["1", "0"], ["-1", "1"], ["1", "-1"]]);
customers("acquisition_cost", (spent, count, roundText) => {
  if (sign(F(spent)) < 0 || sign(F(count)) <= 0) return refused("spent and customers");
  return money("cost of a customer", div(F(spent), F(count)), asRound(roundText));
}, () => [small(), `${pick(1, 5000)}`, moneyRound()], [["0", "5", "2h"], ["1", "8", "2e"], ["1", "8", "2h"], ["100", "3", "2a"], ["2.01", "2", "2z"]],
[["-1", "5", "2h"], ["1", "0", "2h"], ["1", "-1", "2h"]]);
customers("lifetime_value", (revenue, marginText, churnText, roundText) => {
  const r = F(revenue), m = F(marginText), c = F(churnText), round = asRound(roundText);
  if (sign(r) <= 0 || sign(m) <= 0 || cmp(m, HUNDRED) > 0 || sign(c) <= 0 || cmp(c, HUNDRED) > 0) return refused("revenue, margin, churn");
  const month = div(mul(r, m), HUNDRED), stays = div(HUNDRED, c), value = mul(month, stays);
  const last = money("lifetime value", value, round);
  return { ...last, steps: [line("earned a month", month), line("months a customer stays", stays), ...last.steps] };
}, () => [small(), margin(), one(["5", "2", "1", "3", "7", "100", `${pick(1, 100)}`, cents(pick(1, 10000))]), moneyRound()],
[["1", "100", "100", "2h"], ["1", "0.01", "0.01", "2h"], ["100", "75", "3", "2t"], ["7", "50", "7", "0a"]],
[["0", "80", "5", "2h"], ["-1", "80", "5", "2h"], ["1", "0", "5", "2h"], ["1", "100.01", "5", "2h"], ["1", "80", "0", "2h"], ["1", "80", "100.01", "2h"], ["1", "80", "-1", "2h"]]);
customers("value_to_cost", (value, cost) => {
  if (sign(F(value)) <= 0 || sign(F(cost)) <= 0) return refused("above 0");
  return answerOf([line("value to cost", div(F(value), F(cost)))]);
}, () => [small(), small()], [["3", "1"], ["1", "3000000"]], [["0", "1"], ["1", "0"], ["-1", "1"], ["1", "-1"]]);
customers("cost_back", (cost, revenue, marginText) => {
  const c = F(cost), r = F(revenue), m = F(marginText);
  if (sign(c) <= 0 || sign(r) <= 0 || sign(m) <= 0 || cmp(m, HUNDRED) > 0) return refused("above 0");
  const month = div(mul(r, m), HUNDRED);
  return extreme(answerOf([line("earned a month", month), line("months until the cost is back", div(c, month))]), div(c, month));
}, () => [small(), small(), margin()], [["400", "50", "80"], ["1", "1", "100"], ["1", "3000000", "100"]],
[["0", "1", "80"], ["1", "0", "80"], ["1", "1", "0"], ["1", "1", "101"], ["-1", "1", "80"], ["1", "-1", "80"]]);
customers("revenue_kept", (start, more, less, lost) => {
  const [s, m, l, o] = [start, more, less, lost].map(F);
  if (sign(s) <= 0 || sign(m) < 0 || sign(l) < 0 || sign(o) < 0 || cmp(add(l, o), s) > 0) return refused("start, others, less and lost");
  const left = sub(sub(add(s, m), l), o);
  return answerOf([line("left of it", left), pct("revenue kept", percentOf(left, s))]);
}, () => {
  const s = pick(1, 100000) * 100, less = pick(0, s / 200), lost = pick(0, s / 200);
  return [`${s}`, one(["0", `${pick(0, s)}`, cents(pick(0, 1e7))]), `${less}`, `${lost}`];
}, [["100", "0", "100", "0"], ["100", "0", "60", "40"], ["100", "50", "0", "100"], ["3", "1", "0", "0"]],
[["0", "1", "0", "0"], ["-1", "0", "0", "0"], ["100", "-1", "0", "0"], ["100", "0", "-1", "0"], ["100", "0", "0", "-1"], ["100", "5", "60", "40.01"]]);
/** ((now / before)^(1 / months) - 1) x 100, with 60 decimals. */
function monthlyGrowth(before, now, monthsText) {
  const b = F(before), n = F(now), months = Number(monthsText);
  if (sign(b) <= 0 || sign(n) <= 0 || months < 1 || months > 600) return refused("above 0, 1 to 600 months");
  const ratio = div(n, b), root = exp(ln(ratio[0] * FIXED / ratio[1]) / BigInt(months));
  const percent = months === 1 ? percentOf(sub(ratio, ONE), ONE) : frac((root - FIXED) * 100n, FIXED);
  return extreme(answerOf([line("growth in all", ratio), pct("monthly growth", percent)]), ratio);
}
customers("monthly_growth", monthlyGrowth, () => {
  const months = one([1, 2, 3, 6, 12, 24, pick(1, 60), pick(1, 600)]), base = pick(1, 100000);
  const now = months > 60 ? Math.max(1, Math.round(base * pick(50, 900) / 100)) : pick(1, 1000000);
  return [`${base}`, `${now}`, `${months}`];
}, [["100", "121", "2"], ["100", "100", "600"], ["1", "1000000", "1"], ["1000000", "1", "3"], ["100", "200", "600"], ["200", "100", "600"], ["8", "27", "3"]],
[["0", "1", "1"], ["1", "0", "1"], ["-1", "1", "1"], ["1", "-1", "1"], ["1", "2", "0"], ["1", "2", "601"]]);
customers("rule_of_40", (growthText, marginText) => {
  const g = F(growthText), m = F(marginText);
  if (cmp(g, [-100n, 1n]) <= 0 || cmp(m, HUNDRED) > 0) return refused("growth above -100, margin at most 100");
  return answerOf([pct("together", add(g, m), { note: [/40/] })]);
}, () => [one(["30", "-20", "0", "150", cents(pick(-9999, 30000))]), one(["10", "-50", "0", "100", cents(pick(-20000, 10000))])],
[["40", "0"], ["-99.99", "100"], ["1000000", "-1000000"], ["20", "-20"]], [["-100", "0"], ["-101", "0"], ["0", "100.01"]]);

for (const [kind, n] of Object.entries(cases)) console.log(kind.padEnd(44), String(n).padStart(5));
console.log(`${lines} printed lines calculated again`);
console.log(`not calculated, only words: ${Object.entries(wordsSeen).map(([name, n]) => `${name} ${n}`).join(", ") || "none"}`);
console.log(`${either} cases beyond the limits of 28 digits or of the specification, where a refusal is accepted too`);
if (SPOIL) console.log(`${spoiled} replies were changed on purpose, and ${found} of these were found`);
console.log(`${total} cases, ${wrong} wrong`);
process.exit(wrong || !total ? 1 : 0);
