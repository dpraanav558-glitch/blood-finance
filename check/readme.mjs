// Is every printed block of the README and of the pages in docs really what the library prints? `...` stands for lines that were left out.
//
//   blood run example.main > example.txt
//   node check/readme.mjs example.txt
import { readFileSync } from "node:fs";

const printed = readFileSync(process.argv[2], "utf8").split("\n").map((line) => line.trimEnd());
const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
const readme = `${read("../README.md")}\n${read("../docs/guide.md")}\n${read("../docs/loans-and-bonds.md")}\n${read("../docs/companies.md")}\n${read("../docs/worth.md")}\n${read("../docs/saving.md")}\n${read("../docs/risk.md")}\n${read("../docs/startups.md")}\n${read("../docs/options.md")}\n${read("../docs/india.md")}\n${read("../docs/income-tax.md")}\n${read("../docs/reports.md")}`;
// Blocks with a language, such as ```sh, are commands or code and not output.
const blocks = [];
let open = null;
for (const line of readme.split("\n")) {
  if (!line.startsWith("```")) open?.push(line);
  else if (open) { if (open.printed) blocks.push(open); open = null; }
  else { open = []; open.printed = line === "```"; }
}

let wrong = 0;
for (const block of blocks) {
  let at = 0;
  for (const line of block) {
    if (line.trim() === "" || line.trim() === "...") continue;
    const next = printed.indexOf(line.trimEnd(), at);
    if (next < 0) { wrong += 1; console.log("not printed by the library:", line); } else at = next + 1;
  }
}
console.log(`${blocks.length} blocks, ${wrong} wrong lines`);
process.exit(wrong || !blocks.length ? 1 : 0);
