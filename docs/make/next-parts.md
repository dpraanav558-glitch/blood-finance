# The next parts, cut into batches

Each batch is the work of one builder and one tester for about an hour. The functions of an area stand in [`list.csv`](list.csv); these are the notes that the list has no room for. Read [working.md](working.md) first.

1.2 to 1.5 were built in this way in one evening: eleven batches, three pairs at a time.

## Still owed from 1.2 to 1.5

Nothing here is known to be wrong. It is what nobody has looked up yet.

- **Numbers from memory.** Examples from Microsoft, the standards (IFRS, IAS) and textbooks were written into tests and proofs from memory, and the library agrees with them. Before 2.0 each one must be looked up, and its source linked in `proof/published.csv`. Until then don't quote them as sources.
- **Conventions to look up:** the last years of the French declining method (AMORDEGRC); basis 1 of Excel against ISDA actual/actual; COUPDAYSNC at the end of February; the constants D4 of control charts for 3 and 5 pieces (older tables print 2.575 and 2.115, here stand 2.574 and 2.114).
- **One rule known by one side only:** in `investment_accounts`, money that comes back and is more than the cost of a purchase comes off the purchases before it, the nearest first. The builder wrote this into the library and into the proof, so somebody else has to confirm it.
- **Small and open:** in `loyalty_value` the highest coupon (`coupon_most`) is rounded like other amounts, so with "0 up" 400.5 becomes 401. Every other limit is never passed.
- **Not tried:** most upper limits (1,200 payments, 5,000 rows), the real Excel and Google Sheets, groups with more than four subsidiaries.
- **Size:** with 669 functions the core has 6.2 MB, and 2.0 MB packed. A free Cloudflare Worker may have 3 MB packed, so it must be cut by area before about 1,000 functions. The first call ever in Python needs some seconds to prepare the core; after that it is kept.
- **Left out for now:** returns of goods, run rules in control charts, unused input in the efficiency frontier.

## 1.6 Projects, loans and everyday money

**Projects, planning methods, money that comes late.** Folder `finance/projects/`, descriptions `projects.blood` and `planning.blood`.
- `project_cash_flow` (engine): investment, working capital, depreciation from `finance/accounts/depreciation.blood`, tax as an input, sale at the end; gives the flows, and net present value, rate of return, payback, profitability index. `decision_tree` (engine) with chances from `finance/statistics/chance.blood`. `project_simulation` (engine) on top of `simulate`.
- Different lives: equal yearly cost and the common life. Limited money: choose the best set, whole projects or parts as a choice. Modified rate of return (`mirr`). Sensitivity, scenarios, certainty equivalents, risk-adjusted rate, real and nominal flows.
- `linear_plan`: an exact simplex with fractions or decimals; there is one inside `efficiency_frontier` in `finance/business/making/`. `transport_plan` and `assignment_plan` must be proven best by their dual. `project_network`: critical path, floats, PERT with its chance, crashing.

**Loans.** Folder `finance/loans/`, descriptions `more_loans.blood`.
- What is there: `emi`, `payment`, `plan`, `plan_dates`, `prepay`, `apr`, late charges. New kinds: interest first, balloon, stepped payments, changing rates, pauses, moratorium, overdraft, gold loan, education loan, loan against property, refinancing, consolidation, rule of 78, flat rate against real rate.
- `securitisation` (engine): a pool of loans, tranches, who gets what in which order.
- Money from abroad: letters of credit, packing credit, forfaiting (there is one in `working_capital`), hedging a bill in foreign money, interest parity, comparing loans in two currencies.

**Everyday money.** Folder `finance/everyday/`, descriptions `everyday.blood`.
- Credit cards (daily balances, minimum payment, how long it takes), deposits (fixed, recurring, with a break before the end), rent or buy, car loan or lease, household budget, emergency fund, net worth, debts in the best order (avalanche and snowball), splitting a bill. `retirement_plan` (engine): saving, inflation, taking out, how long it lasts, with a table for each year.

## 1.7 The value of a company, and startups

- `finance/value/` has cost of capital, `dcf`, `dividend_value`, `dividend_stages`, `peers`. New: adjusted present value, economic value added (there is `eva` in divisions), residual income, build-up method, country risk, beta of a whole business, value by assets, liquidation, control and marketability discounts, sum of the parts, excess earnings, relief from royalty.
- `forecast_statements` (engine): three statements forward from drivers, with a loan that fills the gap, tied together like `statements`. `value_simulation` (engine) on top of `simulate`.
- Startups: venture capital method, scorecard, Berkus, first Chicago, anti-dilution (full ratchet, broad and narrow weighted average), pay-to-play, option plans with vesting and their cost (IFRS 2), cohorts, retention. `payout_waterfall` (engine) for several classes with seniority.
- Dividends: policies, Lintner, Walter, Gordon, buying back shares.

## 1.8 Deals, going public, one report

- `leveraged_buyout` (engine): sources and uses, several loans with their own order, cash sweep, returns at the exit. Mergers: accretion and dilution, exchange ratio, synergies, premium, contribution.
- `public_issue` (engine): price band, book, allotment, costs, green shoe. `project_finance` (engine): building time, loan sized by its cover ratio, reserve accounts. `fund_waterfall` and `venture_fund_plan` (engines): European and American, preferred return, catch-up, clawback. `development_plan` (engine) for property.
- About 50 company ratios: see `finance/company/ratios.blood`; each is one line, so build them as a table. Warning scores: Altman, Beneish, Piotroski, Ohlson, Springate, Zmijewski, with every coefficient in the description.
- `company_report` (engine): the one command that reads the numbers of a company for several years and gives the whole report: statements side by side, ratios, DuPont, warning scores, value, with everything that stands out in words. `inline_report` (engine): reads inline XBRL.

## 1.9 Insurance, pensions and banks

- Life tables: `mortality_from_data` (engine), selections, ultimate, joint lives, laws of Gompertz and Makeham. Insurance and annuities on a life, with commutation numbers or recursion; premiums net and gross; `reserve_table`, `profit_test`, `state_model`, `insurance_contracts` (IFRS 17, general model and premium allocation) are engines.
- General insurance: chain ladder, Bornhuetter-Ferguson, loss ratios, credibility (Bühlmann), experience rating, reinsurance (quota share, surplus, excess of loss).
- `defined_benefit` (engine, IAS 19): projected unit credit, movement of the obligation and of the assets.
- Banks: capital ratios, liquidity (LCR, NSFR), interest margin, provisioning by class with percentages as inputs, duration gap, CAMEL. No country limits in the core.
- Holdings: `best_portfolio` (engine, mean and variance with limits), and measures that are missing beside `finance/holdings/`.

## 2.0

The list stands in [README.md](README.md). One more note for the website: `page/see.html` opens any function from a link and already has a field for each input. The page for each function can stand on it.
