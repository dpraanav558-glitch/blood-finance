// Claim: shares and debentures in the books are right (IAS 32, IAS 33, IFRS 2, and the usual rules of company laws): issue,
// bonus, rights, buyback, redemption, forfeiture, underwriting, shares for work, and earnings per share of earlier years.
//
// How the right values are worked out, with exact fractions, from the descriptions and the standards alone:
//   journals       every event is written as entries of an account book, debit above 0 and credit below 0. Each entry must
//                  give 0, and the numbers asked for are balances of accounts.
//   shares paid    share by share: what each group of holders paid.
//   after an issue the worth of all shares is the same before and after, apart from the new money. From that come the price,
//                  the right, and the factor of IAS 33. Two different routes for a right must meet.
//   underwriting   what each one takes is the larger one of 0 and (1 - w) x underwritten - own applications. w is the one
//                  number with which all together take what is missing; it is found by sorting, not by sharing again and again.
//
//   node proof/equity.mjs             the same cases for everybody
//   node proof/equity.mjs 7           other cases
//   node proof/equity.mjs --spoil     changes every 50th reply, and must find all of these
import { Q, sum } from "./kit.mjs";
import { books, ZERO, rows, names } from "./posting.mjs";

const t = books("equity"), { way, money, some } = t, TINY = Q("0.000000000001");

/** An account book. Each posting must balance. */
function ledger() {
  const all = new Map();
  return {
    post(entries) {
      if (sum(Object.values(entries)).sign !== 0) throw new Error(`an entry in this file does not balance: ${Object.entries(entries).map(([k, v]) => `${k} ${v}`).join(", ")}`);
      for (const [name, x] of Object.entries(entries)) all.set(name, (all.get(name) ?? ZERO).add(x));
    },
    /** What stands on the credit side. */
    credit: (name) => (all.get(name) ?? ZERO).neg(),
    debit: (name) => all.get(name) ?? ZERO,
  };
}

// Earnings per share of earlier years (IAS 33) -------------------------------------------------------------------------
// IAS 33, illustrative examples: 3 (a bonus issue of 2 for 1: 180 / 600 becomes 0.10 with 1,800 shares) and 4 (rights)
t.check("restated_earnings_per_share", { years: "20X0=180=200", event: "bonus", new: 2, held: 1 }, { value: Q("0.30"), exact: true });
t.check("restated_earnings_per_share", { years: "20X0=1100=500", event: "rights", new: 1, held: 5, price: 5, market: 11 }, { value: Q("2.00"), exact: true, steps: { "price after the issue": Q(10), factor: Q("1.1") }, cells: { "Years / 20X0 / earnings per share before": Q("2.20") } });
for (let i = 0; i < 200; i++) {
  const event = t.one(["bonus", "split", "rights"]), held = t.one([1, t.pick(1, 20), t.pick(1, 20)]), fresh = t.pick(1, 20), price = event === "rights" ? (t.chance(8) ? "0" : t.decimal(1, 500, 2)) : undefined, market = event === "rights" ? Q(price).mul(t.pick(1001, 4000)).div(1000).add("0.01").round(2, "up").text(2) : undefined, w = way();
  const years = Array.from({ length: t.pick(1, 6) }, (_, k) => ({ name: String(2020 + k), profit: Q(money(0, 5000000)).mul(t.chance(15) ? -1 : 1).text(2), shares: String(t.pick(1, t.one([100, 1000000]))) })), cells = {};
  // So many shares stand now for one of before. For rights: as many as one share with its right could buy at the price after it.
  const after = event === "rights" ? Q(held).mul(market).add(Q(fresh).mul(price)).div(held + fresh) : null, factor = event === "bonus" ? Q(1).add(Q(fresh).div(held)) : event === "split" ? Q(fresh).div(held) : Q(market).div(after);
  for (const y of years) { cells[`Years / ${y.name} / earnings per share before`] = w.r(Q(y.profit).div(y.shares)); cells[`Years / ${y.name} / earnings per share restated`] = w.r(Q(y.profit).div(factor).div(y.shares)); }
  const last = years.at(-1), reply = t.check("restated_earnings_per_share", { years: rows(years.map((y) => [y.name, y.profit, y.shares])), event, new: fresh, held, price, market, round: w.round }, { value: w.r(Q(last.profit).div(Q(last.shares).mul(factor))), exact: w.exact, cells });
  // The profit is the same before and after: earnings per share x shares
  if (reply && !w.exact) { const row = reply.answer.tables[0].rows.at(-1); t.holds("restated_earnings_per_share", { event }, Q(row[3]).mul(row[2]).sub(Q(row[5]).mul(row[4])).abs().cmp(Q(last.profit).abs().div(1000000000).add("0.000001")) <= 0, `${row[3]} x ${row[2]} is not ${row[5]} x ${row[4]}`); }
}
t.refuses("restated_earnings_per_share", { years: "A=100=50", event: "rights", new: 1, held: 10, price: 5, market: 5 }, /market/);
t.refuses("restated_earnings_per_share", { years: "A=100=50", event: "rights", new: 1, held: 10 }, /price|market/);
t.refuses("restated_earnings_per_share", { years: "A=100=0", event: "bonus", new: 1, held: 10 });
t.refuses("restated_earnings_per_share", { years: "A=100=5", event: "bonus", new: 0, held: 10 });

// Issue of shares -----------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const shares = t.pick(1, t.one([100, 1000000])), face = t.one(["10", "1", "100", t.decimal(0.5, 50, 2)]), price = t.chance(30) ? face : Q(face).mul(t.pick(1000, 5000)).div(1000).round(2, "up").text(2), book = ledger(), steps = [], cells = {};
  if (t.chance(70)) {
    let capital = Q(face), premium = Q(price).sub(face);
    for (const name of ["Application", "Allotment", "First call", "Second call", "Last call"].slice(0, t.pick(1, 5))) {
      const c = t.chance(40) ? capital : Q(some(capital)), p = t.chance(50) ? premium : t.chance(40) ? ZERO : Q(some(premium)), unpaid = t.chance(30) ? t.pick(0, shares) : 0;
      if (c.add(p).sign === 0) continue;
      capital = capital.sub(c); premium = premium.sub(p); steps.push({ name, amount: c.add(p), premium: p, unpaid });
    }
  }
  const costs = t.chance(40) ? some(Q(price).mul(shares), 0, 100) : undefined;
  for (const x of steps.length ? steps : [{ amount: Q(price), premium: Q(price).sub(face), unpaid: 0 }]) {
    const paid = x.amount.mul(shares - x.unpaid), open = x.amount.mul(x.unpaid), p = x.premium.mul(shares), c = x.amount.sub(x.premium).mul(shares);
    book.post({ bank: paid, arrears: open, capital: c.neg(), premium: p.neg() });
    if (x.name) Object.assign(cells, { [`Steps / ${x.name} / asked`]: x.amount.mul(shares), [`Steps / ${x.name} / not paid`]: open, [`Steps / ${x.name} / received`]: paid, [`Steps / ${x.name} / share capital`]: c, [`Steps / ${x.name} / share premium`]: p });
  }
  book.post({ premium: Q(costs ?? 0), bank: Q(costs ?? 0).neg() });
  t.check("share_issue", { shares, face, price, steps: steps.length ? rows(steps.map((x) => [x.name, x.amount, x.premium.sign ? x.premium : "", x.unpaid || ""])) : undefined, costs }, { value: book.debit("bank"), exact: true, cells,
    steps: { "share capital": book.credit("capital"), "share premium": book.credit("premium").max(0), ...(steps.length ? { arrears: book.debit("arrears") } : {}), // Costs above the premium come off other reserves, so equity has them all.
      equity: book.credit("capital").add(book.credit("premium")).sub(book.debit("arrears")) } });
}
t.refuses("share_issue", { shares: 100, face: 10, price: 9 }, /face/);
t.refuses("share_issue", { shares: 100, face: 10, price: 12, steps: "A=5;B=8" }, /price|steps/);
t.refuses("share_issue", { shares: 100, face: 10, price: 15, steps: "A=12=1" });
t.refuses("share_issue", { shares: 100, face: 10, price: 12, steps: "A=5=6" }, /premium/);
t.refuses("share_issue", { shares: 100, face: 10, price: 12, steps: "A=5=1=101" });
t.refuses("share_issue", { shares: 0, face: 10, price: 12 });

// Buyback -------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 180; i++) {
  const shares = t.pick(1, 20000), face = t.one(["10", "1", "5", t.decimal(0.5, 50, 2)]), price = t.chance(8) ? face : Q(face).mul(t.pick(900, 9000)).div(1000).round(2, "up").text(2), model = t.one(["cancelled", "cancelled", "kept"]), cash0 = Q(price).mul(shares), costs = t.chance(40) ? some(cash0, 0, 100) : undefined, cash = cash0.add(costs ?? 0);
  if (model === "kept") { t.check("share_buyback_books", { shares, price, face, way: model, costs }, { value: cash, exact: true, steps: { "treasury shares": cash } }); continue; }
  const capital = Q(face).mul(shares), above = cash.sub(capital), premium = t.chance(70) ? some(cash, 0, 900) : undefined, reserve = t.chance(50) ? "yes" : t.one([undefined, "no"]), fromPremium = above.min(premium ?? 0).max(0), rest = above.sub(fromPremium), moved = reserve === "yes" ? capital : ZERO, need = rest.max(0).add(moved); // below the face value the difference is a capital reserve of its own
  const reserves = t.chance(15) ? need : need.add(some(cash, 0, 900)), book = ledger(), inputs = { shares, price, face, way: model, costs, premium, reserves, reserve };
  book.post({ bank: reserves.add(premium ?? 0).add(capital), reserves: reserves.neg(), premium: Q(premium ?? 0).neg(), capital: capital.neg() });
  book.post({ capital, premium: fromPremium, reserves: rest.max(0), capitalReserve: rest.min(0), bank: cash.neg() });
  book.post({ reserves: moved, protected: moved.neg() });
  t.check("share_buyback_books", inputs, { value: cash, exact: true, steps: { "capital falls by": capital, "from the share premium": fromPremium, "from other reserves": rest, "other reserves left": book.credit("reserves"), ...(moved.sign ? { "into the redemption reserve": book.credit("protected") } : {}) } });
  if (need.sign > 0) t.refuses("share_buyback_books", { ...inputs, reserves: need.sub("0.01") }, /reserves/);
}
t.refuses("share_buyback_books", { shares: 0, price: 5, face: 10, way: "kept" });
t.refuses("share_buyback_books", { shares: 5, price: 0, face: 10, way: "kept" });

// Bonus issue and rights issue ----------------------------------------------------------------------------------------
for (let i = 0; i < 160; i++) {
  const held = t.pick(1, 20), fresh = t.pick(1, 10), shares = t.pick(held, t.one([1000, 5000000])), face = t.one(["10", "1", "2.5"]), given = Math.floor((shares * fresh) / held), need = Q(face).mul(given), w = way(), cells = {};
  const list = names(t.pick(1, 5)).map((name) => ({ name, amount: t.chance(15) ? ZERO : Q(some(need, 0, 900)) }));
  const short = need.sub(sum(list.map((x) => x.amount))); if (short.sign > 0) list.push({ name: "Free reserves", amount: short.add(t.chance(20) ? 0 : some(need, 0, 900)) });
  let open = need; for (const x of list) { const used = open.min(x.amount); open = open.sub(used); cells[`Reserves / ${x.name} / used`] = used; cells[`Reserves / ${x.name} / after`] = x.amount.sub(used); }
  const market = t.chance(60) ? money(1, 3000) : undefined, reply = t.check("bonus_issue", { shares, new: fresh, held, face, reserves: rows(list.map((x) => [x.name, x.amount])), market, round: w.round }, { value: need, exact: true, cells, steps: { "new shares": Q(given) } });
  if (reply && market) { const x = reply.answer.steps.find((s) => s.name === "price after the issue"); t.holds("bonus_issue", { shares, market }, x && Q(x.value).sub(w.r(Q(market).mul(shares).div(shares + given))).abs().lt(TINY), `the price after the issue is ${x?.value}`); }
  if (need.gt(1)) t.refuses("bonus_issue", { shares, new: fresh, held, face, reserves: `All=${need.sub("0.01")}` }, /reserves/);
}
t.refuses("bonus_issue", { shares: 10, new: 1, held: 11, face: 10, reserves: "A=100" });
t.refuses("bonus_issue", { shares: 10, new: 0, held: 1, face: 10, reserves: "A=100" });
t.check("rights_issue", { held: 5, new: 1, price: 5, market: 11 }, { value: Q(10), exact: true, steps: { "right of one held share": Q(1), "gain on one new share": Q(5) } }); // IAS 33, example 4
for (let i = 0; i < 200; i++) {
  const held = t.pick(1, 30), fresh = t.pick(1, 20), price = t.chance(8) ? "0" : money(1, 2000), market = t.chance(8) && Q(price).sign ? price : Q(price).mul(t.pick(900, 5000)).div(1000).add(1).round(2).text(2), shares = t.chance(60) ? t.pick(1, 100000) : undefined, w = way();
  const after = Q(market).sub(Q(market).sub(price).mul(fresh).div(held + fresh)), right = Q(market).sub(after), gain = after.sub(price), can = shares === undefined ? 0 : Math.floor((shares * fresh) / held);
  if (!gain.mul(fresh).eq(right.mul(held))) throw new Error("the two routes of a right do not meet in this file");
  t.check(t.chance(20) ? "terp" : "rights_issue", { held, new: fresh, price, market, shares, round: w.round }, { value: w.r(after), exact: w.exact, steps: { "right of one held share": w.r(right), "gain on one new share": w.r(gain), ...(shares === undefined ? {} : { "new shares for the holder": Q(can), "they cost": Q(price).mul(can), "all rights when sold": w.r(right.mul(shares)) }) } });
}
t.refuses("rights_issue", { held: 0, new: 1, price: 5, market: 11 });
t.refuses("rights_issue", { held: 5, new: 1, price: -5, market: 11 });
t.refuses("rights_issue", { held: 5, new: 1, price: 5, market: 0 });

// Paying back preference shares and debentures ------------------------------------------------------------------------
for (let i = 0; i < 170; i++) {
  const amount = money(1, 2000000), reserve = t.one(["yes", "no"]), premium = t.chance(60) ? some(amount, 0, 200) : undefined, new_shares = t.chance(50) ? some(amount, 0, 1200) : undefined, share_premium = t.chance(50) ? some(amount, 0, 200) : undefined, book = ledger();
  const moved = reserve === "yes" ? Q(amount).sub(new_shares ?? 0).max(0) : ZERO, from = Q(premium ?? 0).min(share_premium ?? 0), need = moved.add(Q(premium ?? 0).sub(from)), profits = t.chance(15) ? need : need.add(some(amount, 0, 900)), inputs = { amount, profits, reserve, premium, new_shares, share_premium };
  book.post({ bank: Q(amount).add(profits).add(share_premium ?? 0), preference: Q(amount).neg(), profits: profits.neg(), premium: Q(share_premium ?? 0).neg() });
  const before = book.debit("bank");
  book.post({ preference: Q(amount), premium: from, profits: Q(premium ?? 0).sub(from), bank: Q(amount).add(premium ?? 0).neg() });
  book.post({ profits: moved, protected: moved.neg() });
  t.check("preference_redemption", inputs, { value: before.sub(book.debit("bank")), exact: true, steps: { ...(reserve === "yes" ? { "into the redemption reserve": book.credit("protected") } : {}), "profits left": book.credit("profits") } });
  if (need.sign > 0) t.refuses("preference_redemption", { ...inputs, profits: need.sub("0.01") }, /profits/);
}
t.refuses("preference_redemption", { amount: 0, profits: 5, reserve: "no" });
t.refuses("preference_redemption", { amount: 10, profits: -5, reserve: "no" });
for (let i = 0; i < 170; i++) {
  const face = money(1, 2000000), paid = some(face, 800, 1200), book_value = t.chance(60) ? some(face, 900, 1100) : undefined, reserve_percent = t.chance(65) ? t.one(["10", "25", "100", t.decimal(0, 100, 2)]) : undefined, w = way(), need = w.r(Q(face).percent(reserve_percent ?? 0)), there = reserve_percent && t.chance(60) ? some(face, 0, 300) : undefined, move = need.sub(there ?? 0).max(0), profits = reserve_percent ? move.add(t.chance(20) ? 0 : some(face, 0, 500)).round(2, "up") : undefined;
  const inputs = { face, paid, book_value, reserve_percent, reserve_there: there, profits, round: w.round }, asks = reserve_percent && Q(reserve_percent).sign;
  t.check("debenture_redemption", inputs, { value: Q(book_value ?? face).sub(paid), exact: true, steps: asks ? { "reserve needed": need, "still to be moved into it": move, "profits left": profits.sub(move), "reserve that goes back after it": move.add(there ?? 0) } : {} });
  if (asks && move.gt(1)) t.refuses("debenture_redemption", { ...inputs, profits: move.sub("0.02").round(2, "down") }, /profits/);
}
t.refuses("debenture_redemption", { face: 0, paid: 5 });
t.refuses("debenture_redemption", { face: 10, paid: -5 });
t.refuses("debenture_redemption", { face: 10, paid: 5, reserve_percent: 101 });

// Shares taken back and sold again ------------------------------------------------------------------------------------
for (let i = 0; i < 190; i++) {
  const shares = t.pick(1, 5000), called = t.one(["10", "8", "7.5", "100", t.decimal(1, 50, 2)]), paid = t.chance(10) ? "0" : Q(called).mul(t.pick(0, 990)).div(1000).round(2, "down").text(2), reissued = t.chance(15) ? undefined : t.chance(30) ? shares : t.pick(0, shares), credited = t.chance(50) ? Q(called).mul(t.pick(1000, 1500)).div(1000).round(2, "up").text(2) : undefined;
  const full = Q(credited ?? called), least = full.sub(paid).max(0), reissue_price = reissued ? (t.chance(15) ? least.round(2, "up") : least.add(some(full, 0, 700)).round(2, "up")).text(2) : undefined, n = reissued ?? 0, book = ledger();
  book.post({ bank: Q(paid).mul(shares), arrears: Q(called).sub(paid).mul(shares), capital: Q(called).mul(shares).neg() });
  book.post({ capital: Q(called).mul(shares), arrears: Q(called).sub(paid).mul(shares).neg(), forfeited: Q(paid).mul(shares).neg() });
  // The new holder pays the new price; what is missing to the credited amount comes from what the old one had paid.
  const got = Q(reissue_price ?? 0).mul(n), capital = full.mul(n), lack = capital.sub(got);
  book.post({ bank: got, forfeited: lack.max(0), premium: lack.min(0), capital: capital.neg() });
  const reserve = Q(paid).mul(n).sub(lack.max(0));
  book.post({ forfeited: reserve, capitalReserve: reserve.neg() });
  t.check("share_forfeiture", { shares, called, paid, reissued, reissue_price, credited }, { value: book.credit("capitalReserve"), exact: true, steps: { "capital falls by": Q(called).mul(shares), "arrears gone": Q(called).sub(paid).mul(shares), "forfeited shares": Q(paid).mul(shares), ...(n ? { "cash from the new sale": got, "capital rises by": capital, "share premium": book.credit("premium"), "forfeited shares left": book.credit("forfeited") } : {}) } });
  if (!book.credit("forfeited").eq(Q(paid).mul(shares - n))) throw new Error("the forfeited shares in this file are wrong");
}
t.refuses("share_forfeiture", { shares: 10, called: 10, paid: 6, reissued: 10, reissue_price: "3.99" }, /price|discount/);
t.refuses("share_forfeiture", { shares: 10, called: 8, paid: 8 });
t.refuses("share_forfeiture", { shares: 10, called: 8, paid: 5, reissued: 11, reissue_price: 8 });

// Underwriting --------------------------------------------------------------------------------------------------------
/** What each one takes, not in whole shares: max(0, (1 - w) x underwritten - own), all together `missing`. */
function takes(list, missing) {
  if (missing <= 0) return list.map(() => ZERO);
  // With less and less relief from w = 1 downwards, those with the smallest own part of theirs come in first.
  const order = [...list].map((u) => ({ ...u, at: Q(u.own).div(u.shares) })).sort((a, b) => a.at.cmp(b.at));
  let base = 0, own = 0;
  for (let k = 0; k < order.length; k++) {
    base += order[k].shares; own += order[k].own;
    const keep = Q(missing + own).div(base); // 1 - w
    if (k + 1 === order.length || keep.cmp(order[k + 1].at) <= 0) return list.map((u) => keep.mul(u.shares).sub(u.own).max(0));
  }
  return [];
}
// A textbook case: 100,000 shares, A 60%, B 25%, C 15%, marked 20,000, 14,000 and 6,000 of 80,000
t.check("underwriting", { shares: 100000, underwriters: "A=60000=20000;B=25000=14000;C=15000=6000", applied: 80000 }, { value: Q(20000), exact: true, cells: { "Underwriters / A / to take": Q(16000), "Underwriters / B / to take": Q(1000), "Underwriters / C / to take": Q(3000) } });
for (let i = 0; i < 220; i++) {
  const unit = t.one([1, 1, 100, 1000]), list = names(t.pick(1, 7)).map((name) => { const shares = t.pick(1, 300) * unit; return { name, shares, marked: t.chance(20) ? 0 : t.pick(0, Math.floor(shares * (t.chance(20) ? 1.5 : 0.9))), firm: t.chance(60) ? 0 : t.pick(0, Math.floor(shares * 0.3)) }; });
  const shares = list.reduce((a, u) => a + u.shares, 0), marks = list.reduce((a, u) => a + u.marked, 0), firmAll = list.reduce((a, u) => a + u.firm, 0), applied = marks + t.pick(0, Math.floor(shares * 0.7)), firm = t.one([undefined, "marked", "unmarked"]), price = t.chance(70) ? money(1, 500) : undefined, commission_percent = price && t.chance(80) ? t.decimal(0, 10, 2) : undefined, w = way();
  const missing = Math.max(0, shares - applied - firmAll), right = takes(list.map((u) => ({ shares: u.shares, own: u.marked + (firm === "unmarked" ? 0 : u.firm) })), missing), cells = {};
  if (!sum(right).eq(missing)) throw new Error("the underwriting in this file is wrong");
  for (const u of list) cells[`Underwriters / ${u.name} / commission`] = w.r(Q(u.shares).mul(price ?? 0).percent(commission_percent ?? 0));
  t.check("underwriting", { shares, underwriters: rows(list.map((u) => [u.name, u.shares, u.marked || "", u.firm || ""])), applied, firm, price, commission_percent, round: w.round }, { value: Q(missing), exact: true, ...(commission_percent && w.exact ? { cells } : {}), ...(w.exact ? {} : { exact: false, cells }),
    test: (r) => {
      const { columns, rows: table } = r.answer.tables[0], at = columns.indexOf("to take"), with_ = columns.indexOf("with firm shares");
      let all = ZERO;
      for (const [k, u] of list.entries()) {
        const x = Q(table[k][at]); all = all.add(x);
        if (x.bottom !== 1n || x.sign < 0) return `${u.name} takes ${x}`;
        if (x.sub(right[k]).abs().gt(list.length + 1)) return `${u.name} takes ${x}, not about ${right[k].text(2)}`;
        if (!Q(table[k][with_]).eq(x.add(u.firm))) return `${u.name}: the firm shares are not in ${table[k][with_]}`;
      }
      return all.eq(missing) ? "" : `all together take ${all}, not ${missing}`;
    } });
}
t.refuses("underwriting", { shares: 100, underwriters: "A=60=70;B=40", applied: 60 });
t.refuses("underwriting", { shares: 100, underwriters: "A=60;B=30", applied: 50 }, /100/);
t.refuses("underwriting", { shares: 100, underwriters: "A=60;B=40", applied: -1 });

// Shares for work (IFRS 2) --------------------------------------------------------------------------------------------
for (let i = 0; i < 170; i++) {
  const shares = t.one([t.pick(1, 100), t.pick(1, 200) * 100]), face = t.one(["10", "1", "5"]), value = Q(face).mul(t.pick(1000, 20000)).div(1000).round(2).text(2), price = t.chance(50) ? undefined : t.chance(10) ? value : some(value), years = t.one([undefined, 0, t.pick(1, 6), t.pick(1, 50)]), leave_percent = t.chance(50) ? t.one(["10", "0", "50", t.decimal(0, 99, 2)]) : undefined, w = way(), book = ledger(), cells = {};
  const stay = Q(shares).mul(Q(100).sub(leave_percent ?? 0)).div(100), work = stay.mul(Q(value).sub(price ?? 0)), cost = w.r(work);
  book.post({ bank: stay.mul(price ?? 0), work, capital: stay.mul(face).neg(), premium: stay.mul(Q(value).sub(face)).neg() });
  for (let y = 1, before = ZERO; y <= (years ?? 0); y++) { const until = y === years ? cost : w.r(cost.mul(y).div(years)); cells[`Years / ${y} / all cost until then`] = until; cells[`Years / ${y} / cost of the year`] = until.sub(before); before = until; }
  t.check("sweat_equity", { shares, value, face, price, years, leave_percent, round: w.round }, { value: cost, exact: w.exact, cells, within: TINY, steps: { cash: book.debit("bank"), "share capital": book.credit("capital"), "share premium": book.credit("premium") } });
}
t.refuses("sweat_equity", { shares: 10, value: 12, face: 10, price: 13 }, /price/);
t.refuses("sweat_equity", { shares: 10, value: 12, face: 10, leave_percent: 100 });
t.refuses("sweat_equity", { shares: 0, value: 12, face: 10 });
t.end();
