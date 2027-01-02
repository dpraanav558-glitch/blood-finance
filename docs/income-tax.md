# Income tax

Part of version 0.7: the income tax of a person in India for the tax year 2026-27 (1 April 2026 to 31 March 2027), under the Income-tax Act 2025. Everything else is in [the guide](guide.md).

It is for individuals. It shows each slab, the rebate, the surcharge, the marginal relief and the cess, so that you can check every line with a calculator. It is not tax advice.

Some plain words first:

- **Regime**: one of two sets of rates. The new regime is the normal one. In the old regime more deductions count.
- **Deduction**: an amount that is taken off your income before the tax is worked out.
- **Rebate**: tax that is taken off again when the income is small.
- **Surcharge**: a tax on the tax, for large incomes.
- **Marginal relief**: it stops the tax from growing much faster than the income just above a limit.
- **Cess**: 4% on top, for health and education.
- **Gain**: what you get for something, less what it cost you.

You give the incomes after all deductions, in five parts: income at normal rates (salary, rent, interest, business), dividends, short-term gains on shares and equity funds, long-term gains on them, and other long-term gains.

## A salary of 15 lakh, in both regimes

Only one deduction is worked out for you: the standard deduction for salary and pension.

```blood
finance.salary_after_standard(2026, n("15,00,000")?, .New)?.text(.Indian)
```

```
Salary of 15,00,000 after the standard deduction, tax year 2026-27, new regime

  standard deduction           75,000             = 75,000
                               section 19: 75,000, or the salary when that is less
  salary after the deduction   15,00,000 - 75,000 = 14,25,000
```

In the old regime it is 50,000, so 14,50,000 is left. Take off your other deductions yourself. This example has none.

```blood
let both: finance.Regimes = finance.both_regimes(2026, person, new, old)?
both.new.text(.Indian)
both.old.text(.Indian)
both.text(.Indian)
```

```
Income tax for the tax year 2026-27, new regime, resident, below 60

  total income                      14,25,000                              = 14,25,000
  rounded                           to the nearest 10, paise ignored first = 14,25,000
                                    section 516
  0% from 0 to 4,00,000             (4,00,000 - 0) x 0 / 100               = 0
  5% from 4,00,000 to 8,00,000      (8,00,000 - 4,00,000) x 5 / 100        = 20,000
  10% from 8,00,000 to 12,00,000    (12,00,000 - 8,00,000) x 10 / 100      = 40,000
  15% from 12,00,000 to 16,00,000   (14,25,000 - 12,00,000) x 15 / 100     = 33,750
  tax at normal rates               20,000 + 40,000 + 33,750               = 93,750
                                    the slabs of section 202(1)
  rebate                            0                                      = 0
                                    section 156: none, because the tax of 93,750 is not more than the 2,25,000 of income above 12,00,000
  surcharge                         0                                      = 0
                                    none: the total income is not above 50,00,000
  marginal relief                   0                                      = 0
                                    none: there is no surcharge
  cess                              93,750 x 4 / 100                       = 3,750
                                    health and education cess
  tax                               93,750 + 3,750                         = 97,500
  rounded                           to the nearest 10, paise ignored first = 97,500
                                    section 516
  percent of the income             97,500 / 14,25,000 x 100               = 6.842105%
```

```
Income tax for the tax year 2026-27, old regime, resident, below 60

  total income                     14,50,000                              = 14,50,000
  rounded                          to the nearest 10, paise ignored first = 14,50,000
                                   section 516
  0% from 0 to 2,50,000            (2,50,000 - 0) x 0 / 100               = 0
  5% from 2,50,000 to 5,00,000     (5,00,000 - 2,50,000) x 5 / 100        = 12,500
  20% from 5,00,000 to 10,00,000   (10,00,000 - 5,00,000) x 20 / 100      = 1,00,000
  30% above 10,00,000              (14,50,000 - 10,00,000) x 30 / 100     = 1,35,000
  tax at normal rates              12,500 + 1,00,000 + 1,35,000           = 2,47,500
                                   the slabs of the old regime
  rebate                           0                                      = 0
                                   section 156: none above a total income of 5,00,000, and there is no relief just above it
  surcharge                        0                                      = 0
                                   none: the total income is not above 50,00,000
  marginal relief                  0                                      = 0
                                   none: there is no surcharge
  cess                             2,47,500 x 4 / 100                     = 9,900
                                   health and education cess
  tax                              2,47,500 + 9,900                       = 2,57,400
  rounded                          to the nearest 10, paise ignored first = 2,57,400
                                   section 516
  percent of the income            2,57,400 / 14,50,000 x 100             = 17.751724%
```

```
Both regimes for the tax year 2026-27, resident, below 60

  new regime   97,500            = 97,500
               on a total income of 14,25,000
  old regime   2,57,400          = 2,57,400
               on a total income of 14,50,000
  saved        2,57,400 - 97,500 = 1,59,900
               the new regime is lower
```

With more deductions the old regime can come out lower. Try your own numbers.

## Just above 12 lakh

In the new regime a resident with up to 12 lakh, and no gains, pays nothing. Just above it, the tax is not more than what is above 12 lakh (the cess comes on top):

```blood
finance.income_tax(2026, person, above, .New)?.text(.Indian)
```

```
Income tax for the tax year 2026-27, new regime, resident, below 60

  total income                      12,10,000                              = 12,10,000
  rounded                           to the nearest 10, paise ignored first = 12,10,000
                                    section 516
  0% from 0 to 4,00,000             (4,00,000 - 0) x 0 / 100               = 0
  5% from 4,00,000 to 8,00,000      (8,00,000 - 4,00,000) x 5 / 100        = 20,000
  10% from 8,00,000 to 12,00,000    (12,00,000 - 8,00,000) x 10 / 100      = 40,000
  15% from 12,00,000 to 16,00,000   (12,10,000 - 12,00,000) x 15 / 100     = 1,500
  tax at normal rates               20,000 + 40,000 + 1,500                = 61,500
                                    the slabs of section 202(1)
  rebate                            61,500 - (12,10,000 - 12,00,000)       = 51,500
                                    section 156, marginal relief: just above 12,00,000 the tax is not more than the 10,000 of income above it
  surcharge                         0                                      = 0
                                    none: the total income is not above 50,00,000
  marginal relief                   0                                      = 0
                                    none: there is no surcharge
  cess                              (61,500 - 51,500) x 4 / 100            = 400
                                    health and education cess
  tax                               61,500 - 51,500 + 400                  = 10,400
  rounded                           to the nearest 10, paise ignored first = 10,400
                                    section 516
  percent of the income             10,400 / 12,10,000 x 100               = 0.859504%
```

The old regime has no such relief above 5 lakh. There, 10 rupees more than 5 lakh can cost 13,000.

## Shares sold with a gain

A salary of 9 lakh after deductions, a gain of 1 lakh on shares held for a short time, and one of 3 lakh on shares held for more than 12 months:

```blood
finance.income_tax(2026, person, shares, .New)?.text(.Indian)
```

```
Income tax for the tax year 2026-27, new regime, resident, below 60

  total income                     9,00,000 + 1,00,000 + 3,00,000         = 13,00,000
  rounded                          to the nearest 10, paise ignored first = 13,00,000
                                   section 516
  income at normal rates           13,00,000 - 1,00,000 - 3,00,000        = 9,00,000
                                   all that is not a gain, dividends included
  0% from 0 to 4,00,000            (4,00,000 - 0) x 0 / 100               = 0
  5% from 4,00,000 to 8,00,000     (8,00,000 - 4,00,000) x 5 / 100        = 20,000
  10% from 8,00,000 to 12,00,000   (9,00,000 - 8,00,000) x 10 / 100       = 10,000
  tax at normal rates              20,000 + 10,000                        = 30,000
                                   the slabs of section 202(1)
  tax on short-term gains          1,00,000 x 20 / 100                    = 20,000
                                   shares and equity funds held 12 months or less, section 196
  tax on long-term gains           (3,00,000 - 1,25,000) x 12.5 / 100     = 21,875
                                   shares and equity funds held more than 12 months, section 198: the first 1,25,000 are free
  rebate                           0                                      = 0
                                   section 156: none, because the tax of 71,875 is not more than the 1,00,000 of income above 12,00,000
  surcharge                        0                                      = 0
                                   none: the total income is not above 50,00,000
  marginal relief                  0                                      = 0
                                   none: there is no surcharge
  cess                             (30,000 + 20,000 + 21,875) x 4 / 100   = 2,875
                                   health and education cess
  tax                              30,000 + 20,000 + 21,875 + 2,875       = 74,750
  rounded                          to the nearest 10, paise ignored first = 74,750
                                   section 516
  percent of the income            74,750 / 13,00,000 x 100               = 5.75%
```

When a resident's income at normal rates is below the free amount (4,00,000 in the new regime), the rest of the free amount is taken off the gains: short-term gains first, then other long-term gains, then long-term gains of shares. The law gives no order between them. This one is best for the taxpayer.

## Where 10 rupees can cost lakhs

Above 2 crore, the 25% surcharge looks at the income without gains and dividends. Marginal relief looks at the total income. With large gains the total income is far above 2 crore already, so nothing softens the step. Here are two people with 1 crore of long-term gains on shares, and salaries (after deductions) that differ by 10 rupees:

```
salary 2,00,00,000: tax 81,49,990
salary 2,00,00,010: tax 87,30,320
```

10 rupees more salary costs more than 5.8 lakh more tax. That is how the law is written, and no fault of the program. The same happens in the old regime at 5 crore, where 37% begins.

Near a limit there is a smaller effect too. Marginal relief compares with the tax on an income of exactly the limit. The law does not say which part of the income to take away for that. The library takes the income at normal rates first. With large gains and a small salary, some thousands more of gains just above a limit can then cost a little more than they bring.

## Land and shares bought long ago

A resident who sells land or a house bought before 23 July 2024 can pay 12.5% on the gain, or 20% on a gain where the price paid is raised by the cost inflation index, whichever is less. The index is a number that the tax department publishes for each year; look it up in its list on incometaxindia.gov.in and give both numbers. The ones here are made up.

```blood
finance.land_tax(n("90,00,000")?, n("1,00,000")?, n("30,00,000")?, n("5,00,000")?, n("200")?, n("380")?)?.text(.Indian)
```

```
Tax on a sale of land or a house for 90,00,000, bought before 2024-07-23, by a resident

  gain without the index   90,00,000 - 1,00,000 - 30,00,000 - 5,00,000 = 54,00,000
  tax without the index    54,00,000 x 12.5 / 100                      = 6,75,000
  cost with the index      30,00,000 x 380 / 200                       = 57,00,000
                           the price of the purchase, raised by the cost inflation index
  gain with the index      90,00,000 - 1,00,000 - 57,00,000 - 5,00,000 = 27,00,000
                           the improvements are not raised by the index here
  tax with the index       27,00,000 x 20 / 100                        = 5,40,000
  tax                      5,40,000                                    = 5,40,000
                           20% with the index is less; surcharge and cess come on top
  rounded                  to whole numbers, half up                   = 5,40,000
```

The cost of improvements is not raised by the index here. Surcharge and cess are not in this number.

For a share bought before 1 February 2018 the cost can be more than what was paid. **The page that tells this rule is about the Act of 1961.** No official page of the Act of 2025 was read for it, so check that it still holds.

```blood
finance.share_cost_2018(n("100")?, n("400")?, n("900")?)?.text(.Indian)
```

```
Cost of a share bought before 2018-02-01 for 100 and sold for 900

  lower of the 2018 price and the sale   400 = 400
                                         the price of 2018-01-31 is 400 and the sale is at 900
  cost                                   400 = 400
                                         the higher of the price paid, 100, and the line above
```

## Rates and limits

All pages were looked up on 2 January 2027.

| What | Rate or limit | Official page |
| --- | --- | --- |
| New regime slabs | 0 up to 4,00,000, then 5, 10, 15, 20, 25% for each next 4,00,000, and 30% above 24,00,000 | [memorandum to the Finance Bill 2026](https://www.indiabudget.gov.in/doc/memo.pdf) |
| Old regime slabs | free up to 2,50,000 (residents from 60: 3,00,000; from 80: 5,00,000), 5% to 5,00,000, 20% to 10,00,000, 30% above | [Finance Act 2026, First Schedule](https://egazette.gov.in/WriteReadData/2026/271439.pdf) |
| Rebate, new regime | residents: up to 60,000 for a total income up to 12,00,000, with relief just above | [section 156](https://www.incometaxindia.gov.in/w/section-156-84) |
| Rebate, old regime | residents: up to 12,500 for a total income up to 5,00,000 | [section 156](https://www.incometaxindia.gov.in/w/section-156-84) |
| Surcharge | 10% above 50 lakh, 15% above 1 crore, 25% above 2 crore, old regime 37% above 5 crore; on gains and dividends at most 15% | [Finance Act 2026](https://egazette.gov.in/WriteReadData/2026/271439.pdf) |
| Marginal relief | at 50 lakh, 1 crore, 2 crore, and in the old regime 5 crore | [Finance Act 2026](https://egazette.gov.in/WriteReadData/2026/271439.pdf) |
| Cess | 4% | [Finance Act 2026](https://egazette.gov.in/WriteReadData/2026/271439.pdf) |
| Rounding of income and tax | to the nearest 10 (section 516) | [department's examples](https://www.incometaxindia.gov.in/documents/d/guest/faqs-on-computation-of-tax) |
| Standard deduction | 75,000 new, 50,000 old, not more than the salary (section 19) | [section 19](https://www.incometaxindia.gov.in/w/section-19-206) |
| Short-term gains on shares and equity funds | 20% (section 196) | [section 196](https://www.incometaxindia.gov.in/w/section-196-78), [department's table](https://wm.incometaxindia.gov.in/w/determination-of-tax-in-certain-special-cases) |
| Long-term gains on shares and equity funds | 12.5% above 1,25,000 (section 198) | [section 198](https://wm.incometaxindia.gov.in/w/section-198-78), [full text](https://indiankanoon.org/doc/76321359/) |
| Rebate and those gains | no rebate against their tax (section 198(7)) | [section 198](https://wm.incometaxindia.gov.in/w/section-198-78), [full text](https://indiankanoon.org/doc/76321359/) |
| Other long-term gains | 12.5% (section 197) | [department's page](https://www.incometaxindia.gov.in/w/treatment-of-income-from-different-sources-1), [full text](https://indiankanoon.org/doc/187337791/) |
| Land and houses bought before 23 July 2024 | the lower of 12.5% without the index and 20% with it (section 197) | [department's page](https://www.incometaxindia.gov.in/w/treatment-of-income-from-different-sources-1), [full text](https://indiankanoon.org/doc/187337791/) |
| Shares bought before 1 February 2018 | the cost rule above | [long-term gains page, Act of 1961](https://www.incometaxindia.gov.in/documents/d/guest/15-ltcg-pdf-1) |

The whole Income-tax Act 2025, as amended by the Finance Act 2026, is on the [department's site](https://www.incometaxindia.gov.in/documents/d/guest/income_tax_act_2025_as_amended_by_fa_act_2026-pdf). The "full text" links lead to indiankanoon.org, which is not a government site.

## The functions

| Function | What it gives |
| --- | --- |
| `slab_tax(income, slabs)` | tax by slabs, step by step, for any year or country |
| `salary_after_standard(year, salary, regime)` | a salary or pension less the standard deduction |
| `income_tax(year, person, incomes, regime)` | the whole tax, with every step |
| `both_regimes(year, person, new, old)` | both taxes, which is lower, and by how much |
| `land_tax(sold_for, cost_of_sale, bought_for, improvements, index_then, index_now)` | the tax on old land or an old house, both ways |
| `share_cost_2018(bought_for, price_2018, sold_for)` | the cost of a share bought before February 2018 |

`year` 2026 means the tax year 2026-27. Every other year is refused. A part below 0 is refused, and so is a total income above 10,000 crore.

## What it does not do

- Only the tax year 2026-27.
- Only individuals. No companies, firms or families taxed as one.
- No deductions are worked out, except the standard deduction. Find yours first.
- No losses. Set them off before you give the incomes.
- No interest, no advance tax, no tax already taken from your pay or your bank, no fees for being late.
- No special rates, such as for lotteries or crypto, and no farm income.
- No relief for tax paid in another country.
- The 12.5% and 20% on gains are for the usual cases only. Which gain is short or long you decide.
- It is not tax advice. Check with the department's own calculator or an accountant before you file.
