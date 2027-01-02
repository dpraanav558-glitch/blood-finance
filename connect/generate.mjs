#!/usr/bin/env node
// Writes everything of the spreadsheet connectors that depends on the functions, from the catalogue of the core:
//   node connect/generate.mjs path/to/finance.wasm
import { copyFileSync, mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { corePath, functions, KIND, load, root } from "./lib/core.mjs";
import { excelFiles } from "./excel/generate.mjs";

const wasm = corePath(process.argv[2]);
const list = functions(load(wasm));

const columnsOf = (input) => (input.columns || []).map((c) => [c.name, KIND[c.kind]]);
const choicesOf = (input) => [
  ...(input.choices || []).map((c) => `${c.name} = ${c.about}`),
  ...(input.columns || []).map((c) => `column ${c.name} = ${c.about}`),
].join("; ");

/** One function on one line: [group, question, inputs]. */
const line = (f) => JSON.stringify(f.name) + ": " + JSON.stringify([f.group, f.asks, f.inputs.map((i) => {
  const one = [i.name, KIND[i.kind], i.required ? 1 : 0, i.about + (i.default === undefined ? "" : ` (if left out: ${i.default})`), choicesOf(i)];
  if (i.columns) one.push(columnsOf(i));
  return one;
})]);

const script = `${root}connect/sheets/Code.gs`;
const text = readFileSync(script, "utf8");
const made = text.replace(/\/\/ <functions>\n[\s\S]*\/\/ <\/functions>\n/,
  () => `// <functions>\nvar FUNCTIONS = {\n${list.map(line).join(",\n")}\n};\n// </functions>\n`);
writeFileSync(script, made);
console.log(`sheets: ${list.length} functions`);

mkdirSync(`${root}page/get`, { recursive: true });
const beside = `${root}page/get/finance.wasm`;
let same = false;
try {
  same = realpathSync(wasm) === realpathSync(beside);
} catch {}
if (!same) copyFileSync(wasm, beside);
excelFiles(list);
