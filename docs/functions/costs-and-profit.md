# Costs and profit

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## break_even_mix

**How much must I sell to lose nothing when I sell several products?** It gives the sales in money, rounded, at which all products together cover the fixed costs and the wanted profit, when they are always sold in the same mix. Steps: "sales of one mix" = all share x price; "contribution of one mix" = all share x (price - variable), which must be above 0; "mixes" = (fixed + profit) / contribution of one mix, not rounded; "contribution in percent of sales"; "sales" = mixes x sales of one mix. The table "Products" has the columns product, share, contribution of one, units (mixes x share, not rounded), whole units (always up), sales (rounded each by itself) and contribution (units x contribution of one, rounded), and a last row total, where sales and contribution are the rounded sums and not the sums of the cells.

| Input | |
|---|---|
| `fixed` | The costs that stay the same however much is sold, 0 or more |
| `products` | The products; 100 at most |
| in each row: `name` | Each name once |
| in each row: `price` | What one brings, above 0 |
| in each row: `variable` | What each one costs, 0 or more; it can be more than the price |
| in each row: `share` | How many of it are in one mix, above 0: 3 and 2 when three of one are sold for two of the other |
| `profit` | A profit to earn on top, 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance break_even_mix --fixed 180000 --products 'Chair=100=60=3;Table=250=130=2'
```

```
Break-even with 2 products

Products

  product  share  contribution of one  units  whole units        sales  contribution
  Chair        3                   40  1,500        1,500  1,50,000.00     60,000.00
  Table        2                  120  1,000        1,000  2,50,000.00   1,20,000.00

  total                                                    4,00,000.00   1,80,000.00

Break-even with 2 products

  sales of one mix                   3 x 100 + 2 x 250 = 800
  contribution of one mix            3 x 40 + 2 x 120  = 360
  contribution in percent of sales   360 / 800 x 100   = 45%
  mixes                              1,80,000 / 360    = 500
  sales                              500 x 800         = 4,00,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#break_even_mix?fixed=180000&products=Chair%3D100%3D60%3D3%3BTable%3D250%3D130%3D2)

## financial_leverage

**By how much does the profit of the owners move when the operating profit moves by 1%?** It gives the financial leverage, with 15 decimals, or 16 digits that count below 1: ebit / (ebit - interest - preferred / (1 - percent / 100)). The part below the line is the step "left for the owners before tax"; when it is not above 0, it is refused. Also known as `dfl`, `degree_of_financial_leverage`.

| Input | |
|---|---|
| `ebit` | The operating profit: before interest and tax, above 0 |
| `interest` | The interest, 0 or more |
| `preferred` | Dividends on preference shares, 0 or more. Left out: `0` |
| `percent` | The tax on the profit in percent, from 0 to below 100. Left out: `0` |

```sh
blood-finance financial_leverage --ebit 500000 --interest 100000 --preferred 75000 --percent 25
```

```
Financial leverage at an operating profit of 5,00,000

  left for the owners before tax   5,00,000 - 1,00,000 - 75,000 / (1 - 25 / 100) = 3,00,000
  financial leverage               5,00,000 / 3,00,000                           = 1.666666666667
                                   when the operating profit moves by 1%, the profit of the owners moves by this many percent
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#financial_leverage?ebit=500000&interest=100000&preferred=75000&percent=25)

## total_leverage

**By how much does the profit of the owners move when the sales move by 1%?** It gives the total leverage, with 15 decimals, or 16 digits that count below 1: contribution / (contribution - fixed - interest - preferred / (1 - percent / 100)). Steps: "operating profit" = contribution - fixed, "operating leverage" = contribution / operating profit, "left for the owners before tax", "financial leverage" = operating profit / that, and "total leverage", which is the one times the other. When the operating profit or what is left for the owners is not above 0, it is refused. Also known as `dtl`, `dcl`, `degree_of_total_leverage`.

| Input | |
|---|---|
| `contribution` | The sales less all variable costs, above 0 |
| `fixed` | The costs that stay the same however much is sold, 0 or more |
| `interest` | The interest, 0 or more. Left out: `0` |
| `preferred` | Dividends on preference shares, 0 or more. Left out: `0` |
| `percent` | The tax on the profit in percent, from 0 to below 100. Left out: `0` |

```sh
blood-finance total_leverage --contribution 800000 --fixed 300000 --interest 100000
```

```
Total leverage at a contribution of 8,00,000

  operating profit                 8,00,000 - 3,00,000 = 5,00,000
  operating leverage               8,00,000 / 5,00,000 = 1.6
  left for the owners before tax   5,00,000 - 1,00,000 = 4,00,000
  financial leverage               5,00,000 / 4,00,000 = 1.25
  total leverage                   8,00,000 / 4,00,000 = 2
                                   the same as operating leverage x financial leverage
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#total_leverage?contribution=800000&fixed=300000&interest=100000)

## contribution

**What does each sale leave for the fixed costs and the profit (contribution)?** It gives the contribution of all units, exactly: units x (price - variable); it can be below 0. Steps: "contribution of one" = price - variable; "contribution in percent of sales" (P/V ratio) = contribution of one / price x 100, with 15 decimals; "contribution"; only with fixed: "profit" = contribution - fixed; the value stays the contribution.

| Input | |
|---|---|
| `price` | What one unit brings, above 0 and 10000000000 at most, with 10 decimals at most |
| `variable` | The costs that each unit adds (variable costs), 0 or more |
| `units` | How many are sold, 0 or more. Left out: `1` |
| `fixed` | The fixed costs, 0 or more, for the profit. May be left out |

```sh
blood-finance contribution --price 250 --variable 150 --units 8000 --fixed 500000
```

```
Contribution of 8,000 units at a price of 250

  contribution of one                250 - 150           = 100
  contribution in percent of sales   100 / 250 x 100     = 40%
  contribution                       8,000 x 100         = 8,00,000
  profit                             8,00,000 - 5,00,000 = 3,00,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#contribution?price=250&variable=150&units=8000&fixed=500000)

## target_profit

**How much must I sell to earn a certain profit?** It gives the whole units, always up. Give profit (an amount) or margin (a percentage of the sales), both after the tax in percent. Steps: "from each unit" = price - variable; with profit: "profit before tax" = profit / (1 - percent / 100) and "units" = (fixed + profit before tax) / from each unit; with margin: "profit before tax in each unit" = price x margin / (100 - percent) and "units" = fixed / (from each unit - that), which is refused when nothing is left there. Then "whole units", and "sales" = whole units x price. Units and the profit before tax are not rounded.

| Input | |
|---|---|
| `fixed` | The costs that stay the same however much is sold, 0 or more |
| `price` | What one unit brings, above 0 and 10000000000 at most, with 10 decimals at most |
| `variable` | The variable costs of one unit, 0 or more and below the price |
| `profit` | The wanted profit as an amount, 0 or more. May be left out |
| `margin` | The wanted profit in percent of the sales, from 0 to below 100. May be left out |
| `percent` | The tax on the profit in percent, from 0 to below 100. Left out: `0` |

```sh
blood-finance target_profit --fixed 500000 --price 250 --variable 150 --profit 300000 --percent 25
```

```
Sales for a wanted profit

  from each unit      250 - 150                   = 100
  profit before tax   3,00,000 / (1 - 25 / 100)   = 4,00,000
  units               (5,00,000 + 4,00,000) / 100 = 9,000
  whole units         always up                   = 9,000
  sales               9,000 x 250                 = 22,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#target_profit?fixed=500000&price=250&variable=150&profit=300000&percent=25)

## absorption_profit

**What is my profit when fixed costs are a part of the stock (absorption costing)?** It gives the profit, rounded: sales - cost of what was sold (its variable and its fixed costs of making) - fixed costs that were not charged - selling costs. Opening stock is sold first, and its variable cost is that of this period. Rate = fixed / normal. Stock at the end = opening + made - sold; the fixed costs in it are (the units of this period that are left) x rate + (units of the opening stock that are left) x opening_fixed. The table "Reconciliation" has the columns line and amount with the rows profit with fixed costs in stock (absorption), fixed costs in the stock at the end (taken off), fixed costs in the stock at the start (added), rounding (only when the rounded lines make a difference), and profit without them (marginal). The table "Profit" has the columns line and amount: sales; stock at the start, variable costs of making, fixed costs charged (made x rate), stock at the end (taken off), cost of sales; fixed costs not charged = fixed - made x rate (below 0 when too much was charged); gross profit = sales - cost of sales - fixed costs not charged; variable selling costs; other fixed costs; profit. Every line is rounded once from its exact number, and the sums are made of the rounded lines.

| Input | |
|---|---|
| `made` | Units made, above 0 |
| `sold` | Units sold, 0 or more, and not more than opening + made |
| `price` | What one unit brings, 0 or more |
| `variable` | The variable costs of making one unit, 0 or more |
| `fixed` | The fixed costs of making, for the period, 0 or more |
| `opening` | Units in stock at the start, 0 or more. Left out: `0` |
| `normal` | The units that are usually made, above 0; the fixed costs are spread over them. Without it they are spread over the units made. May be left out |
| `selling` | The variable costs of selling one unit, 0 or more. Left out: `0` |
| `other_fixed` | The fixed costs of office and selling, 0 or more. Left out: `0` |
| `opening_fixed` | The fixed costs in one unit of the opening stock, 0 or more; without it the rate of this period is used. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance absorption_profit --opening 0 --made 10000 --sold 8000 --price 50 --variable 20 --fixed 100000 --selling 3 --other_fixed 40000
```

```
Profit with fixed costs in the stock

Profit

  line                           amount
  sales                     4,00,000.00
  stock at the start               0.00
  variable costs of making  2,00,000.00
  fixed costs charged       1,00,000.00
  stock at the end           -60,000.00
  cost of sales             2,40,000.00
  fixed costs not charged          0.00
  gross profit              1,60,000.00
  variable selling costs      24,000.00
  other fixed costs           40,000.00
  profit                      96,000.00

Reconciliation

  line                                       amount
  profit with fixed costs in stock        96,000.00
  fixed costs in the stock at the end    -20,000.00
  fixed costs in the stock at the start        0.00
  profit without them                     76,000.00

Profit with fixed costs in the stock

  fixed costs in one unit                 1,00,000 / 10,000                = 10
  sales                                   8,000 x 50                       = 4,00,000.00
  stock at the start                      0 x (20 + 10)                    = 0.00
  variable costs of making                10,000 x 20                      = 2,00,000.00
  fixed costs charged                     10,000 x 10                      = 1,00,000.00
  stock at the end                        2,000 x (20 + 10)                = 60,000.00
  cost of sales                           0 + 2,00,000 + 1,00,000 - 60,000 = 2,40,000
  fixed costs not charged                 1,00,000 - 1,00,000              = 0
  gross profit                            4,00,000 - 2,40,000 + 0          = 1,60,000
  variable selling costs                  8,000 x 3                        = 24,000.00
  profit                                  1,60,000 - 24,000 - 40,000       = 96,000
  fixed costs in the stock at the end     2,000 x 10                       = 20,000.00
  fixed costs in the stock at the start   0 x 10                           = 0.00
                                          the other way gives a profit that is lower by 20,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#absorption_profit?made=10000&sold=8000&price=50&variable=20&fixed=100000&opening=0&selling=3&other_fixed=40000)

## marginal_profit

**What is my profit when fixed costs are never a part of the stock (marginal or variable costing)?** It gives the profit, rounded: sold x (price - variable - selling) - fixed - other_fixed. Opening stock is sold first, and its variable cost is that of this period. Rate = fixed / normal. Stock at the end = opening + made - sold; the fixed costs in it are (the units of this period that are left) x rate + (units of the opening stock that are left) x opening_fixed. The table "Reconciliation" has the columns line and amount with the rows profit with fixed costs in stock (absorption), fixed costs in the stock at the end (taken off), fixed costs in the stock at the start (added), rounding (only when the rounded lines make a difference), and profit without them (marginal). The table "Profit" has the columns line and amount: sales, variable costs of what was sold, variable selling costs, contribution, fixed costs of making, other fixed costs, profit. Every line is rounded once from its exact number, and the sums are made of the rounded lines.

| Input | |
|---|---|
| `made` | Units made, above 0 |
| `sold` | Units sold, 0 or more, and not more than opening + made |
| `price` | What one unit brings, 0 or more |
| `variable` | The variable costs of making one unit, 0 or more |
| `fixed` | The fixed costs of making, for the period, 0 or more |
| `opening` | Units in stock at the start, 0 or more. Left out: `0` |
| `normal` | The units that are usually made, above 0; the fixed costs are spread over them. Without it they are spread over the units made. May be left out |
| `selling` | The variable costs of selling one unit, 0 or more. Left out: `0` |
| `other_fixed` | The fixed costs of office and selling, 0 or more. Left out: `0` |
| `opening_fixed` | The fixed costs in one unit of the opening stock, 0 or more; without it the rate of this period is used. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance marginal_profit --opening 0 --made 10000 --sold 8000 --price 50 --variable 20 --fixed 100000 --selling 3 --other_fixed 40000
```

```
Profit without fixed costs in the stock

Profit

  line                                  amount
  sales                            4,00,000.00
  variable costs of what was sold  1,60,000.00
  variable selling costs             24,000.00
  contribution                     2,16,000.00
  fixed costs of making            1,00,000.00
  other fixed costs                  40,000.00
  profit                             76,000.00

Reconciliation

  line                                       amount
  profit with fixed costs in stock        96,000.00
  fixed costs in the stock at the end    -20,000.00
  fixed costs in the stock at the start        0.00
  profit without them                     76,000.00

Profit without fixed costs in the stock

  sales                                   8,000 x 50                   = 4,00,000.00
  variable costs of what was sold         8,000 x 20                   = 1,60,000.00
  variable selling costs                  8,000 x 3                    = 24,000.00
  contribution                            4,00,000 - 1,60,000 - 24,000 = 2,16,000
  profit                                  2,16,000 - 1,00,000 - 40,000 = 76,000
  fixed costs in the stock at the end     2,000 x 10                   = 20,000.00
  fixed costs in the stock at the start   0 x 10                       = 0.00
                                          the other way gives a profit that is higher by 20,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#marginal_profit?made=10000&sold=8000&price=50&variable=20&fixed=100000&opening=0&selling=3&other_fixed=40000)

## cost_behaviour

**Which part of a cost is fixed, and which part moves with the units?** It gives the variable cost of one unit, with 15 decimals, or 16 digits that count below 1. high-low: (cost at the most units - cost at the fewest units) / (most units - fewest units); when several rows have the same number of units, the first one counts. line: the slope of the straight line through all rows (least squares). Steps: "variable cost of one", "fixed cost" = with high-low, cost at the most units - most units x variable cost of one; with line, (all costs - all units x variable cost of one) / the number of rows; these two sums are the steps "all units" and "all costs". It can be below 0, and a note says what that means. Only with units: "cost of N units" = fixed cost + units x variable cost of one, with a note when this is outside of the rows. With line also "explained in percent" (R squared x 100), left out when all costs are equal. Nothing is rounded but to 15 decimals, or 16 digits that count below 1. The value stays the variable cost of one.

| Input | |
|---|---|
| `levels` | Periods with their units and their whole cost; 2 to 1000, with at least two different numbers of units |
| in each row: `units` | How much was made or worked, 0 or more |
| in each row: `cost` | The cost, 0 or more |
| `by` | How the line is found. `high-low` (through the periods with the most and the fewest units), `line` (as close as possible to all periods (least squares)) |
| `units` | A number of units for which you want the cost, 0 or more. May be left out |

```sh
blood-finance cost_behaviour --levels '1000=52000;1500=61000;1200=55000;2000=72000' --by high-low --units 1800
```

```
Fixed and variable part of a cost, from the highest and the lowest units

  variable cost of one   (72,000 - 52,000) / (2,000 - 1,000)                 = 20
  fixed cost             (2,000 x 52,000 - 1,000 x 72,000) / (2,000 - 1,000) = 32,000
  cost of 1800 units     32,000 + 1,800 x 20                                 = 68,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cost_behaviour?levels=1000%3D52000%3B1500%3D61000%3B1200%3D55000%3B2000%3D72000&by=high-low&units=1800)

## scale_economies

**Does one unit get cheaper when I make more (economies of scale)?** It gives the units with the lowest average cost; the fewest when several are equal. The table "Scale" has the columns units, cost, for one (cost / units), one more (the cost of each further unit since the row before: change of the cost / change of the units; empty in the first row), elasticity (one more / for one of the row before: below 1 the average falls) and effect (cheaper, same or dearer, by comparing the average with the row before; an empty text in the first row). Steps: "lowest average cost" and "units with the lowest average cost". Ratios have 15 decimals.

| Input | |
|---|---|
| `levels` | Numbers of units with their whole cost, each number larger than the one before; 2 to 1000 |
| in each row: `units` | The units, above 0 |
| in each row: `cost` | What all of them cost, above 0 |

```sh
blood-finance scale_economies --levels '1000=50000;2000=80000;4000=140000;8000=300000'
```

```
Economies of scale

Scale

  units      cost  for one  one more  elasticity  effect
  1,000    50,000  50.0000
  2,000    80,000  40.0000   30.0000      0.6000  cheaper
  4,000  1,40,000  35.0000   30.0000      0.7500  cheaper
  8,000  3,00,000  37.5000   40.0000      1.1429  dearer

Economies of scale

  lowest average cost                  1,40,000 / 4,000                     = 35
  units with the lowest average cost   the row with the lowest cost for one = 4,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#scale_economies?levels=1000%3D50000%3B2000%3D80000%3B4000%3D140000%3B8000%3D300000)

## shutdown_point

**From which sales on is it better to keep a factory running than to close it for some time?** It gives the units at which both are equally good, with 15 decimals, or 16 digits that count below 1: (fixed - stays - closing) / (price - variable); 0 when that is below 0, and then running is always better. Steps: "saved by closing" = fixed - stays - closing; "from each unit" = price - variable, which must be above 0; "sales" = units x price; only with units: "result when running" = units x from each unit - fixed, "result when closed" = -(stays + closing), "running is better by" = the one less the other. The value stays the units of the shutdown point.

| Input | |
|---|---|
| `fixed` | The costs that stay the same however much is sold, 0 or more |
| `stays` | The fixed costs that stay when it is closed, such as rent, from 0 to fixed |
| `price` | What one unit brings, above 0 and 10000000000 at most, with 10 decimals at most |
| `variable` | The variable costs of one unit, 0 or more and below the price |
| `closing` | The extra costs of closing and opening again, 0 or more. Left out: `0` |
| `units` | The units that you expect to sell, 0 or more. May be left out |

```sh
blood-finance shutdown_point --fixed 600000 --stays 250000 --price 100 --variable 60 --closing 50000 --units 6000
```

```
When to close for some time

  saved by closing       6,00,000 - 2,50,000 - 50,000 = 3,00,000
  from each unit         100 - 60                     = 40
  units                  3,00,000 / 40                = 7,500
                         below this, closing loses less
  sales                  7,500 x 100                  = 7,50,000
  result when running    6,000 x 40 - 6,00,000        = -3,60,000
  result when closed     -(2,50,000 + 50,000)         = -3,00,000
  running is better by   (-3,60,000) - (-3,00,000)    = -60,000
                         below 0: closing loses less
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#shutdown_point?fixed=600000&stays=250000&price=100&variable=60&closing=50000&units=6000)

## margin_levels

**What does each product and each group leave, level by level (contribution in several steps)?** It gives the profit of the company, exactly: all sales - all variable costs - own fixed costs of the products - fixed costs of the groups - fixed costs of the company. The table "Products" has the columns product, group, sales, variable costs, contribution 1 (sales - variable costs), own fixed costs, contribution 2 (contribution 1 - own fixed costs) and percent (contribution 2 / sales x 100), and a last row total. The table "Groups" has the columns group, contribution 2 (of its products), fixed costs of the group and contribution 3 (the difference), in the order in which the groups first come, and a last row total. Steps: "contribution 1", "contribution 2", "contribution 3" and "profit".

| Input | |
|---|---|
| `products` | The products; 500 at most |
| in each row: `name` | Each name once |
| in each row: `group` | The group or the division that it belongs to |
| in each row: `sales` | Its sales, 0 or more |
| in each row: `variable` | Its variable costs, 0 or more |
| in each row: `fixed` | Fixed costs that only this product has, such as its own machine or its advertising, 0 or more. Left out: `0` |
| `groups` | Fixed costs of a whole group; a group that is left out has none. May be left out |
| in each row: `name` | The group, as in products; each one once |
| in each row: `amount` | Its fixed costs, 0 or more |
| `company` | The fixed costs of the whole company, 0 or more. Left out: `0` |

```sh
blood-finance margin_levels --products 'Milk=Dairy=500000=300000=50000;Cheese=Dairy=400000=220000=70000;Juice=Drinks=300000=210000=60000' --groups 'Dairy=90000;Drinks=40000' --company 100000
```

```
Contribution in several steps

Products

  product  group       sales  variable costs  contribution 1  own fixed costs  contribution 2  percent
  Milk     Dairy    5,00,000        3,00,000        2,00,000           50,000        1,50,000    30.00
  Cheese   Dairy    4,00,000        2,20,000        1,80,000           70,000        1,10,000    27.50
  Juice    Drinks   3,00,000        2,10,000          90,000           60,000          30,000    10.00

  total            12,00,000        7,30,000        4,70,000         1,80,000        2,90,000    24.17

Groups

  group   contribution 2  fixed costs of the group  contribution 3
  Dairy         2,60,000                    90,000        1,70,000
  Drinks          30,000                    40,000         -10,000

  total         2,90,000                  1,30,000        1,60,000

Contribution in several steps

  contribution 1   12,00,000 - 7,30,000 = 4,70,000
                   sales less variable costs
  contribution 2   4,70,000 - 1,80,000  = 2,90,000
                   less the fixed costs of the products
  contribution 3   2,90,000 - 1,30,000  = 1,60,000
                   less the fixed costs of the groups
  profit           1,60,000 - 1,00,000  = 60,000
                   less the fixed costs of the whole company
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#margin_levels?products=Milk%3DDairy%3D500000%3D300000%3D50000%3BCheese%3DDairy%3D400000%3D220000%3D70000%3BJuice%3DDrinks%3D300000%3D210000%3D60000&groups=Dairy%3D90000%3BDrinks%3D40000&company=100000)
