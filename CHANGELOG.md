# What changed

## 2.0, in the making

Everything from here to 2.0 is published together. [What is built and what is still to be built](docs/make/list.csv).

**More than 600 new functions**

- **Base maths:** time value of money, returns, price indexes, working days and coupon dates, statistics, distributions, tests, regression, forecasts, simulation, goal seek, and taxes without any country.
- **The accounts of a company:** journal, ledger, closing, correcting errors, partners, branches, consignments, financial statements from a trial balance, cash flow, stock, fixed and intangible assets, revenue from contracts, deferred tax, provisions, shares and debentures.
- **Groups and markets for money:** goodwill, group accounts, associates, mergers, foreign money, high inflation, leases of the owner, financial instruments, more kinds of bonds, curves, swaps, caps and floors, and matching money with debts.
- **Running a business:** cost of a product, process and activity costs, break-even for several products, make or buy, budgets, variances, divisions, order quantities, working capital, factoring, pay, demand and prices, plans of making, upkeep, discounts and bills.
- **Projects and planning:** cash flows after tax, leases, decision trees, simulation, the best mix under limits with proof, transport, networks, waiting lines.
- **Loans of every kind:** balloon, steps, holidays, floating rates, overdrafts, switching banks, restructuring, pools of loans, securitisation, co-lending, promises to the bank.
- **Everyday money:** credit cards, deposits, rent or buy, a car, shared costs, goals, retirement, pensions, sharing out an estate.
- **Money from abroad:** forward rates, parity, hedging, netting, currency swaps, export prices. And late bills, and interest on savings accounts.

**For programs in Blood**

- India is a package of its own, `packs/india`, with the namespace `india`: `finance.income_tax` is now `india.income_tax`. The same holds for `both_regimes`, `salary_after_standard`, `land_tax`, `share_cost_2018`, `epf_limit`, `epf_month`, `epf_year`, `ppf_year` and `ppf_plan`. On all other ways in the names stay as they are.
- `slab_tax` stays in `finance`, because a tax by slabs belongs to no country.

**For everybody**

- **You choose how much comes back**, with one switch called `show`: `answer` (the number), `steps` (the working as text) or `full` (every step as data). A program that says nothing gets the number. In 1.1 JavaScript and Python always gave everything, and so did the web API: write `show: "full"` for that. In the web API `show=value` and `show=text` still work.
- **A link to the working** comes with `steps` and `full`. It opens the calculation on a page, and the numbers stay in the browser. `link: false` turns it off, for one call or for all.
- **Short names** that people know from Excel and from work open the same functions: `pmt`, `wacc`, `roe`, `swp` and others.
- Functions with tables say their answer first, below the title. It used to stand only in the working.
- `week` and `fortnight` are no longer offered for bonds. They were always refused.
- A result below 1 that is not rounded keeps 16 digits that count, and not 15 decimals, in the costs of a product and in decisions.
- The licence is Apache 2.0. Versions up to 1.1.0 stay under the MIT licence.
- The rates and limits of India's income tax stand in [a file for each year](packs/india/rules/income-tax/2026-27.csv), each with its official page.
- [How this library is made](docs/make/style.md): names, inputs, results, rounding and errors, the same everywhere.

## 1.1.0, 2 January 2027

Every function in a terminal, JavaScript, Python, Excel, Google Sheets, over the web, in C and for assistants that speak MCP.
