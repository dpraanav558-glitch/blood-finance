// Makes one table out of the lines `job|who|microseconds|answer`, and stops when the answers differ.
//   node speed/table.mjs all.txt
import { readFileSync } from "node:fs";

const jobs = new Map();
for (const line of readFileSync(process.argv[2], "utf8").split("\n").filter(Boolean)) {
  const [job, who, time, answer] = line.trim().split("|");
  if (!jobs.has(job)) jobs.set(job, []);
  jobs.get(job).push({ who, time: Number(time), answer });
}

let wrong = 0;
for (const [job, runs] of jobs) {
  const own = runs.find((run) => run.who.startsWith("Blood"));
  console.log(`\n**${job}**\n\n| Who | Time | Compared with Blood |\n|---|---|---|`);
  for (const run of runs.sort((a, b) => a.time - b.time)) {
    // Ordinary floating point numbers may miss the last places. Exact decimals may not.
    const same = Math.abs(run.answer - own.answer) <= (run.who.includes("floats") ? 0.01 : 0.000002);
    if (!same) wrong += 1;
    const times = run.time / own.time;
    const words = run === own ? "" : times >= 1 ? `${times.toFixed(1)} times slower` : `${(1 / times).toFixed(1)} times faster`;
    console.log(`| ${run.who} | ${(run.time / 1000).toFixed(1)} ms | ${words}${same ? "" : ` **another result: ${run.answer}**`} |`);
  }
}
process.exit(wrong || !jobs.size ? 1 : 0);
