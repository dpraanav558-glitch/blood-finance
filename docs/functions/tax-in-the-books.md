# Tax in the books

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## current_tax

**How much tax belongs to the year, and how much of it is still to be paid (IAS 12)?** It gives the current tax of the year in the profit: tax on the taxable income - credits + earlier. Taxable income: profit + all changes - losses; the losses take away at most the income, and below 0 it counts as 0. The tax is the taxable income x percent / 100, rounded, and the credits take away at most that tax. The working also has the loss left for later years, and what is still to be paid (above 0) or comes back (below 0) after paid.

| Input | |
|---|---|
| `profit` | The profit before tax in the books; below 0 for a loss |
| `percent` | The tax rate in percent, from 0 to 100 |
| `changes` | What makes the taxable income different; 200 at most. May be left out |
| in each row: `name` | What it is |
| in each row: `amount` | Above 0 when it makes the income higher, such as a cost that the law does not accept; below 0 when it makes it lower |
| `losses` | Losses of earlier years that may be used now, not below 0. Left out: `0` |
| `credits` | What is taken off the tax itself, not below 0. Left out: `0` |
| `earlier` | Tax of earlier years that was booked too low; below 0 when it was too high. Left out: `0` |
| `paid` | What was paid for this year already. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance current_tax --profit 1000000 --percent 25 --changes 'Fines=40000;Extra depreciation=-140000' --losses 100000 --paid 150000
```

```
Tax of the year on a profit of 10,00,000, at 25%

  income before losses   10,00,000 + 40,000 - 1,40,000                             = 9,00,000
  losses used            the smaller one of 1,00,000 and 9,00,000, and not below 0 = 1,00,000
  losses left            1,00,000 - 1,00,000                                       = 0
  taxable income         9,00,000 - 1,00,000                                       = 8,00,000
  tax                    8,00,000 x 25 / 100                                       = 2,00,000.00
  still to be paid       2,00,000 - 0 - 1,50,000                                   = 50,000
                         for this year alone
  current tax            2,00,000 - 0 + 0                                          = 2,00,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#current_tax?profit=1000000&percent=25&changes=Fines%3D40000%3BExtra%20depreciation%3D-140000&losses=100000&paid=150000)

## deferred_tax

**What deferred tax comes from values that differ between the books and the tax law (IAS 12)?** It gives the deferred tax of all items together: a debt above 0, an asset below 0. For something owned: (book value - tax value) x rate / 100; for something owed: (tax value - book value) x rate / 100; each item is rounded. The tables have each item, and then the debt, the asset, and the change since the year before in the profit and in equity. IAS 12 has exceptions that you must leave out of the list yourself: goodwill, most things whose first booking changed neither profit nor taxable income, and shares in companies of the group whose profits will not be paid out soon. Assets are counted in full; whether there will be enough income to use them is for you to judge, and loss_tax_asset helps with losses.

| Input | |
|---|---|
| `items` | Everything with two different values; 500 at most |
| in each row: `name` | What it is |
| in each row: `kind` | What it is. `asset` (something owned), `debt` (something owed) |
| in each row: `book` | Its value in the books, not below 0 |
| in each row: `tax` | Its value for the tax law, not below 0. For something owed: its book value less what the law will accept as a cost later |
| in each row: `percent` | Its own tax rate; left out, it is the rate below. May be left out |
| in each row: `into` | Where the change goes; left out, it is the profit. `profit` (into the profit of the year), `equity` (straight into equity, as for a revaluation); may be left out |
| in each row: `before` | The deferred tax of this item a year ago, a debt above 0, an asset below 0; left out, it is 0. May be left out |
| `percent` | The tax rate that will hold when the difference ends, from 0 to 100 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance deferred_tax --items 'Machines=asset=600000=400000;Land=asset=900000=500000==equity;Warranty=debt=80000=0' --percent 25
```

```
Deferred tax of 3 items at 25%

Items

  item      in the books      for tax   difference  deferred tax  a year ago       change  goes into
  Machines   6,00,000.00  4,00,000.00  2,00,000.00     50,000.00        0.00    50,000.00  profit
  Land       9,00,000.00  5,00,000.00  4,00,000.00   1,00,000.00        0.00  1,00,000.00  equity
  Warranty     80,000.00         0.00   -80,000.00    -20,000.00        0.00   -20,000.00  profit

  total                                              1,30,000.00        0.00  1,30,000.00

Both sides

  what                         amount
  tax debt                1,50,000.00
  tax asset                 20,000.00
  debt less asset         1,30,000.00
  change into the profit    30,000.00
  change into equity      1,00,000.00

Deferred tax of 3 items at 25%

  Machines          (6,00,000 - 4,00,000) x 25 / 100       = 50,000.00
  Land              (9,00,000 - 5,00,000) x 25 / 100       = 1,00,000.00
  Warranty          (0 - 80,000) x 25 / 100                = -20,000.00
  tax debt          50,000 + 1,00,000                      = 1,50,000
  tax asset         20,000                                 = 20,000
                    only as far as there will be enough income to use it
  into the profit   the changes of all items that go there = 30,000
                    a cost when it is above 0
  into equity       the changes of all items that go there = 1,00,000
  deferred tax      1,50,000 - 20,000                      = 1,30,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#deferred_tax?items=Machines%3Dasset%3D600000%3D400000%3BLand%3Dasset%3D900000%3D500000%3D%3Dequity%3BWarranty%3Ddebt%3D80000%3D0&percent=25)

## loss_tax_asset

**How much of old losses may stand in the books as a tax asset (IAS 12)?** It gives the tax asset: the losses that will be used x percent / 100, rounded once. Year by year, in the order of the years, the expected income takes losses, at most most_percent of it. A loss counts only in years after its own, up to and including its last year, and in each year the loss that ends first is used first (one without an end comes last, and of two that are equal the one that stands first). The table has each loss with what is used and what is not.

| Input | |
|---|---|
| `losses` | The losses that are left; 50 at most |
| in each row: `year` | The year of the loss |
| in each row: `amount` | What is left of it, above 0 |
| in each row: `last` | The last year in which it can be used; left out, there is no end. May be left out |
| `incomes` | The taxable income expected in the coming years, with differences that turn round; 50 at most |
| in each row: `year` | The year; each year once |
| in each row: `amount` | The income; 0 or less takes no loss |
| `percent` | The tax rate in percent, from 0 to 100 |
| `most_percent` | How much of an income the losses may take away, in percent, from 0 to 100. Left out: `100` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance loss_tax_asset --losses '2022=500000=2028;2024=800000=2032' --incomes '2027=300000;2028=100000;2029=200000' --percent 25
```

```
Tax asset for 2 old losses at 25%

Losses

  year           loss  last year  will be used  will not be used
  2022    5,00,000.00  2028        4,00,000.00       1,00,000.00
  2024    8,00,000.00  2032        2,00,000.00       6,00,000.00

  total  13,00,000.00              6,00,000.00       7,00,000.00

Years

  year        income     can take  losses used
  2027   3,00,000.00  3,00,000.00  3,00,000.00
  2028   1,00,000.00  1,00,000.00  1,00,000.00
  2029   2,00,000.00  2,00,000.00  2,00,000.00

  total                            6,00,000.00

Tax asset for 2 old losses at 25%

  used in 2027                   at most 3,00,000 x 100 / 100   = 3,00,000
  used in 2028                   at most 1,00,000 x 100 / 100   = 1,00,000
  used in 2029                   at most 2,00,000 x 100 / 100   = 2,00,000
  losses that will be used       3,00,000 + 1,00,000 + 2,00,000 = 6,00,000
  losses that will not be used   13,00,000 - 6,00,000           = 7,00,000
                                 no tax asset for these; they are told in the notes
  tax asset                      6,00,000 x 25 / 100            = 1,50,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#loss_tax_asset?losses=2022%3D500000%3D2028%3B2024%3D800000%3D2032&incomes=2027%3D300000%3B2028%3D100000%3B2029%3D200000&percent=25)

## tax_reconciliation

**Why is the tax in the books not the rate of the law times the profit (IAS 12)?** It gives the real rate in percent: tax / profit x 100, with up to 15 decimals. The table begins with profit x percent / 100, then has each reason in money and in percent of the profit, then what none of them explains, and ends with the tax. A reason of the kind income counts with amount x percent / 100, one of the kind tax counts as it is. Each amount of money is rounded.

| Input | |
|---|---|
| `profit` | The profit before tax; not 0, and below 0 for a loss |
| `percent` | The tax rate of the law in percent, from 0 to 100 |
| `tax` | The whole tax in the books, current and deferred; below 0 when it is an income |
| `reasons` | What makes the difference; 200 at most |
| in each row: `name` | The reason |
| in each row: `amount` | Above 0 when it makes the tax higher, below 0 when it makes it lower |
| in each row: `kind` | What the amount is. `income` (an income without tax (below 0), or a cost that the law does not accept (above 0)), `tax` (an amount of tax, such as another rate abroad) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance tax_reconciliation --profit 1000000 --percent 25 --tax 232000 --reasons 'Fines=40000=income;Income without tax=-100000=income;Lower rate abroad=-3000=tax'
```

```
From 25% of a profit of 1000000 to a tax of 232000

Reasons

  reason                              tax  percent of the profit
  tax at the rate of the law  2,50,000.00                  25.00
  Fines                         10,000.00                   1.00
  Income without tax           -25,000.00                  -2.50
  Lower rate abroad             -3,000.00                  -0.30
  not explained                      0.00                   0.00

  tax in the books            2,32,000.00                  23.20

From 25% of a profit of 10,00,000 to a tax of 2,32,000

  tax at the rate of the law   10,00,000 x 25 / 100                            = 2,50,000.00
  Fines                        40,000 x 25 / 100                               = 10,000.00
  Income without tax           (-1,00,000) x 25 / 100                          = -25,000.00
  Lower rate abroad            -3,000                                          = -3,000.00
  not explained                2,32,000 - (2,50,000 + 10,000 - 25,000 - 3,000) = 0
                               the reasons explain all of it
  real rate                    2,32,000 / 10,00,000 x 100                      = 23.2%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#tax_reconciliation?profit=1000000&percent=25&tax=232000&reasons=Fines%3D40000%3Dincome%3BIncome%20without%20tax%3D-100000%3Dincome%3BLower%20rate%20abroad%3D-3000%3Dtax)

## effective_tax_rate

**Which part of its profit does a company really pay as tax, in the books and in cash?** It gives the rate in the books: tax / profit x 100, with up to 15 decimals. With paid the working also has the rate in cash, paid / profit x 100, and the difference of the two rates. A loss as profit is worked out too, with a note, because such a rate says little.

| Input | |
|---|---|
| `profit` | The profit before tax; not 0 |
| `tax` | The whole tax in the books, current and deferred; below 0 when it is an income |
| `paid` | The tax really paid in the year, from the cash flow statement; below 0 when more came back. May be left out |

```sh
blood-finance effective_tax_rate --profit 1000000 --tax 232000 --paid 180000
```

```
Tax of 2,32,000 on a profit of 10,00,000

  rate in cash        1,80,000 / 10,00,000 x 100              = 18%
  difference          (2,32,000 - 1,80,000) / 10,00,000 x 100 = 5.2%
                      tax that is paid in other years than in the books: deferred tax, and what is still open
  rate in the books   2,32,000 / 10,00,000 x 100              = 23.2%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#effective_tax_rate?profit=1000000&tax=232000&paid=180000)
