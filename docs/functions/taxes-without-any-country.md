# Taxes without any country

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## marginal_relief

**How much tax is taken off when an income is only just above a limit?** It gives the relief, rounded: what the tax is more than tax_at_limit + (income - limit), and 0 when it is not more or when the income is not above the limit. The working also has the tax that is left to pay. So nobody pays more tax for the part above the limit than that part itself.

| Input | |
|---|---|
| `income` | The whole income of the year, not below 0 |
| `tax` | The tax on this income without the relief, with any surcharge that the limit brings |
| `limit` | The limit above which the tax jumps |
| `tax_at_limit` | The tax on an income of exactly the limit |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance marginal_relief --income 5100000 --tax 1471250 --limit 5000000 --tax_at_limit 1312500
```

```
Relief for an income of 51,00,000, just above 50,00,000

  above the limit          51,00,000 - 50,00,000 = 1,00,000
  the most that is right   13,12,500 + 1,00,000  = 14,12,500
  relief                   14,71,250 - 14,12,500 = 58,750
  rounded                  to 2 places, half up  = 58,750.00
  tax to pay               14,71,250 - 58,750.00 = 14,12,500
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#marginal_relief?income=5100000&tax=1471250&limit=5000000&tax_at_limit=1312500)

## surcharge

**What does a tax come to with a surcharge for high incomes and a cess on top?** It gives the tax with the surcharge and the cess, rounded once at the end. The surcharge is one percentage of the whole tax: that of the highest limit which the income is above. At exactly a limit, the one before it still holds. The cess is a percentage of tax and surcharge together. marginal_relief is not in it.

| Input | |
|---|---|
| `tax` | The tax before the surcharge |
| `income` | The whole income of the year, not below 0 |
| `limits` | The surcharge by income, from the lowest limit up; below the first limit there is none |
| in each row: `above` | The percentage holds for incomes above this |
| in each row: `percent` | The surcharge in percent of the tax, from 0 to 100 |
| `cess_percent` | One more tax, in percent of tax and surcharge together. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance surcharge --tax 1500000 --income 6000000 --limits '5000000=10;10000000=15' --cess_percent 4
```

```
Tax of 15,00,000 with surcharge and cess, for an income of 60,00,000

  surcharge    15,00,000 x 10 / 100             = 1,50,000
               the income is above 50,00,000
  cess         (15,00,000 + 1,50,000) x 4 / 100 = 66,000
  tax in all   15,00,000 + 1,50,000 + 66,000    = 17,16,000
  rounded      to 2 places, half up             = 17,16,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#surcharge?tax=1500000&income=6000000&limits=5000000%3D10%3B10000000%3D15&cess_percent=4)

## tax_credit

**What tax is left after credits that are used in an order?** It gives the tax that is still to be paid. The credits are used in the order of the list, each one until nothing of the tax or of the credit is left. The table has what is used of each one and what is left of it. A rest that is paid back does not make the value go below 0; it is a line of its own in the working.

| Input | |
|---|---|
| `tax` | The tax before the credits, not below 0 |
| `credits` | The credits in the order in which they are used; 50 at most |
| in each row: `name` | What the credit is |
| in each row: `amount` | How much of it there is, not below 0 |
| in each row: `rest` | What happens to what is left of it. `carried` (it stays for later years), `lost` (it is gone), `back` (it is paid back in money) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance tax_credit --tax 100000 --credits 'Foreign tax=30000=lost;Old credit=90000=carried;Tax paid early=5000=back'
```

```
Tax of 100000 less 3 credits

credits

  credit             amount       used       left  what is left
  Foreign tax     30,000.00  30,000.00       0.00
  Old credit      90,000.00  70,000.00  20,000.00  carried
  Tax paid early   5,000.00       0.00   5,000.00  paid back

Tax of 1,00,000 less 3 credits

  Foreign tax              1,00,000 - 30,000             = 70,000
  Old credit               70,000 - 70,000               = 0
                           20,000 of it is not used
  Tax paid early           0 - 0                         = 0
                           5,000 of it is not used
  tax to pay               0                             = 0
  rounded                  to 2 places, half up          = 0.00
  carried to later years   what is left of these credits = 20,000
  paid back                what is left of these credits = 5,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#tax_credit?tax=100000&credits=Foreign%20tax%3D30000%3Dlost%3BOld%20credit%3D90000%3Dcarried%3BTax%20paid%20early%3D5000%3Dback)

## losses_carried

**How much of this year's income do losses of earlier years take away, and what is left of them?** It gives the income of the year after the losses. Together the losses take away most_percent of the income at most. Below 100 that limit is rounded, and at 100 it is the income itself. A loss counts up to and including its last year: one whose last year is before this year is lost and not used. What is left is carried to the next year, unless this year is the last one; then it is lost too. The table has each loss.

| Input | |
|---|---|
| `income` | The income of this year before these losses, not below 0 |
| `year` | This year, such as 2026 |
| `losses` | The losses of earlier years; 50 at most |
| in each row: `year` | The year of the loss, before this year; each year once |
| in each row: `amount` | What is still left of the loss, above 0 |
| in each row: `last` | The last year in which it can be used; left out, there is no end. May be left out |
| `most_percent` | How much of the income the losses may take away, in percent, from 0 to 100. Left out: `100` |
| `order` | Which loss is used first. `oldest` (that of the earliest year), `given` (in the order of the list); left out: `oldest` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance losses_carried --income 500000 --year 2026 --losses '2018=100000=2026;2023=300000=2031;2024=400000=2032'
```

```
Income of 500000 less 3 losses of earlier years

losses

  year         loss         used  lost      carried
  2018  1,00,000.00  1,00,000.00  0.00         0.00
  2023  3,00,000.00  3,00,000.00  0.00         0.00
  2024  4,00,000.00  1,00,000.00  0.00  3,00,000.00

Income of 5,00,000 less 3 losses of earlier years

  loss of 2018               5,00,000 - 1,00,000                                 = 4,00,000
  loss of 2023               4,00,000 - 3,00,000                                 = 1,00,000
  loss of 2024               1,00,000 - 1,00,000                                 = 0
                             3,00,000 of it is not used, and carried
  income after losses        0                                                   = 0
  rounded                    to 2 places, half up                                = 0.00
  carried to the next year   what is left of losses that can still be used       = 3,00,000
  lost                       what is left of losses that cannot be used any more = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#losses_carried?income=500000&year=2026&losses=2018%3D100000%3D2026%3B2023%3D300000%3D2031%3B2024%3D400000%3D2032)

## stepped_fee

**What is a fee that grows in steps with the amount?** It gives the fee, rounded: the fixed amount of the step in which the amount lies, and its percentage. A step holds for amounts above its start, up to and including the start of the next one. An amount of 0 is in the first step.

| Input | |
|---|---|
| `amount` | The amount on which the fee depends, not below 0 |
| `steps` | The steps from the lowest up; the first one starts at 0; 50 at most |
| in each row: `above` | The step holds for amounts above this |
| in each row: `fixed` | The fixed amount of this step, not below 0 |
| in each row: `percent` | The percentage of this step, not below 0 |
| `on` | On what the percentage counts. `part` (on the part of the amount above the start of the step), `whole` (on the whole amount); left out: `part` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stepped_fee --amount 750000 --steps '0=1000=0;100000=1000=1;500000=5000=0.5'
```

```
Fee by steps for 7,50,000

  fixed amount   of the step for amounts above 5,00,000    = 5,000
  fee            5,000 + (7,50,000 - 5,00,000) x 0.5 / 100 = 6,250
  rounded        to 2 places, half up                      = 6,250.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stepped_fee?amount=750000&steps=0%3D1000%3D0%3B100000%3D1000%3D1%3B500000%3D5000%3D0.5)

## interest_by_months

**What is the interest when every part of a month counts as a whole month?** It gives the interest, rounded: amount x percent_month / 100 x months. It is simple interest. dates: the smallest number of months with which the date from, moved on by so many months, is not before the date to; a day that a month does not have becomes its last day, and from 15 January to 15 February is 1 month and to 16 February 2. calendar: the months from that of from to that of to, both counted. When from and to are the same day, it is 0 in both ways.

| Input | |
|---|---|
| `amount` | The amount that is paid late, not below 0 |
| `percent_month` | The interest in percent for one month |
| `from` | The day from which interest runs |
| `to` | The day on which it is paid, not before the first one |
| `month` | What a month is. `dates` (from a day to the same day of the next month), `calendar` (each month of the calendar that the time touches) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance interest_by_months --amount 50000 --percent_month 1 --from 2026-07-31 --to 2026-10-05 --month dates
```

```
Interest of 1% for each month or part of it, on 50,000

  months     from 2026-07-31 to 2026-10-05, a part of a month as a whole one = 3
  interest   50,000 x 1 / 100 x 3                                            = 1,500
  rounded    to 2 places, half up                                            = 1,500.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#interest_by_months?amount=50000&percent_month=1&from=2026-07-31&to=2026-10-05&month=dates)

## late_fee

**What does it cost when something is handed in or paid so many days late?** It gives the fee: a_day x days late, and not more than most. The day on which it was due is not late, and the day on which it is done is. The first free_days days late cost nothing. When it is done in time, the fee is 0. It is not rounded.

| Input | |
|---|---|
| `a_day` | The fee for each day, not below 0 |
| `due` | The last day in time |
| `done` | The day on which it is done |
| `most` | The fee is never more than this. May be left out |
| `free_days` | How many days late cost nothing. Left out: `0` |

```sh
blood-finance late_fee --a_day 200 --due 2026-07-31 --done 2026-09-15 --most 5000
```

```
Late fee of 200 a day, due on 2026-07-31 and done on 2026-09-15

  days late     2026-07-31 to 2026-09-15 = 46
                the day on which it was due is not late
  fee           200 x 46                 = 9,200
  highest fee   not more than 5,000      = 5,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#late_fee?a_day=200&due=2026-07-31&done=2026-09-15&most=5000)

## minimum_tax

**What is the tax when it must be a part of the profit at least?** It gives the tax to pay: the larger one of the normal tax and profit x percent / 100; the second one is rounded before the two are compared, and the normal tax is never rounded. The working also says how much more than the normal tax it is, which many laws give back as a credit in later years.

| Input | |
|---|---|
| `tax` | The normal tax, not below 0 |
| `profit` | The profit on which the smallest tax is worked out; below 0 it brings no smallest tax |
| `percent` | The smallest tax in percent of that profit, from 0 to 100 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance minimum_tax --tax 900000 --profit 8000000 --percent 15
```

```
Normal tax of 9,00,000, and at least 15% of a profit of 80,00,000

  smallest tax               80,00,000 x 15 / 100                        = 12,00,000
  rounded                    to 2 places, half up                        = 12,00,000.00
  tax to pay                 the larger one of 9,00,000 and 12,00,000.00 = 12,00,000.00
                             the smallest tax is more than the normal tax
  more than the normal tax   12,00,000.00 - 9,00,000                     = 3,00,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#minimum_tax?tax=900000&profit=8000000&percent=15)

## advance_tax_plan

**How much tax must be paid on each date of the year?** It gives all parts together. The table has each date with the percentage that must be paid by then, the amount in all until then, which is rounded, and the amount to pay on that date, which is that less what was due before.

| Input | |
|---|---|
| `tax` | The tax of the whole year that is to be paid in parts, not below 0 |
| `parts` | Each date with the percentage of the tax that must be paid in all by then, such as 2026-06-15=15 2026-09-15=45; each date is later than the one before it, and the percentages do not fall and are 100 at most |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance advance_tax_plan --tax 100000 --parts '2026-06-15=15 2026-09-15=45 2026-12-15=75 2027-03-15=100'
```

```
Tax of 100000 in 4 parts

parts

  due on      percent until then   until then     to pay
  2026-06-15                  15    15,000.00  15,000.00
  2026-09-15                  45    45,000.00  30,000.00
  2026-12-15                  75    75,000.00  30,000.00
  2027-03-15                 100  1,00,000.00  25,000.00

Tax of 1,00,000 in 4 parts

  until 2026-06-15       1,00,000 x 15 / 100                   = 15,000
  to pay on 2026-06-15   15,000.00 - 0                         = 15,000
  until 2026-09-15       1,00,000 x 45 / 100                   = 45,000
  to pay on 2026-09-15   45,000.00 - 15,000.00                 = 30,000
  until 2026-12-15       1,00,000 x 75 / 100                   = 75,000
  to pay on 2026-12-15   75,000.00 - 45,000.00                 = 30,000
  until 2027-03-15       1,00,000 x 100 / 100                  = 1,00,000
  to pay on 2027-03-15   1,00,000.00 - 75,000.00               = 25,000
  all parts              what must be paid until the last date = 1,00,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#advance_tax_plan?tax=100000&parts=2026-06-15%3D15%202026-09-15%3D45%202026-12-15%3D75%202027-03-15%3D100)

## tax_withheld

**How much tax is held back from a payment?** It gives the tax that is held back, rounded, and never more than the payment, also when rounding would make it more. Nothing is held back as long as the sum is not above the limit; at exactly the limit nothing is held back either. The sum is the payment, or with by=year the payments of the year so far and this one. Above the limit: on=all takes the percentage of the whole sum less held_before, on=this that of this payment only, and on=above that of the part of the sum above the limit less held_before. Never below 0. The working also has what is paid out.

| Input | |
|---|---|
| `amount` | The payment before tax, above 0 |
| `percent` | The rate in percent, from 0 to 100 |
| `limit` | Up to this amount nothing is held back. Left out: `0` |
| `by` | What is compared with the limit. `payment` (each payment alone), `year` (all payments of the year so far, with this one); left out: `payment` |
| `on` | What the percentage is taken of once the sum is above the limit. `all` (the whole sum), `this` (this payment only), `above` (the part of the sum above the limit); left out: `all` |
| `paid_before` | Only for by=year: what was paid in this year before this payment. Left out: `0` |
| `held_before` | Only for by=year: the tax that was held back in this year before. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance tax_withheld --amount 40000 --percent 10 --limit 50000 --by year --paid_before 30000
```

```
Tax of 10% held back from a payment of 40,000

  paid in the year   30,000 + 40,000      = 70,000
                     with this payment
  held back          70,000 x 10 / 100    = 7,000
  rounded            to 2 places, half up = 7,000.00
  paid out           40,000 - 7,000       = 33,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#tax_withheld?amount=40000&percent=10&limit=50000&by=year&paid_before=30000)

## foreign_tax_credit

**How much of the tax paid abroad counts against the tax at home?** It gives the credit, rounded: the smaller one of the tax paid abroad and the tax at home on that income, which is tax x foreign_income / income. Rounding never makes it more than the tax paid abroad. The working also has the tax that is left to pay at home and the foreign tax that gives no credit.

| Input | |
|---|---|
| `foreign_income` | The income from abroad, not below 0 and not above the whole income |
| `foreign_tax` | The tax that was paid abroad on it, not below 0 |
| `income` | The whole income, with that from abroad; above 0 |
| `tax` | The tax at home on the whole income, before the credit; not below 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance foreign_tax_credit --foreign_income 300000 --foreign_tax 90000 --income 1500000 --tax 300000
```

```
Credit for 90,000 of tax paid abroad on 3,00,000

  tax at home on this income     3,00,000 x 3,00,000 / 15,00,000 = 60,000
  credit                         60,000                          = 60,000
  rounded                        to 2 places, half up            = 60,000.00
                                 the tax at home is the smaller one, or both are the same
  tax left to pay at home        3,00,000 - 60,000               = 2,40,000
  foreign tax without a credit   90,000 - 60,000                 = 30,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#foreign_tax_credit?foreign_income=300000&foreign_tax=90000&income=1500000&tax=300000)

## tax_rates_of

**Which part of my income is tax, and what is the tax on the next amount that I earn?** It gives the average rate in percent: tax / income x 100, and 0 for an income of 0. The working also has the rate on the next amount, which is that of the slab that begins at or below the income: at exactly the start of a slab it is the rate of that slab.

| Input | |
|---|---|
| `income` | The income, not below 0 |
| `slabs` | The slabs from the lowest up; the first one starts at 0 |
| in each row: `above` | The rate counts on the part above this |
| in each row: `percent` | The rate in percent |

```sh
blood-finance tax_rates_of --income 1500000 --slabs '0=0;400000=5;800000=10;1200000=15'
```

```
Rates of a tax by slabs on an income of 15,00,000

  from 0 to 400000          (4,00,000 - 0) x 0 / 100           = 0
  from 400000 to 800000     (8,00,000 - 4,00,000) x 5 / 100    = 20,000
  from 800000 to 1200000    (12,00,000 - 8,00,000) x 10 / 100  = 40,000
  above 1200000             (15,00,000 - 12,00,000) x 15 / 100 = 45,000
  tax                       20,000 + 40,000 + 45,000           = 1,05,000
  average rate              1,05,000 / 15,00,000 x 100         = 7%
  rate on the next amount   the slab that begins at 12,00,000  = 15%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#tax_rates_of?income=1500000&slabs=0%3D0%3B400000%3D5%3B800000%3D10%3B1200000%3D15)

## depreciation_by_table

**How much value does an asset lose each year by a table of percentages?** It gives no single value; the table of the years. Each year is cost x percentage / 100, rounded. When the percentages add up to 100, the last year takes what is left, so that nothing of the cost stays. No year ever takes more than what is left.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `percents` | The percentage of the cost for each year, in order; none below 0, and not more than 100 together; 100 at most |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance depreciation_by_table --cost 1000000 --percents '20 32 19.2 11.52 11.52 5.76'
```

```
 year       opening        charge      closing
    1  10,00,000.00   2,00,000.00  8,00,000.00
    2   8,00,000.00   3,20,000.00  4,80,000.00
    3   4,80,000.00   1,92,000.00  2,88,000.00
    4   2,88,000.00   1,15,200.00  1,72,800.00
    5   1,72,800.00   1,15,200.00    57,600.00
    6     57,600.00     57,600.00         0.00

total                10,00,000.00

Written off by a table: cost 10,00,000, 6 years

  year 1      10,00,000 x 20 / 100     = 2,00,000
  year 2      10,00,000 x 32 / 100     = 3,20,000
  year 3      10,00,000 x 19.2 / 100   = 1,92,000
  year 4      10,00,000 x 11.52 / 100  = 1,15,200
  year 5      10,00,000 x 11.52 / 100  = 1,15,200
  year 6      10,00,000 x 5.76 / 100   = 57,600
  last year   what is left of the cost = 57,600.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#depreciation_by_table?cost=1000000&percents=20%2032%2019.2%2011.52%2011.52%205.76)
