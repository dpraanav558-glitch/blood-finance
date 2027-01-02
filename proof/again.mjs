// Runs one proof with several sets of random cases, and prints one line for the record:
//
//   node proof/again.mjs tax 1000 1019
//   tax: 92423 cases, 0 wrong, seeds 1000 to 1019, output 3f6c…
//
// The last part is the SHA-256 of everything that the proof printed, in the order of the seeds and without the times in ms.
// The same commit and the same seeds give the same line on every computer. The records are in proof/records.

import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { availableParallelism } from "node:os";
import { fileURLToPath } from "node:url";

const [name, from, to] = process.argv.slice(2);
if (!/^[a-z_]+$/.test(name ?? "") || !/^\d+$/.test(from ?? "") || !/^\d+$/.test(to ?? "") || Number(to) < Number(from)) {
  console.error("node proof/again.mjs NAME FIRST_SEED LAST_SEED");
  process.exit(2);
}
const script = fileURLToPath(new URL(`${name}.mjs`, import.meta.url));
const seeds = Array.from({ length: to - from + 1 }, (_, i) => Number(from) + i);
const texts = [];
let next = 0, failed = false;

async function work() {
  while (next < seeds.length) {
    const i = next++;
    texts[i] = await new Promise((done) => execFile(process.execPath, [script, String(seeds[i])], { maxBuffer: 1 << 29 }, (error, out, err) => {
      if (error) {
        failed = true;
        console.error(`${name} ${seeds[i]} failed\n${(out + err).split("\n").filter((line) => /wrong|Error|^ {4}at/i.test(line)).slice(0, 12).join("\n")}`);
      }
      done(out);
    }));
  }
}
await Promise.all(Array.from({ length: Math.min(4, availableParallelism(), seeds.length) }, work));

let cases = 0, wrong = 0;
for (const text of texts) for (const m of text.matchAll(/^(\d+) cases, (\d+) wrong$/gm)) { cases += Number(m[1]); wrong += Number(m[2]); }
const print = createHash("sha256").update(texts.join("").replace(/\d+(\.\d+)? ms/g, "ms")).digest("hex");
console.log(`${name}: ${cases} cases, ${wrong} wrong, seeds ${from} to ${to}, output ${print}`);
process.exit(failed || wrong || !cases ? 1 : 0);
