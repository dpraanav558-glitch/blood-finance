# workings

Loans, interest, returns and totals for [Blood](https://github.com/anomalyco/blood). **Every result shows how it was worked out, so you can check it with a calculator.**

```blood
let w: workings.Worked = workings.emi(workings.number("10,00,000")?, workings.number("9")?, 12, workings.paise())?
std.sys.Stdio.write_out(w.text(.Indian))?
```

```
EMI for a loan of 10,00,000 at 9% a year, 12 months

  rate per month   9 / 1,200                                                  = 0.0075
  growth           (1 + 0.0075)^12                                            = 1.093806897671
  EMI              10,00,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1) = 87,451.4768
  rounded          to 2 places, half up                                       = 87,451.48
```

It prints as many decimals as you need to get the next line again. A test types the printed digits of 252 loans in and must get the same paisa.

## Three things to look at

**It looks for every rate of return.** The help of a well-known Python library shows [one rate for these five amounts](https://github.com/numpy/numpy-financial/blob/main/numpy_financial/_financial.py): 8.86%. There are three.

```
Rate of return of 5 amounts, one period apart

  changes of sign   from money out to money in, or back, over 4 periods                       = 3
                    so there can be up to 3 rates above -100%
  rate              the amounts are worth 0 together                                          = -87.02012475%
  check             -5 + 10.5/0.12979875^1 + 1/0.12979875^2 - 8/0.12979875^3 + 1/0.12979875^4 = 0.00
  ...

  Answer: 3 rates: -87.02012475%, 8.85983385% and 70.95595277%
```

`irr` and `xirr` answer with one rate, several rates, no rate and why, or "not certain" and why. They never pick one in silence.

**It knows a rounding difference from a mistake.** The Reserve Bank of India explains the cost of a loan with [an example table](https://www.fidcindia.org.in/wp-content/uploads/2019/06/RBI-KFS-FOR-LOANS-15-04-24.pdf) (Annex C). Its 24 principal amounts add up to 19,999, but the loan is 20,000. Is that a mistake?

```
consistent: the difference of 1 is not more than rounding can make

  sum of the parts    24 numbers                                             = 19,999
  stated total        the total                                              = 20,000
  difference          20,000 - 19,999                                        = 1
  rounding can make   half of what each number is rounded to, with the total = 12.5
```

**A payment plan ends at exactly 0.** The principal parts give the loan to the last paisa.

```
month  owed before  interest  principal    payment  owed after
    1    12,000.00    120.00   3,960.27   4,080.27    8,039.73
    2     8,039.73     80.40   3,999.87   4,080.27    4,039.86
    3     4,039.86     40.40   4,039.86   4,080.26        0.00

total                 240.80  12,000.00  12,240.80
```

`plan.explain(3)` then tells where the 40.40 comes from.

## Add it

```sh
blood pkg add github:dpraanav558-glitch/workings@v0.1.0 --path workings --name workings
```

It needs no access to files, network or clock. Its only dependency is Blood's own `decimal`. It was made and tested with Blood 0.0.24. Blood is young and changes often, so a daily run also tries the newest version.

## What is in it

| | |
|---|---|
| **Loans** | `emi`, `plan`, `plan_until_paid`, `prepay`, `apr` |
| **Interest** | `simple_interest`, `compound_interest`, `effective`, `nominal` |
| **Days** | `days`, `year_fraction` for actual/365, actual/360, actual/actual ISDA, 30/360 bond basis, 30/360 US, 30E/360 and 30E/360 ISDA |
| **Returns** | `npv`, `npv_excel`, `irr`, `xnpv`, `xirr`, `cagr`, `cagr_dates`, `payback`, `payback_discounted` |
| **Depreciation** | `straight_line`, `written_down`, `rate_from_life` |
| **Totals** | `adds_up`, `adds_up_named` |
| **Numbers** | `number` reads `10,00,000` and `1,000,000`; `grouped` writes them; `power`, `root` |

- **Text:** `.text(.Indian)`, `.text(.Western)` or `.text(.Plain)`. Tables also need the number of decimals: `plan.text(.Indian, 2, 0)` and `schedule.text(.Indian, 2)`. `schedule.steps_text(.Indian)` shows how a schedule was worked out.
- **Data:** `.json()` for every result with steps, with amounts and rates as strings, and `plan.csv()` for a spreadsheet.
- **Sources:** `w.cite("rate", "sanction letter, page 2")` notes where an input came from.

[`example/example.blood`](example/example.blood) is a tour through the library. Run it with `blood run example.main`.

## Four rules

1. **Every rate is in percent**, going in and coming out. `9` means 9%, never 0.09.
2. **You choose what contracts choose.** How to round and how to count days are arguments, without a hidden default. The last payment of a plan takes the difference that rounding leaves.
3. **A failure has a name and a reason.** A payment that is not more than the interest gives `NeverPaid`, and not a plan without end.
4. **Money out is below 0 and money in is above 0** in a list of amounts. A loan and its payments are both above 0.

## If you come from Excel

| Excel | Here |
|---|---|
| `PMT` | `emi`, with a loan above 0 and a payment above 0 |
| `NPV` | `npv_excel`. In `npv` the first amount is today, and that is the usual textbook rule |
| `IRR`, `XIRR` | `irr`, `xirr`, without a guess |
| `XNPV` | `xnpv` |
| `RRI` | `cagr` |
| `EFFECT`, `NOMINAL` | `effective`, `nominal` |
| `SLN` | `straight_line` |
| `YEARFRAC` 0, 2, 3, 4 | `year_fraction` with `.Us30`, `.Actual360`, `.Actual365`, `.Euro30`. Excel differs from the written rule at the end of February |

## How it was checked

- **Published examples:** the Reserve Bank's two loan tables (all 24 rows of one, and three rows of the other), Microsoft's help pages, LibreOffice's test file, ISDA's date pairs and ACCA's payback examples.
- **A second calculation:** 9,000 random cases are worked out again in [another language](check/compare.mjs), with 60 decimals: payments, plans, rates, growth, present values, straight-line depreciation and sums. For 2,500 lists of amounts the number of rates is counted with Sturm's theorem on whole numbers. No case differs. In 6 cases the library says that it is not certain. This runs with every change.
- **Attacks:** before the first release, testers sent more than 700,000 requests to find wrong numbers, false steps and crashes. What they found is repaired, and most of it has a test now.

**What was not checked:** Excel itself was not run, only its published examples. The text of the 2006 ISDA definitions was not available, so the day rules follow other libraries and their tests. No bank has compared its own plans with this.

## Good to know

- Numbers have 28 digits. Sums and products of money are exact as long as they fit. Divisions, powers, roots and rates keep up to 28 digits on the way, and what lies behind their 21st digit counts as noise before the money is rounded.
- Two rates that lie closer together than about 0.00000001% cannot be told apart. Then the answer is "not certain".
- Loans have monthly payments. Other periods, broken first months and late fees are not there yet.
- Your bank may round in another way. Try `whole()` and `whole_up()` if your plan differs by a rupee.
- [finmath](https://github.com/ZhijieGears/finmath) for Rust had the idea of results with steps too, and it covers more ground.
- This is a calculator and not advice. Check what matters before you rely on it.

## In the browser

`demo` builds a part of the library into about 260 KB of WebAssembly, and [`demo/workings.js`](demo/workings.js) loads it.

```sh
blood build demo.run --target wasm32-unknown-unknown --emit cdylib --release --opt z --lto full -o workings.wasm
node demo/try.mjs workings.wasm
```

## Who makes this

I'm [Pranav Dhabale](https://pranavdhabale.vercel.app), a research analyst in Mumbai. I like knowing where a number came from. I decide what the library has to do and which rules it follows. AI coding agents write most of the code.

[MIT licence](LICENSE).
