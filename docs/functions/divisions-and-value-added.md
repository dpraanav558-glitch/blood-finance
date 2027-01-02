# Divisions and value added

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## division_return

**What return does each division make on the money that it works with (ROI)?** It gives the return of all divisions together in percent: all profits / all assets x 100. The table "Divisions" has the columns division, profit, assets, return (profit / assets x 100), margin (profit / sales x 100), turnover (sales / assets) and, with target, above target (return - target, in points of percent), and a last row total, which takes the sums. Margin x turnover = return. Margin and turnover are empty without sales or with sales of 0; in the row total they are there only when all divisions have sales. Nothing is rounded; the data has 15 decimals, and the table shows two for percents and four for the turnover. The working has the return of each division and "return of all".

| Input | |
|---|---|
| `divisions` | The divisions, each name once; 200 at most. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | The division |
| in each row: `profit` | Its operating profit for a year; below 0 for a loss |
| in each row: `assets` | The money that it works with, above 0: assets less short debts, or what the company's rule says; for an average, give the average |
| in each row: `sales` | Its sales of the year, 0 or more. May be left out |
| `target` | The return that is wanted, in percent. May be left out |

```sh
blood-finance division_return --divisions 'North=120000=800000=1500000;South=90000=450000=900000' --target 16
```

```
Return of divisions

Divisions

  division    profit     assets  return  margin  turnover  above target
  North     1,20,000   8,00,000   15.00    8.00    1.8750         -1.00
  South       90,000   4,50,000   20.00   10.00    2.0000          4.00

  total     2,10,000  12,50,000   16.80    8.75    1.9200          0.80

Return of divisions

  North           1,20,000 / 8,00,000 x 100  = 15%
  South           90,000 / 4,50,000 x 100    = 20%
  all profits     1,20,000 + 90,000          = 2,10,000
  all assets      8,00,000 + 4,50,000        = 12,50,000
  return of all   2,10,000 / 12,50,000 x 100 = 16.8%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#division_return?divisions=North%3D120000%3D800000%3D1500000%3BSouth%3D90000%3D450000%3D900000&target=16)

## residual_income_division

**What does each division earn above the cost of the money that it works with (residual income)?** It gives the residual income of all divisions together. For each one: profit - assets x percent / 100, where the charge is rounded. The table "Divisions" has the columns division, profit, assets, percent, charge, residual income and return (profit / assets x 100, 15 decimals in the data), and a last row total without percent. The working has the residual income of each division and "residual income".

| Input | |
|---|---|
| `divisions` | The divisions, each name once; 200 at most. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | The division |
| in each row: `profit` | Its operating profit for a year; below 0 for a loss |
| in each row: `assets` | The money that it works with, above 0: assets less short debts, or what the company's rule says; for an average, give the average |
| in each row: `percent` | Its own rate, when its risk is different; from 0 to 1000. May be left out |
| `percent` | What the money costs, in percent a year, from 0 to 1000 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance residual_income_division --divisions 'North=120000=800000;South=90000=450000=14' --percent 12
```

```
Residual income of divisions

Divisions

  division    profit     assets  percent       charge  residual income  return
  North     1,20,000   8,00,000       12    96,000.00        24,000.00   15.00
  South       90,000   4,50,000       14    63,000.00        27,000.00   20.00

  total     2,10,000  12,50,000           1,59,000.00        51,000.00   16.80

Residual income of divisions

  charge of North   8,00,000 x 12 / 100 = 96,000.00
  North             1,20,000 - 96,000   = 24,000
  charge of South   4,50,000 x 14 / 100 = 63,000.00
  South             90,000 - 63,000     = 27,000
  residual income   24,000 + 27,000     = 51,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#residual_income_division?divisions=North%3D120000%3D800000%3BSouth%3D90000%3D450000%3D14&percent=12)

## economic_value_added

**Did the company earn more than its capital costs (economic value added)?** It gives profit after tax - capital charge. The working has "profit before tax" (operating_profit + all before_tax), "tax" (tax_percent of it, rounded; below 0 for a loss, because a loss saves tax elsewhere), "profit after tax" (the profit before tax - tax + all after_tax), "capital" (capital + all capital of the corrections), "capital charge" (capital x percent / 100, rounded), "economic value added" and "return on capital" (profit after tax / capital x 100, not rounded). The first and the capital line stand there only when there are corrections. Also known as `eva`.

| Input | |
|---|---|
| `operating_profit` | The operating profit before interest and tax. Money has 10 decimals at most and is not above 1000000000000000 |
| `capital` | The money in the business at the start of the year or on average: equity and loans; above 0 after the corrections |
| `tax_percent` | The tax on the profit, from 0 to 100 |
| `percent` | What the capital costs, in percent a year (WACC), from 0 to 1000 |
| `corrections` | Changes of the books, such as research that is taken as an asset; 100 at most. May be left out |
| in each row: `name` | What it is |
| in each row: `before_tax` | Added to the profit before tax; below 0 to take off. Left out: `0` |
| in each row: `after_tax` | Added to the profit after tax. Left out: `0` |
| in each row: `capital` | Added to the capital. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance economic_value_added --operating_profit 500000 --capital 2000000 --tax_percent 25 --percent 12 --corrections Research=80000==200000
```

```
Economic value added

  profit before tax      5,00,000 + 80,000          = 5,80,000
  capital                20,00,000 + 2,00,000       = 22,00,000
  tax                    5,80,000 x 25 / 100        = 1,45,000.00
                         rounded to 2 places, half up
  profit after tax       5,80,000 - 1,45,000        = 4,35,000
  capital charge         22,00,000 x 12 / 100       = 2,64,000.00
  return on capital      4,35,000 / 22,00,000 x 100 = 19.772727%
  economic value added   4,35,000 - 2,64,000        = 1,71,000
                         what is left after all who gave money got their return
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#economic_value_added?operating_profit=500000&capital=2000000&tax_percent=25&percent=12&corrections=Research%3D80000%3D%3D200000)

## market_value_added

**How much more is the company worth on the market than was put into it (market value added)?** It gives market value - capital, where market value = shares x price, rounded, + other_value. The working has "value of the shares", "market value", "market value added" and "market value to capital" (market value / capital, not rounded). Also known as `mva`.

| Input | |
|---|---|
| `shares` | The number of shares, above 0 |
| `price` | The price of one share, 0 or more |
| `capital` | What was put in, by the books: equity, and loans when other_value has them; above 0 |
| `other_value` | The market value of loans and preference shares, when capital has them; 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance market_value_added --shares 100000 --price 85 --capital 6000000 --other_value 1500000
```

```
Market value added

  value of the shares       1,00,000 x 85           = 85,00,000.00
  market value              85,00,000 + 15,00,000   = 1,00,00,000
  market value to capital   1,00,00,000 / 60,00,000 = 1.666666666667
  market value added        1,00,00,000 - 60,00,000 = 40,00,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#market_value_added?shares=100000&price=85&capital=6000000&other_value=1500000)

## scorecard

**How well did we do over all, when many measures count with different weights?** It gives the score of all measures: the sum of weight x score / the sum of the weights. The score of a measure is (real - from) / (target - from) x 100, but not below 0 and not above most. So from gives 0 and target gives 100, also where less is better: with target=2, from=10 and real=4 the score is 75. The table "Measures" has the columns measure, group, weight, target, real, score and part (weight x score / all weights, so that the parts add up to the value), and a last row total. The table "Groups", when there are groups, has the columns group, weight and score (weighted inside the group), in the order in which they first appear. A group whose weights are all 0 has no score. Nothing is rounded; the data has 15 decimals, and the table shows two.

| Input | |
|---|---|
| `measures` | The measures, each name once; 200 at most |
| in each row: `name` | The measure |
| in each row: `weight` | How much it counts, 0 or more, and not 0 for all |
| in each row: `target` | The number that gives 100 |
| in each row: `real` | What was reached |
| in each row: `from` | The number that gives 0; it must differ from target. Left out: `0` |
| in each row: `group` | The group, such as customers. May be left out |
| `most` | The highest score that one measure can have, such as 100 or 120; from 1 to 1000. Left out: `100` |

```sh
blood-finance scorecard --measures 'Sales growth=30=10=8==Money;Happy customers=30=90=92=50=Customers;Faults=20=2=4=10=Work;Training days=20=5=5==People'
```

```
Scorecard

Measures

  measure          group      weight  target  real   score   part
  Sales growth     Money          30      10     8   80.00  24.00
  Happy customers  Customers      30      90    92  100.00  30.00
  Faults           Work           20       2     4   75.00  15.00
  Training days    People         20       5     5  100.00  20.00

  total                          100                        89.00

Groups

  group      weight   score
  Money          30   80.00
  Customers      30  100.00
  Work           20   75.00
  People         20  100.00

Scorecard

  Sales growth      (8 - 0) / (10 - 0) x 100                        = 80
  Happy customers   (92 - 50) / (90 - 50) x 100                     = 105
                    counted as 100, because a score is from 0 to 100
  Faults            (4 - 10) / (2 - 10) x 100                       = 75
  Training days     (5 - 0) / (5 - 0) x 100                         = 100
  score             (30 x 80 + 30 x 100 + 20 x 75 + 20 x 100) / 100 = 89
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#scorecard?measures=Sales%20growth%3D30%3D10%3D8%3D%3DMoney%3BHappy%20customers%3D30%3D90%3D92%3D50%3DCustomers%3BFaults%3D20%3D2%3D4%3D10%3DWork%3BTraining%20days%3D20%3D5%3D5%3D%3DPeople)

## responsibility_report

**How far was each manager from the budget, for what that manager can change?** It gives the difference of all controlled lines together, above 0 when it is good for the profit: real - budget for income, and budget - real for costs. The table "Lines" has the columns centre, line, budget, real, difference and word (favourable or adverse), for controlled lines. The table "Centres" has one row for each centre, in the order in which they first appear in lines and then in above, with the columns centre, own (the difference of its own controlled lines), below (that of all centres under it) and together. Lines that are not controlled stand in the table "Not controlled", with the same columns as "Lines", and count nowhere else. The working has the difference of each centre with own lines, "controlled" and, when there are any, "not controlled". Nothing is rounded.

| Input | |
|---|---|
| `lines` | The lines; 1000 at most. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `centre` | The centre, or its manager |
| in each row: `name` | The line |
| in each row: `kind` | What it is. `income` (money that is earned), `cost` (money that is spent) |
| in each row: `budget` | The plan |
| in each row: `real` | What it was |
| in each row: `controlled` | Can the manager change it?. Left out: `yes` |
| `above` | Who stands above whom; each centre once, and no circle. May be left out |
| in each row: `centre` | The centre |
| in each row: `above` | The centre above it |

```sh
blood-finance responsibility_report --lines 'Cutting=Wages=cost=50000=52000;Cutting=Rent=cost=10000=12000=no;Sewing=Wages=cost=70000=66500;Works=Repairs=cost=8000=9000' --above 'Cutting=Works;Sewing=Works'
```

```
Responsibility report

Lines

  centre   line     budget    real  difference  word
  Cutting  Wages    50,000  52,000      -2,000  adverse
  Sewing   Wages    70,000  66,500       3,500  favourable
  Works    Repairs   8,000   9,000      -1,000  adverse

Centres

  centre      own  below  together
  Cutting  -2,000      0    -2,000
  Sewing    3,500      0     3,500
  Works    -1,000  1,500       500

Not controlled

  centre   line  budget    real  difference  word
  Cutting  Rent  10,000  12,000      -2,000  adverse

Responsibility report

  Cutting          -2,000                 = -2,000
  Sewing           3,500                  = 3,500
  Works            -1,000                 = -1,000
  not controlled   -2,000                 = -2,000
  controlled       -2,000 + 3,500 - 1,000 = 500
                   favourable
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#responsibility_report?lines=Cutting%3DWages%3Dcost%3D50000%3D52000%3BCutting%3DRent%3Dcost%3D10000%3D12000%3Dno%3BSewing%3DWages%3Dcost%3D70000%3D66500%3BWorks%3DRepairs%3Dcost%3D8000%3D9000&above=Cutting%3DWorks%3BSewing%3DWorks)
