// The door to the core: text goes in, text comes out. The same for Node, Deno, Bun, browsers and Workers.
// Nothing here reads or changes a number.

const encoder = new TextEncoder();
const decoder = new TextDecoder();

/** Makes a function `ask(request) -> reply` of an instance of the core. Both are JSON text. It throws when the
 * program inside stops. Such an instance must not be used again. */
export function bind(instance) {
  const { memory, blood_alloc, blood_free, finance_run } = instance.exports;

  const withRoom = (size, use) => {
    const at = blood_alloc(size, 16) >>> 0;
    if (!at) throw new Error("no memory left");
    const result = use(at);
    blood_free(at, size);
    return result;
  };

  return function ask(request) {
    const text = encoder.encode(request);
    return withRoom(text.length || 1, (from) => {
      new Uint8Array(memory.buffer, from, text.length).set(text);
      // A reply that does not fit says how long it is. Then it is asked for once more.
      for (let room = 1 << 16; ; ) {
        let length = 0;
        const reply = withRoom(room, (to) => {
          length = finance_run(from, text.length, to, room) >>> 0;
          return length <= room ? decoder.decode(new Uint8Array(memory.buffer, to, length)) : null;
        });
        if (reply !== null) return reply;
        room = length;
      }
    });
  };
}
