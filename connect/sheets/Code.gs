/**
 * blood-finance for Google Sheets.
 *
 *   =FINANCE("emi", 1000000, 9, 12)        the answer
 *   =FINANCE_STEPS("emi", 1000000, 9, 12)  the working, one line in each row
 *   =FINANCE_LINK("emi", 1000000, 9, 12)   a link that opens the working on a page
 *   =FINANCE_LIST("loan")                  the functions and their inputs
 *
 * The numbers of these formulas are SENT over the internet to the blood-finance
 * web service, which works them out. It does not store or log them. A copy of
 * each answer is kept for an hour in your own Google cache.
 *
 * Nothing is calculated in this script.
 */

var API = "https://blood-finance.pranavdhabale.workers.dev";
var STYLE = "indian"; // how large numbers look in the working: "indian" or "international"

var KEEP_SECONDS = 3600;
var MOST_ROWS = 1000; // answers that one formula may ask for
var AT_ONCE = 40; // requests sent together

/**
 * Works out one function of blood-finance.
 *
 * @param {"emi"} name The function. =FINANCE_LIST() shows them all.
 * @param {1000000} input The inputs, in their order. =FINANCE_LIST("emi") shows them.
 * @return The answer.
 * @customfunction
 */
function FINANCE(name, input) {
  var call = prepare_(name, Array.prototype.slice.call(arguments, 1));
  if (!call.spread) return valueOf_(ask_([call.inputs[0]], call.name)[0]);

  // A column (or row) of cells where one value is wanted: one answer for each.
  var wanted = call.inputs.filter(function (x) { return x !== null; });
  var replies = ask_(wanted, call.name);
  var next = 0;
  var answers = call.inputs.map(function (x) {
    if (x === null) return "";
    var reply = replies[next++];
    try {
      return valueOf_(reply);
    } catch (trouble) {
      return "Error: " + trouble.message;
    }
  });
  return call.across ? [answers] : answers.map(function (a) { return [a]; });
}

/**
 * Shows how a function of blood-finance reaches its answer.
 *
 * @param {"emi"} name The function.
 * @param {1000000} input The inputs, in their order.
 * @return The working, one line in each row.
 * @customfunction
 */
function FINANCE_STEPS(name, input) {
  var call = prepare_(name, Array.prototype.slice.call(arguments, 1));
  if (call.spread) throw new Error("FINANCE_STEPS shows one calculation; give single cells, not a column");
  var reply = ask_([call.inputs[0]], call.name)[0];
  if (!reply.ok) throw new Error(reply.error);
  var text = reply.text.replace(/\n+$/, "");
  if (reply.steps !== null) text += "\n\n" + reply.steps.replace(/\n+$/, "");
  return text.split("\n").map(function (line) { return [line]; });
}

/**
 * Gives a link that opens the working of a calculation on a page.
 *
 * @param {"emi"} name The function.
 * @param {1000000} input The inputs, in their order.
 * @return The address.
 * @customfunction
 */
function FINANCE_LINK(name, input) {
  var call = prepare_(name, Array.prototype.slice.call(arguments, 1));
  if (call.spread) throw new Error("FINANCE_LINK links to one calculation; give single cells, not a column");
  var reply = ask_([call.inputs[0]], call.name)[0];
  if (!reply.ok) throw new Error(reply.error);
  if (!reply.link) throw new Error("these inputs are too long for a link; use FINANCE_STEPS");
  return reply.link;
}

/**
 * Lists the functions of blood-finance.
 *
 * @param {"loan"} words Words to look for, or the name of one function to see its inputs. Leave empty for all.
 * @return A table.
 * @customfunction
 */
function FINANCE_LIST(words) {
  var wanted = String(words === undefined || words === null ? "" : words).trim().toLowerCase();
  if (own_(FUNCTIONS, wanted)) {
    var one = FUNCTIONS[wanted];
    var table = [[wanted, one[1], ""], ["Input, in order", "What it is", "Needed?"]];
    one[2].forEach(function (input) {
      var about = input[3];
      if (input[4]) about += ": " + input[4];
      table.push([input[0], about, input[2] ? "yes" : "no"]);
    });
    return table;
  }
  var parts = wanted.split(/\s+/).filter(String);
  var rows = [["Function", "What it answers", "Inputs, in order; [may be left out]"]];
  Object.keys(FUNCTIONS).forEach(function (name) {
    var f = FUNCTIONS[name];
    var all = (name + " " + f[0] + " " + f[1]).toLowerCase();
    if (parts.every(function (p) { return all.indexOf(p) >= 0; })) rows.push([name, f[1], signature_(f)]);
  });
  if (rows.length === 1) throw new Error('no function fits "' + wanted + '"; =FINANCE_LIST() shows them all');
  return rows;
}

/* ---------- from cells to the request ---------- */

function own_(object, key) {
  return Object.prototype.hasOwnProperty.call(object, key);
}

function signature_(f) {
  return f[2].map(function (input) { return input[2] ? input[0] : "[" + input[0] + "]"; }).join(", ");
}

function isBlank_(v) {
  if (v === undefined || v === null || v === "") return true;
  if (Array.isArray(v)) return v.every(isBlank_);
  return false;
}

function isDate_(v) {
  return Object.prototype.toString.call(v) === "[object Date]";
}

/** A number of a cell as text, with its own digits and no "e". */
function digits_(n) {
  if (!isFinite(n)) throw new Error("a cell does not hold a usable number");
  var s = String(n);
  var found = /^(-?)(\d)(?:\.(\d+))?e([+-]\d+)$/.exec(s);
  if (!found) return s;
  var all = found[2] + (found[3] || "");
  var point = 1 + Number(found[4]);
  if (point <= 0) return found[1] + "0." + new Array(1 - point).join("0") + all;
  if (point >= all.length) return found[1] + all + new Array(point - all.length + 1).join("0");
  return found[1] + all.slice(0, point) + "." + all.slice(point);
}

/** One cell as the core wants it. */
function cellText_(v, kind, name) {
  if (isDate_(v)) {
    var zone = SpreadsheetApp.getActiveSpreadsheet().getSpreadsheetTimeZone();
    return Utilities.formatDate(v, zone, "yyyy-MM-dd");
  }
  if (typeof v === "number") {
    var s = digits_(v);
    // A cell that shows 9% holds 0.09. Sent as it is, it would mean 0.09%.
    if (kind === "p" && /^-?0\./.test(s)) {
      throw new Error(name + ': the cell holds ' + s + '. For 9% write 9, not a cell formatted as percent. ' +
        'For a rate below 1%, write it as text, such as "0.5%".');
    }
    return s;
  }
  if (typeof v === "boolean") return kind === "y" ? v : String(v);
  return String(v);
}

function flat_(v) {
  if (!Array.isArray(v)) return [v];
  return v.reduce(function (all, row) { return all.concat(row); }, []);
}

/** Cells with dates and amounts: two columns (or two rows). */
function dated_(v, name) {
  if (!Array.isArray(v)) return cellText_(v, "t", name);
  var rows = v;
  if (rows[0].length !== 2) {
    if (rows.length !== 2) throw new Error(name + ": select two columns, the dates and the amounts");
    rows = rows[0].map(function (x, i) { return [x, rows[1][i]]; });
  }
  var heading = function (x) { return typeof x === "string" && x !== "" && !/\d/.test(x); };
  if (heading(rows[0][0]) && heading(rows[0][1])) rows = rows.slice(1);
  return rows.filter(function (r) { return !isBlank_(r); }).map(function (r) {
    return [cellText_(r[0], "d", name), cellText_(r[1], "n", name)];
  });
}

/** Cells of a table: one column for each column of the input, in order. */
function table_(v, columns, name) {
  if (!Array.isArray(v)) return cellText_(v, "t", name);
  // One column of cells, each a row written as text: "Asha=6000000".
  if (v[0].length === 1 && columns.length > 1 && v.every(function (r) {
    return isBlank_(r) || String(r[0]).indexOf("=") >= 0;
  })) {
    return v.filter(function (r) { return !isBlank_(r); }).map(function (r) { return String(r[0]); }).join(";");
  }
  var names = columns.map(function (c) { return c[0]; });
  var headings = !isBlank_(v[0]) && v[0].every(function (x) {
    return isBlank_(x) || names.indexOf(String(x).trim().toLowerCase().replace(/ /g, "_")) >= 0;
  });
  return (headings ? v.slice(1) : v).filter(function (r) { return !isBlank_(r); }).map(function (r) {
    var row = r.map(function (x, i) {
      var column = columns[i];
      return isBlank_(x) ? null : cellText_(x, column ? column[1] : "t", name);
    });
    while (row.length && row[row.length - 1] === null) row.pop();
    return row;
  });
}

/**
 * The request or requests that a formula stands for:
 * {name, inputs: [object or null], spread, across}.
 */
function prepare_(name, args) {
  name = String(flat_(name)[0] === undefined ? "" : flat_(name)[0]).trim().toLowerCase();
  if (!name) throw new Error('give the name of a function, such as =FINANCE("emi", 1000000, 9, 12)');
  if (!own_(FUNCTIONS, name)) {
    // The service knows the near names, and may be newer than this script.
    var reply = ask_([{}], name)[0];
    if (!reply.ok && /^there is no /.test(reply.error)) throw new Error(reply.error);
    throw new Error('this script does not know "' + name + '"; copy the newest Code.gs');
  }
  var inputs = FUNCTIONS[name][2];
  while (args.length && isBlank_(args[args.length - 1])) args.pop();
  if (args.length > inputs.length) {
    throw new Error(name + " takes " + inputs.length + " inputs at most: " + signature_(FUNCTIONS[name]));
  }

  var fixed = {};
  var columns = []; // single-value inputs that were given a column or row of cells
  var length = 0;
  var across = false;
  args.forEach(function (v, i) {
    var input = inputs[i];
    var key = input[0];
    var kind = input[1];
    if (Array.isArray(v) && v.length === 1 && v[0].length === 1) v = v[0][0];
    if (isBlank_(v)) return;
    if (kind === "N") {
      fixed[key] = Array.isArray(v)
        ? flat_(v).filter(function (x) { return !isBlank_(x); }).map(function (x) { return cellText_(x, "n", key); })
        : cellText_(v, "n", key);
    } else if (kind === "D") {
      fixed[key] = dated_(v, key);
    } else if (kind === "R") {
      fixed[key] = table_(v, input[5], key);
    } else if (Array.isArray(v)) {
      var row = v.length === 1;
      if (!row && v[0].length !== 1) throw new Error(key + ": give one cell, or one column of cells");
      var list = flat_(v);
      if (length && (list.length !== length || row !== across)) {
        throw new Error("the columns of cells must have the same length");
      }
      length = list.length;
      across = row;
      columns.push([key, kind, list]);
    } else {
      fixed[key] = cellText_(v, kind, key);
    }
  });

  if (!length) return { name: name, inputs: [fixed], spread: false };
  if (length > MOST_ROWS) throw new Error("one formula takes " + MOST_ROWS + " rows at most");
  var all = [];
  for (var at = 0; at < length; at++) {
    var one = {};
    var empty = true;
    Object.keys(fixed).forEach(function (k) { one[k] = fixed[k]; });
    var wrong = null;
    columns.forEach(function (c) {
      var v = c[2][at];
      if (isBlank_(v)) return;
      empty = false;
      try {
        one[c[0]] = cellText_(v, c[1], c[0]);
      } catch (trouble) {
        wrong = trouble.message;
      }
    });
    // A row with nothing in it asks for nothing.
    all.push(empty ? null : wrong ? { "-": wrong } : one);
  }
  return { name: name, inputs: all, spread: true, across: across };
}

/* ---------- the web service ---------- */

function keyOf_(name, body) {
  var hash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, STYLE + "\n" + name + "\n" + body,
    Utilities.Charset.UTF_8);
  return "bf1-" + Utilities.base64Encode(hash);
}

function replyOf_(response) {
  var code = response.getResponseCode();
  var reply = null;
  try {
    reply = JSON.parse(response.getContentText("UTF-8"));
  } catch (e) {}
  if (reply && typeof reply.ok === "boolean") return reply;
  return { ok: false, error: "the web service did not answer (HTTP " + code + "); try again later", passing: true };
}

/** One reply for each object of inputs. Kept answers are not asked for again. */
function ask_(inputs, name) {
  var cache = CacheService.getUserCache();
  var url = API + "/api/" + encodeURIComponent(name) + "?show=steps&style=" + encodeURIComponent(STYLE);
  var replies = new Array(inputs.length);
  var waiting = [];
  inputs.forEach(function (one, i) {
    if (one["-"] !== undefined) {
      replies[i] = { ok: false, error: one["-"] };
      return;
    }
    var body = JSON.stringify(one);
    var key = keyOf_(name, body);
    var kept = cache.get(key);
    if (kept) replies[i] = JSON.parse(kept);
    else waiting.push({ at: i, key: key, request: { url: url, method: "post", contentType: "application/json", payload: body, muteHttpExceptions: true } });
  });
  for (var from = 0; from < waiting.length; from += AT_ONCE) {
    var group = waiting.slice(from, from + AT_ONCE);
    var responses;
    try {
      responses = UrlFetchApp.fetchAll(group.map(function (w) { return w.request; }));
    } catch (trouble) {
      throw new Error("the web service cannot be reached: " + trouble.message);
    }
    responses.forEach(function (response, k) {
      var reply = replyOf_(response);
      replies[group[k].at] = reply;
      if (reply.passing) return;
      try {
        cache.put(group[k].key, JSON.stringify(reply), KEEP_SECONDS);
      } catch (e) {} // too large to keep
    });
  }
  return replies;
}

/** "87451.48" as a number of the sheet when it keeps every digit, and else as text. */
function asCell_(value) {
  if (!/^-?\d+(\.\d+)?$/.test(value)) return value;
  var short = function (s) { return s.indexOf(".") < 0 ? s : s.replace(/0+$/, "").replace(/\.$/, ""); };
  var n = Number(value);
  return short(digits_(n)) === short(value) ? n : value;
}

function valueOf_(reply) {
  if (!reply.ok) throw new Error(reply.error);
  if (reply.value === null) {
    var lines = reply.text.replace(/\s+$/, "").split("\n");
    var last = lines[lines.length - 1].trim();
    var said = last.indexOf("Answer:") === 0 ? " " + last : "";
    throw new Error("there is no single number here." + said + " Use FINANCE_STEPS to see the whole result.");
  }
  return asCell_(reply.value);
}

/* ---------- the functions, made by generate.mjs from the catalogue ---------- */

// name: [group, question, [[input, kind, needed, about, choices, columns]]]
// <functions>
var FUNCTIONS = {
"emi": ["Loans","What do I pay every month?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["months","w",1,"the number of monthly payments",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"payment": ["Loans","What do I pay every week, quarter or half-year, also with a sum left for the end?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["count","w",1,"the number of payments",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["when","c",0,"where in its period a payment is made (if left out: end)","end = at the end of each period; beginning = at the start of each period"],["last","n",0,"a sum that is paid at the end, often called a balloon (if left out: 0)",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"plan": ["Loans","How much of each payment is interest, month by month?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["months","w",1,"the number of monthly payments",""],["payment","n",1,"what is paid each time, such as the EMI",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"plan_until_paid": ["Loans","How long does it take when I keep paying this much, and what is the plan?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["payment","n",1,"what is paid each time, such as the EMI",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"explain": ["Loans","How is one payment of a monthly plan worked out?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["months","w",1,"the number of monthly payments",""],["payment","n",1,"what is paid each time, such as the EMI",""],["number","w",1,"which payment of the plan, from 1 on",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"prepay": ["Loans","What do I save when I pay something early: fewer months, or a smaller payment?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["months","w",1,"the number of monthly payments",""],["payment","n",1,"what is paid each time, such as the EMI",""],["extra","n",1,"the money that is paid early",""],["after","w",1,"the number of the payment that it comes with",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"apr": ["Loans","What does a loan really cost a year, with all its fees?",[["received","n",1,"the money that was really paid out: the loan less the fees that were kept back",""],["payments","N",1,"all monthly payments, in order",""]]],
"due_dates": ["Loans with real dates","On which days are the payments due?",[["first","d",1,"the day of the first payment",""],["count","w",1,"how many dates",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["day","c",0,"what every month means when the first date is at the end of its month (if left out: same)","same = the same day, or the last day of a month that is too short; last = always the last day of the month"]]],
"broken_interest": ["Loans with real dates","What is the interest for the days before the first normal period?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["from","d",1,"the day of the payout",""],["to","d",1,"the day on which the first normal period begins",""],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["matures","d",0,"only for the rule isda: the day on which the contract ends",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"plan_dates": ["Loans with real dates","What is the payment plan with real due dates?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["payment","n",1,"what is paid each time, such as the EMI",""],["paid_out","d",1,"the day on which the loan is paid out",""],["first_due","d",1,"the day of the first payment; the same day as paid_out means payments at the start of each period",""],["interest","c",1,"how the interest of a whole period is worked out","period = each whole period costs the same part of the yearly rate, such as 1/12; days = each period costs its real days, by the day rule"],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["extra_days","c",1,"what happens to the interest for extra days before the first normal period","apart = paid apart, when the first normal period begins; first = paid on top of the first payment; loan = added to the loan"],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["day","c",0,"what every month means when the first date is at the end of its month (if left out: same)","same = the same day, or the last day of a month that is too short; last = always the last day of the month"],["count","w",0,"the number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed",""],["matures","d",0,"only for the rule isda: the day on which the contract ends",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"plan_dates_early": ["Loans with real dates","What is the dated plan when I pay something early between two due dates?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["payment","n",1,"what is paid each time, such as the EMI",""],["paid_out","d",1,"the day on which the loan is paid out",""],["first_due","d",1,"the day of the first payment; the same day as paid_out means payments at the start of each period",""],["interest","c",1,"how the interest of a whole period is worked out","period = each whole period costs the same part of the yearly rate, such as 1/12; days = each period costs its real days, by the day rule"],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["extra_days","c",1,"what happens to the interest for extra days before the first normal period","apart = paid apart, when the first normal period begins; first = paid on top of the first payment; loan = added to the loan"],["early","D",1,"one early payment as date=amount, such as 2026-05-15=100000",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["day","c",0,"what every month means when the first date is at the end of its month (if left out: same)","same = the same day, or the last day of a month that is too short; last = always the last day of the month"],["count","w",0,"the number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed",""],["matures","d",0,"only for the rule isda: the day on which the contract ends",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"plan_dates_explain": ["Loans with real dates","How is one payment of a plan with due dates worked out?",[["loan","n",1,"the amount borrowed",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["payment","n",1,"what is paid each time, such as the EMI",""],["paid_out","d",1,"the day on which the loan is paid out",""],["first_due","d",1,"the day of the first payment; the same day as paid_out means payments at the start of each period",""],["interest","c",1,"how the interest of a whole period is worked out","period = each whole period costs the same part of the yearly rate, such as 1/12; days = each period costs its real days, by the day rule"],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["extra_days","c",1,"what happens to the interest for extra days before the first normal period","apart = paid apart, when the first normal period begins; first = paid on top of the first payment; loan = added to the loan"],["number","w",1,"which payment of the plan, from 1 on",""],["early","D",0,"one early payment as date=amount, such as 2026-05-15=100000",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["day","c",0,"what every month means when the first date is at the end of its month (if left out: same)","same = the same day, or the last day of a month that is too short; last = always the last day of the month"],["count","w",0,"the number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed",""],["matures","d",0,"only for the rule isda: the day on which the contract ends",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"prepay_between": ["Loans with real dates","What is the interest at the next due date when I pay something between two due dates?",[["owed","n",1,"what is owed after the last due date",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["last_due","d",1,"the last due date",""],["on","d",1,"the day of the early payment",""],["next_due","d",1,"the next due date",""],["extra","n",1,"the money that is paid early",""],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["matures","d",0,"only for the rule isda: the day on which the contract ends",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"close_on": ["Loans with real dates","What do I pay to close the loan on this day?",[["owed","n",1,"what is owed after the last due date",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["last_due","d",1,"the last due date",""],["on","d",1,"the day on which the loan is closed",""],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["matures","d",0,"only for the rule isda: the day on which the contract ends",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"late_charge": ["Loans with real dates","What does a late payment cost?",[["overdue","n",1,"the amount that was not paid on time",""],["loan_percent","p",1,"the normal interest rate of the loan in percent a year",""],["from","d",1,"the day on which it was due",""],["to","d",1,"the day on which it is paid",""],["percent","p",1,"the penal charge in percent a year of the overdue amount",""],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["least","n",0,"the charge is never less than this",""],["most","n",0,"the charge is never more than this",""],["tax_percent","p",0,"tax on the charge in percent (if left out: 0)",""],["matures","d",0,"only for the rule isda: the day on which the contract ends",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"simple_interest": ["Interest and days","How much simple interest is there between two dates?",[["amount","n",1,"the amount that earns interest",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["from","d",1,"the first day; it counts",""],["to","d",1,"the last day; it does not count",""],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["matures","d",0,"only for the rule isda: the day on which the contract ends",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"compound_interest": ["Interest and days","What does an amount grow to with interest on interest?",[["amount","n",1,"the amount at the start",""],["percent","p",1,"the interest rate in percent a year, such as 9",""],["times_a_year","w",1,"how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly",""],["periods","w",1,"for how many of these periods",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"effective": ["Interest and days","What is the real yearly rate behind a stated rate?",[["percent","p",1,"the interest rate in percent a year, such as 9",""],["times_a_year","w",1,"how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly",""]]],
"nominal": ["Interest and days","Which stated yearly rate gives this real yearly rate?",[["percent","p",1,"the effective yearly rate in percent",""],["times_a_year","w",1,"how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly",""]]],
"days": ["Interest and days","How many days lie between two dates, by a day rule?",[["from","d",1,"the first day; it counts",""],["to","d",1,"the last day; it does not count",""],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["matures","d",0,"only for the rule isda: the day on which the contract ends",""]]],
"year_fraction": ["Interest and days","Which part of a year lies between two dates?",[["from","d",1,"the first day; it counts",""],["to","d",1,"the last day; it does not count",""],["rule","c",1,"how days are counted; the contract says it","act365 = real days over 365; act360 = real days over 360; actact = real days, split at 1 January, over 366 or 365 (ISDA actual/actual); bond = months of 30 days, bond basis 30/360; us = months of 30 days, as in the United States; euro = months of 30 days, 30E/360; isda = months of 30 days, 30E/360 ISDA; also give matures"],["matures","d",0,"only for the rule isda: the day on which the contract ends",""]]],
"npv": ["Returns","What are future amounts worth today, when the first amount is today?",[["percent","p",1,"the discount rate in percent for one period: what money must earn",""],["flows","N",1,"the amounts in order, one period apart; money you pay out is below 0",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"npv_excel": ["Returns","What does NPV in a spreadsheet give, where the first amount is one period away?",[["percent","p",1,"the discount rate in percent for one period: what money must earn",""],["flows","N",1,"the amounts in order; the first one is one period from today",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"xnpv": ["Returns","What are amounts on dates worth on the day of the first one?",[["percent","p",1,"the discount rate in percent a year",""],["flows","D",1,"each date with its amount; money you pay out is below 0",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"irr": ["Returns","What is the rate of return of these amounts, one period apart?",[["flows","N",1,"the amounts in order, one period apart; money you pay out is below 0",""]]],
"xirr": ["Returns","What is the yearly rate of return of amounts on dates?",[["flows","D",1,"each date with its amount; money you pay out is below 0",""]]],
"cagr": ["Returns","By how much did it grow a year, over whole years (CAGR)?",[["begin","n",1,"the value at the start",""],["end","n",1,"the value at the end",""],["years","w",1,"the number of whole years",""]]],
"cagr_dates": ["Returns","By how much did it grow a year, between two dates?",[["begin","n",1,"the value at the start",""],["end","n",1,"the value at the end",""],["from","d",1,"the day of the start value",""],["to","d",1,"the day of the end value",""]]],
"payback": ["Returns","When do I have my money back?",[["flows","N",1,"the amounts, one a year; the first one is today and what you pay out is below 0",""]]],
"payback_discounted": ["Returns","When do I have my money back, if later money counts for less?",[["percent","p",1,"the discount rate in percent for one period: what money must earn",""],["flows","N",1,"the amounts, one a year; the first one is today and what you pay out is below 0",""]]],
"savings_plan": ["Saving and inflation","What do my regular savings (such as a SIP) grow to?",[["payment","n",1,"what is paid in every period",""],["percent","p",1,"the return in percent a year",""],["count","w",1,"the number of payments, such as 120 months",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"],["start_amount","n",0,"what is there at the start (if left out: 0)",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["when","c",0,"where in its period a payment is made (if left out: end)","end = at the end of each period; beginning = at the start of each period, as a SIP is often shown"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"rising_savings": ["Saving and inflation","What do my savings grow to when the payment rises every year?",[["payment","n",1,"what is paid in every period of the first year",""],["rise_percent","p",1,"by how much the payment rises once a year, in percent",""],["percent","p",1,"the return in percent a year",""],["years","w",1,"the number of years",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"],["start_amount","n",0,"what is there at the start (if left out: 0)",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["when","c",0,"where in its period a payment is made (if left out: end)","end = at the end of each period; beginning = at the start of each period, as a SIP is often shown"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"savings_needed": ["Saving and inflation","How much must I save each time to reach a goal?",[["goal","n",1,"the amount that you want to have",""],["percent","p",1,"the return in percent a year",""],["count","w",1,"the number of payments, such as 120 months",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"],["start_amount","n",0,"what is there at the start (if left out: 0)",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["when","c",0,"where in its period a payment is made (if left out: end)","end = at the end of each period; beginning = at the start of each period, as a SIP is often shown"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"payments_to_goal": ["Saving and inflation","How long does it take to reach a goal?",[["goal","n",1,"the amount that you want to have",""],["payment","n",1,"what is paid in every period",""],["percent","p",1,"the return in percent a year",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"],["start_amount","n",0,"what is there at the start (if left out: 0)",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["when","c",0,"where in its period a payment is made (if left out: end)","end = at the end of each period; beginning = at the start of each period, as a SIP is often shown"]]],
"withdrawal": ["Saving and inflation","How much can I take out each time so that the money lasts?",[["amount","n",1,"the money at the start",""],["percent","p",1,"the return in percent a year",""],["count","w",1,"how many times money is taken out",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"],["left","n",0,"what should be left at the end (if left out: 0)",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["when","c",0,"where in its period a payment is made (if left out: end)","end = at the end of each period; beginning = at the start of each period"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"how_long": ["Saving and inflation","How long does my money last?",[["amount","n",1,"the money at the start",""],["takes","n",1,"what is taken out each time",""],["percent","p",1,"the return in percent a year",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["when","c",0,"where in its period a payment is made (if left out: end)","end = at the end of each period; beginning = at the start of each period"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"real_return": ["Saving and inflation","What is left of a return after inflation?",[["percent","p",1,"the return in percent a year",""],["inflation","p",1,"how much prices rise, in percent a year",""]]],
"future_cost": ["Saving and inflation","What will something cost after some years of inflation?",[["amount","n",1,"what it costs today",""],["inflation","p",1,"how much prices rise, in percent a year",""],["years","w",1,"the number of years",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"todays_money": ["Saving and inflation","What can money that comes later buy, in the money of today?",[["amount","n",1,"the amount that comes later",""],["inflation","p",1,"how much prices rise, in percent a year",""],["years","w",1,"after how many years it comes",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"accrued_interest": ["Bonds and bills","How much interest has built up since the last coupon?",[["bond","c",1,"which kind of bond","indian = a bond of the Indian government, a coupon every half-year, 30E/360; treasury = a United States Treasury note or bond; also give part_period; own = another bond; also give every, days and part_period"],["maturity","d",1,"the day on which the bond is paid back",""],["coupon","p",1,"the interest of the bond in percent a year of a face value of 100",""],["settle","d",1,"the day on which the bond is paid for and changes hands",""],["day","c",0,"what every month means when the first date is at the end of its month (if left out: same)","same = the same day, or the last day of a month that is too short; last = always the last day of the month"],["accrued","r",0,"how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: none)",""],["part_period","c",0,"only for treasury and own: how a part of a coupon period is discounted","compound = interest on interest; end = the same, but simple interest when one coupon is left, as spreadsheets do; simple = simple interest, as the US Treasury prices new notes"],["every","c",0,"only for own: how often the coupon is paid","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["days","c",0,"only for own: how days in a coupon period are counted","euro = months of 30 days, 30E/360; bond = months of 30 days, 30/360; actual = real days over the real period"]]],
"bond_price": ["Bonds and bills","What is a bond worth at this yield?",[["bond","c",1,"which kind of bond","indian = a bond of the Indian government, a coupon every half-year, 30E/360; treasury = a United States Treasury note or bond; also give part_period; own = another bond; also give every, days and part_period"],["maturity","d",1,"the day on which the bond is paid back",""],["coupon","p",1,"the interest of the bond in percent a year of a face value of 100",""],["settle","d",1,"the day on which the bond is paid for and changes hands",""],["percent","p",1,"the yield in percent a year",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""],["day","c",0,"what every month means when the first date is at the end of its month (if left out: same)","same = the same day, or the last day of a month that is too short; last = always the last day of the month"],["accrued","r",0,"how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: none)",""],["part_period","c",0,"only for treasury and own: how a part of a coupon period is discounted","compound = interest on interest; end = the same, but simple interest when one coupon is left, as spreadsheets do; simple = simple interest, as the US Treasury prices new notes"],["every","c",0,"only for own: how often the coupon is paid","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["days","c",0,"only for own: how days in a coupon period are counted","euro = months of 30 days, 30E/360; bond = months of 30 days, 30/360; actual = real days over the real period"]]],
"bond_yield": ["Bonds and bills","What does a bond yield at this price?",[["bond","c",1,"which kind of bond","indian = a bond of the Indian government, a coupon every half-year, 30E/360; treasury = a United States Treasury note or bond; also give part_period; own = another bond; also give every, days and part_period"],["maturity","d",1,"the day on which the bond is paid back",""],["coupon","p",1,"the interest of the bond in percent a year of a face value of 100",""],["settle","d",1,"the day on which the bond is paid for and changes hands",""],["clean","n",1,"the quoted price for a face value of 100, without accrued interest",""],["day","c",0,"what every month means when the first date is at the end of its month (if left out: same)","same = the same day, or the last day of a month that is too short; last = always the last day of the month"],["accrued","r",0,"how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: none)",""],["part_period","c",0,"only for treasury and own: how a part of a coupon period is discounted","compound = interest on interest; end = the same, but simple interest when one coupon is left, as spreadsheets do; simple = simple interest, as the US Treasury prices new notes"],["every","c",0,"only for own: how often the coupon is paid","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["days","c",0,"only for own: how days in a coupon period are counted","euro = months of 30 days, 30E/360; bond = months of 30 days, 30/360; actual = real days over the real period"]]],
"bond_risk": ["Bonds and bills","How much does a bond price move when the yield moves (duration)?",[["bond","c",1,"which kind of bond","indian = a bond of the Indian government, a coupon every half-year, 30E/360; treasury = a United States Treasury note or bond; also give part_period; own = another bond; also give every, days and part_period"],["maturity","d",1,"the day on which the bond is paid back",""],["coupon","p",1,"the interest of the bond in percent a year of a face value of 100",""],["settle","d",1,"the day on which the bond is paid for and changes hands",""],["percent","p",1,"the yield in percent a year",""],["day","c",0,"what every month means when the first date is at the end of its month (if left out: same)","same = the same day, or the last day of a month that is too short; last = always the last day of the month"],["accrued","r",0,"how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: none)",""],["part_period","c",0,"only for treasury and own: how a part of a coupon period is discounted","compound = interest on interest; end = the same, but simple interest when one coupon is left, as spreadsheets do; simple = simple interest, as the US Treasury prices new notes"],["every","c",0,"only for own: how often the coupon is paid","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["days","c",0,"only for own: how days in a coupon period are counted","euro = months of 30 days, 30E/360; bond = months of 30 days, 30/360; actual = real days over the real period"]]],
"current_yield": ["Bonds and bills","What is the coupon as a part of the price?",[["coupon","p",1,"the coupon in percent a year",""],["clean","n",1,"the quoted price for a face value of 100",""]]],
"bill_yield": ["Bonds and bills","What does an Indian treasury bill yield at this price?",[["price","n",1,"the price for a face value of 100",""],["days_left","w",1,"the days until the bill is paid back",""]]],
"bill_price": ["Bonds and bills","What is the price of an Indian treasury bill at this yield?",[["percent","p",1,"the yield in percent a year",""],["days_left","w",1,"the days until the bill is paid back",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"bill_discount": ["Bonds and bills","What is the discount rate of a United States treasury bill at this price?",[["price","n",1,"the price for a face value of 100",""],["days_left","w",1,"the days until the bill is paid back",""]]],
"bill_price_from_discount": ["Bonds and bills","What is the price of a United States treasury bill at this discount rate?",[["percent","p",1,"the discount rate in percent",""],["days_left","w",1,"the days until the bill is paid back",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"lease": ["Leases and depreciation","How does a lease stand in the books (IFRS 16)?",[["payments","N",1,"one amount for each period of the lease, from the first one to the last one",""],["percent","p",1,"the rate of the lease in percent a year, or your own borrowing rate",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"],["asset_periods","w",1,"over how many periods the asset is written off, most of the time the length of the lease",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["when","c",0,"where in its period a payment is made (if left out: end)","end = at the end of each period; beginning = at the start of each period"],["paid_before","n",0,"paid to the lessor before the lease begins (if left out: 0)",""],["incentives","n",0,"received from the lessor (if left out: 0)",""],["costs","n",0,"direct costs of the lessee, such as a commission (if left out: 0)",""],["restoring","n",0,"what it will cost to bring the thing back into its old state (if left out: 0)",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"lease_change": ["Leases and depreciation","What happens to a lease when its length or its payments change?",[["payments","N",1,"one amount for each period of the lease, from the first one to the last one",""],["percent","p",1,"the rate of the lease in percent a year, or your own borrowing rate",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"],["asset_periods","w",1,"over how many periods the asset is written off, most of the time the length of the lease",""],["after","w",1,"the change is at the end of this period",""],["new_payments","N",1,"all payments from then on",""],["change","c",1,"what changes; it decides which rate is right","longer = the lease gets longer; give new_percent; index = the payments change with a price index or a rent review; the old rate stays; payment = only the amount of the payments changes, by agreement; give new_percent; less = less space or a shorter time, which is refused because it is not worked out yet"],["new_asset_periods","w",1,"over how many periods the asset is still written off",""],["new_percent","p",0,"the new rate in percent a year, for longer and payment",""],["every","c",0,"how often a payment is made (if left out: month)","week = 52 times a year; fortnight = 26 times a year; month = 12 times a year; quarter = 4 times a year; half-year = twice a year; year = once a year"],["when","c",0,"where in its period a payment is made (if left out: end)","end = at the end of each period; beginning = at the start of each period"],["paid_before","n",0,"paid to the lessor before the lease begins (if left out: 0)",""],["incentives","n",0,"received from the lessor (if left out: 0)",""],["costs","n",0,"direct costs of the lessee, such as a commission (if left out: 0)",""],["restoring","n",0,"what it will cost to bring the thing back into its old state (if left out: 0)",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"straight_line": ["Leases and depreciation","How much value does an asset lose each year, in equal parts?",[["cost","n",1,"what the asset cost",""],["residual","n",1,"what it is still worth at the end of its life",""],["life","w",1,"its life in years",""],["days","w",0,"in a short first year, the days for which the asset was there",""],["year_days","w",0,"the days of that year (if left out: 365)",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"written_down": ["Leases and depreciation","How much value does an asset lose each year, as a percentage of what is left?",[["cost","n",1,"what the asset cost",""],["residual","n",1,"what it is still worth at the end of its life",""],["percent","p",1,"the percentage of the value that is left, taken off each year; rate_from_life gives it",""],["life","w",1,"its life in years",""],["days","w",0,"in a short first year, the days for which the asset was there",""],["year_days","w",0,"the days of that year (if left out: 365)",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"rate_from_life": ["Leases and depreciation","Which yearly percentage writes an asset down to its residual value?",[["cost","n",1,"what the asset cost",""],["residual","n",1,"what it is still worth at the end of its life",""],["life","w",1,"its life in years",""]]],
"read_company": ["Company numbers","How is a company doing? All its ratios for two years.",[["revenue","N",1,"sales: two numbers, the year before and this year",""],["operating_profit","N",1,"profit before interest and tax: two numbers, the year before and this year",""],["profit","N",1,"profit after everything: two numbers, the year before and this year",""],["assets","N",1,"everything that the company has: two numbers, the year before and this year",""],["equity","N",1,"what belongs to the owners: two numbers, the year before and this year",""],["days","w",1,"the length of the year that you count with, such as 365",""],["name","t",0,"the name of the company (if left out: The company)",""],["cost_of_sales","N",0,"cost of the goods sold: two numbers, the year before and this year (if left out: 0 0)",""],["depreciation","N",0,"depreciation: two numbers, the year before and this year (if left out: 0 0)",""],["interest","N",0,"interest paid: two numbers, the year before and this year (if left out: 0 0)",""],["current_assets","N",0,"what becomes money within a year: two numbers, the year before and this year (if left out: 0 0)",""],["inventory","N",0,"goods in store: two numbers, the year before and this year (if left out: 0 0)",""],["receivables","N",0,"what customers owe: two numbers, the year before and this year (if left out: 0 0)",""],["cash","N",0,"cash: two numbers, the year before and this year (if left out: 0 0)",""],["current_liabilities","N",0,"what is due within a year: two numbers, the year before and this year (if left out: 0 0)",""],["payables","N",0,"what is owed to suppliers: two numbers, the year before and this year (if left out: 0 0)",""],["debt","N",0,"borrowed money: two numbers, the year before and this year (if left out: 0 0)",""]]],
"explain_company": ["Company numbers","How is one ratio of read_company worked out for this year?",[["revenue","N",1,"sales: two numbers, the year before and this year",""],["operating_profit","N",1,"profit before interest and tax: two numbers, the year before and this year",""],["profit","N",1,"profit after everything: two numbers, the year before and this year",""],["assets","N",1,"everything that the company has: two numbers, the year before and this year",""],["equity","N",1,"what belongs to the owners: two numbers, the year before and this year",""],["days","w",1,"the length of the year that you count with, such as 365",""],["ratio","t",1,"the name of the ratio as read_company shows it, such as net margin",""],["name","t",0,"the name of the company (if left out: The company)",""],["cost_of_sales","N",0,"cost of the goods sold: two numbers, the year before and this year (if left out: 0 0)",""],["depreciation","N",0,"depreciation: two numbers, the year before and this year (if left out: 0 0)",""],["interest","N",0,"interest paid: two numbers, the year before and this year (if left out: 0 0)",""],["current_assets","N",0,"what becomes money within a year: two numbers, the year before and this year (if left out: 0 0)",""],["inventory","N",0,"goods in store: two numbers, the year before and this year (if left out: 0 0)",""],["receivables","N",0,"what customers owe: two numbers, the year before and this year (if left out: 0 0)",""],["cash","N",0,"cash: two numbers, the year before and this year (if left out: 0 0)",""],["current_liabilities","N",0,"what is due within a year: two numbers, the year before and this year (if left out: 0 0)",""],["payables","N",0,"what is owed to suppliers: two numbers, the year before and this year (if left out: 0 0)",""],["debt","N",0,"borrowed money: two numbers, the year before and this year (if left out: 0 0)",""]]],
"gross_margin": ["Ratios","What is left of sales after the cost of the goods?",[["revenue","n",1,"the sales of the year",""],["cost_of_sales","n",1,"what the goods that were sold cost",""]]],
"ebitda_margin": ["Ratios","What is the EBITDA margin?",[["revenue","n",1,"the sales of the year",""],["operating_profit","n",1,"the profit of the business before interest and tax",""],["depreciation","n",1,"the depreciation of the year",""]]],
"operating_margin": ["Ratios","What is the operating margin?",[["revenue","n",1,"the sales of the year",""],["operating_profit","n",1,"the profit of the business before interest and tax",""]]],
"net_margin": ["Ratios","How much of each sale is profit?",[["revenue","n",1,"the sales of the year",""],["profit","n",1,"the profit after everything",""]]],
"return_on_equity": ["Ratios","What does the company earn on the owners' money (ROE)?",[["profit","n",1,"the profit after everything",""],["equity","N",1,"what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""]]],
"return_on_assets": ["Ratios","What does the company earn on everything it has (ROA)?",[["profit","n",1,"the profit after everything",""],["assets","N",1,"everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""]]],
"return_on_capital": ["Ratios","What does the business earn on the capital at work (ROCE)?",[["operating_profit","n",1,"the profit of the business before interest and tax",""],["capital","N",1,"the capital at work: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""]]],
"return_on_invested_capital": ["Ratios","What does the business earn on the money put into it, after tax (ROIC)?",[["operating_profit","n",1,"the profit of the business before interest and tax",""],["tax_percent","p",1,"the tax rate on profit in percent",""],["invested","N",1,"the capital that was put into the business: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""]]],
"debt_to_equity": ["Ratios","How large is the debt next to the owners' money?",[["debt","n",1,"all borrowed money that costs interest",""],["equity","n",1,"what belongs to the owners",""]]],
"debt_to_assets": ["Ratios","Which part of the assets is paid for with debt?",[["debt","n",1,"all borrowed money that costs interest",""],["assets","n",1,"everything that the company has",""]]],
"net_debt": ["Ratios","What debt is left after paying with all the cash?",[["debt","n",1,"all borrowed money that costs interest",""],["cash","n",1,"cash and what is as good as cash",""]]],
"net_debt_to_ebitda": ["Ratios","How many years of EBITDA would pay the net debt?",[["debt","n",1,"all borrowed money that costs interest",""],["cash","n",1,"cash and what is as good as cash",""],["ebitda","n",1,"operating profit before depreciation",""]]],
"interest_cover": ["Ratios","How many times does the profit pay the interest?",[["operating_profit","n",1,"the profit of the business before interest and tax",""],["interest","n",1,"the interest of the year",""]]],
"debt_service_cover": ["Ratios","How many times is a year of interest and repayments covered (DSCR)?",[["available","n",1,"the money that is there to pay with in the year",""],["interest","n",1,"the interest of the year",""],["principal","n",1,"the repayments of the year",""]]],
"current_ratio": ["Ratios","Can the company pay what is due within a year?",[["current_assets","n",1,"what becomes money within a year",""],["current_liabilities","n",1,"what is due within a year",""]]],
"quick_ratio": ["Ratios","Can it pay without selling its goods first?",[["current_assets","n",1,"what becomes money within a year",""],["inventory","n",1,"the goods in store",""],["current_liabilities","n",1,"what is due within a year",""]]],
"cash_ratio": ["Ratios","Can it pay with its cash alone?",[["cash","n",1,"cash and what is as good as cash",""],["current_liabilities","n",1,"what is due within a year",""]]],
"working_capital": ["Ratios","What is the working capital?",[["current_assets","n",1,"what becomes money within a year",""],["current_liabilities","n",1,"what is due within a year",""]]],
"turnover": ["Ratios","How many times a year do the sales turn over what is held, such as the assets?",[["revenue","n",1,"the sales of the year",""],["held","N",1,"what is held, such as all assets: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""]]],
"inventory_days": ["Ratios","How many days do the goods lie in store?",[["inventory","N",1,"the goods in store: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""],["cost_of_sales","n",1,"what the goods that were sold cost",""],["days","w",1,"the length of the year that you count with, such as 365 or 360",""]]],
"receivable_days": ["Ratios","How many days do customers take to pay?",[["receivables","N",1,"what customers owe: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""],["revenue","n",1,"the sales of the year",""],["days","w",1,"the length of the year that you count with, such as 365 or 360",""]]],
"payable_days": ["Ratios","How many days does the company take to pay its suppliers?",[["payables","N",1,"what is owed to suppliers: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""],["purchases","n",1,"what was bought from them in the year",""],["days","w",1,"the length of the year that you count with, such as 365 or 360",""]]],
"cash_cycle": ["Ratios","How many days pass from paying a supplier to being paid by a customer?",[["inventory_days","n",1,"the days that goods lie in store",""],["receivable_days","n",1,"the days that customers take",""],["payable_days","n",1,"the days that you take to pay",""]]],
"growth": ["Ratios","By how many percent did a number grow?",[["before","n",1,"the number before",""],["now","n",1,"the number now",""]]],
"earnings_per_share": ["Ratios","What profit belongs to one share (EPS)?",[["profit","n",1,"the profit after everything",""],["shares","n",1,"the number of shares",""],["preferred_dividend","n",0,"the dividend of preferred shares, which comes first (if left out: 0)",""]]],
"diluted_earnings_per_share": ["Ratios","What is the profit for one share if more shares existed already?",[["profit","n",1,"the profit after everything",""],["shares","n",1,"the number of shares",""],["added_shares","n",1,"the shares that could come on top",""],["added_profit","n",0,"what the company would save then, such as interest after tax (if left out: 0)",""],["preferred_dividend","n",0,"the dividend of preferred shares (if left out: 0)",""]]],
"weighted_shares": ["Ratios","How many shares earned the profit, when shares were issued or bought back in the year?",[["at_start","n",1,"the shares on the first day of the year",""],["from","d",1,"the first day of the year",""],["to","d",1,"the last day of the year",""],["changes","D",0,"shares issued (above 0) or bought back (below 0) with their days",""]]],
"book_value_per_share": ["Ratios","What equity belongs to one share?",[["equity","n",1,"what belongs to the owners",""],["shares","n",1,"the number of shares",""],["preferred","n",0,"the part of the equity that belongs to preferred shares (if left out: 0)",""]]],
"payout": ["Ratios","Which part of the profit was paid out as dividends?",[["dividends","n",1,"the dividends of the year",""],["profit","n",1,"the profit after everything",""]]],
"price_to_earnings": ["Ratios","How many years of earnings does a share cost (P/E)?",[["price","n",1,"the price of one share",""],["earnings_per_share","n",1,"the profit for one share",""]]],
"price_to_book": ["Ratios","How many times the book value does a share cost?",[["price","n",1,"the price of one share",""],["book_value_per_share","n",1,"the equity for one share",""]]],
"price_to_sales": ["Ratios","How many years of sales do all shares cost?",[["market_value","n",1,"the price of all shares together",""],["revenue","n",1,"the sales of the year",""]]],
"dividend_yield": ["Ratios","What does the dividend bring on the price?",[["dividend","n",1,"the dividend of a year for one share",""],["price","n",1,"the price of one share",""]]],
"peg": ["Ratios","Is the price high for the growth (PEG)?",[["price_to_earnings","n",1,"the price to earnings ratio",""],["growth_percent","p",1,"the yearly growth of the earnings in percent",""]]],
"enterprise_value": ["Ratios","What does the whole business cost?",[["market_value","n",1,"the price of all shares together",""],["debt","n",1,"all borrowed money that costs interest",""],["cash","n",1,"cash and what is as good as cash",""],["minority","n",0,"what belongs to minority owners of subsidiaries (if left out: 0)",""],["preferred","n",0,"preferred shares (if left out: 0)",""]]],
"ev_to_ebitda": ["Ratios","How many years of EBITDA does the whole business cost?",[["enterprise_value","n",1,"what the whole business costs, see enterprise_value",""],["ebitda","n",1,"operating profit before depreciation",""]]],
"ev_to_sales": ["Ratios","How many years of sales does the whole business cost?",[["enterprise_value","n",1,"what the whole business costs, see enterprise_value",""],["revenue","n",1,"the sales of the year",""]]],
"dupont": ["Ratios","Where does the return on equity come from (DuPont)?",[["profit","n",1,"the profit after everything",""],["revenue","n",1,"the sales of the year",""],["assets","N",1,"everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""],["equity","N",1,"what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""]]],
"dupont_five": ["Ratios","Where does the return on equity come from, in five parts?",[["profit","n",1,"the profit after everything",""],["before_tax","n",1,"the profit before tax",""],["operating_profit","n",1,"the profit of the business before interest and tax",""],["revenue","n",1,"the sales of the year",""],["assets","N",1,"everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""],["equity","N",1,"what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both",""]]],
"cost_of_equity": ["Worth of a company","What return do owners expect (CAPM)?",[["risk_free","p",1,"the return without risk in percent a year",""],["beta","n",1,"how much the share moves with the market; 1 is like the market",""],["premium","p",1,"what the market pays for its risk, in percent a year",""],["extra","p",0,"anything extra, such as for a small company (if left out: 0)",""]]],
"unlevered_beta": ["Worth of a company","What would the beta be without debt?",[["beta","n",1,"how much the share moves with the market; 1 is like the market",""],["debt","n",1,"the debt",""],["equity","n",1,"the value of the shares, or the equity",""],["tax_percent","p",1,"the tax rate on profit in percent",""]]],
"relevered_beta": ["Worth of a company","What is the beta with this much debt?",[["unlevered","n",1,"the beta without debt",""],["debt","n",1,"the debt",""],["equity","n",1,"the value of the shares, or the equity",""],["tax_percent","p",1,"the tax rate on profit in percent",""]]],
"cost_of_capital": ["Worth of a company","What does the money of a company cost (WACC)?",[["equity","n",1,"the value of the shares, or the equity",""],["cost_of_equity","p",1,"what owners expect, in percent a year",""],["debt","n",1,"the debt",""],["cost_of_debt","p",1,"what lenders ask, in percent a year",""],["tax_percent","p",1,"the tax rate on profit in percent",""]]],
"free_cash_flow": ["Worth of a company","What cash does a year of business leave for owners and lenders?",[["operating_profit","n",1,"the profit before interest and tax",""],["tax_percent","p",1,"the tax rate on profit in percent",""],["depreciation","n",1,"the depreciation of the year",""],["capital_spending","n",1,"what was spent on new things that last",""],["more_working_capital","n",0,"what more is tied up in working capital; below 0 when less (if left out: 0)",""]]],
"dcf": ["Worth of a company","What is a company and one share worth (discounted cash flow)?",[["flows","N",1,"the free cash flows of the coming years, one a year",""],["percent","p",1,"the discount rate a year in percent, such as the cost of capital",""],["ending","c",1,"what comes after the last year","growth = the last cash flow grows for ever; give growth; multiple = the company is sold; give times and of; nothing = nothing comes"],["shares","n",1,"the number of shares",""],["debt","n",0,"debt that comes before the shareholders (if left out: 0)",""],["cash","n",0,"cash that comes with the company (if left out: 0)",""],["others","n",0,"other claims before the shareholders, such as minority owners (if left out: 0)",""],["growth","p",0,"for ending=growth: the growth a year in percent, for ever",""],["times","n",0,"for ending=multiple: how many times the amount",""],["of","n",0,"for ending=multiple: the amount, such as the EBITDA of the last year",""],["timing","c",0,"when the cash of a year comes in (if left out: year_end)","year_end = at the end of each year; mid_year = in the middle of each year"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"implied_growth": ["Worth of a company","What growth does a price expect?",[["flows","N",1,"the free cash flows of the coming years, one a year",""],["percent","p",1,"the discount rate a year in percent, such as the cost of capital",""],["enterprise","n",1,"the enterprise value that is asked",""],["timing","c",0,"when the cash of a year comes in (if left out: year_end)","year_end = at the end of each year; mid_year = in the middle of each year"]]],
"dividend_value": ["Worth of a company","What is a share worth from its growing dividend (Gordon)?",[["next_dividend","n",1,"the dividend that comes a year from now",""],["cost_percent","p",1,"the return that an owner expects, in percent a year",""],["growth_percent","p",1,"the growth of the dividend in percent a year, for ever",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"dividend_stages": ["Worth of a company","What is a share worth from the dividends of coming years and a steady growth after?",[["dividends","N",1,"the dividends of the coming years, one a year",""],["cost_percent","p",1,"the return that an owner expects, in percent a year",""],["growth_percent","p",1,"the growth of the dividend in percent a year, for ever",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"return_in_price": ["Worth of a company","What yearly return can a buyer expect at this share price?",[["price","n",1,"the price of one share",""],["next_dividend","n",1,"the dividend that comes a year from now",""],["growth_percent","p",1,"the growth of the dividend in percent a year, for ever",""]]],
"sensitivity": ["Worth of a company","How does the worth of a share move with the rate and the ending?",[["flows","N",1,"the free cash flows of the coming years, one a year",""],["rates","N",1,"the discount rates to try, in percent",""],["endings","N",1,"the endings to try: growth percentages, or times for a sale",""],["ending","c",1,"what comes after the last year","growth = the last cash flow grows for ever; multiple = the company is sold; give of; nothing = nothing comes"],["shares","n",1,"the number of shares",""],["debt","n",0,"debt that comes before the shareholders (if left out: 0)",""],["cash","n",0,"cash that comes with the company (if left out: 0)",""],["others","n",0,"other claims before the shareholders, such as minority owners (if left out: 0)",""],["of","n",0,"for ending=multiple: the amount, such as the EBITDA of the last year",""],["timing","c",0,"when the cash of a year comes in (if left out: year_end)","year_end = at the end of each year; mid_year = in the middle of each year"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"peers": ["Worth of a company","What is a company worth next to others like it?",[["what","t",1,"the number that is compared, such as EBITDA",""],["peers","R",1,"the other companies","column name = the company; column worth = what it is worth: market value or enterprise value; column metric = its profit, EBITDA or other number, in the same unit",[["name","t"],["worth","n"],["metric","n"]]],["metric","n",1,"that number of your own company",""]]],
"break_even": ["Worth of a company","How much must I sell to lose nothing?",[["fixed","n",1,"the costs that stay the same however much is sold",""],["price","n",1,"what one unit brings",""],["variable","n",1,"what one unit costs",""],["profit","n",0,"a profit to earn on top (if left out: 0)",""]]],
"safety_margin": ["Worth of a company","How far can sales fall before there is a loss?",[["sales","n",1,"the sales",""],["break_even_sales","n",1,"the sales that cover all costs",""]]],
"operating_leverage": ["Worth of a company","By how much does profit move when sales move by 1%?",[["units","n",1,"the units that are sold",""],["price","n",1,"what one unit brings",""],["variable","n",1,"what one unit costs",""],["fixed","n",1,"the fixed costs",""]]],
"returns_of": ["Risk and portfolios","What are the returns behind a list of prices?",[["prices","N",1,"the prices in the order of time",""]]],
"average_return": ["Risk and portfolios","What is the plain average of the returns?",[["returns","N",1,"the returns in percent, one for each period, in order",""]]],
"yearly_return": ["Risk and portfolios","Which return a year gives the same growth as all periods together?",[["returns","N",1,"the returns in percent, one for each period, in order",""],["a_year","w",1,"how many of the periods are in a year, such as 12 for months or 252 for trading days",""]]],
"volatility": ["Risk and portfolios","How much do the returns jump around?",[["returns","N",1,"the returns in percent, one for each period, in order",""],["a_year","w",1,"how many of the periods are in a year, such as 12 for months or 252 for trading days",""],["spread","c",1,"are the returns a part of more returns, or all there are?","sample = a part of more returns, divided by n - 1; population = all there are, divided by n"]]],
"tracking_error": ["Risk and portfolios","How far do the returns move away from a benchmark?",[["returns","N",1,"the returns in percent, one for each period, in order",""],["benchmark","N",1,"the returns of the benchmark for the same periods",""],["a_year","w",1,"how many of the periods are in a year, such as 12 for months or 252 for trading days",""],["spread","c",1,"are the returns a part of more returns, or all there are?","sample = a part of more returns, divided by n - 1; population = all there are, divided by n"]]],
"downside_risk": ["Risk and portfolios","How large is the risk of falling below a target?",[["returns","N",1,"the returns in percent, one for each period, in order",""],["a_year","w",1,"how many of the periods are in a year, such as 12 for months or 252 for trading days",""],["target","p",0,"returns below this count, in percent a period (if left out: 0)",""]]],
"sharpe": ["Risk and portfolios","Was the return worth the risk (Sharpe ratio)?",[["returns","N",1,"the returns in percent, one for each period, in order",""],["risk_free","p",1,"the return without risk in percent a year",""],["a_year","w",1,"how many of the periods are in a year, such as 12 for months or 252 for trading days",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"],["spread","c",1,"are the returns a part of more returns, or all there are?","sample = a part of more returns, divided by n - 1; population = all there are, divided by n"]]],
"sortino": ["Risk and portfolios","Was the return worth the risk of losses (Sortino ratio)?",[["returns","N",1,"the returns in percent, one for each period, in order",""],["risk_free","p",1,"the return without risk in percent a year",""],["a_year","w",1,"how many of the periods are in a year, such as 12 for months or 252 for trading days",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"]]],
"correlation": ["Risk and portfolios","Do two lists of returns move together?",[["a","N",1,"the first returns",""],["b","N",1,"the second returns, for the same periods",""]]],
"market_risk": ["Risk and portfolios","How did the returns move with the market (beta and alpha)?",[["returns","N",1,"the returns in percent, one for each period, in order",""],["market","N",1,"the returns of the market in percent, for the same periods",""],["risk_free","p",1,"the return without risk in percent a year",""],["a_year","w",1,"how many of the periods are in a year, such as 12 for months or 252 for trading days",""],["split","c",1,"how a yearly rate becomes a rate for one period; the two ways give different results","divided = the yearly rate divided by the number of periods, so 12% a year is 1% a month; root = the rate that gives exactly the yearly rate after a year of interest on interest"]]],
"time_weighted": ["Risk and portfolios","What did the money grow by, whatever was paid in or taken out?",[["stretches","R",1,"the stretches between two payments in or out","column start = the value at the start, after any money came in or went out; column end = the value right before the next time",[["start","n"],["end","n"]]]]],
"drawdown": ["Risk and portfolios","How deep did it fall from a high to a later low?",[["values","N",1,"the values in the order of time",""]]],
"portfolio": ["Risk and portfolios","What do my holdings bring together, and how much do they move?",[["holdings","R",1,"what is held","column name = the holding; column amount = what it is worth; column percent = its expected return in percent a year; column volatility = its volatility in percent a year",[["name","t"],["amount","n"],["percent","p"],["volatility","p"]]],["correlations","t",1,"how each holding moves with each other one: a row for each holding with blanks between the numbers, and ; between the rows, such as 1 0.2;0.2 1",""]]],
"least_risk": ["Risk and portfolios","Which mix of two holdings moves least?",[["volatility_a","p",1,"the volatility of the first in percent",""],["volatility_b","p",1,"the volatility of the second in percent",""],["correlation","n",1,"how they move together, from -1 to 1",""]]],
"concentration": ["Risk and portfolios","To how many holdings of equal size does my portfolio compare?",[["amounts","N",1,"what each holding is worth",""]]],
"rebalance": ["Risk and portfolios","What must I buy or sell to get back to my plan?",[["holdings","R",1,"what is held","column name = the holding; column amount = what it is worth now; column target = its share in your plan, in percent",[["name","t"],["amount","n"],["target","p"]]],["new_money","n",0,"money paid in, or below 0 taken out (if left out: 0)",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"cap_table": ["Startups","Who owns how much of the company?",[["holders","R",1,"each owner with their shares","column name = the owner; column shares = the number of shares",[["name","t"],["shares","n"]]]]],
"funding_round": ["Startups","What does each owner have after a funding round, with SAFEs, notes and an option pool?",[["holders","R",1,"the owners before the round, with their shares","column name = the owner; column shares = the number of shares",[["name","t"],["shares","n"]]],["pre_money","n",1,"what the company is worth before the new money",""],["investment","n",1,"the new money of the round",""],["convertibles","R",0,"SAFEs and convertible notes that turn into shares now","column name = who gave the money; column amount = the money, for a note with its interest in it; column cap = the highest company value at which it turns into shares; column discount = percent off the price of the round; column basis = what the cap means",[["name","t"],["amount","n"],["cap","n"],["discount","p"],["basis","c"]]],["pool","p",0,"the option pool as a percentage of all shares after the round",""],["pool_name","t",0,"the name of the pool as it stands among the owners (if left out: Pool)",""],["investor","t",0,"the name of the new investor (if left out: New investor)",""],["round_shares","r",0,"how a number of shares is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 0 down)",""]]],
"diluted_share": ["Startups","What is left of my share after more funding rounds?",[["percent","p",1,"your share now in percent",""],["sold","N",1,"the percentage of the company that each later round sells",""]]],
"exit_payout": ["Startups","Who gets what when the company is sold?",[["amount","n",1,"what the company is sold for",""],["common","R",1,"the owners of common shares","column name = the owner; column shares = the number of shares",[["name","t"],["shares","n"]]],["preferred","R",1,"the classes of preferred shares","column name = the class; column shares = the number of shares; column invested = the money that was invested; column times = how many times the money comes back first; column kind = what it may do besides; column cap = for capped: how many times the money invested at most",[["name","t"],["shares","n"],["invested","n"],["times","n"],["kind","c"],["cap","n"]]],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"runway": ["Startups","How long does the cash last?",[["cash","n",1,"the cash now",""],["income","n",1,"the money that comes in each month",""],["costs","n",1,"the money that goes out each month",""],["income_growth","p",0,"by how much income changes every month, in percent (if left out: 0)",""],["cost_growth","p",0,"by how much costs change every month, in percent (if left out: 0)",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"burn_multiple": ["Startups","How much money is burned for each 1 of new yearly revenue?",[["burned","n",1,"what went out and did not come back",""],["new_yearly_revenue","n",1,"the new revenue a year",""]]],
"acquisition_cost": ["Startups","What does it cost to win one customer (CAC)?",[["spent","n",1,"what was spent on winning customers",""],["customers","n",1,"the customers that were won",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"lifetime_value": ["Startups","What does one customer bring while they stay (LTV)?",[["revenue","n",1,"what a customer pays in one period",""],["margin_percent","p",1,"the part of it that is left after serving them, in percent",""],["churn_percent","p",1,"the part of the customers that leaves in one period, in percent",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"value_to_cost": ["Startups","What does a customer bring for each 1 that it costs to win them?",[["lifetime_value","n",1,"see lifetime_value",""],["acquisition_cost","n",1,"see acquisition_cost",""]]],
"cost_back": ["Startups","After how many months has a customer earned back what they cost?",[["acquisition_cost","n",1,"what it costs to win a customer",""],["revenue","n",1,"what a customer pays in a month",""],["margin_percent","p",1,"the part of it that is left, in percent",""]]],
"revenue_kept": ["Startups","How much of the revenue from the same customers is still there (net revenue retention)?",[["start_revenue","n",1,"the revenue of these customers at the start",""],["more","n",1,"what they added",""],["less","n",1,"what they cut",""],["lost","n",1,"what left with customers who went",""]]],
"monthly_growth": ["Startups","What growth a month leads from one number to another?",[["before","n",1,"the number before",""],["now","n",1,"the number now",""],["months","w",1,"the months between them",""]]],
"rule_of_40": ["Startups","What do growth and margin add up to (rule of 40)?",[["growth_percent","p",1,"the yearly growth in percent",""],["margin_percent","p",1,"the profit margin in percent",""]]],
"option_price": ["Options","What is an option worth (Black-Scholes-Merton)?",[["kind","c",1,"what the option is","call = the right to buy at the strike; put = the right to sell at the strike"],["spot","n",1,"the price of the share today",""],["strike","n",1,"the price at which the option lets you buy or sell",""],["years","n",1,"the years until the last day, such as 0.5",""],["percent","p",1,"the interest rate in percent a year",""],["volatility","p",1,"the volatility of the share in percent a year",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""],["dividend","p",0,"the dividend yield of the share in percent a year (if left out: 0)",""]]],
"option_risks": ["Options","How does an option price move (delta, gamma, vega, theta, rho)?",[["kind","c",1,"what the option is","call = the right to buy at the strike; put = the right to sell at the strike"],["spot","n",1,"the price of the share today",""],["strike","n",1,"the price at which the option lets you buy or sell",""],["years","n",1,"the years until the last day, such as 0.5",""],["percent","p",1,"the interest rate in percent a year",""],["volatility","p",1,"the volatility of the share in percent a year",""],["dividend","p",0,"the dividend yield of the share in percent a year (if left out: 0)",""]]],
"option_tree": ["Options","What is an option worth by a tree, also when it can be used early?",[["kind","c",1,"what the option is","call = the right to buy at the strike; put = the right to sell at the strike"],["spot","n",1,"the price of the share today",""],["strike","n",1,"the price at which the option lets you buy or sell",""],["years","n",1,"the years until the last day, such as 0.5",""],["percent","p",1,"the interest rate in percent a year",""],["volatility","p",1,"the volatility of the share in percent a year",""],["early","y",1,"can it be used on any day before the last one (often called American)?",""],["count","w",1,"the number of steps of the tree",""],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""],["dividend","p",0,"the dividend yield of the share in percent a year (if left out: 0)",""]]],
"implied_volatility": ["Options","Which volatility does an option price stand for?",[["kind","c",1,"what the option is","call = the right to buy at the strike; put = the right to sell at the strike"],["spot","n",1,"the price of the share today",""],["strike","n",1,"the price at which the option lets you buy or sell",""],["years","n",1,"the years until the last day, such as 0.5",""],["price","n",1,"the price of the option",""],["percent","p",1,"the interest rate in percent a year",""],["dividend","p",0,"the dividend yield of the share in percent a year (if left out: 0)",""]]],
"parity": ["Options","Do a call price and a put price fit each other (put-call parity)?",[["call","n",1,"the price of the call",""],["put_price","n",1,"the price of the put with the same strike and last day",""],["spot","n",1,"the price of the share today",""],["strike","n",1,"the price at which the option lets you buy or sell",""],["years","n",1,"the years until the last day, such as 0.5",""],["percent","p",1,"the interest rate in percent a year",""],["dividend","p",0,"the dividend yield of the share in percent a year (if left out: 0)",""]]],
"at_the_end": ["Options","What is the profit of a bought option when the share ends at this price?",[["kind","c",1,"what the option is","call = the right to buy at the strike; put = the right to sell at the strike"],["strike","n",1,"the price at which the option lets you buy or sell",""],["paid","n",1,"what the option cost",""],["later","n",1,"the price of the share at the end",""]]],
"continuous_rate": ["Options","Which continuous rate gives the same growth as a yearly rate?",[["percent","p",1,"the yearly rate in percent",""]]],
"gst": ["GST","What is the GST on an amount without tax?",[["value","n",1,"the amount without tax",""],["percent","p",1,"the GST rate",""],["place","c",1,"where the buyer is, as the law counts it","same = in the state of the seller, so CGST and SGST; other = in another state, so IGST"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"gst_inside": ["GST","How much GST is inside a price that already has it?",[["total","n",1,"the price with the tax in it",""],["percent","p",1,"the GST rate",""],["place","c",1,"where the buyer is, as the law counts it","same = in the state of the seller, so CGST and SGST; other = in another state, so IGST"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""]]],
"gst_bill": ["GST","What does a bill come to with GST?",[["lines","R",1,"the lines of the bill, without tax","column name = what is sold; column value = the price without tax; column percent = the GST rate",[["name","t"],["value","n"],["percent","p"]]],["place","c",1,"where the buyer is, as the law counts it","same = in the state of the seller, so CGST and SGST; other = in another state, so IGST"],["round","r",0,"how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 2)",""],["last","r",0,"how the grand total is rounded, usually to whole rupees: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (if left out: 0)",""]]],
"income_tax": ["Income tax of India","How much income tax do I pay in India?",[["year","w",1,"the tax year by its first year: 2026 means 2026-27",""],["normal","n",1,"salary, rent, interest, business and all else at normal rates, without dividends, after all deductions",""],["regime","c",1,"the way of taxing","new = the normal way (section 202(1)); old = the way that the taxpayer can choose"],["age","c",0,"the age on any day of the tax year (if left out: under60)","under60 = below 60; from60 = 60 or more, and below 80; from80 = 80 or more"],["resident","y",0,"does the person live in India as the tax law counts it? (if left out: yes)",""],["dividends","n",0,"dividends (if left out: 0)",""],["short_gains","n",0,"gains from shares and equity funds held 12 months or less (if left out: 0)",""],["long_gains","n",0,"gains from shares and equity funds held more than 12 months (if left out: 0)",""],["other_gains","n",0,"all other long-term gains, such as on land or gold (if left out: 0)",""]]],
"both_regimes": ["Income tax of India","Which is cheaper for me, the new or the old tax regime?",[["year","w",1,"the tax year by its first year: 2026 means 2026-27",""],["normal","n",1,"in the new regime: salary, rent, interest, business and all else at normal rates, without dividends, after all deductions",""],["old_normal","n",1,"in the old regime: salary, rent, interest, business and all else at normal rates, without dividends, after all deductions",""],["age","c",0,"the age on any day of the tax year (if left out: under60)","under60 = below 60; from60 = 60 or more, and below 80; from80 = 80 or more"],["resident","y",0,"does the person live in India as the tax law counts it? (if left out: yes)",""],["dividends","n",0,"dividends, in the new regime (if left out: 0)",""],["short_gains","n",0,"gains from shares and equity funds held 12 months or less, in the new regime (if left out: 0)",""],["long_gains","n",0,"gains from shares and equity funds held more than 12 months, in the new regime (if left out: 0)",""],["other_gains","n",0,"all other long-term gains, such as on land or gold, in the new regime (if left out: 0)",""],["old_dividends","n",0,"dividends, in the old regime (if left out: 0)",""],["old_short_gains","n",0,"gains from shares and equity funds held 12 months or less, in the old regime (if left out: 0)",""],["old_long_gains","n",0,"gains from shares and equity funds held more than 12 months, in the old regime (if left out: 0)",""],["old_other_gains","n",0,"all other long-term gains, such as on land or gold, in the old regime (if left out: 0)",""]]],
"salary_after_standard": ["Income tax of India","What is left of a salary after the standard deduction?",[["year","w",1,"the tax year by its first year: 2026 means 2026-27",""],["salary","n",1,"the salary or pension of the year",""],["regime","c",1,"the way of taxing","new = the normal way (section 202(1)); old = the way that the taxpayer can choose"]]],
"slab_tax": ["Income tax of India","What is the tax by slabs, for slabs that I give?",[["income","n",1,"the income",""],["slabs","R",1,"the slabs from the lowest up; the first one starts at 0","column above = the rate counts on the part above this; column percent = the rate in percent",[["above","n"],["percent","p"]]]]],
"land_tax": ["Income tax of India","What is the tax on selling land or a house bought before 23 July 2024?",[["sold_for","n",1,"what it was sold for",""],["cost_of_sale","n",1,"what the sale cost",""],["bought_for","n",1,"what it was bought for",""],["index_then","n",1,"the cost inflation index of the year of purchase",""],["index_now","n",1,"the cost inflation index of the year of sale",""],["improvements","n",0,"what was spent on improvements (if left out: 0)",""]]],
"share_cost_2018": ["Income tax of India","What is the cost of a share bought before 1 February 2018, for the tax on its sale?",[["bought_for","n",1,"what was paid",""],["price_2018","n",1,"the highest price of 31 January 2018",""],["sold_for","n",1,"what it was sold for",""]]],
"epf_limit": ["Provident funds of India","What is the wage limit of the provident fund (EPF) on a day?",[["on","d",1,"the day",""]]],
"epf_month": ["Provident funds of India","What goes into my provident fund (EPF) in one month?",[["wage","n",1,"the wage of the month that counts for the fund",""],["limit","n",1,"the wage limit of that month, see epf_limit",""],["paid_on","c",1,"on which wage both pay when it is above the limit","up_to_limit = on the wage up to the limit; full_wage = on all of it"],["pension_member","y",1,"is the person a member of the pension scheme?",""]]],
"epf_year": ["Provident funds of India","What is in my provident fund (EPF) after a year?",[["opening","n",1,"the balance at the start of the year, 1 April",""],["paid","N",1,"the 12 amounts that go into the account, April to March",""],["percent","p",1,"the interest rate of the fund in percent a year",""]]],
"ppf_year": ["Provident funds of India","What is in my public provident fund (PPF) after a financial year?",[["opening","n",1,"the balance at the start of the year, 1 April",""],["first_year","w",1,"the year of the 1 April on which the year begins",""],["percent","p",1,"the interest rate of the fund in percent a year",""],["deposits","D",0,"the deposits with their days",""]]],
"ppf_plan": ["Provident funds of India","What does the same PPF deposit every year grow to?",[["yearly","n",1,"the deposit on 1 April of every year",""],["years","w",1,"the number of years",""],["percent","p",1,"the interest rate of the fund in percent a year",""]]],
"adds_up": ["Sums and reports","Do these numbers give this total, or is it more than rounding?",[["parts","N",1,"the numbers that are added; one that is taken away is below 0",""],["total","n",1,"the total as it is stated",""],["unit","n",0,"what all of them are rounded to: 1000 for thousands, 1 for whole numbers, 0 when exact (if left out: 0)",""]]],
"adds_up_named": ["Sums and reports","Do these named parts give this total, or is it more than rounding?",[["parts","R",1,"the parts of the sum; a part that is taken away is below 0","column name = what the number is; column value = the number; column unit = what it is rounded to: 1000 for thousands, 1 for whole numbers, 0 when exact",[["name","t"],["value","n"],["unit","n"]]],["total","n",1,"the total as it is stated",""],["total_unit","n",0,"what the total is rounded to, and 0 when it is exact (if left out: 0)",""],["total_name","t",0,"what the total is called (if left out: total)",""]]],
"check_report": ["Sums and reports","Do the sums of a company report in XBRL add up?",[["report","t",1,"the report: the text of its XML file",""],["links","t",1,"its calculation links: the text of that XML file",""]]],
"check_report_own": ["Sums and reports","Do the sums that I write myself hold in a company report in XBRL?",[["report","t",1,"the report: the text of its XML file",""],["sums","t",1,"the sums, one a line, such as Assets = Liabilities + Equity - Other; lines that begin with # are left out",""]]],
"report_sum": ["Sums and reports","How is one sum of a report worked out?",[["report","t",1,"the report: the text of its XML file",""],["links","t",1,"its calculation links: the text of that XML file",""],["number","w",1,"which sum of the report, numbered from 1 as check_report lists them",""]]],
"number": ["Numbers and currencies","What number is this text, as people write it?",[["text","t",1,"a number such as 10,00,000 or 1,000,000 or -12.5; wrong groups are refused",""]]],
"amount": ["Numbers and currencies","How is an amount of money written in its currency?",[["x","n",1,"the amount; it may not have more decimals than the currency",""],["code","t",1,"the three letters of the currency, such as INR, USD, JPY or KWD",""]]],
"rounded_amount": ["Numbers and currencies","How is an amount written after rounding it to the decimals of its currency?",[["x","n",1,"the amount",""],["code","t",1,"the three letters of the currency, such as INR, USD, JPY or KWD",""]]],
"exp": ["Numbers and currencies","What is e to this power?",[["x","n",1,"the power",""]]],
"ln": ["Numbers and currencies","What is the natural logarithm?",[["x","n",1,"a number above 0",""]]],
"normal": ["Numbers and currencies","Which part of the normal distribution lies below this number?",[["x","n",1,"the number of standard deviations from the average",""]]]
};
// </functions>
