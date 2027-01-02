// node connect/excel/test.mjs [core.wasm]
// Runs the add-in's scripts with stand-ins for the objects of Office, and the real core. Then checks the files.
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { corePath, functions, load, root } from "../lib/core.mjs";
import { argumentsOf } from "../lib/examples.mjs";
import { parseFormula, readGuide } from "../lib/guide.mjs";
import { excelName, manifest, metadata } from "./generate.mjs";

const page = `${root}page/excel`;
const wasmPath = corePath(process.argv[2]);
const ask = load(wasmPath);
const catalogue = functions(ask);

let checks = 0;
function check(condition, what) {
  checks++;
  if (!condition) throw new Error(typeof what === "string" ? what : JSON.stringify(what));
}

/** A date cell holds the number of the day. */
const toDate = (text) => (Date.parse(`${text}T00:00:00Z`) - Date.UTC(1899, 11, 30)) / 86400000;

/* ---------- the stand-ins ---------- */

const sheets = new Map(); // sheet name -> { "A1": value }
let excelBroken = false;
let reads = 0;
let date1904 = false;
const associated = new Map();
let fetches = 0;
let fetchFails = false;

const cellsOf = (sheet, address) => {
  const [a, b = a] = address.replaceAll("$", "").split(":");
  const out = [];
  for (let r = Number(a.slice(1)); r <= Number(b.slice(1)); r++) {
    const row = [];
    for (let c = a.charCodeAt(0); c <= b.charCodeAt(0); c++) row.push(sheets.get(sheet)?.[String.fromCharCode(c) + r] ?? "");
    out.push(row);
  }
  return out;
};

class CustomError {
  constructor(code, message) {
    this.code = code;
    this.message = message;
  }
}

const context = vm.createContext({
  TextEncoder,
  TextDecoder,
  URL,
  WebAssembly,
  fetch: async (url) => {
    fetches++;
    check(String(url).endsWith("get/finance.wasm"), String(url));
    if (fetchFails) return { ok: false, status: 404 };
    const bytes = readFileSync(wasmPath);
    return { ok: true, arrayBuffer: async () => bytes };
  },
  CustomFunctions: {
    associate(id, fn) {
      check(!associated.has(id), `${id} twice`);
      associated.set(id, fn);
    },
    Error: CustomError,
    ErrorCode: { invalidValue: "#VALUE!", notAvailable: "#N/A" },
  },
  Excel: {
    RequestContext: class {
      constructor() {
        this.workbook = {
          worksheets: {
            getItem: (sheet) => ({
              getRange: (address) => ({ load() {}, get values() { reads++; return cellsOf(sheet, address); } }),
            }),
          },
          functions: { date: () => ({ load() {}, value: date1904 ? 0 : 1462 }) },
        };
      }
      async sync() {
        if (excelBroken) throw new Error("no Excel");
      }
    },
  },
});
context.self = context;
const script = (name) => new vm.Script(readFileSync(`${page}/${name}`, "utf8"), { filename: name }).runInContext(context);
const start = () => {
  associated.clear();
  script("table.js");
  script("functions.js");
};
start();

const plain = (x) => JSON.parse(JSON.stringify(x));
const meta = JSON.parse(readFileSync(`${page}/functions.json`, "utf8"));
const byId = new Map(meta.functions.map((f) => [f.id, f]));

/** Calls a function as Excel would: every declared input, null when left out, then the invocation. */
async function excel(id, args, addresses = []) {
  const declared = byId.get(id).parameters;
  const invocation = { parameterAddresses: addresses };
  if (id === "STEPS" || id === "LINK") {
    const [first, ...rest] = args;
    const matrices = rest.map((a) => (a === null || Array.isArray(a) ? a : [[a]]));
    return plain(await associated.get(id)(first, matrices, invocation));
  }
  if (id === "LIST") return plain(await associated.get(id)(args[0] ?? null));
  check(args.length <= declared.length, `${id}: ${args.length} inputs`);
  const full = declared.map((p, i) => {
    const a = args[i] ?? null;
    return a !== null && p.dimensionality === "matrix" && !Array.isArray(a) ? [[a]] : a;
  });
  return plain(await associated.get(id)(...full, invocation));
}

async function refused(work, part, code = "#VALUE!") {
  try {
    await work();
  } catch (trouble) {
    check(trouble instanceof CustomError, `not an Excel error: ${trouble.stack || trouble}`);
    check(trouble.code === code && trouble.message.includes(part), `wanted "${part}", got ${trouble.code} "${trouble.message}"`);
    return;
  }
  check(false, `not refused: ${part}`);
}

/* ---------- every function ---------- */

check(associated.size === catalogue.length + 3 && meta.functions.length === catalogue.length + 3, "the files are older than the core: run connect/generate.mjs");
check(JSON.stringify(meta) === JSON.stringify(metadata(catalogue)), "functions.json is older than the core");
for (const entry of catalogue) {
  const id = excelName(entry.name);
  const reply = JSON.parse(ask({ do: entry.name, with: entry.example }));
  let text = reply.text.replace(/\n+$/, "");
  if (reply.steps !== null) text += `\n\n${reply.steps.replace(/\n+$/, "")}`;
  for (const ranges of [false, true]) {
    const args = argumentsOf(entry, { ranges, toDate, gap: null });
    const label = `${entry.name}${ranges ? " (ranges)" : ""}`;
    try {
      if (entry.example_value === null) {
        await refused(() => excel(id, args), "no single number");
      } else {
        const got = await excel(id, args);
        check(got.length === 1 && (String(got[0][0]) === entry.example_value || got[0][0] === Number(entry.example_value)), `${label}: ${got} and not ${entry.example_value}`);
      }
      const steps = await excel("STEPS", [entry.name, ...args]);
      check(steps.map((r) => r[0]).join("\n") === text, `${label}: another working`);
    } catch (trouble) {
      throw new Error(`${label}: ${trouble.message}\n${JSON.stringify(args).slice(0, 400)}`);
    }
  }
}
check(fetches === 1, "the core is loaded once");

/* ---------- cells ---------- */

const value = async (id, args, addresses) => (await excel(id, args, addresses))[0][0];
check((await value("EMI", [1000000, 9, 12])) === 87451.48, "emi");
check((await value("EMI", ["10,00,000", "9%", "12"])) === 87451.48, "text");
check((await value("EMI", [1000000, 9, 12, ""])) === 87451.48, "an empty text as an optional input");
check((await value("XIRR", [[[toDate("2026-04-10"), -50000], [toDate("2027-04-10"), 60000], ["", ""]]])) === 20, "date serials");
check((await value("XIRR", [[["Date", "Amount"], [toDate("2026-04-10"), -50000], [toDate("2027-04-10"), 60000]]])) === 20, "headings");
check((await value("XIRR", [[[toDate("2026-04-10") + 0.75, -50000], [toDate("2027-04-10"), 60000]]])) === 20, "a time of day is left away");
const days = async (from, to) => value("DAYS", [from, to, "act365"]);
check((await days(1, 61)) === (await days("1900-01-01", "1900-03-01")), "before March 1900");
check((await days(59, 61)) === (await days("1900-02-28", "1900-03-01")), "around the day that never was");
await refused(() => days(60, 100), "not a date");
await refused(() => days(-1, 100), "not a date");
await refused(() => value("EMI", [1000000, 0.09, 12]), "write 9");
check((await value("EMI", [1000000, "0.5%", 12])) > 0, "a low rate as text");
await refused(() => value("EMI", [1000000, 9]), "months is missing");
await refused(() => value("EMI", [[[1], [2]], 9, 12]), "one cell");
await refused(() => excel("STEPS", ["emii", 1]), "did you mean emi");
check((await excel("LINK", ["emi", 1000000, 9, 12]))[0][0] === "https://blood-finance.pranavdhabale.workers.dev/see#emi?loan=1000000&percent=9&months=12", "LINK");
await refused(() => excel("STEPS", ["emi", 1, 2, 3, 2, 5]), "inputs at most");

// A blank cell that arrives as 0 is read as blank, and a real 0 stays 0.
sheets.set("My 'loans'", { A1: 1000000, B1: 9, C1: 12, A2: -1000, A3: 400, A5: 400, A6: 400 });
const at = (cells) => `'My ''loans'''!${cells}`;
reads = 0;
check((await value("EMI", [1000000, 9, 12, 0], ["", "", "", at("D1")])) === 87451.48, "a blank round cell");
check(reads === 1, "the cell was read");
check((await value("EMI", [1000000, 9, 12, 0], ["", "", "", ""])) === 87451, "0 typed into the formula is 0 places");
const column = [[-1000], [400], [0], [400], [400]];
const blankInside = await value("IRR", [column], [at("A2:A6")]);
check(blankInside === (await value("IRR", ["-1000 400 400 400"])), "a blank inside a list");
sheets.get("My 'loans'").A4 = 0;
check((await value("IRR", [column], [at("A2:A6")])) === (await value("IRR", ["-1000 400 0 400 400"])), "a real 0 inside a list");
sheets.get("My 'loans'").A4 = undefined;
const viaSteps = await excel("STEPS", ["irr", column], ["", at("A2:A6")]);
check(viaSteps.map((r) => r[0]).join("\n") === (await excel("STEPS", ["irr", "-1000 400 400 400"])).map((r) => r[0]).join("\n"), "blanks in STEPS");
excelBroken = true;
await refused(() => value("IRR", [column], [at("A2:A6")]), "could not check");
excelBroken = false;

// A workbook that counts from 1904.
start();
date1904 = true;
const in1904 = await value("XIRR", [[[toDate("2026-04-10") - 1462, -50000], [toDate("2027-04-10") - 1462, 60000]]]);
check(in1904 === 20, `1904 ${in1904}`);
check((await excel("STEPS", ["days", toDate("2026-01-01") - 1462, toDate("2026-07-01") - 1462, "act365"])).join("\n")
  === (await excel("STEPS", ["days", "2026-01-01", "2026-07-01", "act365"])).join("\n"), "1904 days");
date1904 = false;

// The list.
check((await excel("LIST", [])).length === catalogue.length + 1, "all");
check((await excel("LIST", ["loan"])).some((row) => row[0] === "EMI" && row[2] === "loan, percent, months, [round]"), "loan");
check((await excel("LIST", ["emi"]))[2][0] === "loan", "one function");
await refused(() => excel("LIST", ["zzz"]), "no function fits");

// The core cannot be loaded, and then it can.
start();
fetchFails = true;
await refused(() => value("EMI", [1000000, 9, 12]), "could not be loaded", "#N/A");
fetchFails = false;
check((await value("EMI", [1000000, 9, 12])) === 87451.48, "loaded at the second try");

/* ---------- the files ---------- */

for (const f of meta.functions) {
  check(/^[A-Z][A-Z0-9_.]{2,}$/.test(f.id) && f.name === f.id, `the name ${f.id}`);
  check(!/^[A-Z]{1,3}\d+$/.test(f.id), `${f.id} looks like a cell`);
  check(f.description.length <= 255, `${f.id}: a long description`);
  let optional = false;
  f.parameters.forEach((p, i) => {
    check(/^[a-z_0-9]+$/i.test(p.name) && p.description.length <= 255 && ["any", "string"].includes(p.type), `${f.id} ${p.name}`);
    check(!p.repeating || (i === f.parameters.length - 1 && p.dimensionality === "matrix"), "a repeating input is the last");
    if (p.optional || p.repeating) optional = true;
    else check(!optional, `${f.id}: a needed input after an optional one`);
  });
  check(!f.options?.requiresParameterAddresses || f.result.dimensionality === "matrix", "addresses need a matrix result");
}

const xml = readFileSync(`${page}/manifest.xml`, "utf8");
check(xml === manifest(), "manifest.xml is older than its generator");
// Well formed, and the order of the elements as in Microsoft's "manifest element ordering".
const stack = [];
const tree = [];
for (const [, close, name, attributes, self] of xml.replace(/<\?xml[^>]*\?>/, "").matchAll(/<(\/?)([A-Za-z:]+)((?:\s+[A-Za-z:]+="[^"<]*")*)\s*(\/?)>/g)) {
  if (close) check(stack.pop()?.name === name, `</${name}> does not close`);
  else {
    const node = { name, attributes: Object.fromEntries([...attributes.matchAll(/([A-Za-z:]+)="([^"]*)"/g)].map((m) => [m[1], m[2]])), children: [] };
    (stack.length ? stack.at(-1).children : tree).push(node);
    if (!self) stack.push(node);
  }
}
check(stack.length === 0 && tree.length === 1, "the XML is not closed");
const all = (node) => [node, ...node.children.flatMap(all)];
const nodes = all(tree[0]);
const find = (name) => nodes.filter((n) => n.name === name);
const order = (node, names) => {
  const got = node.children.map((c) => c.name);
  check(JSON.stringify(got) === JSON.stringify(names), `${node.name}: ${got}`);
};
order(tree[0], ["Id", "Version", "ProviderName", "DefaultLocale", "DisplayName", "Description", "IconUrl", "HighResolutionIconUrl", "SupportUrl", "AppDomains", "Hosts", "Requirements", "DefaultSettings", "Permissions", "VersionOverrides"]);
order(find("VersionOverrides")[0], ["Hosts", "Resources"]);
order(find("Host")[1], ["Runtimes", "AllFormFactors", "DesktopFormFactor"]);
order(find("ExtensionPoint")[0], ["Script", "Page", "Metadata", "Namespace"]);
order(find("DesktopFormFactor")[0], ["GetStarted", "FunctionFile", "ExtensionPoint"]);
order(find("Resources")[0], ["bt:Images", "bt:Urls", "bt:ShortStrings", "bt:LongStrings"]);
const ids = new Map(find("Resources")[0].children.flatMap((g) => g.children.map((c) => [c.attributes.id, [g.name, c.attributes.DefaultValue]])));
for (const node of nodes) {
  if (node.attributes.resid) check(ids.has(node.attributes.resid), `no resource ${node.attributes.resid}`);
}
for (const [id, [group, text]] of ids) {
  check(id.length <= 32, `the id ${id} is long`);
  check(text.length <= { "bt:Images": 2048, "bt:Urls": 2048, "bt:ShortStrings": 125, "bt:LongStrings": 250 }[group], `${id} is long`);
}
const guid = find("Id")[0];
check(/<Id>[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}<\/Id>/.test(xml) && guid, "Id");
for (const [, url] of xml.matchAll(/DefaultValue="(https:\/\/blood-finance[^"]*)"/g)) {
  const file = new URL(url).pathname.replace(/^\/excel\//, "") || "index.html";
  check(readFileSync(`${page}/${file}`).length > 0, `no file for ${url}`);
}

// The page keeps to the security policy: no script or style inside it.
const html = readFileSync(`${page}/index.html`, "utf8");
check(!/<script(?![^>]*\bsrc=)[^>]*>|<style|\sstyle=|\son[a-z]+=/i.test(html), "something inline in index.html");

// Every example of the guide and of the page.
const guide = readGuide(`${root}connect/excel/README.md`, toDate);
for (const { formula, result } of guide.formulas) {
  const { name, args } = parseFormula(formula, guide.sheet);
  const id = name.replace(/^FINANCE\./, "");
  let got;
  try {
    const out = await excel(id, args);
    got = id === "STEPS" ? out.at(-1)[0].trim() : out.map((r) => r.join(", ")).join("; ");
  } catch (trouble) {
    got = `error: ${trouble.message}`;
  }
  check(got.replace(/\s+/g, " ") === result.replace(/\s+/g, " "), `README ${formula} gives "${got}"`);
}
check(guide.formulas.length >= 8, "the guide has lost its examples");
for (const [formula] of html.matchAll(/^(?:<pre>)?=FINANCE\.[^<\n]+/gm)) {
  const { name, args } = parseFormula(formula.replace("<pre>", ""), new Map());
  await excel(name.replace("FINANCE.", ""), args);
  checks++;
}

// Microsoft's own tool, when it is there: it reads the manifest without the internet.
if (process.env.OFFICE_ADDIN_MANIFEST) {
  const out = execFileSync(process.execPath, [process.env.OFFICE_ADDIN_MANIFEST, "info", `${page}/manifest.xml`], { encoding: "utf8" });
  check(out.includes("blood-finance"), out);
  console.log(out.trim());
}

console.log(`excel: ${catalogue.length} functions, ${checks} checks, all good`);
