// Runs the browser build in Node: node demo/try.mjs built/finance.wasm
import { readFileSync } from "node:fs";
import { load } from "./finance.js";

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
expect("save|5,000|12|10|0|6", (r) => r.worked.value === "1161695.38" && r.table.rows.length === 10);
expect("last|10,00,000|10,000|7", (r) => r.full === "150" && r.last === "5183.91");
expect("risk|100 120 90 105 130 125|month|6", (r) => r.readings.length === 4 && r.readings[3].worked.value === "25");
expect("worth|100 112 125 138 150|11|3|200|50|100", (r) => r.worked.value === "14.48" && r.table.cells.length === 3);
expect("option|call|100|95|0.5|20|5", (r) => r.worked.value === "9.87" && r.moves.delta.startsWith("0.72913"));
expect("round|10,00,000|16,00,00,000|4,00,00,000|10|1,00,00,000|10,00,00,000|20", (r) => r.holders.length === 4 && r.price === "126");
expect("tax|15,00,000|0|1,50,000|under60", (r) => r.new === "97500" && r.old === "210600" && r.better === "new");
expect("ppf|1,50,000|15|7.1", (r) => r.value === "4068208" && r.rows.length === 15);
expect("emi|1000|9|0", (r) => r.error.includes("at least one month"));
