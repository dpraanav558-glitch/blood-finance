// Gives the same random inputs to the proof library (one line of text, see proof/README.md) and to the tool, and
// compares what comes back, for every function that both have.
//
//   blood build proof.run --target wasm32-unknown-unknown --emit cdylib --release -o proof/library.wasm
//   blood build tool.exports --target wasm32-unknown-unknown --emit cdylib --release --opt z --lto full -o tool/finance.wasm
//   node tool/compare.mjs [--cases 100] [--seed 1] [--only name] [--spoil]
//
// --spoil changes every 50th answer of the tool a little. The script must then find every one of them.
import { fileURLToPath } from "node:url";
import { isDeepStrictEqual } from "node:util";
import { load } from "./host.mjs";

const here = (path) => fileURLToPath(new URL(path, import.meta.url));
const option = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`);
  return at < 0 ? fallback : process.argv[at + 1];
};
const CASES = Number(option("cases", 100));
const SEED = Number(option("seed", 1));
const ONLY = option("only", "");
const SPOIL = process.argv.includes("--spoil");

const tool = await load(option("tool", here("finance.wasm")));
const proof = await load(option("proof", here("../proof/library.wasm")));
const catalog = JSON.parse(tool('{"catalog":true}')).functions;

// A small random generator with a seed, so that a run can be repeated.
let state = (SEED * 2654435761) >>> 0 || 1;
const random = () => {
  state ^= state << 13; state >>>= 0;
  state ^= state >>> 17;
  state ^= state << 5; state >>>= 0;
  return state / 4294967296;
};
const whole = (low, high) => low + Math.floor(random() * (high - low + 1));
const one = (list) => list[whole(0, list.length - 1)];
const some = (n, make) => Array.from({ length: n }, make);
const chance = (p) => random() < p;
const fixed = (low, high, places) => (low + random() * (high - low)).toFixed(places);
const amount = () => (chance(0.03) ? one(["0", "-1", "1", "99999999999999999999"]) : chance(0.5) ? String(whole(1000, 10000000)) : fixed(1, 500000, 2));
const percent = () => (chance(0.03) ? one(["0", "-5", "100", "250"]) : fixed(0.5, 24, whole(0, 3)));
const date = (from = 2025, to = 2028) => `${whole(from, to)}-${String(whole(1, 12)).padStart(2, "0")}-${String(whole(1, 28)).padStart(2, "0")}`;
const after = (day, least, most) => new Date(Date.parse(day) + whole(least, most) * 86400000).toISOString().slice(0, 10);
const signed = (low, high, places = 2) => fixed(low, high, places);

const ROUNDS = ["2", "0", "0 up", "2 down", "2 half even", "2 half down", "none", "4"];
const round = () => one(ROUNDS);
const WAYS = { "": "h", up: "a", down: "t", "half even": "e", "half down": "z" };
const R = (text) => (text === "none" ? "unrounded" : `${places(text)}${WAYS[text.split(" ").slice(1).join(" ")]}`);
const places = (text) => (text === "none" ? "15" : text.split(" ")[0]);

// ---- what goes in, by kind and name ----
const NAMES = {
  loan: () => String(whole(1000, 5000000)), months: () => String(whole(1, 120)), count: () => String(whole(1, 60)),
  years: () => String(whole(1, 30)), times_a_year: () => one(["1", "2", "4", "12", "365"]), periods: () => String(whole(1, 80)),
  number: () => String(whole(1, 6)), after: () => String(whole(1, 4)), days: () => one(["360", "365", "90"]),
  days_left: () => String(whole(1, 400)), year: () => one(["2026", "2026", "2026", "2025"]), a_year: () => one(["12", "52", "252", "4", "1"]),
  first_year: () => String(whole(2025, 2030)), year_days: () => one(["365", "366"]), life: () => String(whole(1, 15)),
  asset_periods: () => String(whole(1, 8)), new_asset_periods: () => String(whole(1, 8)),
  beta: () => fixed(0.2, 2, 2), unlevered: () => fixed(0.2, 2, 2), correlation: () => signed(-1, 1), clean: () => fixed(80, 120, 2),
  price: () => fixed(80, 120, 2), spot: () => fixed(50, 150, 2), strike: () => fixed(50, 150, 2),
  text: () => one(["10,00,000", "1,000,000", "-12.5", "1,0000", "abc", "0.1234567"]),
  code: () => one(["INR", "USD", "JPY", "KWD", "EUR", "XYZ"]), ratio: () => one(["net margin", "gross margin", "current ratio", "return on equity", "nothing such"]),
};
const LISTS = {
  flows: () => [signed(-5000, -500), ...some(whole(1, 8), () => signed(-200, 2000))],
  returns: () => some(whole(2, 12), () => signed(-8, 10)), market: () => some(6, () => signed(-8, 10)),
  prices: () => some(whole(2, 8), () => fixed(50, 150, 2)), values: () => some(whole(2, 12), () => fixed(50, 150, 2)),
  payments: () => some(whole(1, 12), () => fixed(1000, 100000, 2)), paid: () => some(12, () => String(whole(0, 20000))),
  amounts: () => some(whole(1, 8), () => amount()), parts: () => some(whole(1, 6), () => String(whole(-500, 5000))),
  sold: () => some(whole(1, 4), () => fixed(5, 30, 1)), dividends: () => some(whole(1, 6), () => fixed(1, 10, 2)),
  rates: () => some(whole(1, 4), () => fixed(8, 16, 1)), endings: () => some(whole(1, 4), () => fixed(1, 9, 1)),
};
const columnValue = (name) => {
  if (["percent", "discount", "volatility"].includes(name)) return percent();
  if (name === "name") return one(["Asha", "Ravi", "Seed", "Series A", "Team", "X"]) + whole(1, 99);
  if (name === "unit") return one(["0", "1", "1000"]);
  if (name === "times") return one(["1", "2", "1.5"]);
  return amount();
};

function generate(f) {
  const v = {};
  for (const i of f.inputs) {
    if (i.required === false && chance(0.5)) continue;
    let x;
    if (NAMES[i.name] && ["number", "whole", "percent", "text"].includes(i.kind)) x = NAMES[i.name]();
    else if (i.kind === "number") x = amount();
    else if (i.kind === "percent") x = percent();
    else if (i.kind === "whole") x = String(whole(1, 12));
    else if (i.kind === "date") x = date();
    else if (i.kind === "yesno") x = one(["yes", "no"]);
    else if (i.kind === "choice") x = one(i.choices).name;
    else if (i.kind === "round") x = round();
    else if (i.kind === "numbers") x = (LISTS[i.name] ?? (() => some(2, () => String(whole(100, 5000)))))().join(" ");
    else if (i.kind === "dated") x = some(whole(1, 6), (_, k) => `${date()}=${k === 0 ? signed(-9000, -100) : signed(-500, 6000)}`).join(" ");
    else if (i.kind === "rows") x = some(whole(1, 4), () => i.columns.map((c) => (c.required === false && chance(0.5) ? "" : c.kind === "choice" ? one(c.choices).name : columnValue(c.name))).join("=")).join(";");
    else x = "x";
    v[i.name] = x;
  }
  return v;
}

// ---- inputs that belong together ----
const fix = {
  plan(v) { if (chance(0.8)) v.payment = String(Math.ceil(Number(v.loan) * (1 / Number(v.months) + 0.03))); },
  explain(v) { fix.plan(v); v.number = String(whole(1, Number(v.months))); },
  plan_until_paid(v) { v.payment = String(Math.ceil(Number(v.loan) * 0.05)); },
  prepay(v) { v.months = String(whole(6, 60)); fix.plan(v); v.extra = String(whole(100, Math.max(101, Math.floor(Number(v.loan) / 3)))); },
  dated(v) {
    v.paid_out = date(2025, 2027);
    v.first_due = after(v.paid_out, 0, 70);
    v.payment = String(Math.ceil(Number(v.loan) * 0.09));
    if (v.count) v.count = String(whole(3, 24));
    if (v.rule === "isda") v.matures = after(v.first_due, 400, 900); else delete v.matures;
    if (v.early) v.early = `${after(v.first_due, 1, 150)}=${whole(100, 5000)}`;
    if (v.number) v.number = String(whole(1, 8));
  },
  isda(v) { if (v.rule === "isda") v.matures = date(2029, 2031); else delete v.matures; },
  between(v) { fix.isda(v); v.last_due = date(2025, 2027); v.on = after(v.last_due, 0, 30); if (v.next_due) v.next_due = after(v.on, 0, 40); },
  span(v) { fix.isda(v); v.from = date(2025, 2027); v.to = after(v.from, 0, 800); },
  bond(v) {
    v.settle = date(2025, 2026); v.maturity = date(2027, 2045); v.coupon = fixed(0, 12, 2);
    if (v.bond === "own") { v.every ??= one(["month", "quarter", "half-year", "year"]); v.days ??= one(["euro", "bond", "actual"]); v.part_period ??= "end"; }
    else { delete v.every; delete v.days; }
    if (v.bond === "treasury") v.part_period ??= "simple";
    if (v.bond === "indian") delete v.part_period;
    if (v.percent) v.percent = fixed(1, 12, 3);
  },
  lease(v) { v.payments = some(whole(1, 8), () => fixed(1000, 100000, 2)).join(" "); v.asset_periods = String(v.payments.split(" ").length); v.percent = fixed(1, 18, 2); },
  lease_change(v) {
    fix.lease(v);
    v.after = String(whole(1, v.payments.split(" ").length));
    v.new_payments = some(whole(1, 5), () => fixed(1000, 100000, 2)).join(" ");
    v.new_asset_periods = String(v.new_payments.split(" ").length);
    if (v.change === "longer" || v.change === "payment") v.new_percent = fixed(1, 18, 2); else delete v.new_percent;
  },
  ending(v) {
    if (v.ending === "growth") { delete v.times; delete v.of; if (v.growth !== undefined || chance(0.95)) v.growth = fixed(0, 6, 1); }
    else if (v.ending === "multiple") { delete v.growth; v.of ??= amount(); if (v.times !== undefined) v.times = fixed(2, 12, 1); }
    else { delete v.growth; delete v.times; delete v.of; }
    v.flows = some(whole(1, 7), () => fixed(50, 900, 2)).join(" ");
    if (v.percent) v.percent = fixed(7, 18, 2);
  },
  dcf(v) { fix.ending(v); if (v.ending === "multiple") v.times ??= "8"; if (v.ending === "growth") v.growth ??= "3"; },
  sensitivity(v) { fix.ending(v); delete v.growth; delete v.times; if (v.ending === "nothing") v.endings = "1 2"; },
  market_risk(v) { const n = whole(3, 8); v.returns = some(n, () => signed(-8, 10)).join(" "); v.market = some(n, () => signed(-8, 10)).join(" "); },
  pair(v) { const n = whole(2, 8); for (const k of ["returns", "benchmark", "a", "b"]) if (v[k] !== undefined) v[k] = some(n, () => signed(-8, 10)).join(" "); },
  portfolio(v) {
    const n = whole(2, 3), c = signed(-0.4, 0.9);
    v.holdings = some(n, (_, k) => `H${k}=${whole(1000, 900000)}=${fixed(3, 15, 1)}=${fixed(2, 30, 1)}`).join(";");
    v.correlations = some(n, (_, r) => some(n, (_, k) => (r === k ? "1" : c)).join(" ")).join(";");
  },
  rebalance(v) { const t = whole(10, 90); v.holdings = `A=${whole(0, 900000)}=${t};B=${whole(0, 900000)}=${chance(0.9) ? 100 - t : t}`; },
  time_weighted(v) { v.stretches = some(whole(1, 5), () => `${whole(100, 900)}=${whole(100, 900)}`).join(";"); },
  exit_payout(v) {
    v.common = some(whole(1, 3), (_, k) => `C${k}=${whole(1000, 900000)}`).join(";");
    v.preferred = some(whole(1, 3), (_, k) => { const kind = one(["plain", "participating", "capped"]); return `P${k}=${whole(1000, 900000)}=${whole(1000, 9000000)}=${one(["1", "2"])}=${kind}=${kind === "capped" ? "3" : ""}`; }).join(";");
    v.amount = String(whole(0, 90000000));
  },
  funding_round(v) {
    v.holders = some(whole(1, 3), (_, k) => `F${k}=${whole(100000, 9000000)}`).join(";");
    v.pre_money = String(whole(10000000, 90000000)); v.investment = String(whole(100000, 20000000));
    if (v.convertibles !== undefined) v.convertibles = some(whole(1, 2), (_, k) => `S${k}=${whole(100000, 3000000)}=${chance(0.7) ? whole(5000000, 40000000) : ""}=${chance(0.5) ? whole(0, 30) : ""}=${one(["post", "pre", ""])}`).join(";");
    if (v.pool !== undefined) v.pool = String(whole(0, 20));
  },
  slab_tax(v) { v.slabs = `0=0;${whole(100000, 400000)}=5;${whole(500000, 900000)}=${whole(10, 30)}`; },
  read_company(v) {
    for (const k of ["assets", "equity", "revenue"]) v[k] = `${whole(5000, 9000)} ${whole(5000, 9000)}`;
    for (const k of ["operating_profit", "profit"]) v[k] = `${whole(100, 900)} ${whole(100, 900)}`;
    for (const k of ["cost_of_sales", "depreciation", "interest", "current_assets", "current_liabilities", "payables", "debt"]) if (v[k] !== undefined) v[k] = `${whole(400, 900)} ${whole(400, 900)}`;
    for (const k of ["inventory", "receivables", "cash"]) if (v[k] !== undefined) v[k] = v.current_assets ? `${whole(1, 90)} ${whole(1, 90)}` : "0 0";
  },
  break_even(v) { v.price = String(whole(200, 900)); v.variable = String(chance(0.9) ? whole(1, 199) : whole(900, 999)); },
  ppf(v) { v.first_year = "2026"; if (v.deposits) v.deposits = some(whole(1, 6), () => `${after("2026-04-01", 0, 364)}=${whole(500, 20000)}`).join(" "); },
  ppf_plan(v) { v.yearly = String(whole(1, 300) * 500); v.percent = fixed(6, 9, 1); },
  exp(v) { v.x = signed(-20, 20, whole(0, 6)); },
  held(v) { for (const k of ["equity", "assets", "capital", "invested", "held", "inventory", "receivables", "payables"]) if (v[k] !== undefined) v[k] = chance(0.5) ? String(whole(1, 9000)) : `${whole(1, 9000)} ${whole(1, 9000)}`; },
  weighted(v) { v.from = "2025-04-01"; v.to = "2026-03-31"; if (v.changes) v.changes = some(whole(1, 3), () => `${after("2025-04-01", 0, 364)}=${signed(-500, 9000, 0)}`).join(" "); },
};
const FIXES = {
  plan: "plan", explain: "explain", plan_until_paid: "plan_until_paid", prepay: "prepay",
  plan_dates: "dated", plan_dates_early: "dated", plan_dates_explain: "dated", prepay_between: "between", close_on: "between",
  simple_interest: "span", year_fraction: "span", broken_interest: "span", late_charge: "span",
  accrued_interest: "bond", bond_price: "bond", bond_yield: "bond", bond_risk: "bond", lease: "lease", lease_change: "lease_change",
  dcf: "dcf", sensitivity: "sensitivity", market_risk: "market_risk", tracking_error: "pair", correlation: "pair", portfolio: "portfolio",
  rebalance: "rebalance", time_weighted: "time_weighted", exit_payout: "exit_payout", funding_round: "funding_round", slab_tax: "slab_tax",
  read_company: "read_company", explain_company: "read_company", weighted_shares: "weighted", ppf_year: "ppf", break_even: "break_even", ppf_plan: "ppf_plan", exp: "exp",
  return_on_equity: "held", return_on_assets: "held", return_on_capital: "held", return_on_invested_capital: "held", turnover: "held",
  inventory_days: "held", receivable_days: "held", payable_days: "held", dupont: "held", dupont_five: "held",
};

// ---- the same inputs as one line for the proof library ----
const at = (v, names) => names.split(" ").map((n) => v[n] ?? "");
const amountsAt = (text) => (text ?? "").split(" ").filter(Boolean).map((x) => x.split("=")).map(([d, a]) => `${a}@${d}`).join(" ");
const rows = (text) => (text ?? "").split(";").filter(Boolean).map((r) => r.split("="));
const terms = (v) => [v.paid_out, v.first_due, v.every, v.day, v.interest, v.rule, v.extra_days, v.count ?? "paid", ...(v.matures ? [v.matures] : [])].join(" ");
const bond = (v) => (v.bond === "indian" ? ["indian", v.maturity, v.coupon, v.day, R(v.accrued)] : v.bond === "treasury" ? ["treasury", v.maturity, v.coupon, v.day, v.part_period, R(v.accrued)] : ["own", v.maturity, v.coupon, v.every, v.day, v.days, v.part_period, R(v.accrued)]).join(" ");
const lease = (v) => [v.payments, v.percent, v.every, v.when, v.split, `${v.paid_before} ${v.incentives} ${v.costs} ${v.restoring}`, v.asset_periods, R(v.round)];
const held = (x) => x.split(" ").join(">");
const YEAR = "revenue cost_of_sales operating_profit depreciation interest profit assets current_assets inventory receivables cash current_liabilities payables debt equity".split(" ");
const company = (v) => [v.name, ...[0, 1].map((i) => YEAR.map((k) => v[k].split(" ")[i]).join(" ")), v.days];
const ending = (v, table) => (v.ending === "growth" ? `growth ${table ? 0 : v.growth}` : v.ending === "multiple" ? `multiple ${table ? 1 : v.times} ${v.of}` : "nothing");
const timing = (v) => (v.timing === "mid_year" ? "mid" : "end");
const claims = (v) => at(v, "debt cash others shares").join(" ");
const contract = (v) => at(v, "kind spot strike years percent dividend volatility");
const incomes = (v, p) => ["normal", "dividends", "short_gains", "long_gains", "other_gains"].map((k) => v[p + k]);

// Most functions take their inputs in this order. `~` before a name: it is a way to round.
const ORDER = {
  emi: "loan percent months ~round", plan: "loan percent months payment ~round", until_paid: "loan percent payment ~round",
  explain: "loan percent months payment ~round number", payment: "loan percent every count when last ~round", apr: "received payments",
  compound: "amount percent times_a_year periods ~round", effective: "percent times_a_year", nominal: "percent times_a_year",
  npv: "percent flows ~round", npv_excel: "percent flows ~round", irr: "flows", cagr: "begin end years", cagr_dates: "begin end from to", payback: "flows", payback_discounted: "percent flows",
  savings_plan: "start_amount payment percent every count when split ~round", savings_needed: "goal start_amount percent every count when split ~round",
  payments_to_goal: "goal start_amount payment percent every when split", withdrawal: "amount percent every count when split left ~round",
  how_long: "amount takes percent every when split ~round", real_return: "percent inflation", future_cost: "amount inflation years ~round", todays_money: "amount inflation years ~round",
  current_yield: "coupon clean", bill_yield: "price days_left", bill_price: "percent days_left ~round", bill_discount: "price days_left", bill_price_from_discount: "percent days_left ~round",
  rate_from_life: "cost residual life",
  gross_margin: "revenue cost_of_sales", ebitda_margin: "revenue operating_profit depreciation", operating_margin: "revenue operating_profit", net_margin: "revenue profit",
  debt_to_equity: "debt equity", debt_to_assets: "debt assets", net_debt: "debt cash", net_debt_to_ebitda: "debt cash ebitda", interest_cover: "operating_profit interest",
  debt_service_cover: "available interest principal", current_ratio: "current_assets current_liabilities", quick_ratio: "current_assets inventory current_liabilities",
  cash_ratio: "cash current_liabilities", working_capital: "current_assets current_liabilities", cash_cycle: "inventory_days receivable_days payable_days", growth: "before now",
  earnings_per_share: "profit preferred_dividend shares", diluted_earnings_per_share: "profit preferred_dividend shares added_profit added_shares",
  book_value_per_share: "equity preferred shares", payout: "dividends profit", price_to_earnings: "price earnings_per_share", price_to_book: "price book_value_per_share",
  price_to_sales: "market_value revenue", dividend_yield: "dividend price", peg: "price_to_earnings growth_percent", enterprise_value: "market_value debt minority preferred cash",
  ev_to_ebitda: "enterprise_value ebitda", ev_to_sales: "enterprise_value revenue",
  cost_of_equity: "risk_free beta premium extra", unlevered_beta: "beta debt equity tax_percent", relevered_beta: "unlevered debt equity tax_percent",
  cost_of_capital: "equity cost_of_equity debt cost_of_debt tax_percent", free_cash_flow: "operating_profit tax_percent depreciation capital_spending more_working_capital",
  dividend_value: "next_dividend cost_percent growth_percent ~round", dividend_stages: "dividends cost_percent growth_percent ~round", return_in_price: "price next_dividend growth_percent",
  break_even: "fixed price variable profit", safety_margin: "sales break_even_sales", operating_leverage: "units price variable fixed",
  returns_of: "prices", average_return: "returns", yearly_return: "returns a_year", volatility: "returns a_year spread", tracking_error: "returns benchmark a_year spread",
  downside_risk: "returns target a_year", sharpe: "returns risk_free a_year split spread", sortino: "returns risk_free a_year split", correlation: "a b",
  market_risk: "returns market risk_free a_year split", drawdown: "values", least_risk: "volatility_a volatility_b correlation", concentration: "amounts",
  diluted_share: "percent sold", runway: "cash income costs income_growth cost_growth ~round", burn_multiple: "burned new_yearly_revenue",
  acquisition_cost: "spent customers ~round", lifetime_value: "revenue margin_percent churn_percent ~round", value_to_cost: "lifetime_value acquisition_cost",
  cost_back: "acquisition_cost revenue margin_percent", revenue_kept: "start_revenue more less lost", monthly_growth: "before now months", rule_of_40: "growth_percent margin_percent",
  option_risks: "kind spot strike years percent dividend volatility", implied_volatility: "kind spot strike years price percent dividend", parity: "call put_price spot strike years percent dividend",
  at_the_end: "kind strike paid later", continuous_rate: "percent", exp: "x", ln: "x", normal: "x", number: "text", amount: "x code", rounded_amount: "x code",
  salary_after_standard: "year salary regime", land_tax: "sold_for cost_of_sale bought_for improvements index_then index_now", share_cost_2018: "bought_for price_2018 sold_for",
};
// The proof library knows some of them by another word.
const KIND = { plan_until_paid: "until_paid", compound_interest: "compound", simple_interest: "simple", adds_up_named: "named" };
const LINE = {
  prepay: (v) => [...at(v, "loan percent months payment extra after"), R(v.round)],
  simple: (v) => [...at(v, "amount percent from to rule"), R(v.round), v.matures ?? ""],
  year_fraction: (v) => [...at(v, "from to rule"), v.matures ?? ""],
  broken_interest: (v) => [...at(v, "loan percent from to rule"), R(v.round), v.matures ?? ""],
  late_charge: (v) => [...at(v, "overdue loan_percent from to percent least most tax_percent rule"), R(v.round), v.matures ?? ""],
  prepay_between: (v) => [...at(v, "owed percent last_due on next_due extra rule"), R(v.round), v.matures ?? ""],
  close_on: (v) => [...at(v, "owed percent last_due on rule"), R(v.round), v.matures ?? ""],
  due_dates: (v) => at(v, "first every count day"),
  plan_dates: (v) => [v.loan, v.percent, v.payment, terms(v), R(v.round), places(v.round)],
  plan_dates_early: (v) => [v.loan, v.percent, v.payment, terms(v), amountsAt(v.early), R(v.round), places(v.round)],
  plan_dates_explain: (v) => [v.loan, v.percent, v.payment, terms(v), R(v.round), v.number, amountsAt(v.early)],
  xnpv: (v) => [v.percent, amountsAt(v.flows), R(v.round)],
  xirr: (v) => [amountsAt(v.flows)],
  rising_savings: (v) => [...at(v, "start_amount payment rise_percent percent every years when split"), R(v.round), places(v.round)],
  accrued_interest: (v) => [bond(v), v.settle],
  bond_price: (v) => [bond(v), v.settle, v.percent, R(v.round)],
  bond_yield: (v) => [bond(v), v.settle, v.clean],
  bond_risk: (v) => [bond(v), v.settle, v.percent],
  straight_line: (v) => [...at(v, "cost residual life"), v.days ? `${v.days}/${v.year_days}` : "", R(v.round)],
  written_down: (v) => [...at(v, "cost residual percent life"), v.days ? `${v.days}/${v.year_days}` : "", R(v.round)],
  lease: (v) => [...lease(v), places(v.round)],
  lease_change: (v) => [...lease(v), v.after, v.new_payments, v.new_percent ? `${v.change} ${v.new_percent}` : v.change, v.new_asset_periods, places(v.round)],
  adds_up: (v) => at(v, "parts total unit"),
  named: (v) => [rows(v.parts).map(([n, x, u]) => `${n}=${x}=${u || "0"}`).join(";"), `${v.total_name}=${v.total}=${v.total_unit}`],
  return_on_equity: (v) => [v.profit, held(v.equity)], return_on_assets: (v) => [v.profit, held(v.assets)],
  return_on_capital: (v) => [v.operating_profit, held(v.capital)], return_on_invested_capital: (v) => [v.operating_profit, v.tax_percent, held(v.invested)],
  turnover: (v) => [v.revenue, held(v.held)], inventory_days: (v) => [held(v.inventory), v.cost_of_sales, v.days],
  receivable_days: (v) => [held(v.receivables), v.revenue, v.days], payable_days: (v) => [held(v.payables), v.purchases, v.days],
  weighted_shares: (v) => [v.at_start, amountsAt(v.changes), v.from, v.to],
  dupont: (v) => [v.profit, v.revenue, held(v.assets), held(v.equity)],
  dupont_five: (v) => [v.profit, v.before_tax, v.operating_profit, v.revenue, held(v.assets), held(v.equity)],
  read_company: company, explain_company: (v) => [...company(v), v.ratio],
  dcf: (v) => [v.flows, v.percent, ending(v), timing(v), claims(v), R(v.round)],
  implied_growth: (v) => [v.flows, v.percent, v.enterprise, timing(v)],
  sensitivity: (v) => [v.flows, v.rates, ending(v, true), v.endings, timing(v), claims(v), R(v.round)],
  peers: (v) => [v.what, v.peers, v.metric],
  time_weighted: (v) => [rows(v.stretches).map((r) => r.join(">")).join(" ")],
  portfolio: (v) => [v.holdings, v.correlations],
  rebalance: (v) => { const r = rows(v.holdings); return [r.map((x) => x[0]).join(";"), r.map((x) => x[1]).join(" "), r.map((x) => x[2]).join(" "), v.new_money, R(v.round)]; },
  cap_table: (v) => [v.holders],
  funding_round: (v) => [v.holders, rows(v.convertibles).map(([n, a, c, d, b]) => [n, a, c ?? "", d ?? "", b || "post"].join("=")).join(";"), v.pre_money, v.investment, v.investor, v.pool === undefined ? "" : `${v.pool_name}=${v.pool}`, R(v.round_shares)],
  exit_payout: (v) => [v.amount, v.common, rows(v.preferred).map(([n, s, i, t, k, c]) => [n, s, i, t || "1", k === "capped" ? `capped:${c}` : k || "plain"].join("=")).join(";"), R(v.round)],
  option_price: (v) => [...contract(v), R(v.round)],
  option_tree: (v) => [...contract(v), v.early, v.count, R(v.round)],
  gst: (v) => [...at(v, "value percent place"), R(v.round)],
  gst_inside: (v) => [...at(v, "total percent place"), R(v.round)],
  gst_bill: (v) => [v.lines, v.place, R(v.round), R(v.last)],
  epf_limit: (v) => [v.on],
  epf_month: (v) => [v.wage, v.limit, v.paid_on === "full_wage" ? "yes" : "no", v.pension_member],
  epf_year: (v) => at(v, "opening paid percent"),
  ppf_year: (v) => [v.opening, amountsAt(v.deposits), v.first_year, v.percent],
  ppf_plan: (v) => at(v, "yearly years percent"),
  income_tax: (v) => [v.year, v.age, v.resident, ...incomes(v, ""), v.regime],
  both_regimes: (v) => [v.year, v.age, v.resident, ...incomes(v, ""), ...incomes(v, "old_")],
  slab_tax: (v) => [v.income, v.slabs],
};

// A report is long and has `|` in it: the proof library takes it with its length.
const reports = {};
for (const name of ["check_report", "check_report_own", "report_sum"]) {
  reports[name] = (v) => {
    const tail = name === "check_report_own" ? v.sums : v.links;
    const head = `I|${name}|${Buffer.byteLength(v.report)}|` + (name === "report_sum" ? `${v.number}|` : "");
    return head + v.report + tail;
  };
}
function generateReport(f) {
  const v = { ...f.example };
  v.report = v.report.replace(/>(120|80|200)</g, (_, x) => `>${chance(0.6) ? x : whole(-100, 400)}<`);
  if (f.name === "check_report_own") v.sums = one(["Assets = Cash + Stock", "Assets = 2 x Cash - Stock", "Cash = Assets - Stock", "Assets = Nothing", "what"]);
  if (f.name === "report_sum") v.number = String(whole(0, 2));
  return v;
}

const withDefaults = (f, v) => {
  const all = { ...v };
  for (const i of f.inputs) if (all[i.name] === undefined && i.default !== undefined) all[i.name] = i.default;
  return all;
};

// ---- what must be the same ----
function differences(mine, theirs, v) {
  if (theirs.error !== undefined || !mine.ok) {
    // The tool names the input before a number or date that it cannot read.
    const words = mine.input === undefined ? [mine.error] : [mine.error, mine.error.replace(`${mine.input}: `, "")];
    return theirs.error !== undefined && !mine.ok && words.includes(theirs.error) ? null : { mine: mine.error ?? "(no refusal)", theirs: theirs.error ?? "(no refusal)" };
  }
  const bad = [];
  const same = (what, a, b) => { if (!isDeepStrictEqual(a, b)) bad.push({ what, mine: a, theirs: b }); };
  const two = places(v.round ?? "2") === "2";
  if (theirs.json !== undefined) same("json", mine.answer, theirs.json);
  if (theirs.years !== undefined) { same("table", mine.text, theirs.table); same("text", mine.steps, theirs.text); } // a lease
  else if (theirs.rows !== undefined) { if (two) same("table", mine.text, theirs.table); same("steps", mine.steps, theirs.text); } // a schedule
  else if (theirs.csv !== undefined) { if (two) same("table", mine.text, theirs.text); } // a plan
  else if (theirs.table !== undefined) { if (two) same("table", mine.text, theirs.table); same("steps", mine.steps, theirs.text); } // a runway
  else if (theirs.worked !== undefined) {
    if (mine.steps !== null) { same("steps", mine.steps, theirs.worked); if (v.round === undefined || two) same("text", mine.text, theirs.text); } else same("worked", mine.text, theirs.worked);
  } else if (theirs.text !== undefined) same("text", mine.text, theirs.text);
  if (theirs.dates !== undefined || theirs.values !== undefined) same("answer", mine.answer, theirs);
  if (theirs.json === undefined && theirs.value !== undefined && theirs.dates === undefined && theirs.total === undefined) same("value", mine.value, theirs.value);
  if (theirs.json === undefined && theirs.text === undefined && theirs.dates === undefined && theirs.values === undefined && theirs.value === undefined) bad.push({ what: "nothing to compare", theirs });
  return bad.length ? bad : null;
}

let compared = 0, refused = 0, wrong = 0, spoiled = 0, answers = 0;
const covered = [], notCovered = [], neverWorked = [];
for (const f of catalog) {
  if (ONLY && f.name !== ONLY) continue;
  const kind = KIND[f.name] ?? f.name;
  const line = reports[f.name] ?? LINE[kind] ?? (ORDER[kind] && ((v) => ORDER[kind].split(" ").map((n) => (n[0] === "~" ? R(v[n.slice(1)]) : v[n] ?? ""))));
  if (!line) { notCovered.push(f.name); continue; }
  let worked = 0;
  for (let i = 0; i < CASES; i++) {
    let v;
    if (reports[f.name]) v = generateReport(f);
    else {
      v = generate(f);
      const full = withDefaults(f, v);
      fix[FIXES[f.name]]?.(full);
      // Keep left out what was left out, unless the values that belong together put it in.
      for (const key of Object.keys(v)) if (full[key] === undefined) delete v[key];
      for (const key of Object.keys(full)) {
        const input = f.inputs.find((x) => x.name === key);
        if (v[key] !== undefined || input?.default !== full[key]) v[key] = full[key];
      }
    }
    const request = JSON.stringify({ do: f.name, with: v, style: "indian" });
    const full = withDefaults(f, v);
    const words = reports[f.name] ? line(full) : ["I", kind, ...line(full).map((x) => x ?? "")].join("|");
    let mine, theirs;
    try {
      mine = JSON.parse(tool(request));
      theirs = JSON.parse(proof(words));
    } catch (e) {
      console.log(`CRASH ${f.name}: ${e.message}\n  ${request}\n  ${words}`);
      process.exit(1);
    }
    answers++;
    const spoil = SPOIL && answers % 50 === 0;
    if (spoil) {
      spoiled++;
      if (mine.ok) mine = { ...mine, text: mine.text + "x", answer: { ...mine.answer, spoiled: true }, value: `${mine.value}1`, steps: mine.steps === null ? null : mine.steps + "x" };
      else mine = { ...mine, error: mine.error + "x" };
    }
    const bad = differences(mine, theirs, full);
    compared++;
    if (mine.ok) worked++; else refused++;
    if (bad) {
      wrong++;
      if (!SPOIL && wrong <= 15) console.log(`DIFFERENT ${f.name}\n  ${request}\n  ${words}\n  ${JSON.stringify(bad).slice(0, 500)}`);
    }
  }
  covered.push(f.name);
  if (!worked) neverWorked.push(f.name);
}

console.log(`${covered.length} functions compared, ${compared} cases (${compared - refused} answered, ${refused} refused by both), ${wrong} different`);
if (notCovered.length) console.log(`not in the proof library or not compared: ${notCovered.join(", ")}`);
if (neverWorked.length) console.log(`never answered, only refusals: ${neverWorked.join(", ")}`);
if (SPOIL) { console.log(`${spoiled} answers were spoiled on purpose`); process.exit(wrong >= spoiled && spoiled > 0 ? 0 : 1); }
process.exit(wrong ? 1 : 0);
