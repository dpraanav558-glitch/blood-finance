#!/usr/bin/env node
// The command `blood-finance`. The words go to the core, which knows what they mean. This file only reads the
// files that the core asks for, prints what it says, and carries MCP messages over standard input and output.

import { readFile } from "node:fs/promises";
import { request } from "./index.js";

const LONGEST_INPUT = 16_000_000; // bytes of a file, as in the native command
const LONGEST_MESSAGE = 8_000_000; // bytes of one MCP message

// A reader that stops early, such as `| head`, is not a failure.
process.stdout.on("error", (error) => {
  if (error.code !== "EPIPE") throw error;
  process.exit(process.exitCode ?? 0);
});

const write = (text) =>
  new Promise((done) => {
    if (process.stdout.write(text)) done();
    else process.stdout.once("drain", done);
  });

async function standardInput() {
  const chunks = [];
  let size = 0;
  for await (const chunk of process.stdin) {
    size += chunk.length;
    if (size > LONGEST_INPUT) throw new Error("it is too large");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

/** The text of a file. Windows often writes UTF-16 with a mark at the start, so that is read too. */
async function textOf(path) {
  const bytes = path === "-" ? await standardInput() : await readFile(path);
  if (bytes.length > LONGEST_INPUT) throw new Error("it is too large");
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe ? "utf-16le" : bytes[0] === 0xfe && bytes[1] === 0xff ? "utf-16be" : "utf-8";
  return new TextDecoder(encoding, { fatal: true }).decode(bytes);
}

async function run(words) {
  const files = Object.create(null);
  let message = { args: words };
  for (;;) {
    const reply = JSON.parse(await request(JSON.stringify(message)));
    if (!reply.need) {
      if (reply.ok === false) throw new Error(reply.error);
      if (reply.out) await write(reply.out);
      if (reply.err) process.stderr.write(reply.err);
      return reply.code;
    }
    for (const path of reply.need) {
      try {
        if (path in files) throw new Error("asked twice");
        files[path] = await textOf(path);
      } catch {
        process.stderr.write(`blood-finance: cannot read ${path}\n`);
        return 2;
      }
    }
    message = { args: words, files };
  }
}

const failure = (id, code, message) => JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } });

/** One line in, at most one line out. The line goes to the core as it is, so no digit of it is changed. */
async function answer(bytes) {
  let line;
  try {
    line = new TextDecoder("utf-8", { fatal: true }).decode(bytes).trim();
  } catch {
    return failure(null, -32700, "Parse error");
  }
  if (line === "") return null;
  try {
    const reply = await request(JSON.stringify({ mcp: line }));
    return reply === "null" ? null : reply;
  } catch (error) {
    let id = null;
    try {
      id = JSON.parse(line).id ?? null;
    } catch {}
    return failure(id, -32603, error.message);
  }
}

/** MCP over standard input and output: one JSON message on each line, until the input ends. */
async function serve() {
  let parts = [];
  let size = 0;
  let tooLong = false;
  const take = (part) => {
    size += part.length;
    if (size > LONGEST_MESSAGE) tooLong = true;
    if (tooLong) parts = [];
    else parts.push(part);
  };
  const finish = async () => {
    const reply = tooLong ? failure(null, -32600, "the message is too long") : await answer(Buffer.concat(parts));
    parts = [];
    size = 0;
    tooLong = false;
    if (reply !== null) await write(`${reply}\n`);
  };
  for await (const chunk of process.stdin) {
    let from = 0;
    for (let end; (end = chunk.indexOf(10, from)) >= 0; from = end + 1) {
      take(chunk.subarray(from, end));
      await finish();
    }
    take(chunk.subarray(from));
  }
  if (size > 0) await finish();
}

const words = process.argv.slice(2);
try {
  if (words.length === 1 && words[0] === "mcp") await serve();
  else process.exitCode = await run(words);
} catch (error) {
  process.stderr.write(`blood-finance: ${error.message}\n`);
  process.exitCode = 1;
}
