// Makes the guide to all functions from their descriptions: docs/functions/README.md with every name, and one page for
// each group with the inputs, the example and its working. So the guide can't say something else than the library does.
//   node docs/make/functions.mjs           writes the pages      (needs tool/finance.wasm: sh connect/make.sh)
//   node docs/make/functions.mjs --check   only says whether they are up to date
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { load } from "../../tool/host.mjs";

const at = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));
const ask = await load(at("../tool/finance.wasm"));
const { functions } = JSON.parse(ask('{"catalog":true}'));
const site = "https://blood-finance.pranavdhabale.workers.dev";

const groups = new Map();
for (const f of functions) (groups.get(f.group) ?? groups.set(f.group, []).get(f.group)).push(f);
const slug = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const cell = (text) => String(text).replaceAll("|", "\\|").replaceAll("\n", " ");
const upper = (text) => text[0].toUpperCase() + text.slice(1);

function inputs(f) {
  const rows = [];
  const row = (i, inside) => {
    const more = [];
    if (i.choices) more.push(i.choices.map((c) => `\`${c.name}\`${c.about ? ` (${c.about})` : ""}`).join(", "));
    if (i.default !== undefined) more.push(`left out: \`${i.default}\``);
    else if (!i.required) more.push("may be left out");
    rows.push(`| ${inside ? "in each row: " : ""}\`${i.name}\` | ${cell(upper(i.about))}${more.length ? `. ${cell(upper(more.join("; ")))}` : ""} |`);
    for (const c of i.columns ?? []) row(c, true);
  };
  for (const i of f.inputs) row(i, false);
  return rows.length ? `| Input | |\n|---|---|\n${rows.join("\n")}\n` : "";
}

const words = (v) => (/^[A-Za-z0-9.,%_=:@/+-]+$/.test(v) ? v : `'${v.replaceAll("'", "'\\''")}'`);

function page(name, list) {
  const out = [`# ${name}`, "", `<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->`, "", `[All functions](README.md)`, ""];
  for (const f of list) {
    const reply = JSON.parse(ask(JSON.stringify({ do: f.name, with: f.example, show: "steps", link: "yes" })));
    if (!reply.ok) throw new Error(`${f.name}: ${reply.error}`);
    const text = (reply.text.trimEnd() + (reply.steps ? `\n\n${reply.steps.trimEnd()}` : "")).split("\n");
    const long = text.length > 60;
    out.push(`## ${f.name}`, "", `**${f.asks}** It gives ${f.gives}.${f.also ? ` Also known as ${f.also.map((a) => `\`${a}\``).join(", ")}.` : ""}`, "", inputs(f));
    const command = `blood-finance ${f.name} ${Object.entries(f.example).map(([k, v]) => `--${k} ${words(v)}`).join(" ")}`;
    if (command.length < 400 && !f.inputs.some((i) => i.file)) out.push("```sh", command, "```", "");
    out.push("```", ...(long ? [...text.slice(0, 50), `... ${text.length - 50} more lines`] : text), "```", "");
    if (reply.link) out.push(`[Open this working](${reply.link.replace("https://blood-finance.pranavdhabale.workers.dev", site).replaceAll("(", "%28").replaceAll(")", "%29")})`, "");
  }
  return `${out.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd()}\n`;
}

const files = new Map();
const index = ["# All functions", "", "<!-- Made by docs/make/functions.mjs. -->", "", `${functions.length} functions in ${groups.size} groups. Each one answers a question, shows its working, and has the same name in every way in. How to call them: [all ways in](../connect.md).`, ""];
for (const [name, list] of groups) {
  files.set(`${slug(name)}.md`, page(name, list));
  index.push(`## [${name}](${slug(name)}.md)`, "", "| | |", "|---|---|");
  for (const f of list) index.push(`| [\`${f.name}\`](${slug(name)}.md#${f.name})${f.also ? ` (${f.also.join(", ")})` : ""} | ${cell(f.asks)} |`);
  index.push("");
}
files.set("README.md", `${index.join("\n").trimEnd()}\n`);

// The README has the number of functions, the areas and the parts between comments.
const list = readFileSync(at("make/list.csv"), "utf8").trim().split("\n").slice(1).map((line) => /^(?:"(?:[^"]|"")*"|[^,]*),([^,]*),([^,]*),/.exec(line).slice(1));
const PARTS = {
  1.2: "Base maths: time value, returns, statistics, chance, forecasts, working days, taxes without a country",
  1.3: "The accounts of one company: books, statements, stock, fixed assets, revenue, provisions, shares",
  1.4: "Groups of companies, foreign money, leases, financial instruments, bonds, interest rates over time",
  1.5: "Running a business: costs, prices, decisions, budgets, orders, working capital, pay",
  1.6: "Projects, more kinds of loans, credit cards, deposits, rent or buy, retirement",
  1.7: "Forecasts, more ways to value a company, more for startups",
  1.8: "Mergers, buyouts, going public, project finance, property, one report for one company",
  1.9: "Life tables, premiums, reserves, pensions, ratios for banks",
};
const parts = ["| Part | What is in it | Built |", "|---|---|---|", ...Object.entries(PARTS).map(([part, what]) => {
  const rows = list.filter((r) => r[1] === part), done = rows.filter((r) => r[0] === "done").length;
  return `| ${part} | ${what} | ${done === rows.length ? "all of it" : done ? `${done} of ${rows.length}` : "not yet"} |`;
}), "| 2.0 | A page for every function on the website, a search in everyday words, English and Hindi | not yet |"];
const areas = ["| Area | Functions | For example |", "|---|---|---|", ...[...groups].map(([name, all]) => `| [${name}](docs/functions/${slug(name)}.md) | ${all.length} | ${all.slice(0, 3).map((f) => `\`${f.name}\``).join(", ")} |`)];
const between = (text, name, inside, line) => text.replace(new RegExp(`<!-- ${name} -->[^]*?<!-- /${name} -->`), () => `<!-- ${name} -->${line}${inside}${line}<!-- /${name} -->`);
const readme = at("../README.md");
const before = readFileSync(readme, "utf8");
const after = between(between(between(before, "count", String(functions.length), ""), "areas", areas.join("\n"), "\n"), "parts", parts.join("\n"), "\n");

const folder = at("functions");
const old = existsSync(folder) ? readdirSync(folder) : [];
if (process.argv.includes("--check")) {
  const stale = [...files].filter(([f, text]) => !old.includes(f) || readFileSync(`${folder}/${f}`, "utf8") !== text).map(([f]) => f).concat(old.filter((f) => !files.has(f)), after === before ? [] : ["../README.md"]);
  console.log(stale.length ? `older than the library: ${stale.join(", ")}; run node docs/make/functions.mjs` : `${files.size} pages are up to date`);
  process.exit(stale.length ? 1 : 0);
}
mkdirSync(folder, { recursive: true });
for (const f of old) if (!files.has(f)) rmSync(`${folder}/${f}`);
for (const [f, text] of files) writeFileSync(`${folder}/${f}`, text);
writeFileSync(readme, after);
console.log(`${functions.length} functions on ${files.size} pages`);
