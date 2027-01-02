// Opens a link to a working: see#emi?loan=1000000&percent=9&months=12. Everything is worked out here, in the browser, by
// the same core as in every other way in. What stands behind # is sent to nobody.

const at = (id) => document.getElementById(id);
const encoder = new TextEncoder();
const decoder = new TextDecoder();

async function core() {
  const { instance } = await WebAssembly.instantiateStreaming(fetch("get/finance.wasm"), {}).catch(async () =>
    WebAssembly.instantiate(await (await fetch("get/finance.wasm")).arrayBuffer(), {}));
  const { memory, blood_alloc, blood_free, finance_run } = instance.exports;
  return (request) => {
    const text = encoder.encode(JSON.stringify(request));
    const from = blood_alloc(text.length, 16) >>> 0;
    new Uint8Array(memory.buffer, from, text.length).set(text);
    try {
      for (let room = 1 << 16; ; ) {
        const to = blood_alloc(room, 16) >>> 0;
        const length = finance_run(from, text.length, to, room) >>> 0;
        const reply = length <= room ? decoder.decode(new Uint8Array(memory.buffer, to, length)) : null;
        blood_free(to, room);
        if (reply !== null) return JSON.parse(reply);
        room = length;
      }
    } finally {
      blood_free(from, text.length);
    }
  };
}

/** The name, the inputs and the style in the address, or nothing. */
function asked() {
  const hash = location.hash.slice(1);
  const cut = hash.indexOf("?");
  const name = decodeURIComponent(cut < 0 ? hash : hash.slice(0, cut));
  const given = {};
  let style = "indian";
  if (cut >= 0) for (const [key, value] of new URLSearchParams(hash.slice(cut + 1).replaceAll("+", "%2B"))) {
    if (key === "style") style = value;
    else given[key] = value;
  }
  return { name, given, style };
}

/** A list or rows come as JSON, everything else as one text. */
function withData(given) {
  return Object.fromEntries(Object.entries(given).map(([key, value]) => {
    if (/^\s*[[{]/.test(value)) try { return [key, JSON.parse(value)]; } catch { /* it is text after all */ }
    return [key, value];
  }));
}

const address = (name, given, style) => {
  const pairs = Object.entries(given).filter(([, v]) => v !== "").map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`);
  if (style !== "indian") pairs.push(`style=${encodeURIComponent(style)}`);
  return `#${encodeURIComponent(name)}${pairs.length ? `?${pairs.join("&")}` : ""}`;
};

let ask, functions;

function show() {
  const { name, given, style } = asked();
  const f = functions.find((x) => x.name === name || (x.also ?? []).includes(name.toLowerCase()));
  const reply = ask({ do: name, with: withData(given), style, show: "steps" });
  at("asks").textContent = f ? f.asks : "The working";
  document.title = `${f ? f.asks : "The working"} | blood-finance`;
  at("value").textContent = reply.ok && reply.value !== null ? grouped(reply.value, style) : "";
  at("text").textContent = reply.ok ? reply.text.trimEnd() + (reply.steps ? `\n\n${reply.steps.trimEnd()}` : "") : reply.error;
  at("text").className = reply.ok ? "" : "no";
  at("tools").hidden = !reply.ok;
  return { f, given, style };
}

/** 1000000.5 in the chosen way: 10,00,000.5 or 1.000.000,5. Words stay words. */
function grouped(text, style) {
  const m = /^(-?)(\d+)(?:\.(\d+))?$/.exec(text);
  const [sign, point] = { indian: [",", "."], international: [",", "."], european: [".", ","], spaced: ["\u00a0", ","], swiss: ["'", "."], plain: ["", "."] }[style] ?? [",", "."];
  if (!m) return text;
  const cut = style === "indian" ? /\B(?=(\d\d)*\d{3}$)/g : /\B(?=(\d{3})+$)/g;
  return m[1] + m[2].replace(cut, sign) + (m[3] === undefined ? "" : point + m[3]);
}

/** One field for each input, so that a reader can try other numbers. */
function fields({ f, given, style }) {
  const form = at("inputs");
  form.textContent = "";
  form.hidden = !f;
  if (!f) return;
  for (const input of f.inputs) {
    if (input.file) continue;
    const label = document.createElement("label");
    label.textContent = input.name.replaceAll("_", " ");
    label.title = input.about;
    const choices = input.kind === "choice" ? input.choices.map((c) => c.name) : input.kind === "yesno" ? ["yes", "no"] : null;
    const field = document.createElement(choices ? "select" : "input");
    if (choices) {
      if (!input.required && input.default === undefined) choices.unshift("");
      for (const one of choices) field.add(new Option(one, one));
    } else {
      field.autocomplete = "off";
      if (["number", "percent", "whole"].includes(input.kind)) field.inputMode = "decimal";
      if (input.kind === "date") field.type = "date";
    }
    field.name = input.name;
    field.value = given[input.name] ?? input.default ?? "";
    label.append(field);
    form.append(label);
  }
  form.oninput = () => {
    const now = {};
    for (const input of f.inputs) {
      const field = form.elements[input.name];
      if (!field) { if (given[input.name] !== undefined) now[input.name] = given[input.name]; continue; }
      if (field.value !== "" && field.value !== (input.default ?? "")) now[input.name] = field.value;
    }
    history.replaceState(null, "", address(f.name, now, style));
    show();
  };
}

const copied = async (button, text) => {
  const before = button.textContent;
  try { await navigator.clipboard.writeText(text); button.textContent = "Copied"; } catch { button.textContent = "Your browser does not allow it"; }
  setTimeout(() => { button.textContent = before; }, 2000);
};

try {
  ask = await core();
  functions = ask({ catalog: true }).functions;
  at("inputs").onsubmit = (event) => event.preventDefault();
  at("copy").onclick = () => copied(at("copy"), location.href);
  at("take").onclick = () => copied(at("take"), at("text").textContent);
  if (location.hash.length < 2) location.hash = "#emi?loan=1000000&percent=9&months=12";
  fields(show());
  addEventListener("hashchange", () => fields(show()));
} catch (error) {
  at("text").textContent = `This browser could not start the calculator (${error.message}). A newer one will.`;
  at("text").className = "no";
}
