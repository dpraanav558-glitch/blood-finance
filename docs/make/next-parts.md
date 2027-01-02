# The next parts, cut into batches

Each batch is the work of one builder and one tester for about an hour. The functions of an area stand in [`list.csv`](list.csv); these are the notes that the list has no room for. Read [working.md](working.md) first.

1.2 to 1.6 were built in this way: fifteen batches, three pairs at a time.

## Still owed from 1.2 to 1.6

Nothing here is known to be wrong. It is what nobody has looked up yet.

- **Numbers from memory.** Examples from Microsoft, the standards (IFRS, IAS) and textbooks were written into tests and proofs from memory, and the library agrees with them. Before 2.0 each one must be looked up, and its source linked in `proof/published.csv`. Until then don't quote them as sources.
- **Conventions to look up:** the last years of the French declining method (AMORDEGRC); basis 1 of Excel against ISDA actual/actual; COUPDAYSNC at the end of February; the constants D4 of control charts for 3 and 5 pieces (older tables print 2.575 and 2.115, here stand 2.574 and 2.114).
- **One rule known by one side only:** in `investment_accounts`, money that comes back and is more than the cost of a purchase comes off the purchases before it, the nearest first. The builder wrote this into the library and into the proof, so somebody else has to confirm it.
- **Small and open:** in `loyalty_value` the highest coupon (`coupon_most`) is rounded like other amounts, so with "0 up" 400.5 becomes 401. Every other limit is never passed.
- **Not tried:** most upper limits (1,200 payments, 5,000 rows), the real Excel and Google Sheets, groups with more than four subsidiaries.
- **Size:** with 669 functions the core has 6.2 MB, and 2.0 MB packed. A free Cloudflare Worker may have 3 MB packed, so it must be cut by area before about 1,000 functions. The first call ever in Python needs some seconds to prepare the core; after that it is kept.
- **Also from memory in 1.6:** the numbers of Hillier and Lieberman, Brealey and Myers, Ross and Westerfield, Lorie and Savage, Hull and Fabozzi (PSA); the guard rails of Guyton and Klinger; the way Indian banks count a recurring deposit; paragraph 5.4.3 of IFRS 9.
- **Left out in 1.6:** caps and floors on floating loans, triggers that change the order of payment in a securitisation, floating sides of a currency swap, part payments in `dunning`, tax on the interest of deposits.
- **Left out for now:** returns of goods, run rules in control charts, unused input in the efficiency frontier.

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
