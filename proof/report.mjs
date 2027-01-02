// Claim: the check of an XBRL report (version 1.0) reads the report and its calculation links as XBRL 2.1 says, judges
// every sum as Calculations 1.1 does with rounding to the nearest, says in words what it could not judge, and refuses a
// broken file with a reason.
//
// How the right values are worked out, from the specification and the standard alone:
//   first the truth  the script decides which contexts, units, numbers and links there are, and works out every sum
//                    from that, with whole numbers (BigInt) only. No XML is read for the right answer.
//   then the files   the same facts are written as XML, each time in another way: other ids and prefixes, dimensions in
//                    another order, dates with and without a time, CDATA, entities, comments, white space, a BOM,
//                    tuples and unknown elements, and links that are split, doubled or taken back.
//   the edges        totals that fit exactly, that touch the edge of the range, and that miss it by the smallest step.
//   compared         every field of the JSON, the counts, the words, the text and the working of single sums.
// Where the specification leaves a choice open (how a skipped total is named, in which order two contexts of one total
// come, what "the ranges really allow"), every reading that it allows is accepted, and nothing else.
//
//   node report.mjs             the same cases for everybody
//   node report.mjs 7           other cases
//   node report.mjs --spoil     changes every 50th reply a little, and must find all of these
//
// `judge` is exported, so that the same rules can also be held against real filings and against Arelle.
import { call } from "./lab.mjs";
import { fileURLToPath } from "node:url";

// Exact decimal numbers: [m, s] is m / 10^s. ----------------------------------------------------------------------
const TEN = (n) => 10n ** BigInt(n);
const norm = (m, s) => {
  if (m === 0n) return [0n, 0];
  while (s > 0 && m % 10n === 0n) { m /= 10n; s -= 1; }
  if (s < 0) { m *= TEN(-s); s = 0; }
  return [m, s];
};
const NUMBER = /^([+-]?)(\d*)(?:\.(\d*))?(?:[eE]([+-]?\d+))?$/;
/** A number as XML writes it, or null. */
export function dec(text) {
  const found = NUMBER.exec(String(text));
  if (!found || found[2] + (found[3] ?? "") === "" || Math.abs(Number(found[4] ?? 0)) > 60) return null;
  const [, sign, whole, part = "", power = "0"] = found;
  const m = BigInt(whole + part);
  return norm(sign === "-" ? -m : m, part.length - Number(power));
}
const align = (a, b) => { const s = Math.max(a[1], b[1]); return [a[0] * TEN(s - a[1]), b[0] * TEN(s - b[1]), s]; };
const add = (a, b) => { const [x, y, s] = align(a, b); return norm(x + y, s); };
const neg = (a) => [-a[0], a[1]];
const sub = (a, b) => add(a, neg(b));
const mul = (a, b) => norm(a[0] * b[0], a[1] + b[1]);
const cmp = (a, b) => { const [x, y] = align(a, b); return x < y ? -1 : x > y ? 1 : 0; };
const eq = (a, b) => a !== null && b !== null && cmp(a, b) === 0;
const absolute = (a) => [a[0] < 0n ? -a[0] : a[0], a[1]];
/** a / b when the result ends after at most 40 places, otherwise null. */
const divide = (a, b) => {
  const [x, y] = align(a, b), top = x * TEN(40);
  return y === 0n || top % y !== 0n ? null : norm(top / y, 40);
};
const HALF = [5n, 1], ZERO = [0n, 0], ONE = [1n, 0], TENFOLD = [10n, 0];
export const show = ([m, s]) => {
  const digits = String(m < 0n ? -m : m).padStart(s + 1, "0");
  return (m < 0n ? "-" : "") + (s ? `${digits.slice(0, -s)}.${digits.slice(-s)}` : digits);
};
const unitOfPlaces = (d) => (d === Infinity ? ZERO : d >= 0 ? [1n, d] : [TEN(-d), 0]);
const isMultiple = (v, d) => d === Infinity || (d >= v[1] ? true : d >= 0 ? false : v[1] === 0 && v[0] % TEN(-d) === 0n);
/** The place of the first digit: 3 for 1234, -3 for 0.00123. */
const magnitude = ([m, s]) => String(m < 0n ? -m : m).length - 1 - s;

// Words. ----------------------------------------------------------------------------------------------------------
const split = (text) => text.match(/[A-Z]+(?![a-z])|[A-Z]?[a-z]+|\d+/g) ?? [text];
/** us-gaap_StockholdersEquity and StockholdersEquity become "Stockholders equity". */
export const plainName = (concept) => {
  const words = split(concept.slice(concept.indexOf("_") + 1)).map((word) => word.toLowerCase()).join(" ");
  return words.charAt(0).toUpperCase() + words.slice(1);
};
const roleWords = (role) => {
  const last = role.slice(role.lastIndexOf("/") + 1);
  return last === last.toUpperCase() ? last : last.replace(/([a-z0-9])([A-Z])/g, "$1 $2");
};

// The judgement. --------------------------------------------------------------------------------------------------
/** What one number says: nil, a fault with its words, or a value with its precision. */
function readFact(fact) {
  if (fact.nil) return { nil: true };
  const value = dec(fact.text.replace(/^[ \t\r\n]+|[ \t\r\n]+$/g, ""));
  if (value === null) return { fault: "is not a number" };
  let places = Infinity;
  if (fact.decimals !== undefined && fact.decimals !== null) places = fact.decimals.trim() === "INF" ? Infinity : Number(fact.decimals);
  else if (fact.precision !== undefined && fact.precision !== null && fact.precision.trim() !== "INF") {
    const precision = Number(fact.precision);
    if (precision === 0) return { fault: null }; // unusable, and no words are prescribed for it
    places = value[0] === 0n ? Infinity : precision - 1 - magnitude(value);
  }
  if (!isMultiple(value, places)) return { fault: "has more digits than its precision allows" };
  const half = mul(unitOfPlaces(places), HALF);
  return { value, places, low: sub(value, half), high: add(value, half) };
}

/** All numbers of one concept, context and unit as one: nil, faulty, or the common part of their ranges. */
function together(facts) {
  const read = facts.map(readFact), nils = read.filter((r) => r.nil).length;
  if (nils === read.length) return { nil: true };
  const faults = read.filter((r) => "fault" in r).map((r) => r.fault);
  if (nils) faults.push("is there twice with different values");
  if (faults.length) return { faults };
  let best = read[0], low = read[0].low, high = read[0].high;
  const seen = new Map();
  for (const r of read) {
    if (seen.has(r.places) && !eq(seen.get(r.places), r.value)) return { faults: ["is there twice with different values"] };
    seen.set(r.places, r.value);
    if (r.places > best.places) best = r;
    if (cmp(r.low, low) > 0) low = r.low;
    if (cmp(r.high, high) < 0) high = r.high;
  }
  if (cmp(low, high) > 0) return { faults: ["is there twice with different values"] };
  return { value: best.value, unit: unitOfPlaces(best.places), low, high, times: read.length };
}

/** Are these the same digits, with two neighbours swapped? */
function swapped(a, b) {
  if ((a[0] < 0n) !== (b[0] < 0n) || a[1] !== b[1]) return false;
  const x = show(absolute(a)), y = show(absolute(b));
  if (x.length !== y.length) return false;
  const at = [...x].map((_, i) => i).filter((i) => x[i] !== y[i]);
  if (at.length !== 2) return false;
  const [i, j] = at;
  return (j === i + 1 || (j === i + 2 && x[i + 1] === ".")) && x[i] === y[j] && x[j] === y[i];
}
const slip = (name, value, instead) => {
  if (value[0] === 0n || instead === null || instead[0] === 0n) return [];
  if (eq(instead, neg(value))) return [{ how: "sign", name, a: value }];
  if (eq(instead, mul(value, TENFOLD)) || eq(value, mul(instead, TENFOLD)))
    return [{ how: value[1] === 0 && instead[1] === 0 ? "digit" : "point", name, a: value, b: instead }];
  return swapped(value, instead) ? [{ how: "swap", name, a: value, b: instead }] : [];
};
/** The ideas of finance/base/totals.blood. `weighted`: is a part shown as it stands in the report, or times its weight? */
function causes(parts, total, difference, weighted) {
  const ideas = [];
  for (const part of parts) {
    const value = weighted ? mul(part.value, part.weight) : part.value;
    const instead = weighted ? add(value, difference) : (() => {
      const more = divide(difference, part.weight);
      return more && add(value, more);
    })();
    if (instead && instead[0] === 0n && value[0] !== 0n) ideas.push({ how: "not in total", name: part.name, a: value });
    ideas.push(...slip(part.name, value, instead));
  }
  ideas.push(...slip(total.name, total.value, sub(total.value, difference)));
  return ideas;
}

const OWN = "own sums";
/** Everything that the check of a report has to say about these contexts, units, numbers and arcs. */
export function judge(model) {
  // Equal contexts count as one, and it stands where the first of them stands.
  const firstAt = new Map();
  model.contexts.forEach((c, at) => { if (!firstAt.has(c.key)) firstAt.set(c.key, at); });
  const contexts = new Map(model.contexts.map((c) => [c.id, { ...c, at: firstAt.get(c.key) }]));
  const units = new Map(model.units.map((u) => [u.id, u]));
  const notes = { tuple: 0, badRef: 0, twoArcs: 0, badArc: 0, unknownName: 0 };
  const numbers = new Map(); // concept, context, unit -> its facts
  let upper = 0, lower = 0;
  model.facts.forEach((fact) => {
    if (fact.inTuple) { notes.tuple += 1; return; }
    const context = contexts.get(fact.context), unit = units.get(fact.unit);
    if (!fact.nil) upper += 1;
    if (!context || !unit) { notes.badRef += 1; return; }
    if (!fact.nil && dec(fact.text.trim()) !== null) lower += 1;
    const bind = `${context.key}\u0001${unit.key}`;
    if (!numbers.has(fact.concept)) numbers.set(fact.concept, new Map());
    const of = numbers.get(fact.concept);
    if (!of.has(bind)) of.set(bind, { facts: [], context, ofUnit: unit });
    const entry = of.get(bind);
    entry.facts.push(fact);
    if (context.at < entry.context.at) entry.context = context;
  });
  for (const of of numbers.values()) for (const entry of of.values()) Object.assign(entry, together(entry.facts));

  // Which arcs count.
  const groups = new Map();
  for (const arc of model.arcs) {
    if (arc.from === null || arc.to === null || arc.from === arc.to) { notes.badArc += 1; continue; }
    const order = show(dec(arc.order ?? "1")), weight = show(dec(arc.weight));
    const key = [arc.role, arc.from, arc.to, order, weight].join("\u0001"), priority = Number(arc.priority ?? 0);
    const old = groups.get(key), prohibited = arc.use === "prohibited";
    if (!old) groups.set(key, { arc, priority, prohibited });
    else if (priority > old.priority) Object.assign(old, { arc, priority, prohibited });
    else if (priority === old.priority) old.prohibited ||= prohibited;
  }
  // Roles in the order in which they appear, and within a role the totals.
  const roles = new Map();
  for (const arc of model.arcs) if (!roles.has(arc.role)) roles.set(arc.role, new Map());
  for (const arc of model.arcs) {
    const totals = roles.get(arc.role);
    if (arc.from !== null && !totals.has(arc.from)) totals.set(arc.from, []);
  }
  for (const { arc, prohibited } of groups.values()) if (!prohibited) roles.get(arc.role).get(arc.from).push(arc);

  const sums = [], skipped = [];
  let links = 0, groupAt = 0;
  for (const [role, totals] of roles) for (const [total, arcs] of totals) {
    if (!arcs.length) continue;
    links += 1;
    groupAt += 1;
    const targets = arcs.map((arc) => arc.to);
    if (new Set(targets).size < targets.length) notes.twoArcs += 1;
    for (const [bind, stated] of numbers.get(total) ?? []) {
      if (stated.nil) continue;
      const present = [], missing = [];
      for (const arc of arcs) {
        const entry = numbers.get(arc.to)?.get(bind);
        if (!entry || entry.nil) missing.push({ concept: arc.to, name: plainName(arc.to) });
        else present.push({ concept: arc.to, name: plainName(arc.to), weight: dec(arc.weight), entry });
      }
      if (!present.length) continue;
      const { context, ofUnit: unit } = stated, name = role === OWN ? OWN : roleWords(role);
      const about = { role: name, when: context.when, members: context.members, currency: unit.currency, group: groupAt,
        byContext: context.at, key: `${role}\u0001${total}\u0001${bind}` };
      const faulty = [{ concept: total, entry: stated }, ...present].filter((x) => x.entry.faults);
      if (faulty.length) {
        skipped.push({ ...about, total: { concept: total, name: plainName(total) },
          reasons: faulty.flatMap((x) => x.entry.faults.map((phrase) => ({ concept: x.concept, name: plainName(x.concept), phrase }))) });
        continue;
      }
      let sum = ZERO, low = ZERO, high = ZERO, allowed = stated.unit, twice = stated.times > 1;
      const parts = present.map(({ concept, name, weight, entry }) => {
        const ends = [mul(entry.low, weight), mul(entry.high, weight)];
        if (cmp(ends[0], ends[1]) > 0) ends.reverse();
        sum = add(sum, mul(entry.value, weight));
        low = add(low, ends[0]);
        high = add(high, ends[1]);
        allowed = add(allowed, mul(entry.unit, absolute(weight)));
        twice ||= entry.times > 1;
        return { concept, name, value: entry.value, unit: entry.unit, weight };
      });
      const difference = sub(stated.value, sum);
      const touch = cmp(low, stated.high) <= 0 && cmp(stated.low, high) <= 0;
      const verdict = difference[0] === 0n ? "adds up" : touch ? "only rounding" : "does not add up";
      // Half of all units. With a number that is there twice: what the ranges allow, as half of their widths, or as
      // far as they reach on the side of the difference.
      const allowance = !twice ? [mul(allowed, HALF)] : [
        mul(add(sub(high, low), sub(stated.high, stated.low)), HALF),
        ...(difference[0] >= 0n ? [add(sub(high, sum), sub(stated.value, stated.low))] : []),
        ...(difference[0] <= 0n ? [add(sub(sum, low), sub(stated.high, stated.value))] : [])];
      const value = { concept: total, name: plainName(total), value: stated.value, unit: stated.unit };
      sums.push({ ...about, total: value, parts, missing, verdict, sum, difference, allowance,
        causeSets: verdict === "does not add up" ? [causes(parts, value, difference, false), causes(parts, value, difference, true)] : [[]] });
    }
  }
  const distinct = new Set(model.contexts.map((c) => c.key)).size;
  return { sums, skipped, links, facts: [lower, upper], contexts: [distinct, model.contexts.length], notes };
}

// Comparing a reply with the truth. ---------------------------------------------------------------------------------
const versus = (what, found, right) => (found === right ? "" : `${what}: reply ${JSON.stringify(found)}, right ${JSON.stringify(right)}`);
const amount = (what, found, right) =>
  (typeof found === "string" && eq(dec(found), right) ? "" : `${what}: reply ${JSON.stringify(found)}, right ${show(right)}`);
const keys = (what, object, names) => versus(`fields of ${what}`, Object.keys(object ?? {}).sort().join(), names.split(" ").sort().join());
const IDEA = /^(.+?) \((-?[\d.]+)\) (.+)$/, OTHER = /^could be (-?[\d.]+), with (.+)$/;
const ideaText = ({ how, name, a, b }) => {
  const words = { digit: "a digit more or less", point: "the point in another place", swap: "two digits swapped" }[how];
  if (how === "not in total") return `${name} (${show(a)}) is counted, but the total could be without it`;
  if (how === "sign") return `${name} (${show(a)}) could have the wrong sign`;
  return `${name} (${show(a)}) could be ${show(b)}, with ${words}`;
};
/** The same idea with its numbers written in one way. */
const sameForm = (text) => {
  const found = IDEA.exec(text);
  if (!found) return text;
  const [, name, was, says] = found, other = OTHER.exec(says);
  const tail = other ? `could be ${dec(other[1]) ? show(dec(other[1])) : other[1]}, with ${other[2]}` : says;
  return `${name} (${dec(was) ? show(dec(was)) : was}) ${tail}`;
};
function causesFault(found, sets) {
  if (!Array.isArray(found)) return "causes is no list";
  const replied = found.map(sameForm);
  for (const set of sets) {
    const left = set.map(ideaText);
    if (replied.length === Math.min(5, left.length) && replied.every((idea) => left.splice(left.indexOf(idea), left.includes(idea)).length)) return "";
  }
  return `causes: reply ${JSON.stringify(found)}, right ${JSON.stringify(sets[0].map(ideaText).slice(0, 5))}`;
}
const membersFault = (found, right) => {
  if (!Array.isArray(found)) return "members is no list";
  const left = [...found];
  for (const member of right) {
    // The content of a typed dimension has no prescribed form: only the axis is compared.
    const at = left.findIndex((m) => (member.endsWith(": *") ? m.startsWith(member.slice(0, -1)) : m === member));
    if (at < 0) return `members: reply ${JSON.stringify(found)}, right ${JSON.stringify(right)}`;
    left.splice(at, 1);
  }
  return left.length ? `members: reply ${JSON.stringify(found)}, right ${JSON.stringify(right)}` : "";
};
const currencyFault = (found, right) => {
  if (!right.includes(" * ")) return versus("currency", found, right);
  const words = (text) => (String(text).match(/[A-Za-z]+|\//g) ?? []).filter((word) => word !== "x").sort().join(" ");
  return versus("currency", words(found), words(right));
};
const LIST = (items) => items.map((x) => x).sort().join("|");
function sumFault(found, right) {
  const of = (x) => `${x.concept} ${x.name} ${dec(x.value) && show(dec(x.value))} ${dec(x.unit) && show(dec(x.unit))} ${dec(x.weight) && show(dec(x.weight))}`;
  const parts = () => {
    const a = LIST(found.parts.map(of)), b = LIST(right.parts.map((p) => `${p.concept} ${p.name} ${show(p.value)} ${show(p.unit)} ${show(p.weight)}`));
    return versus("parts", a, b);
  };
  // A missing part may be named by its concept or by its words.
  const missing = () => {
    const left = [...right.missing];
    for (const item of found.missing) {
      const at = left.findIndex((m) => item === m.concept || item === m.name || (m.any && item.endsWith(m.any)));
      if (at < 0) return `missing: reply ${JSON.stringify(found.missing)}, right ${JSON.stringify(right.missing.map((m) => m.concept))}`;
      left.splice(at, 1);
    }
    return left.length ? `missing: reply ${JSON.stringify(found.missing)}, right ${JSON.stringify(right.missing.map((m) => m.concept))}` : "";
  };
  return keys("a sum", found, "role when members currency total parts verdict sum difference allowance missing causes")
    || keys("a total", found.total, "concept name value unit")
    || found.parts.map((p) => keys("a part", p, "concept name value unit weight")).find(Boolean)
    || versus("role", found.role, right.role)
    || (right.when === null ? "" : versus("when", found.when, right.when))
    || membersFault(found.members, right.members)
    || currencyFault(found.currency, right.currency)
    || versus("total concept", found.total.concept, right.total.concept)
    || versus("total name", found.total.name, right.total.name)
    || amount("total", found.total.value, right.total.value)
    || amount("unit of the total", found.total.unit, right.total.unit)
    || parts()
    || versus("verdict", found.verdict, right.verdict)
    || amount("sum", found.sum, right.sum)
    || amount("difference", found.difference, right.difference)
    || (right.allowance.some((a) => eq(dec(found.allowance), a)) ? "" : `allowance: reply ${found.allowance}, right ${right.allowance.map(show).join(" or ")}`)
    || missing()
    || causesFault(found.causes, right.causeSets);
}

const numbersIn = (line) => (line.replace(/(\d),(?=\d)/g, "$1").match(/-?\d+(\.\d+)?/g) ?? []).map(dec);
/** Is there a line that begins with these words and gives this result? */
const linesOf = (text) => text.replace(/\n\s+= /g, " = ").split("\n"); // a long formula has its result on the next line
const hasLine = (lines, starts, right) => lines.some((line) => {
  const found = new RegExp(`^\\s*${starts}\\b.*= (-?[\\d.]+)\\s*$`).exec(line);
  return found && right.some((x) => eq(dec(found[1]), x));
});
/** What `Check.text` prints for every sum that does not add up, and the reasons and notes. */
function textFault(reply, right) {
  const { text, words, json } = reply, wrong = right.sums.filter((s) => s.verdict === "does not add up");
  const count = (verdict) => right.sums.filter((s) => s.verdict === verdict).length;
  const head = /^(\d+) sums? checked: (\d+) adds? up, (\d+) differs? by rounding only, (\d+) (?:does|do) not add up\b/.exec(words);
  if (!head) return `words: ${JSON.stringify(words)}`;
  const said = head.slice(1).join(), due = [right.sums.length, count("adds up"), count("only rounding"), wrong.length].join();
  if (said !== due) return versus("counts in the words", said, due);
  const short = wrong.filter((s) => s.missing.length).length;
  const told = !short ? "" : short < wrong.length ? `In ${short} of these a part is not in the report.` : short === 1 ? "A part of it is not in the report." : "A part of each is not in the report.";
  if (told ? !words.includes(told) : /is not in the report/.test(words)) return `words: ${JSON.stringify(words)}, and it should say ${JSON.stringify(told)}`;
  const unjudged = /(\d+) (?:sums? )?could not be judged/.exec(words);
  if (Number(unjudged?.[1] ?? 0) !== right.skipped.length) return `words say ${unjudged?.[1] ?? 0} skipped, right ${right.skipped.length}: ${words}`;
  if (!text.startsWith(words)) return "the text does not begin with the words";
  const blocks = text.split(/does not add up: the difference is /).slice(1);
  if (blocks.length !== wrong.length) return `the text shows ${blocks.length} sums that do not add up, right ${wrong.length}`;
  const lines = linesOf(text);
  // In a very long text only the first and the last sums are looked up.
  const shown = json.sums.filter((s) => s.verdict === "does not add up");
  for (const sum of shown.length > 60 ? [...shown.slice(0, 30), ...shown.slice(-30)] : shown) {
    for (const needed of [sum.role, sum.when, sum.currency, ...sum.members, ...sum.causes, sum.total.name])
      if (!text.includes(needed)) return `the text does not say ${JSON.stringify(needed)}`;
    if (!blocks.some((b) => eq(dec(b.split(/\s/)[0]), dec(sum.difference)))) return `the text does not give the difference ${sum.difference}`;
    for (const [starts, value] of [["sum of the parts", sum.sum], ["difference", sum.difference], ["rounding can make", sum.allowance]])
      if (!hasLine(lines, starts, [dec(value)])) return `no line "${starts} = ${value}" in the text`;
  }
  for (const skip of json.skipped.slice(0, 20)) if (!text.includes(skip.why)) return `the text does not give the reason ${JSON.stringify(skip.why)}`;
  if (json.skipped.length > 20 && !new RegExp(`\\b${json.skipped.length - 20}\\b.*more|more.*\\b${json.skipped.length - 20}\\b`).test(text))
    return `the text does not say that there are ${json.skipped.length - 20} more`;
  for (const note of json.notes) if (!text.includes(note)) return `the text does not give the note ${JSON.stringify(note)}`;
  return "";
}

/** What is wrong with the reply to check_report or check_report_own, or "". */
export function replyFault(reply, right) {
  const { json } = reply;
  const top = keys("the reply", reply, "json text words") || keys("the report", json, "facts contexts links adds_up only_rounding does_not_add sums skipped notes");
  if (top) return top;
  const inside = (what, found, [low, high]) =>
    (Number.isInteger(found) && found >= low && found <= high ? "" : `${what}: reply ${found}, right ${low === high ? low : `${low} to ${high}`}`);
  const counts = inside("facts", json.facts, right.facts) || inside("contexts", json.contexts, right.contexts)
    || inside("links", json.links, Array.isArray(right.links) ? right.links : [right.links, right.links])
    || ["adds_up adds up", "only_rounding only rounding", "does_not_add does not add up"].map((pair) => {
      const [field, ...verdict] = pair.split(" ");
      return versus(field, json[field], right.sums.filter((s) => s.verdict === verdict.join(" ")).length);
    }).find(Boolean)
    || versus("number of sums", json.sums.length, right.sums.length);
  if (counts) return counts;
  // Each sum of the reply against one of the truth, and the order of the links.
  const left = new Set([...right.sums].sort((a, b) => a.group - b.group || a.byContext - b.byContext)), order = [];
  for (const found of json.sums) {
    let best = "", hit = null;
    for (const sum of left) {
      if (sum.total.concept !== found.total?.concept || sum.role !== found.role) continue;
      const fault = sumFault(found, sum);
      if (!fault) { hit = sum; break; }
      best ||= fault;
    }
    if (!hit) return `${found.role} / ${found.total?.concept} / ${found.when}: ${best || "no such sum"}`;
    left.delete(hit);
    order.push(hit);
  }
  const ordered = order.every((s, i) => !i || order[i - 1].group < s.group || (order[i - 1].group === s.group && order[i - 1].byContext <= s.byContext));
  if (!ordered) return "the sums are not in the order of the links and of the contexts";
  // The sums that could not be judged, with their reasons.
  if (json.skipped.length !== right.skipped.length) return versus("number of skipped", json.skipped.length, right.skipped.length);
  // Which skipped sum is which? Two of them can have the same total and time, and the reply names one reason only. So the
  // pairs are matched: when the one that fits is taken, its partner looks for another.
  const fits = (found, s) => s.role === found.role && (found.total === s.total.concept || found.total === s.total.name)
    && (s.when === null ? found.when === "forever" : s.when === found.when)
    && s.reasons.some((r) => (r.phrase === null ? found.why.length > 10
      : found.why.includes(r.phrase) && (found.why.includes(r.name) || found.why.includes(r.concept))));
  const partner = new Map();
  const place = (found, tried) => right.skipped.some((s) => {
    if (tried.has(s) || !fits(found, s)) return false;
    tried.add(s);
    if (partner.has(s) && !place(partner.get(s), tried)) return false;
    partner.set(s, found);
    return true;
  });
  for (const found of json.skipped) {
    const field = keys("a skipped sum", found, "role total when why");
    if (field) return field;
    if (!place(found, new Set())) return `skipped: ${JSON.stringify(found)}; right are e.g. ${JSON.stringify(right.skipped.slice(0, 2).map((s) => [s.total.concept, s.when, s.reasons]))}`;
  }
  // Notes: one for tuples, one with the number of lost references, one for arcs; none without a reason.
  const { tuple, badRef, twoArcs, badArc, unknownName } = right.notes, notes = json.notes;
  if (!Array.isArray(notes)) return "notes is no list";
  const due = [tuple, badRef, twoArcs, badArc, unknownName].filter(Boolean).length;
  if (notes.length < due || (!due && notes.length)) return `notes: reply ${JSON.stringify(notes)}, right are ${JSON.stringify(right.notes)}`;
  if (tuple && !notes.some((n) => /tuple/i.test(n))) return `no note about tuples: ${JSON.stringify(notes)}`;
  if (badRef && !notes.some((n) => new RegExp(`\\b${badRef}\\b`).test(n))) return `no note with the ${badRef} numbers without context or unit: ${JSON.stringify(notes)}`;
  return textFault(reply, right);
}

/** What is wrong with the working of one sum, or "". */
export function workingFault(reply, sum) {
  const text = reply.text, lines = linesOf(text ?? "");
  if (typeof text !== "string") return "no text";
  for (const part of sum.parts) {
    const fits = lines.some((line) => {
      if (!line.includes(part.name)) return false;
      const found = numbersIn(line).filter(Boolean).map(absolute);
      return [part.value, ...(eq(absolute(part.weight), ONE) ? [] : [part.weight])].every((x) => found.some((y) => eq(y, absolute(x))));
    });
    if (!fits) return `no line with ${part.name}, ${show(part.value)} and the weight ${show(part.weight)}`;
  }
  for (const [starts, right] of [["sum of the parts", [sum.sum]], ["stated total", [sum.total.value]], ["difference", [sum.difference]], ["rounding can make", sum.allowance]])
    if (!hasLine(lines, starts, right)) return `no line "${starts} = ${right.map(show).join(" or ")}"`;
  return "";
}

// Random reports. -------------------------------------------------------------------------------------------------
let state = 1;
/** A whole number from 0 up to n - 1. */
const below = (n) => { state = state * 48271 % 2147483647; return Math.floor(state / 2147483647 * n); };
const pick = (list) => list[below(list.length)];
const chance = (percent) => below(100) < percent;
const many = (n, make) => Array.from({ length: n }, (_, i) => make(i));
const mix = (list) => { for (let i = list.length - 1; i > 0; i -= 1) { const j = below(i + 1); [list[i], list[j]] = [list[j], list[i]]; } return list; };

const GAAP = "http://fasb.org/us-gaap/2023", OWNNS = "http://example.com/20231231", DIMNS = "http://xbrl.org/2006/xbrldi";
const CONCEPTS = ["Assets", "AssetsCurrent", "Cash", "Inventory", "Receivables", "PropertyNet", "Goodwill", "Liabilities",
  "AccountsPayable", "Debt", "StockholdersEquity", "Revenues", "CostOfRevenue", "GrossProfit", "OperatingExpenses",
  "NetIncomeLoss", "TaxExpense", "OtherItems"];
const POOL = [...CONCEPTS.map((c) => `us-gaap_${c}`), "abc_OtherItems", "abc_Goodwill", "my-co_Royalties", "abc_RestructuringCharges"];
const ROLES = ["ConsolidatedBalanceSheets", "IncomeStatement", "CONSOLIDATEDCASHFLOWS", "SegmentDetails", "ConsolidatedStatementsOfEquity"];
const AXES = [["us-gaap", "ClassOfStockAxis"], ["us-gaap", "StatementBusinessSegmentsAxis"], ["abc", "RegionAxis"]];
const MEMBERS = [["us-gaap", "CommonStockMember"], ["abc", "NorthMember"], ["abc", "RetailSegmentMember"], ["us-gaap", "PreferredStockMember"]];
const local = (name) => plainName(name.replace(/(Axis|Member)$/, ""));
const day = (date, plus) => new Date(Date.parse(`${date}T00:00:00Z`) + plus * 86400000).toISOString().slice(0, 10);

/** What a context says. Its key decides which contexts are equal. */
function someContext() {
  const scheme = pick(["http://www.sec.gov/CIK", "http://www.sec.gov/CIK", "http://example.com/ids"]);
  const identifier = pick(["0000320193", "0000320193", "0000320193", "0000789019"]);
  const year = pick([2022, 2023]), kind = pick(["instant", "instant", "duration", "duration", "duration", "forever"]);
  const end = pick([`${year}-12-31`, `${year}-09-30`, "2024-02-29"]);
  const period = kind === "forever" ? { kind } : kind === "instant" ? { kind, end }
    : { kind, start: pick([`${year}-01-01`, `${year}-07-01`, day(end, -90)]), end };
  const dims = [];
  if (chance(35)) for (const axis of mix([...AXES]).slice(0, 1 + below(3))) dims.push({ axis, member: pick(MEMBERS) });
  if (chance(8)) dims.push({ axis: ["abc", "CodeAxis"], typed: pick(["12", "13", "A-1"]) });
  return { scheme, identifier, period, dims, other: chance(6) ? pick(["alpha", "beta"]) : null };
}
const contextKey = ({ scheme, identifier, period, dims, other }) => JSON.stringify([scheme, identifier, period.kind,
  period.start ?? "", period.end ?? "", dims.map((d) => [d.axis, d.member ?? d.typed]).map((d) => JSON.stringify(d)).sort(), other]);
const contextWhen = ({ period }) => (period.kind === "instant" ? `on ${period.end}` : period.kind === "duration" ? `${period.start} to ${period.end}` : null);
const contextMembers = ({ dims }) => dims.map((d) => `${local(d.axis[1])}: ${d.member ? local(d.member[1]) : "*"}`);

const UNITS = [
  { key: "USD", currency: "USD", measures: [["iso", "USD"]] },
  { key: "INR", currency: "INR", measures: [["iso", "INR"]] },
  { key: "shares", currency: "shares", measures: [["xbrli", "shares"]] },
  { key: "pure", currency: "pure", measures: [["xbrli", "pure"]] },
  { key: "USD/shares", currency: "USD / shares", measures: [["iso", "USD"]], under: [["xbrli", "shares"]] },
  { key: "shares/USD", currency: "shares / USD", measures: [["xbrli", "shares"]], under: [["iso", "USD"]] },
  { key: "USD*pure", currency: "USD * pure", measures: [["iso", "USD"], ["xbrli", "pure"]] },
];

/** A number up to `most` with up to `places` places, as an exact decimal. */
const someValue = (digits, places) => norm(BigInt(below(10 ** digits)) * (chance(75) ? 1n : -1n), places);
/** Half away from 0, to `places`. */
function roundTo([m, s], places) {
  if (places === Infinity || s <= places) return [m, s];
  const step = TEN(s - places), size = m < 0n ? -m : m, up = (size + step / 2n) / step;
  return norm(m < 0n ? -up : up, places);
}
const PLACES = [Infinity, -6, -3, -3, 0, 0, 1, 2, 2, 4];

/** The links of a report: for each role some totals, each with its parts. A part can be a total of its own. */
function someLinks(oneRole) {
  const pool = mix([...POOL]).slice(0, 8 + below(8));
  const roles = mix([...ROLES]).slice(0, oneRole ? 1 : pick([1, 1, 2, 2, 3]));
  return roles.map((role) => {
    // Mostly a part stands later in the pool than its total, so that it can have a sum of its own that fits. Now and
    // then two sums go in a circle, which XBRL allows.
    const totals = mix([...pool.keys()].slice(0, -1)).slice(0, pick([1, 1, 2, 3, 4])).map((at) => pool[at]);
    return { role, totals: totals.map((total) => ({ total, at: pool.indexOf(total),
      arcrole: pick(["http://www.xbrl.org/2003/arcrole/summation-item", "https://xbrl.org/2023/arcrole/summation-item"]),
      parts: mix(pool.filter((c, k) => c !== total && (k > pool.indexOf(total) || chance(5)))).slice(0, pick([1, 2, 2, 3, 3, 4, 7]))
        .map((to, i) => ({ to, weight: pick(["1", "1", "1", "1", "1.0", "-1", "-1", "-1.0", "0.5", "-0.5", "2"]),
          order: chance(20) ? undefined : pick([String(i + 1), `${i + 1}.0`, String((i + 1) * 10)]) })) })) };
  });
}

/** Contexts, units, links and numbers of one report, and how the arcs are written. */
function someReport({ own = false, big = false } = {}) {
  const classes = [], seenKeys = new Set();
  while (classes.length < (big ? 900 : pick([1, 2, 2, 3, 4, 7]))) {
    const context = someContext();
    if (big) context.dims = [{ axis: ["abc", "CodeAxis"], typed: `n${classes.length}` }];
    if (chance(25) && classes.length && !big) {
      // A neighbour that differs in one thing only.
      const near = structuredClone(pick(classes));
      const change = pick(["identifier", "scheme", "period", "member", "other"]);
      if (change === "identifier") near.identifier = near.identifier === "0000320193" ? "320193" : "0000320193";
      if (change === "scheme") near.scheme += "/x";
      if (change === "period" && near.period.end) near.period.end = day(near.period.end, pick([1, -1]));
      if (change === "member" && near.dims[0]?.member) near.dims[0].member = pick(MEMBERS);
      if (change === "other") near.other = near.other === "alpha" ? "beta" : "alpha";
      Object.assign(context, near);
    }
    const key = contextKey(context);
    if (!seenKeys.has(key)) { seenKeys.add(key); classes.push({ ...context, key }); }
  }
  const units = mix([...UNITS]).slice(0, big ? 2 : pick([1, 1, 2, 3]));
  // Each context once or a few times, under other ids. The first time with plain dates.
  const contexts = [];
  for (const context of classes) {
    const times = big ? 1 : pick([1, 1, 1, 2, 3]);
    for (let t = 0; t < times; t += 1) contexts.push({ ...context, id: `c${contexts.length}`, first: t === 0,
      when: contextWhen(context), members: contextMembers(context) });
  }
  const unitList = [];
  for (const unit of units) for (let t = pick([1, 1, 1, 2]); t > 0; t -= 1) unitList.push({ ...unit, id: `u${unitList.length}` });
  const links = someLinks(own);

  // The numbers: one for each concept, context and unit, so that the totals come out as planned.
  const numbers = new Map();
  const slot = (concept, context, unit) => {
    const key = `${concept}\u0001${context.key}\u0001${unit.key}`;
    return { key, get: () => numbers.get(key), set: (value, places) => numbers.set(key, { concept, context, unit, value, places }) };
  };
  const digits = pick([2, 4, 6, 9, 12]);
  const binds = classes.flatMap((context) => units.map((unit) => [context, unit]))
    .filter(() => big || chance(60)).slice(0, big ? 1800 : 6);
  if (!binds.length) binds.push([classes[0], units[0]]);
  for (const [context, unit] of binds) {
    const style = pick(["same", "same", "mixed", "exact"]), base = pick(PLACES), fraction = pick([0, 0, 1, 2, 3]);
    const places = () => (style === "exact" ? Infinity : style === "same" ? base : pick(PLACES));
    // Totals that stand late in the pool come first, so that their value is there when they are parts themselves.
    const deepest = links.flatMap((l) => l.totals).sort((a, b) => b.at - a.at);
    for (const { total, parts } of deepest) {
      if (chance(4) && !big) continue;
      let sum = ZERO, units2 = ZERO;
      for (const { to, weight } of parts) {
        const at = slot(to, context, unit);
        if (!at.get()) {
          if (chance(12)) continue;
          const d = places();
          at.set(roundTo(someValue(digits, fraction), d), d);
        }
        sum = add(sum, mul(at.get().value, dec(weight)));
        units2 = add(units2, mul(unitOfPlaces(at.get().places), absolute(dec(weight))));
      }
      const at = slot(total, context, unit);
      if (at.get() || chance(4)) continue;
      const kind = pick(["exact", "rounded", "touching", "touching", "apart", "apart", "chance", "left out", "sign", "tenfold", "tenth", "swapped"]);
      if (kind === "touching" || kind === "apart") {
        // The total stands exactly at the edge, or one step of its own beyond it. It needs a precision that can say so.
        const side = pick([ONE, neg(ONE)]);
        for (const d of [...mix([0, -3, 2, -6, 1]), 3, 4, 6, 9, Infinity]) {
          const unit2 = unitOfPlaces(d), edge = mul(add(units2, unit2), HALF);
          let value = add(sum, mul(side, edge));
          if (kind === "touching") {
            if (!isMultiple(value, d)) continue;
          } else if (d === Infinity) {
            value = add(value, mul(side, [1n, Math.max(value[1], 3) + 1]));
          } else {
            const step = unit2[0] * TEN(Math.max(0, value[1] - unit2[1])), s = Math.max(value[1], unit2[1]);
            const m = value[0] * TEN(s - value[1]);
            let q = m / step;
            while (side[0] > 0n ? q * step <= m : q * step >= m) q += side[0];
            value = norm(q * step, s);
          }
          at.set(value, d);
          break;
        }
        continue;
      }
      let d = places(), value = sum;
      const other = pick(parts), bad = slot(other.to, context, unit).get();
      if (bad && ["left out", "sign", "tenfold", "tenth", "swapped"].includes(kind)) {
        const text = show(absolute(bad.value)).replace(".", ""), i = below(Math.max(1, text.length - 1));
        const swappedText = show(bad.value).replace(text.slice(i, i + 2), [...text.slice(i, i + 2)].reverse().join(""));
        const instead = { "left out": ZERO, sign: neg(bad.value), tenfold: mul(bad.value, TENFOLD), tenth: mul(bad.value, [1n, 1]),
          swapped: dec(swappedText) ?? bad.value }[kind];
        value = add(sum, mul(sub(instead, bad.value), dec(other.weight)));
        if (!isMultiple(value, d)) d = Infinity;
      } else if (kind === "rounded") {
        value = add(sum, norm(BigInt(below(2001) - 1000), fraction + 3));
        value = roundTo(value, d);
      } else if (kind === "chance") value = roundTo(someValue(digits, fraction), d);
      else if (!isMultiple(value, d)) d = Infinity;
      at.set(value, d);
    }
  }
  return { classes, contexts, units: unitList, links, numbers: [...numbers.values()] };
}

/** One number as a fact: how its value and precision are written. */
function writtenFact({ concept, context, unit, value, places }, contexts, units) {
  const fact = { concept, context: pick(contexts.filter((c) => c.key === context.key)).id,
    unit: pick(units.filter((u) => u.key === unit.key)).id, text: show(value) };
  const how = below(20);
  if (how === 0 && value[1] === 0 && value[0] !== 0n) fact.text = `${value[0]}.000`;
  else if (how === 1 && value[0] >= 0n) fact.text = `+${fact.text}`;
  else if (how === 2) fact.text = `${value[0]}e${-value[1]}`.replace("e0", chance(50) ? "E0" : "e+0");
  else if (how === 3 && value[0] !== 0n) {
    const text = String(value[0] < 0n ? -value[0] : value[0]);
    fact.text = `${value[0] < 0n ? "-" : ""}${text[0]}.${text.slice(1) || "0"}e${text.length - 1 - value[1]}`;
  } else if (how === 4 && value[0] === 0n) fact.text = pick(["-0", "0.00", ".0", "0."]);
  if (places === Infinity) {
    const way = below(6);
    if (way < 3) fact.decimals = "INF";
    else if (way === 3) fact.precision = "INF";
  } else {
    const precision = value[0] === 0n ? 0 : magnitude(value) + 1 + places;
    if (chance(12) && precision >= 1 && precision <= 25) fact.precision = String(precision);
    else fact.decimals = String(places);
  }
  return fact;
}

/** The facts of a report, with the things that go wrong in real ones. */
function someFacts(report, faults) {
  const { numbers, contexts, units } = report, facts = [];
  for (const number of numbers) {
    const fact = writtenFact(number, contexts, units);
    const how = faults ? below(100) : 100;
    const again = (more) => facts.push(writtenFact({ ...number, ...more }, contexts, units));
    const { value, places } = number;
    if (how < 6) again({}); // the same number again
    else if (how < 14) {
      // Again, rounded in another way: these agree. More precise numbers stay within half a unit.
      const coarse = places === Infinity ? pick([2, 0, -3, -6]) : places - pick([1, 2, 3]);
      again({ value: roundTo(value, coarse), places: coarse });
      if (chance(30)) again({ value: roundTo(value, coarse - 1), places: coarse - 1 });
    } else if (how < 16 && places !== Infinity) {
      // Exactly at the edge of the range, or one small step outside it.
      const edge = add(value, mul(unitOfPlaces(places), pick([HALF, neg(HALF)])));
      const outside = chance(50) ? add(edge, mul(cmp(edge, value) > 0 ? ONE : neg(ONE), [1n, 6])) : edge;
      again({ value: outside, places: pick([Infinity, Math.max(6, places + 1)]) });
    } else if (how < 18) again({ value: add(value, places === Infinity ? [1n, 6] : unitOfPlaces(places)) }); // other value
    else if (how < 20) facts.push({ ...fact, nil: true, text: "", decimals: undefined, precision: undefined });
    if (how >= 20 && how < 23) Object.assign(fact, { nil: true, text: "", decimals: undefined, precision: undefined });
    else if (how >= 23 && how < 25) fact.text = pick(["", "n/a", "1,000", "NaN", "INF", "12 5", "--1", "1.2.3", "0x1A", "e5"]);
    else if (how >= 25 && how < 27) Object.assign(fact, { text: pick(["1234", "-98765", "0.001"]), decimals: "-6", precision: undefined });
    else if (how >= 27 && how < 28) Object.assign(fact, { precision: "0", decimals: undefined });
    else if (how >= 28 && how < 30) fact.inTuple = true;
    else if (how >= 30 && how < 31) fact[pick(["context", "unit"])] = "nowhere";
    facts.push(fact);
  }
  return mix(facts);
}

/** The arcs as they are written: some twice, some taken back, some doubled, some that lead nowhere. */
function someArcs(links, faults) {
  const arcs = [];
  for (const { role, totals } of links) {
    const uri = `http://example.com/role/${role}`;
    for (const { total, arcrole, parts } of totals) for (const { to, weight, order } of parts) {
      const arc = { role: uri, from: total, to, weight, order, arcrole };
      arcs.push(arc);
      const how = faults ? below(100) : 100;
      const other = { ...arc, order: order === undefined ? "1.0" : order };
      if (how < 4) arcs.push({ ...other }); // the same arc twice
      else if (how < 12) {
        // Taken back: the highest priority counts, and among equals the prohibited one.
        const low = pick([undefined, "0", "1", "-2"]), high = pick(["same", "above", "under"]);
        arc.priority = low;
        arcs.push({ ...other, use: "prohibited",
          priority: high === "same" ? low : String(Number(low ?? 0) + (high === "above" ? 1 + below(3) : -1)) });
        if (high === "same" && chance(30)) arcs.push({ ...other, priority: String(Number(low ?? 0) + 5) });
      } else if (how < 14) arcs.push({ ...arc, use: "prohibited", weight: weight === "1" ? "-1" : "1", priority: "9" }); // takes back nothing
      else if (how < 16) arcs.push({ ...arc, order: "99" }); // a second arc to the same part: both count
      else if (how < 17) arcs.push({ ...arc, to: total }); // a total that is its own part
      else if (how < 18) arcs.push({ ...arc, to: null });
      else if (how < 20) arcs.push({ ...arc, to: `us-gaap_Unrelated`, arcrole: "http://www.xbrl.org/2003/arcrole/parent-child", ignored: true });
    }
  }
  return arcs;
}

// Writing XML. ----------------------------------------------------------------------------------------------------
const space = () => pick(["\n  ", "\n", " ", "", "\r\n\t", "\n\n    "]);
const noise = () => (chance(4) ? pick(["<!-- a comment with <tags> & signs -->", "<?pi some=\"thing\" ?>", "<!---->"]) : "");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const attributes = (list) => {
  const quote = chance(15) ? "'" : '"';
  return mix(list.filter(([, value]) => value !== undefined))
    .map(([name, value]) => `${pick([" ", " ", " ", "\n  ", "\t"])}${name}${chance(3) ? " = " : "="}${quote}${escape(value)}${quote}`).join("");
};
const element = (name, list, body) => (body === undefined || body === "" && chance(50)
  ? `<${name}${attributes(list)}${pick(["", " "])}/>` : `<${name}${attributes(list)}>${body}</${name}${pick(["", "", " ", "\n"])}>`);
/** The text of a number: white space around it, and now and then a piece as CDATA, as an entity or behind a comment. */
function valueText(text) {
  let out = [...text].map((c) => (chance(2) ? (chance(50) ? `&#${c.codePointAt(0)};` : `&#x${c.codePointAt(0).toString(16)};`) : escape(c)));
  if (text && chance(5)) {
    const a = below(text.length), b = a + below(text.length - a) + 1;
    out = [...out.slice(0, a), `<![CDATA[${text.slice(a, b)}]]>`, ...out.slice(b)];
  }
  if (text && chance(3)) out.splice(below(out.length + 1), 0, pick(["<!-- -->", "<?p ?>"]));
  const pad = () => (chance(12) ? pick([" ", "\n", "\t", "\r\n  ", "   ", "&#10;", "&#32;"]) : "");
  return pad() + out.join("") + pad();
}
const document = (body) => (chance(10) ? "\ufeff" : "") + (chance(70) ? pick(['<?xml version="1.0" encoding="utf-8"?>\n', '<?xml version="1.0"?>', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\r\n']) : "")
  + noise() + space() + body + space() + noise();

function writeReport(report, facts) {
  const xbrli = pick(["xbrli", "xbrli", "", "x", "i"]), iso = pick(["iso4217", "iso4217", "cur"]);
  const di = pick(["xbrldi", "xbrldi", "d"]), link = pick(["link", "l"]), xlink = pick(["xlink", "xl"]), xsi = pick(["xsi", "xsi", "s"]);
  const i = (name) => (xbrli ? `${xbrli}:${name}` : name);
  const pre = (prefix) => (prefix === "iso" ? `${iso}:` : prefix === "xbrli" ? (xbrli ? `${xbrli}:` : "") : `${prefix}:`);
  const context = (c) => {
    // A second name for the same namespace, only here.
    const twin = chance(8), axisName = ([p, n]) => (twin ? `${p}2:${n}` : `${p}:${n}`);
    const twins = twin ? [["xmlns:us-gaap2", GAAP], ["xmlns:abc2", OWNNS]] : [];
    const date = (value, ending) => (c.first || chance(50) ? value : ending ? `${day(value, 1)}T00:00:00` : `${value}T00:00:00`);
    const text = (value) => (chance(5) ? `${space()}${value}${space()}` : value);
    const period = c.period.kind === "forever" ? element(i("forever"), [], "")
      : c.period.kind === "instant" ? element(i("instant"), [], text(date(c.period.end, true)))
        : element(i("startDate"), [], text(date(c.period.start, false))) + space() + element(i("endDate"), [], text(date(c.period.end, true)));
    const segment = [], scenario = [];
    for (const dim of mix([...c.dims])) {
      const into = chance(75) ? segment : scenario;
      if (dim.member) into.push(element(`${di}:explicitMember`, [["dimension", axisName(dim.axis)]], text(axisName(dim.member))));
      else into.push(element(`${di}:typedMember`, [["dimension", axisName(dim.axis)]], `${space()}<abc:Code>${dim.typed}</abc:Code>${space()}`));
    }
    // Other content keeps its place.
    if (c.other) scenario.push(`<abc:Note>${space()}<abc:Kind>${c.other}</abc:Kind>${space()}</abc:Note>`);
    const wrap = (name, list) => (list.length ? element(i(name), [], space() + list.join(space()) + space()) : "");
    return element(i("context"), [["id", c.id], ...twins], space()
      + element(i("entity"), [], space() + element(i("identifier"), [["scheme", c.scheme]], text(c.identifier)) + space() + wrap("segment", segment))
      + space() + element(i("period"), [], space() + period + space()) + space() + wrap("scenario", scenario));
  };
  const unit = (u) => {
    const measure = ([prefix, name]) => element(i("measure"), [], `${pre(prefix)}${name}`);
    const list = (measures) => mix([...measures]).map(measure).join(space());
    return element(i("unit"), [["id", u.id]], space() + (u.under
      ? element(i("divide"), [], element(i("unitNumerator"), [], list(u.measures)) + space() + element(i("unitDenominator"), [], list(u.under)))
      : list(u.measures)) + space());
  };
  const number = (f) => {
    const name = f.concept.replace("_", ":");
    const list = [["contextRef", f.context === "c1" && chance(20) ? "c1" : f.context], ["unitRef", f.unit], ["decimals", f.decimals],
      ["precision", f.precision], [`${xsi}:nil`, f.nil ? pick(["true", "true", "1"]) : chance(1) ? "false" : undefined],
      ["id", chance(20) ? `f${below(1e9)}` : undefined]];
    return element(name, list, f.nil ? "" : valueText(f.text));
  };
  const plain = facts.filter((f) => !f.inTuple), held = facts.filter((f) => f.inTuple);
  const items = [];
  for (const c of report.contexts) items.push({ at: 0, xml: context(c) });
  for (const u of report.units) items.push({ at: 0, xml: unit(u) });
  // Facts may stand before their contexts. Contexts and facts each keep their own order.
  const first = items.map((x) => x.xml), then = plain.map(number), early = chance(25);
  const body = [];
  for (let a = 0, b = 0; a < first.length || b < then.length;)
    body.push(b >= then.length || (a < first.length && (!early || below(first.length + then.length) < first.length)) ? first[a++] : then[b++]);
  if (held.length) body.splice(below(body.length + 1), 0, `<abc:Table>${space()}<abc:Row>${held.map(number).join(space())}</abc:Row>${space()}</abc:Table>`);
  if (chance(25)) body.splice(below(body.length + 1), 0, pick([
    "<abc:Text contextRef=\"c0\">No number &amp; no unit: &lt;1&gt;</abc:Text>",
    `<${link}:footnoteLink ${xlink}:type="extended" ${xlink}:role="http://www.xbrl.org/2003/role/link"><${link}:footnote ${xlink}:type="resource" ${xlink}:label="n" xml:lang="en">A <b xmlns="http://www.w3.org/1999/xhtml">note</b></${link}:footnote></${link}:footnoteLink>`,
    "<abc:Unknown a=\"1 > 0\"><abc:Deep><abc:Deeper/></abc:Deep></abc:Unknown>", "<![CDATA[ stray ]]>"]));
  body.unshift(`<${link}:schemaRef ${xlink}:type="simple" ${xlink}:href="example.xsd"/>`);
  const namespaces = [[xbrli ? `xmlns:${xbrli}` : "xmlns", "http://www.xbrl.org/2003/instance"], [`xmlns:${link}`, "http://www.xbrl.org/2003/linkbase"],
    [`xmlns:${xlink}`, "http://www.w3.org/1999/xlink"], [`xmlns:${iso}`, "http://www.xbrl.org/2003/iso4217"], [`xmlns:${di}`, DIMNS],
    [`xmlns:${xsi}`, "http://www.w3.org/2001/XMLSchema-instance"], ["xmlns:us-gaap", GAAP], ["xmlns:abc", OWNNS], ["xmlns:my-co", `${OWNNS}/my`]];
  return document(element(i("xbrl"), namespaces, space() + body.map((x) => x + noise()).join(space()) + space()));
}

function writeLinks(arcs) {
  const link = pick(["link", "link", "l", ""]), xlink = pick(["xlink", "xlink", "xl"]);
  const l = (name) => (link ? `${link}:${name}` : name), x = (name) => `${xlink}:${name}`;
  const roles = [...new Set(arcs.map((a) => a.role))];
  const chunks = roles.map((role) => {
    const own = arcs.filter((a) => a.role === role);
    // The same role can be in two links: the arcs are cut in two, each half with its own locators.
    const cut = chance(25) ? below(own.length + 1) : own.length;
    return [own.slice(0, cut), own.slice(cut)].filter((half) => half.length).map((half) => {
      const labels = new Map(), locators = [];
      const label = (concept) => {
        if (concept === null) return "lbl_nowhere";
        if (!labels.has(concept)) {
          const name = chance(50) ? `loc_${concept}_${below(1000)}` : `L${labels.size}`;
          labels.set(concept, name);
          const href = `${concept.startsWith("us-gaap") ? "http://xbrl.fasb.org/us-gaap/2023/elts/us-gaap-2023.xsd" : "example.xsd"}#${concept}`;
          locators.push(element(l("loc"), [[x("type"), "locator"], [x("href"), href], [x("label"), name]], ""));
        }
        return labels.get(concept);
      };
      // Totals appear in the order of their first arc.
      const written = half.map((a) => {
        const from = label(a.from), to = label(a.to);
        return element(a.ignored ? l("definitionArc") : l("calculationArc"), [[x("type"), "arc"], [x("arcrole"), a.arcrole], [x("from"), from], [x("to"), to],
          ["weight", a.weight], ["order", a.order], ["use", a.use ?? (chance(10) ? "optional" : undefined)], ["priority", a.priority]], "");
      });
      // Locators before, after or between the arcs.
      const body = chance(70) ? [...locators, ...written] : [...written, ...locators];
      return element(l("calculationLink"), [[x("type"), "extended"], [x("role"), role]], space() + body.map((b) => b + noise()).join(space()) + space());
    }).join(space());
  });
  const roleRefs = roles.filter(() => chance(50)).map((role) =>
    element(l("roleRef"), [["roleURI", role], [x("type"), "simple"], [x("href"), "example.xsd#r"]], ""));
  const namespaces = [[link ? `xmlns:${link}` : "xmlns", "http://www.xbrl.org/2003/linkbase"], [`xmlns:${xlink}`, "http://www.w3.org/1999/xlink"]];
  return document(element(l("linkbase"), namespaces, space() + [...roleRefs, ...chunks].join(space()) + space()));
}

const model = (report, facts, arcs) => ({ contexts: report.contexts, units: report.units, facts, arcs: arcs.filter((a) => !a.ignored) });
const bytes = (text) => new TextEncoder().encode(text).length;
const request = (kind, report, rest, number) => `P|${kind}|${bytes(report)}|${number === undefined ? "" : `${number}|`}${report}${rest}`;

/** Own sums for the same report, and the arcs that they mean. */
function ownSums(report, facts) {
  const present = new Set(facts.filter((f) => !f.inTuple && f.context !== "nowhere" && f.unit !== "nowhere").map((f) => f.concept));
  const anywhere = new Set(facts.map((f) => f.concept));
  const localName = (c) => c.slice(c.indexOf("_") + 1);
  const twice = (name) => [...anywhere].filter((c) => localName(c) === name).length > 1;
  const arcs = [], lines = [], missingNames = new Set(), totals = new Set();
  let lineCount = 0, withTotal = 0, invented = 0;
  const written = (concept) => {
    const how = below(3), name = localName(concept);
    if (how === 0 && present.has(concept) && !twice(name)) return name;
    return how === 1 ? concept.replace("_", ":") : concept;
  };
  for (const { totals: list } of report.links) for (const { total, parts } of list) {
    if (totals.has(total)) continue;
    totals.add(total);
    const terms = parts.map(({ to }, k) => {
      let weight = pick(["1", "1", "-1", "-1", "2", "-2", "0.5"]), concept = to;
      if (!k) weight = weight.replace("-", "");
      if (chance(3)) concept = `us-gaap_NotReportedAnywhere${invented++}`;
      const factor = show(absolute(dec(weight)));
      const sign = k ? (weight.startsWith("-") ? " - " : " + ") : "";
      arcs.push({ role: OWN, from: total, to: concept, weight, order: String(k + 1) });
      return `${sign}${factor === "1" && chance(80) ? "" : `${factor} x `}${written(concept)}`;
    });
    if (chance(15)) lines.push(pick(["", "# a sum of my own", "   "]));
    lines.push(`${written(total)} = ${terms.join("")}`);
    lineCount += 1;
    if (present.has(total)) withTotal += 1;
  }
  for (const arc of arcs) for (const concept of [arc.from, arc.to]) if (!anywhere.has(concept)) missingNames.add(concept);
  return { text: lines.join(pick(["\n", "\r\n"])) + pick(["", "\n"]), arcs, unknown: missingNames.size, lineCount, withTotal };
}

// The runs. -------------------------------------------------------------------------------------------------------
const REASONS = { report: "this is not an XBRL report", links: "these are not calculation links",
  inline: "this is inline XBRL, a web page; take the XBRL file of the filing (for the SEC the one that ends in _htm.xml)" };

/** Breaks a good report or its links. Returns the two texts and what the reply must say. */
function broken(report, links) {
  const kind = pick(["cut", "cut", "unclosed", "crossed", "bad entity", "two attributes", "stray <", "two roots", "no root", "empty",
    "wrong root", "wrong namespace", "inline", "swapped", "links cut", "links root", "links namespace", "links empty", "garbage"]);
  const bare = (text) => text.replace(/^\ufeff/, "").replace(/<!--[\s\S]*?-->|<\?[\s\S]*?\?>/g, "");
  const r = bare(report), l = bare(links), end = r.lastIndexOf("</"), placed = /(byte|line|at)\b.*\d|\d.*(byte|line)/i;
  const not = (r2, l2, says) => ({ kind, report: r2, links: l2, says });
  if (kind === "cut") return not(r.slice(0, 20 + below(end - 20)), l, placed);
  if (kind === "unclosed") return not(r.slice(0, end), l, placed);
  if (kind === "crossed") return not(`${r.slice(0, end)}<abc:a><abc:b></abc:a></abc:b>${r.slice(end)}`, l, placed);
  // Text that no number needs: the reader may refuse it, or leave it as it is written. Then the answer stays the same.
  if (kind === "bad entity") return { ...not(r, l, placed), same: [report, links], report: `${r.slice(0, end)}<abc:a>${pick(["&nbsp;", "& ", "&#;", "&#x;", "&unknown;", "&amp "])}</abc:a>${r.slice(end)}` };
  if (kind === "two attributes") return not(`${r.slice(0, end)}<abc:a b="1" b="2"/>${r.slice(end)}`, l, placed);
  if (kind === "stray <") return not(`${r.slice(0, end)}<abc:a>1 < 2</abc:a>${r.slice(end)}`, l, placed);
  if (kind === "two roots") return not(`${r}<a/>`, l, placed);
  if (kind === "no root") return not(pick(["", "   \n", "<?xml version=\"1.0\"?>", "just words", "{\"a\":1}"]), l, /./);
  if (kind === "empty") return not("", l, /./);
  if (kind === "wrong root") return not(pick(["<a/>", "<report xmlns=\"http://www.xbrl.org/2003/instance\"/>", "<xbrl/>"]), l, REASONS.report);
  if (kind === "wrong namespace") return not(r.replace("http://www.xbrl.org/2003/instance", "http://www.xbrl.org/2001/instance"), l, REASONS.report);
  if (kind === "inline") return not(`<html xmlns="http://www.w3.org/1999/xhtml" xmlns:ix="http://www.xbrl.org/2013/inlineXBRL"><head><title>10-K</title></head><body><div style="display:none"><ix:header/></div><p><ix:nonFraction contextRef="c0" unitRef="u0" name="us-gaap:Assets">1</ix:nonFraction></p></body></html>`, l, REASONS.inline);
  if (kind === "swapped") return not(l, r, /^(this is not an XBRL report|these are not calculation links)$/);
  if (kind === "links cut") return not(r, l.slice(0, 20 + below(l.lastIndexOf("</") - 20)), placed);
  if (kind === "links root") return not(r, pick(["<a/>", r, "<calculationLink xmlns=\"http://www.xbrl.org/2003/linkbase\"/>"]), REASONS.links);
  if (kind === "links namespace") return not(r, l.replace("http://www.xbrl.org/2003/linkbase", "http://example.com/linkbase"), REASONS.links);
  if (kind === "links empty") return not(r, "", /./);
  return not(many(1 + below(200), () => pick([..."<>&;\"'=/?![]- abc:x", "]]>", "<!--", "<![CDATA[", "é", "₹"])).join(""), l, /./);
}
const refusalFault = (reply, says) => {
  if (typeof reply.error !== "string") return `not refused: ${JSON.stringify(reply).slice(0, 200)}`;
  if (typeof says === "string") return versus("reason", reply.error, says);
  return says.test(reply.error) ? "" : `a reason without the place: ${JSON.stringify(reply.error)}`;
};

function main() {
  const spoil = process.argv.includes("--spoil");
  state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 2026) % 2147483646 + 1;
  for (let i = 0; i < 10; i += 1) below(2);
  let cases = 0, wrong = 0, spoiled = 0, missed = 0;
  const seen = { "adds up": 0, "only rounding": 0, "does not add up": 0, skipped: 0, causes: 0, refused: 0 };

  /** Changes one thing in a reply that must then be found. */
  let spoilState = 7;
  const any = (list) => list[(spoilState = spoilState * 48271 % 2147483647) % list.length];
  const change = (reply) => {
    if (reply.error) { delete reply.error; reply.words = "1 sum checked"; return; }
    if (reply.trap) return;
    const json = reply.json;
    if (!json) {
      reply.text = reply.text.replace(/(sum of the parts\b[^=]*= -?[\d.]*)(\d)/, (_, a, d) => a + (Number(d) + 1) % 10);
      return;
    }
    const sum = json.sums.length && any(json.sums);
    const other = (text) => show(add(dec(text), [TEN(3), 0]));
    any(sum ? [
      () => { sum.total.value = other(sum.total.value); }, () => { sum.parts[0].value = other(sum.parts[0].value); },
      () => { sum.sum = other(sum.sum); }, () => { sum.difference = other(sum.difference); },
      () => { sum.allowance = other(sum.allowance); }, () => { sum.verdict = sum.verdict === "adds up" ? "only rounding" : "adds up"; },
      () => { sum.missing.push("us-gaap_Nothing"); }, () => { sum.causes.push("Nothing (1) could have the wrong sign"); },
      () => { sum.role += "x"; }, () => { sum.parts.pop(); }, () => { json.sums.pop(); }, () => { json.links += 100000; },
      () => { reply.words = reply.words.replace(/\d+/, (d) => Number(d) + 1); }, () => { json.facts += 100000; },
    ] : [() => { json.links += 100000; }, () => { json.contexts += 100000; }, () => { json.adds_up += 1; },
      () => { json.skipped.push({ role: "x", total: "x", when: "x", why: "x" }); },
      () => { reply.words = reply.words.replace(/\d+/, (d) => Number(d) + 1); }])();
  };
  /** Sends a request; `faultOf` says what is wrong with the reply, or "". */
  function test(asked, faultOf, reply = call(asked)) {
    const now = spoil && cases % 50 === 49;
    cases += 1;
    if (now) { change(reply); spoiled += 1; }
    let fault;
    try { fault = reply.trap ? `a crash: ${reply.trap}` : faultOf(reply); } catch (e) { fault = `the reply cannot be read: ${e.message}`; }
    if (now && !fault) missed += 1;
    if (!fault) return reply;
    wrong += 1;
    if (wrong <= (process.env.ALL ? 9999 : 5)) console.log(`WRONG   ${JSON.stringify(asked.length > 6000 ? `${asked.slice(0, 6000)}...` : asked)}\n        ${fault.slice(0, 900)}`);
    return reply;
  }
  const good = (right) => (reply) => (reply.error ? `refused: ${reply.error}` : replyFault(reply, right));
  const count = (right) => {
    for (const sum of right.sums) { seen[sum.verdict] += 1; seen.causes += sum.causeSets[0].length ? 1 : 0; }
    seen.skipped += right.skipped.length;
  };

  for (let i = 0; i < 1600; i += 1) {
    const clean = chance(30);
    const report = someReport(), facts = someFacts(report, !clean), arcs = someArcs(report.links, !clean);
    const xml = writeReport(report, facts), links = writeLinks(arcs), right = judge(model(report, facts, arcs));
    count(right);
    test(request("check_report", xml, links), good(right));
    if (i % 4 === 0 && right.sums.length) {
      const number = 1 + below(right.sums.length);
      // The number counts in the order of the reply, so the reply says which sum is meant.
      const first = call(request("check_report", xml, links)), found = first.json?.sums[number - 1];
      const sum = found && right.sums.find((s) => !sumFault(found, s));
      if (sum) test(request("report_sum", xml, links, number), (reply) => (reply.error ? `refused: ${reply.error}` : workingFault(reply, sum)));
      if (i % 40 === 0) test(request("report_sum", xml, links, pick([0, right.sums.length + 1, 4000000000])),
        (reply) => (typeof reply.error === "string" ? "" : "no refusal for a sum that is not there"));
    }
  }
  // Own sums.
  for (let i = 0; i < 320; i += 1) {
    const report = someReport({ own: true }), facts = someFacts(report, chance(60));
    const own = ownSums(report, facts), right = judge(model(report, facts, own.arcs));
    right.notes.unknownName = own.unknown;
    right.links = [own.withTotal, own.lineCount];
    // A name that is not in the report can be told by its words, or by what was written.
    for (const sum of right.sums) for (const m of sum.missing) if (m.concept.includes("NotReported")) m.any = m.concept.slice(8);
    count(right);
    test(request("check_report_own", writeReport(report, facts), own.text), good(right));
    // A bare name that two prefixes have is refused.
    const both = ["OtherItems", "Goodwill"].find((name) => [`us-gaap_${name}`, `abc_${name}`]
      .every((c) => facts.some((f) => f.concept === c && !f.inTuple && f.context !== "nowhere" && f.unit !== "nowhere")));
    if (both && i % 5 === 0) test(request("check_report_own", writeReport(report, facts), `us-gaap_Assets = ${both}`),
      (reply) => refusalFault(reply, /[a-z]{3,}.* [a-z]{3,}/i));
  }
  // Broken files.
  for (let i = 0; i < 400; i += 1) {
    const report = someReport(), facts = someFacts(report, false), arcs = someArcs(report.links, false);
    const bad = broken(writeReport(report, facts), writeLinks(arcs));
    seen.refused += 1;
    test(request("check_report", bad.report, bad.links), (reply) => {
      if (bad.same && reply.json) return versus("answer", JSON.stringify(reply), JSON.stringify(call(request("check_report", ...bad.same))));
      const fault = refusalFault(reply, bad.says);
      return fault && `${bad.kind}: ${fault}`;
    });
  }
  // A report of 10 MB, in WebAssembly in less than 8 seconds.
  {
    const report = someReport({ big: true });
    let facts = someFacts(report, false), xml = writeReport(report, facts);
    const links = writeLinks(someArcs(report.links, false));
    const filler = `<abc:Text contextRef="c0">${"words and more words ".repeat(50)}</abc:Text>\n`;
    const at = xml.lastIndexOf("</");
    xml = xml.slice(0, at) + filler.repeat(Math.max(0, Math.ceil((10_000_000 - bytes(xml)) / filler.length))) + xml.slice(at);
    const right = judge(model(report, facts, someArcs(report.links, false)));
    const asked = request("check_report", xml, links);
    const start = performance.now();
    const reply = call(asked);
    const took = performance.now() - start;
    count(right);
    test(asked, (reply) => (took > 8000 ? `${took.toFixed(0)} ms for ${bytes(xml)} bytes` : good(right)(reply)), reply);
    console.log(`a report of ${(bytes(xml) / 1e6).toFixed(1)} MB with ${facts.length} numbers and ${right.sums.length} sums: ${took.toFixed(0)} ms`);
  }

  console.log(`sums: ${seen["adds up"]} add up, ${seen["only rounding"]} differ by rounding only, ${seen["does not add up"]} do not add up (${seen.causes} with a possible cause), ${seen.skipped} could not be judged`);
  console.log(`${seen.refused} broken files`);
  if (spoil) console.log(`${spoiled} replies changed on purpose, ${spoiled - missed} of them found`);
  console.log(`${cases} cases, ${wrong} wrong`);
  process.exit(wrong ? 1 : 0);
}
if (process.argv[1] === fileURLToPath(import.meta.url)) main();
