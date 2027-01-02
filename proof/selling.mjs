// Claim: the answers about selling and buying are right: price lists and discounts one after the other, free goods, offers
// compared, the parts of a bill and their days, credit limits, commissions, freight, bills for projects and for time, and what
// points and coupons are worth. All documents add up. What cannot be right is refused.
//
// How the right values are worked out, with exact fractions:
//   price lists      each step of the list takes its pieces away, from the first piece on; the discounts again as one product
//   free goods       piece by piece at the till: so many are paid, so many are free, and again
//   offers           each offer as a bill of its own, and a sorted list that grows one by one
//   parts of a bill  the days are counted on the calendar; the parts must add up to the bill
//   commission       the steps are walked up one by one; the line between two steps is laid through both of them
//   freight          every step of the rates is tried as a shipment of its own, and the cheapest one counts
//   bills            line by line, rounded where the description says so, and added again from the printed lines
//
//   node proof/selling.mjs 7          other cases
//   node proof/selling.mjs --spoil    changes some replies on purpose, and must find all of these
import { proof, Q, sum, day, dayText } from "./kit.mjs";
import { tradeTools } from "./trade.mjs";

const t = proof("selling");
const { tradeWays, tradeRound, tradeCheck, tradeRows, tradeNumber, tradePercent, tradeMaybe, tradeNames, readNumber } = tradeTools(t);
const NOUGHT = Q(0), HUNDRED = Q(100);
const whole_ = (n) => Q(BigInt(n));
/** A limit with more decimals than the rounding has: they are cut off, so that it is never passed. */
const limitOf = (x, round) => Q(x).round(round === "none" ? 15 : Number((round ?? "2").split(" ")[0]), "down");
/** What is left after a discount. */
const afterOff = (x, percent) => Q(x).mul(HUNDRED.sub(percent)).div(100);
/** Numbers that rise, from 0 or from a first one. */
const climbing = (n, first, step) => { const out = [Q(first)]; while (out.length < n) out.push(out.at(-1).add(step())); return out; };

// A price for a quantity -------------------------------------------------------------------------------------------------------
for (let i = 0; i < 320; i++) {
  const price = tradeNumber(true, 300), has = tradeMaybe(() => t.one(["percent", "price", "off"])), apply = tradeMaybe(() => t.one(["all", "parts"]), 70), n = t.chance(12) ? 0 : t.pick(1, 5), round = t.one(tradeWays);
  const value = () => ({ percent: tradePercent(), price: tradeNumber(true, 300), off: afterOff(price, t.pick(0, 100)).round(10, "down").text() })[has ?? "percent"];
  const steps = climbing(Math.max(n, 1), t.one(["0", "50", "10", "2.5"]), () => t.one([String(t.pick(1, 200)), t.decimal(1, 60, 1)])).slice(0, n).map((from) => [from.text(), value()]);
  const quantity = t.chance(30) && n ? t.one(steps.map((s) => s[0]).concat("7").filter((q) => Q(q).sign)) : t.one([String(t.pick(1, 400)), tradeNumber(false, 400)]), discounts = tradeMaybe(() => t.list(1, 4, () => tradePercent()));
  const costs = ([, v]) => ({ percent: afterOff(price, v), price: Q(v), off: Q(price).sub(v) })[has ?? "percent"], x = { quantity, price, steps: n ? tradeRows("from value", steps) : undefined, step_has: has, apply, discounts: discounts?.join(" "), round };
  let holds = Q(price), goods;
  const reached = steps.filter((s) => Q(s[0]).cmp(quantity) <= 0);
  if (reached.length) holds = costs(reached.at(-1));
  if (apply === "parts") { // from the first piece on: each limit ends one price and begins the next one
    goods = NOUGHT; let at = NOUGHT, now = Q(price);
    for (const s of [...steps, null]) { const end = s ? Q(s[0]).min(quantity) : Q(quantity); goods = goods.add(end.sub(at).mul(now)); at = end; if (s) now = costs(s); }
  } else goods = holds.mul(quantity);
  const lines = {}; let left = goods; (discounts ?? []).forEach((d, k) => (lines[`after discount ${k + 1}`] = left = afterOff(left, d)));
  t.holds("price_rule", x, left.eq(goods.mul((discounts ?? []).reduce((a, d) => a.mul(HUNDRED.sub(d)), Q(1))).div(HUNDRED.pow((discounts ?? []).length))), "the discounts do not make one product");
  const pay = tradeRound(round)(left), list = Q(quantity).mul(price), cheaper = apply !== "parts" && steps.some((s) => Q(s[0]).gt(quantity) && Q(s[0]).mul(costs(s)).lt(goods)), next = steps.find((s) => Q(s[0]).gt(quantity));
  tradeCheck("price_rule", x, { value: pay, steps: { ...(apply === "parts" ? {} : { "price that holds": holds }), goods, ...lines, "price of one": pay.div(quantity), ...(Q(price).sign ? { "less than the list in percent": HUNDRED.sub(pay.mul(100).div(list)) } : {}), "to pay": pay }, test: (r) => {
    const says = r.answer.steps.some((s) => /would cost less/.test(s.note)), mustSay = apply !== "parts" && next && Q(next[0]).mul(costs(next)).lt(goods);
    return (mustSay && !says) || (says && !cheaper) ? `${says ? "it says" : "it does not say"} that the next step would cost less` : "";
  } });
}
// A chain of 20, 10 and 5 percent is 31.6 percent, as every textbook of commercial arithmetic has it.
tradeCheck("price_rule", { quantity: "1", price: "100", discounts: "20 10 5" }, { value: Q("68.4") });
for (const x of [{ quantity: "0" }, { quantity: "-1" }, { price: "-1" }, { steps: "5=1;5=2" }, { steps: "5=1;4=2" }, { steps: "5=101" }, { steps: "5=-1" }, { steps: "-5=1" }, { steps: "5=11", step_has: "off" }, { steps: "5=-1", step_has: "price" }, { discounts: "101" }, { discounts: "-1" }, { discounts: Array(21).fill("1").join(" ") }, { apply: "some" }]) t.refuses("price_rule", { quantity: "5", price: "10", ...x });

// Buy some, get some -------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 220; i++) {
  const quantity = t.one([t.pick(1, 12), t.pick(1, 500)]), price = tradeNumber(false, 900), buy = t.pick(1, 12), free = t.pick(1, 6), way = t.one(["inside", "on-top"]), most = tradeMaybe(() => t.pick(1, 20), 30), round = t.one(tradeWays);
  let paid = 0, got = 0;
  if (way === "inside") for (let k = 1, place = 0; k <= quantity; k++) { place = place % (buy + free) + 1; if (place > buy && got < (most ?? Infinity)) got++; else paid++; }
  else { for (let k = 1; k <= quantity; k++) { paid++; if (k % buy === 0) got += free; } got = Math.min(got, most ?? got); }
  const pay = tradeRound(round)(Q(price).mul(paid)), all = paid + got;
  tradeCheck("free_goods", { quantity, price, buy, free, way, most, round }, { value: pay.div(all), steps: { "free pieces": whole_(got), "all pieces": whole_(all), "to pay": pay, "like a discount in percent": whole_(got).mul(100).div(all), "price of one": pay.div(all) } });
}
tradeCheck("free_goods", { quantity: "300000001", price: "2", buy: "2", free: "1", way: "inside" }, { value: Q(400000002n, 300000001n), steps: undefined });
for (const x of [{ quantity: "0" }, { quantity: "2.5" }, { price: "0" }, { buy: "0" }, { free: "0" }, { way: "both" }, { way: undefined }, { most: "-1" }]) t.refuses("free_goods", { quantity: "5", price: "10", buy: "2", free: "1", way: "inside", ...x });

// Offers ------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 220; i++) {
  const quantity = tradeNumber(false, 3000), percent = tradeMaybe(() => t.one(["12", "0", t.decimal(0, 30, 2)])), year = tradeMaybe(() => "360", 30), round = t.one(tradeWays), put = tradeRound(round), twins = t.chance(10);
  const offers = tradeNames(t.pick(1, 6), ["Mehta", "Rao & Co", "Müller", "शाह"]).map((name) => (twins ? [name, "10", "5"] : [name, tradeNumber(false, 300), tradeMaybe(() => t.one(["0", "5", "99", t.decimal(0, 60, 2)])), tradeMaybe(() => tradeNumber(true, 3000)), tradeMaybe(() => tradePercent()), tradeMaybe(() => t.one(["30", "60", "90", "0", "45.5"])), tradeMaybe(() => t.one(["0", "1", "2.5", "50"]))]));
  const rows = offers.map(([name, price, off, costs, tax, days, bad]) => {
    const goods = put(afterOff(Q(quantity).mul(price), off ?? 0)), c = Q(costs ?? 0), duty = put(goods.add(c).percent(tax ?? 0)), pay = goods.add(c).add(duty), wait = put(pay.mul(percent ?? 0).mul(days ?? 0).div(Q(year ?? 365).mul(100))), cost = pay.sub(wait), good = afterOff(quantity, bad ?? 0);
    return [name, goods, c, duty, pay, wait, cost, good, cost.div(good)];
  });
  const x = { quantity, offers: tradeRows("name price discount costs tax days faulty", offers), percent, a_year: year, round };
  if (rows.some((r) => r[6].sign <= 0)) { t.refuses("compare_offers", x, /not above 0/); continue; }
  const sorted = []; for (const r of rows) { const at = sorted.findIndex((o) => r[8].lt(o[8])); if (at < 0) sorted.push(r); else sorted.splice(at, 0, r); }
  const [best] = sorted;
  tradeCheck("compare_offers", x, { value: best[8], steps: { "cost of the best offer": best[6], "good pieces of the best offer": best[7], "best for one good piece": best[8] }, notes: { "best for one good piece": { test: (note) => note.startsWith(best[0]), toString: () => best[0] } },
    tables: { Offers: { columns: ["offer", "goods", "costs", "tax", "to pay", "waiting", "cost", "good pieces", "for one good piece", "more than the best in percent"], rows: sorted.map((r) => [...r, undefined]) } },
    test: (r) => { // the percentage may come from the two printed prices for one good piece, which end at their 15th decimal
      for (const [k, o] of sorted.entries()) { const given = r.answer.tables[0].rows[k][9], part = o[8].mul(100).div(best[8]), off = part.mul(Q(1).div(best[8]).add(Q(1).div(o[8]))).add(1).mul(Q(6n, 10n ** 16n)); if (!readNumber(given) || readNumber(given).sub(part.sub(100)).abs().gt(off)) return `${o[0]} is ${given} percent more, not ${part.sub(100)}`; }
      return ""; } });
}
for (const x of [{ quantity: "0" }, { offers: "A=0" }, { offers: "A=1=100" }, { offers: "A=1=-1" }, { offers: "A=1=0=-1" }, { offers: "A=1=0=0=101" }, { offers: "A=1=0=0=0=3651" }, { offers: "A=1=0=0=0=0=100" }, { offers: "A=1;A=2" }, { offers: "" }, { percent: "101" }, { percent: "-1" }, { a_year: "0" }]) t.refuses("compare_offers", { quantity: "5", offers: "A=1;B=2", ...x });

// When a bill is paid ------------------------------------------------------------------------------------------------------------------------
/** The last day of a month: one day after the other, until the month changes. */
const lastOfMonth = (n) => { const month = dayText(n).slice(0, 7); while (dayText(n + 1).slice(0, 7) === month) n++; return n; };
for (let i = 0; i < 240; i++) {
  const round = t.one(tradeWays), put = tradeRound(round), places = round === "none" ? 4 : Number((round ?? "2").split(" ")[0]), amount = t.one([t.decimal(1, 900000, places), String(t.pick(1, 90)) + "0000", t.decimal(1, 9, places)]), date = t.chance(25) ? t.one(["2024-01-31", "2024-02-29", "2023-12-31", "2025-02-01", "2100-02-28"]) : t.date("2000-01-01", "2060-12-31");
  const n = t.pick(1, 6), cuts = [...new Set(Array.from({ length: n - 1 }, () => (t.chance(70) ? 100 * t.pick(1, 99) : t.pick(1, 9999))))].sort((a, b) => a - b), ends = [...cuts, 10000], parts = ends.map((c, k) => [Q(BigInt(c - (k ? ends[k - 1] : 0)), 100n).text(), t.one(["0", "30", "60", String(t.pick(0, 400)), "3650"]), tradeMaybe(() => t.one(["bill", "month-end"]))]);
  const early = tradeMaybe(() => t.one(["2", "0.5", "0", t.decimal(0, 20, 2)])), within = early === undefined ? undefined : tradeMaybe(() => String(t.pick(0, 60)));
  const from = day(date), due = parts.map(([, d, after]) => (after === "month-end" ? lastOfMonth(from) : from) + Number(d)), money = parts.slice(0, -1).map(([p]) => put(Q(amount).percent(p))); money.push(Q(amount).sub(sum(money)));
  const x = { amount, date, parts: tradeRows("percent days after", parts), early_percent: early, early_days: within, round };
  if (money.at(-1).sign < 0) { t.refuses("payment_terms", x, /too small/); continue; }
  const average = sum(money.map((m, k) => m.mul(due[k] - from))).div(amount), last = dayText(from + Number(within ?? 0)), off = early === undefined ? NOUGHT : put(Q(amount).percent(early));
  tradeCheck("payment_terms", x, { value: average, steps: { ...(early !== undefined && Q(early).sign ? { "when all is paid early": Q(amount).sub(off) } : {}), "days on average": average }, notes: early !== undefined && Q(early).sign ? { "when all is paid early": new RegExp(last) } : {},
    tables: { Dues: { columns: ["part", "due", "days", "percent", "amount"], rows: [...parts.map(([p], k) => [String(k + 1), dayText(due[k]), whole_(due[k] - from), Q(p), money[k]]), ["total", null, null, HUNDRED, Q(amount)]] } } });
}
for (const x of [{ amount: "0" }, { amount: "-5" }, { amount: "10.555" }, { date: "2026-02-30" }, { parts: "50=0;49=1" }, { parts: "50=0;51=1" }, { parts: "100=-1" }, { parts: "100=1.5" }, { parts: "100=3651" }, { parts: "0=1;100=2" }, { parts: "100=1=never" }, { parts: "" }, { early_percent: "100" }, { early_percent: "-1" }, { early_percent: "2", early_days: "3651" }]) t.refuses("payment_terms", { amount: "100", date: "2026-01-05", parts: "100=30", ...x });

// How much a customer may owe ------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 220; i++) {
  const round = t.one(tradeWays), x = { sales: tradeNumber(false, 900000), days: t.one(["30", "45", "90", t.decimal(1, 400, 1)]), a_year: tradeMaybe(() => t.one(["360", "300"]), 30), equity: tradeMaybe(() => tradeNumber(true, 900000)), equity_percent: undefined, most: tradeMaybe(() => tradeNumber(false, 90000), 40), trust: tradeMaybe(() => t.one(["0", "80", "100", "200", t.decimal(0, 200, 2)])), open: tradeMaybe(() => tradeNumber(true, 50000)), order: tradeMaybe(() => tradeNumber(true, 20000)), round };
  if (x.equity !== undefined) x.equity_percent = tradeMaybe(() => tradePercent(false));
  const needs = Q(x.sales).mul(x.days).div(x.a_year ?? 365), bears = x.equity === undefined ? null : Q(x.equity).percent(x.equity_percent ?? 10), low = [bears, x.most === undefined ? null : Q(x.most)].reduce((a, b) => (b && b.lt(a) ? b : a), needs), limit = tradeRound(round)(low.percent(x.trust ?? 100)), free = limit.sub(x.open ?? 0), after = free.sub(x.order ?? 0), ordered = x.order !== undefined && Q(x.order).sign > 0;
  tradeCheck("credit_limit", x, { value: limit, steps: { "what the customer needs": needs, ...(bears ? { "what the customer can bear": bears } : {}), lowest: low, limit, "still free": free, ...(ordered ? { "free after the order": after } : {}) }, notes: ordered ? { "free after the order": after.sign < 0 ? /does not fit/ : /^(?!.*does not).*fits/ } : {} });
}
// 1000 x 60 / 360 x 60% is 100 in whole, and so is its rounding up or down.
for (const round of ["0 up", "2 down"]) tradeCheck("credit_limit", { sales: "1000", days: "60", a_year: "360", trust: "60", round }, { value: Q(100) });
for (const x of [{ sales: "0" }, { days: "0" }, { days: "3651" }, { a_year: "0" }, { equity: "-1" }, { equity: "5", equity_percent: "0" }, { equity: "5", equity_percent: "101" }, { most: "0" }, { trust: "201" }, { trust: "-1" }, { open: "-1" }, { order: "-1" }]) t.refuses("credit_limit", { sales: "1000", days: "30", ...x });

// Commission against a target ---------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 240; i++) {
  const target = tradeNumber(false, 90000), pay = tradeNumber(true, 50000), between = t.one(["step", "line"]), round = t.one(tradeWays), n = t.pick(1, 5);
  const plan = climbing(n, t.one(["0", "50", "80", "95.5"]), () => t.one([String(t.pick(1, 40)), t.decimal(1, 30, 2)])).map((r) => [r.text(), t.chance(70) ? String(t.pick(0, 250)) : t.decimal(0, 300, 2)]);
  const sales = t.chance(30) ? Q(target).percent(t.one(plan)[0]).round(10, "down").text() : t.one([tradeNumber(true, 100000), Q(target).mul(t.pick(0, 200)).div(100).round(4).text()]), R_ = Q(sales).mul(100).div(target);
  let P = NOUGHT; plan.forEach(([r, p], k) => { if (R_.lt(r)) return; P = Q(p); const up = plan[k + 1]; if (between === "line" && up && R_.lt(up[0])) { const far = R_.sub(r).div(Q(up[0]).sub(r)); P = Q(p).mul(Q(1).sub(far)).add(Q(up[1]).mul(far)); } });
  const value = tradeRound(round)(Q(pay).percent(P));
  tradeCheck("sales_target", { sales, target, pay, steps: tradeRows("reached paid", plan), between, round }, { value, steps: { "reached in percent": R_, "still to sell": Q(target).sub(sales).max(0), "paid in percent": P, commission: value } });
}
for (const x of [{ sales: "-1" }, { target: "0" }, { pay: "-1" }, { steps: "" }, { steps: "80=50;80=60" }, { steps: "80=50;70=60" }, { steps: "-1=50" }, { steps: "80=-1" }, { steps: "80=10001" }, { between: "curve" }, { between: undefined }]) t.refuses("sales_target", { sales: "90", target: "100", pay: "10", steps: "80=50;100=100", between: "step", ...x });

// Freight -----------------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 320; i++) {
  const by = t.one(["weight", "value", "higher", "both"]), round = t.one(tradeWays), put = tradeRound(round), heavy = by !== "value", dear = by !== "weight", room = heavy ? tradeMaybe(() => t.one([tradeNumber(false, 900000), String(t.pick(1, 99) * 10000)]), 40) : undefined;
  const rates = heavy ? climbing(t.pick(1, 5), t.one(["0", "0", "10"]), () => t.one([String(t.pick(1, 60)), "55", "2.5"])).map((f) => [f.text(), t.one([String(t.pick(1, 90)), tradeNumber(true, 80)])]) : undefined;
  if (rates && t.chance(60)) { const falling = rates.map((r) => Q(r[1])).sort((a, b) => b.cmp(a)); rates.forEach((r, k) => (r[1] = falling[k].text())); }
  const weight = heavy ? (t.chance(25) && Q(rates.at(-1)[0]).sign ? rates.at(-1)[0] : t.one([tradeNumber(false, 200), String(t.pick(1, 150))])) : undefined;
  const x = { by, weight: room && t.chance(20) ? undefined : weight, rates, next_step: heavy ? tradeMaybe(() => t.one(["yes", "yes", "no"]), 70) : undefined, volume: room, divisor: room ? t.one(["5000", "6000", "333.3"]) : undefined, unit: heavy ? tradeMaybe(() => t.one(["0.5", "1", "0", "10", "0.3"])) : undefined, goods: dear ? tradeNumber(false, 90000) : undefined, value_percent: dear ? t.one(["0.5", "1", "2.25", "100"]) : undefined, least: tradeMaybe(() => tradeNumber(true, 900), 40), on_top: tradeMaybe(() => t.one(["12", "0", "18.5", "1000"])), round };
  const roomy = room ? Q(room).div(x.divisor) : null, heavier = heavy ? Q(x.weight ?? 0).max(roomy ?? 0) : null, unit = Q(x.unit ?? 0), counts = heavy ? (unit.sign ? heavier.div(unit).ceil().mul(unit) : heavier) : null;
  let byWeight = null;
  if (heavy) { let at = 0; rates.forEach((r, k) => { if (counts.cmp(r[0]) >= 0) at = k; }); const tries = [counts.mul(rates[at][1])]; if (x.next_step === "yes") for (const r of rates.slice(at + 1)) tries.push(Q(r[0]).max(counts).mul(r[1])); byWeight = tries.reduce((a, b) => a.min(b)); }
  const byValue = dear ? Q(x.goods).percent(x.value_percent) : null, sum_ = { weight: byWeight, value: byValue, higher: byWeight && byValue ? byWeight.max(byValue) : null, both: byWeight && byValue ? byWeight.add(byValue) : null }[by], freight = put(sum_.max(x.least ?? 0)), top = put(freight.percent(x.on_top ?? 0));
  // The weight of the room may end at its 15th decimal before it is multiplied.
  const slack = roomy ? sum(rates.map((r) => r[1])).add(1).mul(Q(1n, 10n ** 15n)) : undefined;
  tradeCheck("freight_charge", { ...x, rates: rates ? tradeRows("from value", rates) : undefined }, { slack, value: freight.add(top), steps: { ...(roomy ? { "weight of the room": roomy } : {}), ...(heavy ? { "weight that counts": counts, "by weight": byWeight } : {}), ...(dear ? { "by value": byValue } : {}), freight, "on top": top, "to pay": freight.add(top) } });
}
// Nothing is left to be rounded up or to be cut off: 850000 cubic centimetres at 6000 for a kilogram and 6 for each of them are 850
// in whole, and 500000 at 12 are 1000.
tradeCheck("freight_charge", { by: "weight", volume: "850000", divisor: "6000", rates: "0=6", round: "0 up" }, { value: Q(850) });
tradeCheck("freight_charge", { by: "weight", volume: "500000", divisor: "6000", rates: "0=12", round: "2 down" }, { value: Q(1000) });
for (const x of [{ by: "room" }, { by: undefined }, { rates: undefined }, { rates: "0=5;0=4" }, { rates: "5=5;1=4" }, { rates: "0=-5" }, { weight: "-1" }, { volume: "5" }, { volume: "5", divisor: "0" }, { volume: "-5", divisor: "1" }, { unit: "-1" }, { least: "-1" }, { on_top: "1001" }, { on_top: "-1" }, { by: "value" }, { by: "value", goods: "5", value_percent: "101" }, { by: "higher" }, { next_step: "maybe" }]) t.refuses("freight_charge", { by: "weight", weight: "5", rates: "0=5", ...x });

// Bills for a project ----------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 260; i++) {
  const round = t.one(tradeWays), put = tradeRound(round), bill = t.one(["done", "finished"]);
  // A contract has no more decimals than its bills.
  const places = round === "none" ? 4 : Number((round ?? "2").split(" ")[0]), stages = tradeNames(t.pick(1, 6), ["Foundation", "Walls", "Dach", "छत"]).map((name) => { const amount = Q(tradeNumber(true, 90000)).round(places).text(); return [name, amount, t.one(["0", "100", "100", String(t.pick(0, 100)), t.decimal(0, 100, 2)]), tradeMaybe(() => t.one(["0", amount, Q(amount).mul(t.pick(0, 100)).div(100).round(4, "down").text()]))]; });
  const kept = tradeMaybe(() => t.one(["5", "10", "0", "2.5"])), part = tradeMaybe(() => t.one(["10", "90", "33.33"])), left = part === undefined ? undefined : t.one([tradeNumber(true, 9000), "0", "10000000"]), tax = tradeMaybe(() => tradePercent()), on = tradeMaybe(() => t.one(["bill", "rest"]));
  const rows = stages.map(([name, amount, done, billed]) => { const worth = put(Q(amount).percent(done)), old = put(billed ?? 0), now = bill === "done" || Q(done).eq(100) ? worth.sub(old).max(0) : NOUGHT; return [name, Q(amount), Q(done), worth, old, now, worth.sub(old).sub(now)]; });
  const total = (k) => sum(rows.map((r) => r[k])), now = total(5), held = put(now.percent(kept ?? 0)), used = put(now.percent(part ?? 0)).min(limitOf(left ?? 0, round)), rest = now.sub(held).sub(used), duty = put((on === "rest" ? rest : now).percent(tax ?? 0)), pay = rest.add(duty);
  tradeCheck("progress_bill", { stages: tradeRows("name amount done billed", stages), bill, kept, advance_percent: part, advance_left: left, tax, tax_on: on, round }, { value: pay, steps: { "work done": total(3), "this bill": now, "kept back": held, "advance used": used, tax: duty, "work not billed": total(3).sub(total(4)).sub(now), "to pay": pay },
    tables: { Stages: { columns: ["stage", "amount", "done in percent", "worth", "billed before", "this bill", "not billed"], rows: [...rows, ["total", total(1), null, total(3), total(4), now, total(6)]] } } });
}
for (const x of [{ stages: "" }, { stages: "A=-1=5" }, { stages: "A=5=101" }, { stages: "A=5=-1" }, { stages: "A=5=5=6" }, { stages: "A=5=5=-1" }, { stages: "A=5=5;A=5=5" }, { bill: "all" }, { bill: undefined }, { kept: "101" }, { kept: "60", advance_percent: "41", advance_left: "5" }, { advance_left: "-1" }, { tax: "101" }, { tax_on: "me" }]) t.refuses("progress_bill", { stages: "A=5=5", bill: "done", ...x });

// Bills for time ------------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 260; i++) {
  const round = t.one(tradeWays), put = tradeRound(round), what = tradeMaybe(() => t.one(["lines", "sum"]), 70), minutes = tradeMaybe(() => t.one(["15", "6", "0", "60", "7", "0.5", "1440"])), step = Q(minutes ?? 0);
  const lines = Array.from({ length: t.pick(1, 7) }, () => [t.one(["Design", "Code", "Müller", "काम"]), t.one([t.decimal(0, 9, 2), String(t.pick(0, 12)), "0.25", tradeNumber(true, 40)]), t.one([String(t.pick(1, 30) * 100), tradeNumber(true, 300)]), tradeMaybe(() => t.one(["yes", "no"]), 40)]);
  const rows = lines.map(([name, h, rate, yes]) => { let b = yes === "no" ? NOUGHT : Q(h); if (step.sign && b.sign) { const units = b.mul(60).div(step).ceil(); b = units.mul(step).div(60); } const exact = b.mul(rate); return [name, Q(h), b, Q(rate), what === "sum" ? exact : put(exact)]; });
  const time = what === "sum" ? put(sum(rows.map((r) => r[4]))) : sum(rows.map((r) => r[4])), discount = tradeMaybe(() => tradePercent()), most = tradeMaybe(() => t.one(["0", tradeNumber(true, 9000)]), 40), expenses = tradeMaybe(() => tradeNumber(true, 900)), tax = tradeMaybe(() => tradePercent());
  const off = put(time.percent(discount ?? 0)), cut = most === undefined ? NOUGHT : time.sub(off).sub(limitOf(most, round)).max(0), spent = put(expenses ?? 0), before = time.sub(off).sub(cut).add(spent), duty = put(before.percent(tax ?? 0)), pay = before.add(duty), hours = sum(rows.map((r) => r[1])), ours = sum(lines.filter((l) => l[3] !== "no").map((l) => l[1]));
  tradeCheck("time_bill", { lines: tradeRows("name hours rate billed", lines), minutes, discount, most, expenses, tax, round_what: what, round }, { value: pay,
    steps: { hours, "billed hours": sum(rows.map((r) => r[2])), ...(hours.sign ? { "billed in percent": ours.mul(100).div(hours) } : {}), time, ...(Q(discount ?? 0).sign ? { discount: off } : {}), ...(most === undefined ? {} : { limit: cut }), expenses: spent, ...(Q(tax ?? 0).sign ? { tax: duty } : {}), "to pay": pay },
    tables: { Lines: { columns: ["line", "hours", "billed hours", "rate", "amount"], rows: [...rows, ["total", hours, sum(rows.map((r) => r[2])), null, time]] } } });
}
for (const x of [{ lines: "" }, { lines: "A=-1=5" }, { lines: "A=1=-5" }, { lines: "A=1=5=maybe" }, { minutes: "1441" }, { minutes: "-1" }, { discount: "101" }, { most: "-1" }, { expenses: "-1" }, { tax: "101" }, { round_what: "all" }]) t.refuses("time_bill", { lines: "A=1=5", ...x });

/** An amount of a document: no more decimals than its rounding has. */
const placed = (x, round) => Q(x).round(round === "none" ? 4 : Number((round ?? "2").split(" ")[0])).text();
// Points and coupons ------------------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 260; i++) {
  const round = t.one(tradeWays), put = tradeRound(round), kind = t.one(["none", "off", "percent", "percent"]), spend = placed(t.one([Q(tradeNumber(false, 9000)).add(1).text(), String(t.pick(1, 90) * 100)]), round);
  const typed = t.chance(20) ? tradeNumber(false, 900) : spend, x = { spend: typed, every: tradeMaybe(() => t.one(["100", "1", "50", "0.3", "150"])), points: tradeMaybe(() => t.one(["1", "4", "2.5", tradeNumber(true, 20)]), 80), point_value: tradeMaybe(() => t.one(["0.25", "1", "0", t.decimal(0, 2, 3)]), 80), used: tradeMaybe(() => tradePercent()), coupon_off: kind === "off" ? tradeNumber(false, 900) : undefined, coupon_percent: kind === "percent" ? tradePercent(false) : undefined, coupon_most: kind === "percent" ? tradeMaybe(() => t.one(["0", tradeNumber(true, 600)])) : undefined, coupon_from: kind === "none" ? undefined : tradeMaybe(() => t.one([spend, "0", tradeNumber(true, 9000)])), fee: tradeMaybe(() => tradeNumber(true, 300)), round };
  let coupon = kind === "off" ? Q(x.coupon_off) : kind === "percent" ? Q(typed).percent(x.coupon_percent) : NOUGHT; if (x.coupon_most !== undefined) coupon = coupon.min(x.coupon_most); if (Q(typed).lt(x.coupon_from ?? 0)) coupon = NOUGHT;
  coupon = put(coupon).min(limitOf(typed, round)); // a coupon that is rounded up is not worth more than what is bought
  const pay = Q(typed).sub(coupon), points = Q(x.points ?? 0).mul(pay.div(x.every ?? 1).floor()), worth = put(points.mul(x.point_value ?? 0).percent(x.used ?? 100)), value = coupon.add(worth).sub(put(x.fee ?? 0));
  tradeCheck("loyalty_value", x, { value, steps: { coupon, "to pay": pay, points, "worth of the points": worth, "like a discount in percent": value.mul(100).div(typed), worth: value } });
}
for (const x of [{ spend: "0" }, { every: "0" }, { points: "-1" }, { point_value: "-1" }, { used: "101" }, { coupon_off: "0" }, { coupon_off: "5", coupon_percent: "5" }, { coupon_percent: "0" }, { coupon_percent: "101" }, { coupon_most: "5" }, { coupon_off: "5", coupon_most: "4" }, { coupon_from: "-1" }, { fee: "-1" }]) t.refuses("loyalty_value", { spend: "100", ...x });

t.end();
