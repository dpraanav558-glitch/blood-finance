# The proofs

A claim without a proof doesn't count. This page says for every claim how it is proven, and how you can repeat it on your own computer.

## The claims

| Claim | Proof | Last result |
|---|---|---|
| The numbers agree with published ones | [`published.mjs`](published.mjs) compares with [`published.csv`](published.csv): each line has its source | 1,075 numbers, 546 of them from documents, 0 wrong |
| Each printed step gives what stands behind it | [`steps.mjs`](steps.mjs) types the printed formulas into a calculator of its own, with the printed digits only | 10,999 results with 45,487 lines, 0 wrong; 1,330,890 more results with 121 other sets, 0 wrong |
| The list of rates of return is right and complete, or the answer is "not certain" | [`rates.mjs`](rates.mjs) counts the rates with Sturm's theorem on whole numbers | 4,252 lists of amounts, 0 wrong; 548 more, most of them absurd on purpose, were "not certain". 1,371,151 more with 322 other sets, 0 wrong |
| Payments are rounded right, plans end at 0, an early payment never costs more | [`loans.mjs`](loans.mjs) works with exact fractions and whole paise | 9,394 loans and plans, 0 wrong |
| Days are counted by the rule that you name | [`days.mjs`](days.mjs) has the seven rules written a second time | 101,520 cases, 0 wrong |
| Depreciation ends at the residual value, and a sum is judged as XBRL Calculations 1.1 does | [`sums.mjs`](sums.mjs) | 52,000 schedules and sums, 0 wrong |
| Payments for every period, plans with dates and early payments between due dates are right | [`plans.mjs`](plans.mjs) works with exact fractions, and with the days of the seven rules | 26,375 cases, 0 wrong |
| Prices, yields and the risk of bonds and bills are right, and agree with published auctions | [`bonds.mjs`](bonds.mjs) discounts every payment on its own with 50 decimals | 13,133 cases, 32 of them published, 0 wrong |
| Leases and their changes follow IFRS 16, and both tables end at 0 | [`leases.mjs`](leases.mjs) works with exact fractions, and starts with the examples of the standard | 4,431 cases, 0 wrong |
| Late fees are right, and amounts have the decimals of their currency | [`late.mjs`](late.mjs) works with exact fractions and the list of ISO 4217 | 27,092 cases, 0 wrong |
| The ratios, DuPont, shares in the middle of a year and the reading of a whole company are right | [`company.mjs`](company.mjs) works with exact fractions | 10,024 cases, 0 wrong; 1,012,424 more with 101 other sets of random cases, 0 wrong |
| Cost of capital, discounted cash flows, dividends, the sensitivity table, peers and break-even are right | [`worth.mjs`](worth.mjs) works with exact fractions, and with 60 decimals for the middle of a year | 4,602 cases, 0 wrong; 2,029,482 more with 441 other sets, 0 wrong |
| Savings plans, goals, inflation and taking money out are right | [`saving.mjs`](saving.mjs) works with fractions, and walks period by period where time is asked for | 3,798 cases, 0 wrong; 760,787 more with 200 other sets, 0 wrong |
| Volatility, Sharpe, beta, drawdown, portfolios and rebalancing are right | [`risk.mjs`](risk.mjs) works with exact fractions, and takes only the roots with 80 decimals | 4,692 cases, 0 wrong; 939,084 more with 200 other sets, 0 wrong |
| Cap tables, rounds with SAFEs and notes, dilution, the money of a sale, runway and the measures of customers are right | [`startups.mjs`](startups.mjs) works with exact fractions, and finds the shares of a round and what a share gets in a sale in its own way | 5,246 cases, 0 wrong; 1,049,200 more with 200 other sets, 0 wrong |
| e^x, ln, the normal distribution, prices of options, their risks, implied volatility, parity and trees are right | [`options.mjs`](options.mjs) works with whole numbers of 60 decimals, checked against known digits | 3,912 cases, 0 wrong; 781,291 more with 200 other sets, 0 wrong |
| GST, provident funds and the Public Provident Fund of India are right | [`india.mjs`](india.mjs) works with exact fractions, month by month | 3,012 cases, 0 wrong; 602,400 more with 200 other sets, 0 wrong |
| Income tax of India for 2026-27 in both regimes, slabs and gains are right | [`tax.mjs`](tax.mjs) works with exact fractions, and starts from the Finance Act 2026 | 4,630 cases, 0 wrong; 924,098 more with 200 other sets, 0 wrong |
| A company report in XBRL is read as XBRL 2.1 says, and every sum is judged as Calculations 1.1 does with rounding to the nearest | [`report.mjs`](report.mjs) writes random reports, and knows the right answer before it writes them | 2,744 cases, 0 wrong; 164,854 more with 60 other sets, 0 wrong |
| On real filings the same sums do not add up as in Arelle, an open XBRL processor that regulators use too | [`../check/reports.py`](../check/reports.py), run every day with the real taxonomies | 52 filings, 7,148 sums, 0 differences |
| Broken input gives a reason and never a crash | [`broken.mjs`](broken.mjs) | 61,221 requests, 0 crashes; 1,836,630 more with 30 other sets, 0 crashes |
| Everyday functions agree with a second calculation in another language | [`../check/compare.mjs`](../check/compare.mjs), run with every change | 9,000 cases, 0 different |
| Every way in gives the answer of the library: the command, JavaScript, Python, the spreadsheets, the web | [`../tool/compare.mjs`](../tool/compare.mjs) gives the same random inputs to the library and to the core of all of them. Each package then runs the example of every function in [its own test](../docs/connect.md) | 169 functions, 16,900 cases, 0 different |
| The README shows what the library really prints | [`../check/readme.mjs`](../check/readme.mjs), run with every change | 0 wrong lines |

The [runs on GitHub](https://github.com/dpraanav558-glitch/blood-finance/actions) repeat all of this with every change. GitHub deletes its logs after some time, so **[what every run found](records/README.md) is kept here**, also when it was a fault.

**Can these tests see a fault at all?** Add `--spoil`, and a script changes every 50th reply of the library a little before it compares. It must then find all of these, and it does. GitHub checks that too.

## The proofs of version 2.0, so far

Each of these was written from the descriptions of the functions alone, by somebody who never saw the code. They use [`kit.mjs`](kit.mjs), which also types every printed formula into a calculator.

| What is right | How the script knows it | Last result |
|---|---|---|
| Averages, percentiles, spread, ranks and outliers | [`statistics.mjs`](statistics.mjs) sorts nothing, but counts how many numbers lie below each one | 6,024 cases, 0 wrong |
| Lines through points, trends, smoothing, seasons and forecasts | [`forecasts.mjs`](forecasts.mjs) solves the equations of least squares with exact fractions | 4,262 cases, 0 wrong |
| Distributions, expected values, Bayes, and sample sizes | [`chance.mjs`](chance.mjs) has the distributions as finite sums and areas with about 75 digits | 5,449 cases, 0 wrong |
| Tests of averages, spreads, tables and ranks | [`testing.mjs`](testing.mjs) works out every p-value from its definition | 2,866 cases, 0 wrong |
| Random numbers, simulation, goal seek, matrices, and amounts in words | [`tools.mjs`](tools.mjs) has the random generator written a second time | 4,412 cases, 0 wrong |
| Time value of money | [`value.mjs`](value.mjs) discounts each payment on its own; no formula of an annuity is used | 3,489 cases, 0 wrong |
| Returns, price and cost, percentages | [`gains.mjs`](gains.mjs) puts the return back: the start with it must give the end | 2,871 cases, 0 wrong |
| Working days, months, and coupon dates | [`calendar.mjs`](calendar.mjs) walks through a calendar day by day | 2,314 cases, 0 wrong |
| Taxes without any country | [`taxes.mjs`](taxes.mjs) works the tax out twice, as the law has it and as the most that may be paid | 2,797 cases, 0 wrong |
| Entries, ledgers, closing, corrections and balances | [`books.mjs`](books.mjs) posts every entry in books of its own | 5,251 cases, 0 wrong |
| Partners, branches, consignments and bills | [`partners.mjs`](partners.mjs) shares out with exact fractions | 4,208 cases, 0 wrong |
| Financial statements of a company, a trader and a town | [`statements.mjs`](statements.mjs) runs a small company for two years in a journal | 3,980 cases, 0 wrong |
| The stock of goods and its cost | [`stock.mjs`](stock.mjs) has a queue of single pieces, each with its own price | 4,424 cases, 0 wrong |
| Fixed and intangible assets (IAS 16, 20, 23, 36, 38, 40, 41, IFRS 5) | [`assets.mjs`](assets.mjs) follows the text of the standards with exact fractions | 5,465 cases, 0 wrong |
| Revenue from contracts, deferred tax and provisions (IFRS 15, IAS 12, IAS 37) | [`revenue.mjs`](revenue.mjs) works out everything earned until each date from nothing | 3,291 cases, 0 wrong |
| Shares and debentures in the books (IAS 32, IAS 33, IFRS 2) | [`equity.mjs`](equity.mjs) writes every event as entries that must come to 0 | 2,483 cases, 0 wrong |
| Groups of companies (IFRS 3, 10, 11, IAS 28) | [`groups.mjs`](groups.mjs) ties every balance sheet together | 4,189 cases, 0 wrong |
| Foreign money, high inflation, leases and financial instruments (IAS 21, 29, IFRS 9, 16) | [`instruments.mjs`](instruments.mjs) walks every schedule to its end | 3,922 cases, 0 wrong |
| Other kinds of bonds, their risk, and their value in the books | [`bonds_more.mjs`](bonds_more.mjs) counts every part of a year day by day | 5,488 cases, 0 wrong |
| Curves, swaps, caps, matching of money and debts, options on currencies | [`curves_over_time.mjs`](curves_over_time.mjs) has the curve as a function, and prices its own bonds back | 3,726 cases, 0 wrong |
| The cost of a product | [`costing.mjs`](costing.mjs) shares out every unit and every amount once | 5,854 cases, 0 wrong |
| Costs, profit and decisions | [`decisions.mjs`](decisions.mjs) works out the whole business once for each choice | 7,412 cases, 0 wrong |
| Standards, budgets and divisions | [`budgets.mjs`](budgets.mjs) works out the cost at every stage between the plan and the result | 5,702 cases, 0 wrong |
| Order quantities, working capital, pay and leave | [`buying_and_pay.mjs`](buying_and_pay.mjs) tries the quantities beside the answer | 7,180 cases, 0 wrong |
| Demand, market share and the best price | [`market.mjs`](market.mjs) tries the amounts around the best one | 2,967 cases, 0 wrong |
| Plans of making, parts, upkeep and places | [`making.mjs`](making.mjs) simulates stock, orders and waiting times period by period | 3,942 cases, 0 wrong |
| Discounts, bills, commissions and partners | [`selling.mjs`](selling.mjs) takes one step after the other with exact fractions | 3,014 cases, 0 wrong |

They ask the core that all ways in share, and not the library itself:

```sh
blood build tool.exports --target wasm32-unknown-unknown --emit cdylib --dev -o tool/finance.wasm
node proof/books.mjs            # one proof
node proof/books.mjs 7          # with other random cases
node proof/books.mjs --spoil    # can it see a fault at all?
```

The published numbers in these proofs (Microsoft's examples, and examples of standards and textbooks) were written down from memory and are not yet looked up again at their source.

## Repeat it

You need [Blood](https://github.com/anomalyco/blood) 0.0.30, clang with `wasm-ld`, and Node 20 or newer.

```sh
blood build proof.run --target wasm32-unknown-unknown --emit cdylib --release -o proof/library.wasm
node proof/published.mjs
node proof/steps.mjs
node proof/rates.mjs
node proof/loans.mjs
node proof/days.mjs
node proof/sums.mjs
node proof/plans.mjs
node proof/bonds.mjs
node proof/leases.mjs
node proof/late.mjs
node proof/company.mjs
node proof/worth.mjs
node proof/saving.mjs
node proof/risk.mjs
node proof/startups.mjs
node proof/options.mjs
node proof/india.mjs
node proof/tax.mjs
node proof/report.mjs
node proof/broken.mjs
```

Each one takes less than half a minute. Every day GitHub also runs all of them with new random cases.

A number behind a command, such as `node proof/rates.mjs 7`, gives you other random cases.

## How the proofs of version 0.2 work

**Plans** ([`plans.mjs`](plans.mjs)). A payment is one exact fraction, for every period from a week to a year, at the end or at the beginning, with or without a last large part. Due dates are always counted from the first one. A plan is worked out row by row, and every row and all sums are compared. An early payment cuts a period in two, and both parts together always have the days of the whole period.

**Bonds** ([`bonds.mjs`](bonds.mjs)). First come the published numbers: auctions of the Reserve Bank of India and of the US Treasury, and examples of Microsoft and MathWorks. Then random bonds follow. The price only falls when the yield rises. So a yield is right when the price a hair below it is too high and the price a hair above it is too low. Duration and convexity come from the derivatives of the price.

**Leases** ([`leases.mjs`](leases.mjs)). Examples 13, 14A, 16 and 19 of IFRS 16 come first. The standard takes some differences between numbers that are rounded already, so one unit is allowed in those cells, and the script names them. Then random leases follow, with changes, and with changes of changed leases. All rows, the years and the printed table are compared.

**Late fees and currencies** ([`late.mjs`](late.mjs)). Interest, charge and tax are three fractions, each rounded once, and the least charge does not count when no day is late. The numbers that Axis Bank prints come first. For amounts, the script has its own list of decimals for 67 currencies and groups the digits itself.

## How the proofs of versions 0.3 and 0.4 work

**Companies** ([`company.mjs`](company.mjs)). Every ratio is written a second time as one fraction, from its definition alone. Each gets more than 200 random cases, with small and large amounts, decimals and losses, and every refusal on its own. A whole company is read for both years: every number, every empty place, the order and the names, and the printed table. Returns above 100,000% are the one exception: the line that multiplies the parts of DuPont may show fewer decimals then, each of them right, or the result is refused for lack of digits.

**Worth** ([`worth.mjs`](worth.mjs)). The years of a discounted cash flow are added as one fraction. A flow in the middle of its year is the flow at the end times the root of the yearly growth, so only this root is taken with 60 decimals. The value per share must be exact in all seven ways of rounding, and cases that end in exactly one half are built on purpose. Every cell of a sensitivity table is worked out on its own.

Both scripts also type every printed formula into [`calculator.mjs`](calculator.mjs). It must give the printed number within one unit of the last place. A line with more than six places is an input of a later line, and there 1 in 10^11 of the number is enough. Formulas in words are counted by name and listed.

**What they found.** Both scripts were written from the specification alone, by somebody who had not seen the library. At first about 40 of 10,000 company cases and 65 of 4,600 cases about worth differed, all of them far outside of real life, such as a profit of 3 trillion on an equity of 0.84. Some lines had not enough digits to come out again, and a ratio of almost nothing was printed as 0. All of it is repaired.

## How the proofs of version 0.5 work

**Saving** ([`saving.mjs`](saving.mjs)). What payments grow to is one fraction. How many payments a goal takes and how long money lasts are not worked out with a formula, but walked payment by payment, as the words say. Then the functions have to agree with each other: the payment of `savings_needed` must reach the goal in `savings_plan`, and one paisa less must not; `how_long` of a `withdrawal` must give back its count; and a payment that never rises must be the plain plan.

**Risk and portfolios** ([`risk.mjs`](risk.mjs)). Averages, sums of squares and products are exact fractions. The variance of a portfolio is added up over every pair of holdings. In a rebalancing all trades together must be the new money, to the last digit.

**Other programs.** 65,522 random cases were compared with numpy, scipy and numpy-financial: savings, goals, withdrawals, volatility, Sharpe, Sortino, correlation, beta, alpha, drawdown, portfolios and the mix with the least risk. No case differs. The same was done with two other sets of cases.

**What they found.** Both scripts were again written from the specification alone. No result for ordinary numbers was wrong, and these faults far outside of them are repaired: a fund that went from 144 to 127 and back to 144 showed a loss in the 26th decimal and not 0; a beta of exactly 0 was printed as 0.0000000000000002; a loss of 99.99999999999999% was called -100%; and the line "saved by spreading" had too few digits when almost nothing was saved.

**An older fault in the rates of return** came out on the way. A rate such as 5.123456783% was shown as 5.12345678% and still called exact. And when a rate lies between two roundings by less than its 20th digit, eight decimals cannot say on which side it is. Both get a ninth decimal now, and [`rates.mjs`](rates.mjs) builds 400 such cases on purpose in every run. For a loss of 99.999999998% a year the printed check line gave 0.26 on a calculator and not 0.00. It now grows the amounts to the last day, and comes out.

## How the proofs of version 0.6 work

**Startups** ([`startups.mjs`](startups.mjs)). Everything is an exact fraction. In a round of funding the shares that SAFEs and notes turn into depend on the price, and the price depends on these shares. The script does not solve this step by step as the library does. It collects every number of shares at which another price starts to count, or at which the pool stops being large enough, and takes the first stretch between two of them where the shares fit. So its answer is the smallest one. In a sale, what one common share gets is closed in on by halving until the straight equation at that place gives the amount exactly. Runway is walked month by month with whole numbers that are never cut. Then the functions have to agree with each other: a SAFE with a cap after the money has its amount by the cap, all payouts are the sale to the last digit, a larger sale gives nobody less, and the money that a runway says is missing is just enough.

**Options** ([`options.mjs`](options.mjs)). e^x, ln and the normal distribution are series with 100 decimals in [`calculator.mjs`](calculator.mjs). They are compared with known digits first, and the tails of the normal distribution also with a continued fraction. The risks of an option are compared with the slopes of the price. The volatility is found by halving, and a tree is worked out node by node. Then calls, puts and parity have to fit, the volatility of a price has to come back, and a tree of 500 steps has to come near the formula. The calculator now also reads `ln(...)`, `e^(...)` and `N(...)`.

**QuantLib.** 20,000 random options were also priced with [QuantLib](https://www.quantlib.org): price, delta, gamma, vega, theta and rho. The largest difference is 4 parts in 10,000,000,000,000 of the share price, which is what its numbers of 16 digits leave.

**What they found.** Both scripts were written from the specification alone, by somebody who had not seen the library. No amount was wrong. In a sale that ends exactly on a border, where an investor gets the same in two ways, the amount was right and its reason was named wrongly: a class exactly at its cap was called "both". And a price of an option with 15 decimals was rounded twice, so its last decimal could be one off, or the price was refused. All of it is repaired.

## How the proofs of version 0.7 work

**GST and provident funds** ([`india.mjs`](india.mjs)). Every tax is a fraction, rounded once in the way that is named. A price with the tax in it is taken apart first, and taken apart again it must give the price without the tax. A year of a provident fund is walked month by month, and in the Public Provident Fund a deposit counts for its own month only up to the 5th. A plan of several years must be the same as its years one by one. Cases crowd around the wage limit, the change of 17 September 2026, and the limits of 500 and 1,50,000 a year.

**Income tax** ([`tax.mjs`](tax.mjs)). The rules are written a second time: rounding to 10, the slabs, the free amount that a resident takes off gains, the rebate, the surcharge, marginal relief and the cess. For marginal relief the whole tax is worked out again at exactly 50 lakh, 1, 2 or 5 crore. Cases crowd around every limit, 1 and 10 rupees beside it, with salary, dividends and gains mixed.

More income must not leave less after tax, apart from the cess and the rounding. The law has two places where it does, and the check leaves them out:

- In the old regime the rebate ends at 5,00,000, with no relief above it.
- The surcharge of 25% looks at the income without gains and dividends, but marginal relief looks at the total. With 10,00,000 of gains beside them, 10 rupees more salary above 2,00,00,000 cost more than 5 lakh.

Both scripts were written from the specification and the official pages alone, by somebody who had not seen the library. Later the lines of the working that the library shows beyond the specification were added, each with a value that the script works out itself.

**What they found.** Every tax agreed to the rupee. Two lines on the way, the surcharge and the cost of land with its index, were cut after 6 decimals, so later decimals were not right. They are kept whole now. One fault was in the script and not in the library: it did not take 28% as a rate of GST, and 28% was the law for tobacco until 1 February 2026.

**Which rule was seen on which official page** (2 January 2027):

| Rule | Where it was seen |
|---|---|
| Slabs of the old regime, by age | [Finance Act 2026](https://egazette.gov.in/WriteReadData/2026/271439.pdf), First Schedule |
| Surcharge 10, 15, 25 and 37%, at most 15% on gains and dividends, and marginal relief on tax and surcharge together | [Finance Act 2026](https://egazette.gov.in/WriteReadData/2026/271439.pdf), section 3 and First Schedule |
| Worked examples with surcharge, relief, cess, and rounding to 10 (section 516) | [questions and answers of the department](https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-computation-of-tax) |
| Rebate of 12,500 and 60,000, and the relief above 12,00,000 | [section 156](https://www.incometaxindia.gov.in/w/section-156-84) |
| Rates on gains, the free amount against gains, the choice for land, the cost of shares of 31 January 2018 | [pages](https://www.incometaxindia.gov.in/w/tax-on-long-term-capital-gains%E2%80%8B) [of the department](https://www.incometaxindia.gov.in/documents/d/guest/15-ltcg-pdf-1), in the numbering of the Act of 1961 |
| No rebate against the tax on the gains of section 198 (its subsection 7) | [section 198](https://www.incometaxindia.gov.in/w/section-198-78) |
| 20% on short-term gains of section 196 | [section 196](https://www.incometaxindia.gov.in/w/section-196-78) |
| Standard deduction of 75,000 and 50,000 | [section 19](https://www.incometaxindia.gov.in/w/section-19-206) |
| Wage limit 25,000 from 17 September 2026, 12% and 12%, 8.33% to the pension | [press release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2311548&reg=48&lang=2) |
| Each contribution to the nearest rupee, interest of a provident fund | [provident fund scheme](https://egazette.gov.in/WriteReadData/2026/273957.pdf) and [pension scheme](https://egazette.gov.in/WriteReadData/2026/273951.pdf) of 2026 |
| 500 to 1,50,000 a year in steps of 50, the 5th day of the month, 15 years | [rules of the Public Provident Fund](https://www.nsiindia.gov.in/writereaddata/SchemeRules/PublicProvidentFundSchemeRule.pdf) |

**Not confirmed** on an official page by these proofs. The scripts follow the specification there:

- The text of sections 197, 202 and 516 of the Income-tax Act 2025. So the slabs of the new regime were not read in the law itself.
- The rates of GST since 22 September 2025, the halves for centre and state, and the rounding of section 170.
- The rates of interest of 8.25% and 7.1% that are in force today, and that the interest of the Public Provident Fund is rounded to the rupee: its rules do not say it.
- The start of the limit of 15,000 on 1 September 2014.
- No published example with amounts was found for GST, for contributions to a provident fund, or for a year of the Public Provident Fund.

## How the proofs of version 1.0 work

**Company reports** ([`report.mjs`](report.mjs)). The script first decides what is true: which contexts, units, numbers and links there are. From that it works out every sum with whole numbers. Only then it writes the XML, each time in another way: equal contexts under other ids, other prefixes, dimensions in another order, dates with and without a time, CDATA, entities, comments, tuples, unknown elements, and links that are split in two, doubled or taken back. So a reader that stumbles over any of these gives another answer. Many totals are built to fit exactly, to touch the edge of what rounding allows, or to miss it by the smallest step. Every field of the JSON is compared, the counts, the words, the notes and the working of single sums, also with sums of your own. Of the text the script checks that it says what it has to say, not how it is laid out. Broken files must be refused, and a report of 10 MB must be done in less than 8 seconds.

**Arelle** ([`reports.py`](../check/reports.py)). [Arelle](https://arelle.org) and the library read the same real filing, and the script compares which sums were judged and which do not add up. The filings are not part of this repository. They come from [edgartools](https://github.com/dgunning/edgartools/tree/ceae06429f6f0102ef0803281443da4c29cac75d), and the script says from which folders. Without a network the script makes small stand-in taxonomies from the names in a filing, so that Arelle's own calculation code runs on the real numbers and links.

```sh
pip install arelle-release==2.49.0
python check/reports.py FOLDER...            # stand-in taxonomies
python check/reports.py --real FOLDER...     # the real ones, from the network
```

**What they found.** On the real filings no verdict differs from Arelle. In the random reports everything that differed was a rule of the script that was too strict, such as the order of two sums for the same time. One thing comes from the XML reader of Blood: a broken sign such as `&#x;` is not refused, but left as it is written. In a number it makes the number unreadable, and then the sum is not judged.

**Where the library and Arelle may differ.** These files do not occur among the filings:

- A number that is no number, such as `n/a`: the library says which sum it could not judge. For Arelle the file is not valid, and it leaves the number out.
- A number with an exponent, such as `1.5e3`: the library reads it. A decimal number of XML has no exponent, and Arelle does not take it.
- `precision="0"`: the library does not judge the sum. Arelle takes the number as exact.
- A total that is its own part: the library ignores this arc and says so. Arelle counts it.
- Names are matched by the prefix that a filing uses, and not by the schema of the taxonomy.

## Why "exactly one rate" is a proof and not a guess

Trying rates until one fits finds some rate, or none. The search in [`rates.blood`](../finance/base/rates.blood) works in another way:

1. **Discounting** turns the amounts into a sum of powers. A rate of return is a place where this sum is 0.
2. **Between two turning points** the sum only rises or only falls, so there is one rate at most. The signs at both ends say whether there is one.
3. **The turning points** are again places where a sum of powers is 0, but one with fewer changes of sign. So the search calls itself, and it ends when no change of sign is left. This is the proof of Descartes' rule of signs, used as a recipe.
4. **A shorter way** settles most real cases: when money is out before every single amount at the rate that was found, a higher rate makes each balance worse and a lower one makes it better. So the end can be 0 only once.
5. **28 digits are not all digits.** A rate counts only when the sign is certain a hair below it and a hair above it. A double rate counts only when it uses up all changes of sign, because there can never be more rates than those. In every other case the answer is "not certain".

## What the attacks before the first release found

Testers sent more than 700,000 requests to break the library. Normal loans, interest and day counts were right from the start. These were the worst faults, and each has a test now:

| Fault | Example | Test |
|---|---|---|
| "Never paid back" when the money was back exactly at the end of a year | 200 out, 212 back after a year, at 6% | `returns_tests.blood` |
| A loss that was called "saved" | An early payment on a loan where more than the EMI is paid | `loans_tests.blood` |
| The program stopped | An early payment when the last payment was the largest; a plan for four billion months | `loans_tests.blood` |
| "Exactly one rate" where there were two | 10% and 10.0000000001% | `returns_tests.blood` |
| 12,080 "always up" became 12,081 | A payment that is exact, but arrived with noise in its 28th digit | `loans_tests.blood` |
| A line that seemed to contradict the next one | 7,713.615, and below it "half up: 7,713.61" | `loans_tests.blood` |
| Wrong digits for deep losses | A million after 40 years at -50% a year | `returns_tests.blood` |

## What is not proven

- Excel itself was not run. Its published examples are in the list, no more.
- The text of the 2006 ISDA definitions was not available. The day rules follow the tables of other libraries, which name it as their source.
- No bank has compared its own plans with these.
- For amounts on dates the number of rates is not counted with Sturm's theorem, because the powers go into the thousands. There the rates themselves are checked, and the count by walking along the line in small steps (`../check/compare.mjs`).
- For an early payment between two due dates no published example with numbers was found. The proof follows the rule that the library names: the whole debt for the days before, and what is left for the days after.
- Two of the five Indian auctions were seen only as an extract of a search, and the page of the five US notes and nine US bills of December 2026 is not linked. The numbers fit to the last printed digit; one note needs its accrued interest rounded to six places first.
- For leases, less space or a shorter time (examples 17 and 18) is refused and not worked out.
- The limits of 64 MB and 2,000,000 numbers for a company report were not run up against.
- A stand-in taxonomy knows nothing about types beyond numbers and dates. Only the run on GitHub uses the real ones.
- Nobody outside has read the code yet. If you do and find something, please [open an issue](https://github.com/dpraanav558-glitch/blood-finance/issues).

## The requests

The scripts call the library with one line of text: `STYLE|kind|arguments`. The style is `P` for 1000000, `I` for 10,00,000 and `W` for 1,000,000. Rounding is a word such as `2h`: the places, and a letter (`e` half to even, `h` half away from 0, `z` half to 0, `t` cut off, `a` away from 0, `c` up, `f` down).

```sh
node proof/lab.mjs "I|emi|1000000|9|12|2h"
node proof/lab.mjs "P|irr|-5 10.5 1 -8 1"
node proof/lab.mjs "P|xirr|-10000@2024-01-01 9000@2025-01-01"
```

These came with version 0.2:

| Request | What it gives |
|---|---|
| `every\|every` | how many of these periods a year has |
| `payment\|loan\|percent\|every\|count\|when\|last\|rounding` | a payment for any period; `last` is a large last part, or 0 |
| `due_dates\|first\|every\|count\|day` | the due dates |
| `broken_interest\|loan\|percent\|from\|to\|rule\|rounding\|maturity` | interest for the days before the first normal period |
| `plan_dates\|loan\|percent\|payment\|TERMS\|rounding\|places\|most rows` | a plan with dates |
| `plan_dates_early\|loan\|percent\|payment\|TERMS\|amount@date\|rounding\|places\|most rows` | the same with one early payment |
| `plan_dates_explain\|loan\|percent\|payment\|TERMS\|rounding\|number\|amount@date` | one payment of the plan, with its steps |
| `prepay_between\|owed\|percent\|last due\|on\|next due\|extra\|rule\|rounding\|maturity` | the interest at the next due date after an early payment |
| `close_on\|owed\|percent\|last due\|on\|rule\|rounding\|maturity` | what closes the loan |
| `late_charge\|overdue\|loan percent\|from\|to\|penal percent\|least\|most\|tax percent\|rule\|rounding\|maturity` | interest, charge and tax |
| `accrued_interest\|BOND\|settle` | accrued interest for a face value of 100, like everything about bonds |
| `bond_price\|BOND\|settle\|yield\|rounding` `bond_yield\|BOND\|settle\|price` | price and yield |
| `bond_risk\|BOND\|settle\|yield` | duration, modified duration, convexity, and the price of 0.01 points |
| `current_yield\|coupon\|price` | coupon by price |
| `bill_yield\|price\|days` `bill_price\|yield\|days\|rounding` | bills in India |
| `bill_discount\|price\|days` `bill_price_from_discount\|discount\|days\|rounding` | bills in the United States |
| `lease\|LEASE\|places` | a lease with its tables |
| `lease_change\|LEASE\|after\|payments\|change\|asset periods\|places` | the same after a change; four more arguments before `places` change it again |
| `rounded_for\|code` | the decimals of a currency |
| `amount\|number\|code` `rounded_amount\|number\|code` | an amount with its currency |

Version 0.3 added one request for each function of the ratios, with the name of the function and its arguments in order, such as `gross_margin\|revenue\|cost`, and these:

| Request | What it gives |
|---|---|
| `weighted_shares\|at start\|CHANGES\|first day\|last day` | the shares on average over a year |
| `dupont\|profit\|revenue\|HELD assets\|HELD equity` | return on equity in three parts |
| `dupont_five\|profit\|before tax\|operating profit\|revenue\|HELD assets\|HELD equity` | the same in five parts |
| `read_company\|name\|YEAR before\|YEAR now\|days` | all readings of a company |
| `explain_company\|name\|YEAR before\|YEAR now\|days\|reading` | the steps of one reading |

These came with version 0.4:

| Request | What it gives |
|---|---|
| `cost_of_equity\|risk free\|beta\|premium\|extra` | the cost of equity |
| `unlevered_beta\|beta\|debt\|equity\|tax percent` `relevered_beta\|...` | a beta without the debt, and with it again |
| `cost_of_capital\|equity\|cost of equity\|debt\|cost of debt\|tax percent` | the weighted cost of capital |
| `free_cash_flow\|operating profit\|tax percent\|depreciation\|capital spending\|more working capital` | the free cash flow |
| `dcf\|flows\|percent\|ENDING\|TIMING\|CLAIMS\|rounding` | the value of a company and of a share |
| `implied_growth\|flows\|percent\|enterprise value\|TIMING` | the growth that a price expects |
| `sensitivity\|flows\|rates\|ENDING\|endings\|TIMING\|CLAIMS\|rounding` | a table of values per share |
| `dividend_value\|next dividend\|cost percent\|growth\|rounding` `dividend_stages\|dividends\|...` | the value of a share from its dividends |
| `return_in_price\|price\|next dividend\|growth` | the return that a price promises |
| `peers\|what\|name=worth=metric;...\|metric` | the worth by the multiples of others |
| `break_even\|fixed\|price\|variable\|profit` | the units that cover the costs |
| `safety_margin\|sales\|break-even sales` `operating_leverage\|units\|price\|variable\|fixed` | how far from a loss |

These came with version 0.5:

| Request | What it gives |
|---|---|
| `savings_plan\|start\|payment\|percent\|every\|count\|when\|split\|rounding` | what regular payments grow to |
| `rising_savings\|start\|payment\|rise\|percent\|every\|years\|when\|split\|rounding\|places` | the same with a payment that rises once a year |
| `savings_needed\|goal\|start\|percent\|every\|count\|when\|split\|rounding` | the payment that reaches a goal |
| `payments_to_goal\|goal\|start\|payment\|percent\|every\|when\|split` | how many payments it takes |
| `real_return\|percent\|inflation` `future_cost\|amount\|inflation\|years\|rounding` `todays_money\|...` | what inflation does |
| `withdrawal\|amount\|percent\|every\|count\|when\|split\|left\|rounding` | the equal amount that can be taken out |
| `how_long\|amount\|withdrawal\|percent\|every\|when\|split\|rounding` | how long money lasts |
| `returns_of\|prices` `average_return\|returns` `yearly_return\|returns\|a year` | returns |
| `volatility\|returns\|a year\|spread` `downside_risk\|returns\|target\|a year` | how much they move; `spread` is `sample` or `population` |
| `sharpe\|returns\|risk free\|a year\|split\|spread` `sortino\|returns\|risk free\|a year\|split` | the return for the risk |
| `correlation\|returns\|returns` `tracking_error\|returns\|returns\|a year\|spread` | two lists |
| `market_risk\|returns\|market\|risk free\|a year\|split` | beta and alpha |
| `time_weighted\|100>110 150>140` `drawdown\|values` | growth without the payments in between, and the deepest fall |
| `portfolio\|name=amount=percent=volatility;...\|1 0.2;0.2 1` `least_risk\|volatility\|volatility\|correlation` `concentration\|amounts` | holdings together |
| `rebalance\|name;name\|amounts\|targets\|new money\|rounding` | what to buy and to sell |

These came with version 0.6:

| Request | What it gives |
|---|---|
| `cap_table\|HOLDERS` | who has how much of a company |
| `funding_round\|HOLDERS\|CONVERTIBLES\|pre-money\|investment\|investor\|POOL\|rounding` | a round of funding; the rounding is for shares |
| `diluted_share\|percent\|sold percents` | what is left of a share after several rounds |
| `exit_payout\|amount\|HOLDERS\|PREFERRED\|rounding` | who gets what when the company is sold |
| `runway\|cash\|income\|costs\|income growth\|cost growth\|rounding` | how long the money lasts |
| `burn_multiple\|burned\|new yearly revenue` `acquisition_cost\|spent\|customers\|rounding` | what growth costs |
| `lifetime_value\|revenue\|margin\|churn\|rounding` `value_to_cost\|lifetime value\|cost` `cost_back\|cost\|revenue\|margin` | what a customer is worth |
| `revenue_kept\|start\|more\|less\|lost` `monthly_growth\|before\|now\|months` `rule_of_40\|growth\|margin` | how the revenue moves |
| `option_price\|kind\|spot\|strike\|years\|percent\|dividend\|volatility\|rounding` | the price of a call or a put |
| `option_risks\|kind\|spot\|strike\|years\|percent\|dividend\|volatility` | delta, gamma, vega, theta and rho |
| `implied_volatility\|kind\|spot\|strike\|years\|price\|percent\|dividend` | the volatility that a price speaks of |
| `parity\|call\|put\|spot\|strike\|years\|percent\|dividend` | whether a call and a put fit together |
| `option_tree\|kind\|spot\|strike\|years\|percent\|dividend\|volatility\|early\|steps\|rounding` | the tree, with or without early use |
| `at_the_end\|kind\|strike\|paid\|later` | the profit on the last day |
| `exp\|x` `ln\|x` `normal\|x` `continuous_rate\|percent` | the functions behind them |

- **HOLDERS** are `Founder=8000000;Team=2000000`.
- **CONVERTIBLES** are `name=amount=cap=discount=basis;...`, the basis `post` or `pre`, the cap empty when there is none; nothing at all when there are none.
- **POOL** is `name=percent`, or nothing.
- **PREFERRED** are `name=shares=invested=times=kind;...`, the kind `plain`, `participating` or `capped:3`.

- **HELD** is one amount, `2400`, as it stands at the end of the year, or `2000>2400`, the start and the end, for the average.
- **YEAR** is 15 numbers with blanks between them: revenue, cost of sales, operating profit, depreciation, interest, profit, assets, current assets, inventory, receivables, cash, current liabilities, payables, debt, equity.
- **CHANGES** are `800@2026-05-31 -250@2026-12-01`, or nothing.
- **ENDING** is `growth 3`, `multiple 8 1200` or `nothing`. **TIMING** is `end` or `mid`. **CLAIMS** are debt, cash, what others get and the number of shares, with blanks.

The words in capitals stand for several values:

- **TERMS**, with blanks between them: day of the payout, first due date, `week` to `year`, `same` or `last` day, interest by `period` or `days`, day rule, extra days `apart`, `first` or `loan`, number of payments or `paid`, and the maturity for the rule `isda`.
- **BOND**: `indian maturity coupon day accrued`, `treasury maturity coupon day part accrued`, or `own maturity coupon every day days part accrued`. `days` is `euro`, `bond` or `actual`, `part` is `compound`, `end` or `simple`, and `accrued` is a rounding or `unrounded`.
- **LEASE**, eight arguments: `payments|percent|every|when|split|first day|asset periods|rounding`. `when` is `end` or `beginning`, `split` is `divided` or `root`, and the first day has four amounts: paid before, incentives, costs, restoring.
- **change** is `longer 6`, `payment 7` (the number is the new rate) or `index`.

```sh
node proof/lab.mjs "I|payment|1000000|9|quarter|8|beginning|200000|2h"
node proof/lab.mjs "I|bond_yield|indian 2035-05-05 6.33 same unrounded|2025-06-30|100.19"
```

These came with version 0.7. A place is `same` or `other` (state), a regime `new` or `old`, an age `under60`, `from60` or `from80`:

| Request | What it gives |
|---|---|
| `gst\|value\|percent\|place\|rounding` `gst_inside\|total\|percent\|place\|rounding` | GST on a value, or inside a price |
| `gst_bill\|name=value=percent;...\|place\|rounding\|rounding of the total` | a bill with many lines |
| `epf_limit\|date` `epf_month\|wage\|limit\|above limit\|pension member` | the provident fund of a month |
| `epf_year\|opening\|12 amounts\|percent` | a year of a provident fund |
| `ppf_year\|opening\|amount@date ...\|first year\|percent` `ppf_plan\|a year\|years\|percent` | the Public Provident Fund |
| `slab_tax\|income\|above=percent;...` | tax by slabs |
| `income_tax\|year\|age\|resident\|normal\|dividends\|short gains\|long gains\|other gains\|regime` | income tax; 2026 is the tax year 2026-27 |
| `both_regimes\|year\|age\|resident\|five incomes for new\|five incomes for old` | both taxes side by side |
| `salary_after_standard\|year\|salary\|regime` | a salary after the standard deduction |
| `land_tax\|sold for\|cost of sale\|bought for\|improvements\|index then\|index now` | land bought before 23 July 2024 |
| `share_cost_2018\|bought for\|price on 31 January 2018\|sold for` | the cost of a share bought before February 2018 |

These came with version 1.0. Their texts are long and may have the sign `|` in them, so the request says how long the report is: `LENGTH` is the number of its bytes, and the links or the own sums stand right behind it.

| Request | What it gives |
|---|---|
| `check_report\|LENGTH\|report links` | every sum of a company report, judged |
| `check_report_own\|LENGTH\|report sums` | the same for sums of your own, one on a line, such as `Assets = Liabilities + StockholdersEquity` |
| `report_sum\|LENGTH\|number\|report links` | the working of one sum, counted from 1 |

All kinds are in [`library/proof.blood`](library/proof.blood).
