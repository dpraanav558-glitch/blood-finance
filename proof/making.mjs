// Claim: the answers about making things are right: capacity, plans for people, parts and stations, productivity, control
// charts, service and spare parts, places, comparisons of shops, and what products, orders and stoppages cost. What cannot be
// right is refused.
//
// How the right values are worked out, from the textbooks alone, with exact fractions:
//   plans for people      a workshop that runs month by month; the smallest number of people is the one with which it is enough, and
//                         with one less it is not
//   parts for a plan      a small store: period by period for each part, after everything that it goes into
//   parts lists           taken apart down to the last piece, each place by itself, and the prices of the pieces added. The plan
//                         without any stock must order the same pieces
//   lines                 the rules are checked on the stations that came back: nothing too early, nothing too long, always the task
//                         that stands first by the rule. For short lists all ways are tried, and no answer may be below the best one
//   shops (DEA)           weights for the shops and prices for the numbers, both found with a simplex of fractions here. Any weights
//                         that are allowed give an upper limit, any prices that are allowed a lower one; the two are equal, so it is
//                         proved for each shop. The shops that it is compared with must reach the same by themselves
//   service               the machines of each birthday, followed until they fail
//   spare parts           the chance of each number; what is missing is added up over all numbers above the stock
//   places                along streets no point with the coordinates of two places may be better
//
//   node proof/making.mjs 7          other cases
//   node proof/making.mjs --spoil    changes some replies on purpose, and must find all of these
import { proof, Q, R, sum, mean, ask } from "./kit.mjs";
import { tradeTools } from "./trade.mjs";

const t = proof("making");
const { tradeWays, tradeRound, tradeSame, tradeCheck, tradeRows, tradeNumber, tradePercent, tradeMaybe, tradeNames, tradeFirstBest, readNumber } = tradeTools(t);
const ZILCH = Q(0), TINY = Q(11n, 10n ** 16n);
const howMany = (n) => Q(BigInt(n));
/** Raised to a multiple. */
const raiseTo = (x, unit) => (Q(unit).sign ? Q(x).div(unit).ceil().mul(unit) : Q(x));

// Capacity ---------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const hours = t.one(["8", "7.5", "24", t.decimal(1, 24, 2)]), shifts = tradeMaybe(() => t.one(["1", "2", "3", "0.5"].filter((s) => Q(s).mul(hours).cmp(24) <= 0)) ?? "1");
  const x = { machines: t.one([tradeNumber(false, 40), String(t.pick(1, 12))]), hours, minutes: t.one([tradeNumber(false, 60), String(t.pick(1, 30))]), shifts, days: tradeMaybe(() => t.one(["25", tradeNumber(false, 300)])), running: tradeMaybe(() => tradePercent(false)), speed: tradeMaybe(() => t.one([tradePercent(false), "120", "200"])) };
  const there = Q(x.machines).mul(hours).mul(shifts ?? 1).mul(x.days ?? 1), work = there.percent(x.running ?? 100).percent(x.speed ?? 100), most = there.mul(60).div(x.minutes), can = work.mul(60).div(x.minutes), one = can.div(x.machines);
  const need = tradeMaybe(() => t.one(["0", tradeNumber(true, 9000), one.mul(t.pick(1, 9)).round(6, "down").text()])), made = tradeMaybe(() => tradeNumber(true, 9000));
  const machines = need === undefined ? null : Q(need).div(one).ceil();
  if (machines) t.holds("capacity", x, one.mul(machines).cmp(need) >= 0 && (machines.sign === 0 || one.mul(machines.sub(1)).lt(need)), "my own number of machines is not the smallest");
  tradeCheck("capacity", { ...x, need, made }, { value: can, steps: {
    "hours there": there, "hours that work": work, "at most": most, "whole pieces": can.floor(), ...(need === undefined ? {} : { "load in percent": Q(need).mul(100).div(can), "machines needed": machines }),
    ...(made === undefined ? {} : { "used in percent": Q(made).mul(100).div(most), "reached in percent": Q(made).mul(100).div(can) }), capacity: can } });
}
for (const x of [{ machines: "0", hours: "8", minutes: "1" }, { machines: "1", hours: "25", minutes: "1" }, { machines: "1", hours: "8", minutes: "0" }, { machines: "1", hours: "9", minutes: "1", shifts: "3" }, { machines: "1", hours: "8", minutes: "1", running: "101" }, { machines: "1", hours: "8", minutes: "1", running: "0" }, { machines: "1", hours: "8", minutes: "1", speed: "201" }, { machines: "1", hours: "8", minutes: "1", need: "-1" }])
  t.refuses("capacity", x);

// A plan for many months -----------------------------------------------------------------------------------------------------
/** What is open at the end of each month: above 0 it is in stock, below 0 the customers wait. */
function runWorkshop(x, staff) { let open = Q(x.stock ?? 0); return x.list.map((d, m) => (open = open.add(staff(m).mul(x.each)).sub(d))); }
/** The smallest whole number for which it holds: doubled until it is enough, then halved. */
function smallestWhole(enough) {
  if (enough(ZILCH)) return ZILCH;
  let low = 0n, high = 1n; while (!enough(howMany(high))) { low = high; high *= 2n; }
  while (high - low > 1n) { const mid = (low + high) / 2n; if (enough(howMany(mid))) high = mid; else low = mid; }
  return howMany(high);
}
const COSTS = ["wages", "hiring", "letting go", "holding", "late"];
for (let i = 0; i < 260; i++) {
  const n = t.one([1, 2, 3, 6, 12, 24]), list = Array.from({ length: n }, () => (t.chance(20) ? "0" : t.chance(85) ? String(t.pick(0, 2000)) : tradeNumber(true, 3000))), by = t.one(["chase", "level", "never-short", "own"]), round = t.one(tradeWays);
  const x = { list, each: t.one(["100", String(t.pick(1, 90)), t.decimal(1, 50, 2)]), stock: tradeMaybe(() => tradeNumber(true, 1500)), reserve: tradeMaybe(() => tradeNumber(true, 300)) }, reserve = Q(x.reserve ?? 0);
  const people = t.chance(10) ? "2.5" : String(t.pick(0, 30)), staff = by === "own" ? list.map(() => (t.chance(10) ? t.decimal(0, 20, 1) : String(t.pick(0, 40)))) : undefined;
  let crew;
  if (by === "own") crew = staff.map((s) => Q(s));
  else if (by === "chase") { crew = []; for (let m = 0; m < n; m++) crew.push(smallestWhole((p) => runWorkshop({ ...x, list: list.slice(0, m + 1) }, (k) => crew[k] ?? p).at(-1).cmp(reserve) >= 0)); }
  else { const same = smallestWhole((p) => { const open = runWorkshop(x, () => p); return (by === "level" ? open.slice(-1) : open).every((o) => o.cmp(reserve) >= 0); }); crew = list.map(() => same); }
  const open = runWorkshop(x, (m) => crew[m]), came = crew.map((c, m) => c.sub(m ? crew[m - 1] : people).max(0)), went = crew.map((c, m) => Q(m ? crew[m - 1] : people).sub(c).max(0)), stock = open.map((o) => o.max(0)), short = open.map((o) => o.neg().max(0));
  const p = { wage: tradeNumber(true, 20000), hire: tradeMaybe(() => tradeNumber(true, 5000)), let_go: tradeMaybe(() => tradeNumber(true, 5000)), hold: tradeMaybe(() => tradeNumber(true, 30)), late: tradeMaybe(() => tradeNumber(true, 60)) };
  const put = tradeRound(round), cost = [[crew, p.wage], [came, p.hire], [went, p.let_go], [stock, p.hold], [short, p.late]].map(([many, one]) => put(sum(many).mul(one ?? 0))), total = sum(cost);
  tradeCheck("production_plan", { demand: list.join(" "), people, each: x.each, by, ...p, stock: x.stock, reserve: x.reserve, staff: staff?.join(" "), round }, {
    value: total, steps: { ...(by === "level" || by === "never-short" ? { people: crew[0] } : {}), ...Object.fromEntries(COSTS.map((c, k) => [c, cost[k]])), "cost of the plan": total },
    tables: {
      Plan: { columns: ["month", "demand", "people", "hired", "let go", "made", "stock", "short"], rows: [...list.map((d, m) => [String(m + 1), Q(d), crew[m], came[m], went[m], crew[m].mul(x.each), stock[m], short[m]]), ["total", sum(list), null, sum(came), sum(went), sum(crew).mul(x.each), null, null]] },
      Costs: { columns: ["cost", "amount"], rows: [...COSTS.map((c, k) => [c, cost[k]]), ["total", total]] },
    } });
}
{ const good = { demand: "5 6", people: "1", each: "3", by: "level", wage: "1" };
  for (const x of [{ demand: "" }, { demand: "5 -6" }, { people: "-1" }, { each: "0" }, { by: "all" }, { by: "own" }, { by: "own", staff: "1" }, { by: "own", staff: "1 2 3" }, { by: "own", staff: "1 -2" }, { wage: "-1" }, { hold: "-1" }, { stock: "-1" }, { reserve: "-1" }, { demand: Array(121).fill("1").join(" ") }]) t.refuses("production_plan", { ...good, ...x });
  const a = ask("aggregate_plan", good), b = ask("production_plan", good); t.holds("aggregate_plan", good, a.ok && a.value === b.value, "it is not the same as production_plan"); }

// Parts lists ------------------------------------------------------------------------------------------------------------------
const PIECES = ["Table", "Top", "Leg (long)", "Board", "Müller's screw", "पेंच", "R&D box"];
/** Things in a random order, and what goes into what, never in a circle: { names, uses: [into, part, quantity, extra] }. */
function aProduct(n, levels = 4) {
  const names = tradeNames(n, PIECES), level = names.map((_, k) => (k ? t.pick(1, levels) : 0)), uses = [];
  for (let b = 1; b < n; b++) {
    const over = names.map((_, k) => k).filter((k) => level[k] < level[b]); let mine = over.filter(() => t.chance(35)); if (!mine.length && t.chance(92)) mine = [t.one(over)];
    for (const a of mine) uses.push([names[a], names[b], t.one([String(t.pick(1, 9)), String(t.pick(1, 4)), t.decimal("0.1", 5, 2)]), t.chance(30) ? t.one(["5", "10", "2.5", "0", "1000"]) : undefined]);
  }
  const mix = (list) => { for (let k = list.length - 1; k > 0; k--) { const j = t.pick(0, k); [list[k], list[j]] = [list[j], list[k]]; } return list; };
  return { top: names[0], names: mix([...names]), uses: mix(uses) };
}
const pieces = (u) => Q(u[2]).mul(Q(u[3] ?? 0).add(100)).div(100);

// What a product costs ------------------------------------------------------------------------------------------------------
const BOM = "into part quantity extra";
for (let i = 0; i < 200; i++) {
  const p = aProduct(t.pick(2, 9)), own = Object.fromEntries(p.names.map((n) => [n, tradeNumber(true, 400)])), units = tradeMaybe(() => tradeNumber(false, 300)), round = t.one(tradeWays);
  const inside = (n) => p.uses.filter((u) => u[0] === n);
  if (!p.uses.length) continue;
  // Each place by itself, down to the last piece. What one of a thing costs: the own costs of all places below it.
  const places = []; const apart = (name, level, many) => { const at = { name, level, many, cost: many.mul(own[name]) }; places.push(at); for (const u of inside(name)) at.cost = at.cost.add(apart(u[1], level + 1, many.mul(pieces(u))).cost); return at; };
  const all = apart(p.top, 0, Q(1)).cost, one = {}; for (const at of places) one[at.name] = at.cost.div(at.many);
  const used = p.names.filter((n) => one[n]), many = (n) => sum(places.filter((a) => a.name === n).map((a) => a.many)), owns = (list) => sum(list.map((n) => many(n).mul(own[n]))), made = used.filter((n) => inside(n).length);
  const x = { product: p.top, parts: tradeRows("name amount", p.names.map((n) => [n, own[n]])), uses: tradeRows(BOM, p.uses), units, round }, value = tradeRound(round)(all.mul(units ?? 1));
  const reply = tradeCheck("parts_list_cost", x, {
    value, test: (r) => {
      const steps = r.answer.steps, ones = steps.slice(0, -3), last = steps.slice(-3).map((s) => s.name).join("|");
      if (last !== "bought parts in one|own work in one|cost") return `the last lines are ${last}`;
      if (ones.length !== made.length) return `there are ${ones.map((s) => s.name).join(", ")} for ${made.join(", ")}`;
      for (const n of made) { const at = ones.findIndex((s) => s.name === `one ${n}`); if (at < 0 || !tradeSame(ones[at].value, one[n])) return `one ${n}: ${ones[at]?.value}, not ${one[n]}`; for (const u of inside(n)) if (ones.findIndex((s) => s.name === `one ${u[1]}`) > at) return `${u[1]} comes after ${n}`; }
      const [bought, work, cost] = steps.slice(-3).map((s) => s.value);
      return tradeSame(bought, owns(used.filter((n) => !inside(n).length))) && tradeSame(work, owns(made)) && tradeSame(cost, value) ? "" : `bought ${bought}, work ${work}, cost ${cost}`;
    },
    tables: {
      Levels: { columns: ["level", "part", "quantity", "cost of one", "cost"], rows: places.map((a) => [String(a.level), a.name, a.many, one[a.name], a.cost]) },
      Parts: { columns: ["part", "in one product", "own cost", "cost of one", "own cost in one product"], rows: [...used.map((n) => [n, many(n), Q(own[n]), one[n], many(n).mul(own[n])]), ["total", null, null, null, all]] },
    } });
  if (reply && i % 4 === 0) { // A plan without stock, waiting or lots orders just these pieces.
    const plan = ask("material_plan", { parts: p.names.map((n) => [n]), needs: [[p.top, "1", "1"]], periods: "1", uses: p.uses.map((u) => u.map((c) => c ?? "0")) }), rows = plan.answer?.tables?.[0].rows ?? [];
    t.holds("material_plan", x, plan.ok && rows.length === used.length && used.every((n) => tradeSame(rows.find((r) => r[0] === n)?.[3], many(n))), `the plan for one piece orders ${JSON.stringify(rows)}`);
  }
}
{ const parts = "A=1;B=2;C=3", no = (uses, why, more) => { t.refuses("parts_list_cost", { product: "A", parts, uses, ...more }, why); };
  no("A=B=1;B=A=1", /itself/); no("A=A=1", /itself/); no("A=B=1;B=C=1;C=A=1", /itself/); no("A=B=1;A=B=2", /A|B/); no("A=D=1", /D/); no("A=B=0", /./); no("A=B=1=-1", /./); no("A=B=1=1001", /./); no("A=B=1", /X/, { product: "X" }); no("A=B=1", /./, { units: "0" }); no("A=B=1", /./, { parts: "A=1;A=2;B=1" }); no("A=B=1", /./, { parts: "A=-1;B=1" });
  // Two ways at every level: more than 2000 places.
  const names = ["A"], uses = []; for (let k = 0; k < 11; k++) { const a = k ? `T${k - 1}` : "A"; names.push(`L${k}`, `R${k}`, `T${k}`); uses.push([a, `L${k}`, "1"], [a, `R${k}`, "1"], [`L${k}`, `T${k}`, "1"], [`R${k}`, `T${k}`, "1"]); }
  const big = (n) => ({ product: "A", parts: names.map((m) => [m, "1"]), uses: uses.slice(0, 4 * n).map((u) => [...u, "0"]) });
  // Level k has 2^k places with two things and 2^k places where they meet again, and every place costs 1.
  t.refuses("parts_list_cost", big(11), /2000/); tradeCheck("parts_list_cost", big(8), { value: howMany(1 + 2 * (2 ** 9 - 2)), tables: null });
  const x = { product: "A", parts, uses: "A=B=2;B=C=3" }; t.holds("bom_cost", x, ask("bom_cost", x).value === ask("parts_list_cost", x).value, "it is not the same as parts_list_cost"); }

// Parts for a plan -----------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 260; i++) {
  const p = aProduct(t.pick(1, 7), 3), periods = t.one([1, 2, 4, 8, 15]), about = {};
  for (const n of p.names) about[n] = [n, tradeMaybe(() => t.one([String(t.pick(0, 200)), tradeNumber(true, 300)])), tradeMaybe(() => String(t.pick(0, 4))), tradeMaybe(() => t.one(["0", "10", "25", "144", "2.5"])), tradeMaybe(() => t.one(["0", "50", "33"]), 30), tradeMaybe(() => t.one(["0", "20", "7.5"]), 30)];
  const when = () => String(t.pick(1, periods)), needs = Array.from({ length: t.pick(1, 7) }, () => [t.chance(75) ? p.top : t.one(p.names), when(), t.chance(10) ? "0" : String(t.pick(1, 150))]);
  const coming = tradeMaybe(() => Array.from({ length: t.pick(1, 5) }, () => [t.one(p.names), when(), String(t.pick(0, 120))]));
  // One store for each part. Everything above it must have ordered before it knows what it has to give.
  const store = {}; const at = (list, n, m) => sum(list.filter((r) => r[0] === n && Number(r[1]) === m).map((r) => r[2]));
  const visit = (n) => {
    if (store[n]) return store[n];
    const above = p.uses.filter((u) => u[1] === n).map((u) => [u, visit(u[0])]), [, stock = "0", lead = "0", lot = "0", least = "0", reserve = "0"] = about[n], rows = [], orders = []; let left = Q(stock);
    for (let m = 1; m <= periods; m++) {
      let need = at(needs, n, m); for (const [u, up] of above) for (const o of up.orders) if (Math.max(1, o.begins) === m) need = need.add(o.many.mul(pieces(u)));
      const come = at(coming ?? [], n, m), open = left.add(come).sub(need); let many = ZILCH;
      if (open.lt(reserve)) { many = raiseTo(Q(reserve).sub(open).max(least), lot); orders.push({ begins: m - Number(lead), arrives: m, many }); }
      left = open.add(many); rows.push([need, come, many, left]);
    }
    return (store[n] = { orders, rows });
  };
  p.names.forEach(visit);
  const orders = p.names.flatMap((n) => store[n].orders.map((o) => [n, String(o.begins), String(o.arrives), o.many, o.begins < 1 ? "late" : null])), late = orders.filter((o) => o[4]).length, steps = {};
  for (const n of p.names) if (store[n].orders.length) steps[`${n} ordered`] = sum(store[n].orders.map((o) => o.many));
  tradeCheck("material_plan", { parts: tradeRows("name stock lead lot least reserve", p.names.map((n) => about[n])), needs: tradeRows("part period quantity", needs), periods, uses: p.uses.length ? tradeRows(BOM, p.uses) : undefined, coming: coming ? tradeRows("part period quantity", coming) : undefined }, {
    value: howMany(orders.length), steps: { ...steps, "late orders": howMany(late), orders: howMany(orders.length) },
    tables: { Orders: { columns: ["part", "begins", "arrives", "quantity", "note"], rows: orders },
      Plan: { columns: ["part", "line", ...Array.from({ length: periods }, (_, m) => String(m + 1))], rows: p.names.flatMap((n) => ["needed", "coming", "arrives", "stock"].map((line, k) => [n, line, ...store[n].rows.map((r) => r[k])])) } } });
}
{ const good = { parts: "A=5;B;C", needs: "A=2=9", periods: "3", uses: "A=B=2;B=C=1" };
  for (const [x, why] of [[{ uses: "A=B=1;B=C=1;C=A=1" }, /itself/], [{ uses: "B=B=1" }, /itself/], [{ uses: "A=B=1;A=B=1" }, /./], [{ uses: "A=X=1" }, /X/], [{ uses: "A=B=0" }, /./], [{ needs: "A=4=9" }, /period/], [{ needs: "A=0=9" }, /./], [{ needs: "A=1.5=9" }, /./], [{ needs: "X=1=9" }, /X/], [{ needs: "A=1=-9" }, /./], [{ parts: "A=5;A=1" }, /A/], [{ parts: "A=-5;B;C" }, /./], [{ parts: "A=5=101;B;C" }, /100/], [{ parts: "A=5=-1;B;C" }, /./], [{ periods: "0" }, /./], [{ periods: "105" }, /104/], [{ coming: "B=4=1" }, /./], [{ coming: "B=1=-1" }, /./]]) t.refuses("material_plan", { ...good, ...x }, why);
  t.holds("mrp", good, ask("mrp", good).value === ask("material_plan", good).value, "it is not the same as material_plan"); }

// Balancing a line ---------------------------------------------------------------------------------------------------------------------
/** The fewest stations, by trying every set of finished tasks. Times are whole numbers here. */
function fewestStations(times, before, cycle) {
  const n = times.length, best = new Array(1 << n).fill(null); best[0] = [0, cycle];
  for (let set = 0; set < 1 << n; set++) if (best[set]) for (let k = 0; k < n; k++) {
    if (set >> k & 1 || before[k].some((b) => !(set >> b & 1))) continue;
    const [s, used] = best[set], next = used + times[k] <= cycle ? [s, used + times[k]] : [s + 1, times[k]], old = best[set | 1 << k];
    if (!old || next[0] < old[0] || (next[0] === old[0] && next[1] < old[1])) best[set | 1 << k] = next;
  }
  return best.at(-1)[0];
}
for (let i = 0; i < 260; i++) {
  const n = t.one([1, 2, 4, 6, 8, 9, 15, 40]), times = Array.from({ length: n }, () => (t.chance(70) ? 100 * t.pick(1, 12) : t.pick(1, 1200))), cycle = Math.max(...times) + t.one([0, 0, 100, 300, 50, 1000]), names = times.map((_, k) => `${t.one(["Cut", "Weld", "Müll", "काम", "R&D"])}${k + 1}`);
  const order = times.map((_, k) => k).sort(() => t.pick(0, 1) - 0.5), before = times.map(() => []); order.forEach((k, at) => { for (const b of order.slice(0, at)) if (t.chance(n > 10 ? 6 : 30)) before[k].push(b); });
  const by = t.one(["longest", "followers", "weight"]), hundred = (v) => Q(BigInt(v), 100n).text();
  // Everything that comes after a task, directly or through others: whoever can be reached.
  const after = times.map((_, k) => { const seen = new Set(), todo = [k]; while (todo.length) { const a = todo.pop(); before.forEach((list, b) => { if (list.includes(a) && !seen.has(b)) { seen.add(b); todo.push(b); } }); } return seen; });
  const rank = times.map((time, k) => ({ longest: time, followers: after[k].size, weight: time + [...after[k]].reduce((a, b) => a + times[b], 0) })[by]), all = times.reduce((a, b) => a + b, 0), least = Math.ceil(all / cycle);
  const x = { tasks: tradeRows("name time after", times.map((v, k) => [names[k], hundred(v), before[k].length ? before[k].map((b) => names[b]).join(" ") : undefined])), cycle: hundred(cycle), by };
  const reply = ask("line_balance", x), rows = reply.answer?.tables?.[0].rows ?? [], stations = rows.length;
  tradeCheck("line_balance", x, { value: howMany(stations), steps: { "all work": Q(hundred(all)), "stations at least": howMany(least), "idle time": Q(hundred(stations * cycle - all)), "used in percent": Q(BigInt(all) * 100n, BigInt(stations || 1) * BigInt(cycle)), stations: howMany(stations) }, tables: null, test: (r) => {
    if (r.answer.tables[0].name !== "Stations" || r.answer.tables[0].columns.join("|") !== "station|tasks|time|idle") return "the table Stations is not as described";
    const done = new Set();
    for (const [k, [station, list, time, idle]] of rows.entries()) {
      let left = cycle; const can = () => times.map((_, q) => q).filter((q) => !done.has(q) && before[q].every((b) => done.has(b)) && times[q] <= left);
      for (const name of list.split(" ")) { const q = names.indexOf(name), free = can(); if (!free.includes(q)) return `${name} cannot be done in station ${k + 1}`; const first = free.reduce((a, b) => (rank[b] > rank[a] ? b : a)); if (first !== q) return `${names[first]} goes before ${name}`; done.add(q); left -= times[q]; }
      if (can().length) return `station ${k + 1} has room for ${names[can()[0]]}`;
      if (station !== String(k + 1) || !Q(time).eq(hundred(cycle - left)) || !Q(idle).eq(hundred(left))) return `station ${k + 1}: ${rows[k].join("/")}`;
    }
    if (done.size !== n) return "not every task is placed";
    return stations < least || (n <= 9 && stations < fewestStations(times, before, cycle)) ? "fewer stations than are possible" : "";
  } });
}
{ const good = { tasks: "A=5;B=2=A;C=3", cycle: "5", by: "longest" };
  for (const [x, why] of [[{ cycle: "4" }, /A|cycle/], [{ cycle: "0" }, /./], [{ tasks: "A=5=B;B=2=A" }, /./], [{ tasks: "A=5=A" }, /./], [{ tasks: "A=5=X" }, /X/], [{ tasks: "A=5;A=2" }, /A/], [{ tasks: "A=0" }, /./], [{ tasks: "A b=1" }, /blank/], [{ tasks: "" }, /./], [{ by: "shortest" }, /longest/]]) t.refuses("line_balance", { ...good, ...x }, why); }

// Productivity ---------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const n = t.pick(1, 6), past = t.chance(60), output = tradeNumber(false, 20000), then = past ? String(t.pick(1, 20000)) : undefined, rows = tradeNames(n, ["Hours", "Steel", "Strom", "बिजली"]).map((name) => { const many = tradeNumber(false, 900); return [name, many, tradeNumber(true, 300), past ? t.one([many, Q(many).mul(t.pick(20, 500)).div(100).round(9, "up").text()]) : undefined]; });
  if (rows.every((r) => Q(r[2]).sign === 0)) rows[0][2] = "4";
  const cost = (k) => sum(rows.map((r) => Q(r[k]).mul(r[2]))), now = Q(output).div(cost(1)), old = past ? Q(then).div(cost(3)) : null, change = (a, b) => a.sub(b).mul(100).div(b);
  tradeCheck("productivity", { output, inputs: tradeRows("name quantity price before", rows), output_before: then }, {
    value: now, steps: { "cost of all inputs": cost(1), ...(past ? { "cost of all inputs before": cost(3), "productivity before": old, "change in percent": change(now, old) } : {}), productivity: now },
    tables: { Inputs: { columns: ["input", "quantity", "cost", "output for one", ...(past ? ["before", "change in percent"] : [])], rows: [...rows.map((r) => { const a = Q(output).div(r[1]), b = past ? Q(then).div(r[3]) : null; return [r[0], Q(r[1]), Q(r[1]).mul(r[2]), a, ...(past ? [b, change(a, b)] : [])]; }), ["all", null, cost(1), now, ...(past ? [old, change(now, old)] : [])]] } } });
}
for (const x of [{ output: "0", inputs: "A=1=1" }, { output: "5", inputs: "A=0=1" }, { output: "5", inputs: "A=1=0" }, { output: "5", inputs: "A=1=-1" }, { output: "5", inputs: "A=1=1=2" }, { output: "5", inputs: "A=1=1", output_before: "4" }, { output: "5", inputs: "A=1=1=2;B=1=1", output_before: "4" }, { output: "5", inputs: "A=1=1=0", output_before: "4" }, { output: "5", inputs: "A=1=1;A=1=1" }, { output: "5", inputs: "" }])
  t.refuses("productivity", x);

// Control charts ---------------------------------------------------------------------------------------------------------------------------
// The table of the American Society for Testing and Materials, for samples of 2 to 10.
const CHART = { 2: [1.88, 0, 3.267], 3: [1.023, 0, 2.574], 4: [0.729, 0, 2.282], 5: [0.577, 0, 2.114], 6: [0.483, 0, 2.004], 7: [0.419, 0.076, 1.924], 8: [0.373, 0.136, 1.864], 9: [0.337, 0.184, 1.816], 10: [0.308, 0.223, 1.777] };
for (let i = 0; i < 350; i++) {
  const of = t.one(["mean", "range", "single", "part", "number", "faults", "faults-each"]), m = t.one([2, 3, 5, 12, 25]); let values, size, points, middle, limits, spread;
  const flat = (low, up) => () => [low, up], root = (x) => R.sqrt(x);
  if (of === "mean" || of === "range") {
    const n = t.pick(2, 10), calm = t.chance(60); size = String(n); values = Array.from({ length: n * m }, (_, k) => (t.chance(3) ? "0" : calm ? t.decimal(99, 101, 2) : Q(t.decimal(-20, 20, 3)).add(k > n * (m - 2) ? 60 : 0).text()));
    const samples = Array.from({ length: m }, (_, k) => values.slice(k * n, k * n + n).map((v) => Q(v))), ranges = samples.map((s) => s.reduce((a, b) => a.max(b)).sub(s.reduce((a, b) => a.min(b)))), [a2, d3, d4] = CHART[n].map((c) => Q(c)); spread = mean(ranges);
    if (of === "mean") { points = samples.map(mean); middle = mean(points); limits = flat(middle.sub(a2.mul(spread)), middle.add(a2.mul(spread))); } else { points = ranges; middle = spread; limits = flat(d3.mul(spread), d4.mul(spread)); }
  } else if (of === "single") {
    values = Array.from({ length: m }, () => (t.chance(6) ? "150.5" : t.decimal(-5, 9, 2))); points = values.map((v) => Q(v)); middle = mean(points); spread = mean(points.slice(1).map((p, k) => p.sub(points[k]).abs())); const wide = spread.mul(3).div("1.128"); limits = flat(middle.sub(wide), middle.add(wide));
  } else if (of === "part") {
    const sizes = values_(m, () => t.one([20, 50, 100, t.pick(5, 400)])), same = t.chance(40), most = t.one([3, 10, 100]); if (same) sizes.fill(sizes[0]); values = sizes.map((s) => String(Math.round(s * t.pick(0, most) / 100))); size = same && t.chance(60) ? String(sizes[0]) : sizes.join(" ");
    points = values.map((v, k) => Q(v).div(sizes[k])); middle = sum(values).div(sum(sizes)); limits = (k) => { const w = root(middle.mul(Q(1).sub(middle)).div(sizes[k])).mul(3); return [middle.sub(w).max(0), middle.add(w).min(1)]; };
  } else if (of === "number") {
    const n = t.pick(1, 300), most = t.one([4, 30, 100]); size = String(n); values = values_(m, () => String(Math.round(n * t.pick(0, most) / 100))); points = values.map((v) => Q(v)); middle = mean(points); const w = root(middle.mul(Q(1).sub(middle.div(n)))).mul(3); limits = flat(middle.sub(w).max(0), middle.add(w).min(n));
  } else if (of === "faults") { const most = t.one([1, 5, 60]); values = values_(m, () => String(t.pick(0, most))); points = values.map((v) => Q(v)); middle = mean(points); const w = root(middle).mul(3); limits = flat(middle.sub(w).max(0), middle.add(w)); }
  else {
    const sizes = values_(m, () => t.one(["1", "2.5", t.decimal(1, 90, 2)])), same = t.chance(40), most = t.one([2, 20]); if (same) sizes.fill(sizes[0]); values = sizes.map(() => String(t.pick(0, most))); size = same && t.chance(60) ? sizes[0] : sizes.join(" ");
    points = values.map((v, k) => Q(v).div(sizes[k])); middle = sum(values).div(sum(sizes)); limits = (k) => { const w = root(middle.div(sizes[k])).mul(3); return [middle.sub(w).max(0), middle.add(w)]; };
  }
  const rows = points.map((p, k) => { const [low, up] = limits(k), cut = (v) => v.round(15); return [String(k + 1), p, low, middle, up, cut(p).lt(cut(low)) || cut(p).gt(cut(up)) ? "yes" : null]; }), outside = howMany(rows.filter((r) => r[5]).length), one = rows.every((r) => r[2].round(15).eq(rows[0][2].round(15)) && r[4].round(15).eq(rows[0][4].round(15)));
  tradeCheck("control_chart", { of, values: values.join(" "), size }, { value: outside, slack: Q(6n, 10n ** 15n), tables: { Points: { columns: ["point", "value", "lower", "middle", "upper", "outside"], rows } }, test: (r) => {
    const right = { middle, ...(spread ? { [of === "single" ? "average difference" : "average range"]: spread } : {}), ...(one ? { "lower limit": rows[0][2], "upper limit": rows[0][4] } : {}), "points outside": outside }, names = r.answer.steps.map((s) => s.name);
    if (names.length !== Object.keys(right).length || names.at(-1) !== "points outside") return `the lines are ${names.join(", ")}`;
    for (const s of r.answer.steps) if (!right[s.name] || !tradeSame(s.value, right[s.name], Q(6n, 10n ** 15n))) return `the line "${s.name}" has ${s.value}, not ${right[s.name]}`;
    return "";
  } });
}
function values_(n, make) { return Array.from({ length: n }, make); }
// A limit is three times something, or an average range x up to 3.267, so its last decimal may be a few units off. But a point on a
// limit is inside. Three values of 0 have limits of 0. Ranges of 1.089, 0.911 and four times 0 have an average of 1 / 3 and an upper
// limit of 3.267 / 3 = 1.089, which is the first range. And 4 faults in 3 units beside 0 in 9: u = 1 / 3, and 1 / 3 + 3 x 1 / 3 = 4 / 3.
// The same with ten times these numbers.
for (const values of ["0 1.089 0 0.911 1 1 2 2 3 3 4 4", "0 10.89 0 9.11 1 1 2 2 3 3 4 4"]) tradeCheck("control_chart", { of: "range", values, size: "2" }, { value: ZILCH, slack: Q(6n, 10n ** 15n), tables: null });
tradeCheck("control_chart", { of: "faults-each", values: "4 0", size: "3 9" }, { value: ZILCH, slack: Q(6n, 10n ** 15n), tables: null });
tradeCheck("control_chart", { of: "faults", values: "0 0 0" }, { value: ZILCH, tables: null }); tradeCheck("control_chart", { of: "part", values: "5 5", size: "5" }, { value: ZILCH, tables: null });
for (const x of [{ of: "mean", values: "1 2 3", size: "2" }, { of: "mean", values: "1 2", size: "2" }, { of: "mean", values: "1 2 3 4" }, { of: "mean", values: "1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2", size: "11" }, { of: "range", values: "1 2 3 4", size: "1" }, { of: "single", values: "1" }, { of: "single", values: "1 2", size: "2" }, { of: "faults", values: "1 2", size: "2" }, { of: "faults", values: "1.5 2" }, { of: "faults", values: "-1 2" }, { of: "part", values: "3 6", size: "5" }, { of: "part", values: "3 4 5", size: "5 6" }, { of: "part", values: "3 4", size: "5.5" }, { of: "number", values: "3 4", size: "5 6" }, { of: "number", values: "3 4", size: "0" }, { of: "faults-each", values: "3 4" }, { of: "faults-each", values: "3 4", size: "0" }, { of: "x", values: "3 4" }])
  t.refuses("control_chart", x);

// When to service -------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const n = t.one([1, 2, 3, 4, 6, 10, 15]), cuts = Array.from({ length: n - 1 }, () => (t.chance(80) ? 100 * t.pick(0, 100) : t.pick(0, 10000))).sort((a, b) => a - b), ends = [...cuts, 10000], chances = ends.map((c, k) => Q(BigInt(c - (k ? ends[k - 1] : 0)), 100n));
  const machines = t.one(["100", "1", tradeNumber(false, 1000)]), failure = tradeNumber(false, 2000), service = t.chance(75) ? Q(failure).mul(t.pick(2, 60)).div(100).round(6).text() : tradeNumber(false, 2000);
  if (Q(service).sign === 0) continue;
  // born[d]: the machines that are new after period d. Each of them fails by its own age.
  const born = [Q(machines), ...chances.map(() => ZILCH)]; for (let d = 0; d < n; d++) chances.forEach((p, age) => { if (d + age + 1 <= n) born[d + age + 1] = born[d + age + 1].add(born[d].mul(p).div(100)); });
  let failed = ZILCH; const all = Q(machines).mul(service), plans = chances.map((_, k) => { failed = failed.add(born[k + 1]); const repairs = failed.mul(failure); return [String(k + 1), failed, all, repairs, all.add(repairs).div(k + 1)]; });
  const life = sum(chances.map((p, k) => p.mul(k + 1))).div(100), wait = Q(machines).mul(failure).div(life), best = tradeFirstBest(plans.map((p) => p[4]), (a, b) => a.lt(b)), low = plans[best][4], value = wait.cmp(low) <= 0 ? ZILCH : howMany(best + 1);
  tradeCheck("maintenance_plan", { machines, chances: chances.map((c) => c.text()).join(" "), service, failure }, { value, slack: wait.add(all).div(10n ** 20n), steps: { "average life": life, "cost when waiting": wait, "lowest cost with service": low, "service after": value },
    tables: { Plans: { columns: ["service after", "failures", "service", "repairs", "cost of one period"], rows: [...plans, ["never", null, null, null, wait]] } } });
}
// Equal costs: waiting costs 6 / 2 = 3, and so does service after 1 period. Of two equal plans it is the shorter one: after 1 period
// 10 x 3 = 30, after 2 (30 + 3 x 10) / 2 = 30, and waiting costs 10 / 2.7 x 10.
tradeCheck("maintenance_plan", { machines: "1", chances: "0 100", service: "3", failure: "6" }, { value: ZILCH, tables: null });
tradeCheck("maintenance_plan", { machines: "10", chances: "0 30 70", service: "3", failure: "10" }, { value: howMany(1), tables: null });
for (const x of [{ machines: "0" }, { chances: "50 40" }, { chances: "50 51" }, { chances: "110 -10" }, { service: "0" }, { failure: "0" }, { chances: "" }]) t.refuses("maintenance_plan", { machines: "10", chances: "50 50", service: "1", failure: "2", ...x });

// Spare parts ------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const year = tradeMaybe(() => t.one(["360", "250", "365.25"])), x = { parts: t.one([String(t.pick(1, 60)), "1"]), failures: t.one(["0.9", t.decimal("0.01", 4, 2), String(t.pick(1, 5))]), days: t.one([String(t.pick(1, 120)), "73", "365", "0.5"]), percent: t.one(["95", "99", "50", "99.9999", "0.5", t.decimal(1, "99.99", 2)]), a_year: year, price: tradeMaybe(() => tradeNumber(true, 5000)), round: t.one(tradeWays) };
  const expected = Q(x.parts).mul(x.failures).mul(x.days).div(year ?? 365); if (expected.gt(150)) continue;
  // The chances of 0, 1, 2, ... failures are to each other as 1, x, x^2 / 2, ... , and all of them together are 1. No e is needed.
  const size = [Q(1)]; while (size.length < expected.toNumber() + 5 || size.at(-1).cmp(Q(1n, 10n ** 40n)) > 0) size.push(R.trim(size.at(-1).mul(expected).div(size.length)));
  const every = sum(size), chance = size.map((c) => R.trim(c.div(every)));
  const rows = []; let enough = ZILCH; for (let s = 0; ; s++) { enough = enough.add(chance[s].mul(100)); rows.push([String(s), enough, sum(chance.slice(s + 1).map((c, k) => c.mul(k + 1))).round(12)]); if (enough.round(15).cmp(x.percent) >= 0) break; }
  const s = howMany(rows.length - 1);
  tradeCheck("spare_parts", x, { value: s, steps: { expected, "enough in percent": enough, ...(x.price === undefined ? {} : { "money in spare parts": tradeRound(x.round)(s.mul(x.price)) }), "spare parts": s }, tables: { "Spare parts": { columns: ["stock", "enough in percent", "short on average"], rows } } });
}
for (const x of [{ parts: "0" }, { failures: "0" }, { days: "0" }, { percent: "0" }, { percent: "100" }, { percent: "99.99999" }, { a_year: "0" }, { price: "-1" }]) t.refuses("spare_parts", { parts: "5", failures: "1", days: "30", percent: "95", ...x });

// Where to stand ------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 220; i++) {
  const n = t.one([1, 2, 3, 5, 9]), spot = () => t.one([() => String(t.pick(-20, 20)), () => t.decimal(-90, 90, 2), () => "0", () => String(t.pick(0, 5))])(), names = tradeNames(n, ["Pune", "Nashik", "München", "नागपुर"]), same = t.chance(8), one = [spot(), spot()], way = t.one(["straight", "streets"]);
  const places = names.map((name) => [name, ...(same ? one : [spot(), spot()]), t.one([String(t.pick(1, 200)), tradeNumber(false, 300), "10"])]), choices = tradeMaybe(() => tradeNames(t.pick(1, 4), ["Dhule", "Ort"]).map((name) => [name, ...(t.chance(15) ? places[0].slice(1, 3) : [spot(), spot()])]), 60);
  const loads = sum(places.map((p) => p[3])), far = (p, x, y) => { const a = Q(p[1]).sub(x), b = Q(p[2]).sub(y); return way === "streets" ? a.abs().add(b.abs()) : R.sqrt(a.mul(a).add(b.mul(b))).round(15); }, work = (x, y) => sum(places.map((p) => far(p, x, y).mul(p[3])));
  const middle = (k) => { if (way === "straight") return sum(places.map((p) => Q(p[k]).mul(p[3]))).div(loads); return Q([...places].sort((a, b) => Q(a[k]).cmp(b[k])).find((c) => sum(places.filter((p) => Q(p[k]).cmp(c[k]) <= 0).map((p) => p[3])).mul(2).cmp(loads) >= 0)[k]); };
  const x = middle(1), y = middle(2), value = work(x, y), others = (choices ?? []).map((c) => work(c[1], c[2])), best = choices ? tradeFirstBest(others, (a, b) => a.lt(b)) : 0, slack = loads.mul(TINY);
  if (way === "streets") t.holds("best_location", { places, way }, places.every((a) => places.every((b) => work(a[1], b[2]).cmp(value) >= 0)), "there is a better point than my own one");
  const tables = { Ways: { columns: ["place", "load", "way", "load x way"], rows: [...places.map((p) => { const f = far(p, x, y); return [p[0], Q(p[3]), undefined, f.mul(p[3])]; }), ["total", loads, null, value]] }, ...(choices ? { Choices: { columns: ["choice", "load x way", "more than the point in percent"], rows: choices.map((c, k) => [c[0], others[k], undefined]) } } : {}) };
  tradeCheck("best_location", { places: tradeRows("name x y load", places), way, choices: choices ? tradeRows("name x y", choices) : undefined }, { value, slack, tables, steps: { x, y, ...(choices ? { "best choice": others[best] } : {}), "load x way": value }, notes: choices ? { "best choice": { test: (note) => note === choices[best][0], toString: () => choices[best][0] } } : {}, test: (r) => {
    for (const [k, p] of places.entries()) if (Q(r.answer.tables[0].rows[k][2]).sub(far(p, x, y)).abs().cmp(TINY) > 0) return `the way to ${p[0]} is ${r.answer.tables[0].rows[k][2]}, not ${far(p, x, y)}`;
    for (const [k] of (choices ?? []).entries()) { const given = r.answer.tables[1].rows[k][2], right = value.sign ? others[k].sub(value).mul(100).div(value) : null; if (right ? !readNumber(given) || readNumber(given).sub(right).abs().cmp(TINY.add(slack.div(value).mul(right.abs().add(100)).mul(3))) > 0 : (given ?? "") !== "") return `choice ${k + 1}: ${given} percent more, not ${right}`; }
    return "";
  } });
}
for (const x of [{ places: "A=1=1=0" }, { places: "A=1=1=1;A=2=2=2" }, { places: "" }, { way: "air" }, { way: undefined }, { choices: "B=1=1;B=2=2" }]) t.refuses("best_location", { places: "A=1=1=5;C=2=2=5", way: "straight", ...x });

// Shops that do the same work ---------------------------------------------------------------------------------------------------------------------------
/** The highest c.x with A x <= b and x >= 0, where no b is below 0: { value, x, prices }, or null when there is no highest one. */
function simplexOf(A, b, c) {
  const m = A.length, n = c.length, T = A.map((row, i) => [...row, ...A.map((_, k) => Q(k === i ? 1 : 0)), Q(b[i])]), z = [...c.map((v) => Q(v).neg()), ...A.map(() => ZILCH), ZILCH], base = A.map((_, i) => n + i);
  for (;;) {
    const col = z.findIndex((v, k) => k < n + m && v.sign < 0); if (col < 0) break;
    let row = -1, best; for (let i = 0; i < m; i++) if (T[i][col].sign > 0) { const r = T[i].at(-1).div(T[i][col]); if (row < 0 || r.lt(best) || (r.eq(best) && base[i] < base[row])) { row = i; best = r; } }
    if (row < 0) return null;
    const p = T[row][col]; T[row] = T[row].map((v) => (v.sign ? v.div(p) : v)); base[row] = col;
    const clear = (line) => { const f = line[col]; if (f.sign) for (let k = 0; k < line.length; k++) if (T[row][k].sign) line[k] = line[k].sub(f.mul(T[row][k])); };
    T.forEach((line, i) => { if (i !== row) clear(line); }); clear(z);
  }
  const x = Array(n).fill(ZILCH); base.forEach((k, i) => { if (k < n) x[k] = T[i].at(-1); });
  return { value: z.at(-1), x, prices: z.slice(n, n + m) };
}
const dotOf = (a, b) => sum(a.map((v, k) => v.mul(b[k])));
/** One shop against others: prices v for what is used and u for what is given (and a start w when the size matters). */
function compareShop(one, others, free) {
  const line = (s) => [...s.uses.map((v) => v.neg()), ...s.gives, ...(free ? [Q(1), Q(-1)] : [])], got = simplexOf([...others.map(line), [...one.uses, ...one.gives.map(() => ZILCH), ...(free ? [ZILCH, ZILCH] : [])]], [...others.map(() => 0), 1], [...one.uses.map(() => ZILCH), ...one.gives, ...(free ? [Q(1), Q(-1)] : [])]);
  if (!got) return null;
  const n = one.uses.length, v = got.x.slice(0, n), u = got.x.slice(n, n + one.gives.length), w = free ? got.x.at(-2).sub(got.x.at(-1)) : ZILCH;
  return { part: got.value, weights: got.prices.slice(0, -1), v, u, w, gain: (s) => dotOf(u, s.gives).sub(dotOf(v, s.uses)).add(w) };
}
/** Weak duality: the weights show that the part is enough, and the prices that no smaller one is. */
function isProved(one, others, free, d) {
  const mix = (k, kind) => sum(others.map((s, j) => s[kind][k].mul(d.weights[j])));
  return d.weights.every((l) => l.sign >= 0) && (!free || sum(d.weights).eq(1)) && one.uses.every((x, k) => mix(k, "uses").cmp(x.mul(d.part)) <= 0) && one.gives.every((y, k) => mix(k, "gives").cmp(y) >= 0)
    && [...d.v, ...d.u].every((p) => p.sign >= 0) && dotOf(d.v, one.uses).cmp(1) <= 0 && others.every((s) => d.gain(s).sign <= 0) && dotOf(d.u, one.gives).add(d.w).eq(d.part);
}
function checkShops(shops, size) {
  const free = size === "any", x = { shops: tradeRows("name uses gives", shops.map((s) => [s.name, s.uses.map((v) => v.text()).join(" "), s.gives.map((v) => v.text()).join(" ")])), size };
  const all = shops.map((s) => compareShop(s, shops, free)), parts = all.map((d) => d.part.mul(100).round(10)), full = all.filter((d) => d.part.eq(1)).length;
  t.holds("efficiency_frontier", x, all.every((d, k) => isProved(shops[k], shops, free, d)), "my own weights and prices do not prove it");
  tradeCheck("efficiency_frontier", x, { value: howMany(full), steps: { "lowest efficiency in percent": parts.reduce((a, b) => a.min(b)), "average efficiency in percent": mean(parts), "shops with 100 percent": howMany(full) },
    tables: { Shops: { columns: ["name", "efficiency in percent", "compared with"], rows: shops.map((s, k) => [s.name, parts[k], all[k].part.eq(1) ? null : undefined]) } }, test: (r) => {
      for (const [k, d] of all.entries()) if (!d.part.eq(1)) {
        // Names have no blanks here. Every named shop must be a best one at these prices, and together they reach the same part.
        const named = (r.answer.tables[0].rows[k][2] ?? "").split(" "), peers = shops.filter((s) => named.includes(s.name));
        if (!named[0] || peers.length !== named.length) return `${shops[k].name} is compared with "${named.join(" ")}"`;
        if (peers.some((s) => d.gain(s).sign !== 0)) return `${shops[k].name} is compared with a shop that is not in any best mix (${named.join(" ")})`;
        const again = compareShop(shops[k], peers, free); if (!again || !again.part.eq(d.part)) return `${shops[k].name}: a mix of ${named.join(" ")} reaches ${again?.part.mul(100) ?? "nothing"}, not ${d.part.mul(100)}`;
      }
      return "";
    } });
  return all;
}
for (let i = 0; i < 110; i++) {
  const n = i < 4 ? 40 : t.one([2, 3, 4, 6, 8, 12]), a = t.pick(1, i < 4 ? 5 : 3), b = t.pick(1, i < 4 ? 5 : 3), some = t.one([() => t.pick(1, 9), () => t.pick(1, 500), () => t.decimal("0.5", 90, 2), () => t.decimal(1, 90000, 2)]);
  const shops = Array.from({ length: n }, (_, k) => ({ name: `${t.one(["North", "Süd", "दुकान", "R&D"])}${k + 1}`, uses: Array.from({ length: a }, () => Q(some())), gives: Array.from({ length: b }, () => Q(t.chance(8) ? 0 : some())) }));
  for (const s of shops) if (s.gives.every((g) => g.sign === 0)) s.gives[0] = Q(1);
  if (t.chance(25)) Object.assign(shops[n - 1], { uses: shops[0].uses.map((v) => v.mul(2)), gives: shops[0].gives }); // the same work with twice as much
  const same = checkShops(shops, "same"); checkShops(shops, "any");
  if (a === 1 && b === 1) { const best = shops.map((s) => s.gives[0].div(s.uses[0])).reduce((p, q) => p.max(q)); t.holds("efficiency_frontier", { shops }, shops.every((s, k) => same[k].part.eq(s.gives[0].div(s.uses[0]).div(best))), "with one input and one output it is the best ratio"); }
}
// Cooper, Seiford and Tone, Data Envelopment Analysis, table 1.1: eight stores with their employees and sales.
{ const E = [2, 3, 3, 4, 5, 5, 6, 8], S = [1, 3, 2, 3, 4, 2, 3, 5], right = ["50", "100", "66.6666666667", "75", "80", "40", "50", "62.5"];
  tradeCheck("efficiency_frontier", { shops: E.map((e, k) => `${"ABCDEFGH"[k]}=${e}=${S[k]}`).join(";"), size: "same" }, { value: howMany(1), tables: { Shops: { columns: ["name", "efficiency in percent", "compared with"], rows: right.map((v, k) => ["ABCDEFGH"[k], Q(v), k === 1 ? null : "B"]) } } }); }
for (const x of [{ shops: "A=1=1" }, { shops: "A=1=1;A=2=2" }, { shops: "A=1=1;B=0=2" }, { shops: "A=1=1;B=1=0" }, { shops: "A=1=1;B=1 2=2" }, { shops: "A=1=1;B=1=2 3" }, { shops: "A=1=-1;B=1=2" }, { shops: "A=1 1 1 1 1 1=1;B=1 1 1 1 1 1=2" }, { size: "small" }, { size: undefined }]) t.refuses("efficiency_frontier", { shops: "A=1=1;B=2=3", size: "same", ...x });

// Working together ------------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const times = t.list(1, 6, () => (t.chance(20) ? "-" : "") + t.one([String(t.pick(1, 20)), tradeNumber(false, 60)])), done = tradeMaybe(() => t.one(["0", "50", "99.99", t.decimal(0, 99, 2)])), speed = sum(times.map((v) => Q(1).div(v)));
  if (speed.sign <= 0) { t.refuses("work_together", { times: times.join(" "), done }); continue; }
  const time = Q(100).sub(done ?? 0).div(100).div(speed);
  t.holds("work_together", { times, done }, sum(times.map((v) => time.div(v))).mul(100).add(done ?? 0).eq(100), "after my own time the job is not done");
  tradeCheck("work_together", { times: times.join(" "), done }, { value: time, steps: { "done in one unit of time": speed, time } });
}
for (const x of [{ times: "0" }, { times: "3 -3" }, { times: "" }, { times: "3", done: "100" }, { times: "3", done: "-1" }, { times: Array(101).fill("2").join(" ") }]) t.refuses("work_together", x);

// What an order cost ------------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const round = t.one(tradeWays), put = tradeRound(round), units = tradeNumber(false, 400), made = tradeMaybe(() => t.one(["0", tradeNumber(true, 400), units])), n = t.pick(1, 6);
  const lines = tradeNames(n, ["Steel", "Welding", "Öl", "काम"]).map((name) => [name, tradeNumber(true, 600), tradeNumber(true, 300), tradeNumber(true, 600), tradeNumber(true, 300)]);
  const rows = lines.map(([name, p, pp, u, r]) => { const plan = put(Q(p).mul(pp)), allowed = put(Q(p).mul(pp).mul(made ?? units).div(units)), real = put(Q(u).mul(r)), by = put(Q(u).mul(Q(r).sub(pp))), off = real.sub(allowed); return [name, plan, allowed, real, off, by, off.sub(by)]; }), total = Array.from({ length: 6 }, (_, k) => sum(rows.map((r) => r[k + 1]))), out = Q(made ?? units);
  tradeCheck("work_order_cost", { lines: tradeRows("name planned planned_price used price", lines), units, made, round }, { value: total[2], steps: { plan: total[0], allowed: total[1], difference: total[3], "by price": total[4], "by quantity": total[5], "planned cost of one": total[0].div(units), ...(out.sign ? { "real cost of one": total[2].div(out) } : {}), "real cost": total[2] },
    tables: { Order: { columns: ["line", "plan", "allowed", "real", "difference", "by price", "by quantity"], rows: [...rows, ["total", ...total]] } } });
}
for (const x of [{ units: "0" }, { made: "-1" }, { lines: "A=1=1=1=1;A=1=1=1=1" }, { lines: "A=-1=1=1=1" }, { lines: "A=1=1=1=-1" }, { lines: "" }]) t.refuses("work_order_cost", { lines: "A=1=1=1=1", units: "5", ...x });

// What stoppages cost -------------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const round = t.one(tradeWays), put = tradeRound(round), same = t.chance(10), stops = tradeNames(t.pick(1, 6), ["Breakdown", "No material", "Störung", "बंद"]).map((name) => [name, same ? "2" : t.one([String(t.pick(0, 30)), tradeNumber(true, 50)]), same ? "3" : t.one([tradeNumber(true, 9), t.decimal(0, 5, 2)]), tradeMaybe(() => (same ? "0" : tradeNumber(true, 3000)))]);
  const x = { pieces: t.one([String(t.pick(0, 400)), t.decimal(0, 90, 1)]), margin: tradeMaybe(() => t.one([String(t.pick(0, 90)), t.decimal(0, 50, 2)])), idle: tradeMaybe(() => tradeNumber(true, 900)) };
  const rows = stops.map(([name, n, h, r]) => { const lost = Q(n).mul(h), a = put(lost.mul(x.pieces).mul(x.margin ?? 0)), b = put(lost.mul(x.idle ?? 0)), c = put(Q(n).mul(r ?? 0)); return [name, Q(n), lost, a, b, c, a.add(b).add(c)]; }), total = Array.from({ length: 6 }, (_, k) => sum(rows.map((r) => r[k + 1]))), [times, lost, , , , cost] = total;
  const planned = tradeMaybe(() => (t.chance(10) && lost.sign ? lost.text() : lost.add(tradeNumber(false, 500)).round(6, "up").text()), lost.lt(10n ** 9n) ? 60 : 0), share = (c) => (cost.sign ? c.mul(100).div(cost) : null), sorted = []; for (const r of rows) { const at = sorted.findIndex((o) => r[6].gt(o[6])); if (at < 0) sorted.push(r); else sorted.splice(at, 0, r); }
  const ran = planned ? Q(planned).sub(lost) : null;
  tradeCheck("downtime_cost", { stops: tradeRows("name times hours repair", stops), ...x, planned_hours: planned, round }, { value: cost, steps: { "hours lost": lost, "pieces not made": lost.mul(x.pieces), ...(ran ? { "running in percent": ran.mul(100).div(planned), ...(times.sign ? { "hours between two stops": ran.div(times), "hours of one stop": lost.div(times) } : {}) } : {}), cost },
    tables: { Stoppages: { columns: ["cause", "times", "hours lost", "lost margin", "idle", "repairs", "cost", "in percent"], rows: [...sorted.map((r) => [...r, share(r[6])]), ["total", ...total, share(cost)]] } } });
}
for (const x of [{ stops: "A=-1=1" }, { stops: "A=1=-1" }, { stops: "A=1=1;A=1=1" }, { stops: "" }, { pieces: "-1" }, { margin: "-1" }, { planned_hours: "1" }, { planned_hours: "0" }]) t.refuses("downtime_cost", { stops: "A=1=2", pieces: "5", ...x });

t.end();
