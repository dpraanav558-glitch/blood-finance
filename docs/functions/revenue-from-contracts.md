# Revenue from contracts

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## contract_revenue

**How does a contract with several promises become revenue, period by period (IFRS 15)?** It gives the revenue of all periods together, which is the price with all its changes. The price is shared among the promises in the ratio of their own prices, as allocate_price does it: rounded shares, and the last one takes the difference. A promise is revenue in equal parts of the periods from its first to its last one; with from = until it is revenue in one go. A change of the price is shared in the same way, and what belongs to the work done before is made up for in the period of the change. For each promise and period: share of the price as it is then x periods done / all periods, rounded, less what was revenue before. The tables have the shares, the revenue of each period by promise, and each period's contract balance: all revenue until then less all that was billed until then. Above 0 it is a contract asset, below 0 a contract liability.

| Input | |
|---|---|
| `promises` | What the customer gets; 50 at most |
| in each row: `name` | What it is; each name once |
| in each row: `own_price` | What it would cost alone, above 0 |
| in each row: `from` | The first period in which it is delivered; 1 is the first one |
| in each row: `until` | The last period; left out, it is the same one. May be left out |
| `price` | The price of the whole contract as it is expected at the start, with the part of a bonus or a penalty that counts; not below 0; variable_price works it out |
| `billed` | What is billed in each period, in order; periods left out have 0. May be left out |
| `changes` | Later changes of the expected price; 100 at most. May be left out |
| in each row: `period` | The period in which it changes |
| in each row: `amount` | By how much; below 0 when it gets lower |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance contract_revenue --promises 'Machine=800000=1;Service=200000=1=4' --price 900000 --billed '450000 450000' --changes 3=-50000
```

```
Contract with 2 promises at a price of 900000

Shares

  promise     own price  share at the start  share at the end
  Machine   8,00,000.00         7,20,000.00       6,80,000.00
  Service   2,00,000.00         1,80,000.00       1,70,000.00

  total    10,00,000.00         9,00,000.00       8,50,000.00

Revenue

  period      Machine      Service          all
       1  7,20,000.00    45,000.00  7,65,000.00
       2         0.00    45,000.00    45,000.00
       3   -40,000.00    37,500.00    -2,500.00
       4         0.00    42,500.00    42,500.00

   total  6,80,000.00  1,70,000.00  8,50,000.00

Balance

  period  revenue until then  billed until then  contract balance
       1         7,65,000.00        4,50,000.00       3,15,000.00
       2         8,10,000.00        9,00,000.00        -90,000.00
       3         8,07,500.00        9,00,000.00        -92,500.00
       4         8,50,000.00        9,00,000.00        -50,000.00

Contract with 2 promises at a price of 9,00,000

  all own prices                of 2 promises                   = 10,00,000
  share of Machine              9,00,000 x 8,00,000 / 10,00,000 = 7,20,000.00
  share of Service              9,00,000 x 2,00,000 / 10,00,000 = 1,80,000.00
  contract balance at the end   8,50,000 - 9,00,000             = -50,000
                                a contract liability: more was billed than was delivered
  revenue                       of 4 periods                    = 8,50,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#contract_revenue?promises=Machine%3D800000%3D1%3BService%3D200000%3D1%3D4&price=900000&billed=450000%20450000&changes=3%3D-50000)

## allocate_price

**How is one price split among several things that are sold together (IFRS 15)?** It gives the discount: all own prices together less the price; below 0 when the whole costs more. The table has each share: price x own price / all own prices, rounded; the last one takes the difference that rounding leaves. At most one promise may come without an own price, when nobody knows it: it gets what is left of the price after the own prices of all others, and the discount is then 0; it is refused when nothing is left for it.

| Input | |
|---|---|
| `price` | The price of everything together, not below 0 |
| `promises` | What is sold; 200 at most |
| in each row: `name` | What it is |
| in each row: `own_price` | What it would cost alone, above 0; left out for at most one of them. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance allocate_price --price 100 --promises 'A=50;B=25;C=75'
```

```
100 split among 3 promises

Shares

  promise  own price   share  discount
  A            50.00   33.33     16.67
  B            25.00   16.67      8.33
  C            75.00   50.00     25.00

  total       150.00  100.00     50.00

100 split among 3 promises

  all own prices   50 + 25 + 75   = 150
  A                100 x 50 / 150 = 33.33
  B                100 x 25 / 150 = 16.67
  C                100 x 75 / 150 = 50.00
  discount         150 - 100      = 50
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#allocate_price?price=100&promises=A%3D50%3BB%3D25%3BC%3D75)

## variable_price

**How much of a price with a bonus, a penalty or returns counts as revenue (IFRS 15)?** It gives the price that counts, rounded once at the end. The variable part is estimated from the cases: expected = every amount x its chance, added; likely = the amount with the highest chance (of two that are equal, the smaller amount). With sure_percent the estimate is cut to the largest amount of the cases that will be reached or passed with at least that chance, when the estimate is above it. Then returned_percent of fixed + variable part is taken off as a debt for returns. The working has each part.

| Input | |
|---|---|
| `fixed` | The part of the price that is certain, not below 0 |
| `cases` | The possible amounts of the variable part; 100 at most |
| in each row: `amount` | The amount: above 0 for a bonus, below 0 for a penalty or a discount |
| in each row: `chance` | Its chance in percent; all together must give exactly 100 |
| `way` | How the variable part is estimated. `expected` (every amount with its chance; for many contracts of one kind), `likely` (the one most likely amount; for a yes or no) |
| `sure_percent` | How certain it must be that the amount is not taken back later, above 0 and at most 100; the standard says highly probable and gives no number. May be left out |
| `returned_percent` | How much of the price will be paid back for returned goods, in percent. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance variable_price --fixed 1000000 --cases '150000=60;100000=30;0=10' --way expected --sure_percent 80
```

```
Price of 10,00,000 with a part that can change

  estimate                    1,50,000 x 60 / 100 + 1,00,000 x 30 / 100 + 0 x 10 / 100        = 1,20,000
  sure enough                 the largest amount that is reached with a chance of 80% or more = 1,00,000
  variable part that counts   1,00,000                                                        = 1,00,000
  price before returns        10,00,000 + 1,00,000                                            = 11,00,000
  price that counts           11,00,000                                                       = 11,00,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#variable_price?fixed=1000000&cases=150000%3D60%3B100000%3D30%3B0%3D10&way=expected&sure_percent=80)

## revenue_over_time

**How much revenue belongs to this period when the work goes on over several periods (IFRS 15)?** It gives the revenue of this period, rounded: all revenue until now less before. All revenue until now: at_cost + (price - at_cost) x (done - at_cost) / (total - at_cost), rounded. With measurable=no nobody can say how far the work is, but the costs will be paid: then all revenue until now is done, which is the cost until now, at most the price.

| Input | |
|---|---|
| `price` | The whole price, not below 0 |
| `done` | What was done until now, from the start: costs, hours or units; 30 for 30% |
| `total` | All that will be done in the end, in the same unit; 100 for a percentage; above 0 |
| `before` | The revenue of all earlier periods. Left out: `0` |
| `at_cost` | Costs in done and total for something big that was only bought and delivered, such as lifts; they bring revenue without any profit. Left out: `0` |
| `measurable` | Can you say how far the work is?. Left out: `yes` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance revenue_over_time --price 5000000 --done 2000000 --total 4000000 --at_cost 1500000
```

```
Revenue of a period from a price of 50,00,000

  part done                (20,00,000 - 15,00,000) / (40,00,000 - 15,00,000) x 100    = 20%
  revenue until now        15,00,000 + (50,00,000 - 15,00,000) x 5,00,000 / 25,00,000 = 22,00,000.00
  revenue of this period   22,00,000.00 - 0                                           = 22,00,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#revenue_over_time?price=5000000&done=2000000&total=4000000&at_cost=1500000)

## construction_contract

**How does a building contract over several years stand in the books: revenue, profit, a loss to come, and what was billed?** It gives the profit of the last year in the list. For each year: part done = all costs until then / (all costs until then + costs still to come); revenue until then = price x part done, rounded; the year's revenue is the difference. When all costs are higher than the price, the loss of the work still to do is booked at once as a provision: (all costs - price) less the loss until then. Profit = revenue - cost - change of that provision. The contract balance is all revenue less all that was billed: an asset above 0, a debt below 0.

| Input | |
|---|---|
| `price` | The price of the contract, above 0 |
| `years` | The years in order; 100 at most |
| in each row: `name` | The year |
| in each row: `cost` | The costs of this year, not below 0 |
| in each row: `to_come` | The costs still to come after this year, as they are estimated at its end; 0 when it is finished |
| in each row: `billed` | What was billed in this year; left out, it is 0. May be left out |
| in each row: `price` | A new price of the whole contract from this year on; left out, it stays. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance construction_contract --price 10000000 --years '2025=2000000=6000000=3000000;2026=4000000=5000000=3500000;2027=5000000=0=3500000'
```

```
Building contract at a price of 10000000

Years

  year   part done in percent         revenue            cost  provision for the loss         profit  contract balance
  2025                  25.00    25,00,000.00    20,00,000.00                    0.00    5,00,000.00      -5,00,000.00
  2026                  54.55    29,54,545.45    40,00,000.00             4,54,545.45  -15,00,000.00     -10,45,454.55
  2027                 100.00    45,45,454.55    50,00,000.00                    0.00           0.00              0.00

  total                        1,00,00,000.00  1,10,00,000.00                          -10,00,000.00

Building contract at a price of 1,00,00,000

  2025: revenue until then       1,00,00,000 x 20,00,000 / (20,00,000 + 60,00,000)         = 25,00,000.00
  2025: profit                   25,00,000.00 - 20,00,000 - (0.00 - 0.00)                  = 5,00,000.00
  2026: revenue until then       1,00,00,000 x 60,00,000 / (60,00,000 + 50,00,000)         = 54,54,545.45
  2026: provision for the loss   (1,10,00,000 - 1,00,00,000) - (60,00,000 - 54,54,545.45)  = 4,54,545.45
                                 all costs are more than the price, so the whole loss counts now
  2026: profit                   29,54,545.45 - 40,00,000 - (4,54,545.45 - 0.00)           = -15,00,000.00
  2027: revenue until then       1,00,00,000 x 1,10,00,000 / (1,10,00,000 + 0)             = 1,00,00,000.00
  2027: provision for the loss   (1,10,00,000 - 1,00,00,000) - (1,10,00,000 - 1,00,00,000) = 0.00
                                 all costs are more than the price, so the whole loss counts now
  2027: profit                   45,45,454.55 - 50,00,000 - (0.00 - 4,54,545.45)           = 0.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#construction_contract?price=10000000&years=2025%3D2000000%3D6000000%3D3000000%3B2026%3D4000000%3D5000000%3D3500000%3B2027%3D5000000%3D0%3D3500000)

## financing_in_price

**How much of a price is really interest, because it is paid much later or much earlier (IFRS 15)?** It gives the revenue, rounded. paid=later: amount / (1 + percent / 100)^years, and the rest is interest income. paid=earlier: amount x (1 + percent / 100)^years, and the rest is an interest cost. The table has each year: the amount at its start, the interest of the year, rounded, and the amount at its end; the last year takes the difference. For a year or less the standard lets you leave it out.

| Input | |
|---|---|
| `amount` | What the customer really pays, above 0 |
| `percent` | The rate the two would agree on for a loan, in percent a year, from 0 to 1000 |
| `years` | How many whole years lie between the payment and the delivery, from 1 to 100 |
| `paid` | When the customer pays. `later` (after the delivery), `earlier` (before the delivery) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance financing_in_price --amount 4000 --percent 6 --years 2 --paid earlier
```

```
4000 paid 2 years before the delivery, at 6% a year

What is owed to the customer

   year  at the start  interest  at the end
      1      4,000.00    240.00    4,240.00
      2      4,240.00    254.40    4,494.40

  total                  494.40

4,000 paid 2 years before the delivery, at 6% a year

  revenue         4,000 x (1 + 6 / 100)^2 = 4,494.40
  interest cost   4,494.4 - 4,000         = 494.4
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#financing_in_price?amount=4000&percent=6&years=2&paid=earlier)

## loyalty_points

**How much of the sales belongs to points that customers will use later (IFRS 15)?** It gives what is still a debt for points: their share of the sales less the part already used. Their share: sales x points worth / (sales + points worth), rounded, where points worth = point_value x expected. Revenue from points until now: share x used / expected_now, rounded.

| Input | |
|---|---|
| `sales` | What the customers paid; also taken as the price of the goods alone; above 0 |
| `point_value` | What one point is worth to a customer, above 0 |
| `expected` | How many of the points will be used in the end, as it was thought when they were given; above 0 |
| `used` | How many of them were used until now, from 0 to expected_now. Left out: `0` |
| `expected_now` | How many will be used in the end, as it is thought now; left out, it is expected. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance loyalty_points --sales 100000 --point_value 1 --expected 9500 --used 4500
```

```
Points worth 1 each, given with sales of 1,00,000

  points worth               1 x 9,500                             = 9,500
  share of the points        1,00,000 x 9,500 / (1,00,000 + 9,500) = 8,675.80
  revenue from the goods     1,00,000 - 8,675.80                   = 91,324.20
  revenue from points used   8,675.80 x 4,500 / 9,500              = 4,109.59
  debt for points            8,675.80 - 4,109.59                   = 4,566.21
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#loyalty_points?sales=100000&point_value=1&expected=9500&used=4500)

## warranty_provision

**How much must be set aside for repairs under warranty (IAS 37)?** It gives the provision at the end: sold x the chance of each fault x its cost, added, and rounded once. The working also has the cost of the year: provision at the end - (opening - spent). This is for a warranty that the thing works as agreed; a warranty that is sold as a service of its own is a promise with its own price (IFRS 15).

| Input | |
|---|---|
| `sold` | How many pieces are still under warranty; 1 when the costs are for all of them together; not below 0 |
| `faults` | What can be wrong; 100 at most. Pieces without a fault need no row |
| in each row: `name` | The fault |
| in each row: `percent` | How many of the pieces have it, in percent; all together at most 100 |
| in each row: `cost` | What the repair of one piece costs, not below 0 |
| `opening` | The provision at the start of the year. Left out: `0` |
| `spent` | What the repairs of the year cost. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance warranty_provision --sold 1 --faults 'Small=20=1000000;Large=5=4000000'
```

```
Provision for the warranty of 1 piece

  Small                  20 / 100 x 10,00,000      = 2,00,000
  Large                  5 / 100 x 40,00,000       = 2,00,000
  provision at the end   1 x (2,00,000 + 2,00,000) = 4,00,000.00
  cost of the year       4,00,000.00 - (0 - 0)     = 4,00,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#warranty_provision?sold=1&faults=Small%3D20%3D1000000%3BLarge%3D5%3D4000000)

## contract_cost

**Is the cost of winning a contract, such as a commission, an asset or a cost of the year (IFRS 15)?** It gives the asset that is left after done periods: amount - amount x done / periods, rounded. When still_expected is given and lower, the asset falls to it, and the difference is a loss. With only_if_won=no it was a cost at once, and the value is 0. The working has what was written off. For a year or less the standard lets you take it as a cost at once.

| Input | |
|---|---|
| `amount` | The cost, above 0 |
| `periods` | Over how many periods the contract brings something, with renewals that are expected; from 1 to 10000 |
| `done` | How many of them have passed, from 0 to periods |
| `only_if_won` | Would this cost not be there if the contract had not been won?. Left out: `yes` |
| `still_expected` | What the customer will still pay, less the costs still to come for it; not below 0. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance contract_cost --amount 120000 --periods 36 --done 12
```

```
Cost of 1,20,000 for winning a contract over 36 periods

  written off until now   1,20,000 x 12 / 36   = 40,000.00
  asset                   1,20,000 - 40,000.00 = 80,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#contract_cost?amount=120000&periods=36&done=12)

## principal_or_agent

**Is the whole price my revenue, or only my commission (IFRS 15)?** It gives the revenue: the whole price when you control the goods or the service before the customer gets them (principal), and price - supplier when you do not (agent). Only controls decides. The three other answers are signs of control; the working says how many of them fit to your answer, and warns when most of them speak against it. The profit is the same both ways. Nothing is rounded.

| Input | |
|---|---|
| `price` | What the customer pays, not below 0 |
| `supplier` | What the other company gets of it, not below 0 |
| `controls` | Do you control the goods or the service before the customer gets them? |
| `responsible` | Are you the one who must make it good when something is wrong? |
| `stock_risk` | Do you carry the loss when the goods are not sold or come back? |
| `sets_price` | Can you set the price yourself? |

```sh
blood-finance principal_or_agent --price 10000 --supplier 8500 --controls no --responsible no --stock_risk no --sets_price no
```

```
Revenue from 10,000, of which another company gets 8,500

  signs that fit   of 3: who makes it good, who carries the stock, who sets the price = 3
  profit           10,000 - 8,500                                                     = 1,500
                   the same both ways
  revenue          10,000 - 8,500                                                     = 1,500
                   you are an agent: only what you keep is revenue
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#principal_or_agent?price=10000&supplier=8500&controls=no&responsible=no&stock_risk=no&sets_price=no)

## regulatory_balance

**What may a company with prices set by the state still charge, or what must it give back (IFRS 14)?** It gives the balance at the end of the last year: above 0 it may be charged later (an asset), below 0 it must be given back (a debt). Each year: balance at the start + interest on it (x percent / 100, rounded) + allowed - billed.

| Input | |
|---|---|
| `years` | The years in order; 200 at most |
| in each row: `name` | The year |
| in each row: `allowed` | The revenue that the state allows for the year |
| in each row: `billed` | What was really billed |
| `opening` | The balance before the first year; below 0 for a debt. Left out: `0` |
| `percent` | The interest that the state allows on the balance, in percent a year, not below 0. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance regulatory_balance --years '2025=1000000=900000;2026=1000000=1050000' --percent 8
```

```
Balance of a company with prices set by the state, at 8% a year

Years

  year  at the start  interest       allowed        billed   at the end
  2025          0.00      0.00  10,00,000.00   9,00,000.00  1,00,000.00
  2026   1,00,000.00  8,000.00  10,00,000.00  10,50,000.00    58,000.00

Balance of a company with prices set by the state, at 8% a year

  2025: interest   0 x 8 / 100                              = 0.00
  2025             0 + 0 + 10,00,000 - 9,00,000             = 1,00,000.00
  2026: interest   1,00,000 x 8 / 100                       = 8,000.00
  2026             1,00,000 + 8,000 + 10,00,000 - 10,50,000 = 58,000.00
                   above 0: it may still be charged
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#regulatory_balance?years=2025%3D1000000%3D900000%3B2026%3D1000000%3D1050000&percent=8)
