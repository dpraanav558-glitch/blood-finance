# GST

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## gst

**What is the GST on an amount without tax?** It gives the total with tax.

| Input | |
|---|---|
| `value` | The amount without tax |
| `percent` | The GST rate |
| `place` | Where the buyer is, as the law counts it. `same` (in the state of the seller, so CGST and SGST), `other` (in another state, so IGST) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance gst --value 10000 --percent 18 --place same
```

```
GST of 18% on 10,000, sold within the state

  CGST    10,000 x 18 / 200 = 900.00
          nothing to round; a rate since 2025-09-22, CBIC rate notification of 2025-09-17
  SGST    10,000 x 18 / 200 = 900.00
          nothing to round
  tax     900.00 + 900.00   = 1,800.00
  total   10,000 + 1,800.00 = 11,800.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#gst?value=10000&percent=18&place=same)

## gst_inside

**How much GST is inside a price that already has it?** It gives the tax that is inside.

| Input | |
|---|---|
| `total` | The price with the tax in it |
| `percent` | The GST rate |
| `place` | Where the buyer is, as the law counts it. `same` (in the state of the seller, so CGST and SGST), `other` (in another state, so IGST) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance gst_inside --total 11800 --percent 18 --place same
```

```
GST of 18% inside 11,800, sold within the state

  value without tax   11,800 x 100 / (100 + 18) = 10,000
  CGST                10,000 x 18 / 200         = 900.00
                      nothing to round; a rate since 2025-09-22, CBIC rate notification of 2025-09-17
  SGST                10,000 x 18 / 200         = 900.00
                      nothing to round
  tax                 900.00 + 900.00           = 1,800.00
  value               11,800 - 1,800.00         = 10,000.00
                      what is left after the tax, so that value and tax are exactly the total
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#gst_inside?total=11800&percent=18&place=same)

## gst_bill

**What does a bill come to with GST?** It gives the grand total of the bill.

| Input | |
|---|---|
| `lines` | The lines of the bill, without tax |
| in each row: `name` | What is sold |
| in each row: `value` | The price without tax |
| in each row: `percent` | The GST rate |
| `place` | Where the buyer is, as the law counts it. `same` (in the state of the seller, so CGST and SGST), `other` (in another state, so IGST) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |
| `last` | How the grand total is rounded, usually to whole rupees: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `0` |

```sh
blood-finance gst_bill --lines 'Chairs=10000=18;Books=500=0' --place same
```

```
  name      value  rate    CGST    SGST   with tax
Chairs  10,000.00   18%  900.00  900.00  11,800.00
 Books     500.00    0%    0.00    0.00     500.00

   all  10,500.00        900.00  900.00  12,300.00

GST bill of 2 lines, sold within the state

  Chairs CGST       10,000 x 18 / 200  = 900.00
                    nothing to round; a rate since 2025-09-22, CBIC rate notification of 2025-09-17
  Chairs SGST       10,000 x 18 / 200  = 900.00
                    nothing to round
  Books CGST        500 x 0 / 200      = 0.00
                    nothing to round; no tax at this rate
  Books SGST        500 x 0 / 200      = 0.00
                    nothing to round
  value             10,000 + 500       = 10,500
  CGST              900.00 + 0.00      = 900.00
  SGST              900.00 + 0.00      = 900.00
  tax               900.00 + 900.00    = 1,800.00
  before rounding   10,500 + 1,800.00  = 12,300.00
  rounding          12,300 - 12,300.00 = 0.00
                    the grand total is rounded to whole numbers, half up
  total             12,300.00 + 0.00   = 12,300
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#gst_bill?lines=Chairs%3D10000%3D18%3BBooks%3D500%3D0&place=same)
