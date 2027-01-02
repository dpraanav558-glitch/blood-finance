# Selling and buying

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## price_rule

**What do I pay for a quantity, with the price list and all discounts?** It gives what is to pay, rounded once at the end. With apply=all, all pieces get the price of the highest step that the quantity reaches; a quantity equal to from has reached it. With apply=parts, the pieces above the from of a step, up to and with the from of the next one, get the price of that step (steps from=0 and from=100: 100 pieces are in the first step, the rest in the second). Pieces below the first step cost price. Then the discounts are taken off one after the other, each from what is left: 10 5 takes off 14.5% in all, and not 15%. Steps: "price that holds" (only for apply=all), "goods" (before the discounts), "after discount 1", "after discount 2" ..., "price of one" = to pay / quantity, "less than the list in percent" = (1 - to pay / (quantity x price)) x 100, when the price is above 0, and last "to pay". Only to pay is rounded. With apply=all a note says so when the from of any higher step would cost less, as a quantity of its own and before the discounts, than this quantity.

| Input | |
|---|---|
| `quantity` | How many are bought, above 0, with 10 decimals at most and not above 10000000000 |
| `price` | The price of one in the list, 0 or more, with 10 decimals at most and not above 10000000000 |
| `steps` | The steps of the price list, in rising order; 100 at most. May be left out |
| in each row: `from` | The quantity from which it holds, 0 or more |
| in each row: `value` | What holds then: see step_has |
| `step_has` | What the value of a step is. `percent` (a discount on the price in percent, from 0 to 100), `price` (a new price for one, 0 or more), `off` (an amount off the price of one, from 0 to the price); left out: `percent` |
| `apply` | Which pieces a step is for. `all` (all pieces, once the quantity is reached), `parts` (only the pieces above from); left out: `all` |
| `discounts` | Discounts in percent on the whole amount, one after the other, each from 0 to 100, such as 10 5; 20 at most. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance price_rule --quantity 250 --price 80 --steps '50=5;200=10;500=15' --discounts '3 2'
```

```
Price of 250

  price that holds                80 x (1 - 10 / 100)               = 72
  goods                           250 x 72                          = 18,000
  after discount 1                18,000 x (1 - 3 / 100)            = 17,460
  after discount 2                17,460 x (1 - 2 / 100)            = 17,110.8
  price of one                    17,110.8 / 250                    = 68.4432
  less than the list in percent   (1 - 17,110.8 / (250 x 80)) x 100 = 14.446%
  to pay                          17,110.8                          = 17,110.80
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_rule?quantity=250&price=80&steps=50%3D5%3B200%3D10%3B500%3D15&discounts=3%202)

## free_goods

**What does one piece really cost when some are free (buy some, get some)?** It gives the real price of one: to pay / all pieces, not rounded (15 decimals). With way=inside, quantity has the free pieces in it: of every buy + free pieces, buy are paid and the rest is free. So with quantity = k x (buy + free) + rest, the free pieces are k x free + (rest - buy, or 0 when that is below 0). With way=on-top, quantity is what is paid, and for every full buy pieces free ones come on top. most limits the free pieces; with inside the others are paid. Steps: "free pieces", "all pieces", "to pay" = paid pieces x price, rounded, "like a discount in percent" = free pieces / all pieces x 100, not rounded, and last "price of one".

| Input | |
|---|---|
| `quantity` | How many, above 0 and 1000000000 at most |
| `price` | The price of one, above 0, with 10 decimals at most and not above 10000000000 |
| `buy` | How many must be paid, above 0 |
| `free` | How many are free then, above 0 |
| `way` | Where the free pieces are. `inside` (among the quantity, as in a shop where you take 3 and pay 2), `on-top` (besides the quantity, as in an order of 100 with 10 extra) |
| `most` | The highest number of free pieces. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance free_goods --quantity 8 --price 150 --buy 2 --free 1 --way inside
```

```
1 free for 2 that are paid

  free pieces                  1 for every 2 that are paid = 2
                               2 times all of it, and 2 more
  all pieces                   6 + 2                       = 8
  to pay                       6 x 150                     = 900.00
  like a discount in percent   2 / 8 x 100                 = 25%
  price of one                 900 / 8                     = 112.5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#free_goods?quantity=8&price=150&buy=2&free=1&way=inside)

## compare_offers

**Which supplier is really the cheapest?** It gives the cost of one good piece at the cheapest offer, not rounded (15 decimals). For each offer: goods = quantity x price x (1 - discount / 100); tax = (goods + costs) x tax / 100; to pay = goods + costs + tax; waiting = to pay x percent x days / (100 x a_year), which is what the later payment is worth (simple interest); cost = to pay - waiting. goods, tax and waiting are rounded each. An offer whose cost is not above 0 is refused, also when it is 0 only because of the rounding. "good pieces" = quantity x (1 - faulty / 100), and "for one good piece" = cost / good pieces, not rounded. The table "Offers" has the columns offer, goods, costs, tax, to pay, waiting, cost, good pieces, for one good piece, and "more than the best in percent", from the cheapest to the dearest for one good piece (in the given order when equal). Steps: "cost of the best offer", "good pieces of the best offer", and last "best for one good piece" with the name of the supplier in its note.

| Input | |
|---|---|
| `quantity` | How many are needed, above 0, with 10 decimals at most and not above 10000000000 |
| `offers` | The offers, from 1 to 200 |
| in each row: `name` | The supplier; each name once |
| in each row: `price` | The price of one, above 0, with 10 decimals at most and not above 10000000000 |
| in each row: `discount` | A discount in percent, from 0 to below 100. Left out: `0` |
| in each row: `costs` | Freight, customs, packing and all other costs for the whole quantity, 0 or more, with 10 decimals at most and not above 1000000000000000. Left out: `0` |
| in each row: `tax` | The tax in percent that you do not get back, from 0 to 100; a tax that you get back is no cost, so leave it out. Left out: `0` |
| in each row: `days` | After how many days it must be paid, 0 or more, and 3650 at most. Left out: `0` |
| in each row: `faulty` | How many pieces cannot be used, in percent, from 0 to below 100. Left out: `0` |
| `percent` | What money costs you, in percent a year, from 0 to 100; 0 when the time of the payment does not count. Left out: `0` |
| `a_year` | How many days a year has, above 0. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance compare_offers --quantity 1000 --offers 'Mehta=98=0=4000=0=30;Rao=102=5=0=0=60=1;Shah=95=0=9000=0=0=2' --percent 12
```

```
3 offers for 1000

Offers

  offer      goods     costs   tax       to pay   waiting         cost  good pieces  for one good piece  more than the best in percent
  Rao    96,900.00      0.00  0.00    96,900.00  1,911.45    94,988.55          990             95.9480                           0.00
  Mehta  98,000.00  4,000.00  0.00  1,02,000.00  1,006.03  1,00,993.97        1,000            100.9940                           5.26
  Shah   95,000.00  9,000.00  0.00  1,04,000.00      0.00  1,04,000.00          980            106.1224                          10.60

3 offers for 1,000

  cost of the best offer          96,900 - 1,911.45     = 94,988.55
                                  the goods, with the other costs and the tax, less what the later payment is worth
  good pieces of the best offer   1,000 x (1 - 1 / 100) = 990
  best for one good piece         94,988.55 / 990       = 95.94803030303
                                  Rao
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#compare_offers?quantity=1000&offers=Mehta%3D98%3D0%3D4000%3D0%3D30%3BRao%3D102%3D5%3D0%3D0%3D60%3D1%3BShah%3D95%3D0%3D9000%3D0%3D0%3D2&percent=12)

## payment_terms

**When must a bill be paid, and how much each time?** It gives after how many days the money comes on average, not rounded (15 decimals): the sum of part x days until it is due / amount. Each part = amount x percent / 100, rounded, and the last part takes the rest. When that rest would be below 0, because the amount is too small for so many rounded parts, it is refused. A part is due days after the date of the bill, or days after the last day of the month of the bill. The table "Dues" has the columns part (1, 2, ...), due (the date), days (from the bill to the due date), percent and amount, in the given order, and a last row total. With early_percent: the steps "when all is paid early" = amount - discount, where the discount = amount x early_percent / 100, rounded; the last day for it stands in its note. The last step is "days on average". Weekends and holidays are not looked at; business_day moves a date.

| Input | |
|---|---|
| `amount` | The amount of the bill, above 0, with 10 decimals at most and not above 1000000000000000, with no more decimals than round has |
| `date` | The date of the bill, or of the delivery, whatever the contract counts from |
| `parts` | The parts of the payment; 120 at most |
| in each row: `percent` | How much of the amount, above 0; all parts together are exactly 100 |
| in each row: `days` | After how many days, 0 or more, 3650 at most |
| in each row: `after` | What the days are counted from. `bill` (the date of the bill), `month-end` (the last day of its month); left out: `bill` |
| `early_percent` | The discount in percent for paying all at once and early, from 0 to below 100. Left out: `0` |
| `early_days` | Within how many days after the date of the bill, for the discount, 3650 at most. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance payment_terms --amount 100000 --date 2026-04-10 --parts '30=0;50=30;20=45=month-end' --early_percent 2 --early_days 10
```

```
Payment of 100000, bill of 2026-04-10

Dues

   part  due         days  percent       amount
      1  2026-04-10     0       30    30,000.00
      2  2026-05-10    30       50    50,000.00
      3  2026-06-14    65       20    20,000.00

  total                        100  1,00,000.00

Payment of 1,00,000, bill of 2026-04-10

  when all is paid early   1,00,000 - 2,000                                    = 98,000
                           until 2026-04-20; 2% are taken off
  days on average          (30,000 x 0 + 50,000 x 30 + 20,000 x 65) / 1,00,000 = 28
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#payment_terms?amount=100000&date=2026-04-10&parts=30%3D0%3B50%3D30%3B20%3D45%3Dmonth-end&early_percent=2&early_days=10)

## credit_limit

**How much may a customer owe me (credit limit)?** It gives the limit, rounded: the lowest of "what the customer needs" = sales x days / a_year, "what the customer can bear" = equity x equity_percent / 100 (only with equity) and most (only when given), times trust / 100. Steps: these two, not rounded, "lowest" (not rounded), "limit" (rounded), "still free" = limit - open, and with order "free after the order" = still free - order, whose note says whether the order fits. Below 0: more is owed than allowed. There is no rule in law or in a standard for this; which percentages are right is your own choice.

| Input | |
|---|---|
| `sales` | What the customer buys from you in a year, with tax, above 0, with 10 decimals at most and not above 1000000000000000 |
| `days` | How many days the customer may wait with the payment, above 0 and 3650 at most |
| `a_year` | How many days a year has, above 0. Left out: `365` |
| `equity` | The customer's own capital (net worth), 0 or more. May be left out |
| `equity_percent` | How much of it you lend at most, in percent, above 0 and 100 at most; often 10. Left out: `10` |
| `most` | The highest limit that you give to anybody, above 0. May be left out |
| `trust` | How much of the limit you give for how the customer paid until now: 100 for a good one, less for a weak one, from 0 to 200. Left out: `100` |
| `open` | What the customer owes you now, 0 or more. Left out: `0` |
| `order` | A new order, 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance credit_limit --sales 3650000 --days 45 --equity 4000000 --equity_percent 10 --trust 80 --open 250000 --order 90000
```

```
Credit limit

  what the customer needs      36,50,000 x 45 / 365   = 4,50,000
  what the customer can bear   40,00,000 x 10 / 100   = 4,00,000
  lowest                       the lowest one of them = 4,00,000
  limit                        4,00,000 x 80 / 100    = 3,20,000.00
  still free                   3,20,000 - 2,50,000    = 70,000
  free after the order         70,000 - 90,000        = -20,000
                               the order does not fit; so much would have to be paid first
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#credit_limit?sales=3650000&days=45&equity=4000000&equity_percent=10&trust=80&open=250000&order=90000)

## sales_target

**How much commission do I get when I am above or below my target?** It gives the commission, rounded: pay x P / 100. R = sales / target x 100 is the part of the target that was reached. Below the first step P is 0. With between=step, P is the paid of the highest step that R has reached (equal is reached). With between=line, P goes in a straight line from one step to the next. Above the last step P stays at its paid in both ways, so the last step is the cap. Steps: "reached in percent" (R), "still to sell" = target - sales, or 0, "paid in percent" (P), and last "commission". R and P are not rounded.

| Input | |
|---|---|
| `sales` | What was sold, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `target` | What should have been sold, above 0 |
| `pay` | The commission for exactly 100 percent, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `steps` | The plan, in rising order of reached; 50 at most. 80=50;100=100;120=150 means: nothing below 80% of the target, half of the commission at 80%, and one and a half times at 120% |
| in each row: `reached` | The part of the target in percent, from 0 to 10000 |
| in each row: `paid` | The part of pay that is paid then, in percent, from 0 to 10000 |
| `between` | What happens between two steps. `step` (the lower one holds until the next one is reached), `line` (it rises in a straight line) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance sales_target --sales 1100000 --target 1000000 --pay 40000 --steps '80=50;100=100;120=150' --between line
```

```
Commission for 11,00,000, with a target of 10,00,000

  reached in percent   11,00,000 / 10,00,000 x 100                                           = 110%
  still to sell        0                                                                     = 0
  paid in percent      100 + (11,00,000 / 10,00,000 x 100 - 100) x (150 - 100) / (120 - 100) = 125
  commission           40,000 x 125 / 100                                                    = 50,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#sales_target?sales=1100000&target=1000000&pay=40000&steps=80%3D50%3B100%3D100%3B120%3D150&between=line)

## freight_charge

**What does it cost to send goods, by weight or by value?** It gives the freight with what comes on top. "weight of the room" = volume / divisor (only when volume is above 0). "weight that counts" = the higher one of the two weights, raised to the next multiple of unit when unit is above 0. "by weight" = weight that counts x the rate of the highest step that it reaches (equal is reached); below the first step the first rate holds. With next_step=yes it is also worked out for each higher step as if the weight were its from, and the lowest result counts. "by value" = goods x value_percent / 100. "freight" = one of them, the higher one or both together, as by says, but at least least, rounded. "on top" = freight x on_top / 100, rounded. Last "to pay" = freight + on top. by weight and by value are not rounded, and only what by needs is there. Refused: weight, higher and both without rates, or with neither a weight nor a volume above 0; value, higher and both without goods and value_percent above 0; a volume without divisor.

| Input | |
|---|---|
| `by` | What the freight is counted on. `weight` (the weight), `value` (the worth of the goods), `higher` (the higher one of the two), `both` (the two added) |
| `weight` | The weight, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `rates` | Needed for all but value: the price for one unit of weight, in steps with rising from; 100 at most. All of the weight gets the rate of its step. May be left out |
| in each row: `from` | The weight from which it holds, 0 or more |
| in each row: `value` | The price for one unit of weight, 0 or more, with 10 decimals at most and not above 10000000000 |
| `next_step` | May the carrier's next step be used when that is cheaper, as is usual for freight by air?. `no` (only the step that the weight reaches), `yes` (the cheapest one); left out: `no` |
| `volume` | The room that the goods take, 0 or more, such as cubic centimetres. Left out: `0` |
| `divisor` | How much room counts as one unit of weight, above 0; the contract says it, such as 5000 or 6000 cubic centimetres for a kilogram. Needed with volume. May be left out |
| `unit` | The weight is raised to a multiple of this, such as 0.5; 0 for no rounding. Left out: `0` |
| `goods` | What the goods are worth, 0 or more, with 10 decimals at most and not above 1000000000000000; needed for value, higher and both. Left out: `0` |
| `value_percent` | The freight in percent of the worth, from 0 to 100. Left out: `0` |
| `least` | The lowest freight, 0 or more. Left out: `0` |
| `on_top` | What comes on top in percent, such as for fuel, from 0 to 1000. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance freight_charge --by weight --weight 92 --rates '0=60;45=50;100=42' --next_step yes --volume 540000 --divisor 6000 --unit 0.5 --on_top 12
```

```
Freight

  weight of the room   5,40,000 / 6,000                                         = 90
  weight that counts   the higher one of 92 and 90, raised to a multiple of 0.5 = 92
  by weight            100 x 42                                                 = 4,200
                       as if it were 100, because that is cheaper
  freight              4,200                                                    = 4,200.00
  on top               4,200 x 12 / 100                                         = 504.00
  to pay               4,200 + 504                                              = 4,704
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#freight_charge?by=weight&weight=92&rates=0%3D60%3B45%3D50%3B100%3D42&next_step=yes&volume=540000&divisor=6000&unit=0.5&on_top=12)

## progress_bill

**What can I bill for a project now, and which work is not billed yet?** It gives what the customer has to pay now, rounded amounts added. For each stage: worth = amount x done / 100, rounded; this bill = worth - billed, or 0 when that is below 0; with bill=finished it is the same for a stage whose done is exactly 100, and 0 for every other one. billed is rounded first, as all amounts, so that the lines add up. Steps, each rounded when it is found: "work done" = all worth added; "this bill" = all added; "kept back" (retention) = this bill x kept / 100; "advance used" = this bill x advance_percent / 100, rounded, but then not more than advance_left, whose decimals beyond round are cut off; "tax" = tax / 100 x this bill with tax_on=bill, or x (this bill - kept back - advance used) with tax_on=rest; "work not billed" = work done - billed before - this bill (below 0: billed ahead of the work); "to pay" = this bill - kept back - advance used + tax. The table "Stages" has the columns stage, amount, done in percent, worth, billed before, this bill and not billed (worth - billed before - this bill), and a last row total (done in percent is empty).

| Input | |
|---|---|
| `stages` | The stages of the project; 500 at most |
| in each row: `name` | Each name once |
| in each row: `amount` | Its price without tax, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| in each row: `done` | How much of it is done, in percent, from 0 to 100 |
| in each row: `billed` | What was billed for it before, without tax, from 0 to amount. Left out: `0` |
| `bill` | When a stage can be billed. `done` (as far as it is done), `finished` (only when all of it is done) |
| `kept` | What the customer keeps back as security, in percent of the bill, from 0 to 100. Left out: `0` |
| `advance_percent` | How much of each bill is paid out of the advance, in percent, from 0 to 100; kept and this one are 100 at most together. Left out: `0` |
| `advance_left` | What is left of the advance, without tax, 0 or more, with 10 decimals at most and not above 1000000000000000. Left out: `0` |
| `tax` | The tax in percent, from 0 to 100. Left out: `0` |
| `tax_on` | What the tax is counted on; the law of the country says it. `bill` (the whole bill), `rest` (the bill less what is kept back and less the advance); left out: `bill` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance progress_bill --stages 'Foundation=400000=100=400000;Walls=600000=70=200000;Roof=300000=0' --bill done --kept 5 --advance_percent 10 --advance_left 90000 --tax 18
```

```
Bill for 3 stages

Stages

  stage             amount  done in percent        worth  billed before    this bill  not billed
  Foundation   4,00,000.00              100  4,00,000.00    4,00,000.00         0.00        0.00
  Walls        6,00,000.00               70  4,20,000.00    2,00,000.00  2,20,000.00        0.00
  Roof         3,00,000.00                0         0.00           0.00         0.00        0.00

  total       13,00,000.00                   8,20,000.00    6,00,000.00  2,20,000.00        0.00

Bill for 3 stages

  work done         4,00,000 + 4,20,000 + 0             = 8,20,000
  this bill         0 + 2,20,000 + 0                    = 2,20,000
  kept back         2,20,000 x 5 / 100                  = 11,000.00
  advance used      2,20,000 x 10 / 100                 = 22,000.00
  tax               2,20,000 x 18 / 100                 = 39,600.00
  work not billed   8,20,000 - 6,00,000 - 2,20,000      = 0
  to pay            2,20,000 - 11,000 - 22,000 + 39,600 = 2,26,600
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#progress_bill?stages=Foundation%3D400000%3D100%3D400000%3BWalls%3D600000%3D70%3D200000%3BRoof%3D300000%3D0&bill=done&kept=5&advance_percent=10&advance_left=90000&tax=18)

## time_bill

**What do I bill for a time sheet?** It gives what is to pay. "billed hours" of a line = its hours, raised to the next multiple of minutes / 60 when minutes is above 0, and 0 for a line that is not billed. amount = billed hours x rate. With round_what=lines each amount is rounded and time = their sum; with round_what=sum the exact amounts are added and time is rounded once. Steps: "hours" (all lines, as given), "billed hours" (all lines, as raised), "billed in percent" = the hours as given of the lines that are billed / hours x 100, not rounded, when there are hours; "time"; "discount" = time x discount / 100, rounded (only when above 0); "limit" (only with most: how much is cut off so that time - discount is not above most, whose decimals beyond round are cut off first); "expenses", rounded; "tax" = (time - discount - limit + expenses) x tax / 100, rounded (only when above 0); "to pay". The table "Lines" has the columns line, hours, billed hours, rate and amount, in the given order, and a last row total (rate is empty); with round_what=sum the amounts of the lines are not rounded, and the total is time.

| Input | |
|---|---|
| `lines` | The time sheet; 1000 at most |
| in each row: `name` | Who or what; a name can come several times |
| in each row: `hours` | How many hours, 0 or more, with 10 decimals at most and not above 10000000000; 1.5 is an hour and a half |
| in each row: `rate` | The price of an hour, 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `billed` | Is the time billed?. `yes` (to the customer), `no` (our own time); left out: `yes` |
| `minutes` | The smallest time that is billed, such as 15 or 6 minutes; each line is raised to a multiple of it. From 0 to 1440, and 0 for no raising. Left out: `0` |
| `discount` | A discount on the time in percent, from 0 to 100. Left out: `0` |
| `most` | The highest amount for the time that was agreed, without expenses and tax, 0 or more. May be left out |
| `expenses` | Travel and other costs that the customer pays, with tax on them, 0 or more, with 10 decimals at most and not above 1000000000000000. Left out: `0` |
| `tax` | The tax in percent, from 0 to 100. Left out: `0` |
| `round_what` | Where money is rounded first. `lines` (each line), `sum` (only the sum of all lines); left out: `lines` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance time_bill --lines 'Design=12.25=2000;Meeting=1.1=2000;Training=3=1500=no;Code=30=1800' --minutes 15 --discount 5 --expenses 3500 --tax 18
```

```
Bill for 4 lines of time

Lines

  line      hours  billed hours   rate     amount
  Design    12.25         12.25  2,000  24,500.00
  Meeting     1.1          1.25  2,000   2,500.00
  Training      3             0  1,500       0.00
  Code         30            30  1,800  54,000.00

  total     46.35          43.5         81,000.00

Bill for 4 lines of time

  hours               12.25 + 1.1 + 3 + 30            = 46.35
  billed hours        2,610 / 60                      = 43.5
                      each line in full steps of 15 minutes
  billed in percent   43.35 / 46.35 x 100             = 93.527508%
                      of the hours as they were worked
  time                24,500 + 2,500 + 0 + 54,000     = 81,000.00
  discount            81,000 x 5 / 100                = 4,050.00
  expenses            3,500                           = 3,500.00
  tax                 80,450 x 18 / 100               = 14,481.00
  to pay              81,000 - 4,050 + 3,500 + 14,481 = 94,931
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#time_bill?lines=Design%3D12.25%3D2000%3BMeeting%3D1.1%3D2000%3BTraining%3D3%3D1500%3Dno%3BCode%3D30%3D1800&minutes=15&discount=5&expenses=3500&tax=18)

## loyalty_value

**What are my points and my coupon worth?** It gives the worth of both less the fee, which can be below 0. "coupon" = coupon_off, but not more than spend; or spend x coupon_percent / 100, but not more than coupon_most; then rounded, and not more than spend after that either (spend with its decimals beyond round cut off); 0 when spend is below coupon_from. "to pay" = spend - coupon. "points" = points x to pay / every, where to pay / every is cut off to a whole number (only full amounts give points). "worth of the points" = points x point_value x used / 100, rounded. "worth" = coupon + worth of the points - fee, where the fee is rounded first. Steps: these, and "like a discount in percent" = worth / spend x 100, not rounded; worth comes last. In the books of a shop, loyalty_points is the other side of this.

| Input | |
|---|---|
| `spend` | What is bought, above 0, with 10 decimals at most and not above 1000000000000000 |
| `every` | How much money gives points once, above 0, such as 100. Left out: `1` |
| `points` | How many points that gives, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `point_value` | What one point is worth when it is used, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `used` | How many of the points are really used before they end, in percent, from 0 to 100. Left out: `100` |
| `coupon_off` | An amount off, above 0; not together with coupon_percent. May be left out |
| `coupon_percent` | A percentage off, above 0 and 100 at most. May be left out |
| `coupon_most` | The highest amount off, only with coupon_percent, 0 or more. May be left out |
| `coupon_from` | How much must be bought before the coupon holds, 0 or more. Left out: `0` |
| `fee` | What the card or the membership costs for this time, 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance loyalty_value --spend 5250 --every 100 --points 4 --point_value 0.25 --used 80 --coupon_percent 10 --coupon_most 400 --coupon_from 2000
```

```
Points and coupon for 5,250

  coupon                       400                            = 400.00
                               the highest amount off, because 10% would be 525
  to pay                       5,250 - 400                    = 4,850
  points                       4 x 48                         = 192
                               100 is in 4,850 48 times
  worth of the points          192 x 0.25 x 80 / 100          = 38.40
  like a discount in percent   (400 + 38.4 - 0) / 5,250 x 100 = 8.350476%
  worth                        400 + 38.4                     = 438.4
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#loyalty_value?spend=5250&every=100&points=4&point_value=0.25&used=80&coupon_percent=10&coupon_most=400&coupon_from=2000)
