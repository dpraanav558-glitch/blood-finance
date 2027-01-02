// blood-finance: finance that shows its work. This file only carries requests to the core (finance.wasm) and
// replies back. It does no arithmetic, and numbers travel as text.

import { bind } from "./core.js";
import { names, version } from "./names.js";

export { version };

/** A calculation that was refused. `message` is the reason in words, `input` the input at fault, or null. */
export class FinanceError extends Error {
  constructor(message, input = null, name = null) {
    super(message);
    this.name = "FinanceError";
    this.input = input;
    this.function = name;
  }
}

let loading; // Promise of { module, ask }
let listed; // Promise of the catalogue

/** Reads finance.wasm from beside this file: from the disk, or over the web. */
async function beside() {
  const url = new URL("finance.wasm", import.meta.url);
  if (url.protocol === "file:") {
    // The name is in a variable, so that a bundler for browsers does not look for it.
    const files = "node:fs/promises";
    const { readFile } = await import(/* webpackIgnore: true */ /* @vite-ignore */ files);
    return readFile(url);
  }
  return fetch(url);
}

async function open(source) {
  let from = await (source ?? beside());
  if (typeof from === "string" || from instanceof URL) from = await fetch(from);
  if (typeof Response !== "undefined" && from instanceof Response) {
    if (!from.ok) throw new Error(`finance.wasm could not be fetched: ${from.status} ${from.url}`);
    from = await from.arrayBuffer();
  }
  const module = from instanceof WebAssembly.Module ? from : await WebAssembly.compile(from);
  return { module, ask: bind(await WebAssembly.instantiate(module, {})) };
}

function ready() {
  loading ??= open().catch((error) => {
    loading = undefined;
    throw error;
  });
  return loading;
}

/** Gives the core yourself: the bytes of finance.wasm, a WebAssembly.Module, a Response or a URL. Call it before
 * anything else where the file cannot be found by itself, such as in a Cloudflare Worker. */
export async function load(source) {
  const next = open(source);
  await next;
  loading = next;
  listed = undefined;
}

/** One request of the protocol as JSON text, and the reply as JSON text. For your own transport, such as MCP. */
export async function request(text) {
  const core = await ready();
  try {
    return core.ask(text);
  } catch (error) {
    // The program inside stopped. Its memory cannot be trusted, so the next call starts a new one.
    loading = undefined;
    const back = open(core.module);
    back.catch(() => {});
    loading = back;
    throw new FinanceError(`the calculation could not be finished (${error.message}); the input may be too large`);
  }
}

/** Only what JSON can carry unchanged. Everything else gets a reason. */
function checked(value, where, name) {
  const refuse = (why) => {
    throw new FinanceError(`${where}: ${why}`, where.split(/[.[]/)[0], name);
  };
  if (typeof value === "bigint") return value.toString();
  if (typeof value === "number") {
    if (!Number.isFinite(value)) refuse(`${value} is not a number that can be used`);
    if (Number.isInteger(value) && !Number.isSafeInteger(value)) {
      refuse("a number this large has already lost digits in JavaScript; give it as text");
    }
    return value;
  }
  if (Array.isArray(value)) return value.map((one, i) => checked(one, `${where}[${i}]`, name));
  if (value instanceof Date) refuse('give a date as text such as "2026-06-01"');
  if (typeof value === "function" || typeof value === "symbol") refuse("this is not a value");
  if (value !== null && typeof value === "object") {
    if (value instanceof Map || value instanceof Set) refuse("give an array or a plain object");
    return Object.fromEntries(
      Object.entries(value)
        .filter(([, one]) => one !== undefined)
        .map(([key, one]) => [key, checked(one, `${where}.${key}`, name)]),
    );
  }
  return value;
}

/**
 * Works out one function.
 * `inputs` is an object with the inputs by name, or an array in the order of the catalogue.
 * Gives { value, text, steps, answer }. Throws FinanceError when the calculation is refused.
 */
export async function calculate(name, inputs = {}, options = {}) {
  if (typeof name !== "string") throw new FinanceError("the name of the function must be text");
  if (inputs === null || typeof inputs !== "object") {
    throw new FinanceError("the inputs must be an object with the inputs by name, or an array", null, name);
  }
  for (const key of Object.keys(options)) {
    if (key !== "style") throw new FinanceError(`there is no option "${key}"; there is style`, null, name);
  }
  const given = Array.isArray(inputs)
    ? inputs.map((one, i) => checked(one, `input ${i + 1}`, name) ?? null)
    : Object.fromEntries(
        Object.entries(inputs)
          .filter(([, one]) => one !== undefined)
          .map(([key, one]) => [key, checked(one, key, name)]),
      );
  const message = { do: name, with: given };
  if (options.style !== undefined) message.style = options.style;
  const reply = JSON.parse(await request(JSON.stringify(message)));
  if (!reply.ok) throw new FinanceError(reply.error, reply.input ?? null, name);
  return { value: reply.value, text: reply.text, steps: reply.steps, answer: reply.answer };
}

/** Every function of the catalogue as a method: finance.emi({...}). */
export const finance = Object.freeze(
  Object.fromEntries(names.map((name) => [name, (inputs, options) => calculate(name, inputs, options)])),
);

/** The catalogue: what each function asks, takes and gives, with an example. */
export async function catalog() {
  listed ??= request('{"catalog":true}').then((text) => JSON.parse(text).functions);
  return listed;
}
