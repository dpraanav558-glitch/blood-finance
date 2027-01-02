#!/usr/bin/env node
// Tests the package as a user gets it: node connect/npm/test.mjs
// It packs the package, installs the packed file into an empty project in a temporary folder and uses it there.

import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import { createReadStream, existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { delimiter, extname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { blocks, check, end, npm, project, temporary, windows } from "../test-tools.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const root = join(here, "..", "..");
const NODE = process.execPath;

// The copies of the core and the licence, and a look that the generated files are current.
execFileSync(NODE, [join(root, "connect", "build.mjs"), "--check"], { stdio: "inherit" });

const packs = temporary("pack");
// Older versions of npm give a list, and npm 12 an object with the names of the packages.
const said = JSON.parse(npm("npm", ["pack", "--json", "--pack-destination", packs], here));
const packed = said.filename ? said : Object.values(said)[0];
const tarball = join(packs, packed.filename);
const app = project("app", [tarball]);
const home = join(app, "node_modules", "blood-finance");
const cli = join(home, "cli.js");

/** Runs a file of JavaScript in the project, and gives what it prints. */
let scripts = 0;
function script(text) {
  const name = `script-${(scripts += 1)}.mjs`;
  writeFileSync(join(app, name), text);
  return execFileSync(NODE, [name], { cwd: app, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
}
const run = (words, options = {}) => spawnSync(NODE, [cli, ...words], { cwd: app, encoding: "utf8", ...options });

await check("the package holds what it should, and no dependency comes with it", () => {
  assert.deepEqual(packed.files.map((f) => f.path).sort(), [
    "LICENSE", "NOTICE", "README.md", "cli.js", "core.js", "finance.wasm", "index.d.ts", "index.js", "names.js", "package.json",
  ]);
  assert.deepEqual(readdirSync(join(app, "node_modules")).filter((n) => !n.startsWith(".")), ["blood-finance"]);
  const manifest = JSON.parse(readFileSync(join(home, "package.json"), "utf8"));
  assert.equal(manifest.dependencies, undefined);
  assert.equal(manifest.version, "1.1.0");
  assert.equal(manifest.license, "Apache-2.0");
  assert.match(readFileSync(cli, "utf8"), /^#!\/usr\/bin\/env node\n/);
  console.log(`      packed ${packed.size} bytes, unpacked ${packed.unpackedSize}`);
});

await check("page/get/blood-finance.tgz holds the same files as a fresh pack", () => {
  const other = project("web-copy", [join(root, "page", "get", "blood-finance.tgz")]);
  for (const { path } of packed.files) {
    const a = readFileSync(join(home, path));
    const b = readFileSync(join(other, "node_modules", "blood-finance", path));
    const plain = (bytes) => (path.endsWith(".wasm") ? bytes : Buffer.from(bytes.toString().replaceAll("\r\n", "\n")));
    assert(plain(a).equals(plain(b)), `${path} differs: run node connect/build.mjs`);
  }
  rmSync(other, { recursive: true, force: true });
});

await check("import: every function's example, by name, by position and as a method", () => {
  const out = script(`
    import assert from "node:assert/strict";
    import { configure, finance, calculate, catalog, version } from "blood-finance";
    const all = await catalog();
    assert.equal(version, "1.1.0");
    assert.deepEqual(Object.keys(finance), [...all.map((f) => f.name), ...all.flatMap((f) => f.also ?? [])]);
    for (const f of all) {
      const bare = await finance[f.name](f.example);
      if (f.example_value !== null) assert.equal(bare, f.example_value, f.name);
      else assert.equal(typeof bare, "object", f.name);
      for (const short of f.also ?? []) assert.deepEqual(await finance[short](f.example), bare, short);
    }
    configure({ show: "full" });
    const wrong = [];
    for (const f of all) {
      const done = await finance[f.name](f.example);
      if (done.value !== f.example_value) wrong.push(f.name + ": " + done.value);
      const places = f.inputs.map((input) => f.example[input.name] ?? null);
      assert.deepEqual(await calculate(f.name, places), done, f.name);
    }
    assert.deepEqual(wrong, []);
    console.log(all.length);
  `);
  console.log(`      ${out.trim()} functions`);
});

await check("import: refusals, values that JSON cannot carry, load, many calls", () => {
  script(`
    import assert from "node:assert/strict";
    import { readFileSync } from "node:fs";
    import { configure, finance, calculate, load, request, FinanceError } from "blood-finance";
    {
      const inputs = { loan: 1000000, percent: 9, months: 12 };
      const site = "https://blood-finance.pranavdhabale.workers.dev/see#emi?loan=1000000&percent=9&months=12";
      const steps = await finance.emi(inputs, { show: "steps" });
      assert.deepEqual(Object.keys(steps), ["value", "text", "steps", "link"]);
      assert.equal(steps.link, site);
      assert.equal((await finance.emi(inputs, { show: "steps", link: false })).link, null);
      assert.equal((await finance.emi(inputs, { show: "full", link: "https://my.example/w" })).link, "https://my.example/w#emi?loan=1000000&percent=9&months=12");
      configure({ show: "full", link: false });
      assert.equal((await finance.emi(inputs)).link, null);
      assert.throws(() => configure({ show: "all" }), /answer, steps or full/);
      await assert.rejects(finance.emi(inputs, { show: "some" }), /answer, steps or full/);
    }
    const emi = { loan: "1000000", percent: "9", months: "12" };
    const refused = (work, input, words) =>
      assert.rejects(work, (e) => e instanceof FinanceError && e.input === input && words.test(e.message));
    await refused(finance.emi({ ...emi, rate: 1 }), "rate", /no input/);
    await refused(finance.emi({ ...emi, loan: NaN }), "loan", /NaN/);
    await refused(finance.emi({ ...emi, loan: 1e21 }), "loan", /as text/);
    await refused(finance.emi({ ...emi, loan: 2 ** 53 + 2 }), "loan", /as text/);
    await refused(finance.emi({ ...emi, loan: new Date() }), "loan", /date/);
    await refused(calculate("emii"), null, /did you mean emi/);
    await refused(finance.emi(emi, { styl: "indian" }), null, /no option/);
    await refused(finance.emi(emi, { style: "roman" }), "style", /style/);
    assert.equal((await finance.emi({ ...emi, loan: 1000000n, round: undefined })).value, "87451.48");
    assert.match((await finance.emi({ ...emi, loan: "1000000.000000000000001" })).text, /\\.000000000000001/);
    assert.match((await finance.emi(emi, { style: "international" })).text, /1,000,000/);
    assert.equal(JSON.parse(await request('{"do":"emi","with":[1000000,9,12]}')).value, "87451.48");

    const bytes = readFileSync(new URL(import.meta.resolve?.("blood-finance/finance.wasm") ?? "./node_modules/blood-finance/finance.wasm", import.meta.url));
    for (const source of [bytes, await WebAssembly.compile(bytes), new Response(bytes)]) {
      await load(source);
      assert.equal((await finance.emi(emi)).value, "87451.48");
    }
    await assert.rejects(load(new Uint8Array([1, 2, 3])));
    assert.equal((await finance.emi(emi)).value, "87451.48");

    const before = process.memoryUsage().arrayBuffers;
    for (let i = 0; i < 3000; i++) await finance.emi(emi);
    for (let i = 0; i < 30; i++) await finance.plan({ loan: "1000000", percent: "9", months: "360", payment: "8046.23" });
    assert(process.memoryUsage().arrayBuffers - before < 32e6, "memory grows with every call");
  `);
});

await check("the command: words, files, standard input, exit codes", () => {
  assert.equal(run(["emi", "10,00,000", "9", "12", "--value"]).stdout, "87451.48\n");
  assert.equal(run(["emi", "--loan=10,00,000", "--percent", "9", "--months", "12", "--value"]).stdout, "87451.48\n");
  assert.match(run([]).stdout, /blood-finance help emi/);
  assert.equal(run(["--version"]).stdout, "blood-finance 1.1.0\n");
  assert.match(run(["list"]).stdout, /emi/);
  assert.match(run(["help", "emi"]).stdout, /months/);
  assert.equal(JSON.parse(run(["emi", "1000000", "9", "12", "--json"]).stdout).value, "87451.48");
  const wrong = run(["emii"]);
  assert.equal(wrong.status, 2);
  assert.match(wrong.stderr, /did you mean emi/);
  assert.equal(wrong.stdout, "");
  assert.equal(run(["emi", "1000000", "9"]).status, 2);
  assert.equal(run(["emi", "x", "9", "12"]).status, 1);

  // A folder and a file with blanks in their names, as on Windows and Mac.
  writeFileSync(join(app, "my owners.txt"), "Asha=6000000;Ravi=4000000\r\n");
  assert.equal(run(["cap_table", "@my owners.txt", "--value"]).stdout, "10000000\n");
  assert.equal(run(["cap_table", `@${join(app, "my owners.txt")}`, "--value"]).stdout, "10000000\n");
  // UTF-8 with a mark at its start, and UTF-16, as Windows writes them.
  writeFileSync(join(app, "loan.txt"), "\ufeff1000000\r\n");
  assert.equal(run(["emi", "@loan.txt", "9", "12", "--value"]).stdout, "87451.48\n");
  writeFileSync(join(app, "loan16.txt"), Buffer.from("\ufeff1000000", "utf16le"));
  assert.equal(run(["emi", "@loan16.txt", "9", "12", "--value"]).stdout, "87451.48\n");
  assert.equal(run(["emi", "@-", "9", "12", "--value"], { input: "1000000\n" }).stdout, "87451.48\n");
  const missing = run(["emi", "@nothing.txt", "9", "12"]);
  assert.equal(missing.status, 2);
  assert.match(missing.stderr, /cannot read nothing.txt/);

  const report = script(`
    import { catalog } from "blood-finance";
    const f = (await catalog()).find((one) => one.name === "check_report");
    console.log(JSON.stringify(f?.example ?? null));
  `);
  const example = JSON.parse(report);
  if (example) {
    writeFileSync(join(app, "report.xml"), example.report);
    writeFileSync(join(app, "links.xml"), example.links);
    const checked = run(["check_report", "report.xml", "-"], { input: example.links });
    assert.equal(checked.status, 0, checked.stderr);
    assert.match(checked.stdout, /adds? up/);
  }
});

await check("npx blood-finance, and a pipe that closes early", () => {
  assert.equal(npm("npx", ["--no-install", "blood-finance", "emi", "1000000", "9", "12", "--value"], app), "87451.48\n");
  if (!windows) {
    const piped = spawnSync("sh", ["-c", `"${NODE}" "${cli}" list | head -1`], { encoding: "utf8" });
    assert.equal(piped.stderr, "");
  }
});

await check("mcp: one message on each line", async () => {
  const child = spawn(NODE, [cli, "mcp"], { cwd: app });
  let out = "";
  let err = "";
  child.stdout.on("data", (chunk) => (out += chunk));
  child.stderr.on("data", (chunk) => (err += chunk));
  const ping = (id) => JSON.stringify({ jsonrpc: "2.0", id, method: "ping" });
  child.stdin.write(`${ping(1)}\r\n\n{"jsonrpc":"2.0","method":"notifications/initialized"}\nrubbish\n`);
  child.stdin.write(`${"x".repeat(8_100_000)}\n`);
  // A message that comes in two pieces, and a last one without a line end.
  child.stdin.write(ping(2).slice(0, 10));
  child.stdin.end(`${ping(2).slice(10)}\n${ping(3)}`);
  const code = await new Promise((done) => child.on("close", done));
  assert.equal(code, 0);
  assert.equal(err, "");
  const replies = out.trimEnd().split("\n").map((line) => JSON.parse(line));
  assert.deepEqual(replies.map((r) => r.id ?? null), [1, null, null, 2, 3]);
  assert.equal(replies[1].error.code, -32700);
  assert.match(replies[2].error.message, /too long/);
});

await check("mcp: the official client over standard input and output, every function", async () => {
  const sdk = process.env.BF_TOOLS ?? project("sdk", ["@modelcontextprotocol/sdk@1.32.3"]);
  const need = createRequire(join(sdk, "package.json"));
  const get = (name) => import(pathToFileURL(need.resolve(name)).href);
  const { Client } = await get("@modelcontextprotocol/sdk/client/index.js");
  const { StdioClientTransport } = await get("@modelcontextprotocol/sdk/client/stdio.js");
  const client = new Client({ name: "test", version: "1" });
  await client.connect(new StdioClientTransport({ command: NODE, args: [cli, "mcp"] }));
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ["finance_calculate", "finance_find", "finance_help"]);
  const all = JSON.parse(script('import { catalog } from "blood-finance"; console.log(JSON.stringify(await catalog()));'));
  for (const f of all) {
    const done = await client.callTool({ name: "finance_calculate", arguments: { function: f.name, inputs: f.example } });
    assert(!done.isError, `${f.name}: ${done.content[0].text}`);
    assert.equal(done.structuredContent.value, f.example_value, f.name);
  }
  await client.close();
  if (!process.env.BF_TOOLS) rmSync(sdk, { recursive: true, force: true });
});

await check("types: they fit a correct use and refuse a wrong one", () => {
  const typescript = process.env.BF_TOOLS && existsSync(join(process.env.BF_TOOLS, "node_modules", "typescript"))
    ? process.env.BF_TOOLS
    : project("tsc", ["typescript@5.9.3"]);
  const guide = blocks(join(here, "README.md")).filter((b) => b.lang === "ts");
  guide.forEach((block, i) => writeFileSync(join(app, `guide-${i}.ts`), block.text));
  writeFileSync(join(app, "wrong.ts"), `
    import { finance, calculate, load } from "blood-finance";
    await finance.emi({ loan: "1", percent: 9, months: 12 }, { style: "international" });
    await finance.emi([1, 9, 12]);
    await finance.xirr({ flows: [["2026-04-10", -50000], { date: "2027-04-10", amount: "60000" }] });
    await calculate("emi", { loan: 1 });
    await load(new Uint8Array());
    // @ts-expect-error: there is no such input
    await finance.emi({ loan: "1", percent: 9, months: 12, rate: 1 });
    // @ts-expect-error: months is missing
    await finance.emi({ loan: "1", percent: 9 });
    // @ts-expect-error: there is no such function
    await finance.emii({});
  `);
  const files = [...guide.map((_, i) => `guide-${i}.ts`), "wrong.ts"];
  for (const resolution of ["nodenext", "bundler"]) {
    const done = spawnSync(
      NODE,
      [join(typescript, "node_modules", "typescript", "bin", "tsc"), "--noEmit", "--strict", "--target", "es2022",
        "--module", resolution === "bundler" ? "esnext" : "nodenext", "--moduleResolution", resolution,
        "--lib", "es2022,dom", ...files],
      { cwd: app, encoding: "utf8" },
    );
    assert.equal(done.status, 0, done.stdout);
  }
});

await check("every example of the guide", () => {
  let count = 0;
  const guide = blocks(join(here, "README.md"));
  for (let i = 0; i < guide.length; i++) {
    const { lang, text } = guide[i];
    if (lang === "js" && text.includes("export default")) {
      // The Worker: here the module is read from the disk. connect/web/test.mjs runs it in wrangler.
      const out = script(
        text
          .replace(/import wasm from "blood-finance\/finance.wasm";/, 'import { readFileSync } from "node:fs";\nconst wasm = new WebAssembly.Module(readFileSync("node_modules/blood-finance/finance.wasm"));')
          .replace("export default", "const worker =") + "\nconsole.log(await (await worker.fetch()).text());",
      );
      assert.equal(out, "87451.48\n");
    } else if (lang === "js") {
      const expected = [...text.matchAll(/\/\/ prints (.*)$/gm)].map((m) => m[1]);
      assert(expected.length, "an example that shows nothing");
      assert.equal(script(text).trimEnd(), expected.join("\n"));
    } else if (lang === "sh") {
      const words = [...text.matchAll(/"([^"]*)"|(\S+)/g)].map((m) => m[1] ?? m[2]);
      assert.deepEqual(words.slice(0, 2), ["npx", "blood-finance"]);
      assert.equal(guide[i + 1]?.lang, "text", `no output is shown for: ${text}`);
      const done = run(words.slice(2));
      assert.equal(done.status, 0, done.stderr);
      assert.equal(unlinked(done.stdout), guide[i + 1].text);
    } else if (lang === "json") {
      const server = JSON.parse(text).mcpServers["blood-finance"];
      assert.deepEqual(server.args.slice(-2), ["blood-finance", "mcp"]);
    } else continue;
    count += 1;
  }
  assert(count >= 8, `only ${count} examples`);
  // The commands that the guide names in its text.
  assert.equal(run(["list", "loan"]).status, 0);
  assert.equal(run(["help", "emi"]).status, 0);
});

/** A program that is on this computer, or nothing. */
/** What the command prints without the link at its end, which the guide speaks of once. */
function unlinked(text) {
  return text.replace(/\n\n  https:\/\/\S+\/see#\S+\s*$/, "").trimEnd();
}

function found(names) {
  for (const name of names) {
    if (name.includes("/") || name.includes("\\")) {
      if (existsSync(name)) return name;
      continue;
    }
    for (const folder of (process.env.PATH ?? "").split(delimiter)) {
      const file = join(folder, windows ? `${name}.exe` : name);
      if (existsSync(file)) return file;
    }
  }
}

const EXAMPLE = 'import { finance } from "blood-finance";\nconsole.log(await finance.emi([1000000, 9, 12]));\n';
writeFileSync(join(app, "example.mjs"), EXAMPLE);

for (const [name, words] of [
  ["deno", ["run", "--allow-read", "--node-modules-dir=manual", "example.mjs"]],
  ["bun", ["example.mjs"]],
]) {
  const program = found([name]);
  if (!program) {
    console.log(`skip  ${name}: not on this computer`);
    continue;
  }
  await check(`${name}: the import, and the command`, () => {
    assert.equal(execFileSync(program, words, { cwd: app, encoding: "utf8" }), "87451.48\n");
    const command = name === "deno" ? ["run", "--allow-read", "--node-modules-dir=manual", cli] : [cli];
    assert.equal(execFileSync(program, [...command, "emi", "1000000", "9", "12", "--value"], { cwd: app, encoding: "utf8" }), "87451.48\n");
    const mcp = execFileSync(program, [...command, "mcp"], { cwd: app, encoding: "utf8", input: '{"jsonrpc":"2.0","id":1,"method":"ping"}\n' });
    assert.equal(JSON.parse(mcp).id, 1);
  });
}

const chrome = found([
  "google-chrome", "chromium", "chromium-browser",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
]);
if (!chrome) console.log("skip  browser: Chrome is not on this computer");
else {
  await check("in Chrome: the example of the guide, without a bundler", async () => {
    const html = blocks(join(here, "README.md")).find((b) => b.lang === "html").text;
    const types = { ".js": "text/javascript", ".wasm": "application/wasm" };
    // The page tells the server what it shows, as soon as the example has written it.
    const report = '<script type="module">const out = document.getElementById("out");' +
      'const tell = () => out.textContent && fetch("/shown?" + encodeURIComponent(out.textContent));' +
      "new MutationObserver(tell).observe(out, { childList: true }); tell();</script>";
    let shown;
    const answered = new Promise((done) => (shown = done));
    const server = createServer((request, response) => {
      const { pathname, search } = new URL(request.url, "http://x");
      if (pathname === "/shown") {
        shown(decodeURIComponent(search.slice(1)));
        return response.writeHead(204).end();
      }
      if (pathname === "/") {
        response.writeHead(200, {
          "Content-Type": "text/html; charset=utf-8",
          "Content-Security-Policy": "default-src 'none'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; connect-src 'self'",
        });
        return response.end(`<!doctype html><title>t</title>${html}${report}`);
      }
      const file = join(app, pathname);
      if (!existsSync(file)) return response.writeHead(404).end();
      response.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" });
      createReadStream(file).pipe(response);
    });
    await new Promise((done) => server.listen(0, "127.0.0.1", done));
    const profile = temporary("chrome");
    const child = spawn(chrome, [
      "--headless=new", "--disable-gpu", "--no-sandbox", "--no-first-run", "--no-proxy-server",
      `--user-data-dir=${profile}`, "--remote-debugging-port=0", `http://127.0.0.1:${server.address().port}/`,
    ], { stdio: "ignore" });
    const closed = new Promise((done) => child.on("close", done));
    let timer;
    try {
      const late = new Promise((_, fail) => (timer = setTimeout(() => fail(new Error("the page showed nothing in 60 s")), 60_000)));
      assert.equal(await Promise.race([answered, late]), "87451.48");
    } finally {
      clearTimeout(timer);
      child.kill();
      await closed;
      server.closeAllConnections();
      server.close();
      try {
        rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
      } catch {} // Windows may still hold a file of it. It is in the temporary folder.
    }
  });
}

rmSync(app, { recursive: true, force: true });
rmSync(packs, { recursive: true, force: true });
end();
