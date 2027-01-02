# Leases: owners, changes and special cases

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## lease_reduction

**What happens in the books of the tenant when a lease gets less space or a shorter time (IFRS 16, paragraph 45)?** It gives the gain for the profit, below 0 for a loss: what comes off the liability - what comes off the asset. The part that is kept is worked out and rounded, and what comes off is the rest. less=space: kept_percent of both is kept. less=time: kept_percent of the asset is kept, and of the liability the value of old_payments at old_percent; it is refused when that is more than the liability. Then the liability is worked out again from new_payments at percent, and the difference to what was left changes the asset and not the profit; where the asset would fall below 0, the rest is added to the gain. Every amount is rounded where it is worked out. The working has the new liability and the new asset.

| Input | |
|---|---|
| `liability` | The lease liability just before the change, above 0 |
| `asset` | The right-of-use asset just before the change, not below 0 |
| `less` | What gets less. `space` (a part of the space or of the things goes back), `time` (the lease ends earlier) |
| `kept_percent` | How much is kept, above 0 and below 100: of the space, or of the time that was left |
| `new_payments` | All payments after the change, one for each period; 2000 at most, none below 0 |
| `percent` | The rate on the day of the change, in percent a year, from 0 to 1000 |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `old_payments` | For less=time: the payments for the time that is kept, as they were agreed before the change. May be left out |
| `old_percent` | For less=time: the rate of the lease before the change, in percent a year. May be left out |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance lease_reduction --liability 210618 --asset 184002 --less space --kept_percent 50 --new_payments '30000 30000 30000 30000 30000' --percent 5 --split divided --every year --round 0
```

```
A lease with less space: 50% is kept

  asset that is kept       1,84,002 x 50 / 100                                       = 92,001
  liability that is kept   2,10,618 x 50 / 100                                       = 1,05,309
  gain on what ends        (2,10,618 - 1,05,309) - (1,84,002 - 92,001)               = 13,308
  rate per year            5 / 100                                                   = 0.05
                           the new rate
  new liability            30,000 / 1.05^1 + 30,000 / 1.05^2 + ... + 30,000 / 1.05^5 = 1,29,884
  change of the asset      1,29,884 - 1,05,309                                       = 24,575
                           a new price for what is kept; no gain and no loss
  new asset                92,001 + 24,575                                           = 1,16,576
  gain                     13,308                                                    = 13,308
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#lease_reduction?liability=210618&asset=184002&less=space&kept_percent=50&new_payments=30000%2030000%2030000%2030000%2030000&percent=5&split=divided&every=year&round=0)

## lessor_finance_lease

**How does a lease stand in the books of the owner when the tenant gets almost all risks and rewards (finance lease, IFRS 16)?** It gives the net investment in the lease on the first day, which is a receivable: all payments and the residual value at today's value, rounded once. With when=beginning the first payment falls on the first day; it is in this amount and is taken off at once. The table has each period: at the start, interest (rounded, the last one takes the difference), received, at the end; the last row ends at exactly the residual value. It is refused when the last interest would be off by more than 1 and 1% of what is due at the end, as with coarse rounding and very many periods. With cost the working has the gain of the first day, net investment - cost, as a maker or dealer has it; with the implicit rate and the fair value as cost it is 0.

| Input | |
|---|---|
| `payments` | One payment for each period; 2000 at most, none below 0 |
| `percent` | The rate of the lease for the owner, in percent a year, from 0 to 1000 |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `residual` | What the thing is still worth at the end of the lease, guaranteed or not; not below 0. Left out: `0` |
| `cost` | What the thing stands for in the books of the owner, with the costs of the deal; not below 0. May be left out |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance lessor_finance_lease --payments '30000 30000 30000' --percent 10 --split divided --residual 10000 --cost 80000 --every year
```

```
Finance lease of the owner: 3 payments at 10% a year

Periods

  period  at the start   interest  received  at the end
       1     82,118.71   8,211.87    30,000   60,330.58
       2     60,330.58   6,033.06    30,000   36,363.64
       3     36,363.64   3,636.36    30,000   10,000.00

   total                17,881.29    90,000

Finance lease of the owner: 3 payments at 10% a year

  rate per year             10 / 100                                                          = 0.1
  net investment            30,000 / 1.1^1 + 30,000 / 1.1^2 + 30,000 / 1.1^3 + 10,000 / 1.1^3 = 82,118.71
                            a receivable, in place of the thing
  interest of all periods   90,000 + 10,000 - 82,118.71                                       = 17,881.29
  gain of the first day     82,118.71 - 80,000                                                = 2,118.71
                            as a maker or a dealer has it
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#lessor_finance_lease?payments=30000%2030000%2030000&percent=10&split=divided&residual=10000&cost=80000&every=year)

## lessor_lease

**What does the owner of a thing earn on a lease that is only a rental (operating lease, IFRS 16, paragraph 81)?** It gives the income of one period: all payments + what was received on the first day - what was given to the tenant, in equal parts, rounded; the last period takes the difference. The table has each period: received, income, the difference that stands in the balance sheet at the end (above 0 the tenant still owes it, below 0 it was received early), depreciation of the thing, and its value at the end. Depreciation of a period: (cost - residual) / life, rounded, and for the periods of the lease also deal_costs / the number of periods, rounded, where the last period of the lease takes the difference. Depreciation stops when the residual value is reached, and the last period of the life takes what rounding leaves, when it lies inside the lease.

| Input | |
|---|---|
| `payments` | What is received in each period; from 1 to 2000, none below 0 |
| `received_first` | Received on the first day on top, not below 0. Left out: `0` |
| `incentives` | Given to the tenant to sign, not below 0. Left out: `0` |
| `cost` | What the thing cost, not below 0. Left out: `0` |
| `residual` | What it is still worth at the end of its life, from 0 to cost. Left out: `0` |
| `life` | Its life in periods of the lease, at most 10000; not less than the lease; needed with cost. May be left out |
| `deal_costs` | Direct costs of getting the lease, not below 0. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance lessor_lease --payments '0 12000 12000' --cost 100000 --residual 20000 --life 10 --deal_costs 600
```

```
Rental of a thing for 3 periods

Periods

  period  received    income  owed by the tenant  depreciation  thing at the end
       1         0  8,000.00            8,000.00      8,200.00         92,400.00
       2    12,000  8,000.00            4,000.00      8,200.00         84,200.00
       3    12,000  8,000.00                0.00      8,200.00         76,000.00

Rental of a thing for 3 periods

  all payments                       0 + 12,000 + 12,000      = 24,000
  income of the whole lease          24,000                   = 24,000
  depreciation of the thing          (1,00,000 - 20,000) / 10 = 8,000.00
  costs of the deal in each period   600 / 3                  = 200.00
                                     spread over the lease and not over the life
  income of one period               24,000 / 3               = 8,000.00
                                     in equal parts, however the payments fall
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#lessor_lease?payments=0%2012000%2012000&cost=100000&residual=20000&life=10&deal_costs=600)

## sale_leaseback

**What does somebody gain who sells a thing and rents it back (IFRS 16, paragraphs 98 to 103)?** It gives the gain that counts, below 0 for a loss: (fair - book) x (fair - kept right) / fair, rounded. The kept right is the value of the lease payments today (rounded) - (price - fair): what the buyer paid above the fair value is a loan, and what the buyer paid too little is a prepaid rent. The right-of-use asset is book x kept right / fair, rounded. The working has the lease liability, the loan or the prepaid rent, the asset and the gain. With sale=no nothing was sold (IFRS 15): the thing stays in the books, the price is a loan, and the gain is 0. It is refused when the kept right is below 0 or more than fair.

| Input | |
|---|---|
| `price` | What the buyer pays, above 0 |
| `fair` | The fair value of the thing on that day, above 0 |
| `book` | What it stood for in the books, not below 0 |
| `payments` | The payments of the lease, one for each period; 2000 at most, none below 0 |
| `percent` | The rate of the lease, in percent a year, from 0 to 1000 |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `sale` | Is it a sale: does the buyer get control of the thing (IFRS 15)?. Left out: `yes` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance sale_leaseback --price 2000000 --fair 1800000 --book 1000000 --payments '120000 120000 120000 120000 120000 120000 120000 120000 120000 120000 120000 120000 120000 120000 120000 120000 120000 120000' --percent 4.5 --split divided --every year --round 0
```

```
Sold for 20,00,000 and rented back

  rate per year                4.5 / 100                                                           = 0.045
  payments today               1,20,000 / 1.045^1 + 1,20,000 / 1.045^2 + ... + 1,20,000 / 1.045^18 = 14,59,199
  price above the fair value   20,00,000 - 18,00,000                                               = 2,00,000
                               a loan from the buyer, apart from the lease
  right that is kept           14,59,199 - 2,00,000                                                = 12,59,199
  lease liability              14,59,199 - 2,00,000                                                = 12,59,199
  right-of-use asset           10,00,000 x 12,59,199 / 18,00,000                                   = 6,99,555
                               the part of the old book value that is kept
  gain                         (18,00,000 - 10,00,000) x (18,00,000 - 12,59,199) / 18,00,000       = 2,40,356
                               only for the part that the buyer got
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#sale_leaseback?price=2000000&fair=1800000&book=1000000&payments=120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000%20120000&percent=4.5&split=divided&every=year&round=0)

## indexed_lease

**How does a lease stand in the books when the rent follows a price index (IFRS 16, paragraphs 28 and 42)?** It gives the lease liability just after the last change of the rent that is known. The rent of a period is payment x its index / the first index, rounded. On the first day the lease is worked out as if the rent never changed. Each time the index at the start of a period gives another rent, the liability is worked out again with that rent for all periods left, at the old rate, and the asset changes by the same amount; where the asset would fall below 0, the rest goes to the profit. Periods after the last index keep its rent. The table has each period: rent, liability at the start, change, interest, liability at the end, asset at the end. With when=beginning the first rent is paid on the first day: it goes into the asset and never into the liability, and a changed rent that falls due at once is in the liability just after the change. The asset is written off in equal parts, asset / periods left, rounded; the part stays the same until the rent changes, and is then worked out again; the last period takes the difference. Interest is rounded, and the last one takes the difference. It is refused when that one would be off by more than 1 and 1% of the rent, as with coarse rounding and very many periods.

| Input | |
|---|---|
| `payment` | The rent for one period at the start, above 0 |
| `count` | How many periods the lease has, from 1 to 1200 |
| `indexes` | The price index on the first day, and then at the start of each later period as far as it is known; from 1 to count numbers above 0. Repeat the old one where the contract does not look at the index |
| `percent` | The rate of the lease, in percent a year, from 0 to 1000 |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance indexed_lease --payment 50000 --count 10 --indexes '125 125 135' --percent 5 --split divided --every year --when beginning --round 0
```

```
Lease of 10 periods with a rent of 50000 that follows an index

Periods

  period    rent  liability at the start  change  interest  liability at the end  written off  asset at the end
       1  50,000                3,55,391       0    17,770              3,73,161       40,539          3,64,852
       2  50,000                3,73,161       0    16,158              3,39,319       40,539          3,24,313
       3  54,000                3,39,319  27,145    15,623              3,28,087       43,932          3,07,526
       4  54,000                3,28,087       0    13,704              2,87,791       43,932          2,63,594
       5  54,000                2,87,791       0    11,690              2,45,481       43,932          2,19,662
       6  54,000                2,45,481       0     9,574              2,01,055       43,932          1,75,730
       7  54,000                2,01,055       0     7,353              1,54,408       43,932          1,31,798
       8  54,000                1,54,408       0     5,020              1,05,428       43,932            87,866
       9  54,000                1,05,428       0     2,572                54,000       43,932            43,934
      10  54,000                  54,000       0         0                     0       43,934                 0

Lease of 10 periods with a rent of 50,000 that follows an index

  rate per year                        5 / 100                                      = 0.05
  liability on the first day           50,000 x (1 - 1 / (1 + 0.05)^9) / 0.05       = 3,55,391
                                       without the first rent, which is paid on that day
  asset on the first day               3,55,391 + 50,000                            = 4,05,391
  rent from period 3                   50,000 x 135 / 125                           = 54,000
  liability at the start of period 3   54,000 x (1 + (1 - 1 / (1 + 0.05)^7) / 0.05) = 3,66,464
  change                               3,66,464 - 3,39,319                          = 27,145
                                       the asset changes by the same amount
  liability                            after the last change that is known          = 3,66,464
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#indexed_lease?payment=50000&count=10&indexes=125%20125%20135&percent=5&split=divided&every=year&when=beginning&round=0)

## short_lease

**May a short or a small lease stay out of the balance sheet, and what does it cost in each period (IFRS 16, paragraphs 5 to 8)?** It gives the cost of one period: all payments / the number of payments, rounded; the last period takes the difference. It is refused when neither rule holds: a lease is short with 12 months or less and without an option to buy; it is small when the thing, when new, is worth no more than limit. The table has each period with what is paid, the cost, and what stands in the balance sheet at the end (above 0 paid early, below 0 still owed).

| Input | |
|---|---|
| `payments` | What is paid in each period; from 1 to 2000, none below 0 |
| `months` | How long the lease is, in months, with options to go on that will likely be used; above 0 |
| `buy_option` | May the tenant buy the thing?. Left out: `no` |
| `worth_new` | What the thing is worth when new, not below 0. May be left out |
| `limit` | Up to which worth your books call it small; the makers of the standard thought of about 5000 US dollars; needed with worth_new. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance short_lease --payments '0 3000 3000 3000' --months 12
```

```
Lease of 12 months outside the balance sheet

Periods

  period   paid      cost  in the balance sheet
       1      0  2,250.00             -2,250.00
       2  3,000  2,250.00             -1,500.00
       3  3,000  2,250.00               -750.00
       4  3,000  2,250.00                  0.00

   total  9,000     9,000

Lease of 12 months outside the balance sheet

  all payments         0 + 3,000 + 3,000 + 3,000 = 9,000
  cost of one period   9,000 / 4                 = 2,250.00
                       allowed, because the lease is short: 12 months or less and no option to buy
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#short_lease?payments=0%203000%203000%203000&months=12)

## lease_kind

**Is a lease a finance lease or an operating lease for the owner (IFRS 16, paragraphs 61 to 65)?** It gives 1 for a finance lease and 0 for an operating lease. It is a finance lease when at least one sign is there: the thing goes over to the tenant; an option to buy will surely be used; months / life x 100 is at least major_percent; payments_today / fair x 100 is at least nearly_percent; only this tenant can use the thing. IFRS gives no numbers for the two percentages; 75 and 90 are those that many use. The table has each sign with what was found, the limit, and yes or no. Ratios are compared without rounding.

| Input | |
|---|---|
| `months` | How long the lease is, above 0; in any unit |
| `life` | How long the thing can be used from now on, in the same unit, above 0 |
| `payments_today` | All payments at today's value, with a residual value that is guaranteed; not below 0 |
| `fair` | The fair value of the thing today, above 0 |
| `transfers` | Does the thing belong to the tenant at the end?. Left out: `no` |
| `sure_option` | Will an option to buy it surely be used, because it is so cheap?. Left out: `no` |
| `special` | Is the thing so special that only this tenant can use it?. Left out: `no` |
| `major_percent` | How much of the life is the major part, above 0. Left out: `75` |
| `nearly_percent` | How much of the fair value is nearly all of it, above 0. Left out: `90` |

```sh
blood-finance lease_kind --months 48 --life 60 --payments_today 80000 --fair 100000
```

```
Finance lease or operating lease?

Signs

  sign                                  found  limit  yes or no
  the thing goes over to the tenant                   no
  an option to buy will surely be used                no
  only this tenant can use the thing                  no
  part of the life                         80     75  yes
  part of the fair value                   80     90  no

Finance lease or operating lease?

  part of the life           48 / 60 x 100           = 80%
                             at least 75%, so it is a sign
  part of the fair value     80,000 / 1,00,000 x 100 = 80%
                             below 90%
  signs of a finance lease   of 5                    = 1
  kind                       one sign is enough      = 1, a finance lease
                             in the end it counts who has the risks and rewards of the thing; these signs only help
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#lease_kind?months=48&life=60&payments_today=80000&fair=100000)
