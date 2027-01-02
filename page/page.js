// The page to try blood-finance. The library does all the counting and reads all the numbers.
// This file only asks it, and writes the answers down. The first half is pure, so test.mjs can check it in Node.

// Numbers as text ----------------------------------------------------------------------------------------------------

const isDigit = (c) => c >= "0" && c <= "9";
const startsGroup = (left, style) =>
  style === "western" ? left % 3 === 0 : left === 3 || (left > 3 && (left - 3) % 2 === 0);

/** Groups every whole number in a text, as the library does it. Digits after a point, dates and exponents stay. */
export function group(text, style) {
  let out = "", inPower = false, i = 0;
  while (i < text.length) {
    const c = text[i];
    if (!isDigit(c)) {
      if (c === "^") inPower = true; else if (c === " " || c === ")") inPower = false;
      out += c;
      i += 1;
      continue;
    }
    let end = i;
    while (end < text.length && isDigit(text[end])) end += 1;
    const afterPoint = i > 0 && text[i - 1] === ".";
    const inDate = text[end] === "-" && end + 1 < text.length && isDigit(text[end + 1]);
    for (let k = i; k < end; k += 1) {
      if (k > i && !afterPoint && !inDate && !inPower && startsGroup(end - k, style)) out += ",";
      out += text[k];
    }
    i = end;
  }
  return out;
}

/** The signs of real typesetting: a times sign, and a minus that is as wide as a plus. */
export const typeset = (text) => text
  .replace(/([\d)%]) x (?=[\d(-])/g, "$1 \u00d7 ")
  .replace(/(^|[\s(\u00d7/])-(?=[\s\d(])/g, "$1\u2212");

/** Cuts a formula into pieces, so that exponents can stand high: "1.5^12 + 1" gives "1.5", power "12", " + 1". */
export function pieces(formula, style) {
  const out = [];
  let from = 0;
  const text = typeset(group(formula, style));
  for (const hit of text.matchAll(/\^(\([^)]*\)|\d+)/g)) {
    if (hit.index > from) out.push({ text: text.slice(from, hit.index) });
    out.push({ text: hit[1].replace(/^\(|\)$/g, ""), power: true });
    from = hit.index + hit[0].length;
  }
  if (from < text.length) out.push({ text: text.slice(from) });
  return out;
}

/** One digit for each square. Commas and points stand on the line between two squares. */
export const squares = (text) => [...text].map((sign) => ({ sign, between: sign === "," || sign === "." }));

/** Empty squares in front of each number, so that the points stand below each other. */
export function indents(numbers) {
  const before = numbers.map((n) => squares(n.split(/[.%]/)[0]).filter((s) => !s.between).length);
  const most = Math.max(0, ...before);
  return before.map((n) => most - n);
}

/** An amount with at least two places, so that a column of money has its points below each other. */
export const money = (text) => (/\.\d\d/.test(text) ? text : text.includes(".") ? `${text}0` : `${text}.00`);

/** Which rows of a plan are printed: all of them, or the first and the last ones with a gap. */
export function visible(count, all, first = 4, last = 2) {
  const row = (n) => ({ row: n });
  const range = (from, to) => Array.from({ length: Math.max(0, to - from + 1) }, (_, i) => row(from + i));
  if (all || count <= first + last + 2) return range(1, count);
  return [...range(1, first), { gap: [first + 1, count - last] }, ...range(count - last + 1, count)];
}

// Asking the library -------------------------------------------------------------------------------------------------

/** What a person typed, ready for a request. The library reads it. Only a "|" is changed, because it parts the request. */
export const tidy = (text) => text.replace(/[\u2212\u2013]/g, "-").replace(/\|/g, "\u00a6").trim();

/** A list as the library wants it: one space between two amounts. A comma parts amounts only before a space. */
export const list = (text) => tidy(text).split(/[\s;]+|,(?=\s)/).map((t) => t.replace(/,+$/, "")).filter(Boolean).join(" ");

/** Fields that surely work, to find out which of the others does not. */
const FINE = {
  emi: ["1000", "9", "12"],
  irr: ["-1 1"],
  adds_up: ["0", "0", "0"],
  late: ["1000", "9", "1900-01-01", "2999-12-31", "8"],
  bond: ["2060-01-01", "6", "1990-01-01", "100"],
  lease: ["1000", "5", "3", "end"],
  save: ["100", "9", "10", "0", "0"],
  goal: ["1000000000000", "0", "9", "10"],
  last: ["1000", "10", "5"],
  risk: ["1 2 3", "month", "0"],
  company: ["1", "1", "1", "1", "1", "1", "1", "1", "1", "1"],
  worth: ["100", "10", "2", "0", "0", "1"],
  // The targets only work together, so here each number is only read.
  rebalance: null,
};
/** Which fields of a question are words. */
const NAMES = { rebalance: [0, 3, 6] };
const isDate = (text) => /^\d{4}-\d\d-\d\d$/.test(text);

/** Which field is wrong, and why, in the words of the library. `at` is -1 when only all of them together do not work. */
export function troubles(run, kind, fields) {
  const reply = run([kind, ...fields].join("|"));
  if (!reply.error) return [];
  const found = [];
  fields.forEach((text, at) => {
    if (NAMES[kind]?.includes(at)) return;
    const alone = FINE[kind]?.map((fine, i) => (i === at ? text : fine));
    const { error } = run(alone ? [kind, ...alone].join("|") : `number|${text}`);
    if (error) found.push({ at, words: text !== "" ? sentence(error) : isDate(FINE[kind]?.[at] ?? "") ? "Choose a date here." : "Type a number here." });
  });
  return found.length ? found : [{ at: -1, words: sentence(reply.error) }];
}

/** A line of the library as a sentence. */
export function sentence(words) {
  const text = words.charAt(0).toUpperCase() + words.slice(1);
  return /[.?!]$/.test(text) ? text : `${text}.`;
}

export const EXAMPLE_RETURN = "-5 10.5 1 -8 1";
export const EXAMPLE_SUM = "720 729 738 747 756 766 775 785 795 805 815 825 835 846 856 867 878 889 900 911 923 934 946 958|20000|1";

/** What stands below the rates. */
export function aboutRates(reply, amounts) {
  if (reply.answer === "several") {
    return amounts === EXAMPLE_RETURN
      ? "The help page of a well-known Python library shows only 8.86% for these amounts. There are three rates, and all of them are right."
      : "All of these rates are right. No single one says how good the investment is.";
  }
  if (reply.answer === "unsure") return sentence(reply.words);
  return "";
}

/** The verdict on a sum, large. */
export function verdict(reply, style) {
  const by = typeset(group(reply.difference, style));
  if (reply.verdict === "adds") return "It adds up exactly.";
  if (reply.verdict === "rounding") return `The difference of ${by.replace("\u2212", "")} is only rounding.`;
  return `It does not add up. The difference is ${by}.`;
}

/** What stands below the verdict. */
export function aboutSum(reply, request) {
  if (request === EXAMPLE_SUM) return "These are the 24 principal amounts of an example table by the Reserve Bank of India. They give 19999, but the loan is 20000. That is not a mistake.";
  if (reply.verdict === "rounding") return "Each number was rounded a little. Together that can make a difference of this size.";
  return "";
}

/** What stands below the cost of a late payment. */
export const aboutLate = (reply) => {
  const shown = (name) => reply.steps.find((s) => s.name === name).shown;
  return `This comes on top of the overdue amount: ${shown("interest rounded")} normal interest and ${shown("charge rounded")} penal charge.`;
};

/** What stands below the debt of a lease. */
export const aboutLease = (reply) => `This is the debt that the lease puts into the books on the first day. The right to use the thing stands there as an asset of ${reply.asset}.`;

/** What a result is, as the library prints it: the last line that has its value. */
export const resultOf = (worked) => (worked.steps.findLast((s) => s.value === worked.value) ?? worked.steps.at(-1)).shown;

/** A number with two places at most, rounded half up. Only for sentences. The working has all digits. */
export function brief(text) {
  const [, minus, whole, part = ""] = text.match(/^(-?)(\d+)(?:\.(\d+))?/);
  const cents = BigInt(whole + part.padEnd(2, "0").slice(0, 2)) + (part[2] >= "5" ? 1n : 0n);
  const short = `${cents / 100n}.${String(cents % 100n).padStart(2, "0")}`.replace(/\.?0+$/, "");
  return (short === "0" ? "" : minus) + short;
}

/** 150 months as people say it. */
export function months(count) {
  const many = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;
  const years = Math.floor(count / 12), rest = count % 12;
  if (years === 0) return many(rest, "month");
  return rest === 0 ? many(years, "year") : `${many(years, "year")} and ${many(rest, "month")}`;
}

/** What stands below the worth of a savings plan. */
export function aboutSave({ table, today }, inflation) {
  const earned = table.gain.startsWith("-") ? `That is ${table.gain.slice(1)} less than you paid in.` : `The other ${table.gain} is what it earned.`;
  const then = Number(inflation.replace(/,/g, "")) === 0 ? "" : ` With ${inflation}% inflation it buys what ${today.value} buys today.`;
  return `You pay in ${table.paid.replace(/\.00$/, "")}. ${earned}${then} No fund earns the same every year, so this is a picture and not a promise.`;
}

/** How long the money lasts, large, and what stands below. */
export const lasting = ({ full }) => (full === "" ? "It never runs out." : full === "0" ? "It is not enough for one month." : `It lasts for ${months(Number(full))}.`);
export const aboutLasting = ({ full, last }) => (full === "" ? "What you leave in earns at least as much as you take."
  : Number(last) === 0 ? "Then nothing is left." : `Then ${last} is left for a last time.`);

/** What to buy and to sell, one sentence each. */
export function trades(reply) {
  const out = reply.trades.filter((t) => Number(t.trade) !== 0)
    .map((t) => `${t.trade.startsWith("-") ? "Sell" : "Buy"} ${t.trade.replace("-", "")} of ${t.name}.`);
  return out.length ? out : ["Nothing to do."];
}

const MEANS = {
  "gross margin": "Of every 100 of sales, this much is left when the goods are paid.",
  "operating margin": "Of every 100 of sales, this much is left after all costs of the business, before interest and tax.",
  "net margin": "Of every 100 of sales, this much is left at the very end.",
  "return on equity": "This is what the company earned on every 100 that belong to its owners.",
  "return on assets": "This is what it earned on every 100 of everything it has.",
  "debt to equity": "The loans for every 1 of the owners’ own money. More means more risk.",
  "interest cover": "So many times over can the operating profit pay the interest. Below 1 it cannot.",
  "current ratio": "What becomes cash within a year, for every 1 that must be paid within a year.",
  "return a year": "The steady return a year that gives the same growth.",
  "volatility a year": "How far the returns lie from their average, up and down. More means wilder.",
  "Sharpe ratio": "What it brought beyond a return without risk, for each part of its ups and downs. More is better.",
  "deepest fall": "From a high value down to the lowest one after it.",
};
export const meaning = (name) => MEANS[name];
const readingOf = (reply, name) => reply.readings.find((r) => r.name === name);

/** The numbers of a company in one sentence. */
export function aboutCompany(reply) {
  const { worked, error } = readingOf(reply, "return on equity");
  if (error) return `There is no return on equity, because ${error}.`;
  const value = brief(worked.value);
  return `Every 100 of the owners’ money ${value.startsWith("-") ? "lost" : "earned"} ${value.replace("-", "")}.`;
}

/** What a holding did, in one sentence. */
export function aboutRisk(reply) {
  const year = readingOf(reply, "return a year"), fall = brief(readingOf(reply, "deepest fall").worked.value);
  const fell = fall === "0" ? "it never fell" : `once it fell by ${fall}%`;
  if (year.error) return `${sentence(fell)}`;
  const value = brief(year.worked.value);
  return `It ${value.startsWith("-") ? "lost" : "brought"} ${value.replace("-", "")}% a year, and ${fell}.`;
}

/** What stands below the worth of a share. */
export function aboutWorth({ worked }) {
  const later = worked.steps.map((s) => s.note.match(/^([\d.]+)% of it lies behind the last year$/)).find(Boolean);
  const below = worked.value.startsWith("-") ? "Below 0 the debt is larger than the worth, so a share is worth nothing. " : "This is one share, if your guesses are right. ";
  return below + (later ? `${later[1]}% of the worth comes after the last year that you typed.` : "");
}

// The page -----------------------------------------------------------------------------------------------------------

/** Makes an element. Text goes in as text and never as HTML. */
function make(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name === "class") node.className = value; else node.setAttribute(name, value);
  }
  node.append(...children);
  return node;
}

const $ = (id) => document.getElementById(id);
const write = (id, text) => { $(id).textContent = text; };

async function start() {
  let style = "indian";
  const shown = (text) => typeset(group(text, style));

  // Results ---------------------------------------------------------------------------------------------------------

  const formula = (text) => pieces(text, style).map((p) => p.power
    ? make("sup", {}, make("span", { class: "unseen" }, " to the power of "), p.text)
    : p.text);

  const stepLines = (steps) => steps.map((s) => {
    const line = make("li", {},
      make("span", { class: "name" }, s.name),
      make("span", { class: "formula" }, ...formula(s.formula)),
      make("span", { class: "equals" }, "="),
      make("span", { class: "value" }, shown(s.shown)));
    if (s.note) line.append(make("span", { class: "note" }, sentence(shown(s.note))));
    return line;
  });

  /** Many lines of working: the first and the last ones. */
  const someLines = (steps) => {
    const lines = stepLines(steps);
    if (lines.length <= 16) return lines;
    return [...lines.slice(0, 4), make("li", {}, make("span", { class: "note" }, `Lines 5 to ${lines.length - 6} are left out here.`)), ...lines.slice(-6)];
  };

  /** A number with one digit in each square. A screen reader gets it in one piece. */
  const number = (text, large, indent = 0) => {
    const row = make("span", { class: "squares", "aria-hidden": "true" });
    for (let i = 0; i < indent; i += 1) row.append(make("i"));
    for (const s of squares(text)) row.append(make("i", s.between ? { class: "between" } : {}, s.sign));
    const digits = text.replace(/\D/g, "").length;
    return make("p", { class: !large ? "number" : digits > 7 ? "number large" : "number large short" }, make("span", { class: "unseen" }, text), row);
  };

  const TICK = "M5 26C10 29 15 35 18 42 23 26 32 13 44 5";
  const CROSS = "M9 9C18 18 30 31 40 40M39 8C30 18 19 30 8 41";
  const mark = (panel, kind) => {
    const svg = $(panel).querySelector(".mark");
    svg.classList.toggle("none", !kind);
    if (kind) svg.querySelector("path").setAttribute("d", kind === "tick" ? TICK : CROSS);
  };

  // The payment plan ------------------------------------------------------------------------------------------------

  const plan = { reply: null, fields: [], all: false, open: new Set() };

  const whyRow = (month) => {
    const reply = run(["explain", ...plan.fields, month].join("|"));
    const cell = make("td", { colspan: "6" });
    if (reply.error) cell.append(make("p", {}, sentence(reply.error)));
    else {
      cell.append(make("p", { class: "why-title" }, `Payment ${month}, line by line`), make("ol", { class: "steps" }, ...stepLines(reply.steps)));
      if (reply.steps[0].formula.endsWith(" / 1200")) {
        cell.append(make("p", { class: "why-note" }, `Why ${shown("1200")}? A year has 12 months, and percent means "out of 100". 12 \u00d7 100 = ${shown("1200")}.`));
      }
    }
    return make("tr", { class: "why", id: `why-${month}` }, cell);
  };

  const planRow = (r) => {
    const button = make("button", { type: "button", "aria-expanded": String(plan.open.has(r.number)), "data-month": r.number }, shown(r.interest));
    if (plan.open.has(r.number)) button.setAttribute("aria-controls", `why-${r.number}`);
    const row = make("tr", {},
      make("th", { scope: "row" }, String(r.number)),
      make("td", { class: "extra" }, shown(money(r.opening))),
      make("td", { class: "interest" }, button),
      make("td", {}, shown(r.principal)),
      make("td", { class: "extra" }, shown(r.payment)),
      make("td", {}, shown(r.balance)));
    return plan.open.has(r.number) ? [row, whyRow(r.number)] : [row];
  };

  const drawPlan = () => {
    const { reply } = plan;
    const works = !reply.error;
    $("plan-hint").hidden = !works;
    document.querySelector(".plan").hidden = !works;
    if (!works) {
      $("plan-all").hidden = true;
      write("plan-end", sentence(shown(reply.error)));
      return;
    }
    const count = reply.rows.length;
    const lines = visible(count, plan.all);
    $("plan-rows").replaceChildren(...lines.flatMap((line) => line.gap
      ? [make("tr", { class: "gap" }, make("td", { colspan: "6" }, `Months ${line.gap[0]} to ${line.gap[1]} are left out here.`))]
      : planRow(reply.rows[line.row - 1])));
    $("plan-total").replaceChildren(make("tr", {},
      make("th", { scope: "row" }, "Total"),
      make("td", { class: "extra" }),
      make("td", {}, shown(reply.interest)),
      make("td", {}, shown(money(reply.loan))),
      make("td", { class: "extra" }, shown(reply.paid)),
      make("td")));
    const button = $("plan-all");
    button.hidden = visible(count, false).length === count;
    button.setAttribute("aria-expanded", String(plan.all));
    button.textContent = plan.all ? "Show only the first and last months" : `Show all ${count} months`;
    const last = reply.rows[count - 1];
    const same = count > 1 && last.payment === reply.rows[count - 2].payment;
    write("plan-end", `The plan ends at exactly ${shown(last.balance)}.${count > 1 && !same ? ` The last payment is ${shown(last.payment)}, because it settles what rounding has left.` : ""}`);
  };

  $("plan-rows").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-month]");
    if (!button) return;
    const month = Number(button.dataset.month);
    if (plan.open.delete(month)) {
      $(`why-${month}`)?.remove();
      button.removeAttribute("aria-controls");
      button.setAttribute("aria-expanded", "false");
      return;
    }
    plan.open.add(month);
    const row = whyRow(month);
    row.classList.add("fresh");
    button.closest("tr").after(row);
    button.setAttribute("aria-controls", row.id);
    button.setAttribute("aria-expanded", "true");
  });

  $("plan-all").addEventListener("click", () => {
    plan.all = !plan.all;
    drawPlan();
    $("plan-all").scrollIntoView({ block: "nearest" });
  });

  // Results with a name, and the working behind each ------------------------------------------------------------------

  const opened = { company: new Set(), risk: new Set() }, readings = {};

  const readingWhy = (panel, r) => {
    const cell = make("td", { colspan: "2" }, make("p", { class: "why-title" }, meaning(r.name)));
    if (r.error) cell.append(make("p", {}, sentence(shown(r.error))));
    else cell.append(make("ol", { class: "steps" }, ...someLines(r.worked.steps)));
    return make("tr", { class: "why", id: `${panel}-why-${readings[panel].indexOf(r)}` }, cell);
  };

  const drawReadings = (panel, list) => {
    readings[panel] = list;
    $(`${panel}-rows`).replaceChildren(...list.flatMap((r, i) => {
      const open = opened[panel].has(r.name);
      const button = make("button", { type: "button", "aria-expanded": String(open), "data-at": i }, r.error ? "no result" : shown(resultOf(r.worked)));
      if (open) button.setAttribute("aria-controls", `${panel}-why-${i}`);
      const row = make("tr", {}, make("th", { scope: "row" }, r.name.charAt(0).toUpperCase() + r.name.slice(1)), make("td", { class: "interest" }, button));
      return open ? [row, readingWhy(panel, r)] : [row];
    }));
  };

  for (const panel of Object.keys(opened)) {
    $(`${panel}-rows`).addEventListener("click", (event) => {
      const button = event.target.closest("button[data-at]");
      if (!button) return;
      const r = readings[panel][Number(button.dataset.at)];
      if (opened[panel].delete(r.name)) {
        $(`${panel}-why-${button.dataset.at}`)?.remove();
        button.removeAttribute("aria-controls");
        button.setAttribute("aria-expanded", "false");
        return;
      }
      opened[panel].add(r.name);
      const row = readingWhy(panel, r);
      row.classList.add("fresh");
      button.closest("tr").after(row);
      button.setAttribute("aria-controls", row.id);
      button.setAttribute("aria-expanded", "true");
    });
  }

  /** An answer in words, one line for each sentence. */
  const drawWords = (panel, title, words, aside) => {
    write(`${panel}-title`, shown(title));
    $(`${panel}-answer`).replaceChildren(...words.map((line) => make("p", { class: "verdict" }, shown(line))));
    mark(panel, "tick");
    write(`${panel}-aside`, shown(aside));
    return shown(words.join(" "));
  };

  // The questions ---------------------------------------------------------------------------------------------------

  /** Title, answer and working of a question with one number as its answer. `name` is the step that has it. */
  const drawOne = (panel, reply, name) => {
    write(`${panel}-title`, shown(reply.title));
    const value = shown(reply.steps.find((s) => s.name === name).shown);
    $(`${panel}-answer`).replaceChildren(number(value, value.replace(/\D/g, "").length <= 9));
    mark(panel, "tick");
    $(`${panel}-steps`).replaceChildren(...stepLines(reply.steps));
    return value;
  };

  const QUESTIONS = {
    loan: {
      kind: "emi",
      inputs: ["loan-amount", "loan-rate", "loan-months"],
      read: tidy,
      draw(reply, fields) {
        write("loan-title", shown(reply.title));
        const value = shown(reply.steps.at(-1).shown);
        $("loan-answer").replaceChildren(number(value, value.replace(/\D/g, "").length <= 10));
        mark("loan", "tick");
        $("loan-steps").replaceChildren(...stepLines(reply.steps));
        const key = fields.join("|");
        if (plan.fields.join("|") !== key) {
          plan.fields = fields;
          plan.reply = run(`plan|${key}`);
          for (const month of plan.open) if (plan.reply.error || month > plan.reply.rows.length) plan.open.delete(month);
        }
        drawPlan();
        return `Monthly payment ${value}`;
      },
    },
    return: {
      kind: "irr",
      inputs: ["return-amounts"],
      read: list,
      draw(reply, fields) {
        write("return-title", shown(reply.title));
        const rates = reply.steps.filter((s) => s.name === "rate").map((s) => shown(s.shown));
        const before = indents(rates);
        $("return-answer").replaceChildren(...(rates.length
          ? rates.map((rate, i) => number(rate, false, before[i]))
          : [make("p", { class: "verdict" }, sentence(shown(reply.words)))]));
        mark("return", reply.answer === "one" || reply.answer === "several" ? "tick" : null);
        write("return-aside", rates.length ? shown(aboutRates(reply, fields[0])) : "");
        $("return-steps").replaceChildren(...stepLines(reply.steps));
        return sentence(shown(reply.words));
      },
    },
    sum: {
      kind: "adds_up",
      inputs: ["sum-parts", "sum-total", "sum-unit"],
      read: (text, at) => (at === 0 ? list(text) : tidy(text)),
      draw(reply, fields) {
        const [sum, total] = reply.steps;
        write("sum-title", `${sum.formula} give ${shown(sum.shown)}, and the total is ${shown(total.shown)}`);
        const words = verdict(reply, style);
        $("sum-answer").replaceChildren(make("p", { class: "verdict" }, words));
        mark("sum", reply.verdict === "wrong" ? "cross" : "tick");
        write("sum-aside", shown(aboutSum(reply, fields.join("|").replaceAll(",", ""))));
        $("sum-ideas").hidden = reply.could_be.length === 0;
        $("sum-ideas-list").replaceChildren(...reply.could_be.map((idea) => make("li", {}, sentence(shown(idea)))));
        $("sum-steps").replaceChildren(...stepLines(reply.steps));
        return words;
      },
    },
    late: {
      kind: "late",
      inputs: ["late-amount", "late-rate", "late-due", "late-paid", "late-penal"],
      read: tidy,
      draw(reply) {
        const value = drawOne("late", reply, "together");
        write("late-aside", shown(aboutLate(reply)));
        return `The late payment costs ${value}`;
      },
    },
    bond: {
      kind: "bond",
      inputs: ["bond-maturity", "bond-coupon", "bond-settle", "bond-price"],
      read: tidy,
      draw(reply) {
        const value = drawOne("bond", reply, "yield");
        write("bond-aside", "This is what the bond earns in a year when you keep it to the end. It follows the rules for bonds of the Indian government, with a coupon every half-year.");
        return `Yield ${value}`;
      },
    },
    lease: {
      kind: "lease",
      inputs: ["lease-payment", "lease-rate", "lease-years", "lease-when"],
      read: tidy,
      draw(reply) {
        const value = drawOne("lease", reply.worked, "rounded");
        write("lease-aside", shown(aboutLease(reply)));
        $("lease-rows").replaceChildren(...reply.rows.map((r) => make("tr", {},
          make("th", { scope: "row" }, String(r.number)),
          make("td", { class: "extra" }, shown(money(r.opening))),
          make("td", { class: "extra" }, shown(money(r.paid))),
          make("td", {}, shown(money(r.interest))),
          make("td", {}, shown(money(r.closing))),
          make("td", {}, shown(money(r.asset))))));
        write("lease-end", $("lease-when").value === "beginning" ? "The first payment is made on the first day, so it is not in this table." : "");
        return `Debt on the first day ${value}`;
      },
    },
    save: {
      kind: "save",
      inputs: ["save-payment", "save-rate", "save-years", "save-rise", "save-inflation"],
      read: tidy,
      draw(reply, fields) {
        const value = drawOne("save", reply.worked, "rounded");
        write("save-aside", shown(aboutSave(reply, fields[4])));
        $("save-steps").replaceChildren(...someLines(reply.worked.steps));
        $("save-rows").replaceChildren(...reply.table.rows.map((r) => make("tr", {},
          make("th", { scope: "row" }, String(r.year)),
          make("td", {}, shown(money(r.payment))),
          make("td", { class: "extra" }, shown(money(r.paid))),
          make("td", {}, shown(money(r.value))))));
        return `At the end it is worth ${value}`;
      },
    },
    goal: {
      kind: "goal",
      inputs: ["goal-goal", "goal-saved", "goal-rate", "goal-years"],
      read: tidy,
      draw(reply) {
        const value = drawOne("goal", reply, "rounded");
        write("goal-aside", "Save this at the start of every month. It is rounded up, so that you surely reach the goal if it earns what you typed.");
        return `Save ${value} every month`;
      },
    },
    last: {
      kind: "last",
      inputs: ["last-amount", "last-taken", "last-rate"],
      read: tidy,
      draw(reply) {
        $("last-steps").replaceChildren(...stepLines(reply.worked.steps));
        return drawWords("last", reply.worked.title, [lasting(reply)], aboutLasting(reply));
      },
    },
    risk: {
      kind: "risk",
      inputs: ["risk-values", "risk-every", "risk-free"],
      read: (text, at) => (at === 0 ? list(text) : tidy(text)),
      draw(reply, fields) {
        drawReadings("risk", reply.readings);
        return drawWords("risk", `${fields[0].split(" ").length} values, one for each ${$("risk-every").selectedOptions[0].textContent}`, [aboutRisk(reply)],
          "The past says little about the future, and a few values say even less.");
      },
    },
    rebalance: {
      kind: "rebalance",
      inputs: ["rebalance-name-1", "rebalance-now-1", "rebalance-target-1", "rebalance-name-2", "rebalance-now-2", "rebalance-target-2", "rebalance-name-3", "rebalance-now-3", "rebalance-target-3", "rebalance-new"],
      read: (text, at) => tidy(text) || (NAMES.rebalance.includes(at) ? `Part ${at / 3 + 1}` : ""),
      draw(reply, fields) {
        $("rebalance-steps").replaceChildren(...stepLines(reply.steps));
        $("rebalance-rows").replaceChildren(...reply.trades.map((t) => make("tr", {},
          make("th", { scope: "row" }, t.name), make("td", {}, shown(t.now)), make("td", {}, shown(t.wanted)), make("td", {}, shown(t.trade)))));
        return drawWords("rebalance", `To get back to your plan of ${fields[2]}%, ${fields[5]}% and ${fields[8]}%`, trades(reply),
          Number(fields[9].replace(/,/g, "")) === 0 ? "No money goes in and none comes out." : `All of this together is exactly the new money, ${fields[9]}.`);
      },
    },
    company: {
      kind: "company",
      inputs: ["company-revenue", "company-cost", "company-operating", "company-interest", "company-profit", "company-assets", "company-current", "company-due", "company-debt", "company-equity"],
      read: tidy,
      draw(reply) {
        drawReadings("company", reply.readings);
        return drawWords("company", "What these ten numbers say", [aboutCompany(reply)], "This is the return on equity. No single number says whether a company is good.");
      },
    },
    worth: {
      kind: "worth",
      inputs: ["worth-flows", "worth-rate", "worth-growth", "worth-debt", "worth-cash", "worth-shares"],
      read: (text, at) => (at === 0 ? list(text) : tidy(text)),
      draw(reply) {
        const value = drawOne("worth", reply.worked, "rounded");
        write("worth-aside", shown(aboutWorth(reply)));
        const { table } = reply, percent = (x) => `${shown(x)}%`;
        for (const id of ["guess-head", "guess-hint"]) $(id).hidden = !table;
        document.querySelector(".guess").hidden = !table;
        if (table) {
          $("guess-top").replaceChildren(make("tr", {}, make("th", { scope: "col" }, "You earn"), ...table.endings.map((g) => make("th", { scope: "col" }, `It grows ${percent(g)}`))));
          $("guess-rows").replaceChildren(...table.cells.map((row, i) => make("tr", {},
            make("th", { scope: "row" }, percent(table.rates[i])),
            ...row.map((cell, j) => make("td", i === 1 && j === 1 ? { class: "here" } : {}, cell === null ? "\u2013" : shown(money(cell)))))));
        }
        write("guess-end", table?.cells.flat().includes(null) ? "A dash means: it would grow as fast as you want to earn, and then it has no worth that can be worked out." : "");
        return `One share is worth ${value}`;
      },
    },
  };

  let speaking = 0;
  /** Says it to a screen reader, after a short rest, so that it does not talk into the typing. */
  const say = (text) => { clearTimeout(speaking); speaking = setTimeout(() => write("says", text), 700); };

  /** Works out one question. A good answer comes at once. A complaint waits until the typing rests. */
  function answer(name, { quiet = false, rested = false } = {}) {
    const q = QUESTIONS[name];
    const fields = q.inputs.map((id, at) => q.read($(id).value, at));
    const reply = run([q.kind, ...fields].join("|"));
    clearTimeout(q.waiting);
    if (reply.error) {
      if (!rested) { q.waiting = setTimeout(() => answer(name, { rested: true }), 600); return; }
      $(`${name}-work`).classList.add("stale");
      const found = troubles(run, q.kind, fields);
      complain(name, found);
      say(found.map((t) => t.words).join(" "));
      return;
    }
    complain(name, []);
    q.last = [reply, fields];
    const words = q.draw(reply, fields);
    $(`${name}-work`).classList.remove("stale");
    $(`${name}-work`).hidden = false;
    if (!quiet) say(words);
  }

  function complain(name, found) {
    QUESTIONS[name].inputs.forEach((id, at) => {
      const trouble = found.find((t) => t.at === at);
      write(`${id}-trouble`, trouble?.words ?? "");
      if (trouble) $(id).setAttribute("aria-invalid", "true"); else $(id).removeAttribute("aria-invalid");
    });
    const all = $(`${name}-trouble`);
    if (all) all.textContent = found.find((t) => t.at === -1)?.words ?? "";
  }

  // Tabs ------------------------------------------------------------------------------------------------------------

  const choose = (tab) => {
    for (const t of tab.parentElement.children) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    }
  };
  /** The address ends with the question, so that a link can lead to it: ...dev/#risk. */
  const remember = () => {
    const at = document.querySelector(".topic:not([hidden]) > .questions > [aria-selected=true]").getAttribute("aria-controls");
    try { history.replaceState(null, "", `#${at}`); } catch { /* not allowed inside some frames */ }
  };
  for (const row of document.querySelectorAll("[role=tablist]")) {
    const tabs = [...row.children];
    tabs.forEach((tab, at) => {
      tab.addEventListener("click", () => { choose(tab); remember(); });
      tab.addEventListener("keydown", (event) => {
        const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[event.key];
        if (to === undefined) return;
        event.preventDefault();
        const next = tabs[(to + tabs.length) % tabs.length];
        choose(next);
        remember();
        next.focus();
      });
    });
  }
  const follow = () => {
    const name = location.hash.slice(1);
    if (!Object.hasOwn(QUESTIONS, name)) return;
    choose($(`tab-${name}`));
    choose($(`tab-${$(name).parentElement.id}`));
  };
  follow();
  addEventListener("hashchange", follow);

  // The line to install it --------------------------------------------------------------------------------------------

  let copied = 0;
  $("copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("add-line").textContent);
      write("copy", "Copied");
      say("Copied");
    } catch {
      getSelection().selectAllChildren($("add-line"));
      write("copy", "Now press Ctrl+C");
    }
    clearTimeout(copied);
    copied = setTimeout(() => write("copy", "Copy"), 2500);
  });

  // The library -----------------------------------------------------------------------------------------------------

  let run;
  try {
    const [{ load }, file] = await Promise.all([import("./finance.js"), fetch("./finance.wasm")]);
    if (!file.ok) throw new Error(`finance.wasm: ${file.status}`);
    // From bytes and not as a stream, because then it does not matter which type the host sends.
    const bytes = await file.arrayBuffer();
    let library = await load(bytes);
    run = (request) => {
      try { return library(request); } catch {
        // A library that has crashed must not be asked again. The next question gets a new one.
        load(bytes).then((fresh) => { library = fresh; });
        return { error: "the library stopped at this input, so there is no answer" };
      }
    };
  } catch {
    write("stop", "The library could not be loaded. Check your connection and reload the page.");
    $("stop").hidden = false;
    return;
  }

  for (const [name, q] of Object.entries(QUESTIONS)) {
    for (const id of q.inputs) {
      $(id).addEventListener("input", () => answer(name));
      $(id).addEventListener("change", () => answer(name, { rested: true }));
    }
    answer(name, { quiet: true, rested: true });
  }

  for (const radio of document.querySelectorAll("[name=style]")) {
    const change = () => {
      if (!radio.checked) return;
      style = radio.value;
      for (const [name, q] of Object.entries(QUESTIONS)) {
        const good = !run([q.kind, ...q.inputs.map((id, at) => q.read($(id).value, at))].join("|")).error;
        // What the library can read is written in the new way. What it cannot read stays as it was typed.
        if (good) for (const id of q.inputs) $(id).value = regroup($(id).value, style);
        else if (q.last) q.draw(...q.last);
        answer(name, { quiet: true, rested: true });
      }
    };
    radio.addEventListener("change", change);
    if (radio.checked && radio.value !== style) change();
  }
}

/** Numbers that a person typed, grouped in the other way. Commas between amounts stay. */
export const regroup = (text, style) => group(text.replace(/,(?=\d)/g, ""), style);

if (typeof document !== "undefined") start();
