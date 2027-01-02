// Claim: what partners get when a profit is shared, when somebody joins, leaves or dies, and when a firm is closed or sold;
// what branches, departments, consignments and deals bring; and bills, due dates and running accounts are right.
//
// How the right values are worked out, with exact fractions only:
//   sharing      each part is worked out and rounded, and the last one that is not 0 takes what is left, so that all parts
//                are the whole. Ratios are made into parts of one first.
//   closing      the money is followed: what came in less what went to others is what the partners have together.
//   bit by bit   the level method: everybody's capital for one share is a column of water, and the highest ones are let down
//                first. The level is found by going down from one column to the next. With the largest loss the partners whose
//                capital is used up are taken out one after another.
//   consignment  one piece at a time where a part of the goods is asked: the cost of the good pieces over their number.
//   bills        days are counted one by one on the calendar, months of 30 days by the definitions of ISDA and of SIA.
// Between replies: the same by another function, all parts of a firm together, and a change that must not change anything.
//
//   node proof/partners.mjs             the same cases for everybody
//   node proof/partners.mjs 7           other cases
//   node proof/partners.mjs --spoil     changes every 50th reply, and must find all of these
import { proof, Q, sum, ask, day, dayText } from "./kit.mjs";
import { ACCOUNT, Books, ZERO, balances, column, differs, first, money, num, some, table, write } from "./sheets.mjs";

const t = proof("partners");
const ROUNDS = [["2", 2, "half-up"], ["0", 0, "half-up"], ["2 half even", 2, "half-even"], ["2 half down", 2, "half-down"], ["2 down", 2, "down"], ["0 up", 0, "up"], ["3 half up", 3, "half-up"]];
const rounding = () => { if (t.chance(40)) return { round: undefined, r: (x) => x.round(2) }; const [round, places, how] = t.one(ROUNDS); return { round, r: (x) => x.round(places, how) }; };
const NAMES = ["Asha", "Ravi", "Meera", "Zoë", "A. Khan", "B & Sons", "Li Wei", "Omar"];
const people = (least, most) => some(t, NAMES, least, most);
const isNumber = (x) => /^-?\d+(\.\d+)?$/.test(x ?? "");
/** One share of a ratio: mostly a small number, sometimes percents with decimals. */
const shares = (n) => { const fine = t.chance(20); return Array.from({ length: n }, () => (fine ? Q(t.decimal(1, 60, 2)).max("0.01") : Q(t.pick(1, 6)))); };
/** Shares out: each part is rounded, and the last one whose weight is not 0 takes what is left. */
function share(all, weights, r) {
  const total = sum(weights), last = weights.findLastIndex((w) => w.sign), out = weights.map((w) => (total.sign ? r(all.mul(w).div(total)) : ZERO));
  if (last >= 0) out[last] = all.sub(sum(out.filter((_, i) => i !== last)));
  return out;
}
/** The cell of a row in the column whose name fits. */
function cell(reply, name, row, fits) {
  const tb = table(reply, name); if (!tb) return null;
  const c = fits === -1 ? tb.columns.length - 1 : tb.columns.findIndex((x) => fits.test(x)), r = tb.rows.find((x) => x[0] === row);
  return c < 0 || !r ? null : num(r[c]);
}
/** Each name has this number in this column, and the row total has the sum. */
function col(reply, name, fits, names, wants, within = ZERO) {
  const what = fits === -1 ? "last column" : String(fits);
  for (let i = 0; i <= names.length; i++) {
    const n = names[i] ?? "total", want = i < names.length ? wants[i] : sum(wants), got = cell(reply, name, n, fits);
    if (got === null) { if (want.sign) return `the table "${name}" has no ${what} for ${n} (${table(reply, name)?.columns.join(", ")}), and it must be ${want}`; }
    else if (got.sub(want).abs().cmp(within) > 0) return `table "${name}", ${n}, ${what}: ${got}, not ${want}`;
  }
  return "";
}
const noted = (reply, x) => reply.answer.steps.some((s) => isNumber(s.value) && num(s.value).sub(x).abs().lt("0.000000000001"));

// Partners: the profit of a year ------------------------------------------------------------------------------------------
const PARTNER = ["partner", "capital", "share", "new_share", "drawings", "salary", "brings", "can_pay"];
const CAP = "capital accounts";
for (let i = 0; i < 250; i++) {
  const names = people(1, 6), s = shares(names.length), caps = names.map(() => (t.chance(8) ? ZERO : t.chance(8) ? money(t, 9000).neg() : money(t))), draws = names.map(() => (t.chance(40) ? ZERO : money(t, 9000))), pay = names.map(() => (t.chance(50) ? ZERO : money(t, 9000)));
  if (names.length > 2 && t.chance(15)) s[t.pick(0, names.length - 1)] = ZERO;
  const capital_percent = t.chance(30) ? undefined : Q(t.one(["5", "6", "10", t.decimal(0, 15, 2)])), drawings_percent = t.chance(40) ? undefined : Q(t.one(["6", "12", t.decimal(0, 15, 2)])), drawings_months = t.chance(40) ? undefined : Q(t.one(["6.5", "5.5", "12", "0", String(t.pick(0, 12))]));
  const short = t.one([undefined, "reduce", "full"]), { round, r } = rounding();
  const ic = caps.map((c) => r(c.max(0).percent(capital_percent ?? 0))), id = draws.map((d) => r(d.percent(drawings_percent ?? 0).mul(drawings_months ?? 6).div(12)));
  const need = sum(ic).add(sum(pay)), profit = t.chance(5) ? Q(-1) : t.chance(60) ? need.add(money(t)) : t.chance(50) ? need.mul(t.pick(0, 99)).div(100).round(2) : money(t, 20000).neg();
  // What is there is the profit with the interest on drawings; so a small loss can still leave something for the others.
  const there = profit.add(sum(id)), cut = short !== "full" && there.lt(need) && need.sign;
  const rest = cut ? there.min(0) : there.sub(need), part = cut && there.sign <= 0 ? ZERO : cut ? there.div(need) : Q(1), loose = cut && there.sign > 0;
  const give = share(rest, s, r);
  t.check("partnership", { event: "share", partners: write(t, PARTNER, names.map((n, k) => [n, caps[k], s[k], null, draws[k], pay[k]])), profit, capital_percent, drawings_percent, drawings_months, short, round }, {
    value: rest, exact: true,
    test: (x) => {
      const unit = loose ? Q(names.length * 2) : ZERO, free = (w) => (loose ? w.add(1) : w);
      return first(() => col(x, CAP, /^capital before|^capital$|^before/, names, caps), () => (loose ? "" : col(x, CAP, /interest on capital/, names, ic.map((v) => v.mul(part)))), () => (loose ? "" : col(x, CAP, /salar/, names, pay.map((v) => v.mul(part)))), () => {
        if (!loose) return col(x, CAP, -1, names, names.map((_, k) => caps[k].sub(draws[k]).sub(id[k]).add(ic[k].add(pay[k]).mul(part)).add(give[k])));
        // Cut in one proportion: each part is the right one but for the rounding, and all of them are exactly what is there.
        const a = column(x, CAP, table(x, CAP).columns.find((c) => /interest on capital/.test(c))), b = column(x, CAP, table(x, CAP).columns.find((c) => /salar/.test(c)));
        if (!sum([...(a ?? []), ...(b ?? [])]).eq(there)) return `interest and salaries are ${sum([...(a ?? []), ...(b ?? [])])} together, and there is ${there}`;
        for (let k = 0; k < names.length; k++) for (const [got, full] of [[a, ic], [b, pay]]) if (got && got[k].sub(full[k].mul(part)).abs().gt(unit)) return `${names[k]} gets ${got[k]} of ${full[k]}, and the part is ${part}`;
        return "";
      }, () => { const why = balances(x, "appropriation account"); if (why) return why; const end = cell(x, CAP, "total", -1), want = sum(caps).sub(sum(draws)).add(profit); return end && !end.eq(want) ? `all capitals are ${end} at the end, and ${want} is right` : ""; });
    },
  });
}
t.refuses("partnership", { event: "share", partners: "Asha=100;Ravi=100", profit: "50" }, /share/);
t.refuses("partnership", { event: "share", partners: "Asha=100=-1;Ravi=100=2", profit: "50" }, /below 0/);
t.refuses("partnership", { event: "share", partners: "Asha=100=1;Asha=100=2", profit: "50" }, /Asha/);
t.refuses("partnership", { event: "share", partners: "Asha=100=1", profit: "50", drawings_months: "13" }, /12/);
t.refuses("partnership", { event: "party", partners: "Asha=100=1", profit: "50" }, /party|event/);

// Joining, leaving, a new ratio -------------------------------------------------------------------------------------------
for (let i = 0; i < 300; i++) {
  const event = t.one(["join", "leave", "change"]), names = people(event === "change" ? 2 : 3, 6), n = names.length, old = shares(n), next = old.map((x) => (t.chance(50) ? null : x)), caps = names.map(() => money(t));
  const clean = t.chance(40);
  if (event === "join") { old[n - 1] = ZERO; next[n - 1] = Q(t.pick(1, 4)); if (t.chance(50)) for (let k = 0; k < n - 1; k++) next[k] = Q(t.pick(1, 9)); }
  else { if (t.chance(60) || event === "change") for (let k = 0; k < n; k++) next[k] = Q(t.pick(1, 9)); if (event === "leave") next[t.pick(0, n - 1)] = ZERO; }
  const now = next.map((x, k) => x ?? old[k]), [allOld, allNew] = [sum(old), sum(now)];
  if (event === "change" && old.every((x, k) => x.div(allOld).eq(now[k].div(allNew)))) continue;
  const brings = names.map((_, k) => (event === "join" ? k === n - 1 : t.chance(20)) ? money(t) : ZERO);
  const goodwill = t.chance(15) ? undefined : clean ? allOld.mul(allNew).mul(t.pick(1, 500)) : money(t), revaluation = t.chance(40) ? undefined : money(t, 20000).mul(t.one([1, -1])), reserves = t.chance(40) ? undefined : money(t, 20000).mul(t.one([1, 1, -1]));
  const { round, r } = rounding(), gap = old.map((x, k) => x.div(allOld).sub(now[k].div(allNew)));
  const [a, b] = [share(revaluation ?? ZERO, old, r), share(reserves ?? ZERO, old, r)], exact = gap.map((g) => g.mul(goodwill ?? 0)), moved = exact.map(r), last = gap.findLastIndex((g) => g.sign);
  if (last >= 0) moved[last] = sum(moved.filter((_, k) => k !== last)).neg();
  const after = names.map((_, k) => caps[k].add(a[k]).add(b[k]).add(moved[k]).add(brings[k])), gone = names.filter((_, k) => old[k].sign && !now[k].sign);
  t.check("partnership", { event, partners: write(t, PARTNER, names.map((x, k) => [x, caps[k], t.chance(50) && !old[k].sign ? null : old[k], next[k], null, null, brings[k].sign ? brings[k] : null])), goodwill, revaluation, reserves, round }, {
    value: event === "leave" ? sum(after.filter((_, k) => old[k].sign && !now[k].sign)) : sum(moved.map((m) => m.max(0))), exact: true,
    test: (x) => first(() => col(x, CAP, /goodwill/, names, moved), () => col(x, CAP, /brings|brought|paid in/, names, brings), () => col(x, CAP, -1, names, after), () => {
      const tb = table(x, "ratios"); if (!tb) return "there is no table ratios";
      for (let k = 0; k < n; k++) { const row = tb.rows.find((w) => w[0] === names[k]); if (!row) return `no row for ${names[k]} in the ratios`; for (const w of [old[k].div(allOld), now[k].div(allNew), gap[k]]) if (!row.slice(1).some((v) => near(v, w))) return `${names[k]}: old part ${old[k].div(allOld)}, new part ${now[k].div(allNew)}, difference ${gap[k]}; the table has ${row.join(" ")}`; }
      return "";
    }, () => (event === "leave" && !gone.length ? "nobody leaves" : "")),
  });
}
/** A part that is printed as a fraction such as 3/10, as a decimal or in percent. */
function near(text, want) {
  const m = /^(-?\d+) ?\/ ?(\d+)$/.exec(text ?? ""); if (m) return Q(BigInt(m[1]), BigInt(m[2])).eq(want);
  return isNumber((text ?? "0").replace("%", "")) && [want, want.mul(100)].some((w) => num(text?.replace("%", "")).sub(w).abs().lt("0.0000000001"));
}
t.refuses("partnership", { event: "join", partners: "Asha=100=3;Ravi=100=2", goodwill: "50" });
t.refuses("partnership", { event: "leave", partners: "Asha=100=3;Ravi=100=2", goodwill: "50" });

// Closing a firm ----------------------------------------------------------------------------------------------------------
for (let i = 0; i < 300; i++) {
  const names = people(2, 6), n = names.length, s = shares(n), caps = names.map(() => money(t, 50000).mul(t.chance(20) ? -1 : 1)), reserves = t.chance(50) ? undefined : money(t, 9000), liabilities = t.chance(20) ? undefined : money(t, 30000);
  const cash = t.chance(30) ? undefined : money(t, 9000), assets = sum(caps).add(reserves ?? 0).add(liabilities ?? 0).sub(cash ?? 0);
  if (assets.sign <= 0) continue;
  const realised = t.chance(10) ? ZERO : assets.mul(t.pick(5, 130)).div(100).round(2), expenses = t.chance(50) ? undefined : money(t, 3000), shortfall = t.one([undefined, "ratio", "garner_murray"]), { round, r } = rounding();
  const gain = realised.sub(assets).sub(expenses ?? 0), own = share(reserves ?? ZERO, s, r), part = share(gain, s, r), before = caps.map((c, k) => c.add(own[k])), end = before.map((c, k) => c.add(part[k]));
  const poor = end.map((e, k) => (e.sign < 0 && t.chance(60) ? e.neg().mul(t.pick(0, 90)).div(100).round(2, "down") : null)), insolvent = poor.map((p, k) => p !== null && p.lt(end[k].neg()));
  if (insolvent.every(Boolean)) continue;
  const missing = end.map((e, k) => (insolvent[k] ? e.neg().sub(poor[k]) : ZERO)), by = s.map((w, k) => (insolvent[k] ? ZERO : shortfall === "garner_murray" ? before[k].max(0) : w));
  if (sum(missing).sign && !sum(by).sign) continue;
  const bear = share(sum(missing), by, r), last = end.map((e, k) => e.add(missing[k]).sub(bear[k]));
  t.check("partnership", { event: "close", partners: write(t, PARTNER, names.map((x, k) => [x, caps[k], s[k], null, null, null, null, poor[k]])), reserves, cash, assets, realised, liabilities, expenses, shortfall, round }, {
    value: gain, exact: true,
    test: (x) => first(() => col(x, CAP, -1, names, last), () => { const all = cell(x, CAP, "total", -1), want = (cash ?? ZERO).add(realised).sub(expenses ?? 0).sub(liabilities ?? 0); return all?.eq(want) ? "" : `the partners get ${all} together, and there is ${want}`; }),
  });
}
// Who has a can_pay is insolvent, and only the solvent ones bear what is missing. An insolvent partner with a capital that is
// left gets it, and one who can pay enough pays all.
for (let i = 0; i < 100; i++) {
  const names = people(3, 6), n = names.length, s = shares(n), caps = names.map((_, k) => (k ? money(t, 9000).min(20000).mul(t.chance(35) ? -1 : 1) : Q(t.pick(50, 90) * 1000))), can = names.map((_, k) => (k && t.chance(70) ? Q(t.chance(40) ? 0 : t.pick(0, 9000)) : null)), shortfall = t.one(["ratio", "garner_murray"]);
  const assets = sum(caps); if (assets.sign <= 0) continue;
  const realised = assets.mul(t.pick(30, 110)).div(100).round(2), gain = realised.sub(assets), cut = (x) => x.round(2), end = share(gain, s, cut).map((x, k) => x.add(caps[k]));
  const missing = end.map((e, k) => (can[k] ? e.neg().sub(can[k]).max(0) : ZERO)), bear = share(sum(missing), s.map((w, k) => (can[k] ? ZERO : shortfall === "ratio" ? w : caps[k].max(0))), cut), want = end.map((e, k) => e.add(missing[k]).sub(bear[k]));
  t.check("partnership", { event: "close", partners: write(t, PARTNER, names.map((x, k) => [x, caps[k], s[k], null, null, null, null, can[k]])), assets, realised, shortfall }, {
    value: gain, exact: true, test: (x) => first(() => col(x, CAP, -1, names, want), () => (sum(want).eq(realised) ? "" : "the parts are not the cash"), () => balances(x, "realisation account"), () => balances(x, "cash account")),
  });
}
t.refuses("partnership", { event: "close", partners: "Asha=100=1;Ravi=100=1", cash: "50", assets: "100", realised: "90", liabilities: "0" });
// Garner v Murray, 1904. Garner, Murray and Wilkins share equally. Capitals 2500, 314, and Wilkins owes 263; the sale of the
// assets left a loss of 635. Garner bears what Wilkins can't pay with Murray by their capitals, and both pay in their part of the loss.
{
  const before = [Q(2500), Q(314)], short = Q(263).add(Q(635).div(3)), want = before.map((c) => c.sub(Q(635).div(3)).sub(short.mul(c).div(2814)));
  t.check("partnership", { event: "close", partners: "Garner=2500=1;Murray=314=1;Wilkins=-263=1=====0", assets: "2551", realised: "1916", shortfall: "garner_murray" }, { value: Q(-635), test: (x) => col(x, CAP, -1, ["Garner", "Murray", "Wilkins"], [want[0].round(2), Q(1916).sub(want[0].round(2)), ZERO], Q("0.01")) });
}

// A partner dies ----------------------------------------------------------------------------------------------------------
for (let i = 0; i < 250; i++) {
  const names = people(2, 6), n = names.length, old = shares(n), w = t.pick(0, n - 1), fresh = t.chance(40), next = old.map((x, k) => (k === w ? null : fresh ? Q(t.pick(1, 9)) : null)), now = old.map((x, k) => (k === w ? ZERO : next[k] ?? x)), caps = names.map(() => money(t));
  const maybe = (most, sign = [1]) => (t.chance(40) ? undefined : money(t, most).mul(t.one(sign))), months = Q(t.one(["0", "12", "3", "2.5", String(t.pick(1, 11))])), profit_year = maybe(90000, [1, 1, 1, -1]), drawn = t.chance(50) ? null : money(t, 5000);
  const bySales = t.chance(30), sales_year = bySales ? money(t) : undefined, sales_until = bySales ? money(t, 30000) : undefined, capital_percent = t.chance(50) ? undefined : Q(t.pick(1, 12)), goodwill = maybe(90000), revaluation = maybe(9000, [1, -1]), reserves = maybe(30000), policy = maybe(50000), policy_in_books = policy && t.chance(50) ? money(t, 9000) : undefined;
  const { round, r } = rounding(), all = sum(old), left = sum(now), parts = [reserves ?? ZERO, revaluation ?? ZERO, (policy ?? ZERO).sub(policy_in_books ?? 0)].map((x) => share(x, old, r));
  const gap = old.map((x, k) => x.div(all).sub(now[k].div(left))), moved = gap.map((g) => r(g.mul(goodwill ?? 0))), last = gap.findLastIndex((g) => g.sign); moved[last] = sum(moved.filter((_, k) => k !== last)).neg();
  const until = (profit_year ?? ZERO).mul(bySales ? sales_until.div(sales_year) : months.div(12)), interest = r(caps[w].percent(capital_percent ?? 0).mul(months).div(12)), profit = r(until.mul(old[w]).div(all));
  const end = caps.map((c, k) => c.add(sum(parts.map((p) => p[k]))).add(moved[k]).add(k === w ? interest.add(profit).sub(drawn ?? 0) : 0));
  t.check("partner_death", { partners: write(t, ["partner", "capital", "share", "new_share", "drawings"], names.map((x, k) => [x, caps[k], old[k], next[k], k === w ? drawn : null])), who: names[w], months, profit_year, sales_year, sales_until, capital_percent, goodwill, revaluation, reserves, policy, policy_in_books, round }, {
    value: end[w], exact: true,
    test: (x) => first(() => col(x, CAP, -1, names, end), () => col(x, CAP, /goodwill/, names, moved), () => col(x, CAP, /reserve/, names, parts[0]), () => col(x, CAP, /policy|insurance/, names, parts[2])),
  });
}
t.refuses("partner_death", { partners: "Asha=100=1;Ravi=100=1", who: "Meera", months: "3" }, /Meera/);
t.refuses("partner_death", { partners: "Asha=100=1;Ravi=100=1", who: "Ravi", months: "13" }, /12/);
t.refuses("partner_death", { partners: "Asha=100=1;Ravi=100=1", who: "Ravi", months: "3", sales_year: "100" }, /sales_until/);
t.refuses("partner_death", { partners: "Ravi=100=1", who: "Ravi", months: "3" });
t.refuses("partner_death", { partners: "Asha=100=1;Ravi=100=1", who: "Ravi", months: "3", goodwill: "-1" }, /below 0/);

// Bit by bit --------------------------------------------------------------------------------------------------------------
/** What everybody has got when `all` has been paid out: the level of the water goes down from the highest column. */
function level(caps, s, all) {
  const tops = [...new Set(caps.map((c, k) => c.div(s[k]).text(30)))].map((x) => Q(x)).sort((a, b) => b.cmp(a)); // places where it bends
  let low = ZERO;
  for (let k = 0; k < tops.length; k++) {
    const at = tops[k + 1] ?? ZERO, out = sum(caps.map((c, j) => c.sub(at.mul(s[j])).max(0)));
    if (out.cmp(all) < 0) continue;
    const wet = caps.map((c, j) => c.div(s[j]).sub(at).gt("0.000000000000000000000001")); // those that are above the next bend
    low = at.add(out.sub(all).div(sum(s.filter((_, j) => wet[j])).max("0.000001"))); break;
  }
  return caps.map((c, j) => c.sub(low.mul(s[j])).max(0));
}
/** What one receipt gives when no other one is expected: who owes more of the loss than the capital has is left out. */
function asLast(open, caps, s, pay) {
  let have = open.map((c, k) => c.sub(sum(open).sub(pay).mul(s[k]).div(sum(s)))), out = new Set();
  for (;;) {
    const low = have.map((h, k) => (h.sign < 0 && !out.has(k) ? k : -1)).filter((k) => k >= 0);
    if (!low.length) return have;
    const hole = sum(low.map((k) => have[k].neg())); for (const k of low) { have[k] = ZERO; out.add(k); }
    const base = sum(caps.filter((_, k) => !out.has(k))); have = have.map((h, k) => (out.has(k) ? h : h.sub(hole.mul(caps[k]).div(base))));
  }
}
for (let i = 0; i < 300; i++) {
  const names = people(1, 6), n = names.length, s = shares(n), whole = t.chance(40), caps = names.map(() => (whole ? Q(t.pick(1, 60) * 1000) : money(t, 60000))), liabilities = t.chance(20) ? ZERO : money(t, 30000), by = t.one([undefined, "surplus", "maximum_loss"]);
  let room = liabilities.add(sum(caps)); const receipts = [];
  for (let k = t.pick(1, 6); k > 0; k--) { const x = t.chance(10) ? room : t.chance(8) ? ZERO : room.mul(t.pick(1, 60)).div(100).round(2, "down"); receipts.push(x); room = room.sub(x); }
  const { round, r } = rounding(), slack = Q(n * receipts.length * 2); // the units that roundings of earlier payments can move
  let owed = liabilities, paid = ZERO, got = caps.map(() => ZERO);
  const want = receipts.map((x) => {
    const first_ = x.min(owed), rest = x.sub(first_); owed = owed.sub(first_); paid = paid.add(rest);
    const now = by === "maximum_loss" ? asLast(caps.map((c, k) => c.sub(got[k])), caps, s, rest).map((v, k) => v.add(got[k])) : level(caps, s, paid), pay = now.map((v, k) => v.sub(got[k])); got = now; return [first_, pay];
  });
  const places = { "0": 0, "0 up": 0, "3 half up": 3 }[round] ?? 2, off = Q(1n, 10n ** BigInt(places)).mul(slack);
  t.check("piecemeal_payments", { partners: write(t, ["partner", "capital", "share"], names.map((x, k) => [x, caps[k], s[k]])), liabilities, receipts: receipts.map((x) => x.text()).join(" "), by, round }, {
    value: sum(caps).sub(paid), exact: true,
    test: (x) => {
      const tb = table(x, "payments"); if (!tb) return "there is no table of the payments";
      const body = tb.rows.filter((w) => w[0] !== "total"), at = names.map((m) => tb.columns.indexOf(m));
      if (body.length !== receipts.length || at.includes(-1)) return `the payments have the columns ${tb.columns.join(", ")} and ${body.length} rows`;
      for (let k = 0; k < body.length; k++) {
        const mine = at.map((c) => num(body[k][c]));
        if (!body[k].some((v) => isNumber(v) && num(v).eq(want[k][0])) && want[k][0].sign) return `receipt ${k + 1}: the liabilities get ${want[k][0]}, and the row is ${body[k].join(" ")}`;
        if (!sum(mine).eq(receipts[k].sub(want[k][0]))) return `receipt ${k + 1}: the partners get ${sum(mine)}, and there is ${receipts[k].sub(want[k][0])}`;
        for (let j = 0; j < n; j++) if (mine[j].sub(want[k][1][j]).abs().gt(off) || mine[j].sign < 0) return `receipt ${k + 1}: ${names[j]} gets ${mine[j]}, not ${want[k][1][j]}`;
      }
      for (let j = 0; j < n; j++) { const row = table(x, "partners")?.rows.find((w) => w[0] === names[j]), all = sum(body.map((w) => num(w[at[j]]))); if (!row || !num(row.at(-1)).eq(caps[j].sub(all))) return `the loss of ${names[j]} is ${row?.at(-1)}, not ${caps[j].sub(all)}`; if (caps[j].lt(all)) return `${names[j]} gets ${all}, more than the capital of ${caps[j]}`; }
      return "";
    },
  });
}
// When all the money comes in the end, both ways give everybody the whole capital.
for (let i = 0; i < 40; i++) {
  const caps = [money(t), money(t), money(t)], s = shares(3), a = sum(caps).mul(t.pick(1, 99)).div(100).round(2, "down"), inputs = { partners: caps.map((c, k) => `P${k}=${c.text()}=${s[k].text()}`).join(";"), liabilities: "0", receipts: `${a.text()} ${sum(caps).sub(a).text()}`, by: t.one(["surplus", "maximum_loss"]) }, x = ask("piecemeal_payments", inputs);
  t.holds("piecemeal_payments", inputs, x.ok && !num(x.value).sign && table(x, "partners").rows.every((w) => !num(w.at(-1)).sign), `somebody does not get all: ${x.error ?? JSON.stringify(table(x, "partners").rows)}`);
}
t.refuses("piecemeal_payments", { partners: "Asha=100=1;Ravi=100=1", liabilities: "10", receipts: "100 111" });
t.refuses("piecemeal_payments", { partners: "Asha=100=1;Ravi=100=0", liabilities: "10", receipts: "100" }, /above 0/);
t.refuses("piecemeal_payments", { partners: "Asha=-100=1;Ravi=100=1", liabilities: "10", receipts: "10" }, /below 0/);
t.refuses("piecemeal_payments", { partners: "Asha=100=1;Ravi=100=1", liabilities: "10", receipts: "10 -5" }, /below 0/);

// A firm becomes a company ------------------------------------------------------------------------------------------------
for (let i = 0; i < 250; i++) {
  const b = Books.random(t, { least: 2, most: 9, kinds: ["asset", "liability"] }), items = b.names().map((n) => [n, b.kind.get(n), money(t), t.chance(40) ? null : money(t)]);
  const net = (c) => sum(items.map((x) => (x[c] ?? x[2]).mul(x[1] === "asset" ? 1 : -1))), names = people(1, 5), s = shares(names.length);
  const caps = names.map(() => money(t, 20000)); caps[0] = caps[0].add(net(2).sub(sum(caps)));
  const given = t.chance(50), price = given ? money(t) : undefined, all = price ?? net(3);
  if (all.sign <= 0) continue;
  const in_shares = t.chance(40) ? undefined : all.mul(t.pick(0, 100)).div(100).round(2, "down"), expenses = t.chance(60) ? undefined : money(t, 2000), shares_by = t.one([undefined, "ratio", "capital"]), { round, r } = rounding();
  const gain = all.sub(net(2)).sub(expenses ?? 0), part = share(gain, s, r), end = caps.map((c, k) => c.add(part[k]));
  if (shares_by === "capital" && end.some((e) => e.sign < 0)) continue;
  if (shares_by === "capital" && !sum(end).sign) continue;
  const stock = share(in_shares ?? all, shares_by === "capital" ? end : s, r), cash = end.map((e, k) => e.sub(stock[k]));
  t.check("firm_to_company", { items: write(t, ["name", "kind", "book", "agreed"], items), partners: write(t, ["partner", "capital", "share"], names.map((n, k) => [n, caps[k], s[k]])), price, in_shares, expenses, shares_by, round }, {
    value: all, exact: true,
    test: (x) => first(() => balances(x, "realisation"), () => balances(x, "books of the company"), () => col(x, "partners", /^capital/, names, caps), () => col(x, "partners", /shares/, names, stock), () => col(x, "partners", -1, names, cash), () => {
      const more = all.sub(net(3)), cells = (fits) => table(x, "books of the company").rows.filter((w) => fits.test(w[0]));
      if (more.sign > 0) { const g = cells(/^goodwill/i); return g.some((w) => w.some((v) => isNumber(v) && num(v).eq(more))) ? "" : `no goodwill of ${more} in the books of the company`; }
      if (more.sign < 0) { const g = cells(/capital reserve/i); return g.some((w) => w.some((v) => isNumber(v) && num(v).eq(more.neg()))) ? "" : `no capital reserve of ${more.neg()} in the books of the company`; }
      return "";
    }),
  });
}
t.refuses("firm_to_company", { items: "Machine=asset=100", partners: "Asha=90=1" });
t.refuses("firm_to_company", { items: "Machine=asset=100", partners: "Asha=100=1", price: "100", in_shares: "101" });
t.refuses("firm_to_company", { items: "Machine=asset=-100", partners: "Asha=-100=1" }, /below 0/);

// Branches and departments ------------------------------------------------------------------------------------------------
const LINES = { stock_start: -1, asset_start: -1, liability_start: 1, goods_sent: -1, money_sent: -1, goods_back: 1, received: 1, stock_end: 1, asset_end: 1, liability_end: -1 };
for (let i = 0; i < 200; i++) {
  const items = t.list(1, 15, (n) => [`Line ${n + 1}`, t.one(Object.keys(LINES)), t.chance(5) ? ZERO : money(t)]), markup_percent = t.chance(40) ? undefined : Q(t.one(["20", "25", "33.3333333333", "50", "0", t.decimal(0, 100, 2)])), { round, r } = rounding(), m = markup_percent ?? ZERO;
  const loaded = { stock_start: 1, goods_sent: 1, goods_back: -1, stock_end: -1 }, each = items.map(([, k, x]) => [k, r(x.mul(m).div(m.add(100)))]);
  const extra = sum(each.map(([k, l]) => l.mul(loaded[k] ?? 0)));
  const plain = sum(items.map(([, k, x]) => x.mul(LINES[k])));
  t.check("branch_accounts", { items: write(t, ["name", "kind", "amount"], items), markup_percent, round }, { value: plain.add(extra), exact: true, test: (x) => balances(x, "branch account") });
}
t.refuses("branch_accounts", { items: "A=goods_sent=-5" }, /below 0/);
t.refuses("branch_accounts", { items: "A=goods_sent=5", markup_percent: "-5" }, /from 0/);
t.refuses("branch_accounts", { items: "" });

for (let i = 0; i < 200; i++) {
  const names = some(t, ["Shoes", "Bags", "Toys", "Books", "Food & drink", "Café"], 1), or0 = () => (t.chance(12) ? null : money(t)), rows = names.map((n) => [n, or0(), or0(), or0(), or0(), or0()]), { round, r } = rounding();
  const shared = t.chance(15) ? undefined : t.list(1, 5, (k) => { const by = t.one(["sales", "purchases", "equal", "ratio"]); return [`Cost ${k + 1}`, money(t, 9000), by, by === "ratio" ? shares(names.length).map((x) => x.text()).join(":") : null]; }).filter((c) => !(c[2] === "sales" && rows.every((x) => !x[1])) && !(c[2] === "purchases" && rows.every((x) => !x[3])));
  const split = (shared ?? []).map(([, x, by, ratio]) => share(x, names.map((_, k) => (by === "equal" ? Q(1) : by === "ratio" ? Q(ratio.split(":")[k]) : rows[k][by === "sales" ? 1 : 3] ?? ZERO)), r));
  const gross = rows.map((x) => (x[1] ?? ZERO).add(x[4] ?? 0).sub(x[2] ?? 0).sub(x[3] ?? 0)), profit = gross.map((g, k) => g.sub(rows[k][5] ?? 0).sub(sum(split.map((c) => c[k]))));
  t.check("department_accounts", { departments: write(t, ["department", "sales", "stock_start", "purchases", "stock_end", "expenses"], rows), shared: shared?.length ? write(t, ["cost", "amount", "by", "ratio"], shared) : undefined, round }, {
    value: sum(profit), exact: true, test: (x) => first(() => col(x, "departments", /gross/, names, gross), () => col(x, "departments", -1, names, profit)),
  });
}
t.refuses("department_accounts", { departments: "Shoes=5;Shoes=6" }, /Shoes/);
t.refuses("department_accounts", { departments: "Shoes=5;Bags=6", shared: "Rent=6=ratio=1:2:3" });
t.refuses("department_accounts", { departments: "Shoes=5;Bags=6", shared: "Rent=6=ratio" }, /ratio/);
t.refuses("department_accounts", { departments: "Shoes=5;Bags=6", shared: "Freight=6=purchases" }, /Freight/);

for (let i = 0; i < 200; i++) {
  const b = Books.random(t, { least: 2, most: 14 }), base = t.pick(1, 120), rate = () => Q(t.decimal(base * 0.8, base * 1.2, 4)).max("0.0001"), closing_rate = rate(), average_rate = rate(), { round, r } = rounding();
  const rows = b.names().map((n) => { const k = b.kind.get(n), x = b.net.get(n), own = k === "equity" || t.chance(20), home = own && t.chance(50) ? money(t) : null; return [n, k, x.max(0), x.neg().max(0), own && !home ? rate() : null, home]; });
  const at = rows.map((x) => (x[2].sub(x[3]).sign < 0 ? -1 : 1)), zero = rows.some((x) => x[5] && !x[2].sign && !x[3].sign);
  if (zero) continue;
  const own = rows.map((x, k) => (x[5] ? x[5] : r(x[2].max(x[3]).mul(x[4] ?? (/income|expense/.test(x[1]) ? average_rate : closing_rate)))).mul(at[k])), gap = sum(own), profit = sum(own.filter((_, k) => /income|expense/.test(rows[k][1]))).neg();
  t.check("foreign_branch", { accounts: write(t, [...ACCOUNT, "rate", "home"], rows), closing_rate, average_rate, round }, {
    value: gap, exact: true,
    test: (x) => first(() => balances(x, "trial balance"), () => { const tb = table(x, "trial balance"), [d, c] = ["debit", "credit"].map((w) => tb.columns.indexOf(w)); for (let k = 0; k < rows.length; k++) { const g = tb.rows.find((w) => w[0] === rows[k][0]); if (!g ? own[k].sign : !num(g[d]).sub(num(g[c])).eq(own[k])) return `${rows[k][0]} is ${g?.join(" ")}, not ${own[k]}`; } return ""; }, () => (noted(x, profit) ? "" : `the profit of the branch, ${profit}, is not in the working`)),
  });
}
t.refuses("foreign_branch", { accounts: "Bank=asset=5;Head office=equity==5", closing_rate: "85", average_rate: "83" }, /Head office/);
t.refuses("foreign_branch", { accounts: "Bank=asset=5;Head office=equity==4=80", closing_rate: "85", average_rate: "83" }, /balance/);
t.refuses("foreign_branch", { accounts: "Bank=asset=5;Head office=equity==5=80", closing_rate: "0", average_rate: "83" }, /above 0/);

// Goods with others -------------------------------------------------------------------------------------------------------
for (let i = 0; i < 250; i++) {
  const quantity = Q(t.pick(1, 2000)), cost = money(t, 900), lost = t.chance(50) ? undefined : quantity.mul(t.pick(0, 20)).div(100).floor(), normal_loss = t.chance(60) ? undefined : quantity.mul(t.pick(0, 10)).div(100).floor(), good = quantity.sub(lost ?? 0).sub(normal_loss ?? 0), sold = t.chance(15) ? good : good.mul(t.pick(0, 100)).div(100).floor();
  const sales = sold.mul(cost).mul(t.pick(70, 170)).div(100).round(2), or0 = (most) => (t.chance(40) ? undefined : money(t, most)), [sent_costs, agent_costs, selling_costs, advance] = [or0(3000), or0(3000), or0(3000), or0(9000)];
  const commission_percent = t.chance(30) ? undefined : Q(t.pick(1, 15)), del_credere_percent = t.chance(60) ? undefined : Q(t.decimal(0, 5, 1)), insurance = lost?.sign && t.chance(50) ? money(t, 500) : undefined, bad_debts = t.chance(60) ? undefined : sales.mul(t.pick(0, 10)).div(100).round(2, "down"), { round, r } = rounding();
  const all = quantity.mul(cost).add(sent_costs ?? 0), gone = r(all.mul(lost ?? 0).div(quantity)), left = good.sub(sold), rest = r(all.sub(gone).add(agent_costs ?? 0).mul(left).div(good)), fee = r(sales.percent(commission_percent ?? 0)), extra = r(sales.percent(del_credere_percent ?? 0)), bad = del_credere_percent?.sign ? ZERO : bad_debts ?? ZERO;
  const profit = sales.add(rest).add(gone).sub(all).sub(agent_costs ?? 0).sub(selling_costs ?? 0).sub(fee).sub(extra).sub(bad), owes = sales.sub(agent_costs ?? 0).sub(selling_costs ?? 0).sub(fee).sub(extra).sub(bad).sub(advance ?? 0);
  t.check("consignment", { quantity, cost, sold, sales, sent_costs, agent_costs, selling_costs, commission_percent, del_credere_percent, lost, normal_loss, insurance, bad_debts, advance, round }, {
    value: profit, exact: true,
    test: (x) => first(() => balances(x, "consignment account"), () => (table(x, "agent's account") ? "" : "there is no agent's account"), () => (noted(x, owes) || table(x, "agent's account").rows.flat().some((v) => isNumber(v) && num(v).abs().eq(owes.abs())) ? "" : `what the agent owes, ${owes}, is nowhere`)),
  });
}
t.refuses("consignment", { quantity: "0", cost: "5", sold: "0", sales: "0" }, /above 0/);
t.refuses("consignment", { quantity: "10", cost: "5", sold: "11", sales: "100" });
t.refuses("consignment", { quantity: "10", cost: "5", sold: "8", sales: "100", lost: "2", normal_loss: "1" });
t.refuses("consignment", { quantity: "10", cost: "-5", sold: "8", sales: "100" }, /below 0/);

for (let i = 0; i < 200; i++) {
  const names = people(1, 6), s = shares(names.length), or0 = (p, most) => (t.chance(p) ? null : money(t, most)), rows = names.map((n, k) => [n, s[k], or0(20), or0(30), or0(70, 5000), or0(80, 2000)]), { round, r } = rounding(), c = (k) => sum(rows.map((x) => x[k] ?? ZERO));
  const profit = c(3).add(c(4)).sub(c(2)).sub(c(5)), part = share(profit, s, r), end = rows.map((x, k) => (x[2] ?? ZERO).add(x[5] ?? 0).add(part[k]).sub(x[3] ?? 0).sub(x[4] ?? 0));
  t.check("venture_account", { people: write(t, ["name", "share", "paid", "received", "taken", "earned"], rows), round }, { value: profit, exact: true, test: (x) => first(() => col(x, "settlement", -1, names, end), () => (cell(x, "settlement", "total", -1)?.sign ? "all of it together is not 0" : "")) });
}
t.refuses("venture_account", { people: "Asha=1=5;Asha=1=5" }, /Asha/);
t.refuses("venture_account", { people: "Asha=0=5;Ravi=0=5" }, /share/);
t.refuses("venture_account", { people: "Asha=-1=5;Ravi=1=5" }, /below 0/);

for (let i = 0; i < 150; i++) {
  const items = t.list(1, 15, () => [t.one(NAMES), money(t), t.one(["kept", "returned", "open"])]), markup_percent = Q(t.one(["20", "25", "50", "0", t.decimal(0, 100, 2)])), { round, r } = rounding(), of = (k) => items.filter((x) => x[2] === k).map((x) => x[1]), costs = of("open").map((x) => r(x.mul(100).div(markup_percent.add(100))));
  t.check("goods_on_approval", { items: write(t, ["customer", "price", "state"], items), markup_percent, round }, {
    value: sum(of("kept")), exact: true,
    test: (x) => {
      if (!sum([...of("open"), ...of("returned")]).sign) return "";
      const tb = table(x, "entries"); if (!tb) return "there is no table of the entries";
      const [a, d, c] = ["account", "debit", "credit"].map((w) => tb.columns.indexOf(w)), net = new Map(); for (const g of tb.rows) if (!g.includes("total")) net.set(g[a], (net.get(g[a]) ?? ZERO).add(num(g[d])).sub(num(g[c])));
      const back = sum([...of("open"), ...of("returned")]), stock = [...net].find(([k]) => /^Stock/.test(k))?.[1] ?? ZERO;
      return first(() => balances(x, "entries"), () => ((net.get("Sales") ?? ZERO).eq(back) ? "" : `Sales has ${net.get("Sales")}, not ${back}`), () => ((net.get("Customers") ?? ZERO).eq(back.neg()) ? "" : `Customers has ${net.get("Customers")}, not ${back.neg()}`), () => (stock.eq(sum(costs)) ? "" : `the stock with customers is ${stock}, not ${sum(costs)}`));
    },
  });
}
t.refuses("goods_on_approval", { items: "Asha=0=kept", markup_percent: "20" }, /above 0/);
t.refuses("goods_on_approval", { items: "Asha=5=kept", markup_percent: "-20" }, /from 0/);
t.refuses("goods_on_approval", { items: "Asha=5=lost", markup_percent: "20" }, /lost|state/);

const YEARLY = { week: 52, fortnight: 26, month: 12, quarter: 4, "half-year": 2, year: 1 };
for (let i = 0; i < 250; i++) {
  const n = t.pick(1, t.one([5, 24, 60])), same = t.chance(60), one = money(t, 9000), instalments = Array.from({ length: n }, () => (same ? one : money(t, 9000))), down = t.chance(25) ? ZERO : money(t, 9000), every = t.one([undefined, ...Object.keys(YEARLY)]), { round, r } = rounding();
  const way = t.one(["price", "percent", "both"]), p = Q(t.one(["0", "12", t.decimal(0, 30, 2)])), i1 = p.div(100 * YEARLY[every ?? "month"]), worth = sum(instalments.map((x, k) => x.div(i1.add(1).pow(k + 1))));
  if (i1.top.toString().length * n > 400) continue;
  const fair = r(down.add(worth)), price = way === "percent" ? fair : way === "both" ? (t.chance(50) ? fair : fair.add(t.decimal(-5, 5, 2))) : down.add(sum(instalments).mul(t.pick(60, 100)).div(100).round(2)), all = down.add(sum(instalments)).sub(price);
  if (price.sub(down).sign <= 0 || all.sign < 0) continue;
  let open = price.sub(down), ahead = sum(instalments); const digits = sum(instalments.map((_, k) => sum(instalments.slice(k)))), rows = []; let given = ZERO;
  instalments.forEach((x, k) => { const c = k === n - 1 ? all.sub(given) : way === "price" ? r(all.mul(ahead).div(digits)) : r(open.mul(i1)); rows.push([open, c, x.sub(c), open.add(c).sub(x)]); given = given.add(c); open = open.add(c).sub(x); ahead = ahead.sub(x); });
  t.check("hire_purchase", { down, instalments: instalments.map((x) => x.text()).join(" "), cash_price: way === "percent" ? undefined : price, percent: way === "price" ? undefined : p, every, round }, {
    value: all, exact: true,
    test: (x) => { const tb = table(x, "instalments"); if (!tb) return "there is no table of the instalments"; const body = tb.rows.filter((w) => w[0] !== "total"); if (body.length !== n) return `${body.length} rows, not ${n}`; for (let k = 0; k < n; k++) for (const w of rows[k]) if (!body[k].slice(1).some((v) => num(v).eq(w))) return `instalment ${k + 1}: ${body[k].join(" ")}, and ${rows[k].join(" ")} is right`; return num(body.at(-1).at(-1)).sign ? "something is left at the end" : ""; },
  });
}
t.refuses("hire_purchase", { down: "5", instalments: "10 10" }, /cash_price|percent/);
t.refuses("hire_purchase", { down: "5", instalments: "10 10", cash_price: "5" });
t.refuses("hire_purchase", { down: "5", instalments: "10 10", cash_price: "26" });
t.refuses("hire_purchase", { down: "5", instalments: "10 0", cash_price: "12" }, /above 0/);
t.refuses("hire_purchase", { down: "-5", instalments: "10 10", cash_price: "12" }, /below 0/);

for (let i = 0; i < 200; i++) {
  const places = t.one([undefined, "2", "0", "3"]), p = Number(places ?? 2), amount = money(t).round(p), n = t.pick(1, 12), fixed = Array.from({ length: n }, () => (t.chance(70) ? null : amount.mul(t.pick(0, 7)).div(100).round(p, "down"))), s = shares(n).map((x) => (t.chance(12) ? null : x)), rest = amount.sub(sum(fixed.map((x) => x ?? ZERO)));
  if (!s.some((x) => x?.sign)) s[0] = Q(3);
  const all = sum(s.map((x) => x ?? ZERO)), exact = s.map((x) => rest.mul(x ?? 0).div(all)), part = exact.map((x) => x.round(p, "down")), unit = Q(1n, 10n ** BigInt(p)), order = exact.map((x, k) => [x.sub(part[k]), k]).sort((a, b) => b[0].cmp(a[0]) || a[1] - b[1]);
  for (let left = Number(rest.sub(sum(part)).div(unit).text(0)), k = 0; left > 0; left--, k++) part[order[k][1]] = part[order[k][1]].add(unit);
  const names = s.map((_, k) => `Centre ${k + 1}`);
  t.check("split_cost_centres", { amount, centres: write(t, ["centre", "share", "fixed"], names.map((x, k) => [x, s[k], fixed[k]])), places }, { value: rest, exact: true, test: (x) => first(() => col(x, "cost centres", -1, names, part.map((v, k) => v.add(fixed[k] ?? 0))), () => col(x, "cost centres", /shared/, names, part)) });
}
t.refuses("split_cost_centres", { amount: "5", centres: "A=1=6" });
t.refuses("split_cost_centres", { amount: "5", centres: "A==4;B" }, /share/);
t.refuses("split_cost_centres", { amount: "5.123", centres: "A=1" }, /places|decimals/);
t.refuses("split_cost_centres", { amount: "5", centres: "A=1;A=1" }, /A/);

// Bills of exchange and days ----------------------------------------------------------------------------------------------
const monthLength = (y, m) => [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
const ymd = (n) => dayText(n).split("-").map(Number);
function months(from, k) { const [y, m, d] = ymd(from), all = y * 12 + m - 1 + k, [a, b] = [Math.floor(all / 12), (all % 12) + 1]; return day(`${a}-${String(b).padStart(2, "0")}-${String(Math.min(d, monthLength(a, b))).padStart(2, "0")}`); }
const RULES = ["act365", "act360", "actact", "bond", "us", "euro", "isda"];
/** The part of a year between two days by a rule. */
function year(a, b, rule, end) {
  if (rule === "act365" || rule === "act360") return Q(b - a).div(rule.slice(3));
  if (rule === "actact") { const by = new Map(); for (let d = a; d < b; d++) { const y = ymd(d)[0]; by.set(y, (by.get(y) ?? 0) + 1); } return sum([...by].map(([y, n]) => Q(n).div(monthLength(y, 2) === 29 ? 366 : 365))); }
  if (a === b) return ZERO;
  const [y1, m1, d1] = ymd(a), [y2, m2, d2] = ymd(b), lastDay = (y, m, d) => d === monthLength(y, m), feb1 = m1 === 2 && lastDay(y1, m1, d1), feb2 = m2 === 2 && lastDay(y2, m2, d2);
  let [f, l] = [d1, d2];
  if (rule === "us") { if (feb1 && feb2) l = 30; if (feb1) f = 30; }
  if (rule === "isda") { if (lastDay(y1, m1, d1)) f = 30; if (lastDay(y2, m2, d2) && !(feb2 && b === end)) l = 30; }
  f = Math.min(f, 30); if (rule === "euro" || (/bond|us/.test(rule) && f === 30)) l = Math.min(l, 30);
  return Q(360 * (y2 - y1) + 30 * (m2 - m1) + l - f).div(360);
}
const text = (x) => JSON.stringify(x.answer.tables);
for (let i = 0; i < 250; i++) {
  const amount = money(t), a = t.chance(30) ? day(t.one(["2026-01-31", "2024-01-31", "2025-11-30", "2023-08-31", "2026-12-31"])) : day(t.date("2023-06-01", "2027-01-31")), unit = t.one([undefined, "month", "day"]), count = unit === "day" ? t.pick(1, 180) : t.pick(1, 12), grace = t.one([undefined, "0", "3", String(t.pick(0, 10))]);
  const due = (unit === "day" ? a + count : months(a, count)) + Number(grace ?? 0), sell = t.chance(65), discount_percent = sell ? Q(t.decimal(0, 20, 2)) : undefined, on = sell && t.chance(60) ? t.pick(a, due) : undefined, rule = sell ? t.one([undefined, ...RULES]) : undefined, matures = rule === "isda" ? dayText(due) : undefined, dishonoured = t.one([undefined, "no", "yes"]), noting = dishonoured === "yes" && t.chance(60) ? money(t, 500) : undefined, { round, r } = rounding();
  const off = sell ? r(amount.percent(discount_percent).mul(year(on ?? a, due, rule ?? "act365", due))) : ZERO;
  if (off.gt(amount)) continue; // rounded up to whole money, and refused
  t.check("bill_of_exchange", { amount, drawn: dayText(a), count, unit, grace, discount_percent, discount_on: on === undefined ? undefined : dayText(on), rule, matures, dishonoured, noting, round }, {
    value: dishonoured === "yes" ? amount.add(noting ?? 0) : amount.sub(off), exact: true,
    test: (x) => first(() => (text(x).includes(dayText(due)) ? "" : `the due date ${dayText(due)} is not in the tables`), () => balances(x, "books of the drawer"), () => balances(x, "books of the acceptor"), () => (!sell || !off.sign || text(x).includes(`"${off.text()}"`) ? "" : `the discount ${off} is not in the tables`)),
  });
}
t.refuses("bill_of_exchange", { amount: "0", drawn: "2026-04-01", count: "3" }, /above 0/);
t.refuses("bill_of_exchange", { amount: "100", drawn: "2026-04-01", count: "3", discount_percent: "5", discount_on: "2026-08-01" });
t.refuses("bill_of_exchange", { amount: "100", drawn: "2026-04-01", count: "3", discount_percent: "5", discount_on: "2026-03-01" });
t.refuses("bill_of_exchange", { amount: "100", drawn: "2026-04-01", count: "3", grace: "31" }, /30/);
t.refuses("bill_of_exchange", { amount: "100", drawn: "2026-04-01", count: "3", noting: "5" }, /noting|dishonoured/);
t.refuses("bill_of_exchange", { amount: "100", drawn: "2026-04-01", count: "3", discount_percent: "5", rule: "isda" }, /matures/);

for (let i = 0; i < 250; i++) {
  const list = t.list(1, 12, () => [day(t.date("2026-01-01", "2026-12-31")), money(t).mul(t.chance(12) ? -1 : 1)]), all = sum(list.map((x) => x[1])); if (!all.sign) continue;
  const from = Math.min(...list.map((x) => x[0])), base = t.chance(40) ? undefined : t.pick(from - 200, from + 400), at = sum(list.map(([d, x]) => x.mul(d))).div(all), want = Number(at.add("0.5").floor().text(0));
  if (want > day("9999-12-31") || want < day("1600-01-01")) continue;
  const inputs = { amounts: list.map(([d, x]) => `${dayText(d)}=${x.text()}`).join(" "), base: base === undefined ? undefined : dayText(base) };
  // With bills in both directions the day can lie far away. Further outside than the whole span of the dates it is refused.
  const last = Math.max(...list.map((x) => x[0]));
  if (at.sub(2 * from - last).sign < 0 || at.sub(2 * last - from).sign > 0) { t.refuses("average_due_date", inputs, /for the most part/); continue; }
  t.check("average_due_date", inputs, { test: (x) => (x.value === dayText(want) ? "" : `${x.value}, not ${dayText(want)}`) });
  if (i % 3 === 0) { const other = ask("average_due_date", { ...inputs, base: dayText(from - 77) }); t.holds("average_due_date", inputs, other.value === dayText(want), `from another base day it is ${other.value ?? other.error}, not ${dayText(want)}`); }
}
t.refuses("average_due_date", { amounts: "2026-04-01=5 2026-05-01=-5" }, /0/);
t.refuses("average_due_date", { amounts: "2026-04-01=5 2026-12-31=-4.99" }, /for the most part/);
t.refuses("average_due_date", { amounts: "" });

for (let i = 0; i < 250; i++) {
  const to = day(t.date("2026-04-30", "2027-03-31")), rows = t.list(1, 20, () => { const d = t.chance(60); return [dayText(t.chance(20) ? to + t.pick(0, 60) : t.pick(to - 300, to)), d ? money(t) : null, d ? null : money(t)]; }), percent = Q(t.one(["0", "10", "12", t.decimal(0, 24, 2)])), rule = t.one([undefined, ...RULES]), matures = rule === "isda" ? "2027-12-31" : undefined, { round, r } = rounding(), net = (x) => (x[1] ?? ZERO).sub(x[2] ?? 0);
  const interest = r(sum(rows.map((x) => { const d = day(x[0]); return net(x).percent(percent).mul(d <= to ? year(d, to, rule ?? "act365", 0) : year(to, d, rule ?? "act365", 0).neg()); }))), total = sum(rows.map(net));
  t.check("account_current", { lines: write(t, ["date", "debit", "credit"], rows), to: dayText(to), percent, rule, matures, round }, {
    value: total.add(interest), exact: true,
    test: (x) => { const row = table(x, "account").rows.find((w) => w[1] === "interest"); if (!(row ? num(row[2]).sub(num(row[3])) : ZERO).eq(interest)) return `the interest is ${row?.join(" ")}, not ${interest}`; const why = balances(x, "account"); if (why) return why; if (rule && !/^act/.test(rule)) return ""; const seen = text(x); for (const w of rows) if (!seen.includes(`"${net(w).mul(to - day(w[0])).text()}"`) && !seen.includes(`"${net(w).abs().mul(to - day(w[0])).text()}"`)) return `the product ${net(w).mul(to - day(w[0]))} is not in the table`; return ""; },
  });
}
// Without interest it is the running balance of the same rows.
for (let i = 0; i < 40; i++) {
  const rows = t.list(1, 9, () => { const d = t.chance(50); return [t.date("2026-04-01", "2026-06-30"), d ? money(t) : null, d ? null : money(t)]; }), inputs = { lines: write(t, ["date", "debit", "credit"], rows), to: "2026-06-30", percent: "0" }, [a, b] = [ask("account_current", inputs), ask("running_balance", { opening: "0", lines: inputs.lines })];
  t.holds("account_current", inputs, a.ok && num(a.value).eq(num(b.value)), `it gives ${a.value ?? a.error}, and the running balance is ${b.value}`);
}
t.refuses("account_current", { lines: "2026-04-01=-5", to: "2026-04-30", percent: "5" }, /below 0/);
t.refuses("account_current", { lines: "2026-04-01=5", to: "2026-04-30", percent: "-5" }, /from 0/);
t.refuses("account_current", { lines: "", to: "2026-04-30", percent: "5" });
t.end();
