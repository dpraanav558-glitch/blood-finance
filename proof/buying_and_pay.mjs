// Claim: order quantities, stock levels, working capital, money before it is due, pay, leave and the last pay (version 1.5)
// give what the textbooks say, refuse what would mislead, add up to the last digit, and every printed line gives its result
// again.
//
// How the right values are worked out, with exact fractions, from the descriptions and the textbooks alone:
//   order quantities   no formula for the best size: it is the size at which one more piece saves as much in ordering as it
//                      costs in keeping, and that place is closed in on from both sides. Then many other sizes around it, and
//                      over all prices, are tried, and none may cost less.
//   safety stock       the point of the normal distribution is found by halving.
//   credit terms       a rate is put back: the money now, with that rate for the time, must give the money later.
//   best cash          Miller and Orr: the spread whose cube is right, closed in on in the same way; Baumol as an order quantity of money.
//   ageing             every bill is counted day by day into its band.
//   salary slip        an own reader of the rules, which starts from the net pay and asks back for each line that it needs. A
//                      wanted net pay is put back: the amount found gives it, and the smallest step less does not.
//   commission         each step adds the difference of its rate to the one before, for all sales above it.
//   time sheets        day by day, with a counter for the normal hours of the week.
//   plans and leave    month by month, person by person; arrears day by day.
// Money that is rounded must be exactly right, and so must every sum of it. Numbers that are not rounded may be off by 1 in
// 10^14. Cells of the tables are all compared, and so are their names and their order.
//
//   node proof/buying_and_pay.mjs             the same cases for everybody
//   node proof/buying_and_pay.mjs 7           other cases
//   node proof/buying_and_pay.mjs --spoil     changes some replies on purpose, and must find all of these
import { proof, Q, R, sum, day, dayText } from "./kit.mjs";
import { tableTools } from "./tables.mjs";

const t = proof("buying_and_pay");
const { ways: payWays, roundAs: payRound, checkAll: payCheck, give: payGive, someAmount: payAmount, somePrice: payPrice, someSigned: paySigned, someNames: payNames, larger: payMax, smaller: payMin } = tableTools(t);
const ZERO = Q(0), HUNDRED = Q(100);
const payMaybe = (percent, make) => (t.chance(percent) ? make() : undefined);
const payPart = (x, p) => Q(x).mul(p).div(100);
const paySum = (rows, c) => sum(rows.map((r) => r[c]));
/** The place above 0 where a falling function gets to 0. Two places with different signs close in on it: each new one is
    where the straight line between them gets to 0, and a side that stays too long counts half (the way of Illinois). */
const payClose = Q(1n, 10n ** 57n);
const payPlace = (f) => {
  let low = Q(1), high = Q(1);
  while (f(low).sign < 0) low = low.div(16);
  while (f(high).sign > 0) high = high.mul(16);
  let a = f(low), b = f(high), stayed = 0;
  for (let i = 0; i < 200 && a.sign && b.sign && high.sub(low).gt(payClose); i++) {
    const at = R.trim(low.mul(b).sub(high.mul(a)).div(b.sub(a))), c = R.trim(f(at));
    if (at.eq(low) || at.eq(high) || !c.sign) { low = high = at; break; }
    if (c.sign > 0) { low = at; a = c; if (stayed === 1) b = R.trim(b.div(2)); stayed = 1; } else { high = at; b = c; if (stayed === -1) a = R.trim(a.div(2)); stayed = -1; }
  }
  const near = !a.sign ? low : !b.sign ? high : low.add(high).div(2), edge = Q(1n, 10n ** 45n);
  if (f(near.sub(edge)).sign < 0 || f(near.add(edge)).sign > 0) throw new Error("the place was not found");
  const short = near.round(25); // the end of a number that has one
  return f(short).sign === 0 ? short : near;
};

// Stock ---------------------------------------------------------------------------------------------------------------------
/** The cost of keeping one, as holding, a percent of the price, or both. */
const payKeeping = (withPrice) => {
  const how = t.one(["amount", "percent", "both"]);
  const holding = how !== "percent" ? t.decimal("0.1", 40, 2) : undefined, holding_percent = how !== "amount" ? t.decimal(1, 40, 1) : undefined, price = withPrice ? t.decimal(1, 400, 2) : undefined;
  return { holding, holding_percent, price: how !== "amount" || t.chance(50) ? price : undefined };
};
const payBestSize = (demand, each, H) => payPlace((q) => Q(demand).mul(each).sub(q.mul(q).mul(H).div(2)));
for (let i = 0; i < 150; i++) {
  const round = t.one(payWays), rnd = payRound(round), demand = payAmount(false, 90000), order_cost = t.decimal(1, 900, 2), keep = payKeeping(true), now = payMaybe(50, () => payAmount(false, 5000)), year_days = payMaybe(50, () => t.one([360, 365, 366, 300]));
  const H = Q(keep.holding ?? 0).add(payPart(keep.price ?? 0, keep.holding_percent ?? 0)), q = payBestSize(demand, order_cost, H), orders = Q(demand).div(q);
  const cost = (x) => Q(demand).div(x).mul(order_cost).add(Q(x).div(2).mul(H)), both = rnd(orders.mul(order_cost)).add(rnd(q.div(2).mul(H)));
  const bothNow = now && rnd(Q(demand).div(now).mul(order_cost)).add(rnd(Q(now).div(2).mul(H)));
  payCheck("order_quantity", { demand, order_cost, ...keep, now, year_days, round }, {
    value: q, steps: { "cost of keeping one": H, "order quantity": q, "orders a year": orders, "days between orders": Q(year_days ?? 365).div(orders), "cost of ordering": rnd(orders.mul(order_cost)), "cost of keeping": rnd(q.div(2).mul(H)), "both costs": both,
      "cost with the goods": keep.price ? both.add(rnd(Q(demand).mul(keep.price))) : null, "both costs now": now ? bothNow : null, saved: now ? bothNow.sub(both) : null },
    test: (r) => { const given = cost(r.value); for (let k = 0; k < 12; k++) if (cost(Q(r.value).mul(t.pick(50, 180)).div(100)).cmp(given.sub(Q(1n, 10n ** 12n))) < 0) return "another size costs less"; return ""; },
  });
}
// One that comes out without a calculator: the root of 2 x 10,000 x 150 / 3 is 1,000, and both costs are 1,500.
payCheck("order_quantity", { demand: 10000, order_cost: 150, holding: 3 }, { value: 1000, steps: { "both costs": Q(3000) } });
t.refuses("order_quantity", { demand: "0", order_cost: "3", holding: "1" }, /demand/);
t.refuses("order_quantity", { demand: "10", order_cost: "0", holding: "1" }, /cost/);
t.refuses("order_quantity", { demand: "10", order_cost: "3" }, /holding/);
t.refuses("order_quantity", { demand: "10", order_cost: "3", holding_percent: "5" }, /holding|price/);
t.refuses("order_quantity", { demand: "10", order_cost: "3", holding: "1", now: "0" }, /above 0/);
t.refuses("order_quantity", { demand: "10", order_cost: "3", holding: "1", year_days: "367" }, /366/);

for (let i = 0; i < 160; i++) {
  const round = t.one(payWays), rnd = payRound(round), demand = t.chance(20) ? t.decimal(1, 500, 2) : String(t.pick(100, 50000)), order_cost = t.decimal(5, 400, 1), keep = payKeeping(false), year_days = payMaybe(30, () => 360);
  const prices = []; let from = t.pick(0, 1), price = Q(t.decimal(20, 300, 2));
  for (let k = t.pick(1, 6); k > 0 && price.sign > 0; k--) { prices.push([from, price.text()]); from += t.pick(1, 1500); price = price.mul(t.pick(80, 99)).div(100).round(2, "down"); }
  const keeping = (p) => Q(keep.holding ?? 0).add(payPart(p, keep.holding_percent ?? 0)), one = (q, p) => [Q(demand).mul(p), Q(demand).div(q).mul(order_cost), Q(q).div(2).mul(keeping(p))];
  const rows = prices.map(([f, p], k) => {
    const best = payBestSize(demand, order_cost, keeping(p)), next = prices[k + 1]?.[0];
    if (next !== undefined && best.cmp(next) >= 0) return [Q(f), Q(p), best, null, null, null, null, null];
    const order = payMax(best, Q(f)), costs = one(order, p).map(rnd);
    return [Q(f), Q(p), best, order, ...costs, sum(costs)];
  });
  const open = rows.filter((r) => r[3]), lowest = open.map((r) => r[7]).reduce(payMin), order = open.find((r) => r[7].eq(lowest))[3];
  payCheck("order_quantity_discount", { demand, order_cost, prices: payGive(["from", "price"], prices), ...keep, price: undefined, year_days, round }, {
    value: order, steps: { "order quantity": order, "cost of a year": lowest, "saved against the first price": rows[0][3] ? rows[0][7].sub(lowest) : null },
    tables: { Prices: { columns: ["from", "price", "best quantity", "order", "goods", "ordering", "keeping", "cost of a year"], rows } },
    test: () => { // any other size, at the price that holds for it
      const slack = round === "none" ? Q(1n, 10n ** 12n) : Q(5); // three amounts, each of them rounded to a whole unit at most, on both sides
      for (let k = 0; k < 15; k++) { const q = Q(t.decimal(1, 9000, 1)), p = prices.filter((x) => q.cmp(x[0]) >= 0).at(-1)?.[1]; if (p && sum(one(q, p)).cmp(lowest.sub(slack)) < 0) return `${q} pieces cost less`; }
      return "";
    },
  });
}
t.refuses("order_quantity_discount", { demand: "10", order_cost: "2", prices: "0=5;500=5", holding: "1" }, /price/);
t.refuses("order_quantity_discount", { demand: "10", order_cost: "2", prices: "0=5;0=4", holding: "1" }, /./);
t.refuses("order_quantity_discount", { demand: "10", order_cost: "2", prices: "2=5;500=4", holding: "1" }, /0 or 1/);
t.refuses("order_quantity_discount", { demand: "10", order_cost: "2", prices: "0=5;500=4" }, /holding/);

for (let i = 0; i < 140; i++) {
  const round = t.one(payWays), rnd = payRound(round), demand = payAmount(false, 90000), order_cost = t.decimal(1, 900, 2), keep = payKeeping(true), B = t.decimal("0.5", 200, 2), year_days = payMaybe(50, () => t.one([360, 250]));
  const H = Q(keep.holding ?? 0).add(payPart(keep.price ?? 0, keep.holding_percent ?? 0));
  // for an order of q the best shortage is where one piece less in stock saves as much as one more that waits: (q - s) H = s B
  const shortOf = (q) => q.mul(H).div(H.add(B)), cost = (q, s) => Q(demand).div(q).mul(order_cost).add(q.sub(s).pow(2).mul(H).add(s.pow(2).mul(B)).div(q.mul(2)));
  const q = payPlace((x) => { const s = shortOf(x); return Q(demand).mul(order_cost).sub(x.sub(s).pow(2).mul(H).add(s.pow(2).mul(B)).div(2)); }), s = shortOf(q), stock = q.sub(s), orders = Q(demand).div(q);
  const costs = [orders.mul(order_cost), stock.pow(2).mul(H).div(q.mul(2)), s.pow(2).mul(B).div(q.mul(2))].map(rnd);
  payCheck("order_quantity_shortage", { demand, order_cost, shortage_cost: B, ...keep, year_days, round }, {
    value: q, steps: { "cost of keeping one": H, "order quantity": q, "largest shortage": s, "largest stock": stock, "orders a year": orders, "days between orders": Q(year_days ?? 365).div(orders), "cost of ordering": costs[0], "cost of keeping": costs[1], "cost of waiting": costs[2], "all costs": sum(costs) },
    test: () => { const best = cost(R.trim(q), R.trim(s)); for (let k = 0; k < 10; k++) if (cost(R.trim(q.mul(t.pick(50, 170)).div(100)), R.trim(s.mul(t.pick(50, 170)).div(100))).cmp(best.sub(Q(1n, 10n ** 30n))) < 0) return "another pair costs less"; return ""; },
  });
}
t.refuses("order_quantity_shortage", { demand: "10", order_cost: "2", shortage_cost: "0", holding: "1" }, /above 0/);
t.refuses("order_quantity_shortage", { demand: "10", order_cost: "2", shortage_cost: "1" }, /holding/);
t.refuses("order_quantity_shortage", { demand: "-10", order_cost: "2", shortage_cost: "1", holding: "1" }, /demand/);

for (let i = 0; i < 140; i++) {
  const round = t.one(payWays), rnd = payRound(round), demand = payAmount(false, 90000), setup_cost = t.decimal(1, 900, 2), keep = payKeeping(true), production = Q(demand).mul(t.pick(105, 900)).div(100).round(6, "up").text(), year_days = payMaybe(50, () => t.one([360, 250]));
  const H = Q(keep.holding ?? 0).add(payPart(keep.price ?? 0, keep.holding_percent ?? 0));
  // a run of q takes q / production of a year, and in that time demand x that is used: the rest is the top of the stock
  const top = (q) => q.sub(q.mul(demand).div(production)), q = payPlace((x) => Q(demand).mul(setup_cost).sub(x.mul(top(x)).div(2).mul(H))), runs = Q(demand).div(q), costs = [rnd(runs.mul(setup_cost)), rnd(top(q).div(2).mul(H))];
  payCheck("production_quantity", { demand, setup_cost, production, ...keep, year_days, round }, {
    value: q, steps: { "cost of keeping one": H, "part that goes into stock": top(Q(1)), "run quantity": q, "runs a year": runs, "days of a run": q.div(production).mul(year_days ?? 365), "days between starts": Q(year_days ?? 365).div(runs), "largest stock": top(q), "cost of starting": costs[0], "cost of keeping": costs[1], "both costs": sum(costs) },
  });
}
t.refuses("production_quantity", { demand: "10", setup_cost: "3", production: "10", holding: "1" }, /above the demand/);
t.refuses("production_quantity", { demand: "10", setup_cost: "3", production: "20" }, /holding/);
t.refuses("production_quantity", { demand: "10", setup_cost: "0", production: "20", holding: "1" }, /above 0/);

for (let i = 0; i < 140; i++) {
  const use = payAmount(true, 500), days = payAmount(true, 60), safety = payMaybe(60, () => payAmount()), there = payMaybe(70, () => payAmount(true, 20000)), ordered = there && payMaybe(50, () => payAmount());
  const level = Q(use).mul(days).add(safety ?? 0), all = Q(there ?? 0).add(ordered ?? 0), above = all.sub(level);
  payCheck("reorder_level", { use_a_day: use, days, safety, there, ordered }, { value: level, steps: { "there and on the way": there ? all : null, "above the level": there ? above : null, "days until the order": there && Q(use).sign ? payMax(above, ZERO).div(use) : null, "reorder level": level } });
}
t.refuses("reorder_level", { use_a_day: "-1", days: "3" }, /use_a_day|use/);
t.refuses("reorder_level", { use_a_day: "1", days: "-3" }, /days/);
t.refuses("reorder_level", { use_a_day: "1", days: "3", safety: "-1" }, /safety/);

const payPoints = new Map(), payPoint = (p) => { // the normal distribution is slow, so few percents and each one once
  if (!payPoints.has(p)) payPoints.set(p, Q(p).eq(50) ? ZERO : R.zero((z) => R.normal(z).mul(100).sub(p), 0, 6, 70));
  return payPoints.get(p);
};
const payPercents = ["50", "95", ...t.list(8, 8, () => t.decimal(50, "99.9999", t.pick(0, 4)))];
for (let i = 0; i < 200; i++) {
  const use = payAmount(true, 500), days = payAmount(true, 40);
  if (t.chance(50)) {
    const most = Q(use).mul(t.pick(100, 200)).div(100).text(), daysMost = Q(days).mul(t.pick(100, 300)).div(100).text(), order = payMaybe(60, () => payAmount(false, 9000)), least = order && Q(use).mul(t.pick(0, 100)).div(100).text(), daysLeast = order && Q(days).mul(t.pick(0, 100)).div(100).text();
    const level = Q(most).mul(daysMost), low = level.sub(Q(use).mul(days));
    payCheck("safety_stock", { by: "limits", use_normal: use, days_normal: days, use_most: most, days_most: daysMost, use_least: least, days_least: daysLeast, order }, { value: low, steps: { "reorder level": level, "safety stock": low, "highest stock": order ? level.add(order).sub(Q(least).mul(daysLeast)) : null, "average stock": order ? low.add(Q(order).div(2)) : null } });
  } else {
    const du = payMaybe(80, () => t.decimal(0, 60, 2)), dd = payMaybe(60, () => t.decimal(0, 9, 2)), percent = t.one(payPercents);
    const spread = R.sqrt(Q(days).mul(Q(du ?? 0).pow(2)).add(Q(use).pow(2).mul(Q(dd ?? 0).pow(2)))), z = payPoint(percent), low = z.mul(spread);
    payCheck("safety_stock", { by: "chance", use_normal: use, days_normal: days, use_deviation: du, days_deviation: dd, percent }, { value: low.round(40), steps: { "deviation in the delivery time": spread.round(40), z: z.round(40), "safety stock": low.round(40), "reorder level": Q(use).mul(days).add(low).round(40) } });
  }
}
t.refuses("safety_stock", { by: "limits", use_normal: "300", days_normal: "5", use_most: "299", days_most: "7" }, /highest use/);
t.refuses("safety_stock", { by: "limits", use_normal: "300", days_normal: "5", use_most: "400", days_most: "7", order: "9" }, /use_least/);
t.refuses("safety_stock", { by: "limits", use_normal: "300", days_normal: "5" }, /use_most/);
t.refuses("safety_stock", { by: "chance", use_normal: "300", days_normal: "5", use_deviation: "4" }, /percent/);
t.refuses("safety_stock", { by: "chance", use_normal: "300", days_normal: "5", use_deviation: "4", percent: "49" }, /50/);
t.refuses("safety_stock", { by: "chance", use_normal: "300", days_normal: "5", use_deviation: "4", percent: "100" }, /99/);

for (let i = 0; i < 180; i++) {
  const by = t.one([undefined, "value", "quantity"]), a = payMaybe(50, () => t.one(["80", "60", "50", "75.5"])), b = payMaybe(50, () => t.one(["15", "10", "20", "19.5"])), needs = t.chance(50);
  const rows = payNames(t.pick(1, 12), ["Motor", "Screw", "Oil can"]).map((name) => [name, t.chance(25) ? "10" : payAmount(), t.chance(25) ? "4" : payPrice(), needs ? t.one(["vital", "essential", "desirable"]) : undefined]);
  const worth = (r) => (by === "quantity" ? Q(r[1]) : Q(r[1]).mul(r[2])), all = sum(rows.map(worth));
  if (!all.sign) { t.refuses("abc_classes", { items: payGive(["name", "quantity", "cost", "need"], rows), by }, /0/); continue; }
  const limits = [Q(a ?? 70), Q(a ?? 70).add(b ?? 20)], left = rows.slice(), table = [];
  let before = ZERO;
  while (left.length) { // the largest one that is left, and of equal ones the first
    let at = 0; left.forEach((r, k) => { if (worth(r).cmp(worth(left[at])) > 0) at = k; });
    const [r] = left.splice(at, 1), share = before.mul(100).div(all), kind = share.lt(limits[0]) ? "A" : share.lt(limits[1]) ? "B" : "C";
    before = before.add(worth(r));
    table.push([r[0], Q(r[1]), Q(r[2]), Q(r[1]).mul(r[2]), worth(r).mul(100).div(all), before.mul(100).div(all), kind, ...(needs ? [Q(kind === "A" || r[3] === "vital" ? 1 : kind === "B" || r[3] === "essential" ? 2 : 3)] : [])]);
  }
  const classes = ["A", "B", "C"].map((k) => { const own = table.filter((r) => r[6] === k), v = paySum(own, by === "quantity" ? 1 : 3); return [k, Q(own.length), Q(own.length * 100).div(rows.length), v, v.mul(100).div(all)]; });
  payCheck("abc_classes", { items: payGive(["name", "quantity", "cost", "need"], rows), by, a_percent: a, b_percent: b }, { value: classes[0][1],
    tables: { Items: { columns: ["item", "quantity", "cost", "value", "percent", "so far", "class", ...(needs ? ["watch"] : [])], rows: table }, Classes: { columns: ["class", "items", "percent of items", "value", "percent of value"], rows: classes } } });
}
t.refuses("abc_classes", { items: "a=1=2=vital;b=1=2" }, /need/);
t.refuses("abc_classes", { items: "a=1=2", a_percent: "90", b_percent: "20" }, /100/);
t.refuses("abc_classes", { items: "a=1=2", a_percent: "0" }, /./);
t.refuses("abc_classes", { items: "a=-1=2" }, /./);

for (let i = 0; i < 140; i++) {
  const opening = payAmount(true, 90000), closing = payAmount(false, 90000), cost = payAmount(false, 900000), sales = payMaybe(60, () => payAmount(false, 900000)), ordered = payMaybe(60, () => String(t.pick(1, 5000))), delivered = ordered && String(t.pick(0, Number(ordered))), slow = payMaybe(60, () => Q(closing).mul(t.pick(0, 100)).div(100).text()), year_days = payMaybe(40, () => 360);
  const stock = Q(opening).add(closing).div(2), times = Q(cost).div(stock), pc = (x, y) => Q(x).mul(100).div(y);
  payCheck("stock_ratios", { opening, closing, cost_of_sales: cost, sales, ordered, delivered, slow, year_days }, { value: times, steps: { "average stock": stock, "days in stock": Q(year_days ?? 365).div(times), "gross profit on stock": sales ? pc(Q(sales).sub(cost), stock) : null, "stock to sales": sales ? pc(stock, sales) : null, "delivered at once": ordered ? pc(delivered, ordered) : null, "slow stock": slow ? pc(slow, closing) : null, "turned over": times } });
}
t.refuses("stock_ratios", { opening: "0", closing: "0", cost_of_sales: "5" }, /no stock/);
t.refuses("stock_ratios", { opening: "1", closing: "0", cost_of_sales: "0" }, /above 0/);
t.refuses("stock_ratios", { opening: "1", closing: "4", cost_of_sales: "5", ordered: "4" }, /delivered/);
t.refuses("stock_ratios", { opening: "1", closing: "4", cost_of_sales: "5", ordered: "4", delivered: "5" }, /delivered|ordered/);
t.refuses("stock_ratios", { opening: "1", closing: "4", cost_of_sales: "5", slow: "5" }, /slow|stock/);

// Working capital ---------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), [materials, wages, overheads] = [payAmount(true, 900000), payAmount(true, 900000), payAmount(true, 900000)], d = (top) => (t.chance(80) ? String(t.pick(0, top)) : t.decimal(0, top, 1));
  const at = t.one([undefined, "cost", "sales"]), x = { materials, wages, overheads, material_days: d(90), process_days: d(40), finished_days: d(60), customer_days: d(120), supplier_days: d(90), wage_days: payMaybe(60, () => d(30)), overhead_days: payMaybe(60, () => d(30)), done_percent: payMaybe(50, () => t.pick(0, 100)), customers_at: at, sales: at === "sales" ? payAmount(true, 3000000) : undefined, cash: payMaybe(60, () => payAmount(true, 90000)), safety_percent: payMaybe(60, () => t.pick(0, 30)), year_days: payMaybe(60, () => t.one([360, 365, 52])), round };
  const own = Q(wages).add(overheads), cost = own.add(materials), year = Q(x.year_days ?? 365), rows = [
    ["material in store", Q(materials), Q(x.material_days), 1], ["work in process", Q(materials).add(payPart(own, x.done_percent ?? 50)), Q(x.process_days), 1], ["finished goods", cost, Q(x.finished_days), 1], ["customers", at === "sales" ? Q(x.sales) : cost, Q(x.customer_days), 1],
    ["suppliers", Q(materials), Q(x.supplier_days), -1], ["wages owed", Q(wages), Q(x.wage_days ?? 0), -1], ["overheads owed", Q(overheads), Q(x.overhead_days ?? 0), -1]].map(([name, a, n, sign]) => [name, a, n, rnd(a.div(year).mul(n)).mul(sign)]);
  const up = sum(rows.slice(0, 4).map((r) => r[3])), owed = sum(rows.slice(4).map((r) => r[3])).neg(), before = up.sub(owed).add(x.cash ?? 0), safety = rnd(payPart(payMax(before, ZERO), x.safety_percent ?? 0));
  payCheck("working_capital_need", x, { value: before.add(safety), steps: { ...Object.fromEntries(rows.map((r) => [r[0], r[3].abs()])), "tied up": up, owed, "before safety": before, safety, "working capital": before.add(safety), "days from paying to being paid": Q(x.material_days).add(x.process_days).add(x.finished_days).add(x.customer_days).sub(x.supplier_days) },
    test: (r) => { // the rows cash and safety may be left out when nobody asked for them
      const table = r.answer.tables[0], want = [...rows, ["cash", null, null, Q(x.cash ?? 0)], ["safety", null, null, safety], ["working capital", null, null, before.add(safety)]].filter((w) => table.rows.some((g) => g[0] === w[0]) || w[3].sign);
      return table.name !== "Need" || table.columns.join("|") !== "line|a year|days|amount" ? "the table Need is another one" : table.rows.length !== want.length ? `Need has ${table.rows.length} rows, not ${want.length}` : want.map((w, k) => w.every((v, c) => (v === null ? table.rows[k][c] === null : c === 0 ? table.rows[k][0] === v : Q(table.rows[k][c]).sub(v).abs().cmp(v.abs().add(1).mul(Q(1n, 10n ** 14n))) <= 0)) ? "" : `Need, ${w[0]} is ${table.rows[k].join(" ")}, not ${w.join(" ")}`).find(Boolean) ?? "";
    } });
}
{
  const x = { materials: "1", wages: "1", overheads: "1", material_days: "1", process_days: "1", finished_days: "1", customer_days: "1", supplier_days: "1" };
  t.refuses("working_capital_need", { ...x, customers_at: "sales" }, /sales/);
  t.refuses("working_capital_need", { ...x, done_percent: "101" }, /100/);
  t.refuses("working_capital_need", { ...x, material_days: "-1" }, /./);
  t.refuses("working_capital_need", { ...x, year_days: "400" }, /366/);
}

for (let i = 0; i < 160; i++) {
  const round = t.one(payWays), rnd = payRound(round), limit = payMaybe(60, () => payAmount(true, 500000)), used = payMaybe(60, () => payAmount(true, 500000));
  const rows = payNames(t.pick(1, 6), ["Stock", "Bills"]).map((name) => { const a = payAmount(true, 400000); return [name, a, t.decimal(0, 100, t.pick(0, 2)), payMaybe(50, () => Q(a).mul(t.pick(0, 100)).div(100).text()), payMaybe(50, () => payAmount(true, 200000))]; });
  const table = rows.map(([name, a, m, no, owed]) => { const counts = payMax(Q(a).sub(no ?? 0).sub(owed ?? 0), ZERO); return [name, Q(a), Q(no ?? 0), Q(owed ?? 0), counts, Q(m), rnd(counts.sub(payPart(counts, m)))]; }), all = paySum(table, 6), power = limit === undefined ? all : payMin(all, Q(limit));
  payCheck("drawing_power", { security: payGive(["name", "amount", "margin_percent", "not_counted", "owed"], rows), limit, used, round }, { value: power, steps: { ...Object.fromEntries(table.map((r) => [r[0], r[6]])), security: all, "still free": used === undefined ? null : power.sub(used), "drawing power": power },
    tables: { Security: { columns: ["what", "amount", "not counted", "owed", "counted", "margin in percent", "drawing power"], rows: [...table, ["total", ...[1, 2, 3, 4].map((c) => paySum(table, c)), null, all]] } } });
}
t.refuses("drawing_power", { security: "a=10=101" }, /100/);
t.refuses("drawing_power", { security: "a=10=5=11" }, /./);
t.refuses("drawing_power", { security: "a=-10=5" }, /./);
t.refuses("drawing_power", { security: "a=10=5", limit: "-1" }, /limit/);

for (let i = 0; i < 200; i++) {
  const round = t.one(payWays), rnd = payRound(round), G = payAmount(true, 3000000), L = payAmount(true, 900000), by = t.one(["first", "second", "third", "turnover"]), core = payMaybe(60, () => Q(G).mul(t.pick(0, 100)).div(100).text()), sales = by === "turnover" || t.chance(50) ? payAmount(true, 9000000) : undefined, M = payMaybe(50, () => t.decimal(0, 60, 1)), need = payMaybe(40, () => t.pick(20, 50)), own = payMaybe(40, () => t.pick(0, 20));
  const m = M ?? 25, gap = Q(G).sub(L), floor = (x) => payMax(x, ZERO), rows = [["first", gap, rnd(payPart(floor(gap), m)), ZERO], ["second", Q(G), rnd(payPart(G, m)), Q(L)], ["third", Q(G).sub(core ?? 0), rnd(payPart(Q(G).sub(core ?? 0), m)), Q(L)]];
  if (sales !== undefined) rows.push(["turnover", rnd(payPart(sales, need ?? 25)), payMax(rnd(payPart(sales, own ?? 5)), gap), ZERO]);
  const table = rows.map((r) => [...r, floor(r[1].sub(r[2]).sub(r[3]))]), limit = table.find((r) => r[0] === by)[4], under = Q(L).add(limit);
  payCheck("bank_finance_limit", { current_assets: G, liabilities: L, by, core_assets: core, sales, margin_percent: M, need_percent: need, own_percent: own, round }, { value: limit, steps: { limit, "current ratio with it": under.sign ? Q(G).div(under) : null }, tables: { Methods: { columns: ["method", "needed", "own money", "liabilities", "limit"], rows: table } } });
}
// The example that goes with the three methods of the Tandon committee: current assets of 370, other liabilities of 150 and core
// assets of 95 give 165, 127.5 and 56.25. The Nayak committee: a limit of a fifth of the sales.
for (const [by, value] of [["first", "165"], ["second", "127.5"], ["third", "56.25"]]) payCheck("bank_finance_limit", { current_assets: 370, liabilities: 150, core_assets: 95, by }, { value });
payCheck("bank_finance_limit", { current_assets: 100, liabilities: 100, by: "turnover", sales: 1000 }, { value: 200 });
t.refuses("bank_finance_limit", { current_assets: "5", liabilities: "1", by: "turnover" }, /sales/);
t.refuses("bank_finance_limit", { current_assets: "5", liabilities: "1", by: "third", core_assets: "6" }, /./);
t.refuses("bank_finance_limit", { current_assets: "5", liabilities: "1", by: "turnover", sales: "9", need_percent: "5", own_percent: "6" }, /./);
t.refuses("bank_finance_limit", { current_assets: "5", liabilities: "1", by: "fourth" }, /turnover/);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), on = t.date("2024-01-01", "2028-12-31"), ends = t.chance(50) ? undefined : t.one([[10], [15, 45], [30, 60, 90, 180, 365], [1, 2, 3]]), bands = ends ?? [30, 60, 90], credit = t.chance(25);
  const names = ["Asha", "Ravi and sons", "Meena"].slice(0, t.pick(1, 3)), rows = t.list(1, 14, () => [t.one(names), dayText(day(on) + (t.chance(20) ? -t.one([0, 1, ...bands, bands.at(-1) + 1]) : t.pick(-200, 60))), credit && t.chance(30) ? Q(payAmount(true, 9000)).neg().text() : payAmount(true, 50000)]);
  const losses = payMaybe(60, () => Array.from({ length: bands.length + 1 + 1 }, () => t.pick(0, 100))), heads = ["not due", ...bands.map((b, k) => `${(bands[k - 1] ?? 0) + 1} to ${b}`), `over ${bands.at(-1)}`];
  // from its due date every bill is walked to the day, and the band moves on when its last day is over
  const where = (due) => { let days = 0, at = 0; for (let d = day(due); d < day(on); d++) { days += 1; if (at === 0) at = 1; else if (at <= bands.length && days > bands[at - 1]) at += 1; } return [at, days]; };
  const people = [...new Set(rows.map((r) => r[0]))], grid = new Map(people.map((p) => [p, heads.map(() => ZERO)]));
  let weighted = ZERO, late = ZERO;
  for (const [who, due, amount] of rows) { const [at, days] = where(due), g = grid.get(who); g[at] = g[at].add(amount); if (at) { weighted = weighted.add(Q(amount).mul(days)); late = late.add(amount); } }
  const table = people.map((p) => [p, ...grid.get(p), sum(grid.get(p))]), columns = heads.map((_, k) => paySum(table, k + 1)), all = sum(columns);
  const tables = { Customers: { columns: ["customer", ...heads, "total"], rows: [...table, ["total", ...columns, all], ["percent", ...[...columns, all].map((x) => (all.sign > 0 ? x.mul(100).div(all) : null))]] } }, loss = losses && columns.map((x, k) => rnd(payPart(x, losses[k])));
  if (losses) tables["Expected loss"] = { columns: ["days", "amount", "percent", "loss"], rows: [...heads.map((h, k) => [h, columns[k], Q(losses[k]), loss[k]]), ["total", all, null, sum(loss)]] };
  payCheck("receivables_age", { bills: payGive(["customer", "due", "amount"], rows), on, bands: ends?.join(" "), losses: losses?.join(" "), round }, { value: all, tables, steps: { "not due": columns[0], late, "average days late": late.sign > 0 ? weighted.div(late) : null, "expected loss": losses ? sum(loss) : null, "open bills": all } });
}
t.refuses("receivables_age", { bills: "a=2026-01-01=5", on: "2026-01-09", bands: "30 20" }, /./);
t.refuses("receivables_age", { bills: "a=2026-01-01=5", on: "2026-01-09", losses: "1 2" }, /5|band/);
t.refuses("receivables_age", { bills: "a=2026-01-01=5", on: "2026-01-09", losses: "1 2 3 4 101" }, /100/);
t.refuses("receivables_age", { bills: "a=2026-01-41=5", on: "2026-01-09" }, /./);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), variable = t.decimal(0, 100, 1), percent = t.decimal(0, 30, 2), fixed = payMaybe(50, () => payAmount(true, 90000)), at = t.one([undefined, "cost", "variable", "sales"]), year_days = payMaybe(50, () => 360);
  const rows = payNames(t.pick(1, 5), ["Now", "60 days", "2% for cash"]).map((name) => [name, payAmount(true, 900000), t.chance(80) ? t.pick(0, 120) : t.decimal(0, 90, 1), payMaybe(60, () => t.decimal(0, 8, 2)), payMaybe(50, () => payAmount(true, 5000)), payMaybe(40, () => t.decimal(0, 5, 1)), payMaybe(70, () => t.pick(0, 100))]);
  const gains = rows.map(([name, s, days, bad, collect, off, share]) => {
    const costs = rnd(payPart(s, variable)), discount = rnd(payPart(payPart(s, share ?? 0), off ?? 0)), lost = rnd(payPart(s, bad ?? 0));
    const invested = at === "sales" ? Q(s) : at === "variable" ? costs : costs.add(fixed ?? 0), tied = invested.mul(days).div(year_days ?? 365), money = rnd(payPart(tied, percent));
    return [name, Q(s), costs, Q(fixed ?? 0), discount, lost, Q(collect ?? 0), rnd(tied), money, Q(s).sub(costs).sub(fixed ?? 0).sub(discount).sub(lost).sub(collect ?? 0).sub(money)];
  });
  const best = gains.map((g) => g[9]).reduce(payMax), name = gains.find((g) => g[9].eq(best))[0], against = best.sub(gains[0][9]);
  payCheck("credit_policy", { terms: payGive(["name", "sales", "days", "bad_percent", "collection", "discount_percent", "discount_share"], rows), variable_percent: variable, percent, fixed, at, year_days, round }, { value: against, steps: { ...Object.fromEntries(gains.map((g) => [g[0], g[9]])), "best against the first": against },
    tables: { Terms: { columns: ["terms", "sales", "variable costs", "fixed costs", "discount", "bad debts", "collection", "tied up", "cost of money", "gain", "against the first"], rows: gains.map((g) => [...g, g[9].sub(gains[0][9])]) } }, test: (r) => (r.answer.steps.find((s) => s.name === "best against the first").note.includes(name) ? "" : `the note does not name ${name}`) });
}
t.refuses("credit_policy", { terms: "a=5=-1", variable_percent: "5", percent: "5" }, /./);
t.refuses("credit_policy", { terms: "a=5=1=101", variable_percent: "5", percent: "5" }, /100/);
t.refuses("credit_policy", { terms: "a=5=1;a=5=2", variable_percent: "5", percent: "5" }, /a/);
t.refuses("credit_policy", { terms: "a=5=1", variable_percent: "5", percent: "-5" }, /./);

for (let i = 0; i < 180; i++) {
  const p = t.chance(10) ? t.decimal(20, 90, 2) : t.decimal("0.1", 8, 2), early = t.pick(0, 40), by = t.one(["simple", "compound"]), time = Number(p) > 20 ? t.pick(60, 400) : t.pick(Number(p) > 8 ? 30 : 5, 120), loan = payMaybe(50, () => t.decimal(0, 30, 2)), year = t.one([undefined, 360, 365]), n = Q(year ?? 365).div(time);
  const short = Q(p).div(Q(100).sub(p)), a = by === "simple" ? short.mul(n).mul(100) : R.pow(short.add(1), n).sub(1).mul(100).round(40);
  payCheck("cash_discount_cost", { percent: p, discount_days: early, days: early + time, by, loan_percent: loan, year_days: year }, { value: a, steps: { "cost for the time": short.mul(100), "against a loan": loan ? a.sub(loan) : null, "cost a year": a },
    test: (r) => { // the price with the discount, lent at this rate until the last day, must give the whole price
      const rate = Q(r.value).div(100), back = Q(100).sub(p).mul(by === "simple" ? rate.div(n).add(1) : R.exp(R.ln(rate.add(1)).div(n)));
      return back.sub(100).abs().cmp(Q(1n, 10n ** 12n)) <= 0 ? "" : `with this rate ${Q(100).sub(p)} gives ${back} and not 100`;
    } });
}
// 2/10, net 30: 2 / 98 x 365 / 20 = 37.24%, and 44.59% with interest on interest, as in the textbooks of corporate finance
payCheck("cash_discount_cost", { percent: 2, discount_days: 10, days: 30, by: "simple" }, { value: Q(36500n, 980n) });
t.check("cash_discount_cost", { percent: 2, discount_days: 10, days: 30, by: "compound" }, { value: Q("44.59"), within: Q("0.0002") });
t.refuses("cash_discount_cost", { percent: "0", discount_days: "0", days: "9", by: "simple" }, /above 0/);
t.refuses("cash_discount_cost", { percent: "100", discount_days: "0", days: "9", by: "simple" }, /100/);
t.refuses("cash_discount_cost", { percent: "2", discount_days: "9", days: "9", by: "simple" }, /./);
t.refuses("cash_discount_cost", { percent: "2", discount_days: "9", days: "19" }, /by/);

// Money before it is due ------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const round = t.one(payWays), rnd = payRound(round), amount = payAmount(false, 900000), percent = t.decimal(0, 30, 2), days = t.pick(1, 400), how = t.one([undefined, "bank", "true"]), margin = payMaybe(50, () => t.decimal(0, 50, 1)), fp = payMaybe(50, () => t.decimal(0, 2, 2)), fee = payMaybe(40, () => t.decimal(0, 50, 2)), year = payMaybe(50, () => 360);
  const financed = rnd(Q(amount).sub(payPart(amount, margin ?? 0))), rate = payPart(percent, days).div(year ?? 365); // the interest on 1 for the time
  // true discount: what remains when the money is found that grows to the amount
  const discount = rnd(how === "true" ? financed.sub(financed.div(rate.add(1))) : financed.mul(rate)), charges = rnd(payPart(amount, fp ?? 0).add(fee ?? 0)), now = financed.sub(discount).sub(charges), inputs = { amount, percent, days, discount: how, margin_percent: margin, fee_percent: fp, fee, year_days: year, round };
  if (now.sign <= 0) { t.refuses("bill_discounting", inputs, /all of the bill/); continue; }
  payCheck("bill_discounting", inputs, { value: now, steps: { financed, discount, charges, "margin that comes later": Q(amount).sub(financed), "real cost a year": discount.add(charges).mul(100).div(now).mul(year ?? 365).div(days), "money now": now } });
}
t.refuses("bill_discounting", { amount: "100", percent: "400", days: "365" }, /./);
t.refuses("bill_discounting", { amount: "0", percent: "4", days: "365" }, /amount/);
t.refuses("bill_discounting", { amount: "100", percent: "4", days: "0" }, /days/);
t.refuses("bill_discounting", { amount: "100", percent: "4", days: "5", margin_percent: "100" }, /./);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), sales = payAmount(false, 9000000), x = { sales, days_now: t.pick(0, 150), days_then: t.pick(0, 120), commission_percent: t.decimal(0, 4, 2), interest_percent: t.decimal(0, 25, 2), own_percent: t.decimal(0, 25, 2), recourse: t.one(["yes", "no"]), advance_percent: payMaybe(60, () => t.pick(0, 100)), bad_percent: payMaybe(60, () => t.decimal(0, 5, 2)), saved: payMaybe(60, () => payAmount(true, 90000)), year_days: payMaybe(50, () => 360), round };
  const open = (d) => rnd(Q(sales).mul(d).div(x.year_days ?? 365)), bad = rnd(payPart(sales, x.bad_percent ?? 0)), a = open(x.days_now), b = open(x.days_then), advance = rnd(payPart(b, x.advance_percent ?? 80));
  const now = [a, ZERO, rnd(payPart(a, x.own_percent)), ZERO, ZERO, bad, Q(x.saved ?? 0)], then = [b, advance, rnd(payPart(b.sub(advance), x.own_percent)), rnd(payPart(advance, x.interest_percent)), rnd(payPart(sales, x.commission_percent)), x.recourse === "yes" ? bad : ZERO, ZERO];
  now.push(sum(now.slice(2))); then.push(sum(then.slice(2)));
  payCheck("factoring", x, { value: now[7].sub(then[7]), steps: { "cost now": now[7], "cost with the factor": then[7], "saved by factoring": now[7].sub(then[7]) },
    tables: { Costs: { columns: ["what", "now", "with the factor"], rows: ["open bills", "advance", "cost of own money", "interest to the factor", "commission", "bad debts", "own work with the bills", "cost of a year"].map((n, k) => [n, now[k], then[k]]) } } });
}
{
  const x = { sales: "100", days_now: "5", days_then: "4", commission_percent: "1", interest_percent: "1", own_percent: "1", recourse: "yes" };
  t.refuses("factoring", { ...x, sales: "0" }, /sales/);
  t.refuses("factoring", { ...x, recourse: undefined }, /recourse/);
  t.refuses("factoring", { ...x, advance_percent: "101" }, /100/);
  t.refuses("factoring", { ...x, days_now: "-1" }, /./);
}

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), bills = t.list(1, 7, () => [payAmount(false, 500000), t.pick(1, 2000)]), percent = t.decimal(0, 12, 2), by = t.one(["straight", "yield"]), grace = payMaybe(50, () => t.pick(0, 30)), cp = payMaybe(50, () => t.decimal(0, 2, 2)), cd = payMaybe(60, () => t.pick(0, 200)), fee = payMaybe(40, () => t.decimal(0, 9, 2)), fx = payMaybe(60, () => t.decimal("0.01", 150, 4)), year = payMaybe(40, () => 365);
  const rows = bills.map(([a, d], k) => { const n = d + (grace ?? 0), T = Q(n).div(year ?? 360), growth = payPart(percent, T), off = by === "straight" ? rnd(growth.mul(a)) : Q(a).sub(rnd(Q(a).div(growth.add(1)))); return [Q(k + 1), Q(a), Q(n), off, Q(a).sub(off)]; });
  const all = paySum(rows, 1), off = paySum(rows, 3), keep = rnd(payPart(all, cp ?? 0).mul(cd ?? 0).div(year ?? 360)), left = all.sub(off).sub(keep).sub(fee ?? 0), inputs = { bills: payGive(["amount", "days"], bills), percent, by, grace_days: grace, commitment_percent: cp, commitment_days: cd, fee, exchange_rate: fx, year_days: year, round };
  if (left.sign <= 0) { t.refuses("forfaiting", inputs, /./); continue; }
  payCheck("forfaiting", inputs, { value: rnd(left.mul(fx ?? 1)), steps: { bills: all, discount: off, "commitment fee": keep, "money in the currency of the bills": left, "cost in percent": all.sub(left).mul(100).div(all), "money now": rnd(left.mul(fx ?? 1)) }, tables: { Bills: { columns: ["bill", "amount", "days", "discount", "money now"], rows: [...rows, ["total", all, null, off, all.sub(off)]] } } });
}
t.refuses("forfaiting", { bills: "100=10", percent: "8" }, /by/);
t.refuses("forfaiting", { bills: "100=0", percent: "8", by: "yield" }, /./);
t.refuses("forfaiting", { bills: "100=7200", percent: "8", by: "straight" }, /./);
t.refuses("forfaiting", { bills: "100=72", percent: "8", by: "straight", exchange_rate: "0" }, /./);

for (let i = 0; i < 140; i++) {
  const round = t.one(payWays), rnd = payRound(round), need = payAmount(false, 9000000), trade = t.decimal(1, 900, 2), percent = t.decimal("0.5", 15, 2), i_ = Q(percent).div(100), q = payBestSize(need, trade, i_), costs = [rnd(Q(need).div(q).mul(trade)), rnd(q.div(2).mul(i_))];
  payCheck("cash_balance_baumol", { need, trade_cost: trade, percent, round }, { value: rnd(q), steps: { "best amount": rnd(q), "withdrawals a year": Q(need).div(q), "average cash": rnd(q.div(2)), "cost of withdrawals": costs[0], "interest lost": costs[1], "both costs": sum(costs) } });
}
t.refuses("cash_balance_baumol", { need: "0", trade_cost: "1", percent: "5" }, /./);
t.refuses("cash_balance_baumol", { need: "10", trade_cost: "0", percent: "5" }, /./);
t.refuses("cash_balance_baumol", { need: "10", trade_cost: "1", percent: "0" }, /./);

for (let i = 0; i < 140; i++) {
  const round = t.one(payWays), rnd = payRound(round), F = t.decimal(1, 900, 2), deviation = payAmount(false, 9000), percent = t.decimal("0.5", 20, 2), lowest = payMaybe(70, () => payAmount(true, 50000)), year_days = payMaybe(50, () => 360), day_ = Q(percent).div(100).div(year_days ?? 365), v = Q(deviation).pow(2), low = Q(lowest ?? 0);
  const third = payPlace((z) => Q(F).mul(v).mul(3).sub(z.pow(3).mul(4).mul(day_))), spread = third.mul(3); // z^3 = 3 F v / (4 i)
  payCheck("cash_balance_miller_orr", { trade_cost: F, deviation, percent, lowest, year_days, round }, { value: rnd(low.add(third)), steps: { "interest of a day": day_, variance: v, spread, "upper limit": rnd(low.add(spread)), "average cash": rnd(low.add(spread.mul(4).div(9))), "return point": rnd(low.add(third)) } });
}
// Brealey and Myers, Principles of Corporate Finance: 20 for a sale, a variance of 6,250,000, 0.025% a day, a lowest cash of
// 10,000. The spread is about 21,634, the return point 17,211 and the upper limit 31,634.
payCheck("cash_balance_miller_orr", { trade_cost: 20, deviation: 2500, percent: 9, lowest: 10000, year_days: 360, round: "0" }, { value: 17211, steps: { "upper limit": Q(31634) } });
t.refuses("cash_balance_miller_orr", { trade_cost: "0", deviation: "1", percent: "5" }, /./);
t.refuses("cash_balance_miller_orr", { trade_cost: "1", deviation: "0", percent: "5" }, /./);
t.refuses("cash_balance_miller_orr", { trade_cost: "1", deviation: "1", percent: "5", lowest: "-1" }, /./);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), amount = t.chance(10) ? t.decimal(100, 900, 2) : String(t.pick(1000, 90000000)), percent = t.decimal(0, 20, 2), days = t.pick(7, 364), on = t.one(["price", "face"]), fp = payMaybe(60, () => t.decimal(0, "0.5", 3)), fee = payMaybe(50, () => t.decimal(0, 5, 2)), year = payMaybe(50, () => 360), T = Q(days).div(year ?? 365);
  const issue = rnd(on === "price" ? Q(amount).div(payPart(percent, T).add(1)) : Q(amount).sub(payPart(amount, percent).mul(T))), fees = rnd(payPart(amount, fp ?? 0)).add(fee ?? 0), net = issue.sub(fees), simple = Q(amount).sub(net).mul(100).div(net).div(T), compound = R.pow(Q(amount).div(net), Q(1).div(T)).sub(1).mul(100).round(40);
  payCheck("commercial_paper", { amount, percent, days, on, fee_percent: fp, fee, year_days: year, round }, { value: simple, steps: { "issue price": issue, fees, "net money": net, "cost with interest on interest": compound, "cost a year": simple }, test: (r) => (net.mul(Q(r.value).div(100).mul(T).add(1)).sub(amount).abs().cmp(Q(amount).mul(Q(1n, 10n ** 13n))) <= 0 ? "" : "the net money with this rate does not give the amount") });
}
t.refuses("commercial_paper", { amount: "100", percent: "5", days: "90" }, /on/);
t.refuses("commercial_paper", { amount: "100", percent: "500", days: "90", on: "face" }, /./);
t.refuses("commercial_paper", { amount: "100", percent: "5", days: "90", on: "face", fee: "100" }, /./);
t.refuses("commercial_paper", { amount: "100", percent: "5", days: "0", on: "face" }, /days/);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), amount = payAmount(false, 9000000), x = { amount, percent: t.decimal(0, 4, 2), days: t.pick(1, 800), period_days: payMaybe(60, () => t.one([1, 30, 90, 91])), least: payMaybe(40, () => payAmount(true, 9000)), fee: payMaybe(50, () => t.decimal(0, 3000, 2)), tax_percent: payMaybe(60, () => t.decimal(0, 20, 1)), margin_percent: payMaybe(60, () => t.pick(0, 100)), own_percent: payMaybe(70, () => t.decimal(0, 18, 2)), deposit_percent: payMaybe(50, () => t.decimal(0, 9, 2)), year_days: payMaybe(50, () => 360), round };
  const year = x.year_days ?? 365, period = x.period_days ?? 1; let charged = 0; while (charged < x.days) charged += period; // one more period as long as days are left
  const commission = payMax(rnd(payPart(amount, x.percent).mul(charged).div(year)), Q(x.least ?? 0)), tax = rnd(payPart(commission.add(x.fee ?? 0), x.tax_percent ?? 0)), margin = rnd(payPart(amount, x.margin_percent ?? 0)), lost = rnd(payPart(margin, Q(x.own_percent ?? 0).sub(x.deposit_percent ?? 0)).mul(x.days).div(year)), all = commission.add(x.fee ?? 0).add(tax).add(lost);
  payCheck("credit_letter_cost", x, { value: all, steps: { "charged days": Q(charged), commission, tax, margin, "lost interest": lost, "cost in percent a year": all.mul(100).div(amount).mul(year).div(x.days), cost: all } });
}
t.refuses("credit_letter_cost", { amount: "0", percent: "1", days: "9" }, /amount/);
t.refuses("credit_letter_cost", { amount: "1", percent: "101", days: "9" }, /100/);
t.refuses("credit_letter_cost", { amount: "1", percent: "1", days: "0" }, /days/);
t.refuses("credit_letter_cost", { amount: "1", percent: "1", days: "1", margin_percent: "101" }, /100/);

for (let i = 0; i < 160; i++) {
  const round = t.one(payWays), rnd = payRound(round), amount = payAmount(false, 9000000), early = t.pick(0, 60), days = early + t.pick(1, 150), before = payMaybe(60, () => t.pick(1, 150)), x = { amount, days, early_day: early, percent: t.decimal(0, 12, 2), supplier_percent: t.decimal(0, 20, 2), fee_percent: payMaybe(50, () => t.decimal(0, 1, 2)), days_before: before, customer_percent: before === undefined ? undefined : t.decimal(0, 12, 2), year_days: payMaybe(50, () => 360), round };
  const time = (p, n) => rnd(payPart(amount, p).mul(n).div(x.year_days ?? 365)), wait = time(x.supplier_percent, days - early), off = time(x.percent, days - early), fee = rnd(payPart(amount, x.fee_percent ?? 0)), cost = off.add(fee);
  payCheck("supply_chain_finance", x, { value: wait.sub(cost), steps: { "cost of waiting": wait, discount: off, "programme fee": fee, "cost of the programme": cost, "money for the supplier": Q(amount).sub(cost), "gain of the customer": before === undefined ? null : time(x.customer_percent, days - before), "gain of the supplier": wait.sub(cost) } });
}
t.refuses("supply_chain_finance", { amount: "1", days: "9", early_day: "9", percent: "1", supplier_percent: "2" }, /./);
t.refuses("supply_chain_finance", { amount: "1", days: "9", early_day: "1", percent: "1", supplier_percent: "2", days_before: "4" }, /customer_percent/);
t.refuses("supply_chain_finance", { amount: "0", days: "9", early_day: "1", percent: "1", supplier_percent: "2" }, /above 0/);

// Pay: the slip ------------------------------------------------------------------------------------------------------------------------
/** Reads the rules from the end: the net pay asks for its lines, and each line for the lines that it is made of. */
function paySlip(x) {
  const rnd = payRound(x.round), by = new Map(x.lines.map((l) => [l.name, l])), known = new Map(), earnings = x.lines.filter((l) => l.kind === "earning" || l.kind === "rest");
  const once = (key, make) => { if (!known.has(key)) known.set(key, make()); return known.get(key); };
  const names = (l) => l.of.split("+").map((n) => n.trim());
  const rule = (l, value) => {
    const base = l.of === undefined ? ZERO : sum(names(l).map(value));
    if (l.from !== undefined && base.cmp(l.from) < 0 || l.to !== undefined && base.cmp(l.to) > 0) return ZERO;
    const a = Q(l.amount ?? 0).add(payPart(l.base_most === undefined ? base : payMin(base, Q(l.base_most)), l.percent ?? 0));
    return rnd(l.most === undefined ? a : payMin(a, Q(l.most)));
  };
  const full = (name) => once(`full ${name}`, () => { const l = by.get(name); return l.kind === "rest" ? rnd(Q(x.gross).sub(sum(earnings.filter((e) => e !== l).map((e) => full(e.name))))) : rule(l, full); });
  const month = (name) => once(`month ${name}`, () => {
    if (name === "gross") return sum(earnings.map((e) => month(e.name)));
    const l = by.get(name);
    if (l.kind === "deduction" || l.kind === "employer") return rule(l, month);
    return l.by_days === "no" ? full(name) : rnd(full(name).mul(x.paid_days ?? x.days ?? 30).div(x.days ?? 30));
  });
  const of = (kind) => x.lines.filter((l) => l.kind === kind), gross = month("gross"), off = sum(of("deduction").map((l) => month(l.name))), part = sum(of("employer").map((l) => month(l.name)));
  return { full, month, earnings, of, gross, off, part, net: payRound(x.round_net)(gross.sub(off)), rest: of("rest").map((l) => full(l.name))[0] };
}
const paySlipColumns = ["name", "kind", "amount", "percent", "of", "base_most", "most", "from", "to", "by_days"];
const paySlipCheck = (x, more = {}, steps = {}) => {
  const s = paySlip(x), two = (kind, name) => { const own = s.of(kind); return own.length ? { [name]: { columns: ["line", "amount"], rows: [...own.map((l) => [l.name, s.month(l.name)]), ["total", sum(own.map((l) => s.month(l.name)))]] } } : {}; };
  const { lines, ...others } = { ...x, ...more };
  return payCheck("salary_slip", { lines: payGive(paySlipColumns, lines.map((l) => paySlipColumns.map((c) => l[c]))), ...others }, {
    value: s.net, steps: { ...Object.fromEntries(x.lines.map((l) => [l.name, s.month(l.name)])), "gross pay": s.gross, deductions: s.off, "part of the employer": s.part, "net pay": s.net, ...steps },
    tables: { Earnings: { columns: ["line", "full month", "this month"], rows: [...s.earnings.map((l) => [l.name, s.full(l.name), s.month(l.name)]), ["total", sum(s.earnings.map((l) => s.full(l.name))), s.gross]] }, ...two("deduction", "Deductions"), ...two("employer", "Employer"),
      Totals: { columns: ["what", "amount"], rows: [["gross pay", s.gross], ["deductions", s.off], ["net pay", s.net], ["part of the employer", s.part], ["cost of the employer", s.gross.add(s.part)]] } },
    test: (r) => { // the line of the rest names the sum of all other earnings
      const line = r.answer.steps.find((y) => s.of("rest")[0]?.name === y.name.replace(", full month", "")), named = / - the other earnings of (-?[\d.,]+)$/.exec(line?.formula ?? ""), others_ = sum(s.earnings.filter((l) => l.kind !== "rest").map((l) => s.full(l.name)));
      return named && !Q(named[1]).eq(others_) ? `the other earnings are ${others_}, and the line says ${named[1]}` : "";
    },
  });
};
const payRules = (steady) => {
  const lines = [{ name: "Basic", kind: "earning", amount: t.decimal(5000, 60000, t.pick(0, 2)) }], earned = ["Basic"], all = ["Basic"];
  for (const name of payNames(t.pick(0, 3), ["House", "Travel money"])) { lines.push({ name, kind: "earning", amount: payMaybe(50, () => t.decimal(0, 5000, 2)), ...(t.chance(70) ? { percent: t.decimal(0, 60, 1), of: t.list(1, Math.min(2, earned.length), (k) => earned[k]).join(t.one(["+", " + "])) } : {}), most: payMaybe(20, () => t.decimal(1000, 20000, 0)), by_days: payMaybe(40, () => t.one(["yes", "no"])) }); if (lines.at(-1).percent && t.chance(25)) lines.at(-1).base_most = t.decimal(5000, 30000, 0); earned.push(name); all.push(name); }
  const rest = t.chance(50);
  if (rest) { lines.splice(t.pick(1, lines.length), 0, { name: "Special", kind: "rest", by_days: payMaybe(20, () => "no") }); all.push("Special"); }
  for (const name of payNames(t.pick(0, 5), ["Fund", "Tax", "Insurance"])) {
    const own = !steady && t.chance(25), line = { name, kind: t.one(["deduction", "deduction", "employer"]), amount: payMaybe(own ? 80 : 30, () => t.decimal(0, 900, 2)) };
    if (t.chance(75)) Object.assign(line, { percent: t.decimal(0, steady ? 9 : 15, 2), of: t.chance(40) ? "gross" : t.one([all[0], all.slice(0, t.pick(1, all.length)).join(" + "), all.at(-1)]), base_most: payMaybe(30, () => t.decimal(3000, 30000, 0)), most: payMaybe(20, () => t.decimal(100, 5000, 0)) });
    if (line.of && !steady) { line.from = payMaybe(25, () => t.pick(0, 40000)); line.to = payMaybe(25, () => t.pick(line.from ?? 1000, 90000)); }
    lines.push(line); if (!steady) all.push(name);
  }
  return { lines, rest };
};
for (let i = 0; i < 260; i++) {
  const { lines, rest } = payRules(false), x = { lines, days: payMaybe(70, () => t.one([30, 31, 28, 26, "29.5"])), round: t.one(payWays), round_net: payMaybe(50, () => t.one(["0", "0 up", "2", "1 half even", "none"])) };
  x.paid_days = payMaybe(60, () => (t.chance(20) ? String(x.days ?? 30) : t.decimal(0, 26, t.pick(0, 1))));
  if (rest) { const least = sum(lines.filter((l) => l.kind === "earning").map((l) => paySlip({ ...x, gross: "0" }).full(l.name))); x.gross = t.chance(5) ? least.text(15) : least.add(t.decimal(0, 50000, 2)).round(4, "up").text(); }
  paySlipCheck(x);
}
for (let i = 0; i < 160; i++) { // from the net pay back to the gross pay
  const { lines, rest } = payRules(true), x = { lines, round: t.one([undefined, "2", "0", "2 half even", "1", "none"]) }, find = rest ? t.one(["gross", "gross", "Basic"]) : "Basic";
  if (lines.find((l) => l.name === "Basic").most) continue;
  x.days = payMaybe(50, () => t.one([30, 31, 26])); x.paid_days = payMaybe(50, () => t.pick(12, 26));
  const unit = Q(1n, 10n ** BigInt(x.round === "none" ? 2 : Number((x.round ?? "2").split(" ")[0]))), set = (a) => (find === "gross" ? { ...x, gross: a.text() } : { ...x, lines: lines.map((l) => (l.name === "Basic" ? { ...l, amount: a.text() } : l)) });
  if (rest && find !== "gross") x.gross = "900000";
  const netAt = (a) => { const s = paySlip(set(a)); return s.rest && s.rest.sign < 0 ? null : s.net; }, wanted = t.decimal(20000, 120000, t.pick(0, 2));
  if (rest && find === "Basic") continue; // the rest takes what the basic pay leaves, so the net pay hardly moves
  const reply = t.check("salary_slip", { ...x, lines: payGive(paySlipColumns, lines.map((l) => paySlipColumns.map((c) => l[c]))), net: wanted, find }, { lines: false, value: undefined });
  if (!reply) continue;
  const found = Q(reply.answer.steps[0].value), s = netAt(found), less = found.sub(unit), below = less.sign >= 0 ? netAt(less) : null;
  t.holds("salary_slip", { x, wanted, find }, reply.answer.steps[0].name === "searched amount" && found.div(unit).bottom === 1n, `the searched amount ${found} is no multiple of ${unit}`);
  t.holds("salary_slip", { x, wanted, find, found }, s !== null && s.cmp(wanted) >= 0 && Q(reply.value).eq(s), `${found} gives ${s}, the reply says ${reply.value}, and ${wanted} is wanted`);
  t.holds("salary_slip", { x, wanted, find, found }, below === null || below.lt(wanted), `${less} gives ${below} already, and ${wanted} is wanted`);
  paySlipCheck(set(found), { ...x, net: wanted, find, gross: find === "gross" ? undefined : x.gross }, { "searched amount": found });
}
t.refuses("salary_slip", { lines: "a=earning=100;b=rest", gross: "90" }, /b/);
t.refuses("salary_slip", { lines: "a=earning=100;b=rest" }, /gross/);
t.refuses("salary_slip", { lines: "a=earning=100;b=rest;c=rest", gross: "900" }, /rest/);
t.refuses("salary_slip", { lines: "a=earning=100=5=b;b=earning=4" }, /b/);
t.refuses("salary_slip", { lines: "a=earning=100;b=earning=4=5=gross" }, /gross/);
t.refuses("salary_slip", { lines: "a=earning=100;a=earning=4" }, /a/);
t.refuses("salary_slip", { lines: "gross=earning=100" }, /gross/);
t.refuses("salary_slip", { lines: "a=earning=100;b=deduction=4=====5" }, /of|b/);
t.refuses("salary_slip", { lines: "a=earning=100", days: "30", paid_days: "31" }, /./);
t.refuses("salary_slip", { lines: "a=earning=100", net: "50" }, /find/);
t.refuses("salary_slip", { lines: "a=earning=100;b=deduction==100=gross", net: "50", find: "a" }, /./);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), cost = t.decimal(100000, 3000000, t.pick(0, 2)), names = payNames(t.pick(1, 6), ["Basic", "Bonus", "Fund"]), rest = payMaybe(30, () => "Other pay"), year = new Map(), parts = [];
  for (const name of names) { const some = parts.map((p) => p[0]).filter(() => t.chance(40)), of = some.length && t.chance(70) ? some.join(t.one(["+", " + "])) : t.one([undefined, "cost"]), p = [name, t.one(["monthly", "yearly", "employer"]), payMaybe(30, () => t.decimal(0, 20000, 2)), payMaybe(75, () => t.decimal(0, of && of !== "cost" ? 40 : 18, 2)), of, payMaybe(20, () => t.pick(1000, 90000))];
    const base = of && of !== "cost" ? sum(of.split("+").map((n) => year.get(n.trim()))) : Q(cost), a = Q(p[2] ?? 0).add(payPart(base, p[3] ?? 0)); year.set(name, rnd(p[5] === undefined ? a : payMin(a, Q(p[5])))); parts.push(p); }
  const inputs = { cost, parts: payGive(["name", "kind", "amount", "percent", "of", "most"], parts), rest, round }, left = Q(cost).sub(sum([...year.values()]));
  if (left.sign < 0) { t.refuses("salary_breakup", inputs, /./); continue; }
  const all = [...parts.map((p) => [p[0], p[1], year.get(p[0])]), [rest ?? "Special allowance", "monthly", left]], monthly = sum(all.filter((a) => a[1] === "monthly").map((a) => a[2]));
  payCheck("salary_breakup", inputs, { value: rnd(monthly.div(12)), steps: { ...Object.fromEntries(all.map((a) => [a[0], a[2]])), "paid in a year": Q(cost).sub(sum(all.filter((a) => a[1] === "employer").map((a) => a[2]))), "paid in a month": rnd(monthly.div(12)) },
    tables: { Parts: { columns: ["part", "kind", "a year", "a month", "percent of the cost"], rows: [...all.map((a) => [a[0], a[1], a[2], a[1] === "yearly" ? null : rnd(a[2].div(12)), a[2].mul(100).div(cost)]), ["total", null, Q(cost), null, HUNDRED]] } } });
}
t.refuses("salary_breakup", { cost: "100", parts: "a=monthly=101" }, /./);
t.refuses("salary_breakup", { cost: "100", parts: "a=monthly==5=b;b=monthly=4" }, /b/);
t.refuses("salary_breakup", { cost: "0", parts: "a=monthly==5" }, /cost/);
t.refuses("salary_breakup", { cost: "100", parts: "cost=monthly==5" }, /cost/);
t.refuses("salary_breakup", { cost: "100", parts: "Special allowance=monthly==5" }, /Special allowance/);

for (let i = 0; i < 160; i++) {
  const round = t.one(payWays), rnd = payRound(round), pay = payAmount(false, 900000), rows = payNames(t.pick(0, 6), ["Fund", "Desk"]).map((n) => [n, payMaybe(50, () => payAmount(true, 30000)), payMaybe(60, () => t.decimal(0, 30, 2)), payMaybe(30, () => payAmount(true, 20000))]), days = payMaybe(60, () => t.pick(200, 300)), off = payMaybe(70, () => t.pick(0, 60)), hours = payMaybe(40, () => t.one(["7.5", "9", "6"])), useful = payMaybe(60, () => t.decimal(20, 100, 1));
  const extra = rows.map(([n, a, p, m]) => { const x = Q(a ?? 0).add(payPart(pay, p ?? 0)); return [n, rnd(m === undefined ? x : payMin(x, Q(m)))]; }), all = Q(pay).add(paySum(extra, 1)), work = Q((days ?? 260) - (off ?? 0)).mul(hours ?? 8), good = payPart(work, useful ?? 100), line = (n, x) => [n, x, x.mul(100).div(pay)];
  payCheck("employee_cost", { pay, extras: rows.length ? payGive(["name", "amount", "percent", "most"], rows) : undefined, days, days_off: off, hours, useful_percent: useful, round }, { value: all, steps: { ...Object.fromEntries(extra), "hours at work": work, "useful hours": good, "cost of an hour at work": rnd(all.div(work)), "cost of a useful hour": rnd(all.div(good)), "cost for 100 of pay": all.mul(100).div(pay), "cost of a year": all },
    tables: { Cost: { columns: ["line", "a year", "percent of the pay"], rows: [line("pay", Q(pay)), ...extra.map((e) => line(...e)), line("total", all)] } } });
}
t.refuses("employee_cost", { pay: "0" }, /pay/);
t.refuses("employee_cost", { pay: "100", days: "20", days_off: "20" }, /./);
t.refuses("employee_cost", { pay: "100", useful_percent: "0" }, /./);
t.refuses("employee_cost", { pay: "100", hours: "25" }, /24/);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), months = t.chance(80) ? t.pick(1, 30) : t.pick(31, 60), extra = payMaybe(60, () => t.decimal(0, 40, 1)), start = payMaybe(60, () => payAmount(true, 20000)), rise = payMaybe(50, () => t.decimal(0, 15, 1));
  const jobs = payNames(t.pick(1, 5), ["Developer", "Seller"]).map((n) => { const from = t.pick(1, months); return [n, t.chance(70) ? t.pick(1, 9) : t.one(["0.5", "2.25"]), payAmount(true, 90000), from, payMaybe(50, () => t.pick(from, months))]; });
  const pays = jobs.map(() => []), starts = jobs.map(() => ZERO); let so = ZERO, most = ZERO;
  const table = Array.from({ length: months }, (_, k) => k + 1).map((m) => {
    let people = ZERO, pay = ZERO, begun = ZERO;
    jobs.forEach(([, count, one, from, to], j) => {
      if (m < from || m > (to ?? months)) return;
      let wage = Q(one); for (let y = 12; y < m; y += 12) wage = wage.add(payPart(wage, rise ?? 0));
      const x = rnd(wage.mul(count).mul(Q(100).add(extra ?? 0)).div(100)); people = people.add(count); pay = pay.add(x); pays[j].push(x);
      if (m === from) { starts[j] = rnd(Q(count).mul(start ?? 0)); begun = begun.add(starts[j]); }
    });
    so = so.add(pay).add(begun); most = payMax(most, people);
    return [Q(m), people, pay, begun, pay.add(begun), so];
  });
  const own = jobs.map((j, k) => [j[0], Q(j[1]), Q(pays[k].length), sum(pays[k]), starts[k], sum(pays[k]).add(starts[k])]);
  payCheck("hiring_plan", { jobs: payGive(["name", "count", "pay", "from", "to"], jobs), months, extra_percent: extra, start_cost: start, rise_percent: rise, round }, { value: so, steps: { ...Object.fromEntries(own.map((o) => [o[0], o[5]])), "most people": most, "cost of all months": so },
    tables: { Months: { columns: ["month", "people", "pay", "start costs", "cost", "so far"], rows: [...table, ["total", null, paySum(table, 2), paySum(table, 3), so, null]] }, Jobs: { columns: ["job", "people", "months", "pay", "start costs", "cost"], rows: own } } });
}
t.refuses("hiring_plan", { jobs: "a=1=5=4", months: "3" }, /./);
t.refuses("hiring_plan", { jobs: "a=1=5=2=1", months: "3" }, /./);
t.refuses("hiring_plan", { jobs: "a=0=5=2", months: "3" }, /./);
t.refuses("hiring_plan", { jobs: "a=1=5=1", months: "121" }, /120/);

// Pay for work ------------------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 220; i++) {
  const round = t.one(payWays), rnd = payRound(round), by = t.one(["parts", "all"]), steps = []; let from = t.chance(70) ? 0 : t.pick(1, 5000);
  for (let k = t.pick(1, 6); k > 0; k--) { steps.push([String(from), t.decimal(0, 20, t.pick(0, 2))]); from += t.pick(1, 90000); }
  const sales = t.chance(25) ? t.one(steps)[0] : t.chance(5) ? "0" : t.decimal(0, 250000, 2), least = payMaybe(30, () => t.decimal(0, 9000, 2)), most = payMaybe(30, () => Q(least ?? 0).add(t.pick(0, 20000)).text());
  // in parts, each step adds only what its rate is above the one before, for all sales above its beginning
  const reached = steps.filter((s) => Q(sales).cmp(s[0]) >= 0), raw = by === "all" ? payPart(sales, reached.at(-1)?.[1] ?? 0) : sum(steps.map(([f, p], k) => payPart(payMax(Q(sales).sub(f), ZERO), Q(p).sub(steps[k - 1]?.[1] ?? 0))));
  const first = rnd(raw); let x = first; if (least !== undefined) x = payMax(x, Q(least)); if (most !== undefined) x = payMin(x, Q(most));
  payCheck("commission", { sales, steps: payGive(["from", "percent"], steps), by, least, most, round }, { value: x, steps: { "rounded commission": first, commission: x, "rate on all sales": Q(sales).sign ? x.mul(100).div(sales) : null, ...(x.eq(first) ? {} : { "lowest or highest": x }) } });
}
t.refuses("commission", { sales: "5", steps: "5=3;4=6", by: "parts" }, /./);
t.refuses("commission", { sales: "5", steps: "5=3" }, /by/);
t.refuses("commission", { sales: "5", steps: "5=101", by: "all" }, /100/);
t.refuses("commission", { sales: "5", steps: "5=3", by: "all", least: "6", most: "5" }, /./);
t.refuses("commission", { sales: "-5", steps: "5=3", by: "all" }, /sales/);

for (let i = 0; i < 220; i++) {
  const round = t.one(payWays), rnd = payRound(round), by = t.one(["straight", "taylor", "merrick", "steps"]), standard = by === "straight" ? undefined : t.chance(60) ? String(t.pick(1, 300)) : t.decimal(1, 300, 2), pieces = standard && t.chance(70) ? Q(standard).mul(t.chance(50) ? t.one([83, 100, 84, 82, 101]) : t.pick(0, 160)).div(100).text() : String(t.pick(0, 500)), rate = t.decimal("0.1", 90, 3);
  const low = by === "taylor" ? payMaybe(50, () => t.pick(50, 100)) : undefined, high = by === "taylor" ? payMaybe(50, () => t.pick(100, 150)) : undefined, least = payMaybe(40, () => payAmount(true, 3000)), steps = []; let from = t.pick(0, 60);
  if (by === "steps") for (let k = t.pick(1, 5); k > 0; k--) { steps.push([from, t.pick(50, 160)]); from += t.pick(1, 40); }
  const E = standard && Q(pieces).mul(100).div(standard), P = by === "straight" ? 100 : by === "taylor" ? (E.lt(100) ? low ?? 80 : high ?? 120) : by === "merrick" ? (E.gt(100) ? 120 : E.gt(83) ? 110 : 100) : steps.filter((s) => E.cmp(s[0]) >= 0).at(-1)?.[1] ?? 0, earned = rnd(Q(pieces).mul(payPart(rate, P)));
  payCheck("piece_rate", { pieces, rate, by, standard, low_percent: low, high_percent: high, steps: steps.length ? payGive(["from", "percent"], steps) : undefined, least, round }, { value: payMax(earned, Q(least ?? 0)), steps: { "made of the standard": E ?? null, "rate that holds": payPart(rate, P), "for the pieces": earned, pay: payMax(earned, Q(least ?? 0)) } });
}
t.refuses("piece_rate", { pieces: "5", rate: "5", by: "taylor" }, /standard/);
t.refuses("piece_rate", { pieces: "5", rate: "5", by: "steps", standard: "5" }, /steps/);
t.refuses("piece_rate", { pieces: "5", rate: "0", by: "straight" }, /rate/);
t.refuses("piece_rate", { pieces: "5", rate: "5", by: "taylor", standard: "5", low_percent: "90", high_percent: "80" }, /./);

for (let i = 0; i < 160; i++) {
  const round = t.one(payWays), rnd = payRound(round), rate = t.decimal(1, 900, 2), dh = payMaybe(50, () => t.one(["8", "7.5", "9", "0", "24"])), wh = payMaybe(60, () => t.one(["40", "44", "35", "10", "0", "168"])), op = payMaybe(50, () => t.one([150, 200, 125])), fp = payMaybe(50, () => t.one([200, 300, 100])), ws = payMaybe(50, () => t.pick(1, 7));
  let d = day(t.date("2024-01-01", "2028-12-31")); const rows = t.list(1, 24, () => { const r = [dayText(d), t.chance(70) ? t.pick(0, 12) : t.decimal(0, 14, 2), t.chance(18) ? "free" : t.one([undefined, "work"])]; d += t.chance(85) ? 1 : t.pick(2, 9); return r; });
  let week = null, filled = ZERO;
  const table = rows.map(([date, hours, kind]) => {
    let back = day(date); while ((new Date(back * 864e5).getUTCDay() + 6) % 7 + 1 !== (ws ?? 1)) back -= 1; // the day on which this week began
    if (back !== week) { week = back; filled = ZERO; }
    if (kind === "free") return [date, Q(hours), ZERO, ZERO, Q(hours)];
    const room = payMax(payMin(Q(dh ?? 8), Q(wh ?? 48).sub(filled)), ZERO);
    const normal = payMin(Q(hours), room), over = Q(hours).sub(normal); filled = filled.add(normal);
    return [date, Q(hours), normal, over, ZERO];
  });
  const [all, normal, over, free] = [1, 2, 3, 4].map((c) => paySum(table, c)), r = [Q(rate), payPart(rate, op ?? 200), payPart(rate, fp ?? 200)], money = [normal, over, free].map((h, k) => rnd(h.mul(r[k])));
  payCheck("pay_by_hours", { days: payGive(["date", "hours", "kind"], rows), rate, day_hours: dh, week_hours: wh, overtime_percent: op, free_percent: fp, week_start: ws, round }, { value: sum(money), steps: { normal: money[0], overtime: money[1], "free days": money[2], pay: sum(money) },
    test: (reply) => { const f = Object.fromEntries(reply.answer.tables.map((x) => [x.name, x])); const same = (name, columns, want) => { const g = f[name]; if (!g) return `there is no table ${name}`; if (g.columns.join("|") !== columns.join("|")) return `${name} has the columns ${g.columns.join("|")}`; if (g.rows.length !== want.length) return `${name} has ${g.rows.length} rows, not ${want.length}`; for (const [k, w] of want.entries()) for (const [c, v] of w.entries()) { const cell = g.rows[k][c]; if (v === null ? cell !== null : typeof v === "string" ? cell !== v : Q(cell).sub(v).abs().cmp(Q(1n, 10n ** 14n).mul(v.abs().add(1))) > 0) return `${name}, ${w[0]}, ${columns[c]} is ${cell}, not ${v}`; } return ""; };
      return same("Days", ["date", "hours", "normal", "overtime", "free day"], [...table, ["total", all, normal, over, free]]) || same("Pay", ["what", "hours", "rate", "pay"], [["normal", normal, r[0], money[0]], ["overtime", over, r[1], money[1]], ["free days", free, r[2], money[2]], ["total", all, null, sum(money)]]); } });
}
t.refuses("pay_by_hours", { days: "2026-04-06=9;2026-04-06=8", rate: "5" }, /2026-04-06|date/);
t.refuses("pay_by_hours", { days: "2026-04-07=9;2026-04-06=8", rate: "5" }, /./);
t.refuses("pay_by_hours", { days: "2026-04-07=25", rate: "5" }, /24/);
t.refuses("pay_by_hours", { days: "2026-04-07=5", rate: "0" }, /rate|pay/);
t.refuses("pay_by_hours", { days: "2026-04-07=5", rate: "5", week_start: "8" }, /7/);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), pay = payAmount(true, 90000), most = payMaybe(60, () => t.pick(0, 100)), months = payMaybe(80, () => t.pick(1, 30)), n = months ?? 12;
  const loans = payNames(t.pick(1, 5), ["Advance", "House loan"]).map((name) => [name, t.decimal(1, 90000, 2), t.decimal(1, 12000, 2), payMaybe(50, () => t.decimal(0, 24, 2))]), cap = rnd(payPart(pay, most ?? 50)), owed = loans.map((l) => Q(l[1])), rows = [], paid = [];
  for (let m = 1; m <= n && owed.some((x) => x.sign > 0); m++) { let room = cap; loans.forEach(([name, , instalment, percent], k) => { if (owed[k].sign <= 0) return; const before = owed[k], interest = rnd(payPart(before, percent ?? 0).div(12)), with_ = before.add(interest), take = payMin(payMin(Q(instalment), with_), room); room = room.sub(take); owed[k] = with_.sub(take); rows.push([Q(m), name, before, interest, take, owed[k]]); }); paid.push([Q(m), Q(pay), cap.sub(room), Q(pay).sub(cap).add(room)]); }
  const first = rows.filter((r) => r[0].eq(1));
  payCheck("pay_deductions", { pay, loans: payGive(["name", "left", "instalment", "percent"], loans), most_percent: most, months, round }, { value: paid[0][2], steps: { "most that may be taken": cap, ...Object.fromEntries(first.map((r) => [r[1], r[4]])), "paid out": paid[0][3], [`owed after month ${paid.length}`]: sum(owed), "taken in the first month": paid[0][2] },
    tables: { Months: { columns: ["month", "loan", "owed before", "interest", "taken", "owed after"], rows }, Pay: { columns: ["month", "pay", "taken", "paid out"], rows: paid } } });
}
t.refuses("pay_deductions", { pay: "5", loans: "a=0=5" }, /./);
t.refuses("pay_deductions", { pay: "5", loans: "a=5=0" }, /./);
t.refuses("pay_deductions", { pay: "5", loans: "a=5=5", most_percent: "101" }, /100/);
t.refuses("pay_deductions", { pay: "5", loans: "a=5=5;a=5=5" }, /a/);

for (let i = 0; i < 160; i++) {
  const round = t.one(payWays), rnd = payRound(round), from = t.date("2022-01-01", "2026-12-31"), to = dayText(day(from) + (t.chance(20) ? t.pick(0, 20) : t.pick(0, 700))), percent = payMaybe(60, () => t.decimal(0, 30, 1));
  const parts = payNames(t.pick(1, 4), ["Basic", "House"]).map((n) => { const a = payAmount(true, 60000); return [n, a, t.chance(85) ? Q(a).add(t.decimal(0, 9000, 2)).text() : payAmount(true, 60000)]; }), count = new Map();
  for (let d = day(from); d <= day(to); d++) { const m = dayText(d).slice(0, 7); count.set(m, (count.get(m) ?? 0) + 1); }
  const size = (m) => { let n = 28; while (dayText(day(`${m}-01`) + n).startsWith(m)) n += 1; return n; };
  const rows = [...count].map(([m, n]) => { const x = parts.map(([, a, b]) => { const r = Q(b).sub(a); return n === size(m) ? r : rnd(r.mul(n).div(size(m))); }); return [m, Q(n), ...x, sum(x)]; }), all = rows[0].slice(2).map((_, c) => paySum(rows, c + 2)), total = all.at(-1), off = rnd(payPart(total, percent ?? 0));
  payCheck("pay_arrears", { parts: payGive(["name", "before", "after"], parts), from, to, deduction_percent: percent, round }, { value: total.sub(off), steps: { ...Object.fromEntries(parts.map((p, k) => [p[0], all[k]])), arrears: total, deductions: off, "paid out": total.sub(off) },
    tables: { Months: { columns: ["month", "days", ...parts.map((p) => p[0]), "total"], rows: [...rows, ["total", null, ...all]] } } });
}
t.refuses("pay_arrears", { parts: "a=1=2", from: "2026-02-02", to: "2026-02-01" }, /./);
t.refuses("pay_arrears", { parts: "a=1=2", from: "2010-02-02", to: "2026-02-01" }, /120/);
t.refuses("pay_arrears", { parts: "a=1=2", from: "2026-02-02", to: "2026-02-31" }, /./);
t.refuses("pay_arrears", { parts: "a=-1=2", from: "2026-02-02", to: "2026-02-04" }, /./);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), amount = payAmount(false, 900000), months = t.pick(1, 60), stayed = t.chance(15) ? months : t.pick(0, 72), by = t.one(["whole", "monthly", "steps"]), ahead = t.one([undefined, "yes", "no"]), counts = Math.min(stayed, months), steps = [];
  if (by === "steps") { let f = t.pick(0, months), p = t.pick(1, 60); while (f <= months && p <= 100 && steps.length < 6) { steps.push([f, p]); f += t.pick(1, 12); p += t.pick(1, 40); } }
  const part = by === "whole" ? Q(counts === months ? 100 : 0) : by === "monthly" ? Q(counts * 100).div(months) : Q(steps.filter((s) => s[0] <= counts).at(-1)?.[1] ?? 0), earned = rnd(payPart(amount, part)), rest = Q(amount).sub(earned);
  payCheck("retention_bonus", { amount, months, stayed, by, steps: steps.length ? payGive(["from", "percent"], steps) : undefined, paid_ahead: ahead, round }, { value: earned, steps: { "months that count": Q(counts), "earned in percent": part, "to pay back": ahead === "yes" ? rest : null, lost: ahead === "yes" ? null : rest, earned } });
}
t.refuses("retention_bonus", { amount: "5", months: "5", stayed: "5", by: "steps" }, /steps/);
t.refuses("retention_bonus", { amount: "5", months: "5", stayed: "5", by: "steps", steps: "1=50;2=40" }, /./);
t.refuses("retention_bonus", { amount: "5", months: "5", stayed: "5", by: "steps", steps: "6=50" }, /./);
t.refuses("retention_bonus", { amount: "0", months: "5", stayed: "5", by: "whole" }, /./);
t.refuses("retention_bonus", { amount: "5", months: "5", stayed: "-5", by: "whole" }, /./);

for (let i = 0; i < 180; i++) {
  const round = t.one(payWays), rnd = payRound(round), advance = payMaybe(60, () => payAmount(true, 9000)), free = payMaybe(60, () => t.pick(0, 500));
  const rows = payNames(t.pick(1, 9), ["Flight", "Taxi", "Own car"]).map((n) => [n, payAmount(true, 900), payMaybe(40, () => t.decimal("0.01", 99, 3)), payMaybe(40, () => payAmount(true, 5000)), t.one([undefined, "yes", "no"])]);
  const table = rows.map(([n, a, r, most, receipt]) => { const own = rnd(Q(a).mul(r ?? 1)), ok = receipt === "no" && own.cmp(free ?? 0) > 0 ? ZERO : most === undefined ? own : payMin(own, Q(most)); return [n, Q(a), Q(r ?? 1), own, ok, own.sub(ok)]; }), [all, ok, not] = [3, 4, 5].map((c) => paySum(table, c));
  payCheck("expense_claim", { expenses: payGive(["name", "amount", "rate", "most", "receipt"], rows), advance, no_receipt: free, round }, { value: ok.sub(advance ?? 0), steps: { expenses: all, "not allowed": not, allowed: ok, advance: Q(advance ?? 0), "still to pay": ok.sub(advance ?? 0) },
    tables: { Expenses: { columns: ["expense", "amount", "rate", "in own currency", "allowed", "not allowed"], rows: [...table, ["total", null, null, all, ok, not]] } } });
}
t.refuses("expense_claim", { expenses: "a=5=0" }, /./);
t.refuses("expense_claim", { expenses: "a=-5" }, /./);
t.refuses("expense_claim", { expenses: "a=5", advance: "-1" }, /advance/);

// Leave and the last pay -----------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const earned = t.one(["1.5", "2", "1.25", "0", t.decimal(0, 5, 2)]), months = t.pick(1, 30), used = payMaybe(80, () => t.list(1, months, () => (t.chance(50) ? "0" : t.one([String(t.pick(0, 12)), "0.5"]))).join(" ")), opening = payMaybe(60, () => t.decimal(0, 20, 1)), when = t.one([undefined, "start", "end"]), most = payMaybe(50, () => Q(opening ?? 0).add(t.pick(0, 20)).text());
  let there = Q(opening ?? 0); const take = used?.split(" ") ?? [];
  const rows = Array.from({ length: months }, (_, k) => { const start = there, out = Q(take[k] ?? 0), can = when === "start" ? start.add(earned) : start, unpaid = payMax(out.sub(can), ZERO), before = start.add(earned).sub(out).add(unpaid), lost = most === undefined ? ZERO : payMax(before.sub(most), ZERO); there = before.sub(lost); return [Q(k + 1), start, Q(earned), out, unpaid, lost, there]; });
  const [e, o, u, l] = [2, 3, 4, 5].map((c) => paySum(rows, c));
  payCheck("leave_balance", { earned, months, used, opening, when, most }, { value: there, steps: { earned: e, "taken with pay": o.sub(u), "taken without pay": u, lost: l, left: there }, tables: { Months: { columns: ["month", "at the start", "earned", "taken", "not paid", "lost", "at the end"], rows: [...rows, ["total", null, e, o, u, l, null]] } } });
}
t.refuses("leave_balance", { earned: "-1", months: "4" }, /./);
t.refuses("leave_balance", { earned: "1", months: "2", used: "1 2 3" }, /./);
t.refuses("leave_balance", { earned: "1", months: "2", opening: "5", most: "4" }, /./);
t.refuses("leave_balance", { earned: "1", months: "601" }, /600/);

for (let i = 0; i < 160; i++) {
  const round = t.one(payWays), rnd = payRound(round), days = t.chance(70) ? String(t.pick(0, 200)) : t.decimal(0, 90, 1), pay = payAmount(false, 90000), md = payMaybe(50, () => t.one([26, 30, "30.4", 22])), mostDays = payMaybe(50, () => t.pick(0, 120)), most = payMaybe(40, () => payAmount(true, 200000)), free = payMaybe(50, () => payAmount(true, 90000));
  const count = mostDays === undefined ? Q(days) : payMin(Q(days), Q(mostDays)), one = Q(pay).div(md ?? 30), x = rnd(one.mul(count)), paid = most === undefined ? x : payMin(x, Q(most));
  payCheck("leave_encashment", { days, pay, month_days: md, most_days: mostDays, most, free, round }, { value: paid, steps: { "days that count": count, "pay for a day": one, "leave pay": x, "taxed part": free && Q(free).sign ? payMax(paid.sub(free), ZERO) : null, "paid out": paid } });
}
t.refuses("leave_encashment", { days: "-1", pay: "5" }, /days/);
t.refuses("leave_encashment", { days: "1", pay: "0" }, /pay/);
t.refuses("leave_encashment", { days: "1", pay: "5", month_days: "0" }, /./);

for (let i = 0; i < 200; i++) {
  const round = t.one(payWays), rnd = payRound(round), pay = payAmount(false, 90000), d = (top) => (t.chance(85) ? t.pick(0, top) : t.decimal(0, top, 1)), x = { pay, days: d(31), month_days: payMaybe(40, () => t.one([30, 31, 26])), leave_days: payMaybe(60, () => d(60)), leave_month_days: payMaybe(40, () => 26), notice_days: payMaybe(60, () => d(90)), notice_by: t.one([undefined, "employer", "employee"]), years: payMaybe(60, () => t.one([t.pick(0, 35), t.decimal(0, 30, 1)])), gratuity_pay: payMaybe(40, () => payAmount(true, 60000)), gratuity_days: payMaybe(30, () => t.pick(0, 30)), gratuity_month_days: payMaybe(30, () => 30), gratuity_most: payMaybe(30, () => payAmount(true, 300000)) };
  const others = payNames(t.pick(0, 4), ["Bonus", "Loan"]).map((n) => [n, paySigned(20000)]), share = (p, n, of) => rnd(Q(p).div(of).mul(n));
  const notice = share(pay, x.notice_days ?? 0, x.month_days ?? 30), full = share(x.gratuity_pay ?? pay, Q(x.gratuity_days ?? 15).mul(x.years ?? 0), x.gratuity_month_days ?? 26), gratuity = x.gratuity_most === undefined ? full : payMin(full, Q(x.gratuity_most));
  const lines = [["last pay", share(pay, x.days, x.month_days ?? 30)], ["leave", share(pay, x.leave_days ?? 0, x.leave_month_days ?? 30)], ["notice", x.notice_by === "employer" ? notice : notice.neg()], ["gratuity", gratuity]], rows = [...lines.filter((l) => l[1].sign), ...others.map(([n, a]) => [n, Q(a)])], all = paySum(rows, 1);
  payCheck("final_settlement", { ...x, others: others.length ? payGive(["name", "amount"], others) : undefined, round }, { value: all, steps: { "last pay": lines[0][1], leave: lines[1][1], notice, gratuity: full, "all that is paid": sum(rows.map((r) => payMax(r[1], ZERO))), "all that is taken off": sum(rows.map((r) => payMax(r[1].neg(), ZERO))), "paid at the end": all },
    tables: { Settlement: { columns: ["line", "amount"], rows: [...rows, ["paid at the end", all]] } } });
}
t.refuses("final_settlement", { pay: "0", days: "1" }, /pay/);
t.refuses("final_settlement", { pay: "10", days: "-1" }, /days/);
t.refuses("final_settlement", { pay: "10", days: "1", month_days: "0" }, /./);
t.refuses("final_settlement", { pay: "10", days: "1", others: "a=1;a=2" }, /a/);
t.end();
