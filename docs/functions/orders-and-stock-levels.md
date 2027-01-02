# Orders and stock levels

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## order_quantity

**How much should I order each time, so that ordering and keeping stock cost least (economic order quantity)?** It gives the order quantity: the square root of (2 x demand x order_cost / H), where H = holding + price x holding_percent / 100 is the cost of keeping one piece for a year. The working has "cost of keeping one" (H), "order quantity", "orders a year" (demand / quantity), "days between orders" (year_days / orders), "cost of ordering" (orders x order_cost), "cost of keeping" (quantity / 2 x H), "both costs" (the two rounded ones added) and, with a price, "cost with the goods" (both costs + demand x price, rounded). With now it also has "both costs now" (ordering and keeping with that quantity, each rounded) and "saved" (both costs now - both costs). Quantities and times are not rounded (15 decimals are kept); each cost is worked out with the exact quantity and then rounded. Also known as `eoq`.

| Input | |
|---|---|
| `demand` | How many are needed in a year, above 0 |
| `order_cost` | What one order costs, whatever its size, above 0 |
| `holding` | What it costs to keep one piece for a year, as an amount, 0 or more. Left out: `0` |
| `holding_percent` | What it costs to keep one piece for a year, in percent of price; it is added to holding, and the two together must be above 0. Left out: `0` |
| `price` | The price of one piece, 0 or more; for holding_percent and for the cost of the goods. Left out: `0` |
| `now` | The quantity that is ordered today, above 0, to compare with. May be left out |
| `year_days` | The days of a year that are counted, from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance order_quantity --demand 10000 --order_cost 150 --holding 3 --now 2000
```

```
Economic order quantity

  cost of keeping one    3 + 0 x 0 / 100              = 3
  order quantity         (2 x 10,000 x 150 / 3)^(1/2) = 1,000
  orders a year          10,000 / 1,000               = 10
  days between orders    365 / 10                     = 36.5
  cost of ordering       10 x 150                     = 1,500.00
  cost of keeping        1,000 / 2 x 3                = 1,500.00
  both costs             1,500 + 1,500                = 3,000
  cost of ordering now   10,000 / 2,000 x 150         = 750.00
  cost of keeping now    2,000 / 2 x 3                = 3,000.00
  both costs now         750 + 3,000                  = 3,750
  saved                  3,750 - 3,000                = 750
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#order_quantity?demand=10000&order_cost=150&holding=3&now=2000)

## order_quantity_discount

**Should I order more to get a lower price?** It gives the order quantity with the lowest cost of a year. A price holds for all pieces of an order that is at least as large as its from. For each price: the best quantity is the square root of (2 x demand x order_cost / H) with H = holding + price x holding_percent / 100; when it is below from, from is taken; when it reaches the from of the next price, this row is left out, because the next price would hold there. Cost of a year = demand x price + demand / quantity x order_cost + quantity / 2 x H, each of the three rounded. The lowest cost wins, and with equal costs the smaller quantity. The table "Prices" has the columns from, price, best quantity (before the check), order, goods, ordering, keeping and cost of a year; order and the costs are empty for a row that is left out. The working has "order quantity", "cost of a year" and "saved against the first price" (the cost of a year with the first row, when it is not left out, less the lowest). Quantities and times are not rounded (15 decimals are kept); each cost is worked out with the exact quantity and then rounded.

| Input | |
|---|---|
| `demand` | How many are needed in a year, above 0 |
| `order_cost` | What one order costs, whatever its size, above 0 |
| `prices` | The prices, from the smallest quantity to the largest; 30 at most. Each from is larger than the one before, and each price is lower |
| in each row: `from` | The smallest order that gets this price; 0 or 1 in the first row |
| in each row: `price` | The price of one piece, above 0 |
| `holding` | What it costs to keep one piece for a year, as an amount, 0 or more. Left out: `0` |
| `holding_percent` | What it costs to keep one piece for a year, in percent of the price that is paid; it is added to holding, and the two together must be above 0. Left out: `0` |
| `year_days` | The days of a year that are counted, from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance order_quantity_discount --demand 10000 --order_cost 20 --prices '0=5;500=4.5;1000=3.9' --holding_percent 20
```

```
Order quantity with lower prices for large orders

Prices

   from  price  best quantity       order      goods  ordering  keeping  cost of a year
      0      5       632.4555
    500    4.5       666.6667    666.6667  45,000.00    300.00   300.00       45,600.00
  1,000    3.9       716.1149  1,000.0000  39,000.00    200.00   390.00       39,590.00

Order quantity with lower prices for large orders

  cost of keeping one at 5     0 + 5 x 20 / 100                  = 1
  best quantity at 5           (2 x 10,000 x 20 / 1)^(1/2)       = 632.455532033676
                               so many already get the next price, so this one is left out
  cost of keeping one at 4.5   0 + 4.5 x 20 / 100                = 0.9
  best quantity at 4.5         (2 x 10,000 x 20 / 0.9)^(1/2)     = 666.666666666667
  goods at 4.5                 10,000 x 4.5                      = 45,000.00
  ordering at 4.5              10,000 / 666.666666666667 x 20    = 300.00
  keeping at 4.5               666.666666666667 / 2 x 0.9        = 300.00
  all costs at 4.5             45,000 + 300 + 300                = 45,600
  cost of keeping one at 3.9   0 + 3.9 x 20 / 100                = 0.78
  best quantity at 3.9         (2 x 10,000 x 20 / 0.78)^(1/2)    = 716.114874039433
                               too few for this price, so 1,000 are ordered
  goods at 3.9                 10,000 x 3.9                      = 39,000.00
  ordering at 3.9              10,000 / 1,000 x 20               = 200.00
  keeping at 3.9               1,000 / 2 x 0.78                  = 390.00
  all costs at 3.9             39,000 + 200 + 390                = 39,590
  cost of a year               the lowest of all costs           = 39,590
  order quantity               the quantity with the lowest cost = 1,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#order_quantity_discount?demand=10000&order_cost=20&prices=0%3D5%3B500%3D4.5%3B1000%3D3.9&holding_percent=20)

## order_quantity_shortage

**How much should I order, when customers wait for goods that are out of stock?** It gives the order quantity: the square root of (2 x demand x order_cost / H x (H + B) / B), where H = holding + price x holding_percent / 100 and B = shortage_cost. All customers wait, and no sale is lost. The working has "cost of keeping one" (H), "order quantity", "largest shortage" (quantity x H / (H + B)), "largest stock" (quantity x B / (H + B), which is quantity - largest shortage), "orders a year", "days between orders" (year_days / orders), "cost of ordering" (orders x order_cost), "cost of keeping" (largest stock^2 / (2 x quantity) x H), "cost of waiting" (largest shortage^2 / (2 x quantity) x B) and "all costs" (the three rounded ones added). Quantities and times are not rounded (15 decimals are kept); each cost is worked out with the exact quantity and then rounded.

| Input | |
|---|---|
| `demand` | How many are needed in a year, above 0 |
| `order_cost` | What one order costs, whatever its size, above 0 |
| `shortage_cost` | What it costs when one piece is missing for a year, above 0 |
| `holding` | What it costs to keep one piece for a year, as an amount, 0 or more. Left out: `0` |
| `holding_percent` | What it costs to keep one piece for a year, in percent of price; it is added to holding, and the two together must be above 0. Left out: `0` |
| `price` | The price of one piece, 0 or more; for holding_percent and for the cost of the goods. Left out: `0` |
| `year_days` | The days of a year that are counted, from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance order_quantity_shortage --demand 12000 --order_cost 100 --shortage_cost 20 --holding 5
```

```
Order quantity when customers wait

  cost of keeping one   5 + 0 x 0 / 100                                  = 5
  order quantity        (2 x 12,000 x 100 / 5 x (5 + 20) / 20)^(1/2)     = 774.596669241483
  largest shortage      774.596669241483 x 5 / (5 + 20)                  = 154.919333848297
  largest stock         774.596669241483 x 20 / (5 + 20)                 = 619.677335393187
  orders a year         12,000 / 774.596669241483                        = 15.49193338483
  days between orders   365 / 15.49193338483                             = 23.560648689428
  cost of ordering      15.49193338483 x 100                             = 1,549.19
                        rounded to 2 places, half up; before that it is 1,549.1933
  cost of keeping       619.677335393187^2 / (2 x 774.596669241483) x 5  = 1,239.35
                        rounded to 2 places, half up; before that it is 1,239.3547
  cost of waiting       154.919333848297^2 / (2 x 774.596669241483) x 20 = 309.84
                        rounded to 2 places, half up; before that it is 309.8387
  all costs             1,549.19 + 1,239.35 + 309.84                     = 3,098.38
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#order_quantity_shortage?demand=12000&order_cost=100&shortage_cost=20&holding=5)

## production_quantity

**How many should I make in one run, when stock grows while I make them (economic production quantity)?** It gives the quantity of one run: the square root of (2 x demand x setup_cost / (H x (1 - demand / production))), where H = holding + price x holding_percent / 100. The working has "cost of keeping one" (H), "part that goes into stock" (1 - demand / production), "run quantity", "runs a year" (demand / quantity), "days of a run" (quantity / production x year_days), "days between starts" (year_days / runs), "largest stock" (quantity x part that goes into stock), "cost of starting" (runs x setup_cost), "cost of keeping" (largest stock / 2 x H) and "both costs" (the two rounded ones added). Quantities and times are not rounded (15 decimals are kept); each cost is worked out with the exact quantity and then rounded. Also known as `epq`.

| Input | |
|---|---|
| `demand` | How many are needed in a year, above 0 |
| `setup_cost` | What it costs to start one run, above 0 |
| `production` | How many could be made in a year without a break, above demand; for numbers of a day take both times the days of a year |
| `holding` | What it costs to keep one piece for a year, as an amount, 0 or more. Left out: `0` |
| `holding_percent` | What it costs to keep one piece for a year, in percent of price; it is added to holding, and the two together must be above 0. Left out: `0` |
| `price` | The price of one piece, 0 or more; for holding_percent and for the cost of the goods. Left out: `0` |
| `year_days` | The days of a year that are counted, from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance production_quantity --demand 12000 --setup_cost 300 --production 36000 --holding 5
```

```
Economic production quantity

  cost of keeping one         5 + 0 x 0 / 100                                     = 5
  part that goes into stock   1 - 12,000 / 36,000                                 = 0.666666666666667
  run quantity                (2 x 12,000 x 300 / (5 x 0.6666666666666667))^(1/2) = 1,469.693845669907
  runs a year                 12,000 / 1,469.693845669907                         = 8.164965809277
  days between starts         365 / 8.164965809277                                = 44.703187805793
  cost of starting            8.164965809277 x 300                                = 2,449.49
                              rounded to 2 places, half up; before that it is 2,449.4897
  days of a run               1,469.693845669907 / 36,000 x 365                   = 14.901062601931
  largest stock               1,469.693845669907 x 0.6666666666666667             = 979.795897113271
  cost of keeping             979.795897113271 / 2 x 5                            = 2,449.49
                              rounded to 2 places, half up; before that it is 2,449.4897
  both costs                  2,449.49 + 2,449.49                                 = 4,898.98
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#production_quantity?demand=12000&setup_cost=300&production=36000&holding=5)

## reorder_level

**At which stock must I order again?** It gives the reorder level: use_a_day x days + safety. With there, the working also has "there and on the way" (there + ordered), "above the level" (that - reorder level; at 0 or below, order now) and, when use_a_day is above 0, "days until the order" (above the level / use_a_day, not below 0). The last line, and so the value, is "reorder level". Nothing is rounded; 15 decimals are kept.

| Input | |
|---|---|
| `use_a_day` | How many are used in a day on average, 0 or more |
| `days` | How many days a delivery takes, 0 or more |
| `safety` | The safety stock, 0 or more. Left out: `0` |
| `there` | How many are there now, 0 or more. May be left out |
| `ordered` | How many are ordered and not here yet, 0 or more. Left out: `0` |

```sh
blood-finance reorder_level --use_a_day 40 --days 12 --safety 150 --there 700
```

```
Reorder level

  there and on the way   700 + 0       = 700
  above the level        700 - 630     = 70
                         no order is needed yet
  days until the order   70 / 40       = 1.75
  reorder level          40 x 12 + 150 = 630
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#reorder_level?use_a_day=40&days=12&safety=150&there=700)

## safety_stock

**How much stock do I keep for bad days, and what are the lowest and the highest stock?** It gives the safety stock. With by=limits: reorder level = use_most x days_most; lowest stock = reorder level - use_normal x days_normal, which is the value; with order also highest stock = reorder level + order - use_least x days_least, and average stock = lowest stock + order / 2. With by=chance: z x the square root of (days_normal x use_deviation^2 + use_normal^2 x days_deviation^2), where z is the point of the normal distribution with percent of the area below it (1.644854 for 95); then reorder level = use_normal x days_normal + safety stock. The working has these names: "reorder level", "safety stock" and, with limits and order, "highest stock" and "average stock"; with chance also "deviation in the delivery time" and "z". Nothing is rounded; 15 decimals are kept.

| Input | |
|---|---|
| `by` | How it is found. `limits` (from the highest and lowest numbers that occur), `chance` (from the spread of the numbers, for a wanted chance of having enough) |
| `use_normal` | How many are used in a day (or a week) on average, 0 or more |
| `days_normal` | How many days (or weeks) a delivery takes on average, 0 or more |
| `use_most` | Limits: the most that is used in a day, not below use_normal. May be left out |
| `days_most` | Limits: the longest delivery, not below days_normal. May be left out |
| `use_least` | Limits: the least that is used in a day, not above use_normal; needed with order. May be left out |
| `days_least` | Limits: the shortest delivery, not above days_normal; needed with order. May be left out |
| `order` | Limits: the quantity of one order, above 0, for the highest and the average stock. May be left out |
| `use_deviation` | Chance: the standard deviation of the use in a day, 0 or more. Left out: `0` |
| `days_deviation` | Chance: the standard deviation of the delivery time, 0 or more. Left out: `0` |
| `percent` | Chance: how often there is enough during a delivery, in percent, from 50 to 99.9999. May be left out |

```sh
blood-finance safety_stock --by limits --use_normal 300 --days_normal 5 --use_most 420 --days_most 7 --use_least 240 --days_least 3 --order 3600
```

```
Safety stock

  reorder level   420 x 7                 = 2,940
  highest stock   2,940 + 3,600 - 240 x 3 = 5,820
                  an order is placed at the reorder level, and then little is used and the goods come soon
  average stock   1,440 + 3,600 / 2       = 3,240
  safety stock    2,940 - 300 x 5         = 1,440
                  the lowest stock: what is there when the goods come after normal use and a normal delivery
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#safety_stock?by=limits&use_normal=300&days_normal=5&use_most=420&days_most=7&use_least=240&days_least=3&order=3600)

## abc_classes

**Which goods matter most, so that I watch them more closely (ABC analysis)?** It gives the number of items in class A. The items are sorted from the largest to the smallest, by quantity x cost or by quantity alone; equal ones stay in their order. An item is in class A when the items before it have less than a_percent of the whole, in class B when they have less than a_percent + b_percent, and in class C otherwise. So the item that crosses a limit belongs to the higher class. The table "Items" has the columns item, quantity, cost, value, percent (of the whole), so far (percent with all items before it) and class, and with need also watch: 1 for class A or vital, 2 for the others in class B or essential, 3 for the rest. Need is given for all items or for none. The table "Classes" has the rows A, B and C with the columns class, items, percent of items, value and percent of value; with by=quantity both value columns have quantities. Nothing is rounded; percents have 15 decimals in the data.

| Input | |
|---|---|
| `items` | The goods, each name once; 2000 at most |
| in each row: `name` | The item |
| in each row: `quantity` | How many are used in a year, 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `cost` | The cost of one, 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `need` | How much it is needed. `vital` (without it everything stops), `essential` (work gets worse without it), `desirable` (one can do without it); may be left out |
| `by` | What counts. `value` (quantity x cost), `quantity` (the quantity alone, for goods that move fast or slowly); left out: `value` |
| `a_percent` | The share of class A, above 0 and below 100. Left out: `70` |
| `b_percent` | The share of class B, above 0; together with a_percent not above 100. Left out: `20` |

```sh
blood-finance abc_classes --items 'Motor=10=5000;Cable=500=20;Screw=20000=0.1;Pump=8=2500;Paint=100=30;Switch=150=40'
```

```
Goods by value

Items

  item    quantity   cost   value  percent  so far  class
  Motor         10  5,000  50,000    54.95   54.95  A
  Pump           8  2,500  20,000    21.98   76.92  A
  Cable        500     20  10,000    10.99   87.91  B
  Switch       150     40   6,000     6.59   94.51  B
  Paint        100     30   3,000     3.30   97.80  C
  Screw     20,000    0.1   2,000     2.20  100.00  C

Classes

  class  items  percent of items   value  percent of value
  A          2             33.33  70,000             76.92
  B          2             33.33  16,000             17.58
  C          2             33.33   5,000              5.49

Goods by value

  whole value        quantity x cost of all items, added = 91,000
  items in class C   all others                          = 2
  items in class B   what comes before is below 90%      = 2
  items in class A   what comes before is below 70%      = 2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#abc_classes?items=Motor%3D10%3D5000%3BCable%3D500%3D20%3BScrew%3D20000%3D0.1%3BPump%3D8%3D2500%3BPaint%3D100%3D30%3BSwitch%3D150%3D40)

## stock_ratios

**Does my stock move fast enough, and do customers get what they order?** It gives how many times a year the stock is turned over: cost_of_sales / average stock, where average stock = (opening + closing) / 2. The working has "average stock", "days in stock" (average stock x year_days / cost_of_sales), and when their inputs are given "gross profit on stock" ((sales - cost_of_sales) / average stock x 100, in percent), "stock to sales" (average stock / sales x 100, in percent), "delivered at once" (delivered / ordered x 100, in percent), "slow stock" (slow / closing x 100, in percent), and last "turned over". Nothing is rounded; 15 decimals are kept.

| Input | |
|---|---|
| `opening` | The stock at the start of the year, at cost, 0 or more |
| `closing` | The stock at its end, at cost, 0 or more; the two are not both 0 |
| `cost_of_sales` | What the goods sold cost, or the material used, above 0 |
| `sales` | The sales, above 0. May be left out |
| `ordered` | How many pieces or orders customers wanted, above 0; together with delivered. May be left out |
| `delivered` | How many of them were delivered at once, from 0 to ordered. May be left out |
| `slow` | The stock at the end that hardly moves, from 0 to closing. May be left out |
| `year_days` | The days of a year that are counted, from 1 to 366. Left out: `365` |

```sh
blood-finance stock_ratios --opening 80000 --closing 120000 --cost_of_sales 600000 --sales 900000 --ordered 500 --delivered 470 --slow 15000
```

```
Stock ratios

  average stock           (80,000 + 1,20,000) / 2   = 1,00,000
  days in stock           1,00,000 x 365 / 6,00,000 = 60.833333333333
  gross profit            9,00,000 - 6,00,000       = 3,00,000
  gross profit on stock   3,00,000 / 1,00,000 x 100 = 300%
  stock to sales          1,00,000 / 9,00,000 x 100 = 11.111111%
  delivered at once       470 / 500 x 100           = 94%
  slow stock              15,000 / 1,20,000 x 100   = 12.5%
  turned over             6,00,000 / 1,00,000       = 6
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_ratios?opening=80000&closing=120000&cost_of_sales=600000&sales=900000&ordered=500&delivered=470&slow=15000)
