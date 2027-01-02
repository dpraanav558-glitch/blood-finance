# Market and industry

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## market_share

**How large is the market, and which part of it do I have?** It gives my sales in percent of the market, not rounded (15 decimals). The market is given, or counted as customers x each x price, rounded (give one of the two ways and not both). Steps: "market" (only when it is counted), "still open" = market - sales, "against the largest rival" = sales / rival (relative market share, not rounded; only with rival), and last "market share". A market above 1000000000000000 is refused, also when it is counted. Sales above the market are refused, and so are sales and rival together above it.

| Input | |
|---|---|
| `sales` | My own sales, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `market` | The sales of the whole market, mine included, above 0. May be left out |
| `customers` | How many customers there are, above 0, with 10 decimals at most and not above 10000000000. May be left out |
| `each` | How many pieces one customer buys in the time that is looked at, above 0, with 10 decimals at most and not above 10000000000. May be left out |
| `price` | The price of one piece, above 0, with 10 decimals at most and not above 10000000000. May be left out |
| `rival` | The sales of the largest rival, above 0. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance market_share --sales 1800000 --customers 50000 --each 12 --price 20 --rival 3000000
```

```
Part of the market

  market                      50,000 x 12 x 20              = 1,20,00,000.00
  still open                  1,20,00,000 - 18,00,000       = 1,02,00,000
  against the largest rival   18,00,000 / 30,00,000         = 0.6
                              below 1: the rival is larger
  market share                18,00,000 / 1,20,00,000 x 100 = 15%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#market_share?sales=1800000&customers=50000&each=12&price=20&rival=3000000)

## market_concentration

**Is a market in the hands of a few (HHI)?** It gives the Herfindahl-Hirschman index, not rounded (15 decimals): each share in percent, squared, and all added, so that one firm alone gives 10000. A share is sales / all x 100, where all = the sales of all firms + others. others counts in all, but adds nothing to the index, as if those firms were very many and very small. Steps: "all sales"; "four largest in percent" (CR4, the shares of the four largest firms, or of all when there are fewer; others is no firm); "as many equal firms" = 10000 / index (from the index with all its digits); "HHI". With merging, all of this is before the merger, and then come "HHI after the merger" (the firms count as one) and "change by the merger" = after - before; the value is then the HHI after the merger. The table "Firms" has the columns firm, sales, share in percent and squared, in the order that is given, with a row others when it is above 0 (squared is empty) and a last row total. Which numbers are too high is set by the law of each country, so it is not judged. Also known as `hhi`, `herfindahl`.

| Input | |
|---|---|
| `firms` | The firms, 1000 at most |
| in each row: `name` | Each name once; no blanks when it stands in merging |
| in each row: `sales` | Its sales, or its share in any unit, 0 or more, with 10 decimals at most and not above 1000000000000000. Not all 0 |
| `others` | The sales of all firms that are not in the list, 0 or more, with 10 decimals at most and not above 1000000000000000. Left out: `0` |
| `merging` | The names of two or more firms that want to become one, with blanks between them, such as B C. May be left out |

```sh
blood-finance market_concentration --firms 'A=40;B=30;C=20;D=10' --merging 'C D'
```

```
Concentration of a market with 4 firms

Firms

  firm   sales  share in percent   squared
  A         40             40.00  1,600.00
  B         30             30.00    900.00
  C         20             20.00    400.00
  D         10             10.00    100.00

  total    100            100.00  3,000.00

Concentration of a market with 4 firms

  all sales                 40 + 30 + 20 + 10                                            = 100
  four largest in percent   (40 + 30 + 20 + 10) / 100 x 100                              = 100%
  as many equal firms       10,000 / 3,000                                               = 3.333333333333
  HHI                       (40 / 100 x 100)^2 + (30 / 100 x 100)^2 + (20 / 100 x 100)^2 + (10 / 100 x 100)^2
                                                                                         = 3,000
                            one firm alone gives 10,000
  change by the merger      3,400 - 3,000                                                = 400
  HHI after the merger      (40 / 100 x 100)^2 + (30 / 100 x 100)^2 + (30 / 100 x 100)^2 = 3,400
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#market_concentration?firms=A%3D40%3BB%3D30%3BC%3D20%3BD%3D10&merging=C%20D)

## price_elasticity

**How strongly do my customers react to a price (price elasticity of demand)?** It gives the elasticity, not rounded (15 decimals): change of the quantity in percent / change of the other one in percent. A change is after - before, divided by (before + after) / 2 for arc and by before for point, x 100. Steps: "change of quantity in percent" first, then "change of price in percent", "sales before" and "sales after" (price x quantity, exact), and last "elasticity". It is below 0 when less is bought at a higher price. A note says what it means: below -1 elastic (the quantity moves more than the price), exactly -1 in step, from above -1 to below 0 inelastic, 0 no reaction, above 0 unusual.

| Input | |
|---|---|
| `price_before` | The price before, above 0, with 10 decimals at most and not above 10000000000 |
| `price_after` | The price after, above 0 and not the same as before |
| `quantity_before` | How many were bought before, 0 or more, and above 0 with point |
| `quantity_after` | How many were bought after, 0 or more; before and after must not both be 0 |
| `by` | What a change is measured against; the two ways give different results. `arc` (the average of before and after (midpoint), so that the way back gives the same), `point` (the value before) |

```sh
blood-finance price_elasticity --price_before 100 --price_after 110 --quantity_before 1000 --quantity_after 850 --by arc
```

```
Reaction to the price, against the average of before and after

  change of quantity in percent   (850 - 1,000) / ((1,000 + 850) / 2) x 100 = -16.216216216216
  change of price in percent      (110 - 100) / ((100 + 110) / 2) x 100     = 9.52380952381
  sales before                    100 x 1,000                               = 1,00,000
  sales after                     110 x 850                                 = 93,500
  elasticity                      (-16.216216216216) / 9.52380952381        = -1.702702702703
                                  elastic: the quantity moves more than the price, so a lower price brings more sales
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_elasticity?price_before=100&price_after=110&quantity_before=1000&quantity_after=850&by=arc)

## income_elasticity

**How does demand change with the income of the buyers?** It gives the elasticity, not rounded (15 decimals): change of the quantity in percent / change of the other one in percent. A change is after - before, divided by (before + after) / 2 for arc and by before for point, x 100. Steps: "change of quantity in percent" first, then "change of income in percent", and last "elasticity". A note says what it means: below 0 an inferior good, 0 no reaction, from above 0 to 1 a necessity, above 1 a luxury.

| Input | |
|---|---|
| `income_before` | The income of the buyers before, above 0, with 10 decimals at most and not above 10000000000 |
| `income_after` | The income of the buyers after, above 0 and not the same as before |
| `quantity_before` | How many were bought before, 0 or more, and above 0 with point |
| `quantity_after` | How many were bought after, 0 or more; before and after must not both be 0 |
| `by` | What a change is measured against; the two ways give different results. `arc` (the average of before and after (midpoint), so that the way back gives the same), `point` (the value before) |

```sh
blood-finance income_elasticity --income_before 40000 --income_after 44000 --quantity_before 200 --quantity_after 230 --by point
```

```
Reaction to the income, against the value before

  change of quantity in percent   (230 - 200) / 200 x 100          = 15
  change of income in percent     (44,000 - 40,000) / 40,000 x 100 = 10
  elasticity                      15 / 10                          = 1.5
                                  a luxury: demand moves more than the income
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#income_elasticity?income_before=40000&income_after=44000&quantity_before=200&quantity_after=230&by=point)

## cross_elasticity

**Does the price of another product change my sales?** It gives the elasticity, not rounded (15 decimals): change of the quantity in percent / change of the other one in percent. A change is after - before, divided by (before + after) / 2 for arc and by before for point, x 100. Steps: "change of quantity in percent" first, then "change of other price in percent", and last "elasticity". A note says what it means: above 0 the two replace each other (substitutes), below 0 they are used together (complements), 0 they have nothing to do with each other.

| Input | |
|---|---|
| `price_before` | The price of the other product before, above 0, with 10 decimals at most and not above 10000000000 |
| `price_after` | The price of the other product after, above 0 and not the same as before |
| `quantity_before` | How many of my product were bought before, 0 or more, and above 0 with point |
| `quantity_after` | How many of my product were bought after, 0 or more; before and after must not both be 0 |
| `by` | What a change is measured against; the two ways give different results. `arc` (the average of before and after (midpoint), so that the way back gives the same), `point` (the value before) |

```sh
blood-finance cross_elasticity --price_before 50 --price_after 60 --quantity_before 400 --quantity_after 480 --by point
```

```
Reaction to the price of another product, against the value before

  change of quantity in percent      (480 - 400) / 400 x 100 = 20
  change of other price in percent   (60 - 50) / 50 x 100    = 20
  elasticity                         20 / 20                 = 1
                                     the two replace each other (substitutes)
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cross_elasticity?price_before=50&price_after=60&quantity_before=400&quantity_after=480&by=point)

## supply_elasticity

**How much more is offered when the price rises?** It gives the elasticity, not rounded (15 decimals): change of the quantity in percent / change of the other one in percent. A change is after - before, divided by (before + after) / 2 for arc and by before for point, x 100. Steps: "change of quantity in percent" first, then "change of price in percent", and last "elasticity". A note says what it means: above 1 elastic, exactly 1 in step, from above 0 to below 1 inelastic, 0 no reaction, below 0 unusual.

| Input | |
|---|---|
| `price_before` | The price before, above 0, with 10 decimals at most and not above 10000000000 |
| `price_after` | The price after, above 0 and not the same as before |
| `quantity_before` | How many were offered before, 0 or more, and above 0 with point |
| `quantity_after` | How many were offered after, 0 or more; before and after must not both be 0 |
| `by` | What a change is measured against; the two ways give different results. `arc` (the average of before and after (midpoint), so that the way back gives the same), `point` (the value before) |

```sh
blood-finance supply_elasticity --price_before 20 --price_after 25 --quantity_before 900 --quantity_after 1200 --by arc
```

```
Reaction of the supply to the price, against the average of before and after

  change of quantity in percent   (1,200 - 900) / ((900 + 1,200) / 2) x 100 = 28.571428571429
  change of price in percent      (25 - 20) / ((20 + 25) / 2) x 100         = 22.222222222222
  elasticity                      28.571428571429 / 22.222222222222         = 1.285714285714
                                  elastic: the quantity moves more than the price
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#supply_elasticity?price_before=20&price_after=25&quantity_before=900&quantity_after=1200&by=arc)

## price_change_break_even

**How much more must I sell after a lower price, or how much may I lose after a higher one?** It gives the change of the units in percent at which the profit stays the same, not rounded (15 decimals): (units needed / units - 1) x 100, where units needed = (units x old margin + extra) / new margin. Without units it is (old margin / new margin - 1) x 100. Above 0: so much more must be sold; below 0: so much may be lost. Steps: "new price" = price x (1 + change / 100), "old margin" = price - cost, "new margin" = new price - cost, "units needed" (only with units, not rounded), "elasticity at which it is equal" = the value / change (customers must react more strongly than this for a lower price to pay, and less strongly for a higher one), and last "change of units in percent". Nothing is rounded. Refused when the old or the new margin is not above 0, or when units x old margin + extra is below 0.

| Input | |
|---|---|
| `price` | The price of one now, above 0, with 10 decimals at most and not above 10000000000 |
| `cost` | The variable cost of one, 0 or more, with 10 decimals at most and not above 10000000000 |
| `change` | The change of the price in percent, above -100 and 1000 at most, not 0: -10 is 10% cheaper |
| `units` | How many are sold now, above 0, with 10 decimals at most and not above 10000000000; needed with extra. May be left out |
| `extra` | How much more the fixed costs are after the change, such as for advertising; below 0 when they are less. Left out: `0` |

```sh
blood-finance price_change_break_even --price 200 --cost 120 --change -10 --units 1000 --extra 6000
```

```
Price of 200 changed by -10%

  new price                         200 x (1 + (-10) / 100)                               = 180
  old margin                        200 - 120                                             = 80
  new margin                        180 - 120                                             = 60
  units needed                      (1,000 x 80 + 6,000) / 60                             = 1,433.333333333333
  elasticity at which it is equal   ((1,000 x 80 + 6,000) / 60 / 1,000 - 1) x 100 / (-10) = -4.333333333333
                                    the lower price pays when customers react more strongly than this
  change of units in percent        ((1,000 x 80 + 6,000) / 60 / 1,000 - 1) x 100         = 43.333333333333
                                    so many units more must be sold, and the profit is the same
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_change_break_even?price=200&cost=120&change=-10&units=1000&extra=6000)

## market_price

**At which price do buyers and sellers meet (equilibrium)?** It gives the price that buyers pay, not rounded (15 decimals): (wanted - offered + rises x tax) / (falls + rises). Demand is wanted - falls x price, and supply is offered + rises x (price - tax), both straight lines. Nothing is rounded. Steps: "quantity" = wanted - falls x price; "sellers keep" = price - tax, "tax in all" = tax x quantity and "buyers bear in percent" = rises / (falls + rises) x 100 (these three only when tax is not 0); "gain of the buyers" (consumer surplus) = quantity^2 / (2 x falls); "gain of the sellers" (producer surplus, with k = what sellers keep) = quantity^2 / (2 x rises) when offered is below 0, and otherwise (offered + quantity) / 2 x k; "price". With fixed_price there are also "wanted at the fixed price", "offered at the fixed price" (each at least 0) and "short at the fixed price" = wanted - offered (below 0: more is offered than bought). Refused when no quantity above 0 comes out, or when the price or what sellers keep would be below 0.

| Input | |
|---|---|
| `wanted` | How much would be bought if the price were 0, above 0, with 10 decimals at most and not above 10000000000 |
| `falls` | How much less is bought for each 1 that the price is higher, above 0, with 10 decimals at most and not above 10000000000 |
| `offered` | How much would be offered if the price were 0; usually 0 or below 0, and not below -10000000000 |
| `rises` | How much more is offered for each 1 that the price is higher, 0 or more |
| `tax` | A tax on each piece, which sellers pay out of the price; below 0 it is a subsidy. Left out: `0` |
| `fixed_price` | A price that is set by law, 0 or more, to see what is missing or left over. May be left out |

```sh
blood-finance market_price --wanted 1000 --falls 20 --offered -200 --rises 40 --tax 3
```

```
Where buyers and sellers meet

  quantity                 1,000 - 20 x (1,000 - (-200) + 40 x 3) / (20 + 40) = 560
  sellers keep             (1,000 - (-200) + 40 x 3) / (20 + 40) - 3          = 19
  tax in all               3 x 560                                            = 1,680
  buyers bear in percent   40 / (20 + 40) x 100                               = 66.666667%
  gain of the buyers       560^2 / (2 x 20)                                   = 7,840
                           what they would have paid more, all together
  gain of the sellers      560^2 / (2 x 40)                                   = 3,920
                           what they get above the lowest price that they would have taken, all together
  price                    (1,000 - (-200) + 40 x 3) / (20 + 40)              = 22
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#market_price?wanted=1000&falls=20&offered=-200&rises=40&tax=3)

## marginal_cost

**What does one more unit cost, and from where on does it get dearer?** It gives the lowest cost of one more unit in all rows, not rounded (15 decimals). Between a row and the one before it, more = the units that came on top, and the cost of one more = cost x (used - used before) / more. It is empty where nothing or less came on top. The table "Levels" has the columns used, made, "one more used gives" (marginal product: more / (used - used before)), "made by one" (made / used; empty when used is 0), cost in all (fixed + cost x used), cost of one (cost in all / made; empty when made is 0), "cost of one more", and, only with price, profit (price x made - cost in all). The first row has no one more. Steps: "gets dearer after" = used in the row with the lowest cost of one more (the first one when several are equal); only with price: "best used" = used in the row with the highest profit (the first one when equal) and "best profit"; last "lowest cost of one more". Nothing is rounded.

| Input | |
|---|---|
| `levels` | From 2 to 1000 rows, in rising order of used |
| in each row: `used` | How much goes in, such as workers or hours, 0 or more, with 10 decimals at most and not above 10000000000, and more than in the row before |
| in each row: `made` | How many units come out, 0 or more, with 10 decimals at most and not above 10000000000; at least one row must have more than the one before |
| `cost` | What one more of used costs, such as the pay of a worker, above 0, with 10 decimals at most and not above 10000000000 |
| `fixed` | The costs that are there in any case, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `price` | The price of one unit, above 0, with 10 decimals at most and not above 10000000000. May be left out |

```sh
blood-finance marginal_cost --levels '0=0;1=10;2=25;3=37;4=45;5=50' --cost 300 --fixed 200 --price 40
```

```
Cost of one more unit

Levels

  used  made  one more used gives  made by one  cost in all  cost of one  cost of one more  profit
     0     0                                            200                                   -200
     1    10              10.0000      10.0000          500      50.0000           30.0000    -100
     2    25              15.0000      12.5000          800      32.0000           20.0000     200
     3    37              12.0000      12.3333        1,100      29.7297           25.0000     380
     4    45               8.0000      11.2500        1,400      31.1111           37.5000     400
     5    50               5.0000      10.0000        1,700      34.0000           60.0000     300

Cost of one more unit

  gets dearer after         used in the row with the lowest cost of one more = 2
  best used                 used in the row with the highest profit          = 4
  best profit               40 x 45 - (200 + 300 x 4)                        = 400
  lowest cost of one more   300 x (2 - 1) / (25 - 10)                        = 20
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#marginal_cost?levels=0%3D0%3B1%3D10%3B2%3D25%3B3%3D37%3B4%3D45%3B5%3D50&cost=300&fixed=200&price=40)

## market_output

**What price comes out when I sell alone, and when many sell (monopoly and competition)?** It gives the price that gives the highest profit when one sells alone, not rounded (15 decimals): (highest + cost) / 2. The price is highest - falls x quantity of all, and one piece costs the same however many are made. With m = highest - cost: alone, quantity = m / (2 x falls) and price = highest - falls x quantity. Few (only with sellers, n of them, who each choose their quantity at the same time; Cournot): quantity of all = n x m / ((n + 1) x falls), price = (highest + n x cost) / (n + 1). Many: quantity = m / falls and price = cost. The table "Markets" has the rows alone, few and many with the columns market, quantity, price, profit (of all sellers, (price - cost) x quantity, before fixed), "gain of the buyers" (falls x quantity^2 / 2) and lost (what nobody gets, against many: falls x (quantity of many - quantity)^2 / 2). Steps: "quantity alone", "profit alone" = profit - fixed, "quantity of many", "lost when alone", with sellers "price of few" and "profit of each of the few" = profit / n - fixed, and last "price alone". Nothing is rounded. Also known as `monopoly_price`.

| Input | |
|---|---|
| `highest` | The price at which nobody buys any more, above cost, with 10 decimals at most and not above 10000000000 |
| `falls` | How much the price falls for each piece more that is sold, above 0, with 10 decimals at most and not above 10000000000 |
| `cost` | What one more piece costs, 0 or more, with 10 decimals at most and not above 10000000000 |
| `fixed` | The fixed costs of each seller, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `sellers` | How many sellers there are in the market of few, from 2 to 1000. May be left out |

```sh
blood-finance market_output --highest 100 --falls 2 --cost 20 --fixed 300 --sellers 2
```

```
One seller, and many

Markets

  market  quantity    price    profit  gain of the buyers      lost
  alone    20.0000  60.0000  800.0000            400.0000  400.0000
  few      26.6667  46.6667  711.1111            711.1111  177.7778
  many     40.0000  20.0000    0.0000          1,600.0000    0.0000

One seller, and many

  quantity alone              (100 - 20) / (2 x 2)                 = 20
  profit alone                (100 - 20)^2 / (4 x 2) - 300         = 500
  quantity of many            (100 - 20) / 2                       = 40
  lost when alone             (100 - 20)^2 / (8 x 2)               = 400
                              what buyers and the seller miss together, against many sellers
  price of few                (100 + 2 x 20) / (2 + 1)             = 46.666666666667
  profit of each of the few   (100 - 20)^2 / ((2 + 1)^2 x 2) - 300 = 55.555555555556
  price alone                 (100 + 20) / 2                       = 60
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#market_output?highest=100&falls=2&cost=20&fixed=300&sellers=2)

## customer_profit

**Which customers earn me money, and which ones cost me money?** It gives the profit of all customers together. For each customer: served = the sum of uses x amount over all activities, rounded once for each customer; profit = sales - goods - served. The table "Customers" has the customers from the highest profit to the lowest (in the given order when equal), with the columns customer, sales, goods, served, profit, in percent of sales (empty when there are no sales), and running (the profit of this one and all above it), and a last row total with running empty. Steps: "earned" (all profits above 0), "lost" (all below 0), "customers that cost money" (how many), and last "profit". Nothing but served is rounded.

| Input | |
|---|---|
| `activities` | What customers need besides the goods; 50 at most |
| in each row: `name` | What is done, such as a visit; each name once |
| in each row: `amount` | What it costs once, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `customers` | The customers; 1000 at most |
| in each row: `name` | Each name once |
| in each row: `sales` | The sales after discounts, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| in each row: `goods` | What the goods cost, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| in each row: `uses` | How often each activity was needed, in the order of the activities, with blanks between them: 12 3. 0 or more, with 10 decimals at most and not above 10000000000 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance customer_profit --activities 'Order=150;Visit=800;Express delivery=300' --customers 'Anand=200000=140000=20 4 2;Bose=80000=60000=90 10 25;Chand=150000=110000=30 6 0'
```

```
Profit of 3 customers

Customers

  customer     sales     goods  served  profit  in percent of sales  running
  Anand     2,00,000  1,40,000   6,800  53,200                26.60   53,200
  Chand     1,50,000  1,10,000   9,300  30,700                20.47   83,900
  Bose        80,000    60,000  29,000  -9,000               -11.25   74,900

  total     4,30,000  3,10,000  45,100  74,900                17.42

Profit of 3 customers

  earned                      53,200 + 30,700 = 83,900
  lost                        -9,000          = -9,000
  customers that cost money   counted         = 1
  profit                      83,900 - 9,000  = 74,900
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#customer_profit?activities=Order%3D150%3BVisit%3D800%3BExpress%20delivery%3D300&customers=Anand%3D200000%3D140000%3D20%204%202%3BBose%3D80000%3D60000%3D90%2010%2025%3BChand%3D150000%3D110000%3D30%206%200)
