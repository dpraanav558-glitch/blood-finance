# Working capital

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## working_capital_need

**How much money does my business tie up, from paying for material to being paid by customers?** It gives the working capital that is needed. One day is an amount of the year / year_days. Material in store = materials x material_days / year_days. Work in process = (materials + (wages + overheads) x done_percent / 100) x process_days / year_days. Finished goods = (materials + wages + overheads) x finished_days / year_days. Customers = (the same cost, or sales with customers_at=sales) x customer_days / year_days. Less: suppliers = materials x supplier_days / year_days, wages owed = wages x wage_days / year_days and overheads owed = overheads x overhead_days / year_days. Then cash is added, and safety = safety_percent of (all that, with cash), and 0 when that is below 0. Each amount is rounded, and sums are made of rounded amounts. The table "Need" has the columns line, a year (the yearly amount that counts), days and amount; what is owed has a minus. The working has all lines, "tied up", "owed", "before safety", "safety", "working capital" and "days from paying to being paid" (material + process + finished + customer - supplier days), which is not the value.

| Input | |
|---|---|
| `materials` | The material used in a year at cost, 0 or more. Money has 10 decimals at most and is not above 1000000000000000 |
| `wages` | The wages of a year, 0 or more |
| `overheads` | The other costs of a year that cost cash, without depreciation, 0 or more |
| `material_days` | How long material lies in store, 0 or more |
| `process_days` | How long it takes to make the goods |
| `finished_days` | How long finished goods lie in store |
| `customer_days` | How long customers take to pay |
| `supplier_days` | How long suppliers wait for their money |
| `wage_days` | How long wages are owed. Left out: `0` |
| `overhead_days` | How long overheads are owed. Left out: `0` |
| `done_percent` | How far wages and overheads are spent in work in process, from 0 to 100. Left out: `50` |
| `customers_at` | How the bills of customers are counted. `cost` (at what the goods cost, because only that is tied up), `sales` (at the sale price); left out: `cost` |
| `sales` | The credit sales of a year, needed with customers_at=sales. May be left out |
| `cash` | The cash that must be there, 0 or more. Left out: `0` |
| `safety_percent` | An addition for what is not foreseen, from 0 to 100. Left out: `0` |
| `year_days` | The days of a year that are counted, such as 365 or 360; from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance working_capital_need --materials 1200000 --wages 600000 --overheads 300000 --material_days 30 --process_days 15 --finished_days 20 --customer_days 45 --supplier_days 30 --wage_days 15 --cash 50000 --safety_percent 10 --year_days 360
```

```
Need for working capital

Need

  line                     a year  days        amount
  material in store  12,00,000.00    30   1,00,000.00
  work in process    16,50,000.00    15     68,750.00
  finished goods     21,00,000.00    20   1,16,666.67
  customers          21,00,000.00    45   2,62,500.00
  suppliers          12,00,000.00    30  -1,00,000.00
  wages owed          6,00,000.00    15    -25,000.00
  overheads owed      3,00,000.00     0          0.00
  cash                                      50,000.00
  safety                                    47,291.67

  working capital                         5,20,208.34

Need for working capital

  wages and overheads              6,00,000 + 3,00,000                        = 9,00,000
  cost of a year                   12,00,000 + 9,00,000                       = 21,00,000
  cost in work in process          12,00,000 + 9,00,000 x 50 / 100            = 16,50,000
  material in store                12,00,000 x 30 / 360                       = 1,00,000.00
  work in process                  16,50,000 x 15 / 360                       = 68,750.00
  finished goods                   21,00,000 x 20 / 360                       = 1,16,666.67
                                   rounded to 2 places, half up; before that it is 1,16,666.6667
  customers                        21,00,000 x 45 / 360                       = 2,62,500.00
  suppliers                        12,00,000 x 30 / 360                       = 1,00,000.00
  wages owed                       6,00,000 x 15 / 360                        = 25,000.00
  overheads owed                   3,00,000 x 0 / 360                         = 0.00
  tied up                          1,00,000 + 68,750 + 1,16,666.67 + 2,62,500 = 5,47,916.67
  owed                             1,00,000 + 25,000 + 0                      = 1,25,000
  before safety                    5,47,916.67 - 1,25,000 + 50,000            = 4,72,916.67
  safety                           4,72,916.67 x 10 / 100                     = 47,291.67
                                   rounded to 2 places, half up; before that it is 47,291.667
  days from paying to being paid   30 + 15 + 20 + 45 - 30                     = 80
  working capital                  4,72,916.67 + 47,291.67                    = 5,20,208.34
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#working_capital_need?materials=1200000&wages=600000&overheads=300000&material_days=30&process_days=15&finished_days=20&customer_days=45&supplier_days=30&wage_days=15&cash=50000&safety_percent=10&year_days=360)

## drawing_power

**How much may I draw from the bank against my stock and the bills of my customers?** It gives the drawing power: the sum of the parts of all rows, but not more than limit when it is given. The part of a row = (amount - not_counted - owed) x (100 - margin_percent) / 100, rounded, and 0 when more is owed than is there. The table "Security" has the columns what, amount, not counted, owed, counted, margin in percent and drawing power, and a last row total. The working has the part of each row, "security" (all parts added), with used also "still free" (drawing power - used; below 0 it must be paid back), and last "drawing power".

| Input | |
|---|---|
| `security` | What the bank takes as security, each name once; 100 at most. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | Such as stock, or bills of customers |
| in each row: `amount` | What it is worth, 0 or more |
| in each row: `margin_percent` | The part that the bank does not lend, from 0 to 100 |
| in each row: `not_counted` | What the bank leaves out, such as old stock or bills older than 90 days; from 0 to amount. Left out: `0` |
| in each row: `owed` | What is not yet paid for it, such as the suppliers of the stock; 0 or more. Left out: `0` |
| `limit` | The limit that the bank has agreed to, 0 or more. May be left out |
| `used` | What is drawn already, 0 or more. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance drawing_power --security 'Stock=1000000=25=50000=300000;Bills=800000=40=100000' --limit 850000 --used 700000
```

```
Drawing power

Security

  what         amount  not counted         owed       counted  margin in percent  drawing power
  Stock  10,00,000.00    50,000.00  3,00,000.00   6,50,000.00                 25    4,87,500.00
  Bills   8,00,000.00  1,00,000.00         0.00   7,00,000.00                 40    4,20,000.00

  total  18,00,000.00  1,50,000.00  3,00,000.00  13,50,000.00                       9,07,500.00

Drawing power

  Stock that counts   10,00,000 - 50,000 - 3,00,000                       = 6,50,000
  Stock               6,50,000 x (100 - 25) / 100                         = 4,87,500.00
  Bills that counts   8,00,000 - 1,00,000 + 0                             = 7,00,000
  Bills               7,00,000 x (100 - 40) / 100                         = 4,20,000.00
  security            4,87,500 + 4,20,000                                 = 9,07,500
  still free          8,50,000 - 7,00,000                                 = 1,50,000
  drawing power       the lower one of 9,07,500 and the limit of 8,50,000 = 8,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#drawing_power?security=Stock%3D1000000%3D25%3D50000%3D300000%3BBills%3D800000%3D40%3D100000&limit=850000&used=700000)

## bank_finance_limit

**How much will a bank lend for working capital, by the usual methods?** It gives the limit by the chosen method, at least 0. G = current_assets, L = liabilities, M = margin_percent. first: (G - L) x (100 - M) / 100. second: G x (100 - M) / 100 - L. third: (G - core_assets) x (100 - M) / 100 - L. turnover: sales x need_percent / 100 less the own money, which is the larger one of sales x own_percent / 100 and G - L. The first three are the methods of the Tandon committee, and the fourth is the one of the Nayak committee; the percentages are inputs, because they are rules of a bank. Each amount is rounded, and sums are made of rounded amounts. The table "Methods" has the columns method, needed (what is counted before own money and liabilities: G - L, G, G - core_assets, or the need from sales), own money, liabilities (0 in the first and the last row, where they are taken off already or not at all) and limit, with a row for first, second, third, and turnover when sales are given. The working has these parts for the chosen method, "limit", and "current ratio with it" (G / (L + limit), not rounded, when L + limit is above 0), which is not the value. Also known as `mpbf`.

| Input | |
|---|---|
| `current_assets` | The current assets that are planned, 0 or more. Money has 10 decimals at most and is not above 1000000000000000 |
| `liabilities` | The current liabilities without the money of the bank, 0 or more |
| `by` | The method. `first` (own money is a part of the gap), `second` (own money is a part of all current assets), `third` (as the second, after taking off what is always there), `turnover` (a part of the yearly sales) |
| `core_assets` | The current assets that are always there, for the third method; from 0 to current_assets. Left out: `0` |
| `sales` | The sales planned for a year, needed for turnover; 0 or more. May be left out |
| `margin_percent` | The part that the owner must bring, from 0 to 100. Left out: `25` |
| `need_percent` | Turnover: the working capital as a part of the sales, from 0 to 100. Left out: `25` |
| `own_percent` | Turnover: the part of the sales that the owner must bring, not above need_percent. Left out: `5` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance bank_finance_limit --current_assets 2000000 --liabilities 600000 --by second --core_assets 400000 --sales 8000000
```

```
Bank limit for working capital

Methods

  method          needed     own money  liabilities         limit
  first     14,00,000.00   3,50,000.00         0.00  10,50,000.00
  second    20,00,000.00   5,00,000.00  6,00,000.00   9,00,000.00
  third     16,00,000.00   4,00,000.00  6,00,000.00   6,00,000.00
  turnover  20,00,000.00  14,00,000.00         0.00   6,00,000.00

Bank limit for working capital, second method

  needed                  20,00,000                         = 20,00,000
  own money               20,00,000 x 25 / 100              = 5,00,000.00
  what is left            20,00,000 - 5,00,000 - 6,00,000   = 9,00,000
  current ratio with it   20,00,000 / (6,00,000 + 9,00,000) = 1.333333333333
  limit                   9,00,000                          = 9,00,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bank_finance_limit?current_assets=2000000&liabilities=600000&by=second&core_assets=400000&sales=8000000)

## receivables_age

**Who owes me money for how long, and how much of it may never come?** It gives all open bills together. The age of a bill is the number of days from due to on. A bill that is due on the day on or later is not due. The others go into bands: with 30 60 90 these are 1 to 30, 31 to 60, 61 to 90 and over 90. The table "Customers" has the columns customer, not due, one for each band, and total, with the customers in the order in which they first appear, a row total and a last row percent (of the total, 15 decimals in the data; its cells are empty when all open bills together are not above 0). With losses there is the table "Expected loss", with the columns days, amount, percent and loss (amount x percent / 100, rounded, for the whole band) and a last row total; losses has one percent for not due and one for each band. The working has "not due", "late" (all bands), "average days late" (each late bill weighted by its amount; not rounded, and left out when all late bills together are not above 0), with losses "expected loss", and last "open bills". Bills below 0 are credit notes and are netted in their band.

| Input | |
|---|---|
| `bills` | The open bills; 5000 at most. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `customer` | The customer |
| in each row: `due` | The day on which it is due; give the day of the bill to count from there |
| in each row: `amount` | What is open of it; below 0 for a credit note |
| `on` | The day on which the age is counted |
| `bands` | The last day of each band, rising, such as 30 60 90; whole numbers from 1 to 10000, 12 at most. Left out: `30 60 90` |
| `losses` | The part that is never paid, in percent: for not due, and for each band, from 0 to 100. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance receivables_age --bills 'Asha=2026-06-20=40000;Asha=2026-04-10=15000;Ravi=2026-03-01=22000;Meena=2026-05-25=30000;Ravi=2026-05-02=8000' --on 2026-06-01 --losses '1 3 8 20 50'
```

```
Open bills on 2026-06-01

Customers

  customer  not due  1 to 30  31 to 60  61 to 90  over 90     total
  Asha       40,000        0    15,000         0        0    55,000
  Ravi            0    8,000         0         0   22,000    30,000
  Meena           0   30,000         0         0        0    30,000
  total      40,000   38,000    15,000         0   22,000  1,15,000

  percent     34.78    33.04     13.04      0.00    19.13    100.00

Expected loss

  days        amount  percent       loss
  not due     40,000        1     400.00
  1 to 30     38,000        3   1,140.00
  31 to 60    15,000        8   1,200.00
  61 to 90         0       20       0.00
  over 90     22,000       50  11,000.00

  total     1,15,000           13,740.00

Open bills on 2026-06-01

  1 to 30 days        38,000                                        = 38,000
  31 to 60 days       15,000                                        = 15,000
  61 to 90 days       0                                             = 0
  over 90 days        22,000                                        = 22,000
  not due             all bills that are due on 2026-06-01 or later = 40,000
  late                38,000 + 15,000 + 0 + 22,000                  = 75,000
  average days late   32,54,000 / 75,000                            = 43.386666666667
                      each late bill times its days, added, and divided by all late bills
  loss, not due       40,000 x 1 / 100                              = 400.00
  loss, 1 to 30       38,000 x 3 / 100                              = 1,140.00
  loss, 31 to 60      15,000 x 8 / 100                              = 1,200.00
  loss, 61 to 90      0 x 20 / 100                                  = 0.00
  loss, over 90       22,000 x 50 / 100                             = 11,000.00
  expected loss       400 + 1,140 + 1,200 + 0 + 11,000              = 13,740
  open bills          40,000 + 75,000                               = 1,15,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#receivables_age?bills=Asha%3D2026-06-20%3D40000%3BAsha%3D2026-04-10%3D15000%3BRavi%3D2026-03-01%3D22000%3BMeena%3D2026-05-25%3D30000%3BRavi%3D2026-05-02%3D8000&on=2026-06-01&losses=1%203%208%2020%2050)

## credit_policy

**Is it worth giving customers more time to pay, or a discount for paying early?** It gives the gain of a year of the best terms less the gain with the terms of the first row; 0 when the first row is the best. For each row: variable costs = sales x variable_percent / 100; discount = sales x discount_share / 100 x discount_percent / 100; bad debts = sales x bad_percent / 100; tied up = invested x days / year_days, where invested is variable costs + fixed (at=cost), variable costs (at=variable) or sales (at=sales); cost of money = tied up before its rounding x percent / 100. Gain = sales - variable costs - fixed - discount - bad debts - collection - cost of money. Each amount is rounded, and the gain is made of rounded ones. The table "Terms" has the columns terms, sales, variable costs, fixed costs, discount, bad debts, collection, tied up, cost of money, gain and against the first. With equal gains the row that stands first is the best. The working has the gain of each row and "best against the first", with a note that names the best one.

| Input | |
|---|---|
| `terms` | The terms to compare, today's first, each name once; 20 at most |
| in each row: `name` | The terms, such as 30 days |
| in each row: `sales` | The credit sales of a year with these terms, 0 or more. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `days` | How long customers take to pay on average, from 0 to 3650; when some take a discount, the average over all |
| in each row: `bad_percent` | The part of the sales that is never paid, from 0 to 100. Left out: `0` |
| in each row: `collection` | What it costs in a year to collect the money, 0 or more. Left out: `0` |
| in each row: `discount_percent` | The discount for early payment, from 0 to 100. Left out: `0` |
| in each row: `discount_share` | The part of the sales for which it is taken, from 0 to 100. Left out: `0` |
| `variable_percent` | The variable costs in percent of the sales, from 0 to 1000 |
| `percent` | What money costs, or must earn, in percent a year before tax; from 0 to 1000 |
| `fixed` | The fixed costs of a year, the same for all terms, 0 or more. Left out: `0` |
| `at` | What is tied up in the bills of customers; books differ. `cost` (all costs, fixed ones too), `variable` (the variable costs), `sales` (the sales); left out: `cost` |
| `year_days` | The days of a year that are counted, such as 365 or 360; from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance credit_policy --terms 'Now=6000000=30=1=20000;45 days=6600000=45=1.5=30000;60 days=7000000=60=3=45000' --variable_percent 75 --percent 18 --fixed 600000 --year_days 360
```

```
Credit terms

Terms

  terms           sales  variable costs  fixed costs  discount    bad debts  collection      tied up  cost of money         gain  against the first
  Now      60,00,000.00    45,00,000.00  6,00,000.00      0.00    60,000.00   20,000.00  4,25,000.00      76,500.00  7,43,500.00               0.00
  45 days  66,00,000.00    49,50,000.00  6,00,000.00      0.00    99,000.00   30,000.00  6,93,750.00    1,24,875.00  7,96,125.00          52,625.00
  60 days  70,00,000.00    52,50,000.00  6,00,000.00      0.00  2,10,000.00   45,000.00  9,75,000.00    1,75,500.00  7,19,500.00         -24,000.00

Credit terms

  Now, variable costs       60,00,000 x 75 / 100                                                = 45,00,000.00
  Now, discount             60,00,000 x 0 / 100 x 0 / 100                                       = 0.00
  Now, bad debts            60,00,000 x 1 / 100                                                 = 60,000.00
  Now, tied up              51,00,000 x 30 / 360                                                = 4,25,000.00
  Now, cost of money        51,00,000 x 30 / 360 x 18 / 100                                     = 76,500.00
  Now                       60,00,000 - 45,00,000 - 6,00,000 + 0 - 60,000 - 20,000 - 76,500     = 7,43,500
  45 days, variable costs   66,00,000 x 75 / 100                                                = 49,50,000.00
  45 days, discount         66,00,000 x 0 / 100 x 0 / 100                                       = 0.00
  45 days, bad debts        66,00,000 x 1.5 / 100                                               = 99,000.00
  45 days, tied up          55,50,000 x 45 / 360                                                = 6,93,750.00
  45 days, cost of money    55,50,000 x 45 / 360 x 18 / 100                                     = 1,24,875.00
  45 days                   66,00,000 - 49,50,000 - 6,00,000 + 0 - 99,000 - 30,000 - 1,24,875   = 7,96,125
  60 days, variable costs   70,00,000 x 75 / 100                                                = 52,50,000.00
  60 days, discount         70,00,000 x 0 / 100 x 0 / 100                                       = 0.00
  60 days, bad debts        70,00,000 x 3 / 100                                                 = 2,10,000.00
  60 days, tied up          58,50,000 x 60 / 360                                                = 9,75,000.00
  60 days, cost of money    58,50,000 x 60 / 360 x 18 / 100                                     = 1,75,500.00
  60 days                   70,00,000 - 52,50,000 - 6,00,000 + 0 - 2,10,000 - 45,000 - 1,75,500 = 7,19,500
  best against the first    7,96,125 - 7,43,500                                                 = 52,625
                            the best terms are 45 days
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#credit_policy?terms=Now%3D6000000%3D30%3D1%3D20000%3B45%20days%3D6600000%3D45%3D1.5%3D30000%3B60%20days%3D7000000%3D60%3D3%3D45000&variable_percent=75&percent=18&fixed=600000&year_days=360)

## cash_discount_cost

**What does it cost a year not to take a cash discount, such as 2% in 10 days or all in 30 days?** It gives the cost in percent a year. For the time = days - discount_days it is percent / (100 - percent). simple: that x year_days / time x 100. compound: ((1 + that)^(year_days / time) - 1) x 100. The working has "cost for the time" in percent, and with loan_percent "against a loan" (cost a year - loan_percent): above 0, taking the discount with borrowed money is cheaper. The value is "cost a year". Nothing is rounded; 15 decimals are kept.

| Input | |
|---|---|
| `percent` | The discount, above 0 and below 100 |
| `discount_days` | The last day on which it can be taken, counted from the bill, 0 or more |
| `days` | The day on which all must be paid, or is really paid; later than discount_days, 3650 at most |
| `by` | How the cost of a short time becomes the cost of a year. `simple` (as many times as the time fits into a year), `compound` (with interest on interest) |
| `loan_percent` | What borrowed money costs in percent a year, 0 or more. May be left out |
| `year_days` | The days of a year that are counted, such as 365 or 360; from 1 to 366. Left out: `365` |

```sh
blood-finance cash_discount_cost --percent 2 --discount_days 10 --days 30 --by simple --loan_percent 14
```

```
Cost of a cash discount that is not taken

  cost for the time   2 / 98 x 100            = 2.040816%
                      for 20 days of longer credit
  against a loan      37.244897959184 - 14    = 23.244898%
                      take the discount, even with borrowed money
  cost a year         2 / 98 x 365 / 20 x 100 = 37.244898%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_discount_cost?percent=2&discount_days=10&days=30&by=simple&loan_percent=14)
