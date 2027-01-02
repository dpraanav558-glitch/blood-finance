// Proof that broken and extreme requests do no harm.
//
// Claim: whatever is asked, the library does not crash, answers with valid JSON within 2 seconds (lists with up to
// 10,000 amounts were tried), never prints NaN or Infinity, says in words why it refuses something, and every line of
// a payment plan as CSV has six fields.
//
// How it is tested: requests of every kind are put together from ordinary numbers, from extreme ones (28 digits, the
// smallest step, 0, below -100%) and from things that are no numbers at all. Some requests lose a part or get a strange
// one. There is no right number to compare with here, only the rules above; the other scripts check the numbers.
//
//   node broken.mjs            the same requests for everybody
//   node broken.mjs 7          other requests, with 7 or any other number
//   node broken.mjs --spoil    changes every 50th reply of the library a little: all of these must be found
import { call } from "./lab.mjs";

const spoil = process.argv.includes("--spoil");
let state = Number(process.argv.slice(2).find((word) => /^\d+$/.test(word)) ?? 2026) % 2147483646 + 1;
/** A whole number from 0 up to n - 1. */
const below = (n) => { state = state * 48271 % 2147483647; return state % n; };
const pick = (list) => list[below(list.length)];
const many = (n, make) => Array.from({ length: n }, make);
const digits = (n) => many(n, () => below(10)).join("");

const extreme = ["0", "-1", "1", "-0", "-0.00", "0.5", "-100", "-99.9999999999999999999999", "-101", "0.005", "1200",
  "0.0000000000000000000000000001", "-0.0000000000000000000000000001", "9999999999999999999999999999",
  "79228162514264337593543950335", "-79228162514264337593543950335", "79228162514264337593543950336",
  "7.9228162514264337593543950335", "3.3333333333333333333333333333", "5000000000000000000000000000"];
const junk = ["", " ", "abc", "NaN", "Infinity", "-", ".", "1.", ".5", "+5", "00012", "1e5", "1,000",
  "1,0000", "--1", "٣"];
const letters = ['"', "\\", "\n", "\r", "\t", "\0", "\x01", "\x7f", "é", "₹", "😀", "\u2028", "\u202e", "न", "a",
  " ", ",", "/", "=", ";", "</script>", "%", "${x}", "1234567", "x".repeat(300)];
const dates = ["0001-01-01", "9999-12-31", "2024-02-29", "2023-02-29", "2024-13-01", "2024-00-10", "0000-01-01",
  "10000-01-01", "-0001-01-01", "", "abc", "2024-1-1"];
const counts = ["0", "-1", "0.5", "", "abc", "201", "1201", "1000000", "4000000000", "4294967295", "4294967296",
  "18446744073709551616"];
const ordinary = () => pick([() => String(1 + below(1000)), () => `${below(100000)}.${digits(2)}`,
  () => `${1 + below(9)}${"0".repeat(below(12))}`, () => `0.${digits(1 + below(12))}`, () => `${1 + below(99)}.5`])();
// Company reports in XBRL: a small one that fits, and then one thing or several things in it are broken or extreme.
const CONCEPT = ["us-gaap_Assets", "us-gaap_Cash", "us-gaap_Debt", "abc_Other", "us-gaap_Equity"];
const oddValue = () => pick(["1", "-5", "1000", "0.5", "", " ", "abc", "1e5", "1e999999999", "-1E-999999999", "1.", ".5", "+5",
  "--1", "1,000", "٣", "9".repeat(28), "9".repeat(29), "9".repeat(5000), "79228162514264337593543950335",
  "0.0000000000000000000000000001", `0.${"0".repeat(40)}1`, "&#49;", "<![CDATA[7]]>", "<!-- -->2", "<b>3</b>", "é₹😀"]);
const oddPlaces = () => pick(["0", "-3", "2", "INF", "-6", "28", "-28", "29", "-29", "1000", "-1000", "999999999999999999999",
  "-999999999999999999999", "", "abc", "1.5", "inf"]);
const oddDate = () => pick(["2023-12-31", "2023-01-01", "9999-12-31", "0001-01-01", "0000-00-00", "2023-02-29", "2023-13-01",
  "2023-12-31T24:00:00", "2023-12-31T12:00:00+14:00", "2023-12-31Z", "-2023-01-01", "99999-01-01", "", "abc"]);
const oddId = (ids) => (below(30) ? pick(ids) : pick(["", "nowhere", ids[0] + " ", "é", "c".repeat(3000)]));
const now = (percent, odd, even) => (below(100) < percent ? odd() : even);
function xbrlReport() {
  const contexts = [0, 1, 2].map((i) => {
    const date = now(5, oddDate, "2023-12-31");
    const period = now(5, () => pick(["<forever/>", "", `<startDate>${oddDate()}</startDate>`, "<instant/>"]),
      i === 2 ? `<startDate>2023-01-01</startDate><endDate>${date}</endDate>` : `<instant>${date}</instant>`);
    const segment = i === 1 ? '<segment><d:explicitMember dimension="abc:SomeAxis">abc:OneMember</d:explicitMember></segment>' : "";
    return `<context id="c${i}"><entity><identifier scheme="x">${now(3, make.text, "1")}</identifier>${segment}</entity><period>${period}</period></context>`;
  });
  const units = ['<unit id="u0"><measure>iso4217:USD</measure></unit>',
    '<unit id="u1"><divide><unitNumerator><measure>iso4217:USD</measure></unitNumerator><unitDenominator><measure>shares</measure></unitDenominator></divide></unit>',
    now(5, () => pick(['<unit id="u2"/>', '<unit id="u2"><divide/></unit>', '<unit id="u0"><measure>a:b</measure></unit>', "<unit/>"]), "")];
  const facts = many(below(30), () => {
    const name = pick(CONCEPT).replace("_", ":");
    const precision = now(12, () => pick([`precision="${oddPlaces()}"`, `decimals="${oddPlaces()}" precision="${oddPlaces()}"`, "", 'xsi:nil="true"']),
      `decimals="${now(20, oddPlaces, pick(["0", "-3", "INF"]))}"`);
    return `<${name} contextRef="${oddId(["c0", "c1", "c2"])}" unitRef="${oddId(["u0", "u0", "u1"])}" ${precision}>${now(15, oddValue, String(below(100) * 1000))}</${name}>`;
  });
  return `<xbrl xmlns="http://www.xbrl.org/2003/instance" xmlns:us-gaap="g" xmlns:abc="a" xmlns:d="http://xbrl.org/2006/xbrldi" xmlns:iso4217="http://www.xbrl.org/2003/iso4217" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">${[...contexts, ...units, ...facts].join("")}</xbrl>`;
}
function xbrlLinks() {
  const labels = [...CONCEPT.keys()].map((i) => `l${i}`);
  const locators = CONCEPT.map((c, i) => `<link:loc xlink:type="locator" xlink:href="${now(3, () => pick(["", "x.xsd", "#", "#_", "a#b#c"]), `x.xsd#${c}`)}" xlink:label="${now(3, () => pick(["l0", "", "é"]), `l${i}`)}"/>`);
  const arcs = many(below(12), () => {
    const more = now(15, () => pick([` order="${oddValue()}"`, ` priority="${oddPlaces()}"`, ' use="prohibited"', ' use="x"', ` weight="${oddValue()}"`]), "");
    const weight = more.includes("weight=") ? "" : ` weight="${now(5, () => pick(["0", "-0.0", "1e999999999", "abc", "", "9".repeat(40)]), pick(["1", "-1", "0.5"]))}"`;
    return `<link:calculationArc xlink:type="arc" xlink:arcrole="${now(3, () => "x", "http://www.xbrl.org/2003/arcrole/summation-item")}" xlink:from="${oddId(labels)}" xlink:to="${oddId(labels)}"${weight}${more}/>`;
  });
  const role = now(5, () => pick(["", "/", "x/".repeat(2000), "é₹😀", "AAAAaaaa".repeat(2000)]), "http://x/role/BalanceSheet");
  return `<link:linkbase xmlns:link="http://www.xbrl.org/2003/linkbase" xmlns:xlink="http://www.w3.org/1999/xlink"><link:calculationLink xlink:type="extended" xlink:role="${role}">${locators.join("")}${arcs.join("")}</link:calculationLink></link:linkbase>`;
}
function xbrlOwnSums() {
  const name = () => now(15, () => pick(["", "Nothing", "x:Assets", "2", "=", "a b", "é", "us-gaap:", "_", "A".repeat(5000)]),
    pick(["Assets", "us-gaap:Cash", "us-gaap_Debt", "abc_Other", "Equity"]));
  const term = () => now(15, () => `${oddValue()} x `, pick(["", "", "2 x "])) + name();
  return many(below(6), () => now(10, () => pick(["# a sum", "", "=", "Assets", "Assets =", "= Cash", "Assets = Cash = Debt",
    "Assets = + -", "Assets = 2 x", "Assets = x Cash", "Assets = Assets"]),
    `${name()} = ${many(1 + below(4), term).join(pick([" + ", " - ", "+", " "]))}`)).join("\n");
}
/** `LENGTH|report` followed by the links. Now and then the text is damaged, or the length is wrong. */
function filing(links) {
  let report = now(3, () => pick(["", "<a/>", "<html xmlns=\"http://www.w3.org/1999/xhtml\"/>", "<?xml version=\"1.0\"?>", "\ufeff",
    "<a>".repeat(20000), `<!DOCTYPE x [<!ENTITY a "${"a".repeat(100)}"><!ENTITY b "&a;&a;&a;&a;&a;&a;&a;&a;">]><x>&b;</x>`,
    `<xbrl xmlns="http://www.xbrl.org/2003/instance">${"<a>".repeat(20000)}${"</a>".repeat(20000)}</xbrl>`]), xbrlReport());
  const damage = (text) => {
    for (let times = now(25, () => 1 + below(3), 0); times > 0; times -= 1) {
      const at = below(text.length + 1), until = at + below(40);
      const piece = pick(["", "<", ">", "&", '"', "'", "/", "=", "</x>", "<x>", "<!--", "<![CDATA[", "<?", "é₹😀", "\0", " ",
        text.slice(at, until), text.slice(below(text.length + 1)).slice(0, 60)]);
      text = text.slice(0, at) + piece + text.slice(pick([at, until]));
    }
    return text;
  };
  report = damage(report);
  const rest = damage(links), bytes = new TextEncoder().encode(report).length;
  const length = now(8, () => pick(["0", String(bytes - 1), String(bytes + 1), String(bytes + new TextEncoder().encode(rest).length + 1),
    String(below(bytes + 1)), "-1", "", "abc", "4294967296", "99999999999999999999999"]), String(bytes));
  return `${length}|${report}${rest}`;
}
/** For each part of a request: how to make one. */
const make = {
  // The words of 1.0: the length of the report in bytes, the report, and right behind it the links or the own sums.
  filing: () => filing(xbrlLinks()),
  own: () => filing(xbrlOwnSums()),
  numbered: () => {
    const [length, ...text] = filing(xbrlLinks()).split("|");
    return `${length}|${pick(["1", "2", "0", "-1", "", "abc", "4000000000", "99999999999999999999", "1.5"])}|${text.join("|")}`;
  },
  number: () => pick([ordinary, ordinary, ordinary, () => `-${ordinary()}`, () => pick(extreme), () => pick(junk),
    () => `${digits(1 + below(30))}.${digits(below(30))}`])(),
  percent: () => pick(["9", "8.5", "0", "0.01", "100", "0.0000001", "99999", "-5", "-99.99", ...many(9, make.number)]),
  count: () => pick([String(below(400)), String(pick([1, 2, 12, 60, 240, 360, 1200])), pick(counts)]),
  rounding: () => pick(["2h", pick([0, 1, 2, 3, 6, 10, 20, 27, 28]) + pick([..."ehztacf"]), "unrounded",
    pick(["", "29h", "255a", "256a", "2", "h", "2x", "2H"])]),
  date: () => (below(8) ? `${1990 + below(60)}-0${1 + below(9)}-${10 + below(19)}` : pick(dates)),
  rule: () => pick(["act365", "act360", "actact", "bond", "us", "euro", "isda", "isda", pick(["", "x", "30/360"])]),
  numbers: () => {
    const same = make.number(), one = pick([make.number, () => same, () => pick(["", "-"]) + ordinary()]);
    return many(pick([0, 1, 2, below(7), below(7), below(40), below(60) ? 3 : 400]), one).join(" ");
  },
  dated: () => many(below(12), () => `${pick([make.number(), `-${ordinary()}`, ordinary()])}@${make.date()}`).join(" "),
  first: () => pick(["", "365/365", `${below(400)}/${pick([0, 360, 365, 366])}`, make.number()]),
  text: () => many(below(8), () => pick(letters)).join(""),
  part: () => `${make.text()}=${make.number()}=${make.number()}`,
  parts: () => many(below(6), make.part).join(";"),
  // The words of 0.3 and 0.4. A Held is one amount or two; each request gets its parts now and then wrong.
  held: () => (below(2) ? make.number() : below(8) ? `${make.number()}>${make.number()}` : pick([">", "1>", ">1", "1>2>3", "0>0", "-1>1"])),
  timing: () => pick(["end", "mid", "end", "mid", "", "MID", "x"]),
  ending: () => pick(["nothing", `growth ${make.percent()}`, `growth ${below(12)}`, `multiple ${make.number()} ${make.number()}`,
    `multiple ${below(30)} ${ordinary()}`, pick(["", "growth", "multiple 8", "nothing 1", "growth 3 4", "x 1"])]),
  claims: () => (below(6) ? `${ordinary()} ${ordinary()} ${pick(["0", ordinary()])} ${ordinary()}`
    : many(below(6), make.number).join(" ")),
  peers: () => many(pick([0, 1, 2, 3, below(8), below(60) ? 4 : 300]),
    () => `${pick([make.text(), "3M", "A", "B"])}=${pick([ordinary(), ordinary(), make.number()])}=${pick([ordinary(), ordinary(), make.number()])}`).join(";"),
  // The 15 numbers of a year. Mostly they fit together, so that whole companies are read.
  year: () => {
    if (below(4) === 0) return many(below(10) ? 15 : below(20), make.number).join(" ");
    const size = pick([1, 1000, 1e9]), part = () => below(1000) * size;
    const [inventory, receivables, cash, payables] = many(4, part), current = inventory + receivables + cash + part();
    const year = [part(), part(), part() - part(), part(), part(), part() - part(), current + part(), current, inventory, receivables,
      cash, payables + part(), payables, part(), part() - 100 * size].map(String);
    if (below(4) === 0) year[below(15)] = make.number();
    return year.join(" ");
  },
  // The words of 0.5.
  every: () => pick(["month", "year", ...many(6, () => pick(["week", "fortnight", "quarter", "half-year"])), pick(["", "day", "Month", "x"])]),
  when: () => (below(8) ? pick(["end", "beginning"]) : pick(["", "mid", "END", "x"])),
  split: () => (below(8) ? pick(["divided", "root"]) : pick(["", "Root", "x"])),
  spread: () => (below(8) ? pick(["sample", "population"]) : pick(["", "Sample", "x"])),
  stretches: () => many(pick([0, 1, 2, below(7), below(40), below(60) ? 3 : 400]),
    () => `${make.held()}${pick([">", ">", ">", " "])}${make.number()}`).join(" "),
  // Mostly the shares add up to 100 and the table of correlations fits, so that whole portfolios come out.
  holdings: () => {
    const n = pick([0, 1, 2, 2, 3, 3, below(8), below(60) ? 4 : 30]);
    let left = 100;
    return many(n, (_, i) => {
      const share = i === n - 1 ? left : below(left + 1);
      left -= share;
      return `${pick(["A", "B", "Gold", make.text()])}=${pick([String(share), String(share), String(share), make.number()])}=${
        pick([ordinary, ordinary, make.number])()}=${pick([ordinary, ordinary, make.number])()}`;
    }).join(";");
  },
  correlations: () => {
    const n = pick([1, 2, 2, 2, 3, 3, 3, 4, below(8)]);
    const table = many(n, () => many(n, () => "0"));
    for (let i = 0; i < n; i += 1) {
      table[i][i] = "1";
      for (let j = 0; j < i; j += 1) table[i][j] = table[j][i] = pick(["0", "0.2", "-0.2", "0.5", "1", "-1", "0.99"]);
    }
    if (n && below(5) === 0) table[below(n)][below(n)] = make.number();
    return table.map((row) => row.join(" ")).join(";");
  },
  names: () => many(pick([0, 1, 2, 3, below(8), below(60) ? 4 : 300]),
    () => pick([make.text(), "A", "B", "Gold", "Bonds"])).join(";"),
  // Two lists of returns, mostly of the same length, so that they can be compared.
  pair: () => {
    const n = pick([2, 3, 5, 12, below(40)]), list = () => many(n, () => pick(["", "-"]) + pick([`${below(40)}`, `${below(9)}.${digits(2)}`]));
    const a = list(), b = list();
    if (below(4) === 0) b[below(b.length + 1)] = make.number();
    return `${a.join(" ")}|${below(8) ? b.join(" ") : make.numbers()}`;
  },
  // Names, amounts and targets that fit, with targets that mostly add up to 100.
  balanced: () => {
    const n = pick([1, 2, 3, 4, below(8)]);
    let left = 100;
    const targets = many(n, (_, i) => { const share = i === n - 1 ? left : below(left + 1); left -= share; return String(share); });
    const amounts = many(n, ordinary), names = many(n, (_, i) => (below(20) ? `${pick(["A", "Gold", "न"])}${i}` : make.text()));
    if (n && below(4) === 0) pick([targets, amounts])[below(n)] = make.number();
    return below(10) ? `${names.join(";")}|${amounts.join(" ")}|${targets.join(" ")}`
      : `${make.names()}|${make.numbers()}|${make.numbers()}`;
  },
  // The words of 0.6. Most requests hold sensible parts, so that whole rounds, sales and prices come out too.
  sum: () => pick([ordinary, ordinary, ordinary, () => `${1 + below(99)}00000`, make.number])(),
  owner: () => pick(["A", "B", "Founder", "Team", "Pool", make.text()]),
  holders: () => many(pick([0, 1, 2, 2, 3, below(8), below(60) ? 4 : 101]),
    (_, i) => `${pick([`H${i}`, `H${i}`, `H${i}`, "Pool", make.owner()])}=${make.sum()}`).join(";"),
  convertibles: () => many(pick([0, 0, 1, 2, 2, below(6), below(60) ? 3 : 31]), (_, i) => [pick([`S${i}`, `S${i}`, `S${i}`, make.owner()]),
    make.sum(), pick(["", `${1 + below(99)}000000`, make.number()]), pick(["", "0", "20", "20", "99.99", make.percent()]),
    pick(["post", "post", "pre", "pre", pick(["", "x", "Post"])])].join("=")).join(";"),
  pool: () => pick(["", "", `Pool=${pick(["10", "15", "0", "99.99", make.percent()])}`, `${make.owner()}=${make.number()}`]),
  preferred: () => many(pick([0, 1, 1, 2, 3, below(6), below(60) ? 4 : 31]), (_, i) => [pick([`P${i}`, `P${i}`, `P${i}`, make.owner()]),
    make.sum(), make.sum(), pick(["0", "1", "1", "2", make.number()]),
    pick(["plain", "participating", `capped:${pick(["1", "3", "3", make.number()])}`, pick(["", "x", "capped:"])])].join("=")).join(";"),
  sold: () => many(pick([0, 1, 2, 3, below(8), below(60) ? 4 : 51]), () => pick(["20", "25", "0", "99.99", make.percent()])).join(" "),
  growth: () => pick(["0", "2", "8", "10", "-10", "1000", "-99.99", make.number()]),
  side: () => (below(10) ? pick(["call", "put"]) : pick(["", "Call", "x"])),
  price: () => pick([ordinary, ordinary, () => "100", () => `${1 + below(200)}`, make.number])(),
  time: () => pick(["0.5", "1", "2", "10", "100", "0.000001", make.number()]),
  volatility: () => pick(["20", "40", "1", "150", "1000", "0.0001", make.number()]),
  yesno: () => (below(10) ? pick(["yes", "no"]) : pick(["", "Yes", "x"])),
  steps: () => (below(8) ? String(pick([1, 2, 3, 10, 50, 100, 500])) : make.count()),
  // The words of 0.7. Mostly the choices are right and the numbers ordinary, so that answers come out too.
  place: () => (below(8) ? pick(["same", "other"]) : pick(["", "Same", "x"])),
  age: () => (below(8) ? pick(["under60", "from60", "from80"]) : pick(["", "60", "x"])),
  regime: () => (below(8) ? pick(["new", "old"]) : pick(["", "New", "x"])),
  taxyear: () => (below(8) ? "2026" : pick(["2025", "2027", make.count()])),
  rupees: () => (below(6) ? String(pick([0, 500, 15000, 25000, 150000, 400000, 1200000, 5000000, 10000000, 20000000, 50000000, below(2000000000)])
    + pick([-1, 0, 1, 10])) : make.number()),
  bill: () => many(pick([0, 1, 2, below(7), below(40), below(60) ? 3 : 201]),
    () => `${pick(["A", "Pen", "न", make.text()])}=${make.rupees()}=${pick(["5", "18", "40", make.percent()])}`).join(";"),
  months: () => many(below(10) ? 12 : pick([0, 11, 13]), () => (below(15) ? String(below(100000)) : make.number())).join(" "),
  deposits: () => many(pick([0, 1, 2, below(12), below(60) ? 3 : 400]),
    () => `${below(12) ? 50 * (1 + below(300)) : make.number()}@${below(8) ? `2026-${pick(["04", "09", "12"])}-${10 + below(19)}` : make.date()}`).join(" "),
  slabs: () => {
    let at = 0;
    return many(pick([0, 1, 2, 3, below(8), below(60) ? 4 : 25]), (_, i) => {
      if (i) at += 1 + below(1000000);
      return `${below(20) ? at : make.number()}=${below(20) ? below(45) : make.number()}`;
    }).join(";");
  },
  years: () => (below(6) ? String(1 + below(40)) : make.count()),
  // A loan with a payment that fits, so that long plans come out too.
  loan: () => {
    const percent = pick(["9", "8.5", "0", "12", "36", "0.01", "120"]), months = pick([1, 2, 5, 12, 24, 60, 120, 360]);
    const loan = `${ordinary()}|${percent}|${months}`;
    return `${loan}|${call(`P|emi|${loan}|${pick(["0a", "2h", "2a", "6h"])}`).json?.value ?? "1"}`;
  },
};
const kinds = ["emi number percent count rounding", "plan number percent count number rounding", "plan loan rounding",
  "until_paid number percent number rounding", "explain number percent count number rounding count",
  "explain loan rounding count", "prepay number percent count number number count rounding",
  "prepay loan number count rounding", "apr number numbers", "simple number percent date date rule rounding date",
  "compound number percent count count rounding", "effective percent count", "nominal percent count",
  "year_fraction date date rule date", "npv percent numbers rounding", "npv_excel percent numbers rounding",
  "xnpv percent dated rounding", "irr numbers", "xirr dated", "cagr number number count",
  "cagr_dates number number date date", "payback numbers", "payback_discounted percent numbers",
  "straight_line number number count first rounding", "written_down number number percent count first rounding",
  "rate_from_life number number count", "adds_up numbers number number", "named parts part", "cite text text",
  "number number", "number text", "grouped number", "power number count", "root number count", "text text text", "",
  // 0.3 and 0.4
  "gross_margin number number", "ebitda_margin number number number", "operating_margin number number",
  "net_margin number number", "return_on_equity number held", "return_on_assets number held",
  "return_on_capital number held", "return_on_invested_capital number percent held", "debt_to_equity number number",
  "debt_to_assets number number", "net_debt number number", "net_debt_to_ebitda number number number",
  "interest_cover number number", "debt_service_cover number number number", "current_ratio number number",
  "quick_ratio number number number", "cash_ratio number number", "working_capital number number",
  "turnover number held", "inventory_days held number count", "receivable_days held number count",
  "payable_days held number count", "cash_cycle number number number", "growth number number",
  "earnings_per_share number number number", "diluted_earnings_per_share number number number number number",
  "book_value_per_share number number number", "payout number number", "price_to_earnings number number",
  "price_to_book number number", "price_to_sales number number", "dividend_yield number number", "peg number number",
  "enterprise_value number number number number number", "ev_to_ebitda number number", "ev_to_sales number number",
  "weighted_shares number dated date date", "dupont number number held held",
  "dupont_five number number number number held held", "read_company text year year count",
  "explain_company text year year count text", "cost_of_equity percent number percent percent",
  "unlevered_beta number number number percent", "relevered_beta number number number percent",
  "cost_of_capital number percent number percent percent", "free_cash_flow number percent number number number",
  "dcf numbers percent ending timing claims rounding", "implied_growth numbers percent number timing",
  "dividend_value number percent percent rounding", "dividend_stages numbers percent percent rounding",
  "return_in_price number number percent", "sensitivity numbers numbers ending numbers timing claims rounding",
  "peers text peers number", "break_even number number number number", "safety_margin number number",
  "operating_leverage number number number number",
  // 0.5
  "savings_plan number number percent every count when split rounding",
  "rising_savings number number percent percent every count when split rounding years",
  "savings_needed number number percent every count when split rounding",
  "payments_to_goal number number number percent every when split", "real_return percent percent",
  "future_cost number percent count rounding", "todays_money number percent count rounding",
  "withdrawal number percent every count when split number rounding",
  "how_long number number percent every when split rounding", "returns_of numbers", "average_return numbers",
  "yearly_return numbers count", "volatility numbers count spread", "downside_risk numbers number count",
  "sharpe numbers percent count split spread", "sortino numbers percent count split", "correlation pair",
  "tracking_error pair count spread", "time_weighted stretches",
  "market_risk pair percent count split", "drawdown numbers", "portfolio holdings correlations",
  "least_risk number number number", "concentration numbers", "rebalance balanced number rounding",
  // 0.6
  "cap_table holders", "funding_round holders convertibles sum sum owner pool rounding", "diluted_share percent sold",
  "exit_payout sum holders preferred rounding", "runway sum sum sum growth growth rounding", "burn_multiple number number",
  "acquisition_cost number number rounding", "lifetime_value number percent percent rounding", "value_to_cost number number",
  "cost_back number number percent", "revenue_kept sum number number number", "monthly_growth number number count",
  "rule_of_40 number number", "option_price side price price time percent percent volatility rounding",
  "option_risks side price price time percent percent volatility", "implied_volatility side price price time number percent percent",
  "parity number number price price time percent percent",
  "option_tree side price price time percent percent volatility yesno steps rounding", "at_the_end side price number number",
  "exp number", "ln number", "normal number", "continuous_rate percent",
  // 0.7
  "gst rupees percent place rounding", "gst_inside rupees percent place rounding", "gst_bill bill place rounding rounding",
  "epf_limit date", "epf_month rupees rupees yesno yesno", "epf_year rupees months percent",
  "ppf_year rupees deposits taxyear percent", "ppf_plan rupees years percent", "slab_tax rupees slabs",
  "income_tax taxyear age yesno rupees rupees rupees rupees rupees regime", "salary_after_standard taxyear rupees regime",
  "both_regimes taxyear age yesno rupees rupees rupees rupees rupees rupees rupees rupees rupees rupees",
  "land_tax rupees rupees rupees rupees number number", "share_cost_2018 number number number",
  // 1.0
  "check_report filing", "check_report_own own", "report_sum numbered"];
/** One request of a kind. Now and then a part gets lost, or a strange one comes in. */
function request(kind) {
  const [name, ...parts] = kind.split(" ");
  const list = [pick(["P", "P", "I", "W", "X"]), name, ...parts.map((part) => make[part]())];
  if (below(25) === 0) list.splice(below(list.length + 1), below(2), ...many(below(2), make.text));
  return list.join("|");
}

/** What is wrong with a reply, or "" when nothing is. */
function faultOf(asked, text, milliseconds) {
  const lines = [];
  const collect = (key, value) => { if (key === "csv") lines.push(...value.trimEnd().split("\n")); return value; };
  let reply;
  try { reply = JSON.parse(text, collect); } catch { return "no valid JSON"; }
  if (reply.trap !== undefined) return "a crash";
  if (milliseconds > 2000) return "longer than 2 seconds";
  // These must be words of the library, and not a part of the request that it repeats in quotation marks.
  const reason = reply.error?.replace(/".*"/s, " ");
  if (reason !== undefined) return /[a-z]{3,}.* [a-z]{3,}/i.test(reason) ? "" : "an error without words";
  if (Object.keys(reply).length === 0) return "an empty reply";
  if (/NaN|Infinity/.test(text) && !/NaN|Infinity/.test(asked)) return "NaN or Infinity";
  return lines.every((line) => line.split(",").length === 6) ? "" : "a CSV line without six fields";
}

let cases = 0, wrong = 0, spoiled = 0, missed = 0, refused = 0, plans = 0, longest = 0;
function test(asked) {
  const start = performance.now();
  let text = "";
  try { text = JSON.stringify(call(asked)); } catch { /* The reply was no JSON, and an empty text is none either. */ }
  let took = performance.now() - start;
  const isError = text.startsWith('{"error"'), isPlan = text.includes('"csv":"');
  const change = spoil && cases % 50 === 49;
  cases += 1;
  if (isError) refused += 1;
  if (isPlan) plans += 1;
  longest = Math.max(longest, took);
  if (change) {
    const how = pick(["cut", "crash", "slow", isError ? "no words" : isPlan ? "comma" : "NaN"]);
    if (how === "cut") text = text.slice(0, -1);
    if (how === "crash") text = '{"trap":"unreachable"}';
    if (how === "slow") took += 2000;
    if (how === "no words") text = '{"error":""}';
    if (how === "comma") text = text.replace(/("csv":"[^"]*),/, "$1");
    if (how === "NaN") text = text.replace(/\d[\d.]*/, "NaN");
    spoiled += 1;
  }
  const fault = faultOf(asked, text, took);
  if (change && !fault) missed += 1;
  if (!fault) return;
  wrong += 1;
  if (wrong <= 5) console.log(`wrong: ${JSON.stringify(asked.slice(0, 300))}\n  ${fault}: ${text.slice(0, 300)}`);
}
for (let i = 0; i < 61200; i += 1) test(request(kinds[i % kinds.length]));
// Very long requests: 10,000 amounts with one or many changes of sign, and 100,000 letters.
const long = (every) => many(10000, (_, i) => `${i % every ? "" : "-"}${100 + below(50)}`);
for (const kind of ["irr", "npv|9", "payback", "payback_discounted|9"]) {
  for (const every of [10000, 400, 2]) test(`P|${kind}|${long(every).join(" ")}`);
}
test(`P|xirr|${long(10000).map((amount, i) => `${amount}@${2000 + i % 7000}-01-01`).join(" ")}`);
// Reports with thousands of the same things.
const filed = (report, links) => test(`P|check_report|${new TextEncoder().encode(report).length}|${report}${links}`);
const open = '<xbrl xmlns="http://www.xbrl.org/2003/instance" xmlns:a="a"><context id="c"><entity><identifier scheme="x">1</identifier></entity><period><instant>2023-12-31</instant></period></context><unit id="u"><measure>a:u</measure></unit>';
const arcs = (locators, list) => `<l:linkbase xmlns:l="http://www.xbrl.org/2003/linkbase" xmlns:x="http://www.w3.org/1999/xlink"><l:calculationLink x:role="r">${locators}${list}</l:calculationLink></l:linkbase>`;
const loc = (label, concept) => `<l:loc x:href="s#${concept}" x:label="${label}"/>`;
const arc = (from, to) => `<l:calculationArc x:arcrole="http://www.xbrl.org/2003/arcrole/summation-item" x:from="${from}" x:to="${to}" weight="1"/>`;
const number = (name, text) => `<a:${name} contextRef="c" unitRef="u" decimals="0">${text}</a:${name}>`;
// one number 10,000 times, and then a sum of 2,000 parts
filed(`${open}${number("T", 5).repeat(10000)}${number("P", 5)}</xbrl>`, arcs(loc("t", "a_T") + loc("p", "a_P"), arc("t", "p")));
filed(`${open}${number("T", 2000)}${many(2000, (i) => number(`P${i}`, 1)).join("")}</xbrl>`,
  arcs(loc("t", "a_T") + many(2000, (i) => loc(`p${i}`, `a_P${i}`)).join(""), many(2000, (i) => arc("t", `p${i}`)).join("")));
// 300 locators with one label on both ends of one arc: 90,000 arcs
filed(`${open}${number("T0", 1)}${number("P0", 1)}</xbrl>`,
  arcs(many(300, (i) => loc("t", `a_T${i}`) + loc("p", `a_P${i}`)).join(""), arc("t", "p")));
for (const kind of ["number", "cite", "irr", "", "|"]) test(`P|${kind}|${'9"|'.repeat(33334)}`);
console.log(`${kinds.length} kinds of requests: ${refused} refused with a reason, ${plans} plans as CSV`);
console.log(`the longest answer took ${longest.toFixed(0)} ms`);
if (spoil) console.log(`${spoiled} replies changed on purpose, ${spoiled - missed} of them found`);
console.log(`${cases} cases, ${wrong} wrong`);
process.exit(wrong ? 1 : 0);
