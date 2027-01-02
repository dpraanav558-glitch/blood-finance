// Loads the WebAssembly of the tool: ask(request) sends JSON and gives the reply as text.
//   node tool/host.mjs tool/finance.wasm '{"do":"emi","with":{"loan":"1000000","percent":"9","months":"12"}}'
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export async function load(path) {
  const { instance } = await WebAssembly.instantiate(readFileSync(path), {});
  const { memory, blood_alloc, blood_free, finance_run } = instance.exports;
  return (request) => {
    const text = typeof request === "string" ? new TextEncoder().encode(request) : request;
    const size = Math.max(text.length, 1);
    const from = blood_alloc(size, 16) >>> 0;
    if (!from) throw new Error("no memory left");
    new Uint8Array(memory.buffer, from, text.length).set(text);
    try {
      for (let room = 1 << 16, next = 0; ; ) {
        const to = blood_alloc(room, 16) >>> 0;
        if (!to) throw new Error("no memory left");
        try {
          const length = finance_run(from, text.length, to, room) >>> 0;
          if (length <= room) return new TextDecoder().decode(new Uint8Array(memory.buffer, to, length));
          next = length;
        } finally {
          blood_free(to, room);
        }
        room = next;
      }
    } finally {
      blood_free(from, size);
    }
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const ask = await load(process.argv[2]);
  for (const request of process.argv.slice(3)) console.log(ask(request));
}
