// Runs every example of docs/connect.md with the native command and compares what comes back.
//
//   blood build tool.main --release -o blood-finance
//   node tool/docs_check.mjs ./blood-finance [guide.md]
//
// ```console blocks: lines with "$ " are typed, the lines below are what comes back.
// ```mcp blocks: lines with "> " go to `blood-finance mcp`, lines with "< " come back; "..." means more follows.
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, symlinkSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const command = resolve(process.argv[2] ?? "blood-finance");
const guide = resolve(process.argv[3] ?? join(here, "..", "docs", "connect.md"));

const work = mkdtempSync(join(tmpdir(), "guide-"));
symlinkSync(command, join(work, "blood-finance"));
const env = { ...process.env, PATH: `${work}:${process.env.PATH}` };

const clean = (text) => text.split("\n").map((line) => line.trimEnd()).join("\n").replace(/\n+$/, "");
let checked = 0;
let wrong = 0;

function compare(what, want, got) {
  checked += 1;
  if (clean(want) === clean(got)) return;
  wrong += 1;
  console.log(`differs: ${what}\n--- the guide says\n${want}\n--- it gives\n${got}`);
}

function consoleBlock(lines) {
  const steps = [];
  for (const line of lines) {
    if (line.startsWith("$ ")) steps.push({ typed: line.slice(2), out: [] });
    else steps.at(-1).out.push(line);
  }
  let code = 0;
  for (const { typed, out } of steps) {
    if (typed === "echo $?") {
      compare(typed, out.join("\n"), String(code));
      continue;
    }
    // Nothing else of a shell is run from a guide.
    if (!/^(blood-finance|echo) /.test(typed)) throw new Error(`the guide has a command that is not checked: ${typed}`);
    const ran = spawnSync("sh", ["-c", `${typed} 2>&1`], { cwd: work, env, encoding: "utf8" });
    code = ran.status;
    compare(typed, out.join("\n"), ran.stdout);
  }
}

function mcpBlock(lines) {
  const sent = lines.filter((l) => l.startsWith("> ")).map((l) => l.slice(2));
  const want = lines.filter((l) => l.startsWith("< ")).map((l) => l.slice(2));
  const ran = spawnSync(command, ["mcp"], { input: sent.join("\n") + "\n", encoding: "utf8" });
  const got = clean(ran.stdout).split("\n");
  compare("the number of replies", String(want.length), String(got.length));
  want.forEach((reply, i) => {
    const short = reply.endsWith("...") ? reply.slice(0, -3).trimEnd() : null;
    const back = got[i] ?? "";
    compare(`reply ${i + 1}`, short ?? reply, short === null ? back : back.slice(0, short.length));
  });
}

const text = readFileSync(guide, "utf8").replaceAll("\r\n", "\n");
for (const [, kind, body] of text.matchAll(/^```(console|mcp|json)\n([\s\S]*?)^```$/gm)) {
  if (kind === "console") consoleBlock(body.replace(/\n$/, "").split("\n"));
  else if (kind === "mcp") mcpBlock(body.split("\n"));
  else {
    JSON.parse(body);
    checked += 1;
  }
}
rmSync(work, { recursive: true, force: true });
console.log(`${checked} examples of the guide checked, ${wrong} differ`);
process.exit(wrong === 0 && checked > 0 ? 0 : 1);
