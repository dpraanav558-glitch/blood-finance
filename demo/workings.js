// Loads the browser build and returns a function: run("emi|10,00,000|9|12") gives an object with the value and its steps.
export async function load(bytes) {
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const { memory, blood_alloc, blood_free, workings_run } = instance.exports;

  const withRoom = (size, use) => {
    const at = blood_alloc(size, 16) >>> 0;
    if (!at) throw new Error("no memory left");
    try { return use(at); } finally { blood_free(at, size); }
  };

  return (request) => {
    const text = new TextEncoder().encode(request);
    return withRoom(Math.max(text.length, 1), (from) => {
      new Uint8Array(memory.buffer, from, text.length).set(text);
      const ask = (room) => withRoom(room, (to) => {
        const size = workings_run(from, text.length, to, room) >>> 0;
        if (size > room) return ask(size);
        return JSON.parse(new TextDecoder().decode(new Uint8Array(memory.buffer, to, size)));
      });
      return ask(1 << 14);
    });
  };
}
