# Decisions

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## make_or_buy

**Should I make a part myself or buy it?** It gives the cost of buying less the cost of making: above 0 making is cheaper by this, below 0 buying is. The cost of making = units x variable + fixed_saved + other_use; the cost of buying = units x price + buy_extra. Only what changes is counted. Nothing is rounded. The table "Make or buy" has the columns line, make and buy, with the rows each unit (the amounts for all units), fixed costs that end, lost by making (other_use), further costs of buying, and total. The table "Not counted" has the row fixed costs that stay. Steps: "cost of making", "cost of buying", "buying less making", and, when price is not variable, "equally good at" = (fixed_saved + other_use - buy_extra) / (price - variable) units, with 15 decimals, or 16 digits that count below 1, only when that is above 0; the value stays buying less making.

| Input | |
|---|---|
| `units` | How many are needed, above 0 |
| `price` | What one costs when it is bought, 0 or more |
| `variable` | What one costs when it is made: material, wages, variable overheads, 0 or more |
| `fixed_saved` | Fixed costs that end when it is not made, 0 or more. Left out: `0` |
| `other_use` | What the room or the machine could earn when it is not used for this, 0 or more. Left out: `0` |
| `buy_extra` | Further costs of buying, such as freight and checks, for all units, 0 or more. Left out: `0` |
| `fixed_stays` | Fixed costs that stay in any case; only shown. Left out: `0` |

```sh
blood-finance make_or_buy --units 10000 --price 52 --variable 40 --fixed_saved 60000 --other_use 25000 --buy_extra 5000 --fixed_stays 80000
```

```
Make or buy 10000 units

Make or buy

  line                         make       buy
  each unit                4,00,000  5,20,000
  fixed costs that end       60,000         0
  lost by making             25,000         0
  further costs of buying         0     5,000

  total                    4,85,000  5,25,000

Not counted

  line                   amount
  fixed costs that stay  80,000

Make or buy 10,000 units

  cost of making       10,000 x 40 + 60,000 + 25,000         = 4,85,000
                       with the fixed costs that end and what the room could earn
  cost of buying       10,000 x 52 + 5,000                   = 5,25,000
  equally good at      (60,000 + 25,000 - 5,000) / (52 - 40) = 6,666.666666666667
                       units; with more than this, making is cheaper
  buying less making   5,25,000 - 4,85,000                   = 40,000
                       making is cheaper
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#make_or_buy?units=10000&price=52&variable=40&fixed_saved=60000&other_use=25000&buy_extra=5000&fixed_stays=80000)

## special_order

**Should I take an order at a lower price?** It gives what the order adds to the profit; below 0 it takes something away. = units x price - units x variable - extra - displaced units x (normal_price - normal_variable). Displaced units = units - free, or 0; without free there is enough room. Only what changes is counted. Nothing is rounded. The table "Order" has the columns line and amount with the rows sales of the order, variable costs, further costs, lost on usual sales, change of the profit (costs with a minus). The table "Not counted" has the row fixed costs that stay. Steps: "displaced units", "lost on usual sales", "lowest price" = variable + (extra + lost on usual sales) / units, with 15 decimals, or 16 digits that count below 1, and "change of the profit" at the end.

| Input | |
|---|---|
| `units` | How many the customer wants, above 0 |
| `price` | The price for one in this order, 0 or more |
| `variable` | What one of this order costs: material, wages, variable overheads, 0 or more |
| `extra` | Further costs of the whole order, such as a tool, 0 or more. Left out: `0` |
| `free` | How many could be made with the room that is free, 0 or more. May be left out |
| `normal_price` | The usual price, needed when units are displaced, 0 or more. Left out: `0` |
| `normal_variable` | The variable costs of one in the usual business, 0 or more. Left out: `0` |
| `fixed_stays` | Fixed costs that stay in any case; only shown. Left out: `0` |

```sh
blood-finance special_order --units 3000 --price 70 --variable 50 --extra 10000 --free 2500 --normal_price 100 --normal_variable 55 --fixed_stays 200000
```

```
An order for 3000 units at 70

Order

  line                     amount
  sales of the order     2,10,000
  variable costs        -1,50,000
  further costs           -10,000
  lost on usual sales     -22,500

  change of the profit     27,500

Not counted

  line                     amount
  fixed costs that stay  2,00,000

An order for 3,000 units at 70

  displaced units        3,000 - 2,500                         = 500
  lost on usual sales    500 x (100 - 55)                      = 22,500
  lowest price           50 + (10,000 + 22,500) / 3,000        = 60.833333333333
                         at this price the order adds nothing and takes nothing away
  change of the profit   2,10,000 - 1,50,000 - 10,000 - 22,500 = 27,500
                         the order earns something
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#special_order?units=3000&price=70&variable=50&extra=10000&free=2500&normal_price=100&normal_variable=55&fixed_stays=200000)

## drop_product

**Should I drop a product or close a branch?** It gives how the profit changes when it is dropped; above 0 dropping is better. = -sales + variable + fixed_saved - others_lose + other_use - closing. Only what changes is counted. Nothing is rounded. The table "Dropped" has the columns line and amount with the rows lost sales, variable costs saved, fixed costs saved, lost on other products, earned with the room, costs of closing, change of the profit. The table "Not counted" has the row fixed costs that stay. Steps: "result as it is shown now" = sales - variable - fixed_saved - fixed_stays; "contribution after its own fixed costs" = sales - variable - fixed_saved; "change of the profit" at the end.

| Input | |
|---|---|
| `sales` | Its sales, 0 or more |
| `variable` | Its variable costs, 0 or more |
| `fixed_saved` | Fixed costs that end with it, 0 or more |
| `fixed_stays` | Fixed costs that it bears now and that stay, 0 or more; only shown. Left out: `0` |
| `others_lose` | The contribution that other products lose; below 0 when they gain. Left out: `0` |
| `other_use` | What the room or the money could earn instead, 0 or more. Left out: `0` |
| `closing` | What the closing costs, once, 0 or more. Left out: `0` |

```sh
blood-finance drop_product --sales 400000 --variable 280000 --fixed_saved 70000 --fixed_stays 90000 --others_lose 15000
```

```
Dropping a product or a branch

Dropped

  line                       amount
  lost sales              -4,00,000
  variable costs saved     2,80,000
  fixed costs saved          70,000
  lost on other products    -15,000
  earned with the room            0
  costs of closing                0

  change of the profit      -65,000

Not counted

  line                   amount
  fixed costs that stay  90,000

Dropping a product or a branch

  result as it is shown now                4,00,000 - 2,80,000 - 70,000 - 90,000          = -40,000
  contribution after its own fixed costs   4,00,000 - 2,80,000 - 70,000                   = 50,000
                                           what it gives to the costs that stay
  change of the profit                     -4,00,000 + 2,80,000 + 70,000 - 15,000 + 0 + 0 = -65,000
                                           keeping is better
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#drop_product?sales=400000&variable=280000&fixed_saved=70000&fixed_stays=90000&others_lose=15000)

## scarce_resource

**What should I make when there is not enough of something, such as machine hours?** It gives the highest contribution that is possible, exactly. First the least units of every product are made. Then the products follow by their contribution for each unit of what is short (contribution / need), the highest first, and the order of the list when they are equal; each one is made up to most, or as far as it reaches. The last one can be a part of a unit. Products with a contribution of 0 or below are not made beyond least. Steps: "contribution" and, only when fixed is above 0, "profit" = contribution - fixed; "left over" (what is not used), and "worth of one more" (contribution / need of the product that would be made next; 0 when nothing more can be sold). The value is the contribution. The table "Plan" has the columns rank, product, contribution of one, need, for one unit of what is short (15 decimals, or 16 digits that count below 1), units, used and contribution, in the order of the ranks, and a last row total. Refused when the least units need more than there is.

| Input | |
|---|---|
| `available` | How much there is of what is short, 0 or more |
| `products` | The products; 200 at most |
| in each row: `name` | Each name once |
| in each row: `contribution` | The price less the variable costs of one; can be below 0 |
| in each row: `need` | How much of what is short one needs, above 0 |
| in each row: `most` | How many can be sold, 0 or more; without it there is no limit. May be left out |
| in each row: `least` | How many must be made in any case, 0 or more, not more than most. Left out: `0` |
| `fixed` | The fixed costs, for the profit, 0 or more. Left out: `0` |

```sh
blood-finance scarce_resource --available 10000 --products 'A=60=3=2000=0;B=50=2=1800=0;C=40=4=1500=200'
```

```
The best use of 10000

Plan

  rank  product  contribution of one  need  for one unit of what is short         units    used  contribution
     1  B                         50     2                        25.0000         1,800   3,600        90,000
     2  A                         60     3                        20.0000  1,866.666667   5,600      1,12,000
     3  C                         40     4                        10.0000           200     800         8,000

        total                                                                            10,000      2,10,000

The best use of 10,000

  B for one unit of what is short   50 / 2                                                                         = 25
  A for one unit of what is short   60 / 3                                                                         = 20
  C for one unit of what is short   40 / 4                                                                         = 10
  left over                         10,000 - 10,000                                                                = 0
  worth of one more                 the contribution for one unit of what is short, of the product that comes next = 20
                                    so much could be paid for one more, on top of its usual cost
  contribution                      1,800 x 50 + 1,866.666666666667 x 60 + 200 x 40                                = 2,10,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#scarce_resource?available=10000&products=A%3D60%3D3%3D2000%3D0%3BB%3D50%3D2%3D1800%3D0%3BC%3D40%3D4%3D1500%3D200)

## process_further

**Should I sell a product now, or work on it and sell it for more?** It gives what the right choice for every product gains over selling everything now: the sum of all gains above 0. For each product: gain = later_quantity x later_price - quantity x price - further. When the gain is 0 or below, it is sold now. Only what changes is counted. Nothing is rounded. The table "Products" has the columns product, sales now, sales later, further costs, gain and choice (the words sell now or work on), and a last row total of the four amounts. The table "Not counted" has the row common cost. Steps: a line for each product with its name (its gain), and "gain of the right choices".

| Input | |
|---|---|
| `products` | The products; 200 at most |
| in each row: `name` | Each name once |
| in each row: `quantity` | How much there is now, above 0 |
| in each row: `price` | What one brings now, 0 or more |
| in each row: `later_price` | What one brings after more work, 0 or more |
| in each row: `further` | What the work on all of it costs, 0 or more |
| in each row: `later_quantity` | How much is left after the work, 0 or more; without it, the same as now. May be left out |
| `joint_cost` | The common cost until now; it is spent in any case and only shown. Left out: `0` |

```sh
blood-finance process_further --products 'Oil=1000=50=70=15000;Cake=800=20=30=9000' --joint_cost 60000
```

```
Sell now or work on

Products

  product  sales now  sales later  further costs    gain  choice
  Oil         50,000       70,000         15,000   5,000  work on
  Cake        16,000       24,000          9,000  -1,000  sell now

  total       66,000       94,000         24,000   4,000

Not counted

  line         amount
  common cost  60,000

Sell now or work on

  Oil                         1,000 x 70 - 1,000 x 50 - 15,000 = 5,000
                              work on it
  Cake                        800 x 30 - 800 x 20 - 9,000      = -1,000
                              sell it now
  gain of the right choices   5,000                            = 5,000
                              all gains above 0 added
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#process_further?products=Oil%3D1000%3D50%3D70%3D15000%3BCake%3D800%3D20%3D30%3D9000&joint_cost=60000)

## replace_or_keep

**Should I replace a machine now or keep it?** It gives what replacing gains over keeping, in money of today, rounded; above 0 replacing is better. = (all costs of keeping - all costs of replacing) at today's value. Costs of keeping: old_costs of each year less old_end at the end of the last year. Costs of replacing: price - old_value today, new_costs of each year, less new_end at the end of the last year. Yearly costs come at the end of each year and are divided by (1 + percent / 100)^year. The table "Years" has the columns year, keep, replace, saved (keep - replace), factor (15 decimals, or 16 digits that count below 1) and saved today (rounded each by itself); year 0 is today, and a last row total. Steps: "keeping today", "replacing today" and "replacing is better by", each rounded from the exact numbers. The value in the books is not counted, because it is spent. Taxes are not in it.

| Input | |
|---|---|
| `price` | The price of the new machine, 0 or more |
| `old_costs` | The running costs of the old one in each year, 0 or more: 90000 95000 100000. 1 to 100 years |
| `new_costs` | The running costs of the new one in the same years, as many numbers |
| `percent` | The interest in percent a year, from 0 to 1000; 0 compares without interest |
| `old_value` | What the old one brings when it is sold today, 0 or more. Left out: `0` |
| `old_end` | What the old one brings at the end, 0 or more. Left out: `0` |
| `new_end` | What the new one brings at the end, 0 or more. Left out: `0` |
| `book_value` | The value of the old one in the books; only shown, in the table Not counted. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance replace_or_keep --price 200000 --old_value 40000 --old_costs '90000 95000 100000' --new_costs '40000 40000 45000' --old_end 0 --new_end 60000 --percent 10 --book_value 80000
```

```
Replace or keep, over 3 years

Years

   year      keep   replace      saved    factor   saved today
      0         0  1,60,000  -1,60,000         1  -1,60,000.00
      1    90,000    40,000     50,000  0.909091     45,454.55
      2    95,000    40,000     55,000  0.826446     45,454.55
      3  1,00,000   -15,000   1,15,000  0.751315     86,401.20

  total  2,85,000  2,25,000     60,000               17,310.29

Not counted

  line                                   amount
  value of the old machine in the books  80,000

Replace or keep, over 3 years

  keeping today            0 + 90,000 / 1.1 + 95,000 / 1.1^2 + 1,00,000 / 1.1^3      = 2,35,462.06
                           rounded to 2 places, half up; before that it is 2,35,462.0586
  replacing today          1,60,000 + 40,000 / 1.1 + 40,000 / 1.1^2 - 15,000 / 1.1^3 = 2,18,151.77
                           rounded to 2 places, half up; before that it is 2,18,151.7656
  replacing is better by   2,35,462.05860255447 - 2,18,151.765589782119              = 17,310.29
                           rounded to 2 places, half up; before that it is 17,310.293; replacing is better
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#replace_or_keep?price=200000&old_costs=90000%2095000%20100000&new_costs=40000%2040000%2045000&percent=10&old_value=40000&old_end=0&new_end=60000&book_value=80000)

## cost_plus_price

**What price covers my cost and a profit?** It gives the price of one unit, rounded. "cost of one" = variable + fixed / units. cost: price = cost of one x (1 + percent / 100) (markup). price: price = cost of one / (1 - percent / 100) (margin). capital: price = cost of one + capital x percent / 100 / units (return on the money in the business). Steps: "cost of one", "profit in one" (both not rounded), "price", and "rounded", which is left out with round none.

| Input | |
|---|---|
| `variable` | The variable costs of one unit, or its whole cost when fixed is 0; 0 or more |
| `percent` | The profit in percent, from 0 to 10000, and below 100 when it is on the price |
| `on` | What the percentage is counted on. `cost` (on the cost of one), `price` (on the price itself), `capital` (on the capital) |
| `fixed` | The fixed costs of all units, 0 or more. Left out: `0` |
| `units` | The units, above 0. Left out: `1` |
| `capital` | Only for capital: the money that is in it, above 0. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance cost_plus_price --variable 300 --fixed 100000 --units 1000 --percent 20 --on price
```

```
Price from the cost

  cost of one     300 + 1,00,000 / 1,000 = 400
  profit in one   400 x 20 / (100 - 20)  = 100
  price           400 + 100              = 500
  rounded         to 2 places, half up   = 500.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cost_plus_price?variable=300&percent=20&on=price&fixed=100000&units=1000)

## target_cost

**What may a product cost, when the market sets the price?** It gives the cost that is allowed, rounded: price x (1 - percent / 100) when the profit is on the price, and price / (1 + percent / 100) when it is on the cost. Only when the cost of today is known (cost, or the sum of the parts): "cost today", "to save" = cost today - allowed cost (below 0: it is already cheap enough) and "to save in percent" = to save / cost today x 100. The value stays the allowed cost. With parts, the table "Parts" has the columns part, cost today, allowed cost (the allowed cost shared out in the ratio of the weights, with the decimals of round: each share is cut off, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up; with round none they are not rounded), to save (cost today - allowed cost), and value index (share of the weights / share of the cost today: below 1 the part costs more than it matters; 15 decimals, or 16 digits that count below 1; empty when the part costs 0), and a last row total. The table "Target" has these lines with the columns line and amount.

| Input | |
|---|---|
| `price` | The price that customers pay, above 0 |
| `percent` | The wanted profit in percent, 0 or more, and below 100 when it is on the price |
| `profit_on` | What the profit in percent is counted on. `cost` (on the whole cost), `price` (on the price, so that the cost is the rest) |
| `cost` | What one costs today, 0 or more; not with parts. May be left out |
| `parts` | The parts of the product; 100 at most. May be left out |
| in each row: `name` | Each name once |
| in each row: `cost` | What it costs today, 0 or more |
| in each row: `weight` | How much it matters to customers, in percent or points, 0 or more, and not all 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance target_cost --price 1000 --percent 20 --profit_on price --parts 'Motor=450=40;Case=250=20;Battery=200=40'
```

```
Target cost at a price of 1000

Target

  line          amount
  price          1,000
  allowed cost  800.00
  cost today       900
  to save          100

Parts

  part     cost today  allowed cost  to save  value index
  Motor           450        320.00      130       0.8000
  Case            250        160.00       90       0.7200
  Battery         200        320.00     -120       1.8000

  total           900        800.00      100

Target cost at a price of 1,000

  allowed cost         1,000 x (1 - 20 / 100) = 800.00
  cost today           450 + 250 + 200        = 900
  to save              900 - 800              = 100
  to save in percent   100 / 900 x 100        = 11.111111%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#target_cost?price=1000&percent=20&profit_on=price&parts=Motor%3D450%3D40%3BCase%3D250%3D20%3BBattery%3D200%3D40)

## best_price

**Which price brings the most profit?** It gives the price with the highest profit, rounded. line: a straight line through the points, quantity = a - b x price (least squares; exact with two points). The best price is (a / b + variable) / 2, and when more than most would be sold at it, the price at which just most is sold, (a - most) / b. Steps: "lost for each step of the price" (b), "sold at a price of 0" (a), "price at which nothing is sold" = a / b, "best price", "rounded", "quantity" = a - b x the rounded price (at most most), "profit" = quantity x (rounded price - variable) - fixed. Refused when more is sold at higher prices, or when nothing is sold at a price above the variable cost. points: the point with the highest profit; the quantity of a point is at most most; the first one when several are equal. Steps: one line for each point, named "profit at a price of P", and then "best price", "rounded". The value is the rounded price. With round none there is no line "rounded".

| Input | |
|---|---|
| `points` | Prices with the quantity that is sold at each; 2 to 200 with different prices (for points, 1 is enough) |
| in each row: `price` | A price, 0 or more |
| in each row: `quantity` | How many are sold at it, 0 or more |
| `variable` | The variable costs of one, 0 or more |
| `by` | Where the best price is looked for. `line` (on a straight line through the points), `points` (only among the given prices) |
| `fixed` | The fixed costs, 0 or more. Left out: `0` |
| `most` | How many can be made, above 0; without it there is no limit. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance best_price --points '100=5000;120=4000' --variable 60 --fixed 50000 --by line
```

```
The price with the most profit

  lost for each step of the price   the slope of the line through the points, with the other sign = 50
                                    so many fewer are sold when the price is higher by 1
  sold at a price of 0              the line through the points at 0                              = 10,000
  price at which nothing is sold    10,000 / 50                                                   = 200
  best price                        (200 + 60) / 2                                                = 130
                                    halfway between the variable cost and the price at which nothing is sold
  rounded                           to 2 places, half up                                          = 130.00
  quantity                          10,000 - 50 x 130                                             = 3,500
  profit                            3,500 x (130 - 60) - 50,000                                   = 1,95,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#best_price?points=100%3D5000%3B120%3D4000&variable=60&by=line&fixed=50000)

## transfer_price

**At what price should one division sell to another division of the same company?** It gives the lowest price that the selling division can take, with 15 decimals, or 16 digits that count below 1: variable + lost outside / units. Lost outside = displaced units x (outside_price - outside_variable); displaced units = units - free, or 0, when there is an outside price; it is never below 0. The highest price for the buying division is the lower one of buy_price and final_price - final_costs, of those that are given. Steps: "displaced units", "lost outside", "highest price" (only when it is known), "gain of the company" = (highest - lowest) x units (only when it is known; below 0 the divisions should not trade), and "lowest price" at the end. Nothing is rounded but to 15 decimals, or 16 digits that count below 1.

| Input | |
|---|---|
| `units` | How many go to the other division, above 0 |
| `variable` | The variable costs of one for the selling division when it sells inside, 0 or more |
| `free` | How many it could make without losing outside sales, 0 or more. Left out: `0` |
| `outside_price` | The price on the outside market, 0 or more; left out when there is none. May be left out |
| `outside_variable` | The variable costs of one that is sold outside, with its selling costs, 0 or more; without it, the same as variable. May be left out |
| `buy_price` | What the buying division would pay to somebody else, 0 or more. May be left out |
| `final_price` | What the buying division gets for the finished product, 0 or more. May be left out |
| `final_costs` | Its own variable costs for that, 0 or more. Left out: `0` |

```sh
blood-finance transfer_price --units 5000 --variable 40 --free 2000 --outside_price 70 --outside_variable 45 --buy_price 65 --final_price 130 --final_costs 60
```

```
Price between two divisions for 5,000 units

  displaced units       5,000 - 2,000           = 3,000
  lost outside          3,000 x (70 - 45)       = 75,000
  highest price         what somebody else asks = 65
  gain of the company   (65 - 55) x 5,000       = 50,000
                        every price between the lowest and the highest one brings this; it only shares it out
  lowest price          40 + 75,000 / 5,000     = 55
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#transfer_price?units=5000&variable=40&free=2000&outside_price=70&outside_variable=45&buy_price=65&final_price=130&final_costs=60)

## life_cycle_cost

**What does something cost over its whole life?** It gives all costs in money of today, rounded from the exact sum. Each cost comes at the end of every year from `from` to `to`; year 0 is today. In the year y it is amount x (1 + growth / 100)^(y - from), and it is divided by (1 + percent / 100)^y. Steps: "all costs" (without interest, rounded), "cost for a year" = the cost of today spread evenly over the years 1 to the last year with interest (annuity: cost x i / (1 - (1 + i)^-n), or cost / n at 0 percent), rounded, only when the last year is 1 or later; with units "cost of one" = cost of today / units, not rounded; and "cost of today" at the end. The table "Years" has the columns year, cost, factor (15 decimals, or 16 digits that count below 1) and today; the table "Costs" has the columns cost, all years, today and percent (of the cost of today; empty when that is not above 0). Both have a last row total, which is rounded from the exact sum; the cells are rounded each by itself.

| Input | |
|---|---|
| `costs` | All costs; what it brings in, such as its value at the end, is below 0. 200 at most |
| in each row: `name` | Each name once |
| in each row: `amount` | The amount in its first year |
| in each row: `from` | Its first year, from 0 (today) to 100 |
| in each row: `to` | Its last year, not before from and 100 at most; without it, the same as from. May be left out |
| in each row: `growth` | How much it grows each year, in percent, above -100 and 1000 at most. Left out: `0` |
| `percent` | The interest in percent a year, from 0 to 1000 |
| `units` | How many units it makes in its whole life, above 0. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance life_cycle_cost --costs 'Price=500000=0;Power=60000=1=5=4;Repairs=20000=1=5;Sold at the end=-50000=5' --percent 10 --units 100000
```

```
Cost over 5 years

Years

   year         cost    factor        today
      0  5,00,000.00         1  5,00,000.00
      1    80,000.00  0.909091    72,727.27
      2    82,400.00  0.826446    68,099.17
      3    84,896.00  0.751315    63,783.62
      4    87,491.84  0.683013    59,758.10
      5    40,191.51  0.620921    24,955.77

  total  8,74,979.35            7,89,323.94

Costs

  cost               all years        today  percent
  Price            5,00,000.00  5,00,000.00    63.35
  Power            3,24,979.35  2,44,554.27    30.98
  Repairs          1,00,000.00    75,815.74     9.61
  Sold at the end   -50,000.00   -31,046.07    -3.93

  total            8,74,979.35  7,89,323.94   100.00

Cost over 5 years

  Price today             5,00,000                                                                       = 5,00,000
  Power today             60,000 x (1 + 4 / 100)^(year - 1) / (1 + 10 / 100)^year, for the years 1 to 5, added
                                                                                                         = 2,44,554.27013803081
  Repairs today           20,000 / (1 + 10 / 100)^year, for the years 1 to 5, added                      = 75,815.735388168965
  Sold at the end today   (-50,000) / (1 + 10 / 100)^5                                                   = -31,046.066152957759
  all costs               the costs of all years added, without interest                                 = 8,74,979.35
                          rounded to 2 places, half up; before that it is 8,74,979.3536
  cost for a year         7,89,323.939373242017 x 10 / 100 / (1 - (1 + 10 / 100)^(-5))                   = 2,08,221.67
                          rounded to 2 places, half up; before that it is 2,08,221.6667; the same amount every year that is worth as much as all costs
  cost of one             7,89,323.939373242017 / 1,00,000                                               = 7.893239393732
  cost of today           5,00,000 + 2,44,554.27013803081 + 75,815.735388168965 + (-31,046.066152957759) = 7,89,323.94
                          rounded to 2 places, half up; before that it is 7,89,323.9394
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#life_cycle_cost?costs=Price%3D500000%3D0%3BPower%3D60000%3D1%3D5%3D4%3BRepairs%3D20000%3D1%3D5%3BSold%20at%20the%20end%3D-50000%3D5&percent=10&units=100000)

## quality_cost

**What does good and bad quality cost me?** It gives all costs of quality, exactly. Steps: the sums "prevention", "checking", "faults found inside", "faults found by customers"; "cost of good quality" = the first two; "cost of bad quality" = the last two; only with sales "percent of sales"; "cost of quality" at the end. The table "Quality" has the columns line, amount, percent of all and percent of sales (empty without sales): all lines and these seven sums. Percentages have 15 decimals in the data.

| Input | |
|---|---|
| `lines` | The costs of the period; 1000 at most |
| in each row: `name` | What it is |
| in each row: `group` | What kind it is. `prevention` (so that no faults happen, such as training), `checking` (to find faults (appraisal), such as tests), `inside` (faults found before the goods leave (internal failure), such as scrap and work done again), `outside` (faults found by customers (external failure), such as guarantee and returns) |
| in each row: `amount` | The amount, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `sales` | The sales of the period, above 0. May be left out |

```sh
blood-finance quality_cost --lines 'Training=prevention=40000;Tests=checking=60000;Scrap=inside=90000;Guarantee=outside=110000' --sales 5000000
```

```
Cost of quality

Quality

  line                         amount  percent of all  percent of sales
  Training                     40,000           13.33              0.80
  Tests                        60,000           20.00              1.20
  Scrap                        90,000           30.00              1.80
  Guarantee                  1,10,000           36.67              2.20
  prevention                   40,000           13.33              0.80
  checking                     60,000           20.00              1.20
  faults found inside          90,000           30.00              1.80
  faults found by customers  1,10,000           36.67              2.20
  cost of good quality       1,00,000           33.33              2.00
  cost of bad quality        2,00,000           66.67              4.00
  cost of quality            3,00,000          100.00              6.00

Cost of quality

  prevention                  40,000                                  = 40,000
  checking                    60,000                                  = 60,000
  faults found inside         90,000                                  = 90,000
  faults found by customers   1,10,000                                = 1,10,000
  cost of good quality        40,000 + 60,000                         = 1,00,000
  cost of bad quality         90,000 + 1,10,000                       = 2,00,000
  percent of sales            (1,00,000 + 2,00,000) / 50,00,000 x 100 = 6%
  cost of quality             1,00,000 + 2,00,000                     = 3,00,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#quality_cost?lines=Training%3Dprevention%3D40000%3BTests%3Dchecking%3D60000%3BScrap%3Dinside%3D90000%3BGuarantee%3Doutside%3D110000&sales=5000000)

## throughput

**Which product earns most at the machine that limits everything (throughput accounting)?** It gives the throughput accounting ratio of all products together, with 15 decimals, or 16 digits that count below 1: all throughput / costs. Throughput of one = price - material. Throughput of one hour = that / time. "cost of one hour" = costs / available. Ratio of a product = throughput of one hour / cost of one hour; above 1 it earns more than the factory costs in that time. Steps: "cost of one hour", "hours used" = all units x time, "throughput" = all units x throughput of one, "profit" = throughput - costs, "ratio". The table "Products" has the columns rank (by the ratio, the highest first; equal ones in the order of the list), product, throughput of one, throughput of one hour, ratio, units, hours and throughput, in the order of the ranks, and a last row total. Refused when the units need more hours than there are.

| Input | |
|---|---|
| `products` | The products; 200 at most |
| in each row: `name` | Each name once |
| in each row: `price` | What one brings, 0 or more |
| in each row: `material` | The material in one, 0 or more; wages are not taken off |
| in each row: `time` | The hours that one needs at the narrowest machine, above 0; minutes work too, when available is in minutes |
| in each row: `units` | How many are made, 0 or more |
| `available` | The hours that this machine has in the period, above 0 |
| `costs` | All other costs of the factory in the period, with wages, above 0 |

```sh
blood-finance throughput --products 'A=150=70=2=400;B=130=40=3=300' --available 2000 --costs 50000
```

```
Throughput

Products

  rank  product  throughput of one  throughput of one hour   ratio  units  hours  throughput
     1  A                       80                 40.0000  1.6000    400    800      32,000
     2  B                       90                 30.0000  1.2000    300    900      27,000

        total                                               1.1800         1,700      59,000

Throughput

  cost of one hour   50,000 / 2,000            = 25
  hours used         400 x 2 + 300 x 3         = 1,700
  throughput         400 x 80 + 300 x 90       = 59,000
  ratio of A         80 x 2,000 / (2 x 50,000) = 1.6
  ratio of B         90 x 2,000 / (3 x 50,000) = 1.2
  profit             59,000 - 50,000           = 9,000
  ratio              59,000 / 50,000           = 1.18
                     1 or more: the products earn what the factory costs
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#throughput?products=A%3D150%3D70%3D2%3D400%3BB%3D130%3D40%3D3%3D300&available=2000&costs=50000)

## just_in_time

**What do I save a year when goods come just in time?** It gives what is saved in a year, rounded; below 0 it costs more. = (stock_now - stock_later) x percent / 100, rounded, + all changes (now - later). Steps: "money set free" = stock_now - stock_later (once, not in the value), "saved on the stock", "saved on other costs" (below 0 when they rise), "saved in a year", and "saved in a year, rounded" when the rounding changes it. The table "Year" has the columns cost, now, later and saved: a first row cost of the stock (stock x percent / 100, rounded; its saved cell is the step, and the cell later is now less saved), all changes, and a last row total.

| Input | |
|---|---|
| `stock_now` | The average value of the stock now, 0 or more |
| `stock_later` | Its average value with just in time, 0 or more |
| `percent` | What stock costs in percent of its value a year: interest, room, insurance, loss. From 0 to 1000 |
| `changes` | Other costs of a year that change: orders, freight, higher prices, lost sales when something is missing, fewer faults. 200 at most. May be left out |
| in each row: `name` | Each name once |
| in each row: `now` | A year's cost now, 0 or more. Left out: `0` |
| in each row: `later` | A year's cost later, 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance just_in_time --stock_now 2000000 --stock_later 400000 --percent 18 --changes 'Orders=50000=170000;Store room=150000=60000;Lost sales=0=45000'
```

```
Goods just in time

Year

  cost                       now      later        saved
  cost of the stock  3,60,000.00  72,000.00  2,88,000.00
  Orders                  50,000   1,70,000    -1,20,000
  Store room            1,50,000     60,000       90,000
  Lost sales                   0     45,000      -45,000

  total                 5,60,000   3,47,000     2,13,000

Goods just in time

  money set free         20,00,000 - 4,00,000        = 16,00,000
                         once, and not every year
  saved on the stock     16,00,000 x 18 / 100        = 2,88,000.00
  saved on other costs   -1,20,000 + 90,000 - 45,000 = -75,000
  saved in a year        2,88,000 - 75,000           = 2,13,000
                         before any cost of changing over
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#just_in_time?stock_now=2000000&stock_later=400000&percent=18&changes=Orders%3D50000%3D170000%3BStore%20room%3D150000%3D60000%3BLost%20sales%3D0%3D45000)

## learning_curve

**How much time does work take when people get faster with practice (learning curve)?** It gives the time for these units together, with 15 decimals, or 16 digits that count below 1. b = ln(percent / 100) / ln 2. average (Wright): the average time of the first x units is first x x^b, so the time for all x is first x x^(b + 1). unit (Crawford): the time of unit number x alone is first x x^b, and the times are added up unit by unit. With before, these units come after those: the time for before + units less the time for before. Steps: "learning index" (b), "time of all units" (before + units), only with before "time of the units before", "time of the last unit" (average: the time for all units less the time for one fewer; unit: first x x^b), "average time" = time / units, only with hour_rate "cost" = time x hour_rate, not rounded; "time" at the end.

| Input | |
|---|---|
| `first` | The time that the first unit took, or the average of the first batch when a unit is a batch; above 0 and 1000000000 at most |
| `percent` | The learning rate: what the time falls to, in percent, whenever the units double; 80 means 20% less. Above 0 and 100 at most |
| `units` | How many units are to be made, from 1. Together with before 1000000000 at most, and 10000 for unit |
| `by` | Which time falls by this percentage. `average` (the average time of all units until then (Wright)), `unit` (the time of the single unit (Crawford)) |
| `before` | How many were made before them. Left out: `0` |
| `hour_rate` | What one hour costs, 0 or more, for the cost. May be left out |

```sh
blood-finance learning_curve --first 100 --percent 80 --units 4 --before 4 --by average --hour_rate 50
```

```
4 units with a learning rate of 80%

  learning index             ln(80 / 100) / ln 2                       = -0.3219280948873623
                             the power of the number of units
  time of all units          100 x 8 x 8^(-0.3219280948873623)         = 409.6
                             8 times the average time of all of them
  time of the units before   100 x 4 x 4^(-0.3219280948873623)         = 256
  time of the last unit      409.6 - 100 x 7 x 7^(-0.3219280948873623) = 35.457332740713491
  average time               (409.6 - 256) / 4                         = 38.4
  cost                       (409.6 - 256) x 50                        = 7,680
  time                       409.6 - 256                               = 153.6
                             the average time of all units falls to 80% whenever they double (Wright)
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#learning_curve?first=100&percent=80&units=4&by=average&before=4&hour_rate=50)
