// Claim: the cheapest transport, tasks for people, the network of a project and the price of being faster give what their
// descriptions say.
//
// How the right values are worked out:
//   transport_plan     the plan in the reply must empty the sources and fill the places. That it is the best one is proven from
//                      it alone: no goods can be sent round in a circle with a gain, so there are prices for all places, and
//                      both sums are the same (plan_tools.mjs). When no plan exists, a set of sources shows why.
//   assignment_plan    the same proof, and for small ones all ways to share out the tasks are tried
//   project_network    all paths through the network are listed (small ones), or walked task by task (large ones)
//   crash_project      every path must become short enough: a plan under limits with one limit for each path, and its proof
//
//   node proof/networks.mjs [seed] [--spoil]
import { Q, R, ask, sum } from "./kit.mjs";
import { examples } from "./rounding.mjs";
import { project, coin } from "./project_tools.mjs";
import { best, flow } from "./plan_tools.mjs";

const t = project("networks");
const N = (n) => Q(n), UNIT = 10000n;
const plain = (x) => Q(String(x).replace(/,/g, ""));
const table = (reply, name) => reply.answer.tables.find((x) => x.name === name);
const units = (x) => { const y = Q(x).mul(UNIT); if (y.bottom !== 1n) throw new Error(`more than 4 decimals: ${x}`); return y.top; };
const gridText = (rows) => rows.map((r) => r.map((x) => x ?? "no").join(" ")).join(";");

// Transport ----------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 230; n++) {
  const big = t.chance(3), a = big ? t.pick(20, 60) : t.pick(1, 5), b = big ? t.pick(20, 60) : t.pick(1, 5), goal = t.one(["lowest", "lowest", "highest"]), one = t.one([() => String(t.pick(1, 9)), () => String(t.pick(0, 40)), () => t.decimal(0, 100, 4), () => t.decimal(-20, 50)]), gaps = t.chance(25) ? 30 : 0;
  const much = t.one([() => String(t.pick(1, 9) * 10), () => String(t.pick(0, 50)), () => t.decimal(0, 1000, 4)]), there = Array.from({ length: a }, much), needed = Array.from({ length: b }, much), ways = there.map(() => needed.map(() => (t.chance(gaps) ? null : one())));
  if (t.chance(35)) { const more = sum(there.map((x) => Q(x))).sub(sum(needed.map((x) => Q(x)))); if (more.sign > 0) needed[b - 1] = Q(needed[b - 1]).add(more).text(); else there[a - 1] = Q(there[a - 1]).sub(more).text(); }
  const all = sum(there.map((x) => Q(x))), wants = sum(needed.map((x) => Q(x))), rest = all.sub(wants), inputs = { sources: t.rows(["name", "amount"], there.map((x, i) => ({ name: `From${i + 1}`, amount: x }))), places: t.rows(["name", "amount"], needed.map((x, i) => ({ name: `To${i + 1}`, amount: x }))), costs: gridText(ways), ...t.maybe("goal", goal, "lowest") };
  // The plain problem with a place for what stays and a source for what is missing
  const sign = goal === "lowest" ? 1n : -1n, full = ways.map((r) => [...r.map((x) => (x === null ? null : sign * units(x))), ...(rest.sign > 0 ? [0n] : [])]), from = there.map(units), to = needed.map(units);
  if (rest.sign > 0) to.push(units(rest)); if (rest.sign < 0) { from.push(units(rest.neg())); full.push(to.map(() => 0n)); }
  if (gaps && !big) { // no plan: some sources together have more than all places that they can reach
    let none = false; for (let m = 1; m < 2 ** from.length; m++) { let has = 0n, reach = 0n; from.forEach((x, i) => { if ((m >> i) & 1) has += x; }); to.forEach((x, j) => { if (full.some((r, i) => (m >> i) & 1 && r[j] !== null)) reach += x; }); if (has > reach) none = true; }
    if (none) { t.refuses("transport_plan", inputs); continue; }
  }
  if (gaps && big) continue;
  const names = [...there.map((_, i) => `From${i + 1}`), "missing"], places = [...needed.map((_, i) => `To${i + 1}`), ...(rest.sign > 0 ? ["not sent"] : [])], steps = { there: all, needed: wants, ...(rest.sign > 0 ? { "not sent": rest } : rest.sign < 0 ? { missing: rest.neg() } : {}) };
  t.ask("transport_plan", inputs, { steps, none: [...(rest.sign > 0 ? [] : ["not sent"]), ...(rest.sign < 0 ? [] : ["missing"])], open: ["Plan"], judged: true, more: (r) => {
    const plan = table(r, "Plan"), sent = full.map((x) => x.map(() => 0n)); let cost = Q(0), goods = Q(0), before = -1;
    if (plan.columns.join("|") !== "from|to|amount|cost of one|cost") return "other columns";
    for (const x of plan.rows.slice(0, -1)) {
      const i = names.indexOf(x[0]), j = places.indexOf(x[1]), at = i * 1000 + j; if (i < 0 || j < 0 || i >= full.length || full[i][j] === null || plain(x[2]).sign <= 0) return `a row that cannot be: ${x.join(" | ")}`;
      if (at <= before) return "the rows are in another order"; before = at; sent[i][j] = units(x[2]);
      const each = i < a && j < b ? Q(ways[i][j]) : Q(0); if (!plain(x[3]).eq(each) || !plain(x[4]).eq(each.mul(plain(x[2])))) return `the cost does not fit: ${x.join(" | ")}`;
      cost = cost.add(plain(x[4])); goods = goods.add(plain(x[2]));
    }
    const last = plan.rows.at(-1); if (last[0] !== "total" || !plain(last[2]).eq(goods) || !plain(last[4]).eq(cost)) return "the last row is not the total";
    if (from.some((x, i) => x !== sent[i].reduce((p, q) => p + q, 0n))) return "a source is not empty"; if (to.some((x, j) => x !== sent.reduce((p, q) => p + q[j], 0n))) return "a place does not have what it needs";
    if (!plain(r.value).eq(cost)) return `the plan costs ${cost}, and the value is ${r.value}`;
    const end = r.answer.steps.at(-1); if (end.name !== (goal === "lowest" ? "cost" : "result") || !plain(end.value).eq(cost)) return `the last line is ${end.name} ${end.value}`;
    const proof_ = flow(full, sent); if (!proof_.best) return "there is a better plan";
    return (proof_.single ? /no other plan/ : /another plan is just as good/).test(end.note) ? "" : `there is ${proof_.single ? "one best plan" : "another plan as good"}, and the note says: ${end.note}`;
  } });
}
for (const bad of [{ sources: "" }, { places: "" }, { costs: "" }, { costs: "1 2" }, { costs: "1 2;3" }, { costs: "1 2;3 4;5 6" }, { costs: "1 2;3 x" }, { sources: "A=-5;B=5" }, { sources: "A=5;A=5" }, { places: "X=5;X=5" }, { goal: "x" }, { costs: "no no;1 2" }, { costs: "1 2;3 1000000001" }, { costs: "1 2;3 1.00001" }, { sources: "A=1000000001;B=5" }]) t.refuses("transport_plan", { sources: "A=5;B=5", places: "X=6;Y=4", costs: "1 2;3 4", ...bad });

// Tasks for people -----------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 220; n++) {
  const big = t.chance(3), a = big ? t.pick(20, 50) : t.pick(1, 6), b = big ? t.pick(20, 50) : t.chance(50) ? a : t.pick(1, 6), goal = t.one(["lowest", "highest"]), one = t.one([() => String(t.pick(1, 9)), () => String(t.pick(0, 50)), () => t.decimal(-100, 100, 4)]), gaps = !big && t.chance(30) ? 35 : 0, m = Array.from({ length: a }, () => Array.from({ length: b }, () => (t.chance(gaps) ? null : one())));
  const inputs = { people: m.map((_, i) => `P${i + 1}`).join(" "), tasks: m[0].map((_, j) => `T${j + 1}`).join(" "), numbers: gridText(m), ...t.maybe("goal", goal, "lowest") }, pairs = Math.min(a, b), up = goal === "highest";
  let top = null, count = 0;
  if (!big) { // all ways; who has no task gets -1
    const walk = (i, used, made, s) => { if (made + a - i < pairs) return; if (i === a) { if (made < pairs) return; if (top === null || (up ? s.gt(top) : s.lt(top))) { top = s; count = 1; } else if (s.eq(top)) count += 1; return; } if (a > b) walk(i + 1, used, made, s); for (let j = 0; j < b; j++) if (m[i][j] !== null && !used.has(j)) walk(i + 1, new Set([...used, j]), made + 1, s.add(m[i][j])); };
    walk(0, new Set(), 0, Q(0));
    if (top === null) { t.refuses("assignment_plan", inputs); continue; }
  }
  t.ask("assignment_plan", inputs, { value: top ?? undefined, steps: { pairs: N(pairs), ...(top ? { sum: top } : {}) }, no_tables: b > a ? [] : ["Left over"], open: ["Plan"], judged: true, more: (r) => {
    const plan = table(r, "Plan"), sent = m.map((x) => [...x.map(() => 0n), ...(a > b ? [1n] : [])]), done = new Set(); let s = Q(0);
    if (plan.columns.join("|") !== "who|task|number" || plan.rows.length !== a + 1) return "other columns or rows";
    for (let i = 0; i < a; i++) { const [who, task, number] = plan.rows[i]; if (who !== `P${i + 1}`) return "other people"; if (!task) { if (number) return "a number without a task"; continue; } const j = Number(task.slice(1)) - 1; if (!m[i][j] || done.has(j) || !plain(number).eq(m[i][j])) return `a pair that cannot be: ${plan.rows[i].join(" | ")}`; done.add(j); sent[i][j] = 1n; if (a > b) sent[i][b] = 0n; s = s.add(number); }
    if (done.size !== pairs || !plain(plan.rows[a][2]).eq(s) || !plain(r.value).eq(s)) return "the pairs or their sum do not fit";
    if (b > a) { const left = table(r, "Left over"); if (left.columns.join("|") !== "task" || left.rows.map((x) => x[0]).join(" ") !== m[0].map((_, j) => j).filter((j) => !done.has(j)).map((j) => `T${j + 1}`).join(" ")) return "other tasks are left over"; }
    const full = m.map((x) => [...x.map((v) => (v === null ? null : (up ? -1n : 1n) * units(v))), ...(a > b ? [0n] : [])]); if (b > a) { full.push(m[0].map(() => 0n)); sent.push(m[0].map((_, j) => (done.has(j) ? 0n : 1n))); }
    const proof_ = flow(full, sent); if (!proof_.best) return "there is a better plan"; if (!big && proof_.single !== (count === 1)) throw new Error("the proof itself is wrong: one plan or several");
    const note = r.answer.steps.at(-1).note; return (proof_.single ? /no other plan/ : /another plan is just as good/).test(note) ? "" : `there is ${proof_.single ? "one best plan" : "another plan as good"}, and the note says: ${note}`;
  } });
}
for (const bad of [{ people: "" }, { tasks: "" }, { numbers: "" }, { numbers: "1 2" }, { numbers: "1 2;3" }, { numbers: "1 no;2 no" }, { numbers: "no no;1 2" }, { people: "A A" }, { tasks: "X X" }, { numbers: "1 2;3 y" }, { numbers: "1 2;3 1000000001" }, { goal: "x" }]) t.refuses("assignment_plan", { people: "A B", tasks: "X Y", numbers: "1 2;3 4", ...bad });

// Networks ------------------------------------------------------------------------------------------------------------------------------
/** Tasks that only follow earlier ones, and then shown in any order. */
function net(many, times, chance) { const list = []; for (let i = 0; i < many; i++) list.push({ name: `K${i + 1}`, ...times(), after: list.filter((_, k) => i - k < 30 && t.chance(chance)).map((x) => x.name) }); return list; }
const mixed = (list) => { const all = [...list]; if (t.chance(50)) for (let i = all.length - 1; i > 0; i--) { const j = t.pick(0, i); [all[i], all[j]] = [all[j], all[i]]; } return all; };
function pathsOf(list, most = 5000) { // every way from a task without one before it to a task without one after it
  const next = new Map(list.map((x) => [x.name, list.filter((y) => y.after.includes(x.name))])), out = [];
  const walk = (x, way) => { if (out.length > most) return; const go = next.get(x.name); if (!go.length) out.push([...way, x]); for (const y of go) walk(y, [...way, x]); };
  for (const x of list) if (!x.after.length) walk(x, []);
  return out.length > most ? null : out;
}
const highest = (list) => list.reduce((a, b) => a.max(b), Q(0));
for (let n = 0; n < 210; n++) {
  const many = t.chance(4) ? t.pick(60, 300) : t.pick(1, 9), fine = t.chance(40), flat = t.chance(25), pert = t.chance(50);
  const list = net(many, () => { const time = flat ? String(t.pick(0, 3)) : fine ? t.decimal(0, 30, 4) : String(t.pick(1, 20)); if (!pert || t.chance(30)) return { time }; return { time, best: Q(time).percent(t.pick(20, 100)).round(4, "down").text(), worst: Q(time).percent(t.pick(100, 300)).round(4, "up").text() }; }, many > 20 ? 6 : t.pick(20, 60));
  for (const x of list) { x.long = x.worst === undefined ? Q(x.time) : Q(x.best).add(Q(x.time).mul(4)).add(x.worst).div(6); x.spread = x.worst === undefined ? Q(0) : Q(x.worst).sub(x.best).div(6).pow(2); }
  const ways = many > 20 ? null : pathsOf(list), lengthOf = (way) => sum(way.map((x) => x.long)), name = new Map(list.map((x) => [x.name, x]));
  let length, critical = [], most;
  if (ways) {
    length = highest(ways.map(lengthOf)); critical = ways.filter((w) => lengthOf(w).eq(length)); most = highest(critical.map((w) => sum(w.map((x) => x.spread))));
    for (const x of list) { const mine = ways.filter((w) => w.includes(x)); x.start = highest(mine.map((w) => lengthOf(w.slice(0, w.indexOf(x))))); x.late = length.sub(highest(mine.map((w) => lengthOf(w.slice(w.indexOf(x)))))); }
  } else {
    for (const x of list) x.start = highest(x.after.map((k) => name.get(k).start.add(name.get(k).long)));
    length = highest(list.map((x) => x.start.add(x.long)));
    for (const x of [...list].reverse()) x.late = list.filter((y) => y.after.includes(x.name)).map((y) => y.late).reduce((a, b) => a.min(b), length).sub(x.long);
    for (const x of list) { const back = x.after.map((k) => name.get(k)).filter((k) => k.start.add(k.long).eq(x.start) && k.start.eq(k.late)); x.sum = highest(back.map((k) => k.sum)).add(x.spread); }
    most = highest(list.filter((x) => x.start.eq(x.late) && x.start.add(x.long).eq(length) && !list.some((y) => y.after.includes(x.name))).map((x) => x.sum));
  }
  const by = t.chance(50) ? undefined : t.one([length.round(4).text(), length.percent(t.pick(80, 125)).round(2).text(), "0"]), asked = mixed(list), sd = R.sqrt(most), some = list.some((x) => x.worst !== undefined), steps = {};
  if (some) { steps.variance = most; steps["standard deviation"] = sd; }
  if (by !== undefined) steps["chance to finish in time"] = most.sign ? { near: R.normal(Q(by).sub(length).div(sd)).mul(100), by: Q("0.000000000001") } : Q(Q(by).lt(length) ? 0 : 100);
  steps.length = length;
  t.ask("project_network", { tasks: t.rows(["name", "time", "after", "best", "worst"], asked.map((x) => ({ name: x.name, time: x.time, after: x.after.length ? x.after.join(" ") : undefined, best: x.best, worst: x.worst }))), by }, { value: length, steps, none: [...(some ? [] : ["variance", "standard deviation"]), ...(by === undefined ? ["chance to finish in time"] : [])],
    tables: { Tasks: { columns: ["task", "time", "earliest start", "earliest finish", "latest start", "latest finish", "total float", "free float", "critical"], rows: asked.map((x) => { const after = list.filter((y) => y.after.includes(x.name)).map((y) => y.start).reduce((a, b) => a.min(b), length); return [x.name, x.long, x.start, x.start.add(x.long), x.late, x.late.add(x.long), x.late.sub(x.start), after.sub(x.start).sub(x.long), x.late.eq(x.start) ? "yes" : "no"]; }) } }, open: ["Critical paths"],
    more: (r) => {
      const shown = table(r, "Critical paths"); if (shown.columns.join("|") !== "path|standard deviation") return "other columns"; if (new Set(shown.rows.map((x) => x[0])).size !== shown.rows.length) return "a path stands there twice";
      if (ways && shown.rows.length !== Math.min(20, critical.length)) return `${shown.rows.length} critical paths, not ${critical.length}`; if (!shown.rows.length || shown.rows.length > 20) return "no critical path, or more than 20";
      for (const [text, deviation] of shown.rows) { const way = text.split(" > ").map((x) => name.get(x)); if (way.some((x) => !x) || way[0].after.length || way.some((x, i) => i && !x.after.includes(way[i - 1].name)) || !lengthOf(way).eq(length)) return `no critical path: ${text}`; if (plain(deviation).sub(R.sqrt(sum(way.map((x) => x.spread)))).abs().gt(sd.max(1).div(10n ** 13n))) return `the deviation of ${text} is ${deviation}`; }
      return "";
    } });
}
// Hillier and Lieberman, Reliable Construction: 44 weeks, A B C E F J L N
t.ask("project_network", { tasks: "A=2;B=4=A;C=10=B;D=6=C;E=4=C;F=5=E;G=7=D;H=9=E G;I=7=C;J=8=F I;K=4=J;L=5=J;M=2=H;N=6=K L" }, { value: Q(44), tables: { "Critical paths": { columns: ["path", "standard deviation"], rows: [["A > B > C > E > F > J > L > N", Q(0)]] } } });
for (const bad of [{ tasks: "" }, { tasks: "A=5=B" }, { tasks: "A=5=B;B=5=A" }, { tasks: "A=5=A" }, { tasks: "A=-5" }, { tasks: "A=5;A=6" }, { tasks: "A=5==4" }, { tasks: "A=5===6" }, { tasks: "A=5==6=7" }, { tasks: "A=5==4=4.5" }, { tasks: "A=5==-1=6" }, { by: "-1" }, { tasks: "A=1000000001" }, { tasks: "A=1.00001" }, { tasks: Array.from({ length: 301 }, (_, i) => `A${i}=1`).join(";") }]) t.refuses("project_network", { tasks: "A=5;B=6=A", ...bad });

// Faster at a price ---------------------------------------------------------------------------------------------------------------------------
for (let n = 0; n < 170; n++) {
  const list = net(t.chance(5) ? t.pick(10, 13) : t.pick(1, 7), () => { const time = t.chance(25) ? t.decimal(0, 20, t.pick(1, 4)) : String(t.pick(1, 15)); return { time, shortest: t.chance(15) ? time : Q(time).percent(t.pick(0, 100)).round(t.chance(70) ? 0 : 2, "down").text(), cost: t.one([String(t.pick(1, 9) * 50), String(t.pick(0, 9)), t.decimal(0, 500, 4)]) }; }, t.pick(20, 55)), ways = pathsOf(list, 60); if (!ways) continue;
  const timeOf = (w, k) => sum(w.map((x) => Q(x[k]))), now = highest(ways.map((w) => timeOf(w, "time"))), least = highest(ways.map((w) => timeOf(w, "shortest"))), round = t.way(), m = (x) => coin(x, round);
  /** The lowest cost at which every path is short enough. */
  const costAt = (long) => { const r = best(list.map((x) => x.cost), [...ways.map((w) => ({ a: list.map((x) => (w.includes(x) ? 1 : 0)), sign: "least", b: timeOf(w, "time").sub(long) })), ...list.map((x, i) => ({ a: list.map((_, k) => (k === i ? 1 : 0)), sign: "most", b: Q(x.time).sub(x.shortest) }))], "lowest"); return r.kind === "best" ? r.value : null; };
  const how = t.one(["length", "saved", "both"]), length = how === "saved" ? undefined : t.one([now.text(), least.text(), least.add(now.sub(least).percent(t.pick(0, 110))).round(3, "up").text(), now.add(5).text()]), saved = how === "length" ? undefined : t.one([t.one(list).cost, String(t.pick(0, 12) * 50), t.decimal(0, 900, 4)]);
  const tasks = mixed(list), inputs = { tasks: t.rows(["name", "time", "shortest", "cost", "after"], tasks.map((x) => ({ name: x.name, time: x.time, shortest: x.shortest, cost: x.cost, after: x.after.join(" ") || undefined }))), length, saved, ...t.maybe("round", round, "2") };
  // The price of one unit of time less at a length: the lowest cost of a hair less. The time stops where it reaches what is saved.
  let then;
  if (length !== undefined) then = now.min(length);
  const first = ask("crash_project", inputs), priced = first.ok ? table(first, "Prices").rows.map((r) => r.map(plain)) : [];
  if (then === undefined) { const stop = priced.find((r) => !r[2].lt(saved)); then = stop ? stop[0] : least; }
  const cost = costAt(then), won = now.sub(then).mul(saved ?? 0), steps = { "length now": now, "shortest possible": least, "length then": then, ...(saved === undefined ? {} : { "saved by the shorter time": m(won), "gained in all": m(won.sub(cost)) }), cost: m(cost) };
  t.ask("crash_project", inputs, { value: cost, round, steps, none: saved === undefined ? ["saved by the shorter time", "gained in all"] : [], open: ["Tasks", "Prices"], more: (r) => {
    const rows = table(r, "Tasks").rows, prices = table(r, "Prices"); if (table(r, "Tasks").columns.join("|") !== "task|time now|shorter by|time then|cost" || prices.columns.join("|") !== "from|to|cost of one") return "other columns";
    let paid = Q(0); const own = new Map();
    for (const [i, x] of tasks.entries()) { const [name, time, less, rest, c] = rows[i] ?? [], by = plain(less); if (name !== x.name || !plain(time).eq(x.time) || by.sign < 0 || !plain(rest).eq(Q(x.time).sub(by)) || plain(rest).lt(x.shortest)) return `the row of ${x.name} does not fit: ${(rows[i] ?? []).join(" | ")}`; const right = m(by.mul(x.cost)); if (![...(right instanceof Set ? right : [right])].some((y) => plain(c).sub(y.exact ?? y).abs().lt("0.000000000001"))) return `the cost of ${x.name} is ${c}`; paid = paid.add(by.mul(x.cost)); own.set(x, plain(rest)); }
    if (!paid.eq(cost)) return `the tasks cost ${paid}, and it can be done for ${cost}`;
    if (!highest(ways.map((w) => sum(w.map((x) => own.get(x))))).eq(then)) return "with these times the project has another length";
    let at = now, all = Q(0), before = null; // the table of prices is the whole curve of the lowest cost
    for (const [from, to, one] of prices.rows.map((x) => x.map(plain))) { if (!from.eq(at) || !to.lt(from) || (before && one.cmp(before) <= 0)) return "the prices do not follow each other"; const half = from.add(to).div(2); if (!costAt(half).eq(all.add(from.sub(half).mul(one)))) return `the price from ${from} to ${to} is not ${one}`; all = all.add(from.sub(to).mul(one)); if (!costAt(to).eq(all)) return `the lowest cost at ${to} is not ${all}`; at = to; before = one; }
    return at.eq(least) ? "" : `the prices end at ${at}, and not at ${least}`;
  } });
}
// Hillier and Lieberman, Reliable Construction: from 44 to 40 weeks costs 140000 (J and F)
t.ask("crash_project", { tasks: "A=2=1=100;B=4=2=50=A;C=10=7=80=B;D=6=4=40=C;E=4=3=160=C;F=5=3=40=E;G=7=4=40=D;H=9=6=60=E G;I=7=5=30=C;J=8=6=30=F I;K=4=3=40=J;L=5=3=50=J;M=2=1=100=H;N=6=3=60=K L", length: "40" }, { value: Q(140), round: "2" });
for (const bad of [{ tasks: "" }, { length: undefined }, { length: "2" }, { length: "-1" }, { length: undefined, saved: "-1" }, { tasks: "A=5=6=10" }, { tasks: "A=5=-1=10" }, { tasks: "A=5=3=-10" }, { tasks: "A=5=3=10=B" }, { tasks: "A=5=3=10=B;B=5=3=10=A" }, { tasks: "A=5=3=1;A=5=3=1" }, { tasks: Array.from({ length: 61 }, (_, i) => `A${i}=5=3=1`).join(";") }]) t.refuses("crash_project", { tasks: "A=5=3=10;B=2=1=5=A", length: "6", ...bad });

const MINE = ["transport_plan", "assignment_plan", "project_network", "crash_project"];
examples(t, (f) => MINE.includes(f.name));
t.end();
