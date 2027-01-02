// node connect/sheets/test.mjs [core.wasm]
// Runs Code.gs with stand-ins for the services of Google, and the real core behind the web service.
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { corePath, functions, load, root } from "../lib/core.mjs";
import { argumentsOf } from "../lib/examples.mjs";
import { parseFormula, readGuide } from "../lib/guide.mjs";

const ZONE = "Asia/Kolkata";
const ask = load(corePath(process.argv[2]));
const catalogue = functions(ask);

let checks = 0;
function check(condition, what) {
  checks++;
  if (!condition) throw new Error(typeof what === "string" ? what : JSON.stringify(what));
}

/** A date cell: midnight in the zone of the sheet. */
const toDate = (text) => new Date(`${text}T00:00:00+05:30`);

// The web service: POST /api/<name>?style=..., the body is the inputs.
const sent = [];
const batches = [];
let broken = null; // a status for the next answers, or "offline"
const answer = (request) => {
  sent.push(request);
  const url = new URL(request.url);
  check(url.origin === "https://blood-finance.pranavdhabale.workers.dev", url.origin);
  check(request.method === "post" && request.muteHttpExceptions && request.contentType === "application/json", "request");
  check([...url.searchParams.keys()].join() === "show,style", "only show and style are in the address");
  const name = decodeURIComponent(url.pathname.slice("/api/".length));
  let code = 200;
  let body;
  if (broken) {
    code = broken;
    body = "<html>not well</html>";
  } else {
    body = ask(`{"do":${JSON.stringify(name)},"with":${request.payload},"show":${JSON.stringify(url.searchParams.get("show"))},"link":"yes","style":${JSON.stringify(url.searchParams.get("style"))}}`);
    if (!JSON.parse(body).ok) code = /^there is no "/.test(JSON.parse(body).error) ? 404 : 400;
  }
  return { getResponseCode: () => code, getContentText: () => body };
};

const kept = new Map();
const context = vm.createContext({
  UrlFetchApp: {
    fetchAll(requests) {
      if (broken === "offline") throw new Error("Address unavailable");
      batches.push(requests.length);
      return requests.map(answer);
    },
  },
  CacheService: {
    getUserCache: () => ({
      get: (key) => kept.get(key) ?? null,
      put(key, value, seconds) {
        check(key.length <= 250 && seconds <= 21600, "the cache takes it");
        if (value.length > 100_000) throw new Error("Argument too large");
        kept.set(key, value);
      },
    }),
  },
  SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSpreadsheetTimeZone: () => ZONE }) },
  Utilities: {
    DigestAlgorithm: { SHA_256: "sha256" },
    Charset: { UTF_8: "utf8" },
    computeDigest: (algorithm, text) => [...createHash(algorithm).update(text).digest()].map((b) => (b > 127 ? b - 256 : b)),
    base64Encode: (bytes) => Buffer.from(bytes.map((b) => b & 255)).toString("base64"),
    formatDate(date, zone, pattern) {
      check(pattern === "yyyy-MM-dd", pattern);
      return new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
    },
  },
});
vm.runInContext(readFileSync(`${root}connect/sheets/Code.gs`, "utf8"), context, { filename: "Code.gs" });
const { FINANCE, FINANCE_STEPS, FINANCE_LINK, FINANCE_LIST } = context;
const plain = (x) => JSON.parse(JSON.stringify(x));

function refused(work, part) {
  try {
    work();
  } catch (trouble) {
    return check(trouble.message.includes(part), `wanted "${part}", got "${trouble.message}"`);
  }
  check(false, `not refused: ${part}`);
}

const table = plain(context.FUNCTIONS);
check(Object.keys(table).join() === catalogue.map((f) => f.name).join(), "Code.gs is older than the core: run connect/generate.mjs");

// Every function's example, from single cells and from ranges of cells.
const same = (got, want) => String(got) === want || got === Number(want);
const expectedText = (reply) => {
  let text = reply.text.replace(/\n+$/, "");
  if (reply.steps !== null) text += `\n\n${reply.steps.replace(/\n+$/, "")}`;
  return text.split("\n").map((line) => [line]);
};
for (const entry of catalogue) {
  const reply = JSON.parse(ask({ do: entry.name, with: entry.example }));
  check(reply.ok, `${entry.name}: ${reply.error}`);
  for (const ranges of [false, true]) {
    const args = argumentsOf(entry, { ranges, toDate, gap: "" });
    const label = `${entry.name}${ranges ? " (ranges)" : ""}`;
    try {
      if (entry.example_value === null) {
        refused(() => FINANCE(entry.name, ...args), "no single number");
      } else {
        const got = FINANCE(entry.name, ...args);
        check(same(got, entry.example_value), `${label}: ${got} and not ${entry.example_value}`);
      }
      check(JSON.stringify(FINANCE_STEPS(entry.name, ...args)) === JSON.stringify(expectedText(reply)), `${label}: another working`);
    } catch (trouble) {
      throw new Error(`${label}: ${trouble.message}\n${JSON.stringify(args).slice(0, 400)}`);
    }
  }
}

// Numbers, dates and blanks.
kept.clear();
check(FINANCE("emi", 1000000, 9, 12) === 87451.48, "emi");
check(FINANCE("emi", "10,00,000", "9%", 12) === 87451.48, "text with separators");
check(FINANCE("emi", 1000000, 9, 12, "") === 87451.48, "a blank optional cell");
check(FINANCE("emi", 1000000, 9, 12, undefined) === 87451.48, "an empty argument");
check(FINANCE("emi", [[1000000]], 9, 12, [["0 up"]]) === 87452, "a range of one cell");
check(FINANCE("number", 1e21) === 1e21, "a large number keeps its digits");
check(FINANCE("number", 1.5e-7) === 1.5e-7, "a small number");
check(FINANCE("number", "12345678901234567890.12") === "12345678901234567890.12", "too many digits for a cell stay text");
check(FINANCE("number", "100.50") === 100.5, "a zero at the end");
sent.length = 0;
FINANCE("xirr", [[toDate("2026-04-10"), -50000], [toDate("2027-04-10"), 60000], ["", ""]]);
check(sent[0].payload === '{"flows":[["2026-04-10","-50000"],["2027-04-10","60000"]]}', sent[0].payload);
check(FINANCE("xirr", [["Date", "Amount"], [toDate("2026-04-10"), -50000], [toDate("2027-04-10"), 60000]]) === 20, "headings");
check(FINANCE("xirr", [[toDate("2026-04-10"), toDate("2026-10-10"), toDate("2027-04-10")], [-50000, 0, 60000]]) === 20, "two rows");
check(FINANCE("irr", [[-1000], [400], [""], [400], [400]]) === FINANCE("irr", "-1000 400 400 400"), "a blank in a column");
check(FINANCE("cap_table", [["name", "shares"], ["Asha", 6000000], ["Ravi", 4000000], ["", ""]]) === 10000000, "a table with headings");
check(FINANCE("cap_table", [["Asha=6000000"], ["Ravi=4000000"]]) === 10000000, "rows as text");
refused(() => FINANCE("emi", 1000000, 0.09, 12), "write 9");
refused(() => FINANCE("emi", 1000000, -0.09, 12), "write 9");
check(FINANCE("emi", 1000000, "0.5%", 12) > 0 && FINANCE("emi", 1000000, 0, 12) > 0, "a low rate as text, and zero");

// Reasons, not empty cells.
refused(() => FINANCE("emi", 1000000, 9), "months is missing");
refused(() => FINANCE("emi", 1000000, "", 12), "percent is missing");
refused(() => FINANCE("emi", 1, 2, 3, 2, 5), "inputs at most");
refused(() => FINANCE("emii", 1), "did you mean emi");
refused(() => FINANCE(""), "name of a function");
refused(() => FINANCE("__proto__"), "there is no");
refused(() => FINANCE("irr", "-100 -100"), "");
refused(() => FINANCE_STEPS("emi", [[1], [2]], 9, 12), "not a column");
check(FINANCE_LINK("emi", 1000000, 9, 12) === "https://blood-finance.pranavdhabale.workers.dev/see#emi?loan=1000000&percent=9&months=12", "a link");

// A column of loans: one request each, sent together, and blank rows stay blank.
kept.clear();
batches.length = 0;
const loans = [[1000000], [500000], [""], ["ten"]];
const column = plain(FINANCE("emi", loans, 9, 12));
check(column.length === 4 && column[0][0] === 87451.48 && column[1][0] > 0 && column[2][0] === "" && /^Error: loan/.test(column[3][0]), column);
check(batches.join() === "3", batches);
const across = plain(FINANCE("emi", [[1000000, 500000]], 9, 12));
check(across.length === 1 && across[0][0] === 87451.48, across);
const percents = plain(FINANCE("emi", 1000000, [[9], [0.09]], 12));
check(percents[0][0] === 87451.48 && /^Error: percent/.test(percents[1][0]), percents);
kept.clear();
batches.length = 0;
FINANCE("emi", Array.from({ length: 100 }, (_, i) => [100000 + i]), 9, 12);
check(batches.join() === "40,40,20", batches);
refused(() => FINANCE("emi", [[1], [2]], [[1], [2], [3]], 12), "same length");

// The cache: the same question is asked once.
kept.clear();
sent.length = 0;
FINANCE("emi", 1000000, 9, 12);
FINANCE("emi", "1000000", 9, 12);
check(sent.length === 1, "kept");

// When the service is not well.
kept.clear();
broken = 503;
refused(() => FINANCE("emi", 1000000, 9, 12), "HTTP 503");
broken = "offline";
refused(() => FINANCE("emi", 1000000, 9, 12), "cannot be reached");
broken = null;
check(FINANCE("emi", 1000000, 9, 12) === 87451.48, "a failure is not kept");

// The list.
check(plain(FINANCE_LIST()).length === catalogue.length + 1, "all");
check(plain(FINANCE_LIST("loan")).some((row) => row[0] === "emi" && row[2] === "loan, percent, months, [round]"), "loan");
check(plain(FINANCE_LIST("emi"))[2][0] === "loan", "one function");
refused(() => FINANCE_LIST("zzz"), "no function fits");

// Every example of the guide.
const guide = readGuide(`${root}connect/sheets/README.md`, toDate);
for (const { formula, result } of guide.formulas) {
  const { name, args } = parseFormula(formula, guide.sheet);
  const values = args.map((a) => a ?? "");
  let got;
  try {
    const out = plain(context[name](...values));
    got = !Array.isArray(out) ? String(out) : out.length && name === "FINANCE" ? out.map((r) => r.join(", ")).join("; ") : out.at(-1).join(" | ").trim();
  } catch (trouble) {
    got = `error: ${trouble.message}`;
  }
  check(got.replace(/\s+/g, " ") === result.replace(/\s+/g, " "), `README ${formula} gives "${got}"`);
}
check(guide.formulas.length >= 8, "the guide has lost its examples");

console.log(`sheets: ${catalogue.length} functions, ${checks} checks, all good`);
