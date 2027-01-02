// Claim: random numbers, the simulation, drawing again from own data, goal seek, values between points, sums of a series,
// equations and matrices, sharing out without losing a unit, and amounts in words do what their descriptions say, refuse
// what has no answer, and every printed line gives its result again.
//
// How the right values are worked out, from the descriptions alone:
//   random numbers   the generator is written a second time from its words, with BigInt (chance.mjs), and every draw of a
//                    simulation is made again, run after run and input after input.
//   formulas         a formula is not read here. It is made as a tree, written down with as few brackets as the rules
//                    allow, and worked out from the tree with exact fractions.
//   goal seek        the answer is put into the formula, and the place is halved down to again.
//   matrices         the solution and the inverse are multiplied back, and compared with the elimination of Gauss.
//   shares           the parts must add up exactly, none may be a unit away from its exact share, and the units that are
//                    left over are given out one by one.
//   words            a reader turns the words back into a number, and a writer of its own gives the same words.
//   series           short ones are added up number by number.
//
//   node tools.mjs             the same cases for everybody
//   node tools.mjs 7           other cases
//   node tools.mjs --spoil     changes a number in some replies, and must find all of these
import { proof, Q, R, sum, mean } from "./kit.mjs";
import { tables, solve, determinant, normalPlace, Draws } from "./draws.mjs";

const t = tables(proof("tools"));
const maybe = (object, key, value, standard) => { if (value !== standard || t.chance(50)) object[key] = value; return object; };
const asList = (list) => (t.chance(50) ? list.join(" ") : list);
const FINE = "0.0000000000001", LOOSE = "0.000000000001";
const line = (reply, name) => reply?.answer.steps.find((s) => s.name === name)?.value;
const close = (a, b, within = FINE) => Q(a).sub(b).abs().cmp(Q(b).abs().max(1).mul(within)) <= 0;

// Random numbers --------------------------------------------------------------------------------------------------------------
const draw = {
  uniform: (u, low, high) => Q(low).add(Q(high).sub(low).mul(u)),
  whole: (u, low, high) => Q(low).add(u.mul(Q(high).sub(low).add(1)).floor()),
  normal: (u, average, deviation) => Q(average).add(Q(deviation).mul(normalPlace(u).round(12))),
  triangular: (u, low, top, high) => {
    const d = Q(high).sub(low), up = Q(top).sub(low);
    if (d.sign === 0) return Q(low);
    return u.mul(d).lt(up) ? Q(low).add(R.sqrt(u.mul(d).mul(up))) : Q(high).sub(R.sqrt(Q(1).sub(u).mul(d).mul(Q(high).sub(top))));
  },
};
for (let i = 0; i < 160; i++) {
  const kind = t.one(["uniform", "whole", "normal"]), count = t.chance(5) ? 2000 : t.pick(1, 40), seed = t.one([0, 1, 42, 1000000000, t.pick(0, 1000000000)]), inputs = maybe({ count, seed }, "kind", kind, "uniform");
  let a = kind === "normal" ? "0" : "0", b = "1";
  if (kind === "normal") { if (t.chance(70)) { inputs.mean = a = t.decimal(-1000, 1000, 2); inputs.deviation = b = t.decimal(0, 200, 2); } }
  else if (t.chance(70)) { inputs.low = a = t.decimal(-500, 500, kind === "whole" ? 0 : 2); inputs.high = b = Q(a).add(t.decimal(0, t.one([0, 1, 10, 1e6]), kind === "whole" ? 0 : 2)).text(); }
  const all = new Draws(seed);
  const right = Array.from({ length: count }, () => draw[kind](all.u(), a, b));
  // The reply has a list and no table. With --spoil one number of it is changed here.
  const as = (reply) => { const got = reply.answer.values ?? []; return got.length === count && right.every((x, j) => close(got[j], x, "0.00000000000001")) ? "" : `the numbers are ${got.slice(0, 5).join(", ")}, and not ${right.slice(0, 5).join(", ")}`; };
  const reply = t.check("random_numbers", inputs, { test: as });
  if (reply && process.argv.includes("--spoil")) { const at = t.pick(0, count - 1), got = reply.answer.values; got[at] = Q(got[at]).mul("1.0001").add("0.01").text(); t.holds("random_numbers", inputs, as(reply) !== "", "a number was changed on purpose, and nobody saw it"); }
}

// Formulas ------------------------------------------------------------------------------------------------------------------------
// A tree is { text, level, of } with the level of its sign: 1 for + and -, 2 for x and /, 3 for a minus in front, 4 for ^, 5 alone.
const inside = (x, least) => (x.level >= least ? x.text : `(${x.text})`);
const gap = () => t.one([" ", " ", ""]);
const number = (text) => ({ text, level: 5, of: () => Q(text) });
const named = (name) => ({ text: name, level: 5, of: (env) => env[name] });
const both = (sign, a, b) => {
  const level = "+-".includes(sign) ? 1 : 2, shown = sign === "*" ? t.one([" x ", "*", " * "]) : `${gap()}${sign}${gap()}`;
  return { text: inside(a, level) + shown + inside(b, level + 1), level, of: (e) => { const x = a.of(e), y = b.of(e); return R.trim(sign === "+" ? x.add(y) : sign === "-" ? x.sub(y) : sign === "*" ? x.mul(y) : x.div(y)); } };
};
const raised = (a, b) => ({ text: `${inside(a, 5)}${gap()}^${gap()}${inside(b, 5)}`, level: 4, of: (e) => R.trim(R.pow(a.of(e), b.of(e))) });
const turned = (a) => ({ text: `-${inside(a, 4)}`, level: 3, of: (e) => a.of(e).neg() });
/** A formula that is above 0 when all of these names are. */
function above0(names, deep) {
  const leaf = () => (names.length && t.chance(75) ? named(t.one(names)) : number(t.one([t.decimal(1, 20, 0), t.decimal(1, 9, 1), "0.5", "2"])));
  if (deep === 0 || t.chance(20)) return leaf();
  const a = above0(names, deep - 1), b = above0(names, deep - 1);
  return t.one([() => both("+", a, b), () => both("*", a, b), () => both("/", a, b), () => raised(leaf(), number(t.one(["2", "3", "0", "1", "0.5", "1.5"]))), () => raised(leaf(), turned(number(t.one(["1", "2"]))))])();
}
/** Any formula. What stands below a line, and below a power that is not whole, is above 0. */
function any(names, good, deep) {
  if (deep === 0 || t.chance(15)) return names.length && t.chance(80) ? named(t.one(names)) : number(t.decimal(0, 30, 1));
  const a = any(names, good, deep - 1), b = any(names, good, deep - 1);
  return t.one([() => both("+", a, b), () => both("-", a, b), () => both("*", a, b), () => both("/", a, above0(good, 1)), () => raised(a, number(t.one(["2", "3", "1"]))), () => turned(a), () => both("-", turned(a), b)])();
}

// The simulation --------------------------------------------------------------------------------------------------------------------
const D60 = 10n ** 60n, scaled = (x) => (x.top * D60) / x.bottom;
/** Everything that the two tables have, from all results. */
function results(list, limit, groups) {
  const n = list.length, all = list.map(scaled).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)), q = all.map((x) => Q(x, D60)), size = BigInt(n);
  const total = all.reduce((a, b) => a + b, 0n), average = Q(total, D60 * size);
  const squares = all.reduce((a, x) => { const d = x * size - total; return a + d * d; }, 0n), variance = Q(squares, D60 * D60 * size * size).div(n - 1), deviation = R.sqrt(R.trim(variance));
  const at = (p) => { const place = Q(p).mul(n - 1).div(100), low = place.floor().toNumber(), rest = place.sub(low); return rest.sign ? q[low].add(rest.mul(q[low + 1].sub(q[low]))) : q[low]; };
  const under = (x) => Q(list.filter((v) => v.lt(x)).length).mul(100).div(n);
  const low = q[0], high = q[n - 1], width = high.sub(low).div(groups);
  const counts = Array(groups).fill(0);
  if (width.sign) for (const v of q) counts[Math.min(groups - 1, v.sub(low).add(Q(1n, 10n ** 40n)).div(width).floor().toNumber())]++; // 10^-40 of noise is no step down
  return { average, deviation, low, high, under, at, n,
    Results: { columns: ["measure", "value"], rows: [["average", average], ["standard deviation", deviation], ["standard error", deviation.div(R.sqrt(Q(n)))], ["lowest", low], ...["5", "10", "25", "50", "75", "90", "95"].map((p) => [`${p}%`, at(p)]), ["highest", high], ["chance below 0", under(0)], ["chance below the limit", under(limit)]] },
    Groups: { columns: ["group", "from", "to", "count", "percent"], rows: counts.map((c, g) => [Q(g + 1), low.add(width.mul(g)), low.add(width.mul(g + 1)), Q(c), Q(c).mul(100).div(n)]) } };
}
/** One uncertain input, above 0 or anywhere: what is asked, and how a draw becomes its number. */
function uncertain(name, good) {
  const kind = t.one(["fixed", "uniform", "whole", "triangular", "normal", "data"]), low = good ? "1" : t.decimal(-20, 20, 1), a = Q(low).ceil(), wide = t.pick(0, 20);
  if (kind === "fixed") return { asked: { name, kind, first: low }, make: () => Q(low) };
  if (kind === "uniform") { const high = Q(low).add(t.decimal(0, 30, 2)); return { asked: { name, kind, first: low, second: high.text() }, make: (u) => draw.uniform(u(), low, high) }; }
  if (kind === "whole") { const high = a.add(wide); return { asked: { name, kind, first: a.text(), second: high.text() }, make: (u) => draw.whole(u(), a, high) }; }
  if (kind === "triangular") { const up = t.decimal(0, 9, 1), down = t.decimal(0, 9, 1), top = Q(low).add(up), high = top.add(down); return { asked: { name, kind, first: low, second: top.text(), third: high.text() }, make: (u) => draw.triangular(u(), low, top, high) }; }
  if (kind === "normal") { const average = good ? "100" : low, d = t.decimal(0, 8, 1); return { asked: { name, kind, first: average, second: d }, make: (u) => draw.normal(u(), average, d) }; }
  const data = t.list(1, 9, () => (good ? t.decimal(1, 30, 1) : t.decimal(-30, 30, 1)));
  return { asked: { name, kind, data: asList(data) }, make: (u) => Q(data[u().mul(data.length).floor().toNumber()]) };
}
for (let i = 0; i < 170; i++) {
  const names = ["price", "units", "cost_2", "Rent", "a", "b1", "rate", "growth"].slice(0, t.pick(1, 5)).concat(t.chance(10) ? ["xy", "x2"] : []), good = names.filter(() => t.chance(60));
  const list = names.map((name) => uncertain(name, good.includes(name))), formula = any(names, good, t.pick(1, 3)), seed = t.pick(0, 1000000000);
  const dice = t.chance(20), runs = t.chance(4) ? 1500 : t.pick(2, 60), limit = t.chance(50) ? "0" : dice ? String(t.pick(1, 12)) : t.decimal(-50, 200, 1), groups = t.one([10, 1, 2, 3, 6, 7, t.pick(1, 100)]);
  const inputs = { formula: formula.text, inputs: list.map((x) => x.asked), runs, seed };
  let how = formula;
  if (dice) { // sums of dice, where many results lie on the edges of the groups
    // A division that is undone again gives the same whole number, and it must not fall below it by noise.
    const [text, of] = t.one([["one + two", (e) => e.one.add(e.two)], ["(one + two) / 3 x 3", (e) => e.one.add(e.two)], ["one / 7 x 7 + two / 3 x 3", (e) => e.one.add(e.two)], ["one / 6 + two / 6", (e) => e.one.add(e.two).div(6)], ["one / 3 x 3 - one", () => Q(0)]]);
    how = { of }; inputs.formula = text;
    inputs.inputs = ["one", "two"].map((name) => ({ name, kind: "whole", first: "1", second: "6" }));
  }
  maybe(maybe(inputs, "limit", limit, "0"), "groups", groups, 10);
  const all = new Draws(seed), made = [];
  for (let r = 0; r < runs; r++) {
    const env = {}, u = () => all.u();
    if (dice) for (const name of ["one", "two"]) env[name] = draw.whole(u(), 1, 6); else for (const x of list) env[x.asked.name] = x.make(u);
    made.push(how.of(env));
  }
  const right = results(made, limit, groups);
  if (right.low.eq(right.high)) { // nothing is uncertain after all: then there is no stretch to share into groups
    t.table("simulate", inputs, { value: right.average, within: LOOSE, tables: { Results: right.Results, Groups: { columns: right.Groups.columns, rows: [[Q(1), right.low, right.high, Q(runs), Q(100)]] } } });
    continue;
  }
  const largest = right.low.abs().max(right.high.abs());
  if (largest.gt("1000000000000000")) { t.check("simulate", inputs, { value: right.average, within: LOOSE }); continue; }
  // A difference loses the digits that both numbers share, so a value may be off by a part of the largest result.
  t.table("simulate", inputs, { value: right.average, within: Q(LOOSE).mul(largest.max(1)).min("0.000001").max(LOOSE), tables: { Results: right.Results, Groups: right.Groups } });
}

// Drawing again from own numbers ---------------------------------------------------------------------------------------------------------
for (let i = 0; i < 140; i++) {
  const list = t.list(2, t.chance(10) ? 200 : 20, () => t.decimal(-100, 1000, t.pick(0, 2))), n = list.length, runs = t.pick(2, t.chance(10) ? 400 : 60), seed = t.pick(0, 1000000000), of = t.one(["mean", "median"]), confidence = t.one(["95", "90", "50", "99", t.decimal(1, 99, 1)]);
  if (t.chance(5)) list.fill(list[0]);
  const q = list.map((v) => BigInt(Q(v).mul(100).text())), all = new Draws(seed), sorted = (l) => [...l].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const take = (l) => { if (of === "mean") return Q(l.reduce((a, b) => a + b, 0n), BigInt(100 * n)); const s = sorted(l); return Q(s[(n - 1) >> 1] + s[n >> 1], 200n); };
  const noted = Array.from({ length: runs }, () => take(Array.from({ length: n }, () => q[all.u().mul(n).floor().toNumber()])));
  const r = results(noted, 0, 1), side = Q(100).sub(confidence).div(2), inputs = maybe(maybe({ values: asList(list), runs, seed }, "of", of, "mean"), "confidence", confidence, "95");
  const reply = t.table("bootstrap", inputs, { within: FINE, steps: { "from your numbers": take(q), "average of the runs": r.average, "standard error": r.deviation, low: r.at(side), high: r.at(Q(100).sub(side)) } });
  if (reply) t.holds("bootstrap", inputs, reply.value === null, `it says it has no single value, and gives ${reply.value}`);
}

// Goal seek ---------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const a = Q(t.decimal(1, 50, 1)), b = Q(t.decimal(1, 500, 1)), n = t.pick(2, 30), u = named("u"), A = named("a"), B = named("b");
  const [formula, low, high] = t.one([
    () => [both("-", both("*", A, u), B), 0, 1000],                                                  // a x u - b
    () => [both("+", both("/", A, u), B), 1, 200],                                                   // a / u + b
    () => [both("*", A, raised(both("+", number("1"), u), number(String(n)))), 0, 1],                // a x (1 + u) ^ n
    () => [both("/", both("*", B, u), both("-", number("1"), raised(both("+", number("1"), u), turned(number(String(n)))))), "0.001", 2], // a loan
    () => [both("-", raised(u, number("3")), both("*", A, B)), -100, 100],                           // u ^ 3 - a x b
    () => [raised(both("+", u, A), number("0.5")), 0, 500],                                          // a root
    () => [turned(both("*", u, raised(A, number("2")))), -300, 300],                                 // -u x a ^ 2
    () => [raised(both("-", u, B), number("3")), 0, 600],                                            // (u - b) ^ 3, which is flat where it is 0
    () => [raised(number("1.5"), u), -10, 20],                                                       // 1.5 ^ u
  ])();
  const env = (x) => ({ u: Q(x), a, b }), f = (x) => R.trim(formula.of(env(x)));
  const place = Q(low).add(Q(high).sub(low).mul(t.pick(3, 9997)).div(10000)).round(t.one([0, 2, 4]), "down").max(low), exact = t.chance(10) ? Q(0) : f(place), goal = exact.round(t.one([2, 6, 10])), given = { formula: formula.text, goal, find: "u", low, high };
  const others = [["a", a], ["b", b]].filter(([name]) => new RegExp(`\\b${name}\\b`).test(formula.text)).map(([name, value]) => ({ name, value: value.text() }));
  if (others.length) given.others = others;
  const from = f(low).sub(goal).sign, to = f(high).sub(goal).sign;
  if (from === to) { t.refuses("goal_seek", given); continue; }
  const right = from === 0 ? Q(low) : to === 0 ? Q(high) : R.zero((x) => f(x).sub(goal), low, high, 90);
  const reply = t.check("goal_seek", given, { value: right, within: FINE });
  if (reply) { // put into the formula it gives the goal: as near as 10^-13 of a step of the input allows
    const x = Q(reply.value), slope = f(x.add("0.000001")).sub(f(x)).mul(1000000).abs();
    t.holds("goal_seek", given, f(x).sub(goal).abs().cmp(slope.add(1).mul(x.abs().add(1)).mul(FINE)) <= 0, `with ${reply.value} the formula gives ${f(x)}, and not ${goal}`);
  }
}

// Values between points ------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const places = [...new Set(t.list(1, 12, () => Q(t.decimal(-50, 50, t.pick(0, 2))).text()))], rule = t.one(["line", "log"]), values = places.map(() => (rule === "log" ? Q(t.decimal("0.01", 20, 2)).max("0.01").text() : t.decimal(-500, 500, 2)));
  const q = places.map((v) => Q(v)), at = Q(t.chance(25) ? t.one(places) : t.decimal(-55, 55, 2)), given = maybe({ x: asList(places), y: asList(values), at }, "rule", rule, "line");
  // The nearest known place on each side, by looking at all of them.
  let left = -1, right = -1;
  q.forEach((v, j) => { if (v.cmp(at) <= 0 && (left < 0 || v.gt(q[left]))) left = j; if (v.cmp(at) >= 0 && (right < 0 || v.lt(q[right]))) right = j; });
  if (left < 0 || right < 0) { t.refuses("interpolate", given); continue; }
  const y1 = Q(values[left]), y2 = Q(values[right]), part = left === right ? Q(0) : at.sub(q[left]).div(q[right].sub(q[left]));
  t.check("interpolate", given, { value: rule === "line" ? y1.mul(Q(1).sub(part)).add(y2.mul(part)) : part.sign ? R.exp(R.ln(y1).mul(Q(1).sub(part)).add(R.ln(y2).mul(part))) : y1, within: FINE });
}

// Series ---------------------------------------------------------------------------------------------------------------------------------------------
/** To a whole power, with 100 digits: beyond that a long fraction is cut. */
function power(x, n) {
  const cut = (f) => { const long = f.bottom.toString(2).length - 360; if (long <= 0) return f; return Q(f.top >> BigInt(long), f.bottom >> BigInt(long)); };
  let all = Q(1);
  for (let square = Q(x); n > 0; n = Math.floor(n / 2), square = cut(square.mul(square))) if (n % 2) all = cut(all.mul(square));
  return all;
}
for (let i = 0; i < 220; i++) {
  const rule = t.one(["add", "multiply"]), first = t.decimal(-1000, 1000, 2), long = t.chance(20), by = rule === "add" ? t.decimal(-50, 50, 2) : t.one(["1", "-1", "0", "1.05", "0.5", "-0.5", t.decimal("0.9", "1.1", 3), ...(long ? ["1.0001", "0.9999"] : [t.decimal(-3, 3, 1)])]);
  const count = long ? t.pick(1000, rule === "add" ? 1000000 : 20000) : t.pick(1, 40), given = { first, rule, by };
  if (rule === "multiply" && t.chance(20)) {
    if (Q(by).abs().lt(1)) t.check("series_sum", given, { value: Q(first).div(Q(1).sub(by)) }); else t.refuses("series_sum", given);
    continue;
  }
  given.count = count;
  let total = Q(0), last = Q(first);
  if (count <= 40) for (let k = 0, x = Q(first); k < count; k++) { total = total.add(x); last = x; x = rule === "add" ? x.add(by) : x.mul(by); } // added up one by one
  else if (rule === "add") { last = Q(first).add(Q(by).mul(count - 1)); total = Q(first).add(last).mul(count).div(2); }
  else { last = Q(first).mul(power(by, count - 1)); total = Q(by).eq(1) ? Q(first).mul(count) : Q(first).sub(last.mul(by)).div(Q(1).sub(by)); }
  if (last.abs().gt("10000000000000000") || total.abs().gt("10000000000000000")) continue;
  t.table("series_sum", given, { value: total, steps: { "last number": last }, within: LOOSE });
}

// Matrices ------------------------------------------------------------------------------------------------------------------------------------------------
const asMatrix = (rows) => rows.map((r) => r.join(t.chance(90) ? " " : "  ")).join(t.one([";", "; "]));
const matrix = (rows, columns, places = t.pick(0, 2), wide = t.one([5, 20, 1000])) => Array.from({ length: rows }, () => Array.from({ length: columns }, () => Q(t.decimal(-wide, wide, places)).text()));
/** The line with the determinant, or none when it needs more than 28 digits. */
const determined = (d) => (d.abs().gt(Q(2).pow(96)) ? { none: ["determinant"] } : { steps: { determinant: d } });
const heads = (n) => ["row", ...Array.from({ length: n }, (_, j) => String(j + 1))];
const product = (a, b) => a.map((r) => b[0].map((_, j) => sum(r.map((x, k) => Q(x).mul(b[k][j])))));
for (let i = 0; i < 150; i++) {
  const n = t.pick(1, t.chance(10) ? 10 : 5), rows = matrix(n, n);
  if (t.chance(10) && n > 1) rows[n - 1] = rows[0].map((x, j) => Q(x).mul(2).add(n > 2 ? rows[1][j] : 0).text()); // one row is made of others
  if (t.chance(15) && n > 1) rows[0][0] = "0"; // the first number in front is no good to begin with
  const right = Array.from({ length: n }, () => t.decimal(-100, 100, 1)), d = determinant(rows), given = { matrix: asMatrix(rows), right: asList(right) };
  const identity = rows.map((_, a) => rows.map((_, b) => Q(a === b ? 1 : 0)));
  if (d.sign === 0) { t.refuses("solve_equations", given); t.refuses("matrix_inverse", { matrix: given.matrix }, /determinant/); }
  else {
    const found = solve(rows, right.map((x) => [x])), inverse = solve(rows, identity), size = inverse.flat().reduce((a, x) => a.max(x.abs()), Q(1));
    const within = Q(LOOSE).mul(size).min("0.0000001");
    const reply = t.table("solve_equations", given, { within, tables: { Solution: { columns: ["unknown", "value"], rows: found.map(([x], j) => [Q(j + 1), x]) } } });
    if (reply) { // each equation with the numbers of the reply
      const x = reply.answer.tables[0].rows.map((r) => [Q(String(r[1]).replace(/,/g, ""))]), back = product(rows, x);
      t.holds("solve_equations", given, back.every(([v], j) => close(v, right[j], Q("0.0000000001").mul(size))), `put into the equations the solution gives ${back.join(", ")}`);
    }
    const turn = t.table("matrix_inverse", { matrix: given.matrix }, { within, ...determined(d), tables: { Inverse: { columns: heads(n), rows: inverse.map((r, j) => [Q(j + 1), ...r]) } } });
    if (turn) {
      const back = product(rows, turn.answer.tables.find((x) => x.name === "Inverse").rows.map((r) => r.slice(1).map((x) => String(x).replace(/,/g, ""))));
      t.holds("matrix_inverse", given, back.every((r, a) => r.every((v, b) => close(v, a === b ? 1 : 0, Q("0.0000000001").mul(size)))), "the matrix times its inverse is not 1 on the diagonal and 0 beside it");
    }
  }
  const p = t.pick(1, 6), q = t.pick(1, 6), r = t.pick(1, 6), a = matrix(p, q), b = matrix(q, r);
  t.table("matrix_product", { a: asMatrix(a), b: asMatrix(b) }, { exact: true, tables: { Product: { columns: heads(r), rows: product(a, b).map((x, j) => [Q(j + 1), ...x]) } } });
}
// The determinant of these has 30 digits and more, and the solution only a few.
for (const [n, size] of [[10, "1000"], [6, "1000000"], [15, "100"]]) {
  const rows = Array.from({ length: n }, (_, a) => Array.from({ length: n }, (_, b) => (a === b ? size : a + 1 === b ? "1" : "0"))), right = rows.map((_, a) => String(a + 1));
  t.table("solve_equations", { matrix: asMatrix(rows), right: right.join(" ") }, { within: LOOSE, tables: { Solution: { columns: ["unknown", "value"], rows: solve(rows, right.map((x) => [x])).map(([x], j) => [Q(j + 1), x]) } } });
}
{ // 20 rows and columns are allowed, 21 not
  const big = Array.from({ length: 20 }, (_, a) => Array.from({ length: 20 }, (_, b) => String(((a * 7 + b * b * 3 + a * b) % 11) - 4 + (a === b ? 30 : 0)))), right = big.map((_, a) => String(a - 7));
  const inverse = solve(big, big.map((_, a) => big.map((_, b) => Q(a === b ? 1 : 0))));
  t.table("matrix_inverse", { matrix: asMatrix(big) }, { within: LOOSE, ...determined(determinant(big)), tables: { Inverse: { columns: heads(20), rows: inverse.map((r, j) => [Q(j + 1), ...r]) } } });
  t.table("solve_equations", { matrix: asMatrix(big), right: right.join(" ") }, { within: LOOSE, tables: { Solution: { columns: ["unknown", "value"], rows: solve(big, right.map((x) => [x])).map(([x], j) => [Q(j + 1), x]) } } });
  t.table("matrix_product", { a: asMatrix(big), b: asMatrix(big) }, { exact: true, tables: { Product: { columns: heads(20), rows: product(big, big).map((x, j) => [Q(j + 1), ...x]) } } });
  const wide = Array.from({ length: 21 }, (_, a) => Array.from({ length: 21 }, (_, b) => (a === b ? 1 : 0)).join(" ")).join(";");
  t.refuses("matrix_inverse", { matrix: wide }, /20/);
  t.refuses("matrix_product", { a: wide, b: wide }, /20/);
}

// Sharing out -------------------------------------------------------------------------------------------------------------------------------------------------
/** The parts by the rule of the largest remainder, in whole units. */
function shares(amount, weights, places) {
  const unit = Q(10).pow(places), size = Q(amount).abs(), all = sum(weights), exact = weights.map((w) => size.mul(w).div(all)), cut = exact.map((x) => x.mul(unit).floor()), lost = exact.map((x, j) => x.mul(unit).sub(cut[j]));
  let left = size.mul(unit).sub(sum(cut)).toNumber();
  for (; left > 0; left--) { let best = 0; lost.forEach((x, j) => { if (x.gt(lost[best])) best = j; }); cut[best] = cut[best].add(1); lost[best] = Q(-1); }
  const sign = Q(amount).sign < 0 ? -1 : 1;
  return [exact.map((x) => x.mul(sign)), cut.map((x) => x.div(unit).mul(sign))];
}
for (let i = 0; i < 260; i++) {
  const places = t.one([2, 2, 0, 1, 3, 10, t.pick(0, 10)]), small = t.chance(40), n = t.chance(5) ? 200 : t.pick(1, 9);
  const amount = (t.chance(20) ? "-" : "") + Q(small ? Q(t.pick(0, 40)).div(Q(10).pow(places)) : t.decimal(0, t.one([100, 1e6, 1e9]), places)).text(places);
  // Small whole weights give many equal losses, where the first one comes first.
  const weights = Array.from({ length: n }, () => (small ? String(t.pick(0, 5)) : t.one([t.decimal(0, 100, 2), "1", String(t.pick(1, 1e6))])));
  if (weights.every((w) => Q(w).sign === 0)) weights[0] = "1";
  const [exact, rounded] = shares(amount, weights, places), rows = [...exact.map((x, j) => [Q(j + 1), x, rounded[j]]), ["total", Q(amount), Q(amount)]], tables_ = { Parts: { columns: ["part", "exact", "rounded"], rows } };
  const ratio = t.chance(40) && n > 1, name = ratio ? "share_in_ratio" : "split_rounded", given = maybe(ratio ? { amount, ratio: weights.join(t.one([":", ":", " : "])) } : { amount, weights: asList(weights) }, "places", places, 2);
  const reply = t.table(name, given, { within: FINE, tables: tables_ });
  if (reply) {
    const parts = reply.answer.tables[0].rows.slice(0, -1).map((r) => [Q(String(r[1]).replace(/,/g, "")), Q(String(r[2]).replace(/,/g, ""))]), unit = Q(1).div(Q(10).pow(places));
    t.holds(name, given, sum(parts.map((p) => p[1])).eq(amount), `the parts add up to ${sum(parts.map((p) => p[1]))}`);
    t.holds(name, given, parts.every(([a, b], j) => b.sub(exact[j]).abs().lt(unit) && a.sub(exact[j]).abs().lt(FINE)), "a part is a whole unit away from its share");
    if (!ratio && n > 1) { const other = t.table("share_in_ratio", { amount, ratio: weights.join(":"), places }, { within: FINE, tables: tables_ }); void other; }
  }
}

// Amounts in words -----------------------------------------------------------------------------------------------------------------------------------------------
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const SCALES = { indian: { hundred: 100n, thousand: 1000n, lakh: 100000n, crore: 10000000n }, international: { hundred: 100n, thousand: 1000n, million: 10n ** 6n, billion: 10n ** 9n, trillion: 10n ** 12n, quadrillion: 10n ** 15n } };
/** Reads words as a number: what stands before a larger word is multiplied with it, and what comes after is added. */
function read(words, scales) {
  let largest = null;
  for (const [j, w] of words.entries()) if (w in scales && (largest === null || scales[w] >= scales[words[largest]])) largest = j; // the last one of the largest
  if (largest !== null) return read(words.slice(0, largest), scales) * scales[words[largest]] + (words.length > largest + 1 ? read(words.slice(largest + 1), scales) : 0n);
  let n = 0n;
  if (!words.length || words.length > 1) throw new Error(`I can't read "${words.join(" ")}"`);
  for (const w of words[0].split("-")) { const a = ONES.indexOf(w), b = TENS.indexOf(w); if (a < 0 && b < 2) throw new Error(`"${w}" is no number`); n += BigInt(a >= 0 ? a : b * 10); }
  return n;
}
/** Writes a whole number, with the words of this proof. */
function write(n, system, and) {
  const two = (x) => (x < 20 ? ONES[x] : TENS[Math.floor(x / 10)] + (x % 10 ? `-${ONES[x % 10]}` : ""));
  const three = (x, more) => { const h = Math.floor(x / 100), r = x % 100, out = h ? [ONES[h], "hundred"] : []; if (r) { if (and && (h || more)) out.push("and"); out.push(two(r)); } return out; };
  if (n === 0n) return ["zero"];
  const out = [];
  if (system === "indian") {
    if (n >= 10000000n) { out.push(...write(n / 10000000n, system, and), "crore"); n %= 10000000n; }
    for (const [name, size] of [["lakh", 100000n], ["thousand", 1000n]]) if (n >= size) { out.push(two(Number(n / size)), name); n %= size; }
  } else for (const name of ["quadrillion", "trillion", "billion", "million", "thousand"]) { const size = SCALES.international[name]; if (n >= size) { out.push(...three(Number(n / size), false), name); n %= size; } }
  out.push(...three(Number(n), out.length > 0));
  return out;
}
const MONEY = [["rupee/rupees", "paisa/paise", 2], ["dollar/dollars", "cent/cents", 2], ["dinar/dinars", "fils", 3], ["yen", undefined, 0], ["euro/euros", "cent/cents", 2], ["pound/pounds", "penny/pence", 2]];
const wordsOf = (reply) => reply.value ?? reply.text.trim();
for (let i = 0; i < 400; i++) {
  const [currency, small, places] = t.one(MONEY), system = t.one(["indian", "international"]), and = t.chance(40), digits = t.pick(1, 18);
  let large = BigInt(Array.from({ length: digits }, (_, j) => (j === 0 ? t.pick(0, 9) : t.chance(35) ? 0 : t.pick(0, 9))).join("")), part = places ? t.pick(0, t.chance(50) ? 0 : 10 ** places - 1) : 0;
  if (t.chance(10)) large = BigInt(t.pick(0, 1)); if (t.chance(5)) part = Math.min(1, places);
  const minus = t.chance(15) && (large > 0n || part > 0), amount = `${minus ? "-" : ""}${large}${part ? `.${String(part).padStart(places, "0")}` : t.chance(30) && places ? `.${"0".repeat(places)}` : ""}`;
  const given = { amount, system, currency }; maybe(maybe(given, "places", places, 2), "and", and ? "yes" : "no", "no");
  if (small && (part || t.chance(60))) given.small = small;
  const reply = t.check("amount_in_words", given, {});
  if (!reply) continue;
  const words = wordsOf(reply), unit = (names, n) => { const [one, many = one] = names.split("/"); return n === 1n ? one : many; };
  // Written here: the same words must come out.
  const pieces = [];
  if (large || !part) pieces.push([...write(large, system, and), unit(currency, large)].join(" "));
  if (part) pieces.push([...write(BigInt(part), system, and), unit(small, BigInt(part))].join(" "));
  const text = `${minus ? "minus " : ""}${pieces.join(" and ")}`, want = text[0].toUpperCase() + text.slice(1);
  t.holds("amount_in_words", given, words === want, `it says "${words}", and not "${want}"`);
  // Read here: the same number must come out.
  const units = { large: currency.split("/"), small: (small ?? "").split("/") };
  let rest = words.toLowerCase().replace(/^minus /, ""), total = 0n, found = true;
  for (const [names, times] of [[units.large, 10n ** BigInt(places)], [units.small, 1n]]) {
    const m = new RegExp(`^(?:and )?(.*?) (?:${names.join("|")})(?: |$)`).exec(rest);
    if (!m || !names[0]) continue;
    try { total += read(m[1].split(" ").filter((w) => w !== "and"), SCALES[system]) * times; } catch { found = false; }
    rest = rest.slice(m[0].length);
  }
  t.holds("amount_in_words", given, found && rest === "" && total === large * 10n ** BigInt(places) + BigInt(part) && /^minus /i.test(words) === minus, `"${words}" is read as ${total} small units`);
}

// What must hold, and known numbers ------------------------------------------------------------------------------------------------------------------------------------
t.check("simulate", { formula: "a / 3 x 3", inputs: [{ name: "a", kind: "whole", first: "4", second: "4" }], runs: 20, seed: 1, limit: "4" }, { value: Q(4), test: (r) => (r.answer.tables[0].rows.find((x) => x[0] === "chance below the limit")[1] === "0" ? "" : "4 / 3 x 3 counts as below 4") });
for (const [formula, right] of [["-2^2", "-4"], ["2 - 3 - 4", "-5"], ["100 / 5 / 2", "10"], ["2 + 3 x 4", "14"], ["2*3^2", "18"], ["(2 + 3) * 4", "20"], ["2^(-1)", "0.5"], ["8 / 2 x 4", "16"], ["4^0.5", "2"], ["(-2)^3", "-8"], ["-3 + 5", "2"], ["2^0", "1"], ["(-2)^2", "4"], ["((7))", "7"]]) {
  t.check("simulate", { formula: `${formula} + 0 x k`, inputs: [{ name: "k", kind: "fixed", first: "1" }], runs: 2, seed: 1 }, { value: Q(right) });
  t.check("goal_seek", { formula: `k + (${formula})`, goal: "10", find: "k", low: "-100", high: "100" }, { value: Q(10).sub(right) });
}
for (const [amount, system, currency, small, more, right] of [
  ["123456.78", "indian", "rupee/rupees", "paisa/paise", {}, "One lakh twenty-three thousand four hundred fifty-six rupees and seventy-eight paise"],
  ["1", "indian", "rupee/rupees", "paisa/paise", {}, "One rupee"], ["0", "indian", "rupee/rupees", undefined, {}, "Zero rupees"], ["0.01", "indian", "rupee/rupees", "paisa/paise", {}, "One paisa"],
  ["1000000000000", "indian", "rupee/rupees", undefined, {}, "One lakh crore rupees"], ["105", "international", "dollar/dollars", undefined, { and: "yes" }, "One hundred and five dollars"],
  ["2005", "international", "dollar/dollars", undefined, { and: "yes" }, "Two thousand and five dollars"], ["-1.5", "international", "dollar/dollars", "cent/cents", {}, "Minus one dollar and fifty cents"],
  ["1.005", "international", "dinar/dinars", "fils", { places: 3 }, "One dinar and five fils"], ["1000000", "international", "dollar/dollars", undefined, {}, "One million dollars"], ["10000000", "indian", "rupee/rupees", undefined, {}, "One crore rupees"],
]) {
  const given = { amount, system, currency, small, ...more }, reply = t.check("amount_in_words", given, {});
  if (reply) t.holds("amount_in_words", given, wordsOf(reply) === right, `it says "${wordsOf(reply)}", and not "${right}"`);
}
// Help of Excel, MINVERSE and MDETERM: 4 -1;2 0 has the inverse 0 0.5;-1 2, and 1 3 8 5;1 3 6 1;1 1 1 0;7 3 10 2 the determinant 88.
t.table("matrix_inverse", { matrix: "4 -1;2 0" }, { steps: { determinant: Q(2) }, tables: { Inverse: { columns: heads(2), rows: [[Q(1), Q(0), Q("0.5")], [Q(2), Q(-1), Q(2)]] } } });
t.table("matrix_inverse", { matrix: "1 3 8 5;1 3 6 1;1 1 1 0;7 3 10 2" }, { steps: { determinant: Q(88) } });
// Help of Excel, MMULT: 1 3;7 2 times 2 0;0 2 is 2 6;14 4.
t.table("matrix_product", { a: "1 3;7 2", b: "2 0;0 2" }, { tables: { Product: { columns: heads(2), rows: [[Q(1), Q(2), Q(6)], [Q(2), Q(14), Q(4)]] } } });
// The sum from 1 to 100, and half and half again.
t.check("series_sum", { first: "1", rule: "add", by: "1", count: "100" }, { value: Q(5050) });
t.check("series_sum", { first: "1", rule: "multiply", by: "0.5" }, { value: Q(2) });

// The edges and the refusals ------------------------------------------------------------------------------------------------------------------------------------------------
for (const count of ["0", "10001", "-1", "2.5"]) t.refuses("random_numbers", { count, seed: 1 }, /count|from 1 to 10000/);
for (const seed of ["-1", "1000000001", "1.5"]) { t.refuses("random_numbers", { count: 3, seed }, /seed/); t.refuses("bootstrap", { values: "1 2 3", runs: 5, seed }, /seed/); t.refuses("simulate", { formula: "a", inputs: [{ name: "a", kind: "uniform", first: "1", second: "2" }], runs: 5, seed }, /seed/); }
t.refuses("random_numbers", { count: 3 }, /seed/);
t.refuses("random_numbers", { count: 3, seed: 1, low: "5", high: "4" }, /high|low/);
t.refuses("random_numbers", { count: 3, seed: 1, kind: "normal", deviation: "-1" }, /deviation/);
const one = (more, formula = "a") => ({ formula, inputs: [{ name: "a", kind: "uniform", first: "1", second: "2", ...more }], runs: 5, seed: 1 });
t.refuses("simulate", one({}, "a + b"), /b/);
t.refuses("simulate", one({}, "a +"));
t.refuses("simulate", one({}, "(a"));
t.refuses("simulate", one({}, "a)"));
t.refuses("simulate", one({}, ""));
t.refuses("simulate", one({}, "a a"));
t.refuses("simulate", one({}, "2 a"));
t.refuses("simulate", one({}, "a ^ 2 ^ 3"), /two ways/);
t.refuses("simulate", one({}, "1 / (a - a)"), /0/);
t.refuses("simulate", one({}, "(0 - a) ^ 0.5"), /above 0/);
t.refuses("simulate", one({}, "a ^ 2000"));
t.refuses("simulate", one({}, "a $ 2"));
t.refuses("simulate", one({}, "1,000 x a"));
t.refuses("simulate", one({ name: "x" }, "x + 1"), /x/);
t.refuses("simulate", one({ name: "2a" }, "1"));
t.refuses("simulate", one({ second: "0.5" }));
t.refuses("simulate", one({ second: undefined }), /second|highest/);
t.refuses("simulate", one({ kind: "fixed", first: undefined, second: undefined }), /first|number/);
t.refuses("simulate", one({ kind: "normal", second: "-1" }), /deviation|second/);
t.refuses("simulate", one({ kind: "whole", first: "1.5", second: "3" }), /whole/);
t.refuses("simulate", one({ kind: "triangular", second: "5", third: "4" }));
t.refuses("simulate", one({ kind: "triangular", second: "0", third: "4" }));
t.refuses("simulate", one({ kind: "data", first: undefined, second: undefined }), /data/);
t.refuses("simulate", one({ kind: "round" }), /kind/);
t.refuses("simulate", { ...one({}), inputs: [one({}).inputs[0], one({}).inputs[0]] }, /a/); // the same name twice
t.refuses("simulate", { ...one({}), inputs: Array.from({ length: 21 }, (_, j) => ({ name: `n${j}`, kind: "fixed", first: "1" })), formula: "n1" }, /20/);
for (const runs of ["1", "0", "100001"]) { t.refuses("simulate", { ...one({}), runs }, /runs/); t.refuses("bootstrap", { values: "1 2 3", runs, seed: 1 }, /runs/); }
for (const groups of ["0", "101"]) t.refuses("simulate", { ...one({}), groups }, /groups/);
t.refuses("bootstrap", { values: "1", runs: 5, seed: 1 }, /2|two/);
for (const confidence of ["0", "100"]) t.refuses("bootstrap", { values: "1 2 3", runs: 5, seed: 1, confidence }, /confidence/);
t.refuses("bootstrap", { values: Array(1000).fill(1).map((_, j) => j).join(" "), runs: 5001, seed: 1 }, /5,?000,?000/);
const seek = (formula, goal, low, high, more = {}) => ({ formula, goal, find: "u", low, high, ...more });
t.refuses("goal_seek", seek("u ^ 2", "4", "-10", "10"), /several|more than|times|once/); // at -2 and at 2
t.refuses("goal_seek", seek("u ^ 2", "-1", "-10", "10")); // nowhere
t.refuses("goal_seek", seek("u + 1", "100", "0", "10"));
t.refuses("goal_seek", seek("u + 1", "5", "10", "0"), /low|high/);
t.refuses("goal_seek", seek("v + 1", "5", "0", "10"), /u|v/);
t.refuses("goal_seek", seek("u + v", "5", "0", "10"), /v/);
t.refuses("goal_seek", seek("u + 1", "5", "0", "10", { others: [{ name: "u", value: "2" }] }), /u/);
t.refuses("goal_seek", seek("5", "5", "0", "10"));
t.check("goal_seek", seek("(u - 5.01) ^ 3", "0", "0", "10"), { value: Q("5.01"), within: "0.00000001" }); // flat where it is 0
t.check("goal_seek", seek("u x 2", "0", "0", "10"), { value: Q(0) }); // at the lower end
t.check("goal_seek", seek("u x 2", "20", "0", "10"), { value: Q(10) }); // at the upper end
t.check("goal_seek", seek("u x 2", "10", "0", "10"), { value: Q(5) }); // on one of the 200 places
t.refuses("interpolate", { x: "1 2 2", y: "1 2 3", at: "2" }, /twice/);
t.refuses("interpolate", { x: "1 2", y: "1 2 3", at: "2" });
t.refuses("interpolate", { x: "1 2", y: "1 2", at: "2.01" }, /2/);
t.refuses("interpolate", { x: "1 2", y: "1 2", at: "0.99" }, /1/);
t.refuses("interpolate", { x: "1 2", y: "0 2", at: "1.5", rule: "log" }, /above 0/);
t.refuses("interpolate", { x: "", y: "", at: "1" });
for (const count of ["0", "-1", "1000001", "1.5"]) t.refuses("series_sum", { first: "1", rule: "add", by: "1", count }, /count|from 1 to 1000000/);
t.refuses("series_sum", { first: "1", rule: "add", by: "1" }, /count|end/);
for (const by of ["1", "-1", "1.1", "-2"]) t.refuses("series_sum", { first: "1", rule: "multiply", by });
t.refuses("series_sum", { first: "1", rule: "multiply", by: "2", count: "1000000" }); // a number with 301030 digits
t.refuses("solve_equations", { matrix: "1 2;2 4", right: "3 6" }); // more than one solution
t.refuses("solve_equations", { matrix: "1 2;2 4", right: "3 7" }); // no solution
t.refuses("solve_equations", { matrix: "1 2;2 3", right: "3" });
t.refuses("solve_equations", { matrix: "1 2 3;2 3 4", right: "3 1" });
t.refuses("solve_equations", { matrix: "1 2;2", right: "3 1" });
t.refuses("matrix_inverse", { matrix: "1 2 3;4 5 6" });
t.refuses("matrix_inverse", { matrix: "0" }, /determinant/);
t.refuses("matrix_inverse", { matrix: "" });
t.refuses("matrix_product", { a: "1 2;3 4", b: "1 2 3" });
t.refuses("matrix_product", { a: "1 2;3", b: "1 2;3 4" });
t.refuses("matrix_product", { a: "1 b", b: "1;2" }, /b/);
for (const name of ["split_rounded", "share_in_ratio"]) {
  const by = (list) => (name === "split_rounded" ? { weights: list.join(" ") } : { ratio: list.join(":") });
  t.refuses(name, { amount: "100.001", ...by([1, 1]) }, /place|decimal/);
  t.refuses(name, { amount: "100", ...by([1, -1]) }, /less than 0/);
  t.refuses(name, { amount: "100", ...by([0, 0]) }, /0/);
  t.refuses(name, { amount: "100", ...by([1, 1]), places: "-1" }, /places/);
  t.refuses(name, { amount: "100", ...by([1, 1]), places: "11" }, /10 decimals/);
}
t.refuses("split_rounded", { amount: "100", weights: "" });
t.refuses("split_rounded", { amount: "100", weights: Array(1001).fill(1).join(" ") }, /1,?000/);
t.refuses("share_in_ratio", { amount: "100", ratio: "" });
t.refuses("share_in_ratio", { amount: "100", ratio: "3:a" }, /a/);
const say = (amount, more = {}) => ({ amount, system: "indian", currency: "rupee/rupees", ...more });
t.refuses("amount_in_words", say("1.50"), /small/);
t.refuses("amount_in_words", say("1.505", { small: "paisa/paise" }), /place|decimal/);
t.refuses("amount_in_words", say("1.5", { places: 0, small: "paisa/paise" }), /place|decimal/);
t.refuses("amount_in_words", say("1000000000000000000"), /18|large|below/);
t.refuses("amount_in_words", say("abc"), /abc/);
t.refuses("amount_in_words", { amount: "1", currency: "rupee" }, /system/);
t.refuses("amount_in_words", { amount: "1", system: "indian" }, /currency/);

t.described("Tools underneath");

t.end();
