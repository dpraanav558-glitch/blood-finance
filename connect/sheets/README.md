# blood-finance in Google Sheets

Three new formulas for your sheet:

- `=FINANCE("emi", 1000000, 9, 12)` gives the answer.
- `=FINANCE_STEPS("emi", 1000000, 9, 12)` shows how it was worked out.
- `=FINANCE_LINK("emi", 1000000, 9, 12)` gives a link that opens the working on a page, for somebody who does not have your sheet.
- `=FINANCE_LIST("loan")` shows which functions there are.

**Your numbers leave the sheet.** These formulas send the inputs over the
internet to the blood-finance web service, which works them out and sends the
answer back. The service does not store or log them. A copy of each answer is
kept for an hour in your own Google cache. If the numbers must not leave your
computer, use the Excel add-in or the command line.

## Set it up (five minutes, once for each spreadsheet)

1. Open your spreadsheet in Google Sheets on a computer.
2. In the menu, choose **Extensions**, then **Apps Script**. A new tab opens.
3. In that tab you see a file called `Code.gs`. Delete everything in it.
4. Open [Code.gs](Code.gs), copy all of it, and paste it into the empty file.
5. Press the **Save** button (the disk picture).
6. Go back to your spreadsheet. Type `=FINANCE("emi", 1000000, 9, 12)` into a
   cell and press Enter. After a few seconds you see `87451.48`.

The formulas then work for everyone who can edit the spreadsheet. To set up
another spreadsheet, do the same there.

## Examples

Put this into a sheet to try the examples:

|   | A | B |
|---|---|---|
| 1 | 2026-04-10 | -50000 |
| 2 | 2027-04-10 | 60000 |
| 3 | Asha | 6000000 |
| 4 | Ravi | 4000000 |
| 5 | 1000000 | |
| 6 | 500000 | |

Each formula and what you see:

| Formula | Result |
|---|---|
| `=FINANCE("emi", 1000000, 9, 12)` | 87451.48 |
| `=FINANCE("emi", "10,00,000", "9%", 12)` | 87451.48 |
| `=FINANCE("emi", 1000000, 9, 12, "0 up")` | 87452 |
| `=FINANCE("xirr", A1:B2)` | 20 |
| `=FINANCE("cap_table", A3:B4)` | 10000000 |
| `=FINANCE("irr", "-1000 400 400 400")` | 9.701025740327293 |
| `=FINANCE("emi", A5:A6, 9, 12)` | 87451.48; 43725.74 |
| `=FINANCE("emi", 1000000, 9)` | error: months is missing: the number of monthly payments |
| `=FINANCE_STEPS("emi", 1000000, 9, 12)` | rounded to 2 places, half up = 87,451.48 |

For `FINANCE_STEPS` the table shows only the last line. The working fills
several rows, so leave the cells below the formula empty.

## How to put things in

- The first word is the name of the function. Then come its inputs, in order.
  `=FINANCE_LIST("emi")` shows the order and what each one means.
- **Percent: write 9 for 9%.** A cell formatted as percent holds 0.09, which
  would be 0.09%, so the formula refuses it. For a rate below 1%, write it as
  text: `"0.5%"`.
- Dates: use a cell formatted as a date, or text such as `"2026-04-10"`.
- A list of numbers: select the cells. Amounts on dates: select two columns,
  the dates and the amounts. A table, such as owners and their shares: select
  one column for each part, in order.
- To leave an input out, leave its place empty: `,,`.
- A whole column where one value is wanted (as in `A5:A6` above) gives a column
  of answers. Use this for many rows. It is much faster than one formula in
  each cell.

## When you see #ERROR!

Point at the cell. The message says what is wrong.

- `... is missing` or `... is not a number`: check that input.
- `the web service cannot be reached` or `did not answer`: try again later.
- Google limits how many requests a person can send in a day (about 20,000 for
  a free account), and stops a formula after 30 seconds.

## What was not tested

The script was tested with stand-ins for Google's services and the real
calculator behind them. It was not tried inside Google Sheets or against the
live web service. Try one formula whose answer you know before you rely on it.
