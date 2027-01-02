// The core in Node, for the generators and the tests of the spreadsheet connectors.
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

export const root = fileURLToPath(new URL("../../", import.meta.url));

/** The core that is used: the one named, or BLOOD_FINANCE_WASM, or the one beside the web page. */
export function corePath(named) {
  const path = named || process.env.BLOOD_FINANCE_WASM || `${root}page/get/finance.wasm`;
  if (!existsSync(path)) throw new Error(`no core at ${path}`);
  return path;
}

/** ask(request) gives the core one request (an object or JSON text) and returns the reply as text. */
export function load(path) {
  const instance = new WebAssembly.Instance(new WebAssembly.Module(readFileSync(path)), {});
  const { memory, blood_alloc, blood_free, finance_run } = instance.exports;
  return (request) => {
    const data = new TextEncoder().encode(typeof request === "string" ? request : JSON.stringify(request));
    const size = Math.max(data.length, 1);
    const from = blood_alloc(size, 16) >>> 0;
    new Uint8Array(memory.buffer, from, data.length).set(data);
    for (let room = 1 << 18; ; ) {
      const to = blood_alloc(room, 16) >>> 0;
      const length = finance_run(from, data.length, to, room) >>> 0;
      const text = length <= room ? new TextDecoder().decode(new Uint8Array(memory.buffer, to, length)) : null;
      blood_free(to, room);
      if (text !== null) {
        blood_free(from, size);
        return text;
      }
      room = length;
    }
  };
}

/** The functions of the catalogue. */
export function functions(ask) {
  const reply = JSON.parse(ask({ catalog: true }));
  if (!reply.ok) throw new Error(reply.error);
  return reply.functions;
}

/** One letter for each kind of input, as the spreadsheet connectors keep it. */
export const KIND = { number: "n", percent: "p", whole: "w", date: "d", text: "t", yesno: "y", choice: "c", numbers: "N", dated: "D", rows: "R", round: "r" };
