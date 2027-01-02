# blood-finance in Excel

New formulas for Excel, one for each function:

- `=FINANCE.EMI(1000000, 9, 12)` gives the answer.
- `=FINANCE.STEPS("emi", 1000000, 9, 12)` shows how it was worked out.
- `=FINANCE.LINK("emi", 1000000, 9, 12)` gives a link that opens the working on a page, for somebody who does not have your sheet.
- `=FINANCE.LIST("loan")` shows which functions there are.

The sums are done **inside Excel, on your computer**. Excel loads the add-in's
files from the web page, and nothing you type is sent anywhere.

**This add-in has not been tried inside Excel yet.** Its code was tested with
stand-ins for Excel's objects and the real calculator. Check one answer you know
before you rely on it, and tell us what did not work.

## Install it

First get the file: open
<https://blood-finance.pranavdhabale.workers.dev/excel/manifest.xml> and save it
as `manifest.xml` (in most browsers: right-click, **Save as**). It is a small
text file that tells Excel where the add-in is. You need the internet.

You need Microsoft 365, or a newer Excel that can run add-ins with a "shared
runtime". A company account may not allow you to add your own add-ins; then ask
your administrator.

### Excel on the web

1. Go to <https://office.com> and open a workbook in Excel.
2. Choose **Home**, then **Add-ins**, then **More Settings**.
3. Choose **Upload My Add-in**, pick `manifest.xml`, and choose **Upload**.

The add-in is remembered by that browser. If you clear the browser's data or use
another browser, upload it again.

### Excel on a Mac

1. In Finder, press **Cmd + Shift + G** and type this, then press Enter:
   `~/Library/Containers/com.microsoft.Excel/Data/Documents/wef`
2. If there is no folder `wef`, make one in `Documents`.
3. Copy `manifest.xml` into `wef`.
4. Close Excel and open it again, and open a workbook.
5. Choose **Home**, then **Add-ins**, and pick **blood-finance**.

### Excel on Windows

Excel on Windows takes your own add-ins from a shared folder.

1. Make a folder, for example `C:\Addins`, and put `manifest.xml` in it.
2. Right-click the folder, choose **Properties**, **Sharing**, **Share**, add
   yourself, and choose **Share**. Note the network path that is shown. It looks
   like `\\YOUR-PC\Addins`.
3. In Excel choose **File**, **Options**, **Trust Center**, **Trust Center
   Settings**, **Trusted Add-in Catalogs**.
4. Type the network path into **Catalog Url**, choose **Add catalog**, tick
   **Show in Menu**, and choose **OK**.
5. Close Excel and open it again.
6. Choose **Home**, **Add-ins**, **Advanced**, then **SHARED FOLDER**. Pick
   **blood-finance** and choose **Add**.

## Examples

Put this into a sheet to try the examples:

|   | A | B |
|---|---|---|
| 1 | 2026-04-10 | -50000 |
| 2 | 2027-04-10 | 60000 |
| 3 | Asha | 6000000 |
| 4 | Ravi | 4000000 |

Each formula and what you see:

| Formula | Result |
|---|---|
| `=FINANCE.EMI(1000000, 9, 12)` | 87451.48 |
| `=FINANCE.EMI("10,00,000", "9%", 12)` | 87451.48 |
| `=FINANCE.EMI(1000000, 9, 12, "0 up")` | 87452 |
| `=FINANCE.XIRR(A1:B2)` | 20 |
| `=FINANCE.CAP_TABLE(A3:B4)` | 10000000 |
| `=FINANCE.IRR("-1000 400 400 400")` | 9.701025740327293 |
| `=FINANCE.EMI(1000000, 9)` | error: months is missing: the number of monthly payments |
| `=FINANCE.STEPS("emi", 1000000, 9, 12)` | rounded to 2 places, half up = 87,451.48 |

For `FINANCE.STEPS` the table shows only the last line. The working fills
several rows, so leave the cells below the formula empty.

## How to put things in

- The inputs stand in a fixed order, and Excel shows their names as you type.
  `=FINANCE.LIST("emi")` shows what each one means.
- **Percent: write 9 for 9%.** A cell formatted as percent holds 0.09, which
  would be 0.09%, so the formula refuses it. For a rate below 1%, write it as
  text: `"0.5%"`.
- Dates: use a date cell, or text such as `"2026-04-10"`.
- A list of numbers: select the cells. Amounts on dates: select two columns,
  the dates and the amounts. A table, such as owners and their shares: select
  one column for each part, in order.
- To leave an input out, leave its place empty: `,,`.
- The natural logarithm (`ln` in the library) is `FINANCE.NATURAL_LOG`.

## When you see #VALUE! or #N/A

Point at the small mark in the corner of the cell to read why. `#N/A` with "could
not be loaded" means that Excel could not fetch the calculator: check the
internet and try again.

After the add-in has changed, Excel can keep the old files for up to a day.

## For those who host the files

The files are in `page/excel/`, and the calculator is `page/get/finance.wasm`.
`manifest.xml` names the address `https://blood-finance.pranavdhabale.workers.dev`.
For another address, change it in `connect/excel/generate.mjs` and run
`node connect/generate.mjs`.

The security policy for these files stands in `page/_headers`: it must allow
Microsoft's script, and let Excel show the page in a frame. Another host needs
the same rule.
