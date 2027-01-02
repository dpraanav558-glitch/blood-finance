# Foreign money in the books

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## foreign_deal

**What does a deal in another currency gain or lose until it is paid (IAS 21)?** It gives the exchange gain from the first day to the last one, below 0 for a loss. At each rate the amount is worth amount x rate, rounded; the gain of a step is the new value less the one before, and the other way round when you owe the money. The goods, the sale or the service keep the value of the first day; only the debt changes. The table has each step, so that each year gets its own gain.

| Input | |
|---|---|
| `amount` | The amount in the other currency, above 0 |
| `rates` | What one unit of the other currency costs: on the day of the deal, at each end of a year in between, and on the day of payment; from 2 to 100 numbers above 0 |
| `side` | Who pays. `receive` (you get the money), `pay` (you owe the money) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance foreign_deal --amount 10000 --rates '83 84.5 82' --side receive
```

```
10000 in another currency, to be received

Steps

  step                    rate        worth        gain
  on the day of the deal    83  8,30,000.00
  at the end of year 1    84.5  8,45,000.00   15,000.00
  on the day of payment     82  8,20,000.00  -25,000.00

  total                                      -10,000.00

10,000 in another currency, to be received

  on the day of the deal   10,000 x 83         = 8,30,000.00
                           the goods or the service keep this value
  at the end of year 1     10,000 x 84.5       = 8,45,000.00
  gain                     8,45,000 - 8,30,000 = 15,000.00
  on the day of payment    10,000 x 82         = 8,20,000.00
  gain                     8,20,000 - 8,45,000 = -25,000.00
  gain of all steps        15,000 - 25,000     = -10,000
                           below 0, so it is a loss; into the profit, each step in its own year
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#foreign_deal?amount=10000&rates=83%2084.5%2082&side=receive)

## restate_balances

**How do balances in other currencies stand at the end of a year, and what goes into the profit (IAS 21, paragraph 23)?** It gives the exchange gain that goes into the profit, below 0 for a loss: the sum of the differences of all rows of the kind money. Each new value is amount x rate, rounded, and the difference is the new value less book. kind=cost: the value stays as it is in the books, and its rate is not used. kind=fair: amount is the new fair value in the other currency and is turned at the rate of its day; the difference goes where the change of that fair value goes, so it is shown apart. Debts are below 0 in amount and in book.

| Input | |
|---|---|
| `items` | The balances; 500 at most |
| in each row: `name` | What it is |
| in each row: `kind` | How it is treated. `money` (cash, and what is paid or received in money), `cost` (things at cost, such as stock, plant and advances paid), `fair` (things at fair value) |
| in each row: `amount` | The amount in the other currency; a debt is below 0 |
| in each row: `book` | What it stands for in the own books now; a debt is below 0 |
| in each row: `rate` | What one unit of that currency costs at the end of the year, above 0; for the kind cost it may be left out. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance restate_balances --items 'Bank=money=5000=410000=84;Supplier=money=-2000=-166000=84;Machine=cost=10000=800000;Shares=fair=1200=90000=84'
```

```
Balances in other currencies at the end of a year

Balances

  balance   treated as  amount  rate  in the books     new value  difference
  Bank      money        5,000    84      4,10,000   4,20,000.00      10,000
  Supplier  money       -2,000    84     -1,66,000  -1,68,000.00      -2,000
  Machine   cost        10,000            8,00,000      8,00,000           0
  Shares    fair value   1,200    84        90,000   1,00,800.00      10,800

Balances in other currencies at the end of a year

  Bank                         5,000 x 84                = 4,20,000.00
  difference of Bank           4,20,000 - 4,10,000       = 10,000
  Supplier                     (-2,000) x 84             = -1,68,000.00
  difference of Supplier       (-1,68,000) - (-1,66,000) = -2,000
  Shares                       1,200 x 84                = 1,00,800.00
  difference of Shares         1,00,800 - 90,000         = 10,800
                               it goes where the change of the fair value goes
  differences of fair values   10,800                    = 10,800
  gain in the profit           10,000 - 2,000            = 8,000
                               only from money and debts in money
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#restate_balances?items=Bank%3Dmoney%3D5000%3D410000%3D84%3BSupplier%3Dmoney%3D-2000%3D-166000%3D84%3BMachine%3Dcost%3D10000%3D800000%3BShares%3Dfair%3D1200%3D90000%3D84)

## translate_statements

**How do the accounts of a foreign company look in the currency of the group (closing rate method, IAS 21, paragraph 39)?** It gives the currency translation reserve that makes the balance sheet fit, a part of equity, below 0 for a loss: assets - liabilities - equity - profit, all in the currency of the group. Assets and liabilities are turned at closing_rate; income and expenses at average_rate, or at their own rate; each line of equity at its own rate, or it has its amount in home, such as profits kept from earlier years. Each line is rounded. The reserve is that of all years until now. The table has each line with its rate, the profit, the reserve, and the working shows the reserve a second time from equity and profit, without rounding, when no line has home. It is refused when the accounts do not balance in their own currency.

| Input | |
|---|---|
| `lines` | The accounts of the foreign company; 500 lines at most; assets = liabilities + equity + income - expenses |
| in each row: `name` | The line; each name once |
| in each row: `kind` | What it is. `asset` (what the company has), `liability` (what it owes), `equity` (capital and reserves, without the profit of this year; a loss or a dividend is below 0), `income` (income of the year), `expense` (expenses of the year, above 0) |
| in each row: `amount` | The amount in the currency of the company |
| in each row: `rate` | Its own rate, above 0: for equity the rate of the day it arose, for income and expenses only when it is not the average; not for assets and liabilities. May be left out |
| in each row: `home` | Only for equity: the amount in the currency of the group, in place of a rate. May be left out |
| `closing_rate` | What one unit of the company's currency costs in the currency of the group on the last day, above 0 |
| `average_rate` | The same as an average of the year, above 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance translate_statements --lines 'Plant=asset=800;Cash=asset=400;Loan=liability=300;Capital=equity=500=70;Old profits=equity=200==15000;Sales=income=1000;Costs=expense=800' --closing_rate 80 --average_rate 78
```

```
Accounts of a foreign company, turned at the closing rate of 80

Accounts

  line                          kind       amount  rate     turned
  Plant                         asset         800    80  64,000.00
  Cash                          asset         400    80  32,000.00
  Loan                          liability     300    80  24,000.00
  Capital                       equity        500    70  35,000.00
  Old profits                   equity        200           15,000
  Sales                         income      1,000    78  78,000.00
  Costs                         expense       800    78  62,400.00
  profit of the year            equity                      15,600
  currency translation reserve  equity                       6,400

Accounts of a foreign company, turned at the closing rate of 80

  Plant                          800 x 80                          = 64,000.00
  Cash                           400 x 80                          = 32,000.00
  Loan                           300 x 80                          = 24,000.00
  Capital                        500 x 70                          = 35,000.00
  Sales                          1,000 x 78                        = 78,000.00
  Costs                          800 x 78                          = 62,400.00
  assets                         all assets added                  = 96,000
  liabilities                    all liabilities added             = 24,000
  equity                         all lines of equity added         = 50,000
  profit                         78,000 - 62,400                   = 15,600
  currency translation reserve   96,000 - 24,000 - 50,000 - 15,600 = 6,400
                                 a part of equity, other comprehensive income, for all years until now
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#translate_statements?lines=Plant%3Dasset%3D800%3BCash%3Dasset%3D400%3BLoan%3Dliability%3D300%3BCapital%3Dequity%3D500%3D70%3BOld%20profits%3Dequity%3D200%3D%3D15000%3BSales%3Dincome%3D1000%3BCosts%3Dexpense%3D800&closing_rate=80&average_rate=78)

## translate_temporal

**How do the accounts of a foreign company look when it is treated like a part of the parent (temporal method)?** It gives the exchange gain that goes into the profit, below 0 for a loss: assets - liabilities - equity - profit before it, all in the currency of the parent. Money items are turned at closing_rate. All other assets and debts need their own rate, that of the day they arose; so does equity, or it has its amount in home. Income and expenses are turned at average_rate, or at their own rate: depreciation and goods used take the rate of the asset. Each line is rounded. The working has the profit before and after the gain. It is refused when the accounts do not balance in their own currency.

| Input | |
|---|---|
| `lines` | The accounts of the foreign company; 500 lines at most; assets = liabilities + equity + income - expenses |
| in each row: `name` | The line; each name once |
| in each row: `kind` | What it is. `money-asset` (cash, and what others pay in money, such as receivables), `money-debt` (what is owed in money, such as loans and payables), `other-asset` (things and rights at cost, such as stock, plant and goodwill), `other-debt` (what is owed in goods or services, such as advances received), `equity` (capital and reserves, without the profit of this year), `income` (income of the year), `expense` (expenses of the year, above 0) |
| in each row: `amount` | The amount in the currency of the company |
| in each row: `rate` | Its own rate, above 0; needed for other-asset, other-debt and equity, and not for money items. May be left out |
| in each row: `home` | Only for equity: the amount in the currency of the parent, in place of a rate. May be left out |
| `closing_rate` | What one unit of the company's currency costs in the currency of the parent on the last day, above 0 |
| `average_rate` | The same as an average of the year, above 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance translate_temporal --lines 'Plant=other-asset=800=70;Cash=money-asset=400;Loan=money-debt=300;Capital=equity=700=70;Sales=income=1000;Depreciation=expense=100=70;Costs=expense=700' --closing_rate 80 --average_rate 78
```

```
Accounts of a foreign company that works like a part of the parent, closing rate 80

Accounts

  line                           kind       amount  rate     turned
  Plant                          asset         800    70  56,000.00
  Cash                           asset         400    80  32,000.00
  Loan                           liability     300    80  24,000.00
  Capital                        equity        700    70  49,000.00
  Sales                          income      1,000    78  78,000.00
  Depreciation                   expense       100    70   7,000.00
  Costs                          expense       700    78  54,600.00
  exchange gain                  income                      -1,400
  profit with the exchange gain  equity                      15,000

Accounts of a foreign company that works like a part of the parent, closing rate 80

  Plant                             800 x 70                          = 56,000.00
  Cash                              400 x 80                          = 32,000.00
  Loan                              300 x 80                          = 24,000.00
  Capital                           700 x 70                          = 49,000.00
  Sales                             1,000 x 78                        = 78,000.00
  Depreciation                      100 x 70                          = 7,000.00
  Costs                             700 x 78                          = 54,600.00
  assets                            all assets added                  = 88,000
  liabilities                       all liabilities added             = 24,000
  equity                            all lines of equity added         = 49,000
  profit before the exchange gain   78,000 - 61,600                   = 16,400
  exchange gain                     88,000 - 24,000 - 49,000 - 16,400 = -1,400
                                    below 0, so it is a loss; into the profit
  profit with the exchange gain     16,400 + (-1,400)                 = 15,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#translate_temporal?lines=Plant%3Dother-asset%3D800%3D70%3BCash%3Dmoney-asset%3D400%3BLoan%3Dmoney-debt%3D300%3BCapital%3Dequity%3D700%3D70%3BSales%3Dincome%3D1000%3BDepreciation%3Dexpense%3D100%3D70%3BCosts%3Dexpense%3D700&closing_rate=80&average_rate=78)

## hyperinflation

**How do accounts look in money of the last day when prices rise very fast (IAS 29)?** It gives the gain on the money items, below 0 for a loss: assets - liabilities - equity - profit before it, all in money of the last day. It goes into the profit. Money items stay as they are. Every other asset and debt, and each line of equity, is amount x closing_index / its index, where its index is that of the day it was bought or paid in; what stands at its value of the last day already has closing_index as its index. Income and expenses are amount x closing_index / average_index, or their own index, such as that of the asset for depreciation. Each line is rounded. Who owes more money than he has gains. A line of equity may have its amount in money of the last day in home. It is refused when the accounts do not balance before. Also known as `ias29`.

| Input | |
|---|---|
| `lines` | The accounts at their old values; 500 lines at most; assets = liabilities + equity + income - expenses |
| in each row: `name` | The line; each name once |
| in each row: `kind` | What it is. `money-asset` (cash, and what others pay in money, such as receivables), `money-debt` (what is owed in money, such as loans and payables), `other-asset` (things and rights at cost, such as stock, plant and goodwill), `other-debt` (what is owed in goods or services, such as advances received), `equity` (capital and reserves, without the profit of this year), `income` (income of the year), `expense` (expenses of the year, above 0) |
| in each row: `amount` | The amount in the books |
| in each row: `index` | The price index of its day, above 0; needed for other-asset, other-debt and equity, and not for money items. May be left out |
| in each row: `home` | Only for equity: the amount in money of the last day, in place of an index. May be left out |
| `closing_index` | The price index on the last day, above 0 |
| `average_index` | The price index as an average of the year, above 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance hyperinflation --lines 'Plant=other-asset=800=100;Cash=money-asset=400;Loan=money-debt=300;Capital=equity=700=100;Sales=income=1000;Depreciation=expense=100=100;Costs=expense=700' --closing_index 200 --average_index 160
```

```
Accounts in money of the last day, with a price index of 200

Accounts

  line                           kind       amount  index    turned
  Plant                          asset         800    100  1,600.00
  Cash                           asset         400    200    400.00
  Loan                           liability     300    200    300.00
  Capital                        equity        700    100  1,400.00
  Sales                          income      1,000    160  1,250.00
  Depreciation                   expense       100    100    200.00
  Costs                          expense       700    160    875.00
  gain on money                  income                         125
  profit with the gain on money  equity                         300

Accounts in money of the last day, with a price index of 200

  Plant                             800 x 200 / 100           = 1,600.00
  Cash                              400 x 200 / 200           = 400.00
  Loan                              300 x 200 / 200           = 300.00
  Capital                           700 x 200 / 100           = 1,400.00
  Sales                             1,000 x 200 / 160         = 1,250.00
  Depreciation                      100 x 200 / 100           = 200.00
  Costs                             700 x 200 / 160           = 875.00
  assets                            all assets added          = 2,000
  liabilities                       all liabilities added     = 300
  equity                            all lines of equity added = 1,400
  profit before the gain on money   1,250 - 1,075             = 175
  gain on money                     2,000 - 300 - 1,400 - 175 = 125
                                    into the profit
  profit with the gain on money     175 + 125                 = 300
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#hyperinflation?lines=Plant%3Dother-asset%3D800%3D100%3BCash%3Dmoney-asset%3D400%3BLoan%3Dmoney-debt%3D300%3BCapital%3Dequity%3D700%3D100%3BSales%3Dincome%3D1000%3BDepreciation%3Dexpense%3D100%3D100%3BCosts%3Dexpense%3D700&closing_index=200&average_index=160)
