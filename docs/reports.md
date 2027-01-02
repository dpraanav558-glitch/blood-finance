# Company reports in XBRL: does it add up?

Part of version 1.0: read a company's report as it was filed, and say which totals do not add up. Everything else is in [the guide](guide.md).

## What XBRL is

XBRL is the form in which many companies file their reports for computers to read. Every number in it has a name from a public list (such as `Assets`), a date, a unit and a precision (rounded to thousands, for example). A second file, the calculation links, says which numbers make up which total.

## How to get the two files

For a company that files with the SEC in the USA:

1. Find the filing on [sec.gov](https://www.sec.gov/search-filings) and open its list of files.
2. Take the report. It is the XML file whose name ends in `_htm.xml`. Older filings have a file named like `abc-20121231.xml`.
3. Take the calculation links. Their name ends in `_cal.xml`.

The page that you read in the browser is inline XBRL: the numbers sit inside a web page. This library does not read that, and says so. Take the XML file.

## Check a report

The library fetches nothing and opens no files. You read the two files, and give it their text:

```blood
let r: finance.Report = finance.check_report(report, links)?
r.text(.Indian)
```

Here the report is an invented one, of a company that sells tea. It is written out in [`example/report.blood`](../example/report.blood).

```
3 sums checked: 1 adds up, 1 differs by rounding only, 1 does not add up.

sum 3: Income Statement: Profit, 2025-04-01 to 2026-03-31, INR
does not add up: the difference is 90,000

  Revenue             1 x 96,00,000               = 96,00,000
  Expenses            -1 x 74,80,000              = -74,80,000
  sum of the parts    96,00,000 + (-74,80,000)    = 21,20,000
  stated total        Profit                      = 22,10,000
  difference          22,10,000 - 21,20,000       = 90,000
  rounding can make   (1,000 + 1,000 + 1,000) / 2 = 1,500

  What could be the reason (ideas, not findings):
  - Profit (22,10,000) could be 21,20,000, with two digits swapped
```

The text shows only the sums that do not add up. `sum_text` shows the working of any sum, by its number. A `-1` in front of a part means that it is taken away.

```blood
r.sum_text(1, .Indian)?
```

```
sum 1: Balance Sheet: Assets, on 2026-03-31, INR
adds up

  Cash                1 x 42,50,000                       = 42,50,000
  Inventories         1 x 18,30,000                       = 18,30,000
  Equipment           1 x 39,20,000                       = 39,20,000
  sum of the parts    42,50,000 + 18,30,000 + 39,20,000   = 1,00,00,000
  stated total        Assets                              = 1,00,00,000
  difference          1,00,00,000 - 1,00,00,000           = 0
  rounding can make   (1,000 + 1,000 + 1,000 + 1,000) / 2 = 2,000
```

The next sum is 1,000 short, and that is fine. Each number is rounded to thousands, so each stands for everything within 500 of it. Three such numbers can be 1,500 apart by rounding alone.

```blood
r.sum_text(2, .Indian)?
```

```
sum 2: Balance Sheet: Liabilities, on 2026-03-31, INR
consistent: the difference of 1,000 is not more than rounding can make

  Payables            1 x 12,75,000               = 12,75,000
  Loans               1 x 27,50,000               = 27,50,000
  sum of the parts    12,75,000 + 27,50,000       = 40,25,000
  stated total        Liabilities                 = 40,26,000
  difference          40,26,000 - 40,25,000       = 1,000
  rounding can make   (1,000 + 1,000 + 1,000) / 2 = 1,500
```

`r.words()` is the summary alone, and `r.json()` is everything for a program. `r.sums` has every sum, with the names from the list, the values and the verdict.

## Your own sums

You do not need the links. Write one sum on each line:

```blood
finance.check_report_own(report, "Assets = Cash + Inventories + Equipment\nLiabilities = Payables + Loans")?.text(.Indian)
```

```
2 sums checked: 1 adds up, 1 differs by rounding only, 0 do not add up.
```

- A name can be written as `us-gaap_Assets`, `us-gaap:Assets` or only `Assets`. The short form is refused when two lists in the report have that name.
- A part can be taken away (`- Expenses`) or have a factor (`2 x Fee`). Put blanks around `+`, `-` and `x`.
- Empty lines and lines that begin with `#` are left out.
- A name that is not in the report gets a note.

## What the verdicts mean

| Verdict | Meaning |
|---|---|
| adds up | The parts give the total exactly |
| differs by rounding only | They do not, but rounding can make a difference that large |
| does not add up | The difference is larger than rounding can make |

This is the rule of the standard XBRL Calculations 1.1, rounding to the nearest.

**A sum that does not add up is a question to the company, and not always a mistake.** Common reasons in real filings:

- A part is not in the report for this time. The summary says how many sums this is the case for. The working names these parts. Often the company gives such a part only for pieces of the business, for example one amount for each kind of liability, and not for the whole company.
- A note shows only one or two of the parts for an earlier year, while the links list them for the statement as a whole.
- A part is reported with the other sign than the links expect.
- The links are wrong or not complete.

A sum can also be left out of the judging, with its reason: a value that is not a number, more digits than its precision allows, or the same number twice with different values.

The ideas about a cause make the sum fit exactly. Numbers can fit by chance too, so treat them as places to look first.

## What it does not do

- It does not read inline XBRL, the web page form of a report.
- It does not check the names against the public list, or any other rule of the list. A report that passes here can still be refused by a regulator.
- It does not read the label file. The words for a name are made from the name itself (`StockholdersEquity` becomes `Stockholders equity`), and so are the words for a statement.
- It does not read the schema file (`.xsd`). Some companies put the calculation links inside it, and those are not found.
- Totals over several dates (an opening amount plus changes gives the closing amount) and over dimensions (all segments give the whole company) are not checked. Each sum stays within one context: one time and one part of the company.
- Numbers inside tuples (groups of numbers) are not used.
- The links name a concept as `us-gaap_Assets`. A number of the report gets that name from the prefix that the report uses. This fits when the report uses the usual prefixes, as filings do.
- Reports larger than 64 MB, and reports with more than 2,000,000 numbers, are refused.
- It is not an audit. It says nothing about whether a number is true.
