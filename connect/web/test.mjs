#!/usr/bin/env node
// Tests the web API on a local copy of Cloudflare's program (wrangler dev): node connect/web/test.mjs
// It installs its tools into a temporary folder. BF_TOOLS=<folder> uses one where they are installed already.

import assert from "node:assert/strict";
import { execFileSync, spawn } from "node:child_process";
import { cpSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { blocks, check, end, project, temporary, windows } from "../test-tools.mjs";

const root = fileURLToPath(new URL("../..", import.meta.url));
const TOOLS = [
  "wrangler@4.177.0",
  "@modelcontextprotocol/sdk@1.32.3",
  "@modelcontextprotocol/client@2.6.0",
  "@seriousme/openapi-schema-validator@2.12.0",
];
const tools = process.env.BF_TOOLS ?? project("web-test", TOOLS);
const need = createRequire(join(tools, "package.json"));
const get = (name) => import(pathToFileURL(need.resolve(name)).href);
const PUBLIC = "https://blood-finance.pranavdhabale.workers.dev";

const freePort = () =>
  new Promise((done) => {
    const server = createServer().listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close(() => done(port));
    });
  });

/** Starts `wrangler dev` with a settings file, and gives its address and a way to stop it. */
async function serve(config) {
  const port = await freePort();
  const inspector = await freePort();
  const bin = join(tools, "node_modules", "wrangler", "bin", "wrangler.js");
  const words = ["dev", "--config", config, "--ip", "127.0.0.1", "--port", String(port), "--inspector-port", String(inspector)];
  const child = spawn(process.execPath, [bin, ...words, "--persist-to", temporary("state")], {
    cwd: temporary("cwd"),
    env: { ...process.env, CI: "true", WRANGLER_SEND_METRICS: "false", CLOUDFLARE_CF_FETCH_ENABLED: "false" },
    stdio: ["ignore", "pipe", "pipe"],
    detached: !windows,
  });
  let log = "";
  child.stdout.on("data", (chunk) => (log += chunk));
  child.stderr.on("data", (chunk) => (log += chunk));
  const stop = () => {
    // Only the processes that were started here.
    try {
      if (windows) execFileSync("taskkill", ["/pid", String(child.pid), "/t", "/f"], { stdio: "ignore" });
      else process.kill(-child.pid, "SIGTERM");
    } catch {}
  };
  const url = `http://127.0.0.1:${port}`;
  for (let i = 0; i < 300; i++) {
    if (child.exitCode !== null) break;
    if (log.includes("Ready on")) return { url, stop, log: () => log };
    await new Promise((done) => setTimeout(done, 200));
  }
  stop();
  throw new Error(`wrangler dev did not start:\n${log}`);
}

const server = await serve(join(root, "wrangler.jsonc"));
process.on("exit", server.stop);
const base = server.url;

const json = async (path, init) => {
  const response = await fetch(base + path, init);
  return { status: response.status, headers: response.headers, body: await response.json() };
};
const post = (path, body, headers = {}) =>
  fetch(base + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

let functions = [];

await check("the generated files are up to date with the core", () => {
  execFileSync(process.execPath, [join(root, "connect", "build.mjs"), "--check"], { stdio: "pipe" });
});

await check("GET /api is the catalogue with an explanation", async () => {
  const { status, body, headers } = await json("/api");
  assert.equal(status, 200);
  assert.equal(body.ok, true);
  assert.match(body.about, /shows its work/);
  assert.equal(headers.get("access-control-allow-origin"), "*");
  assert.match(headers.get("cache-control"), /max-age/);
  functions = body.functions;
  assert(functions.length >= 10);
});

const query = (inputs) => new URLSearchParams(inputs).toString();

await check("every function's example: GET and POST give its value", async () => {
  const wrong = [];
  for (const f of functions) {
    const got = await json(`/api/${f.name}?${query(f.example)}`);
    const posted = await (await post(`/api/${f.name}`, f.example)).json();
    if (got.status !== 200 || got.body.value !== f.example_value) wrong.push(`${f.name}: ${JSON.stringify(got.body).slice(0, 300)}`);
    else assert.deepEqual(posted, got.body, f.name);
  }
  assert.deepEqual(wrong, []);
  console.log(`      ${functions.length} functions`);
});

const EMI = "/api/emi?loan=1000000&percent=9&months=12";

await check("how much comes back: show, as, link, style, HEAD", async () => {
  assert.deepEqual((await json(EMI)).body, { ok: true, do: "emi", value: "87451.48" });
  const link = `${PUBLIC}/see#emi?loan=1000000&percent=9&months=12`;
  const steps = (await json(`${EMI}&show=steps`)).body;
  assert.equal(steps.link, link);
  assert.equal(steps.answer, undefined);
  assert.equal((await json(`${EMI}&show=full`)).body.answer.steps.length, 4);
  assert.equal((await json(`${EMI}&show=steps&link=no`)).body.link, undefined);
  const text = await fetch(`${base}${EMI}&show=steps&as=text`);
  assert.equal(text.headers.get("link"), `<${link}>; rel="alternate"`);
  assert(!(await text.text()).includes("http"));
  assert.equal(await (await fetch(`${base}${EMI}&as=text`)).text(), "87451.48");
  assert.equal((await json(`${EMI}&as=pdf`)).status, 400);
  assert.equal((await json("/api/pmt?loan=1000000&percent=9&count=12")).body.value, "87451.48");
  const value = await fetch(`${base}${EMI}&show=value`);
  assert.equal(value.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(await value.text(), "87451.48");
  assert.match(await (await fetch(`${base}${EMI}&show=text`)).text(), /rounded +to 2 places/);
  assert.match((await json(`${EMI}&show=steps&style=international`)).body.text, /1,000,000/);
  const head = await fetch(base + EMI, { method: "HEAD" });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), "");
});

await check("a number in a JSON body keeps all its digits", async () => {
  const reply = await (await post("/api/emi?show=steps", '{"loan":1000000.000000000000001,"percent":9,"months":12}')).json();
  assert.match(reply.text, /10,00,000\.000000000000001/);
});

await check("refusals: 400 with the reason, 404 for an unknown function", async () => {
  const refused = await json(`${EMI}&rate=1`);
  assert.equal(refused.status, 400);
  assert.equal(refused.body.input, "rate");
  assert.equal(refused.headers.get("cache-control"), "no-store");
  assert.equal((await json(`${EMI}&months=13`)).status, 400);
  assert.equal((await json(`${EMI}&show=xml`)).status, 400);
  assert.equal((await json(`${EMI}&style=roman`)).status, 400);
  assert.equal((await json("/api/emi")).status, 400);
  const unknown = await json("/api/emii");
  assert.equal(unknown.status, 404);
  assert.match(unknown.body.error, /did you mean emi/);
  assert.equal((await json("/api/__proto__")).status, 404);
  assert.equal((await json("/api/%ZZ")).status, 404);
  const text = await fetch(`${base}/api/emi?loan=x&percent=9&months=12&show=value`);
  assert.equal(text.status, 400);
  assert.match(await text.text(), /loan/);
  for (const body of ["", "5", "null", "{", '{"loan":"1"},"do":"x"']) {
    assert.equal((await post("/api/emi", body)).status, 400, body);
  }
  assert.equal((await post("/api/emi", '{"loan":"1","loan":"2","percent":"1","months":"1"}')).status, 400);
  assert.equal((await post("/api/emi?loan=1", "{}")).status, 400);
  assert.equal((await post("/api/emi", new Uint8Array([123, 255, 125]).toString())).status, 400);
  assert.equal((await fetch(`${base}/api/emi`, { method: "DELETE" })).status, 405);
  assert.equal((await fetch(`${base}/api`, { method: "POST" })).status, 405);
});

await check("CORS preflight", async () => {
  for (const path of ["/api", "/api/emi", "/openapi.json", "/mcp"]) {
    const response = await fetch(base + path, { method: "OPTIONS", headers: { Origin: "https://example.com" } });
    assert.equal(response.status, 204, path);
    assert.equal(response.headers.get("access-control-allow-origin"), "*");
    assert.equal(response.headers.get("access-control-allow-headers"), "*");
  }
});

await check("size limits: 1 MB, and 5 MB for a report", async () => {
  const big = (size) => JSON.stringify({ loan: "1".padEnd(size, " "), percent: "9", months: "12" });
  assert.equal((await post("/api/emi", big(1_100_000))).status, 413);
  assert.equal((await post("/mcp", `{"jsonrpc":"2.0","id":1,"method":"ping","x":"${"a".repeat(1_100_000)}"}`)).status, 413);
  const report = functions.find((f) => f.name === "check_report");
  if (report) {
    const padded = { ...report.example, report: report.example.report.replace("</xbrl>", `<!--${"a".repeat(1_500_000)}--></xbrl>`) };
    const reply = await (await post("/api/check_report", padded)).json();
    assert.equal(reply.ok, true, reply.error);
    const call = {
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name: "finance_calculate", arguments: { function: "check_report", inputs: padded } },
    };
    assert.equal((await (await post("/mcp", call)).json()).result.isError ?? false, false);
    assert.equal((await post("/api/check_report", { report: "a".repeat(5_100_000), links: "" })).status, 413);
  }
});

await check("/openapi.json is valid OpenAPI 3.1 and fits the examples", async () => {
  const response = await fetch(`${base}/openapi.json`);
  assert.equal(response.status, 200);
  const document = await response.json();
  assert.equal(document.openapi, "3.1.0");
  const { Validator } = await get("@seriousme/openapi-schema-validator");
  const result = await new Validator().validate(structuredClone(document));
  assert(result.valid, JSON.stringify(result.errors?.slice(0, 5)));
  const ajvFile = createRequire(need.resolve("@seriousme/openapi-schema-validator")).resolve("ajv/dist/2020.js");
  const Ajv = (await import(pathToFileURL(ajvFile).href)).default.default;
  const ajv = new Ajv({ strict: false, validateFormats: false });
  const ids = new Set();
  for (const f of functions) {
    const path = document.paths[`/api/${f.name}`];
    assert(path?.get && path?.post, f.name);
    ids.add(path.get.operationId).add(path.post.operationId);
    const schema = path.post.requestBody.content["application/json"].schema;
    assert(ajv.validate(schema, f.example), `${f.name}: ${ajv.errorsText()}`);
  }
  assert.equal(ids.size, functions.length * 2, "every operationId is its own");
});

await check("static files are as they were, with their headers", async () => {
  const page = join(root, "page");
  // The files of .assetsignore are not put online.
  const ignored = ["_headers", ".assetsignore", ...readFileSync(join(page, ".assetsignore"), "utf8").split(/\s+/)];
  for (const path of ignored.filter(Boolean)) assert.equal((await fetch(`${base}/${path}`)).status, 404, path);
  for (const name of readdirSync(page, { recursive: true, withFileTypes: true })) {
    if (!name.isFile() || ignored.includes(name.name)) continue;
    const file = join(name.parentPath ?? name.path, name.name);
    let path = file.slice(page.length).replaceAll("\\", "/");
    if (path.endsWith("index.html")) path = path.slice(0, -"index.html".length);
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-security-policy") ?? "", /default-src 'none'/, path);
    assert(Buffer.from(await response.arrayBuffer()).equals(readFileSync(file)), `${path} differs`);
    if (path.endsWith(".wasm")) assert.equal(response.headers.get("content-type"), "application/wasm");
  }
  for (const path of ["/nothing", "/apix", "/get"]) assert.equal((await fetch(base + path)).status, 404, path);
});

await check("a static file never runs the Worker", async () => {
  // The same settings, with a program that only says that it ran.
  const folder = temporary("stub");
  const text = readFileSync(join(root, "wrangler.jsonc"), "utf8").replace(/^\s*\/\/.*$/gm, "");
  const config = JSON.parse(text);
  delete config.$schema;
  config.main = "stub.js";
  config.assets.directory = join(root, "page");
  writeFileSync(join(folder, "stub.js"), 'export default { fetch: () => new Response("ran", { status: 599 }) };\n');
  writeFileSync(join(folder, "wrangler.jsonc"), JSON.stringify(config));
  const stub = await serve(join(folder, "wrangler.jsonc"));
  try {
    for (const path of ["/", "/page.js", "/page.css", "/finance.wasm", "/get/finance.wasm", "/get/blood-finance.tgz"]) {
      assert.equal((await fetch(stub.url + path)).status, 200, path);
    }
    for (const path of ["/api", "/api/emi", "/mcp", "/openapi.json"]) assert.equal((await fetch(stub.url + path)).status, 599, path);
  } finally {
    stub.stop();
    rmSync(folder, { recursive: true, force: true });
  }
});

/* ---------- MCP ---------- */

const meta = {
  "io.modelcontextprotocol/protocolVersion": "2026-07-28",
  "io.modelcontextprotocol/clientInfo": { name: "test", version: "1" },
  "io.modelcontextprotocol/clientCapabilities": {},
};
const rpc = (method, params, id = 1) => ({ jsonrpc: "2.0", id, method, params });

await check("/mcp: the rules of the transport", async () => {
  for (const method of ["GET", "DELETE"]) {
    const response = await fetch(`${base}/mcp`, { method, headers: { Accept: "text/event-stream" } });
    assert.equal(response.status, 405, method);
    assert.match(response.headers.get("allow"), /POST/);
  }
  assert.equal((await post("/mcp", rpc("ping"), { Origin: "not an origin" })).status, 403);
  assert.equal((await post("/mcp", rpc("ping"), { Origin: "https://example.com/path" })).status, 403);
  assert.equal((await post("/mcp", rpc("ping"), { Origin: "https://example.com" })).status, 200);
  const notified = await post("/mcp", { jsonrpc: "2.0", method: "notifications/initialized" });
  assert.equal(notified.status, 202);
  assert.equal(await notified.text(), "");
  assert.equal((await post("/mcp", { jsonrpc: "2.0", id: 1, result: {} })).status, 202);
  assert.equal((await post("/mcp", "{")).status, 400);
  assert.equal((await post("/mcp", [rpc("ping")])).status, 400);
  assert.equal((await post("/mcp", rpc("ping"), { "MCP-Protocol-Version": "1999-01-01" })).status, 400);
  const plain = await post("/mcp", rpc("tools/list"));
  assert.equal(plain.status, 200);
  assert.equal(plain.headers.get("content-type"), "application/json; charset=utf-8");
  assert.equal(plain.headers.get("mcp-session-id"), null);
  assert.equal(plain.headers.get("set-cookie"), null);
});

await check("/mcp: the headers of version 2026-07-28", async () => {
  const headers = (method, more = {}) => ({ "MCP-Protocol-Version": "2026-07-28", "Mcp-Method": method, ...more });
  const list = rpc("tools/list", { _meta: meta });
  assert.equal((await post("/mcp", list, headers("tools/list"))).status, 200);
  for (const wrong of [headers("tools/call"), { "Mcp-Method": "tools/list" }, { "MCP-Protocol-Version": "2026-07-28" }]) {
    const response = await post("/mcp", list, wrong);
    assert.equal(response.status, 400);
    assert.equal((await response.json()).error.code, -32020);
  }
  const call = rpc("tools/call", { name: "finance_help", arguments: { function: "emi" }, _meta: meta });
  assert.equal((await post("/mcp", call, headers("tools/call", { "Mcp-Name": "finance_help" }))).status, 200);
  const coded = `=?base64?${btoa("finance_help")}?=`;
  assert.equal((await post("/mcp", call, headers("tools/call", { "Mcp-Name": coded }))).status, 200);
  assert.equal((await post("/mcp", call, headers("tools/call", { "Mcp-Name": "other" }))).status, 400);
  const gone = await post("/mcp", rpc("no/such", { _meta: meta }), headers("no/such"));
  assert.equal(gone.status, 404);
  const old = { ...meta, "io.modelcontextprotocol/protocolVersion": "2099-01-01" };
  const unsupported = await post("/mcp", rpc("tools/list", { _meta: old }), {
    "MCP-Protocol-Version": "2099-01-01",
    "Mcp-Method": "tools/list",
  });
  assert.equal(unsupported.status, 400);
  assert.equal((await unsupported.json()).error.code, -32022);
});

/** What every client is asked to do. */
async function use(client, all) {
  const { tools: listed } = await client.listTools();
  assert.deepEqual(listed.map((t) => t.name).sort(), ["finance_calculate", "finance_find", "finance_help"]);
  assert(listed.every((t) => t.annotations?.readOnlyHint === true));
  const ask = (name, args) => client.callTool({ name, arguments: args });
  assert.match((await ask("finance_find", { words: "loan monthly" })).content[0].text, /emi/);
  assert.match((await ask("finance_help", { function: "emi" })).content[0].text, /months/);
  const refused = await ask("finance_calculate", { function: "emi", inputs: {} });
  assert.equal(refused.isError, true);
  assert.match(refused.content[0].text, /loan/);
  for (const f of all) {
    const done = await ask("finance_calculate", { function: f.name, inputs: f.example });
    assert(!done.isError, `${f.name}: ${done.content[0].text}`);
    assert.equal(done.structuredContent.value, f.example_value, f.name);
  }
}

await check("the official MCP client (sdk 1), over HTTP, every function", async () => {
  const { Client } = await get("@modelcontextprotocol/sdk/client/index.js");
  const { StreamableHTTPClientTransport } = await get("@modelcontextprotocol/sdk/client/streamableHttp.js");
  const client = new Client({ name: "test", version: "1" });
  await client.connect(new StreamableHTTPClientTransport(new URL(`${base}/mcp`)));
  await use(client, functions);
  await client.close();
});

await check("the official MCP client (2), over HTTP, with version 2026-07-28", async () => {
  const entry = join(tools, "node_modules", "@modelcontextprotocol", "client", "dist", "index.mjs");
  const { Client, StreamableHTTPClientTransport } = await import(pathToFileURL(entry).href);
  const client = new Client({ name: "test", version: "1" }, { versionNegotiation: { mode: { pin: "2026-07-28" } } });
  await client.connect(new StreamableHTTPClientTransport(new URL(`${base}/mcp`)));
  assert.equal(client.getNegotiatedProtocolVersion(), "2026-07-28");
  await use(client, functions.slice(0, 5));
  await client.close();
});

await check("every example of the guide", async () => {
  const guide = blocks(join(root, "connect", "web", "README.md"));
  let count = 0;
  for (let i = 0; i < guide.length; i++) {
    const { lang, text } = guide[i];
    const local = text.replaceAll(PUBLIC, base);
    if (lang === "sh") {
      // One curl command: the address, and perhaps -d with a body.
      const command = local.replace(/\\\n\s*/g, "").match(/^curl (?:-s )?"([^"]+)"(?: -d '([^']*)')?$/);
      assert(command, `not a curl command that the test can read: ${text}`);
      const [, url, body] = command;
      const response = await fetch(url, body === undefined ? {} : { method: "POST", body });
      const got = await response.text();
      const next = guide[i + 1];
      assert.equal(next?.lang, "text", `no reply is shown for: ${text}`);
      const shown = next.text.replaceAll(PUBLIC, base);
      if (shown.endsWith("...")) assert.equal(got.slice(0, shown.length - 3), shown.slice(0, -3));
      else assert.equal(got.trimEnd(), shown.trimEnd());
      count += 1;
    } else if (lang === "js") {
      const file = join(temporary("js"), "example.mjs");
      writeFileSync(file, local);
      const out = execFileSync(process.execPath, ["-e", `import(${JSON.stringify(pathToFileURL(file).href)})`], { encoding: "utf8" });
      const expected = [...local.matchAll(/\/\/ prints (.*)$/gm)].map((m) => m[1]);
      assert.equal(out.trimEnd(), expected.join("\n"));
      count += 1;
    } else if (lang === "json") {
      const config = JSON.parse(text);
      for (const one of Object.values(config.mcpServers ?? {})) assert.equal(new URL(one.url).pathname, "/mcp");
      count += 1;
    }
  }
  assert(count >= 4, `only ${count} examples`);
});

await check("the Worker example of the package's guide, in wrangler", async () => {
  const code = blocks(join(root, "connect", "npm", "README.md")).find((b) => b.text.includes("export default")).text;
  const folder = temporary("worker");
  const home = join(folder, "node_modules", "blood-finance");
  cpSync(join(root, "connect", "npm"), home, { recursive: true });
  writeFileSync(join(folder, "worker.js"), code);
  writeFileSync(join(folder, "wrangler.jsonc"), '{"name":"example","main":"worker.js","compatibility_date":"2026-12-01"}');
  const worker = await serve(join(folder, "wrangler.jsonc"));
  try {
    assert.equal(await (await fetch(worker.url)).text(), "87451.48");
  } finally {
    worker.stop();
    rmSync(folder, { recursive: true, force: true });
  }
});

server.stop();
if (!process.env.BF_TOOLS) rmSync(tools, { recursive: true, force: true });
end();
process.exit(process.exitCode ?? 0);
