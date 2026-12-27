// Calls the finance library, compiled to WebAssembly. One line of text is one request:
//   call("P|emi|1000000|9|12") gives { json: {...}, text: "..." }, { error: "why" }, or { trap: "..." } after a crash.
// On the command line: node proof/lab.mjs "I|emi|1000000|9|12"
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const bytes = readFileSync(new URL("./library.wasm", import.meta.url));
const module = new WebAssembly.Module(bytes);
let live = null;
function raw(request) {
  live ??= new WebAssembly.Instance(module, {}).exports;
  const { memory, blood_alloc, blood_free, finance_run } = live;
  const text = new TextEncoder().encode(request), room = Math.max(text.length, 1);
  const from = blood_alloc(room, 16) >>> 0;
  new Uint8Array(memory.buffer, from, text.length).set(text);
  let size = 1 << 16;
  try {
    for (;;) {
      const to = blood_alloc(size, 16) >>> 0;
      const got = finance_run(from, text.length, to, size) >>> 0;
      const reply = got <= size ? new TextDecoder().decode(new Uint8Array(memory.buffer, to, got)) : null;
      blood_free(to, size);
      if (reply !== null) return reply;
      size = got;
    }
  } finally { blood_free(from, room); }
}
/** The reply as an object. Throws only when the reply is not valid JSON, and that would be a fault of the library. */
export function call(request) {
  let reply;
  try { reply = raw(request); } catch (e) { live = null; return { trap: String(e) }; }
  return JSON.parse(reply);
}
export const reply = raw;
if (process.argv[1] === fileURLToPath(import.meta.url) && process.argv[2]) {
  const r = call(process.argv[2]);
  console.log(r.text ?? JSON.stringify(r, null, 1));
}
