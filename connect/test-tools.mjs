// What the two tests share. Not part of the package.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const windows = process.platform === "win32";

export const temporary = (name) => mkdtempSync(join(tmpdir(), `blood-finance-${name}-`));

let passed = 0;
let failed = 0;

/** One named check. A failure is printed, and the others still run. */
export async function check(name, work) {
  try {
    await work();
    passed += 1;
    console.log(`ok    ${name}`);
  } catch (error) {
    failed += 1;
    console.log(`FAIL  ${name}\n${error.stack ?? error}`);
  }
}

export function end() {
  console.log(`\n${passed} passed, ${failed} failed`);
  if (failed) process.exitCode = 1;
}

/** Runs npm and npx, which on Windows are command files and need a shell. */
export function npm(program, words, cwd, options = {}) {
  const quoted = windows ? words.map((word) => (/[\s&^%<>|;()"]/.test(word) ? `"${word.replaceAll('"', '""')}"` : word)) : words;
  return execFileSync(windows ? `${program}.cmd` : program, quoted, {
    cwd,
    encoding: "utf8",
    shell: windows,
    maxBuffer: 64 * 1024 * 1024,
    ...options,
  });
}

/** An empty project in a temporary folder, with these packages installed. */
export function project(name, packages, cwd = temporary(name)) {
  writeFileSync(join(cwd, "package.json"), JSON.stringify({ name, private: true, type: "module" }));
  npm("npm", ["install", "--no-audit", "--no-fund", "--loglevel", "error", ...packages], cwd);
  return cwd;
}

/** The fenced blocks of a guide: [{ lang, text }]. */
export function blocks(path) {
  const found = [];
  const lines = readFileSync(path, "utf8").replaceAll("\r\n", "\n").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const start = lines[i].match(/^```(\w*)$/);
    if (!start) continue;
    const end = lines.indexOf("```", i + 1);
    assert(end > i, `a block that does not end, at line ${i + 1} of ${path}`);
    found.push({ lang: start[1], text: lines.slice(i + 1, end).join("\n") });
    i = end;
  }
  return found;
}
