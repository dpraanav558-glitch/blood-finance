// Many requests of nonsense. The tool must answer each one with a reply, and must never trap.
//   node tool/rubbish.mjs [--cases 100000] [--seed 1]
import { fileURLToPath } from "node:url";
import { load } from "./host.mjs";

const option = (name, fallback) => {
  const at = process.argv.indexOf(`--${name}`);
  return at < 0 ? fallback : process.argv[at + 1];
};
const CASES = Number(option("cases", 100000));
let state = (Number(option("seed", 1)) * 2654435761) >>> 0 || 1;
const random = () => { state ^= state << 13; state >>>= 0; state ^= state >>> 17; state ^= state << 5; state >>>= 0; return state / 4294967296; };
const whole = (low, high) => low + Math.floor(random() * (high - low + 1));
const one = (list) => list[whole(0, list.length - 1)];
const some = (n, make) => Array.from({ length: n }, make);

const path = option("tool", fileURLToPath(new URL("finance.wasm", import.meta.url)));
let tool = await load(path);
const catalog = JSON.parse(tool('{"catalog":true}')).functions;

const NASTY = ["", " ", "0", "-1", "-0", "1", "2", "12", "100", "101", "1200", "1201", "10000", "100000", "4294967295", "4294967296", "1000000000",
  "18446744073709551616", "9999999999999999999999999999", "0.0000000000000000000000000001", "-9999999999999999999999999999", "1e9", "1,0000", "10,00,000",
  "9%", "%", "abc", "null", "true", "yes", "no", "2026-02-29", "2024-02-29", "0000-01-01", "9999-12-31", "2026-13-01", "=", "==", ";", ";;;", "|", "\t",
  "\n", "\u0000", "é₹😀", "@x", "-", "--", "none", "2 up", "29", "28 half even", "a=b=c=d=e=f=g", "2026-01-01=1", "2026-01-01=-1 2026-01-01=1", "[", "{", "\"", "\\"];
const word = () => (random() < 0.7 ? one(NASTY) : random() < 0.5 ? String(whole(-1000, 100000)) : some(whole(1, 6), () => one(NASTY)).join(one([" ", ";", "="])));
const value = (depth = 0) => {
  const r = random();
  if (r < 0.65 || depth > 2) return word();
  if (r < 0.7) return whole(-5, 5000);
  if (r < 0.72) return null;
  if (r < 0.74) return random() < 0.5;
  if (r < 0.9) return some(whole(0, 5), () => value(depth + 1));
  return Object.fromEntries(some(whole(0, 4), () => [one(["name", "value", "date", "amount", "shares", "percent", "x"]), value(depth + 1)]));
};
const sensible = (i) => {
  if (random() < 0.35) return value();
  if (i.kind === "choice") return one(i.choices).name;
  if (i.kind === "date") return one(["2026-01-01", "2026-06-30", "2027-03-31", "2000-02-29", "9999-12-31", "0001-01-01"]);
  if (i.kind === "yesno") return one(["yes", "no"]);
  if (i.kind === "numbers") return some(whole(0, 20), () => one(NASTY.slice(2, 22))).join(" ");
  if (i.kind === "dated") return some(whole(0, 6), () => `${one(["2026-01-01", "2027-01-01", "0001-01-01", "9999-12-31"])}=${one(NASTY.slice(2, 22))}`).join(" ");
  if (i.kind === "rows") return some(whole(0, 5), () => i.columns.map((c) => sensible(c)).join("=")).join(";");
  if (i.kind === "round") return one(["0", "2", "28", "0 up", "2 down", "none", "29"]);
  return one(NASTY.slice(0, 25));
};

const TEXTS = catalog.flatMap((f) => (f.inputs.some((i) => i.file) ? Object.values(f.example) : []));
function request() {
  const r = random();
  if (r < 0.04) return new Uint8Array(some(whole(0, 60), () => whole(0, 255)));
  const f = one(catalog);
  const filled = () => Object.fromEntries(f.inputs.filter((i) => i.required || random() < 0.5).map((i) => {
    if (i.file) {
      let text = f.example[i.name];
      if (random() < 0.7) { const at = whole(0, text.length); text = text.slice(0, at) + one(["", "<", ">", "&", "\"", "0", "9999999999999999999999999999", "</a>", "-"]) + text.slice(at + whole(0, 30)); }
      return [i.name, random() < 0.1 ? one(TEXTS) : text];
    }
    return [i.name, sensible(i)];
  }));
  let q;
  if (r < 0.65) q = { do: f.name, with: filled(), style: one(["indian", "international"]) };
  else if (r < 0.7) q = { do: one([f.name, "x", "", 5, null]), with: value(), style: value() };
  else if (r < 0.82) q = { args: [one([f.name, "list", "help", "mcp", "x"]), ...some(whole(0, 7), () => (random() < 0.2 ? `--${one([...f.inputs.map((i) => i.name), "json", "value", "style", "help", "x"])}` : word()))], files: random() < 0.3 ? { x: value(), "-": word() } : undefined };
  else if (r < 0.93) q = { mcp: { jsonrpc: "2.0", id: one([1, "a", null, {}, 1.5]), method: one(["tools/call", "tools/list", "initialize", "ping", "server/discover", "x", 7]), params: one([value(), { name: one(["finance_find", "finance_help", "finance_calculate", "x"]), arguments: one([value(), { function: f.name, inputs: filled(), style: value(), words: word() }]) }]) } };
  else q = { [one(["do", "with", "args", "mcp", "catalog", "files", "x"])]: value(), [one(["do", "with", "args", "files"])]: value() };
  let text = JSON.stringify(q);
  if (random() < 0.05) { const at = whole(0, text.length); text = text.slice(0, at) + one(["", "{", "}", "[", "]", ",", "\"", "\\", "1e999", "[[[[[[[[[["]) + text.slice(at + whole(0, 5)); }
  return text;
}

let traps = 0, slowest = 0, slow = "";
const started = performance.now();
for (let n = 0; n < CASES; n++) {
  const q = request();
  const before = performance.now();
  try {
    const reply = tool(q);
    if (reply !== "null") JSON.parse(reply);
  } catch (error) {
    traps++;
    if (traps <= 10) console.log(`TRAP ${error.message}\n  ${typeof q === "string" ? q.slice(0, 600) : q}`);
    tool = await load(path); // a trapped instance is not to be trusted
  }
  const took = performance.now() - before;
  if (took > slowest) { slowest = took; slow = String(q).slice(0, 300); }
}
console.log(`${CASES} requests of nonsense, ${traps} traps, ${((performance.now() - started) / 1000).toFixed(1)} s; the slowest took ${slowest.toFixed(0)} ms:\n  ${slow}`);
process.exit(traps ? 1 : 0);
