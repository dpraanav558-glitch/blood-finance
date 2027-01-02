# Standards against results

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## material_variance

**Why did the material cost more or less than planned: the price, the use, the mixture or the yield?** It gives the price variance and the usage variance of all materials together. For each material, with SQ = standard, SP = standard_price, AQ = used, AP = price: price = AQ x SP - AQ x AP, or bought x SP - bought x AP with at=purchase; usage = SQ x SP - AQ x SP. Usage has two parts: mix = RQ x SP - AQ x SP and yield = SQ x SP - RQ x SP, where RQ = (all AQ) x SQ / (all SQ) is the quantity in the planned mixture. Mix and yield only mean something when all quantities are in one unit, such as kg. The table "Materials" has the columns material, price, usage, mix, yield, total (price + usage) and word, and a last row total. The working has "standard cost" (SQ x SP), "real cost" (AQ x AP), "price variance", "usage variance", "mix variance", "yield variance" and "total variance". With at=use the total is the standard cost less the real cost. Every product of a quantity and a price is rounded first, and each variance is one such amount less another one, so that all parts add up to the last digit. Above 0 is good for the profit (favourable), below 0 is bad for it (adverse), and the column word says which (none for 0).

| Input | |
|---|---|
| `materials` | The materials, each name once; 200 at most. All quantities are 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `name` | The material |
| in each row: `standard` | How much the real output should have taken (not the planned output) |
| in each row: `standard_price` | The planned price of one unit, 0 or more |
| in each row: `used` | How much was used |
| in each row: `price` | The real price of one unit, 0 or more |
| in each row: `bought` | How much was bought, needed with at=purchase. May be left out |
| `at` | For which quantity the price variance is found. `use` (for what was used, so that all parts add up to the whole difference in cost), `purchase` (for what was bought, so that the stock stands at the standard price); left out: `use` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance material_variance --materials 'A=800=6=900=7;B=200=4=250=5'
```

```
Material variances

Materials

  material      price    usage     mix    yield      total  word
  A           -900.00  -600.00  120.00  -720.00  -1,500.00  adverse
  B           -250.00  -200.00  -80.00  -120.00    -450.00  adverse

  total     -1,150.00  -800.00   40.00  -840.00  -1,950.00  adverse

Material variances

  A, standard cost                800 x 6                 = 4,800.00
  A, in the planned mixture       1,150 x 800 / 1,000 x 6 = 5,520.00
  A, used at the standard price   900 x 6                 = 5,400.00
  A, real cost                    900 x 7                 = 6,300.00
  B, standard cost                200 x 4                 = 800.00
  B, in the planned mixture       1,150 x 200 / 1,000 x 4 = 920.00
  B, used at the standard price   250 x 4                 = 1,000.00
  B, real cost                    250 x 5                 = 1,250.00
  standard cost                   4,800 + 800             = 5,600
  real cost                       6,300 + 1,250           = 7,550
  price variance                  -900 - 250              = -1,150
  usage variance                  -600 - 200              = -800
  mix variance                    120 - 80                = 40
  yield variance                  -720 - 120              = -840
  total variance                  -1,150 - 800            = -1,950
                                  adverse
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#material_variance?materials=A%3D800%3D6%3D900%3D7%3BB%3D200%3D4%3D250%3D5)

## labour_variance

**Why did the wages cost more or less than planned: the rate, idle time, the speed or the mixture of workers?** It gives the total variance: standard x standard_rate - hours x rate, added for all workers. For each group, with SH = standard, SR = standard_rate, H = hours (paid) and W = hours - idle (worked): rate = H x SR - H x rate; idle = W x SR - H x SR, which is never above 0; efficiency = SH x SR - W x SR. Efficiency has two parts: mix = RH x SR - W x SR and yield = SH x SR - RH x SR, where RH = (all W) x SH / (all SH). The table "Workers" has the columns workers, rate, idle, efficiency, mix, yield, total (rate + idle + efficiency) and word, and a last row total. The working has "standard cost", "real cost", "rate variance", "idle variance", "efficiency variance", "mix variance", "yield variance" and "total variance". Every product of a quantity and a price is rounded first, and each variance is one such amount less another one, so that all parts add up to the last digit. Above 0 is good for the profit (favourable), below 0 is bad for it (adverse), and the column word says which (none for 0).

| Input | |
|---|---|
| `workers` | The groups of workers, each name once; 200 at most. All hours are 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `name` | The group |
| in each row: `standard` | The hours that the real output should have taken |
| in each row: `standard_rate` | The planned wage for an hour, 0 or more |
| in each row: `hours` | The hours that were paid, with idle time |
| in each row: `rate` | The real wage for an hour, 0 or more |
| in each row: `idle` | The hours that were paid and in which nobody could work, from 0 to hours. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance labour_variance --workers 'Skilled=500=20=520=21=10;Unskilled=300=12=280=11'
```

```
Wage variances

Workers

  workers       rate     idle  efficiency      mix   yield    total  word
  Skilled    -520.00  -200.00     -200.00  -325.00  125.00  -920.00  adverse
  Unskilled   280.00     0.00      240.00   195.00   45.00   520.00  favourable

  total      -240.00  -200.00       40.00  -130.00  170.00  -400.00  adverse

Wage variances

  Skilled, standard cost                   500 x 20             = 10,000.00
  Skilled, in the planned mixture          790 x 500 / 800 x 20 = 9,875.00
  Skilled, worked at the standard rate     510 x 20             = 10,200.00
  Skilled, real cost                       520 x 21             = 10,920.00
  Skilled, paid at the standard rate       520 x 20             = 10,400.00
  Unskilled, standard cost                 300 x 12             = 3,600.00
  Unskilled, in the planned mixture        790 x 300 / 800 x 12 = 3,555.00
  Unskilled, worked at the standard rate   280 x 12             = 3,360.00
  Unskilled, real cost                     280 x 11             = 3,080.00
  standard cost                            10,000 + 3,600       = 13,600
  real cost                                10,920 + 3,080       = 14,000
  rate variance                            -520 + 280           = -240
  idle variance                            -200 + 0             = -200
  efficiency variance                      -200 + 240           = 40
  mix variance                             -325 + 195           = -130
  yield variance                           125 + 45             = 170
  total variance                           -240 - 200 + 40      = -400
                                           adverse
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#labour_variance?workers=Skilled%3D500%3D20%3D520%3D21%3D10%3BUnskilled%3D300%3D12%3D280%3D11)

## variable_overhead_variance

**Why did the variable overhead cost more or less than planned?** It gives the total variance: standard_hours x rate - overhead. It has two parts: expenditure = hours x rate - overhead, and efficiency = standard_hours x rate - hours x rate. The table "Variances" has the rows expenditure, efficiency and total, with the columns variance, amount and word. The working has "absorbed" (standard_hours x rate), "at the standard rate" (hours x rate), "expenditure variance", "efficiency variance" and "total variance". Every product of a quantity and a price is rounded first, and each variance is one such amount less another one, so that all parts add up to the last digit. Above 0 is good for the profit (favourable), below 0 is bad for it (adverse), and the column word says which (none for 0).

| Input | |
|---|---|
| `standard_hours` | The hours that the real output should have taken, 0 or more, with 10 decimals at most and not above 10000000000 |
| `rate` | The planned variable overhead for an hour, 0 or more |
| `hours` | The hours really worked, 0 or more |
| `overhead` | The variable overhead that was really paid, 0 or more |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance variable_overhead_variance --standard_hours 4800 --rate 5 --hours 5000 --overhead 26000
```

```
Variable overhead variances

Variances

  variance        amount  word
  expenditure  -1,000.00  adverse
  efficiency   -1,000.00  adverse

  total        -2,000.00  adverse

Variable overhead variances

  absorbed               4,800 x 5       = 24,000.00
  at the standard rate   5,000 x 5       = 25,000.00
  expenditure variance   25,000 - 26,000 = -1,000
  efficiency variance    24,000 - 25,000 = -1,000
  total variance         -1,000 - 1,000  = -2,000
                         adverse
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#variable_overhead_variance?standard_hours=4800&rate=5&hours=5000&overhead=26000)

## fixed_overhead_variance

**Why was too much or too little fixed overhead charged to the products?** It gives the total variance: absorbed - overhead, where absorbed = budget x standard_hours / budget_hours. It has two parts: expenditure = budget - overhead, and volume = absorbed - budget. Volume has two or three parts: efficiency = absorbed - budget x hours / budget_hours; capacity = budget x hours / budget_hours - budget. With days and budget_days a part of the capacity is the calendar: calendar = budget x days / budget_days - budget, and capacity = budget x hours / budget_hours - budget x days / budget_days. The table "Variances" has the rows expenditure, efficiency, capacity, calendar (only with days), volume and total, with the columns variance, amount and word. The working has "absorbed", "for the hours worked", "for the days worked" (only with days) and a line "... variance" for each row. Every product of a quantity and a price is rounded first, and each variance is one such amount less another one, so that all parts add up to the last digit. Above 0 is good for the profit (favourable), below 0 is bad for it (adverse), and the column word says which (none for 0).

| Input | |
|---|---|
| `budget` | The planned fixed overhead of the period, 0 or more |
| `budget_hours` | The planned hours of the period, above 0 |
| `standard_hours` | The hours that the real output should have taken, 0 or more; for planning by units, give units in all three |
| `hours` | The hours really worked, 0 or more |
| `overhead` | The fixed overhead that was really paid, 0 or more |
| `budget_days` | The planned working days, above 0; together with days. May be left out |
| `days` | The real working days, 0 or more. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance fixed_overhead_variance --budget 50000 --budget_hours 10000 --standard_hours 9800 --hours 10200 --overhead 52000 --budget_days 25 --days 26
```

```
Fixed overhead variances

Variances

  variance        amount  word
  expenditure  -2,000.00  adverse
  efficiency   -2,000.00  adverse
  capacity     -1,000.00  adverse
  calendar      2,000.00  favourable
  volume       -1,000.00  adverse

  total        -3,000.00  adverse

Fixed overhead variances

  absorbed               50,000 x 9,800 / 10,000  = 49,000.00
  for the hours worked   50,000 x 10,200 / 10,000 = 51,000.00
  for the days worked    50,000 x 26 / 25         = 52,000.00
  expenditure variance   50,000 - 52,000          = -2,000
  efficiency variance    49,000 - 51,000          = -2,000
  capacity variance      51,000 - 52,000          = -1,000
  calendar variance      52,000 - 50,000          = 2,000
  volume variance        49,000 - 50,000          = -1,000
  total variance         -2,000 - 1,000           = -3,000
                         adverse
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#fixed_overhead_variance?budget=50000&budget_hours=10000&standard_hours=9800&hours=10200&overhead=52000&budget_days=25&days=26)

## sales_variance

**Why did sales or their profit differ from the plan: prices, quantities, or the mixture of products?** It gives the total variance: price + volume of all products. For each product, with BQ = budget_quantity, BP = budget_price, AQ = quantity and AP = price: price = AQ x AP - AQ x BP. Volume = AQ x U - BQ x U, where U is BP with on=revenue, and BP - cost with on=margin. Volume has two parts: mix = AQ x U - RQ x U and quantity = RQ x U - BQ x U, where RQ = (all AQ) x BQ / (all BQ). The table "Products" has the columns product, price, volume, mix, quantity, total (price + volume) and word, and a last row total. The working has "price variance", "volume variance", "mix variance", "quantity variance" and "total variance". With on=revenue the total is the real sales less the planned sales; with on=margin it is the real quantity at (AP - cost) less the planned quantity at (BP - cost), so costs are taken as planned. Every product of a quantity and a price is rounded first, and each variance is one such amount less another one, so that all parts add up to the last digit. Above 0 is good for the profit (favourable), below 0 is bad for it (adverse), and the column word says which (none for 0).

| Input | |
|---|---|
| `products` | The products, each name once; 200 at most. All quantities are 0 or more, with 10 decimals at most and not above 10000000000, and the planned ones are not all 0 |
| in each row: `name` | The product |
| in each row: `budget_quantity` | How many were planned |
| in each row: `budget_price` | The planned price, 0 or more |
| in each row: `quantity` | How many were sold |
| in each row: `price` | The real price, 0 or more |
| in each row: `cost` | The standard cost of one, needed with on=margin; may be above the price. May be left out |
| `on` | What is measured. `revenue` (the sales), `margin` (the profit at standard cost) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance sales_variance --products 'X=1000=50=1100=48=30;Y=500=80=450=82=60' --on margin
```

```
Sales variances, on the margin

Products

  product      price     volume        mix  quantity    total  word
  X        -2,200.00   2,000.00   1,333.33    666.67  -200.00  adverse
  Y           900.00  -1,000.00  -1,333.33    333.33  -100.00  adverse

  total    -1,300.00   1,000.00       0.00  1,000.00  -300.00  adverse

Sales variances, on the margin

  X, planned margin               50 - 30                    = 20
  X, planned                      1,000 x 20                 = 20,000.00
  X, in the planned mixture       1,550 x 1,000 / 1,500 x 20 = 20,666.67
                                  rounded to 2 places, half up; before that it is 20,666.6667
  X, sold at the planned margin   1,100 x 20                 = 22,000.00
  X, real sales                   1,100 x 48                 = 52,800.00
  X, sales at the planned price   1,100 x 50                 = 55,000.00
  Y, planned margin               80 - 60                    = 20
  Y, planned                      500 x 20                   = 10,000.00
  Y, in the planned mixture       1,550 x 500 / 1,500 x 20   = 10,333.33
                                  rounded to 2 places, half up; before that it is 10,333.3333
  Y, sold at the planned margin   450 x 20                   = 9,000.00
  Y, real sales                   450 x 82                   = 36,900.00
  Y, sales at the planned price   450 x 80                   = 36,000.00
  price variance                  -2,200 + 900               = -1,300
  volume variance                 2,000 - 1,000              = 1,000
  mix variance                    1,333.33 - 1,333.33        = 0
  quantity variance               666.67 + 333.33            = 1,000
  total variance                  -1,300 + 1,000             = -300
                                  adverse
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#sales_variance?products=X%3D1000%3D50%3D1100%3D48%3D30%3BY%3D500%3D80%3D450%3D82%3D60&on=margin)

## planning_variance

**How much of a cost variance comes from a wrong plan, and how much from the work itself?** It gives the planning part: what came from the plan alone. SQ = quantity, SP = price, RQ = right_quantity, RP = right_price, AQ = used, AP = paid. With by=right: planning price = RQ x SP - RQ x RP, planning usage = SQ x SP - RQ x SP, running price = AQ x RP - AQ x AP, running usage = RQ x RP - AQ x RP; so planning is the old standard cost less the right one, and running is the right one less the real cost. With by=first: planning price = AQ x SP - AQ x RP, planning usage = SQ x SP - RQ x SP, running price = AQ x RP - AQ x AP, running usage = RQ x SP - AQ x SP; so the two price parts add up to the usual price variance, and the two usage parts to the usual usage variance. Both ways have the same total, SQ x SP - AQ x AP. The table "Variances" has the rows planning price, planning usage, planning, running price, running usage, running and total, with the columns variance, amount and word. The working has the same names. Every product of a quantity and a price is rounded first, and each variance is one such amount less another one, so that all parts add up to the last digit. Above 0 is good for the profit (favourable), below 0 is bad for it (adverse), and the column word says which (none for 0).

| Input | |
|---|---|
| `quantity` | What the real output should have taken by the old standard, 0 or more, with 10 decimals at most and not above 10000000000 |
| `price` | The old standard price, 0 or more |
| `right_quantity` | What it should have taken by a standard that knows what is known now, 0 or more |
| `right_price` | The price that would have been right, 0 or more |
| `used` | How much was really used, 0 or more |
| `paid` | The real price of one unit, 0 or more |
| `by` | Against which standard the running part is measured; books differ. `right` (everything of it against the right standard), `first` (the usage at the old price, so that the usual variances are split) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance planning_variance --quantity 1000 --price 10 --right_quantity 1100 --right_price 12 --used 1150 --paid 11.5 --by right
```

```
Planning and running variances

Variances

  variance           amount  word
  planning price  -2,200.00  adverse
  planning usage  -1,000.00  adverse
  planning        -3,200.00  adverse
  running price      575.00  favourable
  running usage     -600.00  adverse
  running            -25.00  adverse

  total           -3,225.00  adverse

Planning and running variances

  old standard cost                 1,000 x 10      = 10,000.00
  right quantity at the old price   1,100 x 10      = 11,000.00
  used at the right price           1,150 x 12      = 13,800.00
  real cost                         1,150 x 11.5    = 13,225.00
  right standard cost               1,100 x 12      = 13,200.00
  planning price                    11,000 - 13,200 = -2,200
  planning usage                    10,000 - 11,000 = -1,000
  running price                     13,800 - 13,225 = 575
  running usage                     13,200 - 13,800 = -600
  running                           575 - 600       = -25
  total                             10,000 - 13,225 = -3,225
  planning                          -2,200 - 1,000  = -3,200
                                    adverse
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#planning_variance?quantity=1000&price=10&right_quantity=1100&right_price=12&used=1150&paid=11.5&by=right)

## profit_bridge

**How do I get from the planned profit to the real profit, step by step?** It gives the real profit: real when it is given, otherwise budget and all steps added. The table "Bridge" has the columns what, amount, profit so far and word: a first row budget profit, a row for each step, a row not explained when real is given and differs from the sum, and a last row real profit. The working has "favourable" (the steps above 0 added), "adverse" (those below 0 added), "explained profit" (budget + steps), "not explained" (real - explained profit, only when real is given) and "real profit". Nothing is rounded. Above 0 is good for the profit (favourable), below 0 is bad for it (adverse), and the column word says which (none for 0).

| Input | |
|---|---|
| `budget` | The planned profit, below 0 for a loss. Money has 10 decimals at most and is not above 1000000000000000 |
| `steps` | The variances, each name once; 1000 at most |
| in each row: `name` | What it is |
| in each row: `amount` | The variance, above 0 when it is good for the profit |
| `real` | The real profit of the books, to compare with. May be left out |

```sh
blood-finance profit_bridge --budget 100000 --steps 'Sales volume=12000;Sales price=-5000;Material price=-3500;Wage efficiency=1800' --real 105000
```

```
From the planned profit to the real profit

Bridge

  what               amount  profit so far  word
  budget profit    1,00,000       1,00,000
  Sales volume       12,000       1,12,000  favourable
  Sales price        -5,000       1,07,000  adverse
  Material price     -3,500       1,03,500  adverse
  Wage efficiency     1,800       1,05,300  favourable
  not explained        -300       1,05,000  adverse

  real profit                     1,05,000

From the planned profit to the real profit

  favourable         12,000 + 1,800            = 13,800
  adverse            -5,000 - 3,500            = -8,500
  explained profit   1,00,000 + 13,800 - 8,500 = 1,05,300
  not explained      1,05,000 - 1,05,300       = -300
  real profit        1,05,300 - 300            = 1,05,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#profit_bridge?budget=100000&steps=Sales%20volume%3D12000%3BSales%20price%3D-5000%3BMaterial%20price%3D-3500%3BWage%20efficiency%3D1800&real=105000)

## variance_control

**Which variances are worth a closer look?** It gives the number of rows that are worth a look. The difference of a row is real - standard; its size counts, not its sign. Up to four tests are made, each only when its limit is given: amount: the size is not below amount; percent: the size is not below percent of the size of standard (with a standard of 0 every difference passes); times: the size is not below times x deviation, for rows with a deviation; look_cost: look_cost + chance x correct_cost is below chance x loss, for rows with a chance and a loss. With need=any one test that passes is enough; with need=all every test that can be made for the row must pass. A row without any test is not worth a look, and neither is a row with a difference of 0: for it no test is made. The table "Variances" has the columns name, standard, real, difference, percent (the size of the difference in percent of the size of standard, 15 decimals in the data, empty for a standard of 0), tests passed (such as amount, percent) and look (yes or no). The working has one line for each row with its difference, and "worth a look".

| Input | |
|---|---|
| `costs` | What is watched, each name once; 1000 at most |
| in each row: `name` | What it is |
| in each row: `standard` | The planned amount. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `real` | The real amount |
| in each row: `deviation` | The standard deviation of this amount when all is well, above 0. May be left out |
| in each row: `chance` | The chance that something is wrong, in percent, from 0 to 100. May be left out |
| in each row: `loss` | What it costs when something is wrong and nobody looks, 0 or more. May be left out |
| `amount` | The smallest difference that matters, 0 or more. May be left out |
| `percent` | The smallest difference that matters, in percent of the standard, 0 or more. May be left out |
| `times` | How many standard deviations matter, such as 2 or 3; above 0. May be left out |
| `look_cost` | What a closer look costs, 0 or more. May be left out |
| `correct_cost` | What it costs to put a fault right, 0 or more. Left out: `0` |
| `need` | How many tests must pass. `any` (one of them), `all` (all that can be made); left out: `any` |

```sh
blood-finance variance_control --costs 'Steel=50000=53500;Power=8000=8300;Wages=30000=27900' --amount 2000 --percent 5 --need all
```

```
Variances that are worth a look

Variances

  name   standard    real  difference  percent  tests passed     look
  Steel    50,000  53,500       3,500     7.00  amount, percent  yes
  Power     8,000   8,300         300     3.75                   no
  Wages    30,000  27,900      -2,100     7.00  amount, percent  yes

Variances that are worth a look

  Steel          53,500 - 50,000  = 3,500
                 passed: amount, percent
  Power          8,300 - 8,000    = 300
                 no test passed
  Wages          27,900 - 30,000  = -2,100
                 passed: amount, percent
  worth a look   all tests passed = 2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#variance_control?costs=Steel%3D50000%3D53500%3BPower%3D8000%3D8300%3BWages%3D30000%3D27900&amount=2000&percent=5&need=all)
