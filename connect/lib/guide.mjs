// Reads the examples of a spreadsheet guide, so that a test can work them out.
//
// A table whose first head cell is empty and whose other head cells are column letters is a piece of a sheet.
// A table with the head "Formula | Result" has formulas, each with what the cell must show.
import { readFileSync } from "node:fs";

const cellsOf = (line) => line.trim().replace(/^\||\|$/g, "").split("|").map((s) => s.trim().replace(/^`(.*)`$/, "$1"));

export function readGuide(path, toDate) {
  const sheet = new Map();
  const formulas = [];
  const lines = readFileSync(path, "utf8").split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (!lines[i].startsWith("|") || !/^\|[\s:|-]+\|$/.test((lines[i + 1] || "").trim())) continue;
    const head = cellsOf(lines[i]);
    const rows = [];
    let j = i + 2;
    while (j < lines.length && lines[j].startsWith("|")) rows.push(cellsOf(lines[j++]));
    if (head[0] === "" && head.slice(1).every((h) => /^[A-Z]$/.test(h))) {
      for (const row of rows) {
        row.slice(1).forEach((text, k) => {
          let value = text;
          if (/^-?\d+(\.\d+)?$/.test(text)) value = Number(text);
          else if (/^\d{4}-\d\d-\d\d$/.test(text)) value = toDate(text);
          sheet.set(`${head[k + 1]}${row[0]}`, value);
        });
      }
    } else if (head[0] === "Formula" && head[1] === "Result") {
      for (const [formula, result] of rows) formulas.push({ formula, result });
    }
    i = j - 1;
  }
  return { sheet, formulas };
}

/** `=NAME(args)` as the name and the values. A range becomes rows of cells; a blank cell is "". */
export function parseFormula(formula, sheet) {
  const found = /^=([A-Z][A-Z0-9_.]*)\((.*)\)$/.exec(formula);
  if (!found) throw new Error(`not a formula: ${formula}`);
  const parts = [];
  let part = "";
  let quoted = false;
  for (const c of found[2]) {
    if (c === '"') quoted = !quoted;
    if (c === "," && !quoted) {
      parts.push(part);
      part = "";
    } else part += c;
  }
  if (found[2] !== "") parts.push(part);
  const args = parts.map((raw) => {
    const text = raw.trim();
    if (text === "") return null;
    if (text.startsWith('"')) return text.slice(1, -1).replaceAll('""', '"');
    if (/^-?\d+(\.\d+)?$/.test(text)) return Number(text);
    const range = /^([A-Z])(\d+):([A-Z])(\d+)$/.exec(text);
    if (range) {
      const rows = [];
      for (let r = Number(range[2]); r <= Number(range[4]); r++) {
        const row = [];
        for (let c = range[1].charCodeAt(0); c <= range[3].charCodeAt(0); c++) row.push(sheet.get(String.fromCharCode(c) + r) ?? "");
        rows.push(row);
      }
      return rows;
    }
    if (/^[A-Z]\d+$/.test(text)) return sheet.get(text) ?? "";
    throw new Error(`cannot read "${text}" in ${formula}`);
  });
  return { name: found[1], args };
}
