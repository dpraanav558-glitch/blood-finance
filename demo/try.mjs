// Runs the browser build in Node: node demo/try.mjs built/workings.wasm
import { readFileSync } from "node:fs";
import { load } from "./workings.js";

const run = await load(readFileSync(process.argv[2]));
const expect = (request, test) => {
  const reply = run(request);
  if (!test(reply)) { console.error("wrong:", request, JSON.stringify(reply).slice(0, 300)); process.exit(1); }
  console.log("good:", request);
};
expect("emi|10,00,000|9|12", (r) => r.value === "87451.48" && r.steps.length === 4);
expect("plan|1,00,00,000|8.75|360", (r) => r.rows.length === 360 && r.rows.at(-1).balance === "0.00");
expect("explain|12000|12|3|2", (r) => r.steps[0].formula === "8039.73 x 12 / 1200");
expect("irr|-5 10.5 1 -8 1", (r) => r.answer === "several" && r.rates.length === 3);
expect("adds_up|1250 3400 980|4650|0", (r) => r.verdict === "wrong" && r.could_be.length === 1);
expect("emi|1000|9|0", (r) => r.error.includes("at least one month"));
