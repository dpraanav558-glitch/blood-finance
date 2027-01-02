// Claim: accounts, entries, ledgers, closing, corrections, parties and balances are right to the last digit, and debits equal
// credits in every table.
//
// How the right values are worked out, with exact fractions only:
//   books        a small set of books of its own (sheets.mjs) posts every entry on its account and adds up again.
//   balances     day by day: what every day has at its end is written down, and then these days are counted.
//   matching     every payment is given out by hand, always to the oldest bill that still has something open.
//   spreading    day by day again: each day gets its part, and each month is what stands there at its end less what stood
//                there before.
//   closing      the entries that come out are posted on the books that went in, and the accounts must then be empty.
// What goes in comes out: a payment is matched or an advance, a correction closes the suspense account, and a movement that is
// left out is found again.
//
//   node proof/books.mjs             the same cases for everybody
//   node proof/books.mjs 7           other cases
//   node proof/books.mjs --spoil     changes every 50th reply, and must find all of these
import { proof, Q, sum, mean, ask, day, dayText } from "./kit.mjs";
import { ACCOUNT, Books, KINDS, ZERO, balances, differs, first, grows, line, money, num, some, table, write } from "./sheets.mjs";

const t = proof("books");
const ROWS = ["entry", "which", "account", "debit", "credit", "kind"], ENTRY = ["date", "account", "debit", "credit", "text", "entry"];
const YEAR = ["2026-04-01", "2027-03-31"];
const ROUNDS = [["2", 2, "half-up"], ["0", 0, "half-up"], ["2 half even", 2, "half-even"], ["2 half down", 2, "half-down"], ["2 down", 2, "down"], ["0 up", 0, "up"], ["3 half up", 3, "half-up"]];
/** A way of rounding: as the library is told, and as a function. Mostly the usual one, which is then left out. */
const rounding = () => { if (t.chance(40)) return { round: undefined, r: (x) => x.round(2) }; const [round, places, how] = t.one(ROUNDS); return { round, r: (x) => x.round(places, how) }; };
const byDate = (rows, at = 0) => rows.map((r, i) => [r, i]).sort((a, b) => day(a[0][at]) - day(b[0][at]) || a[1] - b[1]).map(([r]) => r);
const monthEnd = (n) => dayText(n + 1).endsWith("-01");
const monthLength = (n) => { const [y, m] = dayText(n).split("-").map(Number); return [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1]; };
const nines = (x) => x.top % 9n === 0n;
const TEXTS = [null, "Sold goods", "No. 12", "Rent for May", "gift"];
const PARTIES = ["Asha", "Ravi", "Meera & Co", "Zoë", "A. Khan", "City Stores", "B2"];

// The chart of accounts ---------------------------------------------------------------------------------------------------
for (let i = 0; i < 120; i++) {
  const b = Books.random(t, { least: 1, most: 34 }), rows = b.names().map((n) => [n, b.kind.get(n)]);
  const want = KINDS.flatMap((k, at) => b.names(k).map((n, j) => [String((at + 1) * 1000 + j + 1), n, k, grows(k) > 0 ? "debit" : "credit", at < 3 ? "balance sheet" : "profit and loss"]));
  t.check("account_list", { accounts: write(t, ["account", "kind"], rows) }, { value: Q(rows.length), exact: true, test: (r) => differs(r, "chart of accounts", ["number", "account", "kind", "grows on", "ends in"], want) });
}
const many = (n, kind) => Array.from({ length: n }, (_, i) => `A${i}=${kind}`).join(";");
t.check("account_list", { accounts: many(900, "expense") }, { value: Q(900), test: (r) => (r.answer.tables[0].rows[899][0] === "5900" ? "" : "the last number is not 5900") });
t.refuses("account_list", { accounts: many(901, "asset") }, /900/);
t.refuses("account_list", { accounts: "Cash=asset;Cash=income" }, /Cash.*twice/);
t.refuses("account_list", { accounts: "" });
t.refuses("account_list", { accounts: "Cash=money" }, /money|kind/);

// Entries -----------------------------------------------------------------------------------------------------------------
/** Random entries on these accounts that balance: groups of rows, each with a date or a number. */
function entries(names, groups, from = YEAR[0], to = YEAR[1]) {
  const out = [], used = new Set();
  for (let g = 0; g < groups; g++) {
    const numbered = t.chance(60), when = t.date(from, to);
    if (!numbered && used.has(when)) continue;
    const key = numbered ? `J${g + 1}` : when, whom = some(t, names, 2, 5), turn = t.chance(50) ? 1 : -1, rows = [];
    used.add(key);
    let rest = ZERO;
    for (const n of whom.slice(0, -1)) { const x = money(t).mul(turn); rows.push([n, x]); rest = rest.add(x); }
    rows.push([whom.at(-1), rest.neg()]);
    for (const [n, x] of rows) out.push({ key, row: [when, n, x.sign > 0 ? x : null, x.sign < 0 ? x.neg() : null, t.one(TEXTS), numbered ? key : null] });
  }
  if (t.chance(50)) out.sort(() => (t.chance(50) ? 1 : -1));
  return out;
}
/** What each entry has on both sides, in the order in which the entries come first. */
function sides(list) {
  const by = new Map();
  for (const { key, row } of list) { const s = by.get(key) ?? [ZERO, ZERO, []]; s[0] = s[0].add(row[2] ?? 0); s[1] = s[1].add(row[3] ?? 0); s[2].push(row); by.set(key, s); }
  return by;
}
for (let i = 0; i < 200; i++) {
  const list = entries(["Cash", "Sales", "Rent", "Capital", "Bank", "Customers", "Fuel"], t.pick(1, 8));
  const spoiled = t.chance(60);
  let hint = "";
  if (spoiled) {
    const at = t.pick(0, list.length - 1), r = list[at].row, side = r[2] ? 2 : 3;
    hint = t.one(["missing", "side", "digits", "anything"]);
    if (hint === "side") [r[2], r[3]] = [r[3], r[2]];
    else if (hint === "digits") { const d = r[side].text(2).replace(/\.?0+$/, "").split(""); const k = d.findIndex((c, j) => /\d/.test(c) && /\d/.test(d[j + 1] ?? "") && c !== d[j + 1]); if (k >= 0) { [d[k], d[k + 1]] = [d[k + 1], d[k]]; const x = Q(d.join("")); if (x.sign) r[side] = x; } }
    else if (hint === "anything") r[side] = money(t);
    else if (list.length > 1) list.splice(at, 1);
  }
  const by = [...sides(list)], off = by.map(([, [d, c]]) => d.sub(c));
  const rows = by.map(([k, [d, c]]) => [k, d, c, d.sub(c)]);
  rows.push(["total", sum(rows.map((r) => r[1])), sum(rows.map((r) => r[2])), sum(off)]);
  t.check("journal_entry", { entries: write(t, ENTRY, list.map((x) => x.row)) }, {
    value: sum(off.map((x) => x.abs())), exact: true,
    test: (r) => first(differs(r, "entries", ["entry", "debit", "credit", "difference"], rows), () => {
      for (let k = 0; k < by.length; k++) {
        const [key, [, , rs]] = by[k], x = off[k], note = r.answer.steps.find((s) => s.name === `entry ${key}`)?.note;
        if (note === undefined) return `there is no line for the entry ${key}`;
        if (!x.sign) { if (!/balances/.test(note)) return `the entry ${key} balances, and the note says "${note}"`; continue; }
        if (!/missing/.test(note)) return `the note of ${key} says nothing of a missing row: "${note}"`;
        const wrong = rs.some((w) => (x.sign > 0 ? w[2] : w[3])?.mul(2).eq(x.abs()));
        if (/wrong side/.test(note) !== wrong) return `the entry ${key}, off by ${x}: a row on the wrong side ${wrong ? "is possible" : "is not possible"}, and the note says "${note}"`;
        if (/digits/.test(note) !== nines(x)) return `the entry ${key}, off by ${x}: two digits ${nines(x) ? "could" : "can't"} have changed places, and the note says "${note}"`;
      }
      return "";
    }),
  });
}
t.refuses("journal_entry", { entries: "" });
t.refuses("journal_entry", { entries: "2026-04-01=Cash=-5;2026-04-01=Sales=5" }, /below 0/);
t.refuses("journal_entry", { entries: "2026-04-01=Cash=5;2026-02-30=Sales==5" }, /date/);
t.refuses("journal_entry", { entries: "2026-04-01=Cash=many" }, /debit|number/);
t.check("journal_entry", { entries: Array.from({ length: 5000 }, (_, i) => `2026-04-01=A${i}=${i % 2 ? "=1" : "1"}`).join(";") }, { value: ZERO });
t.refuses("journal_entry", { entries: Array.from({ length: 5001 }, (_, i) => `2026-04-01=A${i}=${i % 2 ? "=1" : "1"}`).join(";") }, /5000/);

// Ledger and trial balance ------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const b = Books.random(t, { least: 2, most: 14 }), accounts = write(t, ACCOUNT, b.rows(t));
  const list = entries(b.names(), t.pick(1, 15)), before = new Map(b.net);
  for (const { row } of list) b.add(row[1], (row[2] ?? ZERO).sub(row[3] ?? ZERO));
  const sorted = byDate(list.map((x) => x.row));
  t.check("ledger", { accounts, entries: write(t, ENTRY, list.map((x) => x.row)) }, {
    value: b.trial().at(-1)[2], exact: true,
    steps: { "profit so far": b.profit(), assets: b.total("asset"), "liabilities, equity and profit": b.total("liability", "equity").neg().add(b.profit()), check: ZERO },
    test: (r) => first(differs(r, "trial balance", ACCOUNT, b.trial()), () => balances(r, "trial balance"), () => {
      for (const n of b.names()) {
        const s = grows(b.kind.get(n));
        let run = before.get(n).mul(s);
        const rows = [[null, "opening balance", null, null, run]];
        for (const e of sorted) if (e[1] === n) { run = run.add((e[2] ?? ZERO).sub(e[3] ?? ZERO).mul(s)); rows.push([e[0], e[4] ?? (e[5] ? `entry ${e[5]}` : null), e[2] ?? null, e[3] ?? null, run]); }
        const why = differs(r, `account ${n}`, ["date", "text", "debit", "credit", "balance"], rows);
        if (why) return why;
      }
      return "";
    }),
  });
}
t.refuses("ledger", { accounts: "Cash=asset;Sales=income", entries: "2026-04-01=Cash=5;2026-04-01=Sales==4" }, /balance/);
t.refuses("ledger", { accounts: "Cash=asset;Sales=income", entries: "2026-04-01=Cash=5;2026-04-02=Sales==5" }, /balance/);
t.refuses("ledger", { accounts: "Cash=asset=5;Sales=income", entries: "2026-04-01=Cash=5;2026-04-01=Sales==5" }, /balance/);
t.refuses("ledger", { accounts: "Cash=asset;Sales=income", entries: "2026-04-01=Cash=5;2026-04-01=Rent==5" }, /Rent/);
t.refuses("ledger", { accounts: "Cash=asset;Sales=income;Cash=asset", entries: "2026-04-01=Cash=5;2026-04-01=Sales==5" }, /twice/);
t.refuses("ledger", { accounts: "Cash=asset=-5;Sales=income=5", entries: "2026-04-01=Cash=5;2026-04-01=Sales==5" }, /below 0/);
t.refuses("ledger", { accounts: many(501, "asset"), entries: "2026-04-01=A1=5;2026-04-01=A2==5" }, /500/);

for (let i = 0; i < 200; i++) {
  const b = Books.random(t, { least: 1, most: 20 }), fits = t.chance(50);
  if (!fits) b.add(t.one(b.names()), money(t).mul(t.one([1, -1])));
  const off = b.total(), trial = b.trial();
  t.check("trial_balance", { accounts: write(t, ACCOUNT, b.rows(t)) }, {
    value: off, exact: true, steps: { debits: trial.at(-1)[2], credits: trial.at(-1)[3] },
    test: (r) => first(differs(r, "trial balance", ACCOUNT, trial), () => {
      const words = r.steps;
      if (!off.sign) return /wrong side|digits/.test(words) ? "it agrees, and still there are numbers to look for" : "";
      if (!r.answer.steps.some((s) => num(s.value).eq(off.div(2)))) return "half of the difference is not there";
      return /digits/.test(words) !== nines(off) ? `two digits ${nines(off) ? "could" : "can't"} have changed places: ${off}` : "";
    }),
  });
}
t.refuses("trial_balance", { accounts: "Cash=asset=5;Cash=asset=5" }, /twice/);
t.refuses("trial_balance", { accounts: "" });
t.refuses("trial_balance", { accounts: "Cash=asset=5=-5" }, /below 0/);
t.refuses("trial_balance", { accounts: many(501, "asset") }, /500/);

// Day books ---------------------------------------------------------------------------------------------------------------
const BOOKS = [
  ["sale", "sales", (a, x) => [["Customers", a.add(x), null], ["Sales", null, a], ["Tax on sales", null, x]]],
  ["purchase", "purchases", (a, x) => [["Purchases", a, null], ["Tax on purchases", x, null], ["Suppliers", null, a.add(x)]]],
  ["sale_return", "sales returns", (a, x) => [["Sales returns", a, null], ["Tax on sales", x, null], ["Customers", null, a.add(x)]]],
  ["purchase_return", "purchase returns", (a, x) => [["Suppliers", a.add(x), null], ["Purchase returns", null, a], ["Tax on purchases", null, x]]],
  ["receipt", "receipts", (a) => [["Bank", a, null], ["Customers", null, a]]],
  ["payment", "payments", (a) => [["Suppliers", a, null], ["Bank", null, a]]],
];
for (let i = 0; i < 150; i++) {
  const docs = t.list(1, 30, () => { const k = t.one(BOOKS)[0]; return [t.date(...YEAR), k, t.one(PARTIES), money(t), /receipt|payment/.test(k) || t.chance(30) ? null : money(t, 5000)]; });
  let all = ZERO; const posting = [], tables = [];
  for (const [kind, name, post] of BOOKS) {
    const mine = byDate(docs.filter((d) => d[1] === kind)).map((d) => [d[0], d[2], d[3], d[4] ?? ZERO, d[3].add(d[4] ?? 0)]);
    if (!mine.length) { tables.push([name, null]); continue; }
    const s = (c) => sum(mine.map((m) => m[c]));
    tables.push([name, [...mine, ["total", null, s(2), s(3), s(4)]]]);
    posting.push(...post(s(2), s(3)).filter(([, d, c]) => (d ?? c).sign).map((p) => [name, ...p]));
    all = all.add(s(4));
  }
  posting.push(["total", null, all, all]);
  t.check("day_book", { documents: write(t, ["date", "kind", "party", "amount", "tax"], docs) }, {
    value: all, exact: true,
    test: (r) => first(differs(r, "posting", ["register", "account", "debit", "credit"], posting), () => balances(r, "posting"), ...tables.map(([n, rows]) => () => (rows ? differs(r, n, ["date", "party", "amount", "tax", "total"], rows) : table(r, n) ? `there is an empty table ${n}` : ""))),
  });
}
t.refuses("day_book", { documents: "2026-04-01=receipt=Asha=100=18" }, /tax/);
t.refuses("day_book", { documents: "2026-04-01=sale=Asha=0" }, /above 0/);
t.refuses("day_book", { documents: "2026-04-01=sale=Asha=10=-1" }, /below 0/);
t.refuses("day_book", { documents: "" });

// Balances of one account -------------------------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const side = t.one([undefined, "debit", "credit"]), s = side === "credit" ? -1 : 1, opening = money(t).mul(t.one([1, 1, -1, 0]));
  const rows = t.list(1, 25, () => { const d = t.chance(50); return [t.date("2026-04-01", "2026-04-20"), d ? money(t, 5000) : null, d ? null : money(t, 5000), t.one(TEXTS)]; });
  let run = opening; const want = [[null, "opening balance", null, null, run]];
  for (const r of byDate(rows)) { run = run.add((r[1] ?? ZERO).sub(r[2] ?? ZERO).mul(s)); want.push([r[0], r[3], r[1], r[2], run]); }
  const seen = want.map((w) => w[4]);
  t.check("running_balance", { opening, lines: write(t, ["date", "debit", "credit", "text"], rows), side }, {
    value: run, exact: true, steps: { "highest balance": seen.reduce((a, x) => a.max(x)), "lowest balance": seen.reduce((a, x) => a.min(x)) },
    test: (r) => differs(r, "balance", ["date", "text", "debit", "credit", "balance"], want),
  });
}
t.refuses("running_balance", { opening: "5", lines: "2026-04-01=-5" }, /below 0/);
t.check("running_balance", { opening: "5", lines: "" }, { value: Q(5) });
t.check("average_balance", { opening: "5", changes: "", from: "2026-04-01", to: "2026-04-30" }, { value: Q(5) });
t.refuses("running_balance", { lines: "2026-04-01=5" }, /opening/);

for (let i = 0; i < 200; i++) {
  const from = t.date("2023-12-01", "2026-06-30"), a = day(from), b = a + (t.chance(10) ? 0 : t.pick(0, t.one([20, 100, 400]))), by = t.one([undefined, "days", "month_ends", "ends"]);
  const opening = money(t, 50000).mul(t.one([1, 1, 1, -1, 0])), changes = t.list(1, 12, () => [t.pick(a, b), money(t, 20000).mul(t.one([1, -1]))]);
  const { round, r: cut } = rounding();
  const end = []; let run = opening;
  for (let d = a; d <= b; d++) { for (const [w, x] of changes) if (w === d) run = run.add(x); end.push(run); }
  const months = end.filter((_, k) => monthEnd(a + k) || a + k === b);
  const right = by === "ends" ? opening.add(run).div(2) : by === "month_ends" ? mean(months) : mean(end);
  t.check("average_balance", { opening, changes: changes.map(([w, x]) => `${dayText(w)}=${x.text()}`).join(" "), from, to: dayText(b), by, round }, {
    value: cut(right), exact: true,
    test: (r) => {
      if (by === "month_ends" || by === "ends") return "";
      const tb = table(r, "balances"); let at = a;
      for (const [f, l, n, x] of tb.rows) {
        if (day(f) !== at || day(l) - day(f) + 1 !== Number(n)) return `the days from ${f} to ${l} are ${n} days`;
        for (; at <= day(l); at++) if (!num(x).eq(end[at - a])) return `on ${dayText(at)} the balance is ${end[at - a]}, and the table has ${x}`;
      }
      return at === b + 1 ? "" : `the table ends on ${dayText(at - 1)}`;
    },
  });
}
t.refuses("average_balance", { opening: "5", changes: "2026-04-01=5", from: "2026-04-02", to: "2026-04-30" }, /2026-04-01/);
t.refuses("average_balance", { opening: "5", changes: "2026-05-01=5", from: "2026-04-02", to: "2026-04-30" }, /2026-05-01/);
t.refuses("average_balance", { opening: "5", changes: "2026-05-01=5", from: "2026-05-02", to: "2026-04-30" });

for (let i = 0; i < 150; i++) {
  const b = Books.random(t, { least: 1, most: 12, kinds: ["asset", "liability", "equity"] });
  b.add(b.names()[0], money(t).mul(t.one([1, -1, 0])));
  const own = t.chance(60), into = own ? undefined : t.one(["Owner", "Opening balance equity"]);
  if (own && b.has("Capital")) continue;
  const rows = b.names().flatMap((n) => {
    const x = b.net.get(n), k = b.kind.get(n), out = [];
    let rest = x;
    for (let p = t.pick(0, 3); p > 0; p--) { const part = money(t).mul(t.one([1, -1])); out.push(part); rest = rest.sub(part); }
    if (rest.sign) out.push(rest);
    return out.map((v) => [n, k, v.sign > 0 ? v : null, v.sign < 0 ? v.neg() : null]);
  });
  const names = [...new Set(rows.map((r) => r[0]))];
  if (!rows.length) continue;
  const want = names.map((n) => [n, b.kind.get(n), b.net.get(n).max(0), b.net.get(n).neg().max(0)]).filter((w) => w[2].sign || w[3].sign), off = b.total(); // a balance of 0 needs no row
  const all = sum(want.map((w) => w[2])).max(sum(want.map((w) => w[3])));
  if (off.sign) want.push([into ?? "Capital", "equity", off.neg().max(0), off.max(0)]);
  want.push(["total", null, all, all]);
  t.check("opening_balance", { accounts: write(t, ACCOUNT, rows), into }, {
    value: off, exact: true,
    test: (r) => first(differs(r, "opening entry", ACCOUNT, want), () => balances(r, "opening entry"), () => (off.sign && !(off.sign > 0 ? /credit/ : /debit/).test(r.answer.steps.find((s) => s.name === (into ?? "Capital"))?.note) ? "the side is not said" : "")),
  });
}
for (const k of ["income", "expense"]) t.refuses("opening_balance", { accounts: `Cash=asset=5;Sales=${k}==5` }, /Sales|income|expense/);
t.refuses("opening_balance", { accounts: "Cash=asset=-5" }, /below 0/);
t.refuses("opening_balance", { accounts: "" });
t.refuses("opening_balance", { accounts: "Cash=asset=5;Capital=equity==4" }, /Capital/);
t.refuses("opening_balance", { accounts: "Cash=asset=5;Cash=liability==4" }, /Cash/);

for (let i = 0; i < 150; i++) {
  const heads = some(t, ["Tea", "Post", "Taxi", "Paper", "Cleaning", "Gifts"], 1), rows = t.list(1, 20, () => [t.date("2026-04-01", "2026-04-30"), t.one(heads), t.chance(50) ? Q(t.pick(1, 500)) : Q(t.decimal("0.01", 500, 2)).max("0.01"), t.one(TEXTS)]);
  const spent = sum(rows.map((r) => r[2])), float = spent.add(t.chance(15) ? 0 : t.pick(0, 3000)), left = float.sub(spent);
  const counted = t.chance(40) ? undefined : t.chance(30) ? left : left.add(t.decimal(-50, 50, 2)).max(0), box = counted ?? left;
  let run = float; const book = byDate(rows).map((r) => { run = run.sub(r[2]); return [r[0], r[1], r[3], r[2], run]; });
  const entry = new Map(); for (const r of rows) entry.set(r[1], (entry.get(r[1]) ?? ZERO).add(r[2]));
  const short = left.sub(box), fill = float.sub(box), want = new Map([...entry].map(([n, x]) => [n, x]));
  if (short.sign) want.set("Cash short or over", short);
  if (fill.sign) want.set("Petty cash", fill.neg());
  t.check("petty_cash", { float, payments: write(t, ["date", "head", "amount", "text"], rows), counted }, {
    value: fill, exact: true,
    test: (r) => first(differs(r, "petty cash book", ["date", "head", "text", "paid", "left"], book), () => balances(r, "entry"), () => {
      for (const [n, d, c] of table(r, "entry").rows) if (n !== "total" && !num(d).sub(num(c)).eq(want.get(n) ?? 0)) return `the entry has ${d ?? 0} debit and ${c ?? 0} credit for ${n}, not ${want.get(n) ?? 0}`;
      for (const n of want.keys()) if (!table(r, "entry").rows.some((x) => x[0] === n)) return `the entry has no row for ${n}`;
      return "";
    }),
  });
}
t.refuses("petty_cash", { float: "0", payments: "2026-04-02=Tea=1" }, /above 0/);
t.refuses("petty_cash", { float: "100", payments: "2026-04-02=Tea=0" }, /above 0/);
t.refuses("petty_cash", { float: "100", payments: "2026-04-02=Tea=101" });
t.refuses("petty_cash", { float: "100", payments: "2026-04-02=Tea=10", counted: "-1" }, /below 0/);

// The end of a year -------------------------------------------------------------------------------------------------------
const ADJUST = {
  accrued_expense: ["expense", "Accrued expenses", "liability", 1], prepaid_expense: ["expense", "Prepaid expenses", "asset", -1],
  accrued_income: ["income", "Accrued income", "asset", -1], income_in_advance: ["income", "Income in advance", "liability", 1],
  depreciation: ["asset", "Depreciation", "expense", -1], bad_debt: ["asset", "Bad debts", "expense", -1],
  stock_left: ["expense", "Stock at the end", "asset", -1], goods_taken: ["expense", "Drawings", "equity", -1],
};
for (let i = 0; i < 200; i++) {
  const b = Books.random(t, { least: 4, most: 16 });
  const can = Object.entries(ADJUST).filter(([, [k]]) => b.names(k).length);
  if (!can.length) continue;
  const accounts = write(t, ACCOUNT, b.rows(t)), before = b.profit(), rows = [], entry = [];
  for (let n = t.pick(1, 6); n > 0; n--) {
    const [kind, [about, other, otherKind, s]] = t.one(can), x = money(t, 5000), account = t.one(b.names(about));
    rows.push([kind, account, x]);
    if (!b.has(other)) b.open(other, otherKind);
    const [d, c] = s > 0 ? [account, other] : [other, account];
    b.post(d, c, x); entry.push([d, x, null], [c, null, x]);
  }
  const all = sum(rows.map((w) => w[2])); entry.push([undefined, all, all]);
  t.check("adjusting_entries", { accounts, adjustments: write(t, ["kind", "account", "amount"], rows) }, {
    value: b.profit(), exact: true,
    test: (r) => first(differs(r, "adjusting entries", ["account", "debit", "credit"], entry), () => balances(r, "adjusting entries"), () => differs(r, "adjusted trial balance", ACCOUNT, b.trial()), () => balances(r, "adjusted trial balance"), () => (r.answer.steps.some((s) => num(/^-?[\d.,]+$/.test(s.value) ? s.value : 0).eq(before)) ? "" : `the profit before, ${before}, is not in the working`)),
  });
}
t.refuses("adjusting_entries", { accounts: "Cash=asset=5;Capital=equity==4", adjustments: "depreciation=Cash=1" }, /balance/);
t.refuses("adjusting_entries", { accounts: "Cash=asset=5;Capital=equity==5", adjustments: "depreciation=Machine=1" }, /Machine/);
t.refuses("adjusting_entries", { accounts: "Cash=asset=5;Capital=equity==5", adjustments: "depreciation=Cash=0" }, /above 0/);
t.refuses("adjusting_entries", { accounts: "Cash=asset=5;Capital=equity==5", adjustments: "wear=Cash=1" }, /wear|kind/);

for (let i = 0; i < 200; i++) {
  const b = Books.random(t, { least: 3, most: 18 });
  if (!b.has("Capital")) b.open("Capital", "equity");
  const drawings = b.has("Drawings") && t.chance(80) ? "Drawings" : undefined, accounts = write(t, ACCOUNT, b.rows(t)), profit = b.profit();
  const after = new Books(); for (const n of b.names("asset", "liability", "equity")) after.open(n, b.kind.get(n), b.net.get(n));
  after.add("Capital", profit.neg());
  if (drawings) { after.add("Capital", after.net.get(drawings)); after.net.set(drawings, ZERO); }
  t.check("closing_entries", { accounts, capital: "Capital", drawings }, {
    value: profit, exact: true,
    test: (r) => first(() => balances(r, "closing entries"), () => {
      // The entries are posted on the books, and every account of the year must be empty then.
      const books = new Books(); for (const n of b.names()) books.open(n, b.kind.get(n), b.net.get(n));
      books.open("Profit and loss", "equity");
      const tb = table(r, "closing entries"), [n, d, c] = ["account", "debit", "credit"].map((x) => tb.columns.indexOf(x));
      for (const row of tb.rows) { if (row[0] === "total") continue; if (!books.has(row[n])) return `a row for ${row[n]}`; books.add(row[n], num(row[d]).sub(num(row[c]))); }
      for (const x of [...b.names("income", "expense"), "Profit and loss", ...(drawings ? [drawings] : [])]) if (books.net.get(x).sign) return `${x} still has ${books.net.get(x)} after the entries`;
      for (const x of after.names()) if (!books.net.get(x).eq(after.net.get(x))) return `${x} has ${books.net.get(x)} after the entries, not ${after.net.get(x)}`;
      return "";
    }, () => balances(r, "trial balance after closing"), () => {
      const tb = table(r, "trial balance after closing").rows.filter((x) => x[0] !== "total"), want = after.trial().slice(0, -1);
      for (const w of want) { const g = tb.find((x) => x[0] === w[0]); if (!g ? w[2].sign || w[3].sign : !num(g[2]).eq(w[2]) || !num(g[3]).eq(w[3])) return `after closing ${w[0]} has ${g?.[2]} and ${g?.[3]}, not ${w[2]} and ${w[3]}`; }
      return tb.every((x) => after.has(x[0])) ? "" : "after closing there is an account too many";
    }),
  });
}
t.refuses("closing_entries", { accounts: "Cash=asset=5;Sales=income==4", capital: "Cash" }, /balance/);
t.refuses("closing_entries", { accounts: "Cash=asset=5;Sales=income==5", capital: "Cash" }, /Cash|equity/);
t.refuses("closing_entries", { accounts: "Cash=asset=5;Sales=income==5", capital: "Capital" }, /Capital/);
t.refuses("closing_entries", { accounts: "Cash=asset=5;Capital=equity==5", capital: "Capital", drawings: "Cash" }, /Cash|equity/);

// Errors, the bank --------------------------------------------------------------------------------------------------------
const netted = (rows) => { const m = new Map(); for (const [a, d, c] of rows) m.set(a, (m.get(a) ?? ZERO).add(d ?? 0).sub(c ?? 0)); return m; };
for (let i = 0; i < 200; i++) {
  const book = Books.random(t, { least: 4, most: 10 }), names = book.names(), kinds = t.chance(70), rows = [], want = [], errors = t.pick(1, 5);
  let suspense = ZERO, profit = ZERO;
  for (let e = 1; e <= errors; e++) {
    const amount = money(t, 9000), [d, c] = some(t, names, 2, 2), right = [[d, amount, null], [c, null, amount]];
    const other = t.one(names), less = money(t, 9000);
    const booked = t.one([[], [right[0]], [right[1]], [[c, amount, null], [d, null, amount]], [[d, less, null], [c, null, less]], [[d, less, null], [c, null, amount]], [[d, amount, null], [c, amount, null]], other === c ? [] : [[other, amount, null], [c, null, amount]]]);
    for (const [which, list] of [["booked", booked], ["right", right]]) for (const [a, x, y] of list) rows.push([`E${e}`, which, a, x, y, kinds ? book.kind.get(a) : null]);
    const fix = netted([...right, ...booked.map(([a, x, y]) => [a, y, x])]);
    for (const [a, x] of fix) if (x.sign) { want.push([`E${e}`, a, x]); if (/income|expense/.test(book.kind.get(a))) profit = profit.sub(x); }
    const rest = sum([...fix.values()]);
    if (rest.sign) want.push([`E${e}`, "Suspense", rest.neg()]);
    suspense = suspense.add(rest);
  }
  t.check("correct_errors", { rows: write(t, ["error", "which", "account", "debit", "credit", "kind"], rows) }, {
    value: suspense, exact: true,
    test: (r) => first(() => balances(r, "correcting entries"), () => {
      const tb = table(r, "correcting entries"), [e, a, d, c] = ["error", "account", "debit", "credit"].map((x) => tb.columns.indexOf(x)), left = [...want];
      if (e < 0) return `the correcting entries have no column error (${tb.columns.join(", ")})`;
      for (const row of tb.rows) {
        if (row[e] === "total") continue;
        const at = left.findIndex((w) => w[0] === row[e] && w[1] === row[a]);
        if (at < 0) return `a correcting row too many: ${row.join(" ")}`;
        if (!num(row[d]).sub(num(row[c])).eq(left[at][2]) || (num(row[d]).sign && num(row[c]).sign)) return `error ${row[e]}, ${row[a]}: ${row[d]} and ${row[c]}, not ${left[at][2]}`;
        left.splice(at, 1);
      }
      return left.length ? `no correcting row for ${left[0][0]}, ${left[0][1]}` : "";
    }, () => {
      const tb = table(r, "suspense account");
      if (!tb) return suspense.sign ? "there is no suspense account" : "";
      return balances(r, "suspense account");
    }, () => (!kinds || !profit.sign || r.answer.steps.some((s) => /profit/.test(s.name) && num(s.value).eq(profit)) ? "" : `the profit changes by ${profit}, and the working has no such line`)),
  });
}
// An error that every book has: 540 booked for 450. Two digits changed places, and the difference is 90.
t.check("correct_errors", { rows: "1=booked=Rent=540==expense;1=booked=Cash==540=asset;1=right=Rent=450==expense;1=right=Cash==450=asset" }, { value: ZERO, test: (r) => balances(r, "correcting entries") });
t.refuses("correct_errors", { rows: "" });
t.refuses("correct_errors", { rows: "1=booked=Rent=540;1=right=Rent=-5" }, /below 0/);
t.refuses("correct_errors", { rows: "1=wrong=Rent=540" }, /wrong|which/);

const BANK = { cheque_not_paid: [0, 1], deposit_not_seen: [0, -1], bank_added: [1, 0], bank_took: [-1, 0], book_error: [1, 0], bank_error: [0, -1] };
for (let i = 0; i < 200; i++) {
  // One true balance. The cash book and the bank each miss some things of it.
  const truth = money(t).mul(t.one([1, 1, 1, -1])), fits = t.chance(70), off = fits ? ZERO : Q(t.decimal(-500, 500, 2));
  let book = truth, bank = truth.add(off), should = ZERO; const items = [], plan = [];
  for (let n = t.pick(1, 10); n > 0; n--) {
    const kind = t.one(Object.keys(BANK)), x = money(t, 5000).mul(/error/.test(kind) && t.chance(50) ? -1 : 1), [inBook, inBank] = BANK[kind];
    items.push([`Item ${n}`, kind, x]);
    if (inBook) book = book.sub(x.mul(inBook)); else bank = bank.add(x.mul(inBank));
    should = should.add(x.mul(inBook + inBank)); plan.push(x.mul(inBook + inBank));
  }
  t.check("bank_reconciliation", { book_balance: book, bank_balance: bank, items: write(t, ["text", "kind", "amount"], items) }, {
    value: off, exact: true,
    test: (r) => first(() => {
      const tb = table(r, "from the cash book to the bank"), cells = tb?.rows.flatMap((x) => x.slice(1)).filter((x) => /^-?[\d.]+$/.test(x ?? "")).map(num) ?? [];
      if (!tb) return "there is no table from the cash book to the bank";
      for (const x of [book, book.add(should), ...plan]) if (!cells.some((c) => c.eq(x) || c.eq(x.neg()))) return `${x} is not in the table from the cash book to the bank`;
      return "";
    }, () => {
      const cells = (table(r, "right balance")?.rows ?? []).flat().filter((x) => /^-?[\d.]+$/.test(x ?? "")).map(num);
      return [truth, truth.add(off)].every((x) => cells.some((c) => c.eq(x))) ? "" : `the right balances ${truth} and ${truth.add(off)} are not in the table`;
    }),
  });
}
t.refuses("bank_reconciliation", { book_balance: "5", bank_balance: "5", items: "A=bank_took=-5" }, /above 0/);
t.refuses("bank_reconciliation", { book_balance: "5", bank_balance: "5", items: "A=cheque_not_paid=0" }, /above 0/);
t.refuses("bank_reconciliation", { bank_balance: "5", items: "A=bank_took=5" }, /book_balance/);

// Accounts without full books, clubs, cash ---------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const b = Books.random(t, { least: 1, most: 10, kinds: ["asset", "liability"] });
  const rows = b.names().map((n) => [n, b.kind.get(n), t.chance(10) ? null : money(t), t.chance(10) ? null : money(t)]);
  const worth = (c) => sum(rows.map((r) => (r[c] ?? ZERO).mul(grows(r[1])))), drawings = t.chance(30) ? undefined : money(t, 9000), added = t.chance(50) ? undefined : money(t, 9000);
  const profit = worth(3).add(drawings ?? 0).sub(added ?? 0).sub(worth(2)), input = { items: write(t, ["name", "kind", "start", "end"], rows), drawings, added };
  const reply = t.check("incomplete_records", input, { value: profit, exact: true, test: (r) => {
    const tb = table(r, "statement of affairs"); if (!tb) return "there is no statement of affairs";
    const cells = tb.rows.flat().filter((x) => /^-?[\d.]+$/.test(x ?? "")).map(num);
    return [worth(2), worth(3)].every((x) => cells.some((c) => c.eq(x))) ? "" : "the capital is not in the statement of affairs";
  } });
  // The same by the other way: the profit is the movement of the capital that is missing.
  if (reply && ask("roll_forward", { movements: "x=1" }).ok !== undefined) {
    const missing = ask("roll_forward", { movements: `Profit;Drawings=${(drawings ?? ZERO).neg()};New capital=${added ?? ZERO}`, opening: worth(2), closing: worth(3) });
    if (missing.error !== "not built yet") t.holds("incomplete_records", input, missing.ok && num(missing.value).eq(profit), `roll_forward finds ${missing.value ?? missing.error}, not ${profit}`);
  }
}
t.refuses("incomplete_records", { items: "Cash=asset=-5" }, /below 0/);
t.refuses("incomplete_records", { items: "" });
t.refuses("incomplete_records", { items: "Cash=asset=5", drawings: "-1" }, /below 0/);

for (let i = 0; i < 200; i++) {
  const rows = [], funds = some(t, ["Prizes", "Building", "Sports", "Library"], 0, 3), total = {};
  const add = (name, kind, x) => { rows.push([name, kind, x]); total[kind] = (total[kind] ?? ZERO).add(x); };
  for (let n = t.pick(1, 4); n > 0; n--) add(`Income ${n}`, "income", money(t));
  for (let n = t.pick(0, 4); n > 0; n--) add(`Cost ${n}`, "expense", money(t));
  for (let n = t.pick(1, 4); n > 0; n--) add(`Asset ${n}`, "asset", money(t));
  for (let n = t.pick(0, 3); n > 0; n--) add(`Debt ${n}`, "liability", money(t, 9000));
  for (let n = t.pick(0, 2); n > 0; n--) add(`Legacy ${n}`, "to_general_fund", money(t, 9000));
  const general = t.chance(40), want = [];
  let missing = ZERO, kept = ZERO;
  for (const f of funds) {
    const [a, x, y] = [t.chance(85) ? money(t) : ZERO, t.chance(70) ? money(t, 9000) : ZERO, t.chance(70) ? money(t, 30000) : ZERO], end = a.add(x).sub(y);
    if (a.sign || !(x.sign || y.sign)) add(f, "fund", a); if (x.sign) add(f, "fund_income", x); if (y.sign) add(f, "fund_expense", y);
    missing = missing.add(end.neg().max(0)); kept = kept.add(end.max(0)); want.push([f, a, x, y, end.max(0)]);
  }
  const surplus = (total.income ?? ZERO).sub(total.expense ?? 0).sub(missing), gain = surplus.add(total.to_general_fund ?? 0);
  const fits = (total.asset ?? ZERO).sub(total.liability ?? 0).sub(kept).sub(gain), off = general && t.chance(50) ? money(t, 500) : ZERO;
  if (general && fits.add(off).sign < 0) continue;
  if (general) add("General fund", "general_fund", fits.add(off));
  if (t.chance(50)) rows.sort(() => (t.chance(50) ? 1 : -1));
  t.check("non_profit_accounts", { items: write(t, ["name", "kind", "amount"], rows) }, {
    value: surplus, exact: true,
    test: (r) => first(() => {
      const tb = table(r, "funds"); if (!tb) return funds.length ? "there is no table of the funds" : "";
      for (const w of want) { const g = tb.rows.find((x) => x[0] === w[0]); if (!g) return `no row for the fund ${w[0]}`; for (const x of w.slice(1)) if (!g.slice(1).some((c) => num(c).eq(x) || num(c).eq(x.neg()))) return `the fund ${w[0]} has ${g.slice(1).join(", ")}, without ${x}`; }
      return "";
    }, () => {
      const tb = table(r, "balance sheet"), fund = tb?.rows.find((x) => x[0] === "General fund"), end = fits.add(off).add(gain);
      if (!fund || !num(fund[3]).sub(num(fund[2])).eq(end)) return `the general fund at the end is ${fund?.join(" ")} in the balance sheet, not ${end}`;
      if (!off.sign) { const why = balances(r, "balance sheet"); if (why) return why; }
      return off.sign && !r.answer.steps.some((s) => /^-?[\d.]+$/.test(s.value) && num(s.value).abs().eq(off)) ? `it does not balance by ${off}, and the working does not say it` : "";
    }, () => (table(r, "income and expenditure") ? "" : "there is no table income and expenditure")),
  });
}
t.refuses("non_profit_accounts", { items: "A=income=-5" }, /below 0/);
t.refuses("non_profit_accounts", { items: "" });
t.refuses("non_profit_accounts", { items: "A=gift=5" }, /gift|kind/);

for (let i = 0; i < 200; i++) {
  const maybe = () => (t.chance(50) ? null : money(t, 3000));
  const heads = t.list(1, 10, (n) => [`Head ${n + 1}`, t.one(["income", "expense"]), t.chance(8) ? ZERO : money(t), maybe(), maybe(), maybe(), maybe()]);
  // Cash of the year = what belongs to it + the old debts that came in - the new ones - what came before + what came too early.
  const of = (h) => h[2].sub(h[3] ?? 0).add(h[4] ?? 0).add(h[5] ?? 0).sub(h[6] ?? 0), on = (kind, c) => sum(heads.filter((h) => h[1] === kind).map((h) => h[c] ?? ZERO));
  const surplus = sum(heads.map((h) => of(h).mul(h[1] === "income" ? 1 : -1))), assets = on("income", 4).add(on("expense", 6)), debts = on("expense", 4).add(on("income", 6));
  t.check("income_from_receipts", { heads: write(t, ["name", "kind", "cash", "due_start", "due_end", "advance_start", "advance_end"], heads) }, {
    value: surplus, exact: true,
    test: (r) => first(() => {
      const tb = table(r, "income and expenditure"); if (!tb) return "there is no table income and expenditure";
      for (const h of heads) { const g = tb.rows.find((x) => x[0] === h[0]); if (!g) return `no row for ${h[0]}`; if (!num(g.at(-1)).eq(of(h))) return `${h[0]} has ${g.at(-1)}, not ${of(h)}`; }
      return "";
    }, () => { const all = r.answer.steps.filter((s) => /^-?[\d.]+$/.test(s.value)).map((s) => num(s.value)); return all.some((x) => x.eq(assets)) && all.some((x) => x.eq(debts)) ? "" : `assets ${assets} and liabilities ${debts} at the end are not both in the working`; }),
  });
}
t.refuses("income_from_receipts", { heads: "Rent=expense=-5" }, /below 0/);
t.refuses("income_from_receipts", { heads: "Rent=expense=5=-5" }, /below 0/);
t.refuses("income_from_receipts", { heads: "" });

for (let i = 0; i < 150; i++) {
  const rows = t.list(1, 8, (n) => [`Item ${n + 1}`, t.one(["asset", "liability"]), t.chance(15) ? null : money(t), t.chance(15) ? null : money(t)]);
  const received = money(t), paid = money(t), depreciation = t.chance(40) ? undefined : money(t, 9000), effect = (r) => (r[3] ?? ZERO).sub(r[2] ?? 0).mul(grows(r[1]));
  t.check("accrual_from_cash", { received, paid, balances: write(t, ["name", "kind", "start", "end"], rows), depreciation }, {
    value: received.sub(paid).add(sum(rows.map(effect))).sub(depreciation ?? 0), exact: true,
    test: (r) => { const tb = table(r, "from cash to accrual"); if (!tb) return "there is no table from cash to accrual"; for (const w of rows) { const g = tb.rows.find((x) => x[0] === w[0]); if (!g || !num(g.at(-1)).eq(effect(w))) return `${w[0]} has an effect of ${g?.at(-1)}, not ${effect(w)}`; } return ""; },
  });
}
t.refuses("accrual_from_cash", { received: "-5", paid: "0", balances: "A=asset=1=2" }, /below 0/);
t.refuses("accrual_from_cash", { received: "5", paid: "0", balances: "A=asset=1=-2" }, /below 0/);

for (let i = 0; i < 200; i++) {
  const rows = t.list(1, 10, (n) => [`Line ${n + 1}`, money(t).mul(t.one([1, -1]))]), opening = money(t).mul(t.one([1, 1, -1, 0])), closing = opening.add(sum(rows.map((r) => r[1])));
  const hide = t.one(["opening", "closing", "movement", "nothing"]), off = hide === "nothing" && t.chance(60) ? Q(t.decimal(-90, 90, 2)) : ZERO, at = t.pick(0, rows.length - 1);
  const given = rows.map((r, k) => (hide === "movement" && k === at ? [r[0], null] : r)), right = { opening, closing, movement: rows[at][1], nothing: off }[hide];
  let run = opening; const after = rows.map((r) => (run = run.add(r[1])));
  t.check("roll_forward", { movements: write(t, ["text", "amount"], given), opening: hide === "opening" ? undefined : opening, closing: hide === "closing" ? undefined : closing.add(off) }, {
    value: right, exact: true,
    test: (r) => { const tb = table(r, "roll forward"); if (!tb) return "there is no table roll forward"; for (let k = 0; k < rows.length; k++) { const g = tb.rows.find((x) => x[0] === rows[k][0]); if (!g || !num(g.at(-1)).eq(after[k])) return `after ${rows[k][0]} there is ${g?.at(-1)}, not ${after[k]}`; } return ""; },
  });
}
t.refuses("roll_forward", { movements: "A;B", opening: "5", closing: "6" });
t.refuses("roll_forward", { movements: "A;B=5", opening: "5" });
t.refuses("roll_forward", { movements: "A=5" });

for (let i = 0; i < 200; i++) {
  const debtors = t.chance(5) ? ZERO : money(t), write_off = t.chance(40) ? undefined : debtors.mul(t.pick(0, 100)).div(t.pick(100, 2000)).round(2, "down"), some_ = () => (t.chance(40) ? undefined : money(t, 5000));
  const doubtful_percent = Q(t.one(["0", "100", t.decimal(0, 20, 2), String(t.pick(1, 15))])), discount_percent = t.chance(40) ? undefined : Q(t.one(["0", "100", t.decimal(0, 10, 2)]));
  const [written_off, old_doubtful, old_discount, recovered] = [some_(), some_(), some_(), some_()], { round, r: cut } = rounding();
  const good = debtors.sub(write_off ?? 0), doubt = cut(good.percent(doubtful_percent)), off = cut(good.sub(doubt).percent(discount_percent ?? 0));
  const charge = (written_off ?? ZERO).add(write_off ?? 0).add(doubt).sub(old_doubtful ?? 0).add(off).sub(old_discount ?? 0).sub(recovered ?? 0);
  t.check("doubtful_debts", { debtors, doubtful_percent, write_off, discount_percent, written_off, old_doubtful, old_discount, recovered, round }, {
    value: charge, exact: true,
    test: (r) => first(() => (table(r, "charge") ? "" : "there is no table charge"), () => { const c = (table(r, "balance sheet")?.rows ?? []).flat().filter((x) => /^-?[\d.]+$/.test(x ?? "")).map(num); return c.some((x) => x.eq(good.sub(doubt).sub(off))) ? "" : `the debtors at the end, ${good.sub(doubt).sub(off)}, are not in the balance sheet`; }),
  });
}
t.refuses("doubtful_debts", { debtors: "-5", doubtful_percent: "5" }, /below 0/);
t.refuses("doubtful_debts", { debtors: "5", doubtful_percent: "101" }, /100/);
t.refuses("doubtful_debts", { debtors: "5", doubtful_percent: "-1" }, /below 0|from 0/);
t.refuses("doubtful_debts", { debtors: "5", doubtful_percent: "5", write_off: "6" });

// Time --------------------------------------------------------------------------------------------------------------------
for (let i = 0; i < 200; i++) {
  const from = day(t.date("2023-06-01", "2027-01-31")), to = from + t.pick(0, t.one([10, 100, 400, 1200])), on = t.chance(10) ? from - 1 : t.chance(10) ? to + 9 : t.chance(30) ? to : t.pick(from, to);
  const amount = money(t).mul(t.one([1, 1, 1, -1])), by = t.one([undefined, "days", "months"]), { round, r: cut } = rounding();
  const weight = (d) => (by === "months" ? Q(1n, BigInt(monthLength(d))) : Q(1));
  let all = ZERO; for (let d = from; d <= to; d++) all = all.add(weight(d));
  const until = []; let run = ZERO; for (let d = from; d <= to; d++) { run = run.add(weight(d)); until.push(run); }
  const at = (d) => (d < from ? ZERO : cut(amount.mul(until[Math.min(d, to) - from]).div(all)));
  const rows = []; let start = from;
  for (let d = from; d <= to; d++) if (monthEnd(d) || d === to) { rows.push([dayText(d).slice(0, 7), Q(d - start + 1), d === to ? amount.sub(at(start - 1)) : at(d).sub(at(start - 1)), d === to ? ZERO : amount.sub(at(d))]); start = d + 1; }
  // The whole amount is not rounded: after the last day all of it has been used.
  t.check("spread_over_months", { amount, from: dayText(from), to: dayText(to), on: dayText(on), by, round }, {
    value: on >= to ? [amount, cut(amount)] : at(on), exact: true,
    test: (r) => {
      const tb = table(r, "months"); if (!tb) return "there is no table months";
      const body = tb.rows.filter((x) => x[0] !== "total");
      if (body.length !== rows.length) return `${body.length} months, not ${rows.length}`;
      for (let k = 0; k < rows.length; k++) if (!num(body[k].at(-2)).eq(rows[k][2]) || !num(body[k].at(-1)).eq(rows[k][3])) return `${body[k].join(" ")}: it is ${rows[k][2]}, and ${rows[k][3]} is left`;
      const last = tb.rows.at(-1); return last[0] === "total" && last.some((x) => x !== "total" && num(x).eq(amount)) ? "" : "the total is not the amount";
    },
  });
}
t.refuses("spread_over_months", { amount: "5", from: "2026-04-02", to: "2026-04-01", on: "2026-04-01" });
t.refuses("spread_over_months", { amount: "5", from: "1926-04-02", to: "2026-05-01", on: "2026-04-01" }, /1200/);

const addMonths = (text, k, want) => { const [y, m] = text.split("-").map(Number), all = y * 12 + m - 1 + k, first_ = day(`${Math.floor(all / 12)}-${String((all % 12) + 1).padStart(2, "0")}-01`); return first_ + Math.min(want, monthLength(first_)) - 1; };
for (let i = 0; i < 200; i++) {
  const from = t.chance(30) ? `202${t.pick(3, 6)}-${t.one(["01-31", "08-31", "02-28", "12-31", "10-30", "01-01", "04-01", "07-01"])}` : t.date("2023-06-01", "2026-12-31"), a = day(from);
  const b = a + t.pick(0, t.one([20, 100, 500, 1500])), every = t.one([undefined, "month", "quarter", "half-year", "year"]), periods = t.one([undefined, "calendar", "first_day"]), part = t.one([undefined, "days", "full", "free"]);
  const size = { quarter: 3, "half-year": 6, year: 12 }[every] ?? 1, amount = t.chance(5) ? ZERO : money(t, 9000), { round, r: cut } = rounding();
  const [y, m, d0] = from.split("-").map(Number), base = periods === "first_day" ? from : `${y}-${String(Math.floor((m - 1) / size) * size + 1).padStart(2, "0")}-01`, want = periods === "first_day" ? d0 : 1;
  const rows = [];
  for (let k = 0; ; k++) {
    const s = addMonths(base, k * size, want), e = addMonths(base, (k + 1) * size, want) - 1;
    if (s > b) break;
    const f = Math.max(s, a), l = Math.min(e, b), whole = f === s && l === e, n = BigInt(l - f + 1);
    rows.push([dayText(f), dayText(l), Q(n), cut(whole || part === "full" ? amount : part === "free" ? ZERO : amount.mul(Q(n, BigInt(e - s + 1))))]);
  }
  t.check("recurring_bill", { amount, from, to: dayText(b), every, periods, part, round }, {
    value: sum(rows.map((r) => r[3])), exact: true,
    test: (r) => {
      const tb = table(r, "bills"); if (!tb) return "there is no table bills";
      const body = tb.rows.filter((x) => !x.includes("total"));
      if (body.length !== rows.length) return `${body.length} bills, not ${rows.length}`;
      for (let k = 0; k < rows.length; k++) for (const w of rows[k]) if (!body[k].some((x) => (typeof w === "string" ? x === w : /^[\d.]+$/.test(x ?? "") && num(x).eq(w)))) return `the bill ${body[k].join(" ")} has no ${w}`;
      return "";
    },
  });
}
t.refuses("recurring_bill", { amount: "5", from: "2026-04-02", to: "2026-04-01" });
t.refuses("recurring_bill", { amount: "-5", from: "2026-04-02", to: "2026-05-01" }, /below 0/);

for (let i = 0; i < 200; i++) {
  const base = t.pick(1, 120), rate = () => (t.chance(15) ? Q(base) : Q(t.decimal(base * 0.8, base * 1.2, 4)).max("0.0001")), closing_rate = rate(), { round, r: cut } = rounding(), want = [];
  const bills = t.list(1, 10, (n) => {
    const kind = t.one(["receivable", "payable"]), amount = money(t), r0 = rate(), settled = t.chance(40) ? null : t.chance(30) ? amount : amount.mul(t.pick(0, 99)).div(100).round(2, "down"), r1 = settled?.sign ? rate() : null, s = kind === "payable" ? -1 : 1;
    want.push([`Bill ${n + 1}`, cut((settled ?? ZERO).mul((r1 ?? r0).sub(r0)).mul(s)), cut(amount.sub(settled ?? 0).mul(closing_rate.sub(r0)).mul(s))]);
    return [`Bill ${n + 1}`, kind, amount, r0, settled, r1];
  });
  t.check("currency_gain", { bills: write(t, ["name", "kind", "amount", "rate", "settled", "settled_rate"], bills), closing_rate, round }, {
    value: sum(want.flatMap((w) => [w[1], w[2]])), exact: true,
    test: (r) => {
      const tb = table(r, "currency gains"); if (!tb) return "there is no table currency gains";
      const [s, o] = [tb.columns.findIndex((c) => /^settled/.test(c)), tb.columns.findIndex((c) => /^not settled|^open/.test(c))];
      if (s < 0 || o < 0) return `the columns are ${tb.columns.join(", ")}`;
      for (const w of [...want, ["total", sum(want.map((x) => x[1])), sum(want.map((x) => x[2]))]]) { const g = tb.rows.find((x) => x[0] === w[0]); if (!g || !num(g[s]).eq(w[1]) || !num(g[o]).eq(w[2])) return `${w[0]}: ${g?.join(" ")}, not ${w[1]} and ${w[2]}`; }
      return "";
    },
  });
}
t.refuses("currency_gain", { bills: "A=receivable=100=83=50", closing_rate: "84" }, /settled_rate|rate/);
t.refuses("currency_gain", { bills: "A=receivable=100=83=150=84", closing_rate: "84" });
t.refuses("currency_gain", { bills: "A=receivable=100=0", closing_rate: "84" }, /above 0/);
t.refuses("currency_gain", { bills: "A=receivable=100=83", closing_rate: "0" }, /above 0/);

// Customers and suppliers -------------------------------------------------------------------------------------------------
for (let i = 0; i < 150; i++) {
  const rows = t.list(1, 30, () => { const d = t.chance(55); return [t.date(...YEAR), t.one(PARTIES), d ? money(t) : null, d ? null : money(t), t.one(TEXTS)]; });
  const want = [...new Set(rows.map((r) => r[1]))].map((p) => { const mine = rows.filter((r) => r[1] === p), d = sum(mine.map((r) => r[2] ?? ZERO)), c = sum(mine.map((r) => r[3] ?? ZERO)); return [p, d, c, d.sub(c).max(0), c.sub(d).max(0)]; });
  const total = ["total", ...[1, 2, 3, 4].map((k) => sum(want.map((w) => w[k])))];
  t.check("party_balances", { entries: write(t, ["date", "party", "debit", "credit", "text"], rows) }, { value: total[3].sub(total[4]), exact: true, test: (r) => differs(r, "parties", [table(r, "parties")?.columns[0], ...["debit", "credit"].map((c) => table(r, "parties")?.columns.find((x) => x.startsWith(c))), "owes_me", "i_owe"], [...want, total]) });
}
t.refuses("party_balances", { entries: "2026-04-01=Asha=-5" }, /below 0/);
t.refuses("party_balances", { entries: "" });

for (let i = 0; i < 250; i++) {
  const bills = t.list(1, 10, (n) => [`B${n + 1}`, t.date("2026-04-01", t.one(["2026-04-06", "2026-09-30"])), t.chance(40) ? Q(t.pick(1, 9) * 1000) : money(t, 9000)]);
  const payments = t.list(1, 10, (n) => [`P${n + 1}`, t.date("2026-04-01", t.one(["2026-04-06", "2026-12-31"])), t.chance(40) ? Q(t.pick(1, 9) * 1000) : money(t, 12000), t.chance(35) ? t.one(bills)[0] : null]);
  const rest = t.one([undefined, "oldest", "keep"]), open = new Map(bills.map((b) => [b[0], b[2]])), left = new Map(payments.map((p) => [p[0], p[2]])), got = new Map();
  const give = (p, b) => { const x = left.get(p).min(open.get(b)); if (x.sign) { left.set(p, left.get(p).sub(x)); open.set(b, open.get(b).sub(x)); const k = `${p} ${b}`; got.set(k, (got.get(k) ?? ZERO).add(x)); } };
  const inTime = byDate(payments, 1), old = byDate(bills, 1);
  for (const p of inTime) if (p[3]) give(p[0], p[3]);
  for (const p of inTime) if (!p[3] || rest !== "keep") for (const b of old) give(p[0], b[0]);
  const openAll = sum([...open.values()]);
  const reply = t.check("match_payments", { bills: write(t, ["bill", "date", "amount"], bills), payments: write(t, ["payment", "date", "amount", "bill"], payments), rest }, {
    value: openAll, exact: true,
    test: (r) => first(() => {
      const tb = table(r, "matches"), at = ["payment", "bill", "amount"].map((c) => tb?.columns.indexOf(c) ?? -1), seen = new Map();
      if (at.includes(-1)) return got.size || tb ? `the table matches has the columns ${tb?.columns.join(", ")}` : "";
      for (const g of tb.rows) if (!g.includes("total")) { const k = `${g[at[0]]} ${g[at[1]]}`; seen.set(k, (seen.get(k) ?? ZERO).add(num(g[at[2]]))); }
      for (const k of new Set([...seen.keys(), ...got.keys()])) if (!(seen.get(k) ?? ZERO).eq(got.get(k) ?? 0)) return `the payment and the bill ${k}: ${seen.get(k) ?? 0}, not ${got.get(k) ?? 0}`;
      return "";
    }, () => { const tb = table(r, "bills"); for (const b of bills) { const g = tb.rows.find((x) => x[0] === b[0]); if (!g || !num(g.at(-1)).eq(open.get(b[0]))) return `on the bill ${b[0]} ${g?.at(-1)} is open, not ${open.get(b[0])}`; } return num(tb.rows.at(-1).at(-1)).eq(openAll) ? "" : "the total of the bills is not right"; },
    () => { const tb = table(r, "payments"); for (const p of payments) { const g = tb.rows.find((x) => x[0] === p[0]); if (!g || !num(g.at(-1)).eq(left.get(p[0]))) return `the payment ${p[0]} has ${g?.at(-1)} left, not ${left.get(p[0])}`; } return ""; }),
  });
  if (reply) t.holds("match_payments", {}, sum(bills.map((b) => b[2])).sub(openAll).eq(sum(payments.map((p) => p[2])).sub(sum([...left.values()]))), "what the bills got is not what the payments gave");
}
t.refuses("match_payments", { bills: "B1=2026-04-01=5;B1=2026-04-02=5", payments: "P1=2026-04-01=5" }, /B1/);
t.refuses("match_payments", { bills: "B1=2026-04-01=5", payments: "P1=2026-04-01=5;P1=2026-04-01=5" }, /P1/);
t.refuses("match_payments", { bills: "B1=2026-04-01=5", payments: "P1=2026-04-01=5=B2" }, /B2/);
t.refuses("match_payments", { bills: "B1=2026-04-01=0", payments: "P1=2026-04-01=5" }, /above 0/);

for (let i = 0; i < 200; i++) {
  const due = t.chance(70), bills = t.list(1, 15, (n) => { const d = day(t.date("2026-04-01", "2026-09-30")); return [`B${n + 1}`, dayText(d), money(t), t.chance(80) ? dayText(d + t.pick(0, 120)) : null, due ? dayText(d + t.pick(0, 60)) : null]; });
  const paid = bills.filter((b) => b[3]), on = t.chance(50) ? undefined : "2027-02-15";
  if (!paid.length) { t.refuses("days_to_pay", { bills: write(t, ["bill", "date", "amount", "paid", "due"], bills), on }); continue; }
  const took = (b) => Q(day(b[3]) - day(b[1])), late = (b) => Q(Math.max(0, day(b[3]) - day(b[4]))), weigh = (f) => sum(paid.map((b) => b[2].mul(f(b)))).div(sum(paid.map((b) => b[2])));
  t.check("days_to_pay", { bills: write(t, ["bill", "date", "amount", "paid", "due"], bills), on }, {
    value: weigh(took),
    test: (r) => {
      const all = r.answer.steps.filter((s) => /^-?[\d.]+$/.test(s.value)).map((s) => num(s.value)), near = (x) => all.some((v) => v.sub(x).abs().lt("0.000000000001"));
      if (!near(mean(paid.map(took)))) return `the plain average, ${mean(paid.map(took))}, is not in the working`;
      if (due && !near(weigh(late))) return `the days late, ${weigh(late)}, are not in the working`;
      const tb = table(r, "bills"); if (!tb) return "there is no table bills";
      for (const b of bills) { const g = tb.rows.find((x) => x[0] === b[0]), want = b[3] ? took(b) : on ? Q(day(on) - day(b[1])) : null; if (!g || (want && !g.slice(1).some((x) => /^\d+$/.test(x ?? "") && num(x).eq(want)))) return `the bill ${b[0]} has no ${want} days: ${g?.join(" ")}`; }
      return "";
    },
  });
}
t.refuses("days_to_pay", { bills: "B1=2026-04-02=5=2026-04-01" }, /before|B1/);
t.refuses("days_to_pay", { bills: "B1=2026-04-02=0=2026-04-05" }, /above 0/);

for (let i = 0; i < 200; i++) {
  const bills = t.list(1, 12, (n) => [`B${n + 1}`, money(t, 9000)]), advance = t.chance(50) ? money(t, 30000) : Q(t.pick(1, 90) * 100), percent = t.one([undefined, "100", "10", "5", t.decimal("0.01", 100, 2)]), { round, r: cut } = rounding();
  let left = advance; const rows = bills.map(([n, x]) => { const take = cut(x.percent(percent ?? 100)).min(left); left = left.sub(take); return [n, x, take, x.sub(take), left]; });
  // Rounded up to whole money a bill could take more than it is.
  if (rows.some((w) => w[3].sign < 0)) continue;
  t.check("apply_advance", { advance, bills: write(t, ["bill", "amount"], bills), percent, round }, {
    value: left, exact: true,
    test: (r) => { const tb = table(r, "bills"); if (!tb) return "there is no table bills"; for (const w of rows) { const g = tb.rows.find((x) => x[0] === w[0]); if (!g || w.slice(1).some((x, k) => !num(g[k + 1]).eq(x))) return `${g?.join(" ")}, not ${w.join(" ")}`; } return ""; },
  });
}
t.refuses("apply_advance", { advance: "0", bills: "B1=5" }, /above 0/);
t.refuses("apply_advance", { advance: "5", bills: "B1=0" }, /above 0/);
t.refuses("apply_advance", { advance: "5", bills: "B1=5", percent: "101" }, /100/);
t.refuses("apply_advance", { advance: "5", bills: "B1=5", percent: "0" }, /above 0/);

t.end();
