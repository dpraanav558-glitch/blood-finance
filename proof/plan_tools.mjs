// What planning.mjs and networks.mjs share. No proof itself. Nothing here comes from the code of the library.
//
//   best     the best plan under limits with exact fractions. However it was found, it is only given back with its proof:
//            a plan that keeps all limits and prices of the limits (the dual) that say that nothing can be better, or prices
//            that show that no plan can exist, or a direction in which the result grows for ever. All three are checked here.
//   flow     the proof that a plan of transport is the best one, from that plan alone: when goods cannot be sent round in any
//            circle with a gain, there are prices for all places (the dual), and with them both sides give the same sum.
import { Q, sum } from "./kit.mjs";

const ZERO = Q(0);
const dot = (a, b) => a.reduce((s, x, i) => (x.sign && b[i].sign ? s.add(x.mul(b[i])) : s), ZERO);
/**
 * Highest or lowest c x with rows { a, sign: most | least | equal, b } and x >= 0.
 * Gives { kind: "best", x, value } or { kind: "none" } or { kind: "endless" }.
 */
export function best(c, limits, goal = "highest") {
  c = c.map((x) => (goal === "highest" ? Q(x) : Q(x).neg()));
  const A = [], b = []; // all limits as a x <= b
  for (const l of limits) { const a = l.a.map((x) => Q(x)), r = Q(l.b); if (l.sign !== "least") { A.push(a); b.push(r); } if (l.sign !== "most") { A.push(a.map((x) => x.neg())); b.push(r.neg()); } }
  const n = c.length, m = A.length;
  // A dictionary: each basic name = its right side - the row x the free names. Names 0 to n-1 are amounts, n to n+m-1 what is left, n+m is the helper.
  let free = [...c.keys()], basic = A.map((_, i) => n + i), rows = A.map((a) => [...a]), right = [...b];
  const turn = (i, j, goals) => {
    const p = rows[i][j], row = rows[i].map((x, k) => (k === j ? Q(1).div(p) : x.div(p))), r = right[i].div(p);
    rows.forEach((line, k) => { if (k === i || !line[j].sign) return; const f = line[j]; rows[k] = line.map((x, q) => (q === j ? f.mul(row[q]).neg() : row[q].sign ? x.sub(f.mul(row[q])) : x)); right[k] = right[k].sub(f.mul(r)); });
    for (const g of goals) { const f = g.row[j]; if (f.sign) { g.row = g.row.map((x, q) => (q === j ? f.mul(row[q]).neg() : row[q].sign ? x.sub(f.mul(row[q])) : x)); g.at = g.at.add(f.mul(r)); } }
    rows[i] = row; right[i] = r; [free[j], basic[i]] = [basic[i], free[j]];
  };
  const climb = (g, goals) => { // the rule of Bland, which never goes in a circle
    for (;;) {
      let j = -1; g.row.forEach((x, k) => { if (x.sign > 0 && (j < 0 || free[k] < free[j])) j = k; });
      if (j < 0) return null;
      let i = -1, step; rows.forEach((line, k) => { if (line[j].sign <= 0) return; const s = right[k].div(line[j]); if (i < 0 || s.lt(step) || (s.eq(step) && basic[k] < basic[i])) { i = k; step = s; } });
      if (i < 0) return j;
      turn(i, j, goals);
    }
  };
  const main = { row: [...c], at: ZERO };
  const pricesOf = (g) => { const y = Array(m).fill(ZERO); free.forEach((name, k) => { if (name >= n && name < n + m) y[name - n] = g.row[k].neg(); }); return y; };
  const wrong = (why) => { throw new Error(`the proof itself is wrong: ${why}`); };
  if (right.some((x) => x.sign < 0)) {
    free.push(n + m); rows = rows.map((r) => [...r, Q(-1)]); main.row.push(ZERO);
    const help = { row: [...Array(n).fill(ZERO), Q(-1)], at: ZERO };
    let low = 0; right.forEach((x, k) => { if (x.lt(right[low])) low = k; });
    turn(low, n, [main, help]); climb(help, [main, help]);
    if (help.at.sign < 0) {
      const y = pricesOf(help);
      if (y.some((x) => x.sign < 0) || c.some((_, j) => dot(y, A.map((a) => a[j])).sign < 0) || dot(y, b).sign >= 0) wrong("no reason why there is no plan");
      return { kind: "none" };
    }
    const at = basic.indexOf(n + m); if (at >= 0) { const j = rows[at].findIndex((x) => x.sign !== 0); turn(at, j, [main, help]); }
    const k = free.indexOf(n + m); free.splice(k, 1); rows = rows.map((r) => r.filter((_, q) => q !== k)); main.row.splice(k, 1);
  }
  const j = climb(main, [main]), x = Array(n).fill(ZERO); basic.forEach((name, i) => { if (name < n) x[name] = right[i]; });
  if (x.some((v) => v.sign < 0) || A.some((a, i) => dot(a, x).gt(b[i]))) wrong("a plan does not keep its limits");
  if (j !== null) {
    const d = Array(n).fill(ZERO); if (free[j] < n) d[free[j]] = Q(1); basic.forEach((name, i) => { if (name < n) d[name] = rows[i][j].neg(); });
    if (d.some((v) => v.sign < 0) || A.some((a) => dot(a, d).sign > 0) || dot(c, d).sign <= 0) wrong("no reason why there is no limit");
    return { kind: "endless" };
  }
  const y = pricesOf(main), value = dot(c, x);
  if (y.some((v) => v.sign < 0) || c.some((v, q) => dot(y, A.map((a) => a[q])).lt(v)) || !dot(y, b).eq(value)) wrong("the prices do not prove the plan");
  return { kind: "best", x, value: goal === "highest" ? value : value.neg() };
}
/** Is there only one best plan? Every amount is made as large and as small as the best result allows. */
export function onlyOne(c, limits, found) {
  const all = [...limits, { a: c, sign: "equal", b: found.value }];
  return found.x.every((x, j) => { const e = c.map((_, k) => Q(k === j ? 1 : 0)), high = best(e, all), low = best(e, all, "lowest"); return high.kind === "best" && high.value.eq(x) && low.value.eq(x); });
}

/**
 * ways[i][j]: the cost of one as a whole number (BigInt), or null when the way does not exist. sent[i][j]: BigInt amounts.
 * Gives { best, single }: whether no plan is cheaper with the same sums, and whether no other one costs the same.
 */
export function flow(ways, sent) {
  const a = ways.length, b = ways[0].length, arcs = [];
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) if (ways[i][j] !== null) { arcs.push([i, a + j, ways[i][j], i, j]); if (sent[i][j] > 0n) arcs.push([a + j, i, -ways[i][j], i, j]); }
  const price = Array(a + b).fill(0n); let moved = true;
  for (let round = 0; moved && round <= a + b; round++) { moved = false; for (const [from, to, cost] of arcs) if (price[from] + cost < price[to]) { price[to] = price[from] + cost; moved = true; } }
  if (moved) return { best: false };
  // The dual: what a good is worth at each place; no way costs less than the difference, and both sums are the same.
  let plan = 0n, dual = 0n;
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { if (ways[i][j] !== null && price[i] + ways[i][j] < price[a + j]) throw new Error("the proof itself is wrong: prices"); if (sent[i][j] > 0n) { plan += sent[i][j] * ways[i][j]; dual += sent[i][j] * (price[a + j] - price[i]); } }
  if (plan !== dual) throw new Error("the proof itself is wrong: the two sums differ");
  const even = arcs.filter(([from, to, cost]) => price[from] + cost === price[to]), next = Array.from({ length: a + b }, () => []);
  for (const e of even) next[e[0]].push(e);
  const single = !even.some(([from, to, , i, j]) => { // from `to` back to `from` another way: then goods can go round at no cost
    if (from >= a) return false;
    const seen = new Set([to]), list = [to];
    while (list.length) for (const e of next[list.pop()]) { if (e[0] >= a && e[3] === i && e[4] === j) continue; if (e[1] === from) return true; if (!seen.has(e[1])) { seen.add(e[1]); list.push(e[1]); } }
    return false;
  });
  return { best: true, single };
}
export const total = (list) => sum(list.map((x) => Q(x)));
