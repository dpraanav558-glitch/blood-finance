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
};
const isDate = (text) => /^\d{4}-\d\d-\d\d$/.test(text);

/** Which field is wrong, and why, in the words of the library. `at` is -1 when only all of them together do not work. */
export function troubles(run, kind, fields) {
  const reply = run([kind, ...fields].join("|"));
  if (!reply.error) return [];
  const found = [];
  fields.forEach((text, at) => {
    const alone = FINE[kind].map((fine, i) => (i === at ? text : fine));
    const { error } = run([kind, ...alone].join("|"));
    if (error) found.push({ at, words: text !== "" ? sentence(error) : isDate(FINE[kind][at]) ? "Choose a date here." : "Type a number here." });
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

  const tabs = [...document.querySelectorAll("[role=tab]")];
  const choose = (tab, focus) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $(t.getAttribute("aria-controls")).hidden = !on;
    }
    if (focus) tab.focus();
  };
  tabs.forEach((tab, at) => {
    tab.addEventListener("click", () => choose(tab));
    tab.addEventListener("keydown", (event) => {
      const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (to === undefined) return;
      event.preventDefault();
      choose(tabs[(to + tabs.length) % tabs.length], true);
    });
  });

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
