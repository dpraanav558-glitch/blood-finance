# The guide

Everything in detail. For a first look, start with the [README](../README.md). To use the library without Blood, from a terminal, Python, JavaScript, Excel or a web address, see [all ways in](connect.md).

- [All functions](#what-is-in-it)
- [Four rules](#four-rules)
- [If you come from Excel](#if-you-come-from-excel)
- [How it was checked](#how-it-was-checked)
- [Speed](#speed)
- [Limits](#good-to-know)
- [In the browser](#in-the-browser)

## What is in it

| | |
|---|---|
| **Loans** | `emi`, `plan`, `plan_until_paid`, `prepay`, `apr` |
| **Interest** | `simple_interest`, `compound_interest`, `effective`, `nominal` |
| **Days** | `days`, `year_fraction` for actual/365, actual/360, actual/actual ISDA, 30/360 bond basis, 30/360 US, 30E/360 and 30E/360 ISDA |
| **Returns** | `npv`, `npv_excel`, `irr`, `xnpv`, `xirr`, `cagr`, `cagr_dates`, `payback`, `payback_discounted` |
| **Depreciation** | `straight_line`, `written_down`, `rate_from_life` |
| **Totals** | `adds_up`, `adds_up_named` |
| **Companies** | `read_company` and single ratios, see [reading a company](companies.md) |
| **Worth** | `cost_of_capital`, `dcf`, `sensitivity`, `peers`, `break_even` and more, see [what is it worth](worth.md) |
| **Saving** | `savings_plan`, `rising_savings`, `savings_needed`, `how_long`, `real_return` and more, see [saving and inflation](saving.md) |
| **Risk** | `sharpe`, `volatility`, `market_risk`, `drawdown`, `portfolio`, `rebalance` and more, see [risk and portfolios](risk.md) |
| **Startups** | `cap_table`, `funding_round`, `exit_payout`, `runway`, `lifetime_value` and more, see [startups](startups.md) |
| **Options** | `option_price`, `option_risks`, `implied_volatility`, `option_tree`, `parity` and more, see [options](options.md) |
| **India** | `gst_bill`, `epf_month`, `ppf_plan`, see [GST and provident funds](india.md); `income_tax`, `both_regimes`, `land_tax`, see [income tax](income-tax.md) |
| **Company reports** | `check_report`, `check_report_own`, see [company reports](reports.md) |
| **Loans with dates, bonds, leases** | see [loans and bonds](loans-and-bonds.md) |
| **Numbers** | `number` reads `10,00,000` and `1,000,000`; `grouped` writes them; `power`, `root`, `exp`, `ln`, and `normal` for the normal distribution |

- **Text:** `.text(.Indian)`, `.text(.Western)` or `.text(.Plain)`. Tables also need the number of decimals: `plan.text(.Indian, 2, 0)` and `schedule.text(.Indian, 2)`. `schedule.steps_text(.Indian)` shows how a schedule was worked out.
- **Data:** `.json()` for every result with steps, with amounts and rates as strings, and `plan.csv()` for a spreadsheet.
- **Sources:** `w.cite("rate", "sanction letter, page 2")` notes where an input came from.

[`example/example.blood`](../example/example.blood) is a tour through the library. Run it with `blood run example.main`.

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
| `FV` | `savings_plan`, with everything above 0 |
| `PMT` with a goal, `NPER` | `savings_needed`, `payments_to_goal` |
| `STDEV.S`, `STDEV.P` | `volatility` with one period a year, and `.Sample` or `.Population` |
| `CORREL`, `SLOPE` | `correlation`, and the beta of `market_risk` |
| `EFFECT`, `NOMINAL` | `effective`, `nominal` |
| `SLN` | `straight_line` |
| `EXP`, `LN`, `NORM.S.DIST` | `exp`, `ln`, `normal`, right to about 26 digits |
| `YEARFRAC` 0, 2, 3, 4 | `year_fraction` with `.Us30`, `.Actual360`, `.Actual365`, `.Euro30`. Excel differs from the written rule at the end of February |

## How it was checked

- **Published examples:** the Reserve Bank's two loan tables (all 24 rows of one, and three rows of the other), Microsoft's help pages, LibreOffice's test file, ISDA's date pairs, ACCA's payback examples, and for saving and risk the OpenStax textbooks, a fund house's page about SIPs and a paper by CME Group; for startups, options and India examples by Y Combinator and Carta, the tests of QuantLib, and the pages of the income tax department. All of them are listed in [`published.csv`](../proof/published.csv) with their addresses.
- **A second calculation:** 9,000 random cases are worked out again in [another language](../check/compare.mjs), with 60 decimals: payments, plans, rates, growth, present values, straight-line depreciation and sums. For 2,500 lists of amounts the number of rates is counted with Sturm's theorem on whole numbers. No case differs. In 7 cases the library says that it is not certain. This runs with every change.
- **Attacks:** before the first release, testers sent more than 700,000 requests to find wrong numbers, false steps and crashes. What they found is repaired, and most of it has a test now.
- **All proofs in one place:** [`proof`](../proof/README.md) says for every claim how it is proven, and how you can repeat it.

**What was not checked:** Excel itself was not run, only its published examples. The text of the 2006 ISDA definitions was not available, so the day rules follow other libraries and their tests. No bank has compared its own plans with this.

## Speed

The same jobs in four languages, on one GitHub machine (27 December 2026, best of five runs). All of them gave the same results. `finance` also writes down every step, the others only give a number.

| Job | Blood, `finance` | Rust, `rust_decimal` | Python, `decimal` | Python, `numpy-financial` | JavaScript, `decimal.js` |
|---|---|---|---|---|---|
| 20,000 payments | 41 ms | 33 ms | 45 ms | 350 ms | 421 ms |
| 200 plans of 360 months | 11 ms | 9 ms | 55 ms | | 192 ms |
| 2,000 rates of return | 231 ms | 242 ms | 535 ms | 133 ms | 2,814 ms |

`numpy-financial` counts with ordinary numbers of 16 digits, all others with 28. The programs are in [`speed`](../speed), and [anybody can run them again](https://github.com/dpraanav558-glitch/blood-finance/actions/workflows/speed.yml).

## Good to know

- Numbers have 28 digits. Sums and products of money are exact as long as they fit. Divisions, powers, roots and rates keep up to 28 digits on the way, and what lies behind their 21st digit counts as noise before the money is rounded.
- Two rates that lie closer together than about 0.00000001% cannot be told apart. Then the answer is "not certain".
- `emi` and `plan` have monthly payments. For other periods, real dates and broken first months use `payment` and `plan_dates`, see [loans and bonds](loans-and-bonds.md).
- Your bank may round in another way. Try `whole()` and `whole_up()` if your plan differs by a rupee.
- [finmath](https://github.com/ZhijieGears/finmath) for Rust had the idea of results with steps too, and it covers more ground.
- This is a calculator and not advice. Check what matters before you rely on it.

## In the browser

`demo` builds a part of the library into about 570 KB of WebAssembly (about 220 KB on the way to the browser), and [`demo/finance.js`](../demo/finance.js) loads it. [The page to try it](https://blood-finance.pranavdhabale.workers.dev) is made from that, and an address such as [`/#save`](https://blood-finance.pranavdhabale.workers.dev/#save) leads straight to one question.

```sh
blood build demo.run --target wasm32-unknown-unknown --emit cdylib --release --opt z --lto full -o finance.wasm
node demo/try.mjs finance.wasm
```
