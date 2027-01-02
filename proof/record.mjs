// Keeps what the runs on GitHub found. GitHub deletes its logs after some time, so the results are written down here:
//
//   proof/records/runs.csv      one line for each run: commit, why it ran, the result, all cases, the fingerprint of its logs
//   proof/records/2027-01.csv   one line for each proof of each run of that month: seeds, cases, wrong, the fingerprint of its output
//   proof/records/README.md     the same as a page to read
//
//   node proof/record.mjs             asks GitHub for the runs that are not written down yet, and adds them
//   node proof/record.mjs --page      only writes the page again
//
// It needs `gh`, signed in or with GH_TOKEN. A run is never changed once it is written down.

import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL("records/", import.meta.url));
const repo = process.env.GITHUB_REPOSITORY || "dpraanav558-glitch/blood-finance";
const RUNS = `${here}runs.csv`;
const RUN_COLUMNS = ["run", "date", "commit", "version", "why", "result", "jobs", "good", "failed", "cases", "wrong", "fingerprint", "id"];
const CASE_COLUMNS = ["run", "commit", "proof", "seeds", "cases", "wrong", "fingerprint"];

const gh = (path) => execFileSync("gh", ["api", path], { encoding: "utf8", maxBuffer: 1 << 29, stdio: ["ignore", "pipe", "pipe"] });
const sha = (text) => createHash("sha256").update(text).digest("hex");

const cell = (x) => (/[",\n]/.test(String(x)) ? `"${String(x).replaceAll('"', '""')}"` : String(x));
function read(file) {
  if (!existsSync(file)) return [];
  const [head, ...lines] = readFileSync(file, "utf8").trim().split("\n").map((line) => [...line.matchAll(/("(?:[^"]|"")*"|[^,]*)(?:,|$)/g)].map((m) => m[1].replace(/^"|"$/g, "").replaceAll('""', '"')));
  return lines.map((line) => Object.fromEntries(head.map((name, i) => [name, line[i] ?? ""])));
}
const write = (file, columns, rows) => writeFileSync(file, [columns, ...rows.map((r) => columns.map((c) => cell(r[c] ?? "")))].map((line) => line.join(",")).join("\n") + "\n");

// The version of the library at a commit.
function version(commit) {
  for (const file of ["finance/package.blood", "package.blood", "blood.toml"]) {
    try {
      const text = execFileSync("git", ["show", `${commit}:${file}`], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
      const found = /version\D{0,6}(\d+\.\d+\.\d+)/.exec(text);
      if (found) return found[1];
    } catch { /* this commit has no such file */ }
  }
  return "";
}

// What the log of a job says about cases.
export function found(job, log) {
  const rows = [];
  const lines = log.split("\n").map((line) => line.replace(/^\uFEFF?\d{4}-\d\d-\d\dT[\d:.]+Z /, "").replace(/\x1b\[[\d;]*m/g, ""));
  let proof = null, spoiled = false;
  for (const line of lines) {
    let m;
    if ((m = /^== (\w+)$/.exec(line))) { proof = m[1]; spoiled = false; }
    else if (/^==> .*-spoil\.txt <==$/.test(line)) { spoiled = true; }
    else if ((m = /^(\w+): (\d+) cases, (\d+) wrong(?:, seeds (\d+) to (\d+), output ([0-9a-f]{64}))?$/.exec(line)))
      rows.push({ proof: m[1], seeds: m[4] ? `${m[4]}-${m[5]}` : "", cases: m[2], wrong: m[3], fingerprint: m[6] ?? "" });
    else if (!spoiled && proof && (m = /^(\d+) cases, (\d+) wrong$/.exec(line))) { rows.push({ proof, seeds: "fixed", cases: m[1], wrong: m[2], fingerprint: "" }); proof = null; }
    else if ((m = /^(\d+) cases, (\d+) different/.exec(line))) rows.push({ proof: job === "newest" ? "second calculation, newest Blood" : "second calculation", seeds: "fixed", cases: m[1], wrong: m[2], fingerprint: "" });
    else if ((m = /^(\d+) filings, (\d+) sums, (\d+) differences/.exec(line))) rows.push({ proof: "real filings against Arelle", seeds: `${m[1]} filings`, cases: m[2], wrong: m[3], fingerprint: "" });
  }
  return rows;
}

const WHY = { push: "a change", schedule: "every day", workflow_dispatch: "by hand", pull_request: "a pull request" };

function collect() {
  mkdirSync(here, { recursive: true });
  const runs = read(RUNS);
  const known = new Set(runs.map((r) => r.id));
  const fresh = [];
  for (let page = 1; ; page += 1) {
    const list = JSON.parse(gh(`repos/${repo}/actions/workflows/check.yml/runs?per_page=100&page=${page}`)).workflow_runs;
    fresh.push(...list.filter((r) => r.status === "completed" && r.event !== "pull_request" && ["main", "next"].includes(r.head_branch) && !known.has(String(r.id))));
    if (list.length < 100 || list.every((r) => known.has(String(r.id)))) break;
  }
  fresh.sort((a, b) => a.run_number - b.run_number);
  const months = {};
  for (const run of fresh) {
    const jobs = JSON.parse(gh(`repos/${repo}/actions/runs/${run.id}/jobs?per_page=100`)).jobs.filter((j) => j.conclusion !== "skipped").sort((a, b) => (a.name < b.name ? -1 : 1));
    const logs = [];
    let gone = false;
    for (const job of jobs) {
      try { logs.push([job.name, gh(`repos/${repo}/actions/jobs/${job.id}/logs`)]); } catch { gone = true; }
    }
    const rows = logs.flatMap(([name, log]) => found(name, log));
    const commit = run.head_sha.slice(0, 7);
    const month = run.created_at.slice(0, 7);
    (months[month] ??= read(`${here}${month}.csv`)).push(...rows.map((r) => ({ run: run.run_number, commit, ...r })));
    runs.push({
      run: run.run_number, date: run.created_at.replace("T", " ").slice(0, 16), commit, version: version(run.head_sha), why: WHY[run.event] ?? run.event, result: run.conclusion,
      jobs: jobs.length, good: jobs.filter((j) => j.conclusion === "success").length, failed: jobs.filter((j) => j.conclusion !== "success").map((j) => j.name).join("; "),
      cases: rows.reduce((n, r) => n + Number(r.cases), 0), wrong: rows.reduce((n, r) => n + Number(r.wrong), 0),
      fingerprint: gone || !logs.length ? "" : sha(logs.map(([, log]) => log).join("")), id: run.id,
    });
    console.log(`run ${run.run_number}: ${run.conclusion}, ${runs.at(-1).cases} cases, ${runs.at(-1).wrong} wrong${gone ? ", a log is gone" : ""}`);
  }
  for (const [month, rows] of Object.entries(months)) write(`${here}${month}.csv`, CASE_COLUMNS, rows);
  write(RUNS, RUN_COLUMNS, runs);
  return fresh.length;
}

const many = (n) => String(n).replace(/\B(?=(\d{3})+$)/g, ",");

function page() {
  const runs = read(RUNS).sort((a, b) => b.run - a.run);
  const cases = readdirSync(here).filter((f) => /^\d{4}-\d\d\.csv$/.test(f)).sort().flatMap((f) => read(here + f));
  const proofs = {};
  for (const r of cases) { const p = (proofs[r.proof] ??= { runs: new Set(), cases: 0, wrong: 0 }); p.runs.add(r.run); p.cases += Number(r.cases); p.wrong += Number(r.wrong); }
  const sum = (key) => runs.reduce((n, r) => n + Number(r[key]), 0);
  const link = (r) => `[${r.run}](https://github.com/${repo}/actions/runs/${r.id})`;
  const at = (r) => `[\`${r.commit}\`](https://github.com/${repo}/commit/${r.commit})`;
  const wrong = runs.filter((r) => Number(r.wrong) > 0);
  const text = `# What the runs found

Every change and every day, GitHub runs the [proofs](../README.md). It deletes its logs after some time, so the results are written down here, good or bad. [\`record.mjs\`](../record.mjs) makes this page, and nobody writes it by hand.

**${many(runs.length)} runs, ${many(sum("cases"))} cases, ${many(sum("wrong"))} wrong.** The fixed cases are the same in every run and count each time. ${runs.filter((r) => r.result !== "success").length} runs failed. ${wrong.length ? `In ${wrong.length === 1 ? "one of them" : `${wrong.length} of them`} a proof found something wrong; in the others something else stopped, and the table says which part.` : "No proof found a wrong number in them. Something else stopped, and the table says which part."}

| File | What is in it |
|---|---|
| [\`runs.csv\`](runs.csv) | One line for each run: the commit, why it ran, the result, all cases, and the SHA-256 of its logs |
${readdirSync(here).filter((f) => /^\d{4}-\d\d\.csv$/.test(f)).sort().reverse().map((f) => `| [\`${f}\`](${f}) | One line for each proof in each run of that month: the seeds, the cases, and the SHA-256 of its output |`).join("\n")}

## Do it again

A seed is the number that decides the random cases. So anybody can repeat a run, also when its logs are gone:

\`\`\`sh
git checkout COMMIT
blood build proof.run --target wasm32-unknown-unknown --emit cdylib --release -o proof/library.wasm
node proof/again.mjs tax 1000 1019
\`\`\`

The last line runs one proof with the seeds 1000 to 1019. It prints the cases, and the same SHA-256 as the record. Runs before number ${firstPrint(cases)} have the seeds and the number of cases, but no SHA-256 of the output.

## The runs

| Run | Day (UTC) | Version | Commit | Why | Result | Parts | Cases | Wrong |
|---|---|---|---|---|---|---|---|---|
${runs.slice(0, 60).map((r) => `| ${link(r)} | ${r.date} | ${r.version} | ${at(r)} | ${r.why} | ${r.result === "success" ? "good" : `${r.result}: ${r.failed}`} | ${r.good} of ${r.jobs} | ${many(r.cases)} | ${many(r.wrong)} |`).join("\n")}
${runs.length > 60 ? `\nThe older ones are in [\`runs.csv\`](runs.csv).\n` : ""}
## All runs together, by proof

| Proof | Runs | Cases | Wrong |
|---|---|---|---|
${Object.entries(proofs).sort((a, b) => b[1].cases - a[1].cases).map(([name, p]) => `| ${name} | ${p.runs.size} | ${many(p.cases)} | ${many(p.wrong)} |`).join("\n")}
`;
  writeFileSync(`${here}README.md`, text);
}

function firstPrint(cases) {
  const with_ = cases.filter((r) => r.fingerprint).map((r) => Number(r.run));
  return with_.length ? Math.min(...with_) : Math.max(0, ...cases.map((r) => Number(r.run))) + 1;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const added = process.argv.includes("--page") ? 0 : collect();
  page();
  console.log(`${added} runs added`);
}
