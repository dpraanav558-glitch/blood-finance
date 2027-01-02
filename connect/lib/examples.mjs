// The examples of the catalogue, written as a person would put them into cells.

/** A number text becomes a number when a cell would keep all its digits, and else stays text. */
function cell(text, kind, toDate) {
  if (kind === "number" || kind === "whole" || kind === "percent") {
    const plain = /^-?\d+(\.\d+)?$/.test(text) && String(Number(text)) === text;
    if (plain && !(kind === "percent" && /^-?0\./.test(text))) return Number(text);
  }
  if (kind === "date" && /^\d{4}-\d\d-\d\d$/.test(text)) return toDate(text);
  return text;
}

const pieces = (text, pattern) => text.split(pattern).map((s) => s.trim()).filter(Boolean);

/** The one-text form of a list as a range of cells. Rows are padded with "" as ranges are. */
export function rangeOf(input, text, toDate, blank = "") {
  if (input.kind === "numbers") return pieces(text, /[\s;]+/).map((x) => [cell(x, "number", toDate)]);
  if (input.kind === "dated") {
    return pieces(text, /[\s;]+/).map((x) => {
      const [on, amount] = x.split("=");
      return [cell(on, "date", toDate), cell(amount, "number", toDate)];
    });
  }
  const rows = pieces(text, /;/).map((row) =>
    row.split("=").map((x, i) => (x.trim() === "" ? blank : cell(x.trim(), input.columns[i].kind, toDate))));
  const width = input.columns.length;
  return rows.map((row) => [...row, ...Array(width - row.length).fill(blank)]);
}

/** The values of a function's example in the order of its inputs. Inputs left out are `gap`. */
export function argumentsOf(entry, { ranges, toDate, gap }) {
  const args = entry.inputs.map((input) => {
    const text = entry.example[input.name];
    if (text === undefined) return gap;
    if (ranges && (input.kind === "numbers" || input.kind === "dated" || input.kind === "rows")) {
      return rangeOf(input, text, toDate);
    }
    return cell(text, input.kind, toDate);
  });
  while (args.length && args[args.length - 1] === gap) args.pop();
  return args;
}
