// The web API of blood-finance: /api, /openapi.json and /mcp. It stands beside the page, which stays static files
// and never comes here (see wrangler.jsonc). It carries requests to the core and replies back, and does no
// arithmetic. It stores nothing, logs nothing and sets no cookie.

import module from "../../page/get/finance.wasm";
import { bind } from "../npm/core.js";
import { fileFunctions, index, names, openapi } from "./gen.js";

const LIMIT = 1_000_000; // bytes of a request
const FILE_LIMIT = 5_000_000; // bytes, for a function that takes a whole company report
const VERSIONS = ["2025-03-26", "2025-06-18", "2025-11-25", "2026-07-28"];
const MODERN = "2026-07-28";
const ONE_HOUR = "public, max-age=3600";

// Made while the Worker starts, so no request pays for it.
let running = bind(new WebAssembly.Instance(module, {}));

function ask(request) {
  try {
    return running(request);
  } catch (error) {
    // The program inside stopped. Its memory cannot be trusted, so a new one is made.
    running = bind(new WebAssembly.Instance(module, {}));
    throw error;
  }
}

/* ---------- replies ---------- */

// Every origin may call. There are no accounts, no cookies and nothing private to read, so a page of another site
// gets nothing that it could not get by itself.
const OPEN = { "Access-Control-Allow-Origin": "*", "X-Content-Type-Options": "nosniff" };

function reply(body, status = 200, type = "application/json; charset=utf-8", cache = "no-store", more = {}) {
  const headers = { ...OPEN, ...more, "Cache-Control": cache };
  if (body !== null) headers["Content-Type"] = type;
  return new Response(body, { status, headers });
}

const plain = (body, status, cache) => reply(body, status, "text/plain; charset=utf-8", cache);

const refusal = (error, input, name) => JSON.stringify({ ok: false, do: name, error, input });

const preflight = (methods) =>
  reply(null, 204, undefined, "no-store", {
    "Access-Control-Allow-Methods": methods,
    "Access-Control-Allow-Headers": "*",
    "Access-Control-Max-Age": "86400",
  });

const notAllowed = (methods) =>
  reply(refusal(`use ${methods.replace(", OPTIONS", "")} here`), 405, undefined, "no-store", { Allow: methods });

/** The body as text, or null when it is longer than `limit` bytes. It stops reading there. */
async function bodyOf(request, limit) {
  if (Number(request.headers.get("Content-Length")) > limit) return null;
  if (request.body === null) return "";
  const chunks = [];
  let size = 0;
  const reader = request.body.getReader();
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const all = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    all.set(chunk, at);
    at += chunk.byteLength;
  }
  // Bytes that are not UTF-8 are refused, and not replaced.
  return new TextDecoder("utf-8", { fatal: true, ignoreBOM: false }).decode(all);
}

/* ---------- /api/<function> ---------- */

async function calculation(request, url, name) {
  const method = request.method;
  if (method === "OPTIONS") return preflight("GET, HEAD, POST, OPTIONS");
  if (method !== "GET" && method !== "HEAD" && method !== "POST") return notAllowed("GET, HEAD, POST, OPTIONS");
  const reading = method !== "POST";

  let show = "answer";
  let as = "json";
  let style, link;
  const given = [];
  const seen = new Set();
  for (const [key, value] of url.searchParams) {
    if (seen.has(key)) return reply(refusal(`"${key}" is given twice`, key, name), 400);
    seen.add(key);
    if (key === "show") show = value;
    else if (key === "as") as = value;
    else if (key === "link") link = value;
    else if (key === "style") style = value;
    else given.push(`${JSON.stringify(key)}:${JSON.stringify(value)}`);
  }
  // As in version 1.1: show=value and show=text.
  if (show === "value") [show, as] = ["answer", "text"];
  if (show === "text") [show, as] = ["steps", "text"];
  if (!["answer", "steps", "full"].includes(show)) {
    return reply(refusal(`show must be answer, steps or full, and not "${show}"`, "show", name), 400);
  }
  if (as !== "json" && as !== "text") return reply(refusal(`as must be json or text, and not "${as}"`, "as", name), 400);
  if (as === "text" && show === "full") return reply(refusal("as=text goes with show=answer or show=steps", "as", name), 400);
  const refuse = (why, input, status = 400) =>
    as === "json" ? reply(refusal(why, input, name), status) : plain(why, status, "no-store");

  // An unknown function: the core says which names are near.
  if (!names.has(name)) return refuse(JSON.parse(ask(JSON.stringify({ do: name }))).error, undefined, 404);

  let inputs = `{${given.join(",")}}`;
  if (method === "POST") {
    if (given.length) return refuse("with POST the inputs go into the body; only show, as, link and style go into the address");
    const limit = fileFunctions.has(name) ? FILE_LIMIT : LIMIT;
    let body;
    try {
      body = await bodyOf(request, limit);
    } catch {
      return refuse("the body must be UTF-8 text");
    }
    if (body === null) return refuse(`the request is too large; ${name} takes ${limit / 1_000_000} MB at most`, undefined, 413);
    let object;
    try {
      object = JSON.parse(body);
    } catch {}
    if (object === null || typeof object !== "object") {
      return refuse('the body must be JSON: an object with the inputs by name, such as {"loan":"1000000"}');
    }
    // The body goes on as it came, so a number keeps all its digits.
    inputs = body;
  }

  const tail = `,"show":"${show}","link":${JSON.stringify(link ?? "yes")}${style === undefined ? "" : `,"style":${JSON.stringify(style)}`}`;
  const answer = ask(`{"do":${JSON.stringify(name)},"with":${inputs}${tail}}`);
  const done = answer.startsWith('{"ok":true');
  const cache = done && reading ? ONE_HOUR : "no-store";
  if (as === "json") return reply(answer, done ? 200 : 400, undefined, cache);

  const result = JSON.parse(answer);
  if (!done) return plain(result.error, 400, cache);
  if (show === "answer") {
    if (result.value === null) return refuse(`${name} has no single value here; use show=steps, or leave as=text away`);
    return plain(result.value, 200, cache);
  }
  let text = result.text;
  if (result.steps !== null) text += `${text.endsWith("\n") ? "" : "\n"}\n${result.steps}`;
  return reply(text, 200, "text/plain; charset=utf-8", cache, result.link ? { Link: `<${result.link}>; rel="alternate"` } : {});
}

/* ---------- /mcp: MCP over streamable HTTP, without sessions ---------- */

const rpc = (status, code, message, id = null, more) =>
  reply(JSON.stringify({ jsonrpc: "2.0", id, error: { code, message } }), status, undefined, "no-store", more);

/** An origin is a scheme and a host, or the word null. Anything else is not one. */
function validOrigin(origin) {
  if (origin === "null") return true;
  return /^[a-z][a-z0-9+.-]*:\/\/[^/?#\s@]+$/i.test(origin);
}

/** The headers of version 2026-07-28 say again what the body says. Gives the difference, or nothing. */
function mismatch(headers, message) {
  const params = message.params ?? {};
  const version = params._meta?.["io.modelcontextprotocol/protocolVersion"];
  if (headers.get("MCP-Protocol-Version") !== version) {
    return "MCP-Protocol-Version header does not match the version in the body";
  }
  if (headers.get("Mcp-Method") !== message.method) return "Mcp-Method header does not match the method in the body";
  if (message.method === "tools/call") {
    let name = headers.get("Mcp-Name");
    const coded = name?.match(/^=\?base64\?(.*)\?=$/);
    if (coded) {
      try {
        name = new TextDecoder().decode(Uint8Array.from(atob(coded[1]), (c) => c.charCodeAt(0)));
      } catch {
        return "Mcp-Name header cannot be decoded";
      }
    }
    if (name !== params.name) return "Mcp-Name header does not match the name in the body";
  }
}

async function mcp(request) {
  // The rule of the specification against web pages that reach a server on your own computer. This server is
  // public and has nothing private, so every well-formed origin is accepted.
  const origin = request.headers.get("Origin");
  if (origin !== null && !validOrigin(origin)) return rpc(403, -32600, "the Origin header is not valid");
  if (request.method === "OPTIONS") return preflight("POST, OPTIONS");
  // No stream is offered and there are no sessions, so there is nothing to GET or DELETE.
  if (request.method !== "POST") return rpc(405, -32600, "use POST here", null, { Allow: "POST, OPTIONS" });

  let body;
  try {
    body = await bodyOf(request, FILE_LIMIT);
  } catch {
    return rpc(400, -32700, "Parse error");
  }
  if (body === null) return rpc(413, -32600, "the message is too large");

  let message;
  try {
    message = JSON.parse(body);
  } catch {}
  const object = message !== null && typeof message === "object" && !Array.isArray(message);
  // A large message is only for a function that takes a whole file.
  if (body.length > LIMIT / 4 && !fileFunctions.has(message?.params?.arguments?.function)) {
    if (new TextEncoder().encode(body).length > LIMIT) return rpc(413, -32600, "the message is too large");
  }

  const header = request.headers.get("MCP-Protocol-Version");
  const claimed = object ? message.params?._meta?.["io.modelcontextprotocol/protocolVersion"] : undefined;
  const modern = claimed !== undefined || header === MODERN;
  if (claimed === undefined && header !== null && !VERSIONS.includes(header) && message?.method !== "initialize") {
    return rpc(400, -32600, `unsupported MCP-Protocol-Version; this server knows ${VERSIONS.join(", ")}`);
  }

  if (object) {
    const asks = typeof message.method === "string" && message.id !== undefined;
    // An answer of the client: this server asks nothing, so it is only taken note of.
    if (message.method === undefined && ("result" in message || "error" in message)) return reply(null, 202);
    // A notification has no answer.
    if (typeof message.method === "string" && message.id === undefined && message.jsonrpc === "2.0") {
      return reply(null, 202);
    }
    if (modern && asks) {
      const why = mismatch(request.headers, message);
      if (why) return rpc(400, -32020, `Header mismatch: ${why}`, message.id);
    }
  }

  // The message goes to the core as it came, so a number keeps all its digits.
  const answer = ask(JSON.stringify({ mcp: body }));
  if (answer === "null") return reply(null, 202);
  let status = 200;
  if (answer.startsWith('{"jsonrpc":"2.0","error"')) {
    const { code, message: why } = JSON.parse(answer).error;
    if (code === -32700 || code === -32600) status = 400;
    else if (modern) {
      if (code === -32601) status = 404;
      else if (code === -32022 || code === -32021 || why.startsWith("missing _meta")) status = 400;
    }
  }
  return reply(answer, status);
}

/* ---------- the way in ---------- */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    try {
      if (path === "/mcp" || path === "/mcp/") return await mcp(request);

      const document = path === "/openapi.json" ? openapi : path === "/api" || path === "/api/" ? index : null;
      if (document !== null) {
        if (request.method === "OPTIONS") return preflight("GET, HEAD, OPTIONS");
        if (request.method !== "GET" && request.method !== "HEAD") return notAllowed("GET, HEAD, OPTIONS");
        return reply(document, 200, undefined, ONE_HOUR);
      }

      if (path.startsWith("/api/")) {
        let name = path.slice("/api/".length);
        try {
          name = decodeURIComponent(name);
        } catch {}
        return await calculation(request, url, name);
      }
    } catch {
      const why = "the calculation could not be finished; the input may be too large";
      return path.startsWith("/mcp") ? rpc(500, -32603, why) : reply(refusal(why), 500);
    }
    // Anything else: the static files, which answer that there is nothing there.
    return env.ASSETS.fetch(request);
  },
};
