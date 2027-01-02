# Income tax of India

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## income_tax

**How much income tax do I pay in India?** It gives the tax to pay.

| Input | |
|---|---|
| `year` | The tax year by its first year: 2026 means 2026-27 |
| `normal` | Salary, rent, interest, business and all else at normal rates, without dividends, after all deductions |
| `regime` | The way of taxing. `new` (the normal way (section 202(1))), `old` (the way that the taxpayer can choose) |
| `age` | The age on any day of the tax year. `under60` (below 60), `from60` (60 or more, and below 80), `from80` (80 or more); left out: `under60` |
| `resident` | Does the person live in India as the tax law counts it?. Left out: `yes` |
| `dividends` | Dividends. Left out: `0` |
| `short_gains` | Gains from shares and equity funds held 12 months or less. Left out: `0` |
| `long_gains` | Gains from shares and equity funds held more than 12 months. Left out: `0` |
| `other_gains` | All other long-term gains, such as on land or gold. Left out: `0` |

```sh
blood-finance income_tax --year 2026 --normal 1500000 --regime new
```

```
Income tax for the tax year 2026-27, new regime, resident, below 60

  total income                      15,00,000                              = 15,00,000
  rounded                           to the nearest 10, paise ignored first = 15,00,000
                                    section 516
  0% from 0 to 4,00,000             (4,00,000 - 0) x 0 / 100               = 0
  5% from 4,00,000 to 8,00,000      (8,00,000 - 4,00,000) x 5 / 100        = 20,000
  10% from 8,00,000 to 12,00,000    (12,00,000 - 8,00,000) x 10 / 100      = 40,000
  15% from 12,00,000 to 16,00,000   (15,00,000 - 12,00,000) x 15 / 100     = 45,000
  tax at normal rates               20,000 + 40,000 + 45,000               = 1,05,000
                                    the slabs of section 202(1)
  rebate                            0                                      = 0
                                    section 156: none, because the tax of 1,05,000 is not more than the 3,00,000 of income above 12,00,000
  surcharge                         0                                      = 0
                                    none: the total income is not above 50,00,000
  marginal relief                   0                                      = 0
                                    none: there is no surcharge
  cess                              1,05,000 x 4 / 100                     = 4,200
                                    health and education cess
  tax                               1,05,000 + 4,200                       = 1,09,200
  rounded                           to the nearest 10, paise ignored first = 1,09,200
                                    section 516
  percent of the income             1,09,200 / 15,00,000 x 100             = 7.28%

  slabs: Income-tax Act 2025, section 202(1) (before: section 115BAC): https://www.indiabudget.gov.in/doc/memo.pdf
  surcharge and its relief: Finance Act 2026, section 3(5): https://egazette.gov.in/WriteReadData/2026/271439.pdf
  rebate: Income-tax Act 2025, section 156 (before: section 87A): https://www.incometaxindia.gov.in/w/section-156-84
  cess: Finance Act 2026, section 3: https://egazette.gov.in/WriteReadData/2026/271439.pdf
  rounding: Income-tax Act 2025, section 516 (before: section 288A): https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-computation-of-tax
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#income_tax?year=2026&normal=1500000&regime=new)

## both_regimes

**Which is cheaper for me, the new or the old tax regime?** It gives what is saved with the cheaper one.

| Input | |
|---|---|
| `year` | The tax year by its first year: 2026 means 2026-27 |
| `normal` | In the new regime: salary, rent, interest, business and all else at normal rates, without dividends, after all deductions |
| `old_normal` | In the old regime: salary, rent, interest, business and all else at normal rates, without dividends, after all deductions |
| `age` | The age on any day of the tax year. `under60` (below 60), `from60` (60 or more, and below 80), `from80` (80 or more); left out: `under60` |
| `resident` | Does the person live in India as the tax law counts it?. Left out: `yes` |
| `dividends` | Dividends, in the new regime. Left out: `0` |
| `short_gains` | Gains from shares and equity funds held 12 months or less, in the new regime. Left out: `0` |
| `long_gains` | Gains from shares and equity funds held more than 12 months, in the new regime. Left out: `0` |
| `other_gains` | All other long-term gains, such as on land or gold, in the new regime. Left out: `0` |
| `old_dividends` | Dividends, in the old regime. Left out: `0` |
| `old_short_gains` | Gains from shares and equity funds held 12 months or less, in the old regime. Left out: `0` |
| `old_long_gains` | Gains from shares and equity funds held more than 12 months, in the old regime. Left out: `0` |
| `old_other_gains` | All other long-term gains, such as on land or gold, in the old regime. Left out: `0` |

```sh
blood-finance both_regimes --year 2026 --normal 1500000 --old_normal 1200000
```

```
Both regimes for the tax year 2026-27, resident, below 60

  new regime   1,09,200            = 1,09,200
               on a total income of 15,00,000
  old regime   1,79,400            = 1,79,400
               on a total income of 12,00,000
  saved        1,79,400 - 1,09,200 = 70,200
               the new regime is lower
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#both_regimes?year=2026&normal=1500000&old_normal=1200000)

## salary_after_standard

**What is left of a salary after the standard deduction?** It gives the salary after the deduction.

| Input | |
|---|---|
| `year` | The tax year by its first year: 2026 means 2026-27 |
| `salary` | The salary or pension of the year |
| `regime` | The way of taxing. `new` (the normal way (section 202(1))), `old` (the way that the taxpayer can choose) |

```sh
blood-finance salary_after_standard --year 2026 --salary 1500000 --regime new
```

```
Salary of 15,00,000 after the standard deduction, tax year 2026-27, new regime

  standard deduction           75,000             = 75,000
                               section 19: 75,000, or the salary when that is less
  salary after the deduction   15,00,000 - 75,000 = 14,25,000

  standard deduction: Income-tax Act 2025, section 19 (before: section 16): https://www.incometaxindia.gov.in/w/section-19-206
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#salary_after_standard?year=2026&salary=1500000&regime=new)

## slab_tax

**What is the tax by slabs, for slabs that I give?** It gives the tax.

| Input | |
|---|---|
| `income` | The income |
| `slabs` | The slabs from the lowest up; the first one starts at 0 |
| in each row: `above` | The rate counts on the part above this |
| in each row: `percent` | The rate in percent |

```sh
blood-finance slab_tax --income 1500000 --slabs '0=0;400000=5;800000=10;1200000=15'
```

```
Tax by slabs on an income of 15,00,000

  from 0 to 400000         (4,00,000 - 0) x 0 / 100           = 0
  from 400000 to 800000    (8,00,000 - 4,00,000) x 5 / 100    = 20,000
  from 800000 to 1200000   (12,00,000 - 8,00,000) x 10 / 100  = 40,000
  above 1200000            (15,00,000 - 12,00,000) x 15 / 100 = 45,000
  tax                      20,000 + 40,000 + 45,000           = 1,05,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#slab_tax?income=1500000&slabs=0%3D0%3B400000%3D5%3B800000%3D10%3B1200000%3D15)

## land_tax

**What is the tax on selling land or a house bought before 23 July 2024?** It gives the smaller tax of the two ways, without surcharge and cess.

| Input | |
|---|---|
| `sold_for` | What it was sold for |
| `cost_of_sale` | What the sale cost |
| `bought_for` | What it was bought for |
| `index_then` | The cost inflation index of the year of purchase |
| `index_now` | The cost inflation index of the year of sale |
| `improvements` | What was spent on improvements. Left out: `0` |

```sh
blood-finance land_tax --sold_for 10000000 --cost_of_sale 100000 --bought_for 3000000 --index_then 200 --index_now 376
```

```
Tax on a sale of land or a house for 1,00,00,000, bought before 2024-07-23, by a resident

  gain without the index   1,00,00,000 - 1,00,000 - 30,00,000 - 0 = 69,00,000
  tax without the index    69,00,000 x 12.5 / 100                 = 8,62,500
  cost with the index      30,00,000 x 376 / 200                  = 56,40,000
                           the price of the purchase, raised by the cost inflation index
  gain with the index      1,00,00,000 - 1,00,000 - 56,40,000 - 0 = 42,60,000
  tax with the index       42,60,000 x 20 / 100                   = 8,52,000
  tax                      8,52,000                               = 8,52,000
                           20% with the index is less; surcharge and cess come on top
  rounded                  to whole numbers, half up              = 8,52,000

  rule: Income-tax Act 2025, section 197: https://www.incometaxindia.gov.in/w/treatment-of-income-from-different-sources-1
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#land_tax?sold_for=10000000&cost_of_sale=100000&bought_for=3000000&index_then=200&index_now=376)

## share_cost_2018

**What is the cost of a share bought before 1 February 2018, for the tax on its sale?** It gives the cost that counts.

| Input | |
|---|---|
| `bought_for` | What was paid |
| `price_2018` | The highest price of 31 January 2018 |
| `sold_for` | What it was sold for |

```sh
blood-finance share_cost_2018 --bought_for 100 --price_2018 250 --sold_for 400
```

```
Cost of a share bought before 2018-02-01 for 100 and sold for 400

  lower of the 2018 price and the sale   250 = 250
                                         the price of 2018-01-31 is 250 and the sale is at 400
  cost                                   250 = 250
                                         the higher of the price paid, 100, and the line above

  rule: the department's page on long-term gains (about the Act of 1961): https://www.incometaxindia.gov.in/documents/d/guest/15-ltcg-pdf-1
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#share_cost_2018?bought_for=100&price_2018=250&sold_for=400)
