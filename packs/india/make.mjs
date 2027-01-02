// Puts the files of `rules/` into the pack, because a library reads no files while it runs. Run it after each change:
//   node packs/india/make.mjs          writes rules_data.blood
//   node packs/india/make.mjs --check  only says whether rules_data.blood is up to date
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const here = new URL("./", import.meta.url);
const text = (path) => readFileSync(new URL(`rules/${path}`, here), "utf8").replaceAll("\r\n", "\n");
const blood = (s) => JSON.stringify(s).replaceAll("$", "\\$");

const files = readdirSync(new URL("rules/", here), { recursive: true }).map((f) => f.replaceAll("\\", "/")).filter((f) => f.endsWith(".csv") && f !== "index.csv").sort();
const index = text("index.csv");
const listed = index.split("\n").slice(1).filter(Boolean).map((line) => line.split(",")[0]);
for (const f of files) if (!listed.includes(f)) throw new Error(`rules/${f} is not in rules/index.csv`);
for (const f of listed) if (!files.includes(f)) throw new Error(`rules/index.csv lists ${f}, which is not there`);

const out = `// Made by make.mjs from the files in rules/. Change those, and not this.

namespace india

const RULES_INDEX: str = ${blood(index)}

/// The text of a file of rules, or nothing.
fn rules_text(file: str) -> Option<str> {
    match file {
${files.map((f) => `        ${blood(f)} => .Some(${blood(text(f))}),`).join("\n")}
        _ => .None,
    }
}
`;
const target = new URL("rules_data.blood", here);
if (process.argv.includes("--check")) {
    if (!existsSync(target) || readFileSync(target, "utf8") !== out) { console.log("rules_data.blood is older than rules/: node packs/india/make.mjs"); process.exit(1); }
    console.log(`rules_data.blood holds the ${files.length} files of rules/`);
} else {
    writeFileSync(target, out);
    console.log(`${files.length} files of rules are in rules_data.blood`);
}
