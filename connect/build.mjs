#!/usr/bin/env node
// Makes everything of the JavaScript package and the web API that depends on the core. Run it after every change
// of the library:
//
//   blood build tool.exports --target wasm32-unknown-unknown --emit cdylib --release --opt z --lto full -o tool.wasm
//   node connect/build.mjs tool.wasm
//
// Without a file name it starts from the core that is there (page/get/finance.wasm).
// With --check it writes nothing and fails when a file that is in the repository is out of date.

import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { bind } from "./npm/core.js";
import { openapi, PUBLIC } from "./web/openapi.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const at = (...parts) => join(root, ...parts);
const check = process.argv.includes("--check");
const source = process.argv.slice(2).find((word) => !word.startsWith("--"));
const core = at("page", "get", "finance.wasm");

if (source) {
  mkdirSync(at("page", "get"), { recursive: true });
  if (resolve(source) !== core) copyFileSync(source, core);
}
if (!existsSync(core)) {
  console.error("there is no core yet: node connect/build.mjs <the .wasm built from tool/>");
  process.exit(1);
}

const ask = bind(new WebAssembly.Instance(new WebAssembly.Module(readFileSync(core))));
const { version, functions } = JSON.parse(ask('{"catalog":true}'));
const manifest = JSON.parse(readFileSync(at("connect", "npm", "package.json"), "utf8"));
if (manifest.version !== version) {
  console.error(`the core is version ${version} and connect/npm/package.json says ${manifest.version}`);
  process.exit(1);
}

const HEAD = "// Made by connect/build.mjs from the catalogue of the core. Do not edit.\n";

/* ---------- names.js ---------- */

const names = `${HEAD}export const version = ${JSON.stringify(version)};
export const names = [
${functions.map((f) => `  ${JSON.stringify(f.name)},`).join("\n")}
];
/** Short names that people in finance know, and the functions that they open. */
export const short = {
${functions.flatMap((f) => (f.also ?? []).map((one) => `  ${one}: ${JSON.stringify(f.name)},`)).join("\n")}
};
`;

/* ---------- index.d.ts ---------- */

const quote = JSON.stringify;
const comment = (indent, lines) => {
  const safe = lines.map((line) => line.replaceAll("*/", "*\\/"));
  return safe.length === 1
    ? `${indent}/** ${safe[0]} */\n`
    : `${indent}/**\n${safe.map((line) => `${indent} * ${line}`).join("\n")}\n${indent} */\n`;
};
const pascal = (name) => name.replace(/(^|_)([a-z0-9])/g, (_, __, letter) => letter.toUpperCase());
const key = (name) => (/^[A-Za-z_]\w*$/.test(name) ? name : quote(name));

function typeOf(input) {
  switch (input.kind) {
    case "number":
    case "percent":
    case "whole":
      return "Num";
    case "yesno":
      return 'boolean | "yes" | "no"';
    case "choice":
      return input.choices.map((choice) => quote(choice.name)).join(" | ");
    case "numbers":
      return "ReadonlyArray<Num> | string";
    case "dated":
      return "ReadonlyArray<{ date: string; amount: Num } | readonly [string, Num]> | string";
    case "rows": {
      const cells = input.columns.map((c) => `${key(c.name)}${c.required ? "" : "?"}: ${typeOf(c)}`).join("; ");
      return `ReadonlyArray<{ ${cells} } | ReadonlyArray<Num | boolean>> | string`;
    }
    default: // text, date, round
      return "string";
  }
}

function inputComment(input) {
  const lines = [input.about];
  for (const choice of input.choices ?? []) lines.push(`- \`${choice.name}\`: ${choice.about}`);
  for (const column of input.columns ?? []) lines.push(`- column \`${column.name}\`: ${column.about}`);
  if (input.default !== undefined) lines.push(`Left out: \`${input.default}\`.`);
  return lines;
}

const interfaces = functions.map((f) => {
  const fields = f.inputs
    .map((input) => `${comment("  ", inputComment(input))}  ${key(input.name)}${input.required ? "" : "?"}: ${typeOf(input)};\n`)
    .join("");
  return `export interface ${pascal(f.name)}Inputs {\n${fields}}\n`;
});

const methods = functions.map((f) => {
  const optional = f.inputs.some((input) => input.required) ? "" : "?";
  const example = Object.entries(f.example)
    .map(([name, value]) => `${key(name)}: ${quote(value.length > 60 ? `${value.slice(0, 57)}...` : value)}`)
    .join(", ");
  const lines = [f.asks, `${f.group}. Gives ${f.gives}.`];
  if (f.example_value !== null) lines.push(`Example: \`finance.${f.name}({ ${example} })\` gives the value "${f.example_value}".`);
  const answer = f.example_value === null ? "any" : "string";
  return `${comment("  ", lines)}  ${f.name}<S extends Show = "answer">(inputs${optional}: ${pascal(f.name)}Inputs | Positional, options?: Options<S>): Promise<Shown<S, ${answer}>>;\n`;
});

const types = `${HEAD}
/** A number: as text, with or without separators ("10,00,000"), or as a JavaScript number. Text keeps every digit. */
export type Num = string | number | bigint;

/** The inputs in the order of the catalogue. */
export type Positional = ReadonlyArray<unknown>;

/** How much comes back: the number, the working as text, or every step as data. */
export type Show = "answer" | "steps" | "full";

export interface Options<S extends Show = Show> {
  /** How much comes back. Left out: "answer". */
  show?: S;
  /** The link to the working on the website, with "steps" and "full". false: none. An address: your own page. */
  link?: boolean | string;
  /** How numbers look in the text: 10,00,000.50 (the default), 1,000,000.50, 1.000.000,50, 1 000 000,50, 1'000'000.50 or 1000000.50. */
  style?: "indian" | "international" | "european" | "spaced" | "swiss" | "plain";
}

export interface Working {
  /** The one number that the question asks for, as text, or null when there is no single one. */
  value: string | null;
  /** What a person reads first: a table or a working. */
  text: string;
  /** The working, when \`text\` is a table, and otherwise null. */
  steps: string | null;
  /** Opens this working on the website, or null. */
  link: string | null;
}

export interface Result extends Working {
  /** Everything, as data. Numbers in it are text. */
  answer: any;
}

/** What a call gives: the number as text, or data when there is no single number; a working; or everything. */
export type Shown<S extends Show, A = any> = S extends "answer" ? A : S extends "steps" ? Working : Result;

/** A calculation that was refused. */
export class FinanceError extends Error {
  constructor(message: string, input?: string | null, name?: string | null);
  /** The input at fault, when one is. */
  input: string | null;
  /** The function that was asked. */
  function: string | null;
}

export interface CatalogInput {
  name: string;
  kind: "number" | "whole" | "percent" | "date" | "text" | "yesno" | "choice" | "numbers" | "dated" | "rows" | "round";
  about: string;
  required: boolean;
  default?: string;
  file?: boolean;
  choices?: { name: string; about: string }[];
  columns?: CatalogInput[];
}

export interface CatalogFunction {
  name: string;
  group: string;
  asks: string;
  gives: string;
  inputs: CatalogInput[];
  example: Record<string, string>;
  example_value: string | null;
}

${interfaces.join("\n")}
export interface Finance {
${methods.join("\n")}
${functions.flatMap((f) => (f.also ?? []).map((one) => `  /** The same as \`${f.name}\`. */\n  ${one}: Finance["${f.name}"];\n`)).join("")}}

export type FunctionName = keyof Finance;

/** Every function of the catalogue as a method. */
export const finance: Readonly<Finance>;

/** Works out one function by its name. Throws FinanceError when the calculation is refused. */
export function calculate<S extends Show = "answer">(name: FunctionName | (string & {}), inputs?: object | Positional, options?: Options<S>): Promise<Shown<S>>;

/** Sets what every call uses that says nothing else, such as { link: false }. */
export function configure(options: Options): void;

/** What each function asks, takes and gives, with an example. */
export function catalog(): Promise<CatalogFunction[]>;

/** One request of the protocol as JSON text, and the reply as JSON text. For your own transport, such as MCP. */
export function request(text: string): Promise<string>;

/** Gives the core yourself: the bytes of finance.wasm, a WebAssembly.Module, a Response or a URL. */
export function load(source?: BufferSource | WebAssembly.Module | Response | URL | string | PromiseLike<Response>): Promise<void>;

export const version: string;
`;

/* ---------- connect/web/gen.js ---------- */

const index = JSON.stringify({
  ok: true,
  about: "blood-finance: finance that shows its work. Every function works out one question and shows every step.",
  how: {
    ask: `${PUBLIC}/api/emi?loan=1000000&percent=9&months=12`,
    how_much: "show=answer (the number, the default), show=steps (the working as text) or show=full (every step as data)",
    plain_text: "add &as=text",
    no_link: "add &link=no",
    post: "POST /api/<function> with the inputs as a JSON object",
    openapi: `${PUBLIC}/openapi.json`,
    mcp: `${PUBLIC}/mcp`,
  },
  privacy: "What you send leaves your computer. Nothing is stored or logged by this service.",
  version,
  functions,
});

const gen = `${HEAD}export const names = new Set(${JSON.stringify(functions.flatMap((f) => [f.name, ...(f.also ?? [])]))});
// The functions that take a whole file as text. Their requests may be larger.
export const fileFunctions = new Set(${JSON.stringify(
  functions.filter((f) => f.inputs.some((input) => input.file)).map((f) => f.name),
)});
export const index = ${JSON.stringify(index)};
export const openapi = ${JSON.stringify(JSON.stringify(openapi(version, functions)))};
`;

/* ---------- write, or compare ---------- */

const files = [
  [at("connect", "npm", "names.js"), names],
  [at("connect", "npm", "index.d.ts"), types],
  [at("connect", "web", "gen.js"), gen],
];

// The package also needs the core and the licence beside it. They are copies, and not committed.
copyFileSync(core, at("connect", "npm", "finance.wasm"));
for (const file of ["LICENSE", "NOTICE"]) copyFileSync(at(file), at("connect", "npm", file));

if (check) {
  // Git on Windows may change line ends, so they do not count here.
  const old = files.filter(([path, text]) => !existsSync(path) || readFileSync(path, "utf8").replaceAll("\r\n", "\n") !== text);
  if (old.length) {
    for (const [path] of old) console.error(`out of date: ${path}`);
    console.error("run: node connect/build.mjs");
    process.exit(1);
  }
  console.log("the generated files are up to date");
} else {
  for (const [path, text] of files) writeFileSync(path, text);
  const work = mkdtempSync(join(tmpdir(), "blood-finance-pack-"));
  const npm = process.platform === "win32" ? "npm.cmd" : "npm";
  execFileSync(npm, ["pack", "--silent", "--pack-destination", process.platform === "win32" ? `"${work}"` : work], {
    cwd: at("connect", "npm"),
    stdio: ["ignore", "ignore", "inherit"],
    shell: process.platform === "win32",
  });
  mkdirSync(at("page", "get"), { recursive: true });
  const packed = at("page", "get", "blood-finance.tgz");
  copyFileSync(join(work, `blood-finance-${version}.tgz`), packed);
  rmSync(work, { recursive: true, force: true });
  console.log(`${functions.length} functions, version ${version}; packed into page/get/blood-finance.tgz`);
}
