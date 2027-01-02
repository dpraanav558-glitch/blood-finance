// Is list.csv true? What it calls "done" must be in the catalogue of the core, and what the catalogue has must be in the
// list, unless it belongs to a country. Prints how much is done.
//   node docs/make/list.mjs            (asks tool/finance.wasm when it was built, or else the core that is in the repository)
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { load } from "../../tool/host.mjs";

const built = fileURLToPath(new URL("../../tool/finance.wasm", import.meta.url));
const ask = await load(existsSync(built) ? built : fileURLToPath(new URL("../../page/get/finance.wasm", import.meta.url)));
const groups = new Map(JSON.parse(ask('{"catalog":true}')).functions.map((f) => [f.name, f.group]));
const cells = (line) => [...line.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1] ?? m[2]).replaceAll('""', '"'));
const rows = readFileSync(new URL("list.csv", import.meta.url), "utf8").trim().split("\n").slice(1).map(cells);

const parts = new Map(), wrong = [], listed = new Set();
for (const [what, status, part, area, functions] of rows) {
  const count = parts.get(part) ?? parts.set(part, { done: 0, partly: 0, "to build": 0 }).get(part);
  if (!(status in count)) { wrong.push(`"${what}" has the status ${status}`); continue; }
  count[status] += 1;
  const names = functions.split(" ").filter(Boolean);
  for (const name of names) listed.add(name);
  if (status === "done") for (const name of names) if (!groups.has(name)) wrong.push(`${name} (${area}: ${what}) is called done, and the catalogue does not have it`);
  if (status === "to build") for (const name of names) if (groups.has(name)) wrong.push(`${name} (${area}) is there already, and the list says "to build"`);
}
for (const [name, group] of groups) if (!listed.has(name) && !/India/.test(group)) wrong.push(`${name} (${group}) is not in the list`);
for (const [part, c] of parts) console.log(`${part}  ${String(c.done).padStart(4)} done  ${String(c.partly).padStart(3)} partly  ${String(c["to build"]).padStart(4)} to build`);
const all = (s) => [...parts.values()].reduce((n, c) => n + c[s], 0);
console.log(`all  ${String(all("done")).padStart(4)} done  ${String(all("partly")).padStart(3)} partly  ${String(all("to build")).padStart(4)} to build; ${groups.size} functions in the catalogue`);
if (wrong.length) { console.log(wrong.join("\n")); process.exit(1); }
