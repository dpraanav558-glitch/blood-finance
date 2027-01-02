<p align="center"><img src="docs/banner.svg" width="100%" alt="blood-finance: finance that shows its work. A loan of 10,00,000 at 9% for 12 months costs 87,451.48 a month, and the line above shows how."></p>

A finance library for the language [Blood](https://github.com/anomalyco/blood). It works out loans, savings, returns, bonds and options. It reads a company's numbers, says what it could be worth, shares out a startup, works out income tax and GST in India, and finds the totals in a company report that do not add up. **And it always shows how**, line by line, so you can check every number with a calculator.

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

You don't need Blood for it. All 170 functions work on Linux, Mac and Windows, and every way in asks the same library. So the answers are the same everywhere, with the same working.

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

| You want to know | Ask |
|---|---|
| What do I pay every month? | `emi` |
| How much of it is interest, month by month? | `plan` |
| What do I save when I pay something early? | `prepay` |
| What does the loan really cost, with all fees? | `apr` |
| How much interest between two dates? | `simple_interest` |
| How well did my investment do? | `irr`, `xirr`, `cagr` |
| What is money in the future worth today? | `npv`, `xnpv` |
| When do I have my money back? | `payback` |
| How much value does a machine lose each year? | `straight_line`, `written_down` |
| What do I pay every week, quarter or half-year? | `payment` |
| When is each payment due, and what if I pay early in between? | `due_dates`, `plan_dates`, `prepay_between` |
| What does a late payment cost? | `late_charge` |
| What is a bond or a treasury bill worth, and what does it yield? | `bond_price`, `bond_yield`, `bill_yield` |
| How does a lease stand in the books? | `lease` |
| How is a company doing? | `read_company`, or a single number such as `quick_ratio` |
| Where does its return come from? | `dupont` |
| What does its money cost? | `cost_of_capital` |
| What is it worth, and what does its price expect? | `dcf`, `sensitivity`, `implied_growth`, `peers` |
| How much must I sell to lose nothing? | `break_even` |
| What does my SIP grow to, and what if it rises every year? | `savings_plan`, `rising_savings` |
| How much must I save for a goal, and how long does it take? | `savings_needed`, `payments_to_goal` |
| What does inflation leave of it? | `real_return`, `future_cost`, `todays_money` |
| How long does my money last? | `how_long`, `withdrawal` |
| Was the return worth the risk? | `sharpe`, `sortino`, `volatility`, `market_risk` |
| How deep did it fall? | `drawdown` |
| What do my holdings do together, and what must I trade to get back to my plan? | `portfolio`, `rebalance` |
| What does a funding round leave me, and who gets what in a sale? | `funding_round`, `exit_payout`, `cap_table` |
| How long does our cash last, and is a customer worth what they cost? | `runway`, `lifetime_value`, `value_to_cost` |
| What should an option cost, and what moves its price? | `option_price`, `option_risks`, `implied_volatility` |
| How much income tax do I pay in India, and in which regime is it less? | `income_tax`, `both_regimes`, `land_tax` |
| What is the GST on a bill, and what does my PPF or EPF grow to? | `gst_bill`, `gst_inside`, `ppf_plan`, `epf_month` |
| Do these numbers really add up? | `adds_up` |
| Which totals in a whole company report do not add up? | `check_report` |

All functions, and the names you know from Excel, are in [the guide](docs/guide.md). There are pages of their own for [loans with real dates, bonds and leases](docs/loans-and-bonds.md), [reading a company](docs/companies.md), [what it is worth](docs/worth.md), [saving and inflation](docs/saving.md), [risk and portfolios](docs/risk.md), [startups](docs/startups.md), [options](docs/options.md), [GST and provident funds](docs/india.md), [income tax in India](docs/income-tax.md) and [company reports](docs/reports.md).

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
| **1.1 From everywhere** | A command for Linux, Mac and Windows, packages for JavaScript and Python, Excel, Google Sheets, a web API, and a way in for assistants. **This is what you get today** |

Next, up to 2.0. None of this is in it yet:

| Version | What comes in |
|---|---|
| 1.2 Base maths | Statistics, chance, forecasts, working days, taxes without a country. The Indian part moves into a pack of its own |
| 1.3 Accounts | From the journal to the three statements, stock of goods, fixed assets, revenue, provisions |
| 1.4 Groups, bonds and rates | Group accounts, financial instruments, more kinds of bonds, interest rates over time |
| 1.5 Running a business | Cost of a product, prices, budgets, orders, working capital, pay |
| 1.6 Projects, loans and everyday money | Choosing projects, more kinds of loans, credit cards, deposits, rent or buy, retirement |
| 1.7 Worth of a company | Forecasts, more ways to value a company, more for startups |
| 1.8 Deals | Mergers, buyouts, going public, project finance, property, one report for one company |
| 1.9 Insurance, pensions and banks | Life tables, premiums, reserves, pensions, ratios for banks |
| 2.0 Easy to find | A page for every function, and a search in everyday words |

Packs with the rules of a country stand on top of this, one country at a time. India is the first.

Is something missing that you need? [Tell me](https://github.com/dpraanav558-glitch/blood-finance/issues).

## Who makes this

I'm [Pranav Dhabale](https://pranavdhabale.vercel.app), a research analyst in Mumbai. I like knowing where a number came from. I decide what the library has to do and which rules it follows. AI coding agents write most of the code.

Found a mistake, or missing something? [Open an issue](https://github.com/dpraanav558-glitch/blood-finance/issues). [Apache 2.0 licence](LICENSE).
