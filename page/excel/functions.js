// blood-finance for Excel: the custom functions. They run inside Excel with the core as WebAssembly, so nothing
// is sent anywhere. Nothing is calculated here: cells go in as text and the core's answer comes back.
// table.js (made from the catalogue) has to be loaded first.
(function () {
  "use strict";

  const TABLE = self.BLOOD_FINANCE_TABLE;
  const STYLE = "indian"; // how large numbers look in the working: "indian" or "international"
  const own = (object, key) => Object.prototype.hasOwnProperty.call(object, key);
  const here = typeof document !== "undefined" && document.currentScript ? document.currentScript.src : null;

  /** A refusal in words. `gone` when the core itself could not be had. */
  class Refusal extends Error {
    constructor(message, gone) {
      super(message);
      this.gone = !!gone;
    }
  }

  /* ---------- the core ---------- */

  let running = null;

  async function start() {
    let bytes;
    try {
      const response = await fetch(here ? new URL("../get/finance.wasm", here) : "../get/finance.wasm");
      if (!response.ok) throw new Error("HTTP " + response.status);
      bytes = await response.arrayBuffer();
    } catch (trouble) {
      throw new Refusal("the calculator could not be loaded: " + trouble.message, true);
    }
    const { instance } = await WebAssembly.instantiate(bytes, {});
    const { memory, blood_alloc, blood_free, finance_run } = instance.exports;
    return (request) => {
      const data = new TextEncoder().encode(JSON.stringify(request));
      const from = blood_alloc(data.length, 16) >>> 0;
      if (!from) throw new Refusal("not enough memory for this calculation");
      new Uint8Array(memory.buffer, from, data.length).set(data);
      for (let room = 1 << 18; ; ) {
        const to = blood_alloc(room, 16) >>> 0;
        if (!to) throw new Refusal("not enough memory for this calculation");
        const length = finance_run(from, data.length, to, room) >>> 0;
        const text = length <= room ? new TextDecoder().decode(new Uint8Array(memory.buffer, to, length)) : null;
        blood_free(to, room);
        if (text !== null) {
          blood_free(from, data.length);
          return JSON.parse(text);
        }
        room = length;
      }
    };
  }

  async function ask(request) {
    if (!running) running = start();
    let core;
    try {
      core = await running;
    } catch (trouble) {
      running = null;
      throw trouble;
    }
    try {
      return core(request);
    } catch (trouble) {
      running = null; // its memory cannot be trusted any more
      throw trouble instanceof Refusal ? trouble : new Refusal("the calculation stopped; the input may be too large");
    }
  }

  /* ---------- blank cells ---------- */

  const isBlank = (v) => v === undefined || v === null || v === "" || (Array.isArray(v) && v.every(isBlank));
  const hasZero = (v) => (Array.isArray(v) ? v.some(hasZero) : v === 0);
  const ADDRESS = /^(.+)!(\$?[A-Z]*\$?\d*(?::\$?[A-Z]*\$?\d*)?)$/;

  // Excel can hand a blank cell to a function as 0. A blank must not be read as a zero, so where a 0 comes from
  // cells, the cells themselves are read.
  async function withoutFalseZeros(values, addresses) {
    const doubtful = [];
    values.forEach((v, i) => {
      const found = addresses && typeof addresses[i] === "string" && ADDRESS.exec(addresses[i]);
      if (found && hasZero(v)) doubtful.push({ i, sheet: found[1].replace(/^'(.*)'$/, "$1").replaceAll("''", "'"), cells: found[2] });
    });
    if (!doubtful.length) return values;
    let ranges;
    try {
      const context = new Excel.RequestContext();
      ranges = doubtful.map(({ sheet, cells }) => {
        const range = context.workbook.worksheets.getItem(sheet).getRange(cells);
        range.load("values");
        return range;
      });
      await context.sync();
    } catch (trouble) {
      throw new Refusal("could not check whether a cell with 0 is blank: " + trouble.message);
    }
    const out = values.slice();
    doubtful.forEach(({ i }, k) => {
      const cells = ranges[k].values;
      const fix = (v, r, c) => (v === 0 && cells[r] && cells[r][c] === "" ? "" : v);
      out[i] = Array.isArray(out[i]) ? out[i].map((row, r) => row.map((v, c) => fix(v, r, c))) : fix(out[i], 0, 0);
    });
    return out;
  }

  /* ---------- cells to text ---------- */

  /** A number of a cell as text, with its own digits and no "e". */
  function digits(n) {
    if (!Number.isFinite(n)) throw new Refusal("a cell does not hold a usable number");
    const s = String(n);
    const found = /^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);
    if (!found) return s;
    const all = found[2] + (found[3] || "");
    const point = 1 + Number(found[4]);
    if (point <= 0) return found[1] + "0." + "0".repeat(-point) + all;
    if (point >= all.length) return found[1] + all + "0".repeat(point - all.length);
    return found[1] + all.slice(0, point) + "." + all.slice(point);
  }

  let from1904 = null; // a promise, so that cells asked about at the same time get one answer

  // A workbook can count its days from 1904 (old Mac files). There the day number of 1 January 1904 is 0.
  function uses1904() {
    if (!from1904) {
      from1904 = (async () => {
        try {
          const context = new Excel.RequestContext();
          const day = context.workbook.functions.date(1904, 1, 1);
          day.load("value");
          await context.sync();
          return day.value === 0;
        } catch {
          return false;
        }
      })();
    }
    return from1904;
  }

  /** Excel keeps a date as the number of the day. A time of day is left away. */
  async function dateOf(serial, name) {
    let day = Number(digits(serial).split(".")[0]);
    if (await uses1904()) day += 1462;
    // Excel counts a 29 February 1900 (day 60) that never was.
    if (day < 1 || day === 60 || day > 2958465) throw new Refusal(name + ": " + digits(serial) + " is not a date");
    const start = Date.UTC(1899, 11, day < 60 ? 31 : 30);
    return new Date(start + day * 86400000).toISOString().slice(0, 10);
  }

  async function cellText(v, kind, name) {
    if (typeof v === "number") {
      if (kind === "d") return dateOf(v, name);
      const s = digits(v);
      // A cell that shows 9% holds 0.09. Sent as it is, it would mean 0.09%.
      if (kind === "p" && /^-?0\./.test(s)) {
        throw new Refusal(name + ": the cell holds " + s + '. For 9% write 9, not a cell formatted as percent. For a rate below 1%, write it as text, such as "0.5%".');
      }
      return s;
    }
    if (typeof v === "boolean") return kind === "y" ? v : String(v);
    if (typeof v === "string") return v;
    throw new Refusal(name + ": a cell holds an error or something that is no value");
  }

  const flat = (v) => (Array.isArray(v) ? v.flat() : [v]);
  const each = (list, work) => Promise.all(list.map(work));

  async function datedOf(v, name) {
    if (!Array.isArray(v)) return cellText(v, "t", name);
    let rows = v;
    if (rows[0].length !== 2) {
      if (rows.length !== 2) throw new Refusal(name + ": select two columns, the dates and the amounts");
      rows = rows[0].map((x, i) => [x, rows[1][i]]);
    }
    const heading = (x) => typeof x === "string" && x !== "" && !/\d/.test(x);
    if (heading(rows[0][0]) && heading(rows[0][1])) rows = rows.slice(1);
    return each(rows.filter((r) => !isBlank(r)), async ([on, amount]) =>
      [await cellText(on, "d", name), await cellText(amount, "n", name)]);
  }

  async function tableOf(v, columns, name) {
    if (!Array.isArray(v)) return cellText(v, "t", name);
    // One column of cells, each a row written as text: "Asha=6000000".
    if (v[0].length === 1 && columns.length > 1 && v.every((r) => isBlank(r) || String(r[0]).includes("="))) {
      return v.filter((r) => !isBlank(r)).map((r) => String(r[0])).join(";");
    }
    const names = columns.map((c) => c[0]);
    const headings = !isBlank(v[0]) && v[0].every((x) => isBlank(x) || names.includes(String(x).trim().toLowerCase().replace(/ /g, "_")));
    return each((headings ? v.slice(1) : v).filter((r) => !isBlank(r)), async (r) => {
      const row = await each(r, async (x, i) => (isBlank(x) ? null : cellText(x, columns[i] ? columns[i][1] : "t", name)));
      while (row.length && row[row.length - 1] === null) row.pop();
      return row;
    });
  }

  const signature = (f) => f[2].map((i) => (i[2] ? i[0] : "[" + i[0] + "]")).join(", ");

  /** The inputs of the request, by name, from the values of a formula. */
  async function inputsOf(name, values) {
    const inputs = TABLE[name][2];
    while (values.length && isBlank(values[values.length - 1])) values.pop();
    if (values.length > inputs.length) {
      throw new Refusal(name + " takes " + inputs.length + " inputs at most: " + signature(TABLE[name]));
    }
    const out = {};
    for (let i = 0; i < values.length; i++) {
      const [key, kind, , , , columns] = inputs[i];
      let v = values[i];
      if (Array.isArray(v) && v.length === 1 && v[0].length === 1) v = v[0][0];
      if (isBlank(v)) continue;
      if (kind === "N") {
        out[key] = Array.isArray(v)
          ? await each(flat(v).filter((x) => !isBlank(x)), (x) => cellText(x, "n", key))
          : await cellText(v, "n", key);
      } else if (kind === "D") out[key] = await datedOf(v, key);
      else if (kind === "R") out[key] = await tableOf(v, columns, key);
      else if (Array.isArray(v)) throw new Refusal(key + ": give one cell, not several");
      else out[key] = await cellText(v, kind, key);
    }
    return out;
  }

  /* ---------- the answer ---------- */

  /** "87451.48" as a number of the sheet when it keeps every digit, and else as text. */
  function asCell(value) {
    if (!/^-?\d+(\.\d+)?$/.test(value)) return value;
    const short = (s) => (s.includes(".") ? s.replace(/0+$/, "").replace(/\.$/, "") : s);
    const n = Number(value);
    return short(digits(n)) === short(value) ? n : value;
  }

  async function calculate(name, values, addresses) {
    const inputs = await inputsOf(name, await withoutFalseZeros(values, addresses));
    const reply = await ask({ link: "yes", do: name, with: inputs, style: STYLE });
    if (!reply.ok) throw new Refusal(reply.error);
    return reply;
  }

  function excelError(trouble) {
    if (typeof CustomFunctions === "undefined" || !CustomFunctions.Error) return trouble;
    const code = trouble.gone ? CustomFunctions.ErrorCode.notAvailable : CustomFunctions.ErrorCode.invalidValue;
    return new CustomFunctions.Error(code, trouble instanceof Refusal ? trouble.message : "could not calculate: " + trouble.message);
  }

  const guarded = (work) => work().catch((trouble) => {
    throw excelError(trouble);
  });

  /** =FINANCE.EMI(...) and the others: the one number. */
  const one = (name) => (...args) => guarded(async () => {
    const invocation = args.pop();
    const reply = await calculate(name, args, invocation && invocation.parameterAddresses);
    if (reply.value === null) {
      const lines = reply.text.trimEnd().split("\n");
      const last = lines[lines.length - 1].trim();
      const said = last.startsWith("Answer:") ? " " + last : "";
      throw new Refusal("there is no single number here." + said + " Use FINANCE.STEPS to see the whole result.");
    }
    return [[asCell(reply.value)]];
  });

  /** =FINANCE.STEPS("emi", ...): the working, one line in each row. */
  const steps = (first, rest, invocation) => guarded(async () => {
    const name = String(first === null ? "" : first).trim().toLowerCase();
    if (!own(TABLE, name)) {
      const reply = await ask({ do: name });
      throw new Refusal(reply.error || "there is no such function");
    }
    const values = (rest || []).map((m) => (Array.isArray(m) && m.length === 1 && m[0].length === 1 ? m[0][0] : m));
    const all = invocation && invocation.parameterAddresses;
    const addresses = all && (Array.isArray(all[1]) ? all[1] : all.slice(1));
    const reply = await calculate(name, values, addresses);
    let text = reply.text.replace(/\n+$/, "");
    if (reply.steps !== null) text += "\n\n" + reply.steps.replace(/\n+$/, "");
    return text.split("\n").map((line) => [line]);
  });

  /** =FINANCE.LINK("emi", ...): the address of a page with the working. Nothing is sent: the numbers stand in the link. */
  const link = (first, rest, invocation) => guarded(async () => {
    const name = String(first === null ? "" : first).trim().toLowerCase();
    if (!own(TABLE, name)) {
      const reply = await ask({ do: name });
      throw new Refusal(reply.error || "there is no such function");
    }
    const values = (rest || []).map((m) => (Array.isArray(m) && m.length === 1 && m[0].length === 1 ? m[0][0] : m));
    const all = invocation && invocation.parameterAddresses;
    const addresses = all && (Array.isArray(all[1]) ? all[1] : all.slice(1));
    const reply = await calculate(name, values, addresses);
    if (!reply.link) throw new Refusal("these inputs are too long for a link; use FINANCE.STEPS");
    return [[reply.link]];
  });

  /** =FINANCE.LIST(words): the functions, or the inputs of one. */
  const list = (words) => guarded(async () => {
    const wanted = String(words === undefined || words === null ? "" : words).trim().toLowerCase();
    if (own(TABLE, wanted)) {
      const f = TABLE[wanted];
      return [[wanted, f[1], ""], ["Input, in order", "What it is", "Needed?"],
        ...f[2].map((i) => [i[0], i[4] ? i[3] + ": " + i[4] : i[3], i[2] ? "yes" : "no"])];
    }
    const parts = wanted.split(/\s+/).filter(Boolean);
    const rows = Object.keys(TABLE)
      .filter((n) => parts.every((p) => (n + " " + TABLE[n][0] + " " + TABLE[n][1]).toLowerCase().includes(p)))
      .map((n) => [excelName(n), TABLE[n][1], signature(TABLE[n])]);
    if (!rows.length) throw new Refusal('no function fits "' + wanted + '"; =FINANCE.LIST() shows them all');
    return [["Function", "What it answers", "Inputs, in order; [may be left out]"], ...rows];
  });

  // Excel wants three letters at least.
  const excelName = (name) => (name === "ln" ? "NATURAL_LOG" : name.toUpperCase());

  for (const name of Object.keys(TABLE)) CustomFunctions.associate(excelName(name), one(name));
  CustomFunctions.associate("STEPS", steps);
  CustomFunctions.associate("LINK", link);
  CustomFunctions.associate("LIST", list);
})();
