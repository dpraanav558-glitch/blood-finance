# What changed

## 2.0, in the making

Everything from here to 2.0 is published together. [What is built and what is still to be built](docs/make/list.csv).

**For programs in Blood**

- India is a package of its own, `packs/india`, with the namespace `india`: `finance.income_tax` is now `india.income_tax`. The same holds for `both_regimes`, `salary_after_standard`, `land_tax`, `share_cost_2018`, `epf_limit`, `epf_month`, `epf_year`, `ppf_year` and `ppf_plan`. On all other ways in the names stay as they are.
- `slab_tax` stays in `finance`, because a tax by slabs belongs to no country.

**For everybody**

- The licence is Apache 2.0. Versions up to 1.1.0 stay under the MIT licence.
- The rates and limits of India's income tax stand in [a file for each year](packs/india/rules/income-tax/2026-27.csv), each with its official page.
- [How this library is made](docs/make/style.md): names, inputs, results, rounding and errors, the same everywhere.

## 1.1.0, 2 January 2027

Every function in a terminal, JavaScript, Python, Excel, Google Sheets, over the web, in C and for assistants that speak MCP.
