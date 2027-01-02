<p align="center"><img src="docs/banner.svg" width="100%" alt="blood-finance: finance that shows its work. A loan of 10,00,000 at 9% for 12 months costs 87,451.48 a month, and the line above shows how."></p>

A finance library for the language [Blood](https://github.com/anomalyco/blood), and for every other language too. <!-- count -->669<!-- /count --> functions for loans, bonds, savings, companies, accounts, costs, taxes, startups and statistics. Every result comes with its working, exact in decimals, and every function is proven by a second calculation.

> **This is the branch `next`, on the way to version 2.0.** The website and the packages still have version 1.1 with 170 functions. Everything up to 2.0 is published together. [What is built and what is still to come](docs/make/list.csv). [How to carry on with the work](docs/make/README.md).

**[Use it anywhere](#use-it-anywhere)** &nbsp;|&nbsp; **[In Blood](#in-blood)** &nbsp;|&nbsp; **[What it can do](#what-it-can-do)** &nbsp;|&nbsp; **[What comes next](#what-comes-next)** &nbsp;|&nbsp; **[The guide](docs/guide.md)** &nbsp;|&nbsp; **[The proofs](proof/README.md)**

<p align="center"><img src="docs/page.png" width="820" alt="A page like a school exercise book. Loan 10,00,000, 9 percent, 12 months. The answer is 87,451.48, and below it stand four lines of working. In the payment plan the interest of month 2 is opened and shows how it was worked out."></p>

<p align="center"><sub>The library at work in a small page. <a href="https://blood-finance.pranavdhabale.workers.dev">Try it here</a>. Its code is in the folder <a href="page">page</a>.</sub></p>

Nothing to install. Tap a question:

| | |
|---|---|
| **Loans and saving** | [a loan](https://blood-finance.pranavdhabale.workers.dev/#loan), [a late payment](https://blood-finance.pranavdhabale.workers.dev/#late), [a lease](https://blood-finance.pranavdhabale.workers.dev/#lease), [monthly savings](https://blood-finance.pranavdhabale.workers.dev/#save), [a goal](https://blood-finance.pranavdhabale.workers.dev/#goal), [living off savings](https://blood-finance.pranavdhabale.workers.dev/#last) |
| **Investing** | [rate of return](https://blood-finance.pranavdhabale.workers.dev/#return), [a bond](https://blood-finance.pranavdhabale.workers.dev/#bond), [ups and downs of a fund](https://blood-finance.pranavdhabale.workers.dev/#risk), [getting back to your plan](https://blood-finance.pranavdhabale.workers.dev/#rebalance), [an option](https://blood-finance.pranavdhabale.workers.dev/#option) |
| **Companies** | [how is it doing?](https://blood-finance.pranavdhabale.workers.dev/#company), [what is it worth?](https://blood-finance.pranavdhabale.workers.dev/#worth), [check a whole report](https://blood-finance.pranavdhabale.workers.dev/#report), [does it add up?](https://blood-finance.pranavdhabale.workers.dev/#sum) |
| **Startups** | [a funding round](https://blood-finance.pranavdhabale.workers.dev/#round), [who gets what in a sale](https://blood-finance.pranavdhabale.workers.dev/#sale), [how long the cash lasts](https://blood-finance.pranavdhabale.workers.dev/#cash), [what a customer brings](https://blood-finance.pranavdhabale.workers.dev/#customer) |
| **India** | [income tax, both regimes](https://blood-finance.pranavdhabale.workers.dev/#tax), [GST](https://blood-finance.pranavdhabale.workers.dev/#gst), [PPF](https://blood-finance.pranavdhabale.workers.dev/#ppf), [provident fund](https://blood-finance.pranavdhabale.workers.dev/#epf) |

## Use it anywhere

You don't need Blood for it. All functions work on Linux, Mac and Windows, and every way in asks the same library. So the answers are the same everywhere, with the same working.

| You use | Do this |
|---|---|
| **A terminal, with Node** | `npx https://blood-finance.pranavdhabale.workers.dev/get/blood-finance.tgz emi 1000000 9 12` |
| **Python** | `pip install https://blood-finance.pranavdhabale.workers.dev/get/blood_finance-1.1.0-py3-none-any.whl`, then [`finance.emi(...)`](connect/python/README.md) |
| **JavaScript** | `npm install https://blood-finance.pranavdhabale.workers.dev/get/blood-finance.tgz`, then [`finance.emi(...)`](connect/npm/README.md) |
| **Excel** | `=FINANCE.EMI(1000000, 9, 12)` with [the add-in](connect/excel/README.md) |
| **Google Sheets** | `=FINANCE("emi", 1000000, 9, 12)` with [the script](connect/sheets/README.md) |
| **An assistant that speaks MCP** | give it the address `https://blood-finance.pranavdhabale.workers.dev/mcp`, or [run it on your computer](docs/connect.md#mcp) |
| **Any other program** | [open a web address](https://blood-finance.pranavdhabale.workers.dev/api/emi?loan=1000000&percent=9&months=12&show=text), or import [`openapi.json`](https://blood-finance.pranavdhabale.workers.dev/openapi.json) |
| **Your own website** | [a calculator in a frame](docs/connect.md#a-calculator-on-your-website) |
| **C, Go and others** | [JSON in, JSON out](connect/c/README.md) |

Google Sheets and the web address send your numbers to a small program on Cloudflare, which stores and logs nothing. Everything else stays on your computer. The add-in for Excel and the script for Google Sheets are new: they pass their tests, but nobody has tried them in the real Excel and Google Sheets yet. [More about all of them](docs/connect.md)

## In Blood

**1. Get Blood.** Follow [Blood's own steps](https://github.com/anomalyco/blood#get-started). It runs on a Mac with Apple chip and on Linux. On Windows it is still an experiment.

**2. Make a project and add the library.**

```sh
blood new trial
cd trial
blood pkg add github:dpraanav558-glitch/blood-finance@a0ce5a33e511ba084e2af73048d19d2acfdb8768 --path finance --name finance
```

**3. Put this into `main.blood`**, in place of what is there:

```blood
namespace trial

pub fn main() -> u8 needs { std.sys.Stdio } {
    let text: str = try {
        finance.emi(finance.number("10,00,000")?, finance.number("9")?, 12, finance.paise())?.text(.Indian)
    } catch { t => t.words() }
    try { std.sys.Stdio.write_out(text)? } catch { std.sys.IoError { .. } => return 1 }
    0
}
```

**4. Run it** with `blood run trial.main`. You see:

```
EMI for a loan of 10,00,000 at 9% a year, 12 months

  rate per month   9 / 1,200                                                  = 0.0075
  growth           (1 + 0.0075)^12                                            = 1.093806897671
  EMI              10,00,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1) = 87,451.4768
  rounded          to 2 places, half up                                       = 87,451.48
```

That's all. It needs no internet, no files and no account while it runs.

## What it can do

Each area has a page with every function, its inputs, an example and the working.

<!-- areas -->
| Area | Functions | For example |
|---|---|---|
| [Loans](docs/functions/loans.md) | 7 | `emi`, `payment`, `plan` |
| [Loans with real dates](docs/functions/loans-with-real-dates.md) | 8 | `due_dates`, `broken_interest`, `plan_dates` |
| [Interest and days](docs/functions/interest-and-days.md) | 6 | `simple_interest`, `compound_interest`, `effective` |
| [Returns](docs/functions/returns.md) | 18 | `npv`, `npv_excel`, `xnpv` |
| [Saving and inflation](docs/functions/saving-and-inflation.md) | 9 | `savings_plan`, `rising_savings`, `savings_needed` |
| [Time value of money](docs/functions/time-value-of-money.md) | 14 | `time_value`, `rate_of_payments`, `time_to_reach` |
| [Prices over time](docs/functions/prices-over-time.md) | 6 | `price_index`, `rebase_index`, `basket_index` |
| [Working days and coupon dates](docs/functions/working-days-and-coupon-dates.md) | 10 | `working_days`, `add_working_days`, `business_day` |
| [Taxes without any country](docs/functions/taxes-without-any-country.md) | 13 | `marginal_relief`, `surcharge`, `tax_credit` |
| [Bonds and bills](docs/functions/bonds-and-bills.md) | 9 | `accrued_interest`, `bond_price`, `bond_yield` |
| [More about bonds](docs/functions/more-about-bonds.md) | 31 | `interest_at_maturity`, `price_at_maturity`, `yield_at_maturity` |
| [Rates over time](docs/functions/rates-over-time.md) | 11 | `rate_curve`, `forward_rate`, `par_rate` |
| [Matching money and debts](docs/functions/matching-money-and-debts.md) | 4 | `cash_matching`, `immunise`, `maturity_gap` |
| [Leases and depreciation](docs/functions/leases-and-depreciation.md) | 5 | `lease`, `lease_change`, `straight_line` |
| [Books](docs/functions/books.md) | 9 | `account_list`, `journal_entry`, `ledger` |
| [The end of a year in the books](docs/functions/the-end-of-a-year-in-the-books.md) | 13 | `adjusting_entries`, `closing_entries`, `correct_errors` |
| [Customers, suppliers and bills](docs/functions/customers-suppliers-and-bills.md) | 7 | `party_balances`, `match_payments`, `days_to_pay` |
| [Partners, branches and special sales](docs/functions/partners-branches-and-special-sales.md) | 12 | `partnership`, `partner_death`, `piecemeal_payments` |
| [Fixed assets](docs/functions/fixed-assets.md) | 24 | `fixed_declining`, `double_declining`, `variable_declining` |
| [Intangible assets](docs/functions/intangible-assets.md) | 5 | `amortisation`, `development_costs`, `goodwill_impairment` |
| [Revenue from contracts](docs/functions/revenue-from-contracts.md) | 11 | `contract_revenue`, `allocate_price`, `variable_price` |
| [Tax in the books](docs/functions/tax-in-the-books.md) | 5 | `current_tax`, `deferred_tax`, `loss_tax_asset` |
| [Provisions](docs/functions/provisions.md) | 5 | `best_estimate`, `discounted_provision`, `onerous_contract` |
| [Shares in the books](docs/functions/shares-in-the-books.md) | 10 | `restated_earnings_per_share`, `share_issue`, `share_buyback_books` |
| [Groups of companies](docs/functions/groups-of-companies.md) | 20 | `purchase_price`, `fair_value_allocation`, `goodwill` |
| [Foreign money in the books](docs/functions/foreign-money-in-the-books.md) | 5 | `foreign_deal`, `restate_balances`, `translate_statements` |
| [Leases: owners, changes and special cases](docs/functions/leases-owners-changes-and-special-cases.md) | 7 | `lease_reduction`, `lessor_finance_lease`, `lessor_lease` |
| [Financial instruments](docs/functions/financial-instruments.md) | 12 | `effective_interest`, `spread_fees`, `fair_value_changes` |
| [Company numbers](docs/functions/company-numbers.md) | 2 | `read_company`, `explain_company` |
| [Statements](docs/functions/statements.md) | 20 | `income_statement`, `balance_sheet`, `cash_flow_indirect` |
| [Stock of goods](docs/functions/stock-of-goods.md) | 18 | `stock_fifo`, `stock_average`, `stock_lifo` |
| [Cost of a product](docs/functions/cost-of-a-product.md) | 21 | `cost_sheet`, `material_loss`, `wage_cost` |
| [Costs and profit](docs/functions/costs-and-profit.md) | 11 | `break_even_mix`, `financial_leverage`, `total_leverage` |
| [Decisions](docs/functions/decisions.md) | 15 | `make_or_buy`, `special_order`, `drop_product` |
| [Market and industry](docs/functions/market-and-industry.md) | 11 | `market_share`, `market_concentration`, `price_elasticity` |
| [Making and service](docs/functions/making-and-service.md) | 14 | `capacity`, `production_plan`, `material_plan` |
| [Selling and buying](docs/functions/selling-and-buying.md) | 10 | `price_rule`, `free_goods`, `compare_offers` |
| [Ratios](docs/functions/ratios.md) | 39 | `gross_margin`, `ebitda_margin`, `operating_margin` |
| [Standards against results](docs/functions/standards-against-results.md) | 8 | `material_variance`, `labour_variance`, `variable_overhead_variance` |
| [Budgets](docs/functions/budgets.md) | 8 | `flexible_budget`, `functional_budgets`, `cash_budget` |
| [Divisions and value added](docs/functions/divisions-and-value-added.md) | 6 | `division_return`, `residual_income_division`, `economic_value_added` |
| [Orders and stock levels](docs/functions/orders-and-stock-levels.md) | 8 | `order_quantity`, `order_quantity_discount`, `order_quantity_shortage` |
| [Working capital](docs/functions/working-capital.md) | 6 | `working_capital_need`, `drawing_power`, `bank_finance_limit` |
| [Money before it is due](docs/functions/money-before-it-is-due.md) | 8 | `bill_discounting`, `factoring`, `forfaiting` |
| [Pay](docs/functions/pay.md) | 11 | `salary_slip`, `salary_breakup`, `employee_cost` |
| [Leave and the last pay](docs/functions/leave-and-the-last-pay.md) | 3 | `leave_balance`, `leave_encashment`, `final_settlement` |
| [Worth of a company](docs/functions/worth-of-a-company.md) | 15 | `cost_of_equity`, `unlevered_beta`, `relevered_beta` |
| [Risk and portfolios](docs/functions/risk-and-portfolios.md) | 16 | `returns_of`, `average_return`, `yearly_return` |
| [Chance](docs/functions/chance.md) | 19 | `normal_inverse`, `lognormal`, `student_t` |
| [Tests](docs/functions/tests.md) | 10 | `confidence_interval`, `test_mean`, `test_two_means` |
| [Startups](docs/functions/startups.md) | 13 | `cap_table`, `funding_round`, `diluted_share` |
| [Options](docs/functions/options.md) | 11 | `option_price`, `option_risks`, `option_tree` |
| [GST](docs/functions/gst.md) | 3 | `gst`, `gst_inside`, `gst_bill` |
| [Income tax of India](docs/functions/income-tax-of-india.md) | 6 | `income_tax`, `both_regimes`, `salary_after_standard` |
| [Provident funds of India](docs/functions/provident-funds-of-india.md) | 5 | `epf_limit`, `epf_month`, `epf_year` |
| [Sums and reports](docs/functions/sums-and-reports.md) | 5 | `adds_up`, `adds_up_named`, `check_report` |
| [Statistics](docs/functions/statistics.md) | 18 | `harmonic_mean`, `weighted_mean`, `median` |
| [Lines and forecasts](docs/functions/lines-and-forecasts.md) | 13 | `regression`, `multiple_regression`, `anova` |
| [Tools underneath](docs/functions/tools-underneath.md) | 12 | `random_numbers`, `simulate`, `bootstrap` |
| [Numbers and currencies](docs/functions/numbers-and-currencies.md) | 8 | `number`, `amount`, `rounded_amount` |
<!-- /areas -->

[All functions on one page](docs/functions/README.md). If you come from Excel, `pmt`, `xirr`, `npv`, `vdb` and many other names work as you know them, with rates in percent: [the names](docs/guide.md#if-you-come-from-excel).

There are longer guides for [loans with real dates, bonds and leases](docs/loans-and-bonds.md), [reading a company](docs/companies.md), [what it is worth](docs/worth.md), [saving and inflation](docs/saving.md), [risk and portfolios](docs/risk.md), [startups](docs/startups.md), [options](docs/options.md), [company reports](docs/reports.md), and for India [income tax](docs/income-tax.md) and [GST and provident funds](docs/india.md).

### You choose how much you get

The number alone, the working as text, or every step as data, with one switch called `show`. With the working comes a link that opens it on a page. The numbers stay in the browser, and the link can be switched off. [All ways in](docs/connect.md)

### It tells you when there is more than one answer

A well-known Python library [shows one rate of return for these five amounts](https://github.com/numpy/numpy-financial/blob/main/numpy_financial/_financial.py): 8.86%. There are three.

```
Rate of return of 5 amounts, one period apart

  changes of sign   from money out to money in, or back, over 4 periods                   = 3
                    so there can be up to 3 rates above -100%
  rate              the amounts are worth 0 together                                      = -87.02012475%
  check             -5 + 10.5/0.1297988^1 + 1/0.1297988^2 - 8/0.1297988^3 + 1/0.1297988^4 = 0.00
  ...

  Answer: 3 rates: -87.02012475%, 8.85983385% and 70.95595277%
```

### It knows a rounding difference from a mistake

The Reserve Bank of India explains loan costs with [an example table](https://www.fidcindia.org.in/wp-content/uploads/2019/06/RBI-KFS-FOR-LOANS-15-04-24.pdf). Its 24 amounts add up to 19,999, but the loan is 20,000. A mistake?

```
consistent: the difference of 1 is not more than rounding can make

  sum of the parts    24 numbers                                             = 19,999
  stated total        the total                                              = 20,000
  difference          20,000 - 19,999                                        = 1
  rounding can make   half of what each number is rounded to, with the total = 12.5
```

### It checks a whole company report

Companies file their reports in a form that computers can read, called XBRL. Give the library the two files, and it checks every total in them. Here is an invented company that sells tea:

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

On 52 real filings, from Apple to JPMorgan, it gives the same verdict on all 7,148 totals as [Arelle](https://arelle.org), an open program for XBRL that regulators use too. [Try it with a report of your own](https://blood-finance.pranavdhabale.workers.dev/#report).

### It compares both tax regimes of India

A salary of 15 lakh, after the standard deduction of each regime and with no other deductions:

```
Both regimes for the tax year 2026-27, resident, below 60

  new regime   97,500            = 97,500
               on a total income of 14,25,000
  old regime   2,57,400          = 2,57,400
               on a total income of 14,50,000
  saved        2,57,400 - 97,500 = 1,59,900
               the new regime is lower
```

Each tax shows its slabs, rebate, surcharge, marginal relief and cess. Behind every rate stands [the official page](docs/income-tax.md#rates-and-limits), looked up on 2 January 2027. Another tax year is refused, not guessed.

### It says what a price expects

A forecast hides many guesses. So turn it round. A company brings 100, 112, 125, 138 and 150 in the next five years, and somebody asks 2,400 for it. How fast would it have to grow after that, for ever?

```
What an enterprise value of 2,400 expects after 5 years, at 11.22% a year

  first 5 years    all 5 together                                                              = 449.640459868823
  left for later   2,400 - 449.640459868823                                                    = 1,950.359540131177
  at the end       1,950.359540131177 x 1.1122^5                                               = 3,319.167219591301
                   what all later years must be worth at that time
  implied growth   (3,319.167219591301 x 11.22 / 100 - 150) / (3,319.167219591301 + 150) x 100 = 6.4110649029%
  ...
```

More than 6% a year without end is a lot. Now you know what you would have to believe.

### It shows the fall, and not only the return

Somebody shows you what a fund brought. Ask how deep it fell on the way:

```
Deepest fall in 6 values

  highest before   number 2 of 6          = 120
  lowest after     number 3 of 6          = 90
  drawdown         (120 - 90) / 120 x 100 = 25%
                   back at the peak at number 5
  to get back      (120 / 90 - 1) x 100   = 33.333333%
                   how far it must rise from the low
```

A fall of 25% needs a rise of 33% to be made up.

## Can I trust it?

Don't trust it, check it. That is the idea.

- **Every step is printed**, with enough digits to do it again by hand.
- **Every claim has a proof** that you can run yourself: [the proofs](proof/README.md). GitHub runs all of them with every change.
- **It says "not certain"** when it isn't, and never guesses.
- It is about [as fast as the same work in Rust](docs/guide.md#speed).

It needs Blood 0.0.29 or newer. Version 0.2.0 is for Blood 0.0.28 and older. It is young, and so is Blood. It is a calculator and not advice, so check what matters before you rely on it.

## What comes next

The goal is a complete pack for finance work. Each part comes with its steps and its proofs, or it does not come yet.

**This is not a library for the stock market.** It has no live prices, no trading signals and no tools for traders. Options, interest rates and currencies are in it as far as normal finance needs them, such as the options that a startup gives to its staff.

| Version | What comes in |
|---|---|
| 0.1 | Loans, interest, days, returns, depreciation, totals |
| 0.2 Loans and bonds | Other periods and due dates, closing a loan between two dates, late fees, bonds, treasury bills, leases, currencies |
| 0.3 Reading a company | Margins, returns on equity and capital, debt, liquidity, working capital, DuPont, growth, per-share numbers, multiples |
| 0.4 What is it worth | Cost of capital, discounted cash flow, dividend model, peer comparison, sensitivity tables, break-even |
| 0.5 Investing | Monthly savings plans, goals, inflation, taking money out, volatility, Sharpe, beta, drawdown, portfolios |
| 0.6 Startups and options | Cap tables, dilution, SAFE and convertible notes, runway, unit economics, options |
| 0.7 India | GST, income tax, capital gains, provident funds, with the official page behind each rate |
| 1.0 Company reports | A checker that reads a company report (XBRL) and says which totals do not add up |
| 1.1 From everywhere | A command for Linux, Mac and Windows, packages for JavaScript and Python, Excel, Google Sheets, a web API, and a way in for assistants. This is what the website has today |

The parts on the way to 2.0. They are published together:

<!-- parts -->
| Part | What is in it | Built |
|---|---|---|
| 1.2 | Base maths: time value, returns, statistics, chance, forecasts, working days, taxes without a country | all of it |
| 1.3 | The accounts of one company: books, statements, stock, fixed assets, revenue, provisions, shares | all of it |
| 1.4 | Groups of companies, foreign money, leases, financial instruments, bonds, interest rates over time | all of it |
| 1.5 | Running a business: costs, prices, decisions, budgets, orders, working capital, pay | all of it |
| 1.6 | Projects, more kinds of loans, credit cards, deposits, rent or buy, retirement | 17 of 144 |
| 1.7 | Forecasts, more ways to value a company, more for startups | 24 of 131 |
| 1.8 | Mergers, buyouts, going public, project finance, property, one report for one company | 32 of 167 |
| 1.9 | Life tables, premiums, reserves, pensions, ratios for banks | 10 of 118 |
| 2.0 | A page for every function on the website, a search in everyday words, English and Hindi | not yet |
<!-- /parts -->

Packs with the rules of a country stand on top of this, one country at a time. India is the first: [`packs/india`](packs/india). Its rates stand in [files that anybody can read](packs/india/rules/income-tax/2026-27.csv), one for each law and year, each rate with its official page.

Is something missing that you need? [Tell me](https://github.com/dpraanav558-glitch/blood-finance/issues).

## Who makes this

I'm [Pranav Dhabale](https://pranavdhabale.vercel.app), a research analyst in Mumbai. I like knowing where a number came from. I decide what the library has to do and which rules it follows. AI coding agents write most of the code.

Found a mistake, or missing something? [Open an issue](https://github.com/dpraanav558-glitch/blood-finance/issues). [Apache 2.0 licence](LICENSE).
