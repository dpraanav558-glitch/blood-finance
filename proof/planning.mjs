// Claim: the best plan under limits, games between two players, waiting lines, decisions with and without chances, the worth of
// knowing in advance, and the search for the best point give what their descriptions say. Transport, tasks for people and
// networks are in networks.mjs.
//
// How the right values are worked out:
//   linear_plan        the plan in the reply must keep all limits. The best result comes from plan_tools.mjs, where every answer
//                      carries its proof (prices of the limits with the same sum). The price of one more is the result with the
//                      amount moved by 10^-30, up and down. Whole numbers: all of them are tried.
//   game_value         with my mix no column may give less than the value, and with that of the other one no row more
//   waiting_line       the chances of 0, 1, 2 ... people are added up, state by state, with 90 decimals
//   decisions          every rule on the plain table; the test by the chances of all pairs of case and signal
//   find_best_point    formulas whose best place is known from algebra, and 1001 places of its own
//
//   node proof/planning.mjs [seed] [--spoil]
import { Q, R, ask, sum } from "./kit.mjs";
import { examples } from "./rounding.mjs";
import { project, coin } from "./project_tools.mjs";
import { best, onlyOne } from "./plan_tools.mjs";

const t = project("planning");
const N = (n) => Q(n), HUNDRED = Q(100), ONE_MORE = Q(1n, 10n ** 30n);
const plain = (x) => Q(String(x).replace(/,/g, ""));
const table = (reply, name) => reply.answer.tables.find((x) => x.name === name);
const close = (a, b, size = 1) => Q(a).sub(b).abs().cmp(Q(b).abs().max(size).div(10n ** 13n)) <= 0;

// The best plan under limits ---------------------------------------------------------------------------------------------------
const WORDS = { most: "at most", least: "at least", equal: "exactly" };
function limitsFor(n, m, kind) {
  const c = Array.from({ length: n }, () => t.one({ mix: [String(t.pick(1, 20)), t.decimal(0, 50)], diet: [String(t.pick(1, 20)), t.decimal(0.1, 9)], any: [String(t.pick(-9, 15)), "0", t.decimal(-5, 20)] }[kind]));
  const limits = Array.from({ length: m }, (_, i) => {
    const sign = kind === "mix" ? "most" : kind === "diet" ? "least" : t.one(["most", "most", "least", "equal"]);
    const a = Array.from({ length: n }, () => (kind === "any" ? t.one(["0", String(t.pick(-3, 9)), String(t.pick(1, 6)), t.decimal(0, 5)]) : t.one(["0", String(t.pick(1, 9)), String(t.pick(1, 9)), t.decimal(0, 9)])));
    return { name: `L${i + 1}`, a, sign, b: t.one([String(t.pick(1, 12) * 10), String(t.pick(0, 100)), t.decimal(0, 1000), ...(kind === "any" ? ["0", String(-t.pick(0, 9))] : [])]) };
  });
  return { c, limits, goal: kind === "mix" ? "highest" : kind === "diet" ? "lowest" : t.one(["highest", "lowest"]) };
}
const planAsked = ({ c, limits, goal, whole = [] }) => ({
  things: t.rows(["name", "gives", "whole"], c.map((x, j) => ({ name: `T${j + 1}`, gives: x, whole: whole[j] ? "yes" : t.chance(20) ? "no" : undefined }))),
  limits: t.rows(["name", "uses", "sign", "amount"], limits.map((l) => ({ name: l.name, uses: l.a.join(" "), sign: l.sign, amount: l.b }))), ...t.maybe("goal", goal, "highest") });
/** What the plan of a reply must be, whichever of the best plans it is. */
const planFault = (p, value, { x, prices, single }) => (reply) => {
  const plan = table(reply, "Plan").rows, limits = table(reply, "Limits").rows, n = p.c.length;
  if (plan.length !== n + 1 || limits.length !== p.limits.length || plan[n][0] !== "total" || !close(plan[n][3], value)) return "the tables have other rows, or another total";
  const got = plan.slice(0, n).map((r) => plain(r[1])), big = got.reduce((a, b) => a.max(b), Q(1));
  for (const [j, r] of plan.slice(0, n).entries()) {
    if (r[0] !== `T${j + 1}` || !plain(r[2]).eq(p.c[j]) || !close(r[3], got[j].mul(p.c[j]), big)) return `the row of ${r[0]} does not fit`;
    if (got[j].sign < 0 || (p.whole?.[j] && got[j].bottom !== 1n)) return `${r[0]} is ${r[1]}`;
    if (x && !close(r[1], x[j])) return `there is one best plan, and ${r[0]} is ${x[j]} in it, not ${r[1]}`;
  }
  if (!close(sum(got.map((v, j) => v.mul(p.c[j]))), value, big.mul(100))) return "the plan does not bring the best result";
  for (const [i, l] of p.limits.entries()) {
    const r = limits[i], used = sum(l.a.map((v, j) => got[j].mul(v))), room = Q(l.b).sub(used), hair = big.mul(1000).div(10n ** 13n).max(Q(l.b).abs().div(10n ** 13n));
    if (r[0] !== l.name || r[2] !== WORDS[l.sign] || !plain(r[3]).eq(l.b) || plain(r[1]).sub(used).abs().gt(hair) || plain(r[4]).sub(room.abs()).abs().gt(hair) || plain(r[4]).sign < 0) return `the row of ${l.name} does not fit: ${r.join(" | ")}; used is ${used}`;
    if ((l.sign !== "least" && room.lt(hair.neg())) || (l.sign !== "most" && room.gt(hair))) return `${l.name} is not kept: ${used}`;
    if (prices) { if (prices[i] === null ? r[5] : !r[5] || !close(r[5], prices[i])) return `one more of ${l.name} is worth ${r[5]}, not ${prices[i] ?? "empty"}`; }
  }
  const note = reply.answer.steps.at(-1).note;
  if (single !== undefined && !(single ? /no other plan/ : /another plan is just as good/).test(note)) return `there is ${single ? "one best plan" : "another plan as good"}, and the note says: ${note}`;
  return "";
};
/** The names of limits that are against each other must really be so. */
function refusedPlan(p, kind) {
  const inputs = planAsked(p); t.refuses("linear_plan", inputs, kind === "none" ? /no solution/ : kind === "endless" ? /no limit/ : /no solution|no limit/);
  const said = /against each other[^:]*: (.*)$/.exec(ask("linear_plan", inputs).error ?? "")?.[1];
  if (kind === "none" && !p.whole?.some((x) => x)) { const names = (said ?? "").split(/, | and /).map((x) => x.trim()), part = p.limits.filter((l) => names.includes(l.name)); t.holds("linear_plan", inputs, part.length > 0 && best(p.c, part).kind === "none", `these limits are not against each other: ${said}`); }
}
const pricesOf = (p, value) => p.limits.map((_, i) => {
  const moved = (by) => best(p.c, p.limits.map((l, k) => (k === i ? { ...l, b: Q(l.b).add(by) } : l)), p.goal), up = moved(ONE_MORE), down = moved(ONE_MORE.neg());
  if (up.kind !== "best" || down.kind !== "best") return null;
  const a = up.value.sub(value).div(ONE_MORE), b = value.sub(down.value).div(ONE_MORE); return a.eq(b) ? a : null;
});
for (let n = 0; n < 260; n++) {
  const size = t.chance(3) ? [t.pick(8, 20), t.pick(8, 14)] : [t.pick(1, 5), t.pick(1, 5)], p = limitsFor(...size, t.one(["mix", "mix", "diet", "any", "any"])), found = best(p.c, p.limits, p.goal);
  if (found.kind !== "best") { refusedPlan(p, found.kind); continue; }
  const small = size[0] <= 5, single = small ? onlyOne(p.c, p.limits, found) : undefined;
  t.ask("linear_plan", planAsked(p), { value: found.value, steps: { "best result": found.value }, open: small ? ["Plan", "Limits"] : ["Plan"], more: planFault(p, found.value, { x: single ? found.x : undefined, single, prices: small ? pricesOf(p, found.value) : undefined }) });
}
/** All whole numbers are tried; what need not be whole is planned for each of them. */
function wholePlan(p) {
  const high = p.c.map((_, j) => (p.whole[j] ? best(p.c.map((_, k) => Q(k === j ? 1 : 0)), p.limits) : null)), loose = p.c.map((_, j) => j).filter((j) => !p.whole[j]);
  if (high.some((x) => x?.kind === "endless")) return null;
  let top = null, tries = 0;
  const walk = (j, fixed) => {
    if (tries > 4000) return;
    if (j === p.c.length) {
      tries += 1; const done = sum(fixed.map((v, k) => (v === null ? Q(0) : Q(p.c[k]).mul(v)))), rest = p.limits.map((l) => ({ ...l, a: loose.map((k) => l.a[k]), b: Q(l.b).sub(sum(fixed.map((v, k) => (v === null ? Q(0) : Q(l.a[k]).mul(v))))) }));
      const r = loose.length ? best(loose.map((k) => p.c[k]), rest, p.goal) : { kind: rest.every((l) => (l.sign === "most" ? l.b.sign >= 0 : l.sign === "least" ? l.b.sign <= 0 : l.b.sign === 0)) ? "best" : "none", value: Q(0) };
      if (r.kind === "endless") throw new Error("the proof itself is wrong: no limit");
      if (r.kind === "best") { const v = done.add(r.value); if (top === null || (p.goal === "highest" ? v.gt(top) : v.lt(top))) top = v; }
      return;
    }
    if (!p.whole[j]) return walk(j + 1, [...fixed, null]);
    for (let v = 0n; v <= high[j].value.floor().top; v++) walk(j + 1, [...fixed, v]);
  };
  walk(0, []);
  return tries > 4000 ? undefined : { top };
}
for (let n = 0, done = 0; done < 110 && n < 600; n++) {
  const p = limitsFor(t.pick(1, 4), t.pick(1, 4), t.one(["mix", "mix", "any"])); p.whole = p.c.map(() => t.chance(70)); if (!p.whole.some((x) => x)) p.whole[0] = true;
  p.limits = p.limits.map((l) => ({ ...l, b: Q(l.b).abs().gt(40) ? String(t.pick(5, 40)) : l.b }));
  if (t.chance(40)) p.limits.push({ name: "Cap", a: p.c.map(() => "1"), sign: "most", b: String(t.pick(2, 9)) });
  const loose = best(p.c, p.limits, p.goal); if (loose.kind !== "best") { refusedPlan(p, loose.kind === "none" ? "none" : "either"); done += 1; continue; }
  const r = wholePlan(p); if (!r) continue;
  done += 1;
  if (r.top === null) { refusedPlan(p, "none"); continue; }
  t.ask("linear_plan", planAsked(p), { value: r.top, open: ["Plan", "Limits"], more: planFault(p, r.top, { prices: p.limits.map(() => null) }) });
}
// Hillier and Lieberman, Wyndor Glass: 3 and 5, limits 4, 12, 18: 36, with the prices 0, 1.5 and 1
t.ask("linear_plan", { things: "Doors=3;Windows=5", limits: "One=1 0=most=4;Two=0 2=most=12;Three=3 2=most=18" }, { value: Q(36), tables: { Plan: { columns: ["thing", "amount", "gives", "result"], rows: [["Doors", Q(2), Q(3), Q(6)], ["Windows", Q(6), Q(5), Q(30)], ["total", null, null, Q(36)]] }, Limits: { columns: ["limit", "used", "sign", "amount", "left", "worth of one more"], rows: [["One", Q(2), "at most", Q(4), Q(2), Q(0)], ["Two", Q(12), "at most", Q(12), Q(0), Q("1.5")], ["Three", Q(18), "at most", Q(18), Q(0), Q(1)]] } } });
// Beale's plan, on which a simple rule goes round in a circle for ever: 0.05
t.ask("linear_plan", { things: "A=0.75;B=-150;C=0.02;D=-6", limits: "P=0.25 -60 -0.04 9=most=0;Q=0.5 -90 -0.02 3=most=0;R=0 0 1 0=most=1" }, { value: Q("0.05") });
for (const bad of [{ things: "" }, { limits: "" }, { things: "A=1;A=2" }, { things: "A=x;B=2" }, { limits: "L=1=most=5" }, { limits: "L=1 1 1=most=5" }, { limits: "L=1 1=under=5" }, { limits: "L=1 1=most=" }, { limits: "L=1 1=most=5;L=1 2=most=5" }, { goal: "middle" }, { things: "A=1000000000001;B=1" }, { things: "A=0.00000000001;B=1" }, { limits: "L=1 1=most=1000000000001" }, { things: Array.from({ length: 21 }, (_, i) => `T${i}=1`).join(";"), limits: `L=${Array(21).fill(1).join(" ")}=most=5` }, { limits: Array.from({ length: 21 }, (_, i) => `L${i}=1 1=most=5`).join(";") }]) t.refuses("linear_plan", { things: "A=1;B=2", limits: "L=1 1=most=5", ...bad });

// Two players ---------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 190; n++) {
  const rows = t.chance(8) ? t.pick(6, 10) : t.pick(1, 4), cols = t.chance(8) ? t.pick(6, 10) : t.pick(1, 4), one = t.one([() => String(t.pick(-9, 9)), () => String(t.pick(-2, 2)), () => t.decimal(-100, 100), () => t.decimal(-5000000, 9000000)]), w = Array.from({ length: rows }, () => Array.from({ length: cols }, one));
  const low = w.map((r) => r.map((x) => Q(x)).reduce((a, b) => a.min(b))), high = w[0].map((_, j) => w.map((r) => Q(r[j])).reduce((a, b) => a.max(b))), sure = low.reduce((a, b) => a.max(b)), most = high.reduce((a, b) => a.min(b)), saddle = sure.eq(most);
  // The value by the plan: all numbers moved above 0, then the smallest sum of weights with which every column brings 1
  const lift = Q(1).sub(low.reduce((a, b) => a.min(b))), plan = best(Array(rows).fill("1"), w[0].map((_, j) => ({ a: w.map((r) => Q(r[j]).add(lift)), sign: "least", b: 1 })), "lowest"), value = Q(1).div(plan.value).sub(lift);
  const big = w.flat().reduce((a, x) => a.max(Q(x).abs()), Q(1)), mine = t.chance(40) ? w.map((_, i) => `mine${i + 1}`) : null, theirs = t.chance(40) ? w[0].map((_, i) => `theirs${i + 1}`) : null, nameR = (i) => mine?.[i] ?? `row ${i + 1}`, nameC = (i) => theirs?.[i] ?? `column ${i + 1}`;
  t.ask("game_value", { wins: w.map((r) => r.join(" ")).join(";"), mine: mine?.join(" "), theirs: theirs?.join(" ") }, { value: { near: value, by: big.div(10n ** 14n) }, steps: { "sure with one row": sure, "the other one gives at most": most, value: { near: value, by: big.div(10n ** 14n) } }, open: ["Me", "The other one"], more: (reply) => {
    const me = table(reply, "Me"), other = table(reply, "The other one"); if (me.columns.join("|") !== "row|percent|lowest win" || other.columns.join("|") !== "column|percent|highest loss") return "other columns";
    const p = me.rows.map((r) => plain(r[1])), q = other.rows.map((r) => plain(r[1])), hair = big.div(10n ** 11n);
    if (me.rows.length !== rows || other.rows.length !== cols || me.rows.some((r, i) => r[0] !== nameR(i) || !close(r[2], low[i])) || other.rows.some((r, i) => r[0] !== nameC(i) || !close(r[2], high[i]))) return "the rows of the tables do not fit";
    if ([...p, ...q].some((x) => x.sign < 0) || !close(sum(p), 100) || !close(sum(q), 100)) return "the parts are not 100 together";
    for (let j = 0; j < cols; j++) if (sum(p.map((x, i) => x.mul(w[i][j]))).div(100).lt(value.sub(hair))) return `against ${nameC(j)} my mix brings less than the value`;
    for (let i = 0; i < rows; i++) if (sum(q.map((x, j) => x.mul(w[i][j]))).div(100).gt(value.add(hair))) return `against the mix of the other one ${nameR(i)} brings more than the value`;
    if (saddle && (!p[low.findIndex((x) => x.eq(sure))].eq(100) || !q[high.findIndex((x) => x.eq(most))].eq(100))) return "a saddle point, and not the first row and column that reach it";
    return /saddle point/.test(reply.answer.steps.at(-1).note) === saddle ? "" : `a saddle point: ${saddle}, and the note says ${reply.answer.steps.at(-1).note}`;
  } });
}
t.ask("game_value", { wins: "0 -1 1;1 0 -1;-1 1 0" }, { value: Q(0) }); // stone, scissors, paper
for (const bad of [{ wins: "" }, { wins: "1 2;3" }, { wins: "1 a" }, { mine: "a" }, { mine: "a b c" }, { theirs: "a" }, { mine: "a a" }, { wins: Array(11).fill("1 2").join(";") }, { wins: Array(11).fill("1").join(" ") }, { wins: "1000000000001" }]) t.refuses("game_value", { wins: "1 2;3 0", ...bad });

// Waiting -------------------------------------------------------------------------------------------------------------------------------
const FINE = 10n ** 90n, exact = (x) => Q(x, FINE);
for (let n = 0; n < 190; n++) {
  const counters = t.chance(8) ? t.pick(20, 200) : t.pick(1, 6), serve = t.one(["12", "1", "4.5", t.decimal(0.01, 100), "1000"]), free = t.chance(50), load = free ? t.one([t.pick(1, 95), t.pick(1, 95), 99]) : t.pick(1, 300), arrive = Q(serve).mul(counters).mul(load).div(100).round(4, "down").text();
  if (Q(arrive).sign === 0 || Q(arrive).gt(1000000)) continue;
  const room = free ? undefined : t.chance(15) ? counters : t.chance(5) ? 1000 : counters + t.pick(0, 15), a = Q(arrive).div(serve), rate = (a.top * FINE) / a.bottom;
  let w = FINE, all = 0n, line = 0n, here = 0n, busy = 0n, last = 0n; const first = [];
  for (let k = 0; room === undefined || k <= room; k++) { // k people are there
    all += w; here += w * BigInt(k); if (k > counters) line += w * BigInt(k - counters); if (k >= counters) busy += w; if (k < 21) first.push(w); last = w;
    w = (w * rate) / FINE / BigInt(Math.min(k + 1, counters)); if (room === undefined && k > counters && w * 10n ** 45n < all) break;
  }
  const part = (x) => Q(x, all), away = room === undefined ? Q(0) : part(last), come = Q(arrive).mul(Q(1).sub(away)), waits = part(line).div(come), must = room === undefined ? part(busy) : Q(busy - last, all - last);
  t.ask("waiting_line", { arrive, serve, ...t.maybe("counters", counters, 1), room }, { value: waits, within: Q(1n, 10n ** 12n), none: room === undefined ? ["turned away"] : [], steps: { "load in percent": Q(arrive).div(serve).div(counters).mul(100), "nobody there": part(FINE).mul(100), "has to wait": must.mul(100), ...(room === undefined ? {} : { "turned away": away.mul(100) }), "in the line": part(line), "there in all": part(here), "time in all": waits.add(Q(1).div(serve)), "time in the line": waits },
    tables: { People: { columns: ["people", "chance in percent"], rows: Array.from({ length: Math.min(20, room ?? 20) + 1 }, (_, k) => [N(k), part(first[k] ?? 0n).mul(100)]) } } });
}
// One counter: a / (s (s - a))
for (let n = 0; n < 30; n++) { const serve = t.decimal(1, 50), arrive = Q(serve).mul(t.pick(1, 99)).div(100).text(); t.ask("waiting_line", { arrive, serve }, { value: Q(arrive).div(Q(serve).mul(Q(serve).sub(arrive))), within: Q(1n, 10n ** 12n) }); }
for (const bad of [{ arrive: "0" }, { arrive: "-1" }, { arrive: "5" }, { arrive: "6" }, { serve: "0" }, { counters: "0" }, { counters: "201" }, { counters: "1.5" }, { room: "0" }, { counters: "3", room: "2" }, { room: "1001" }, { arrive: "1000001", room: "5" }, { serve: "1000001" }]) t.refuses("waiting_line", { arrive: "3", serve: "5", ...bad });

// Without chances ------------------------------------------------------------------------------------------------------------------------
const someResults = (rows, cols) => { const one = t.one([() => String(t.pick(-9, 9) * 10), () => String(t.pick(-3, 3)), () => t.decimal(-1000, 1000), () => t.decimal(0, 900000000, 4)]); return Array.from({ length: rows }, () => Array.from({ length: cols }, one)); };
const RULES = ["maximax", "maximin", "laplace", "hurwicz", "savage"];
for (let n = 0; n < 190; n++) {
  const rows = t.chance(5) ? t.pick(20, 50) : t.pick(1, 5), cols = t.chance(5) ? t.pick(20, 50) : t.pick(1, 5), all = someResults(rows, cols), goal = t.one(["highest", "lowest"]), up = goal === "highest", hope = t.one(["50", "0", "100", "60", t.decimal(0, 100)]), rule = t.one(RULES), better = (a, b) => (up ? a.max(b) : a.min(b)), worse = (a, b) => (up ? a.min(b) : a.max(b));
  const top = all[0].map((_, j) => all.map((r) => Q(r[j])).reduce(better)), lines = all.map((r) => { const q = r.map((x) => Q(x)), good = q.reduce(better), bad = q.reduce(worse); return { maximax: good, maximin: bad, laplace: sum(q).div(cols), hurwicz: good.mul(hope).add(bad.mul(Q(100).sub(hope))).div(100), savage: q.map((x, j) => x.sub(top[j]).abs()).reduce((a, b) => a.max(b)) }; });
  const winner = (k) => { let at = 0; lines.forEach((l, i) => { const d = l[k].cmp(lines[at][k]); if (k === "savage" || !up ? d < 0 : d > 0) at = i; }); return at; }, name = (i) => `Choice ${i + 1}`, w = winner(rule);
  const steps = {}; lines.forEach((l, i) => { steps[name(i)] = l[rule]; }); steps["best choice"] = lines[w][rule];
  t.ask("decide_without_chances", { choices: t.rows(["name", "results"], all.map((r, i) => ({ name: name(i), results: r.join(" ") }))), rule, ...t.maybe("hope", hope, "50"), ...t.maybe("goal", goal, "highest") }, { value: lines[w][rule], steps,
    tables: { Choices: { columns: ["choice", "best", "worst", "average", "hurwicz", "largest regret"], rows: lines.map((l, i) => [name(i), l.maximax, l.maximin, l.laplace, l.hurwicz, l.savage]) }, Rules: { columns: ["rule", "choose", "number"], rows: RULES.map((k) => [k, name(winner(k)), lines[winner(k)][k]]) } },
    more: (r) => (r.answer.steps.at(-1).note.includes(name(w)) ? "" : `the note does not name ${name(w)}`) });
}
for (const bad of [{ choices: "" }, { choices: "A=1 2;B=1" }, { choices: "A=1 2;A=1 3" }, { choices: "A=" }, { rule: "best" }, { rule: undefined }, { hope: "-1" }, { hope: "101" }, { goal: "x" }, { choices: "A=1000000001" }, { choices: "A=1.00001" }, { choices: Array.from({ length: 51 }, (_, i) => `C${i}=1`).join(";") }, { choices: `A=${Array(51).fill(1).join(" ")}` }]) t.refuses("decide_without_chances", { choices: "A=1 2;B=2 0", rule: "maximin", ...bad });

// Knowing in advance ------------------------------------------------------------------------------------------------------------------------
function hundred(n) { const places = t.pick(0, 2), unit = 10 ** places, cuts = Array.from({ length: n - 1 }, () => t.pick(0, 100 * unit)).sort((a, b) => a - b); return [...cuts, 100 * unit].map((x, i) => Q(BigInt(x - (cuts[i - 1] ?? 0)), BigInt(unit)).text()); }
for (let n = 0; n < 190; n++) {
  const rows = t.chance(4) ? 50 : t.pick(1, 4), cols = t.chance(4) ? 50 : t.pick(1, 4), all = someResults(rows, cols), chances = hundred(cols), round = t.way(), m = (x) => coin(x, round), tests = t.chance(65) ? t.pick(1, 4) : 0, cost = t.chance(60) ? "0" : Q(t.cash()).round(4).text();
  const byCase = chances.map(() => hundred(Math.max(1, tests))), name = (i) => `Choice ${i + 1}`, first = (list) => list.reduce((at, x, i) => (x.gt(list[at]) ? i : at), 0);
  const expected = all.map((r) => sum(r.map((x, j) => Q(x).mul(chances[j]).div(100)))), plainBest = first(expected), base = expected[plainBest], known = sum(chances.map((c, j) => all.map((r) => Q(r[j])).reduce((a, b) => a.max(b)).mul(c).div(100)));
  const steps = { "best without information": m(base), "with perfect information": m(known), "value of perfect information": m(known.sub(base)) }, tables = { Choices: { columns: ["choice", "expected"], rows: expected.map((x, i) => [name(i), m(x)]) } };
  let value = known.sub(base);
  if (tests) {
    const signals = Array.from({ length: tests }, (_, s) => { const both = chances.map((c, j) => Q(c).mul(byCase[j][s]).div(10000)), here = sum(both), list = here.sign ? all.map((r) => sum(r.map((x, j) => both[j].mul(x))).div(here)) : null, at = list && first(list); return { s, here, both, at, gets: list?.[at] }; });
    const withTest = sum(signals.map((x) => (x.gets ? x.gets.mul(x.here) : Q(0)))); value = withTest.sub(base);
    steps["with the test"] = m(withTest);
    tables.Signals = { columns: ["signal", "chance", "choose", "expected"], rows: signals.map((x) => [`S${x.s + 1}`, x.here.mul(100), x.gets ? name(x.at) : null, x.gets ? m(x.gets) : null]) };
    tables["After the signal"] = { columns: ["signal", "case", "chance in percent"], rows: signals.filter((x) => x.gets).flatMap((x) => x.both.map((b, j) => [`S${x.s + 1}`, N(j + 1), b.div(x.here).mul(100)])) };
  }
  const lastName = tests ? "value of the test" : "value of perfect information";
  if (Q(cost).sign) { delete steps[lastName]; steps["left after the cost"] = m(value.sub(cost)); } steps[lastName] = m(value);
  t.ask("value_of_information", { choices: t.rows(["name", "results"], all.map((r, i) => ({ name: name(i), results: r.join(" ") }))), chances: t.list_(chances), signals: tests ? t.rows(["name", "chances"], Array.from({ length: tests }, (_, s) => ({ name: `S${s + 1}`, chances: byCase.map((c) => c[s]).join(" ") }))) : undefined, ...t.maybe("cost", cost, "0"), ...t.maybe("round", round, "2") },
    { value, round, steps, tables, none: [...(tests ? [] : ["with the test", "value of the test"]), ...(Q(cost).sign ? [] : ["left after the cost"])], more: (r) => (r.answer.steps.find((s) => s.name === "best without information").note.includes(name(plainBest)) ? "" : `the note does not name ${name(plainBest)}`) });
}
for (const bad of [{ choices: "" }, { choices: "A=1 2;B=1" }, { choices: "A=1 2;A=2 1" }, { chances: "50 40" }, { chances: "100" }, { chances: "-10 110" }, { chances: "50 30 20" }, { signals: "G=50 50;B=50 40" }, { signals: "G=50;B=50" }, { signals: "G=50 50;G=50 50" }, { signals: "G=-10 50;B=110 50" }, { cost: "-1" }]) t.refuses("value_of_information", { choices: "A=5 -3;B=0 0", chances: "60 40", ...bad });

// The best point ----------------------------------------------------------------------------------------------------------------------------------
/** A formula, the same as a function, and the places where its best result can lie besides the ends. */
function curve() {
  const k = String(t.pick(1, 9)), m = t.one([String(t.pick(-9, 20)), t.decimal(-10, 20, 2), t.decimal(-10, 20, 5)]), h = t.decimal(-50, 50, 1), M = Q(m), K = Q(k), sign = m.startsWith("-") ? `+ ${m.slice(1)}` : `- ${m}`;
  return t.one([
    () => ({ text: `h - k x (z ${sign})^2`, others: { h, k }, f: (z) => Q(h).sub(K.mul(z.sub(M).pow(2))), spots: [M] }),
    () => ({ text: `h + k x (z ${sign})^2`, others: { h, k }, f: (z) => Q(h).add(K.mul(z.sub(M).pow(2))), spots: [M] }),
    () => ({ text: `k x z + h`, others: { h, k }, f: (z) => K.mul(z).add(h), spots: [] }),
    () => ({ text: `h + 0 x z`, others: { h }, f: () => Q(h), spots: [] }),
    () => ({ text: `z^3 - 3 x k^2 x z`, others: { k }, f: (z) => z.pow(3).sub(K.mul(K).mul(3).mul(z)), spots: [K, K.neg()] }),
    () => ({ text: `h - (z ${sign})^2 x (z - k)^2`, others: { h, k }, f: (z) => Q(h).sub(z.sub(M).pow(2).mul(z.sub(K).pow(2))), spots: [M, K, M.add(K).div(2)] }),
    () => ({ text: `c / z + k x z`, others: { c: "50", k }, above0: true, f: (z) => Q(50).div(z).add(K.mul(z)), spots: [R.sqrt(Q(50).div(k))] }),
    () => ({ text: `(z - 20) x (1000 - k x z)`, others: { k }, f: (z) => z.sub(20).mul(Q(1000).sub(K.mul(z))), spots: [Q(500).div(k).add(10)] }),
  ])();
}
for (let n = 0; n < 150; n++) {
  const c = curve(), low = c.above0 ? t.decimal(0.1, 5) : t.one([String(t.pick(-20, 5)), t.decimal(-20, 10)]), high = Q(low).add(t.one([String(t.pick(1, 60)), t.decimal(0.5, 200)])).text(), goal = t.one(["highest", "lowest"]), up = goal === "highest", a = Q(low), b = Q(high);
  const spots = [a, b, ...c.spots.filter((x) => !x.lt(a) && !x.gt(b))], results = spots.map((x) => c.f(x)), top = results.reduce((x, y) => (up ? x.max(y) : x.min(y))), size = top.abs().max(1);
  const good = spots.filter((_, i) => results[i].sub(top).abs().lt(size.div(10n ** 30n))), least = good.reduce((x, y) => x.min(y));
  t.ask("find_best_point", { formula: c.text, find: "z", low, high, ...t.maybe("goal", goal, "highest"), others: Object.entries(c.others).map(([name, value]) => ({ name, value })) }, { steps: { "at the low end": c.f(a), "at the high end": c.f(b) }, judged: true, more: (r) => {
    const x = plain(r.value), there = plain(r.answer.steps.find((s) => s.name === "result there").value), own = c.f(x);
    if (x.lt(a) || x.gt(b)) return `${x} is not between the ends`;
    if (own.sub(there).abs().gt(size.div(10n ** 13n))) return `the result at ${x} is ${own}, and the line says ${there}`;
    if (top.sub(own).abs().gt(size.div(10n ** 15n))) return `the result there is ${own}, and at ${least} it is ${top}`;
    if (x.sub(least).abs().gt(b.sub(a).max(1).div(10n ** 6n))) return `it is ${x}, and the lowest best place is ${least}`;
    for (let i = 0; i <= 1000; i += 50) { const y = c.f(a.add(b.sub(a).mul(i).div(1000))); if (up ? y.sub(own).gt(size.div(10n ** 15n)) : own.sub(y).gt(size.div(10n ** 15n))) return `at place ${i} of 1000 the result is better`; }
    return r.answer.steps.at(-1).name === "z" ? "" : "the last line is not the name that is looked for";
  } });
}
t.ask("find_best_point", { formula: "(z - 2)^2 x (z - 7)^2", find: "z", low: "0", high: "10", goal: "lowest" }, { value: Q(2) });
t.ask("find_best_point", { formula: "5 + 0 x z", find: "z", low: "3", high: "10" }, { value: Q(3) });
for (const inputs of [{ formula: "1 / z", low: "-1", high: "1" }, { formula: "1 / (z - 0.3)", low: "0", high: "1" }]) t.ask("find_best_point", { ...inputs, find: "z" }, { more: (r) => (/without end/.test(r.answer.steps.at(-1).note) ? "" : `no word that it grows without end: ${r.answer.steps.at(-1).note}`) });
for (const bad of [{ find: "y" }, { formula: "" }, { formula: "z +" }, { low: "5", high: "5" }, { low: "6" }, { formula: "z + q" }, { others: "z=5" }, { others: "q=1;q=2", formula: "z + q" }, { formula: "(0 - 1 - z)^0.5", low: "0" }, { goal: "x" }]) t.refuses("find_best_point", { formula: "z + 1", find: "z", low: "1", high: "5", ...bad });

const MINE = ["linear_plan", "game_value", "waiting_line", "decide_without_chances", "value_of_information", "find_best_point"];
examples(t, (f) => MINE.includes(f.name));
t.end();
