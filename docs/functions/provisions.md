# Provisions

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## best_estimate

**How high is a provision when the amount is not certain (IAS 37)?** It gives the provision, rounded once. way=expected, for many cases of one kind: every amount x its chance, added. way=likely, for one single case: when the chance of having to pay anything is not above 50%, the value is 0, and it is only told in the notes; otherwise it is the amount above 0 with the highest chance (of two that are equal, the larger one). The working has the chance of having to pay, and for likely also the expected value to compare with.

| Input | |
|---|---|
| `cases` | What can happen; 100 at most |
| in each row: `amount` | What must be paid, not below 0; 0 when nothing must be paid |
| in each row: `chance` | Its chance in percent; all together must give exactly 100 |
| `way` | What kind of thing it is. `expected` (many cases, such as all goods sold with a warranty), `likely` (one case, such as one lawsuit) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance best_estimate --cases '0=30;400000=45;1000000=25' --way likely
```

```
Provision for 3 possible amounts

  chance of having to pay   the chances of all amounts above 0                        = 70%
  expected value            0 x 30 / 100 + 4,00,000 x 45 / 100 + 10,00,000 x 25 / 100 = 4,30,000
                            only to compare
  provision                 4,00,000                                                  = 4,00,000.00
                            the most likely amount; when the other amounts are mostly higher, the best estimate is higher too
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#best_estimate?cases=0%3D30%3B400000%3D45%3B1000000%3D25&way=likely)

## discounted_provision

**What is a provision worth today when it must be paid only in some years (IAS 37)?** It gives the provision today, rounded: amount x (1 + price_rise / 100)^years / (1 + percent / 100)^years. When price_rise is given, the amount that will be paid is rounded first; without it, amount is taken as it is. The table has each year: the provision at its start, the interest of the year, rounded, which is a finance cost, and the provision at its end; the last year takes the difference, so it ends exactly at the amount to be paid.

| Input | |
|---|---|
| `amount` | What must be paid, above 0: at the prices of that day, or at today's prices when you give price_rise |
| `percent` | The rate before tax in percent a year, from 0 to 1000 |
| `years` | In how many whole years it is paid, from 1 to 200 |
| `price_rise` | By how many percent a year the cost will rise, from 0 to 1000; only when amount is at today's prices. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance discounted_provision --amount 1000000 --percent 8 --years 5
```

```
Provision for 1000000 in 5 years, at 8% a year

Years

   year  at the start     interest    at the end
      1   6,80,583.20    54,446.66   7,35,029.86
      2   7,35,029.86    58,802.39   7,93,832.25
      3   7,93,832.25    63,506.58   8,57,338.83
      4   8,57,338.83    68,587.11   9,25,925.94
      5   9,25,925.94    74,074.06  10,00,000.00

  total                3,19,416.80

Provision for 10,00,000 in 5 years, at 8% a year

  provision today       10,00,000 / (1 + 8 / 100)^5 = 6,80,583.20
  interest until then   10,00,000 - 6,80,583.20     = 3,19,416.8
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#discounted_provision?amount=1000000&percent=8&years=5)

## onerous_contract

**How much must be set aside for a contract that will lose money (IAS 37)?** It gives the provision: the smaller one of the loss when the contract is carried out, cost - income, and the price for getting out of it, exit. It is 0 when the income covers the cost. Nothing is rounded and nothing is discounted; give amounts of today when the contract is long.

| Input | |
|---|---|
| `income` | What the contract will still bring, not below 0 |
| `cost` | What it will still cost to carry it out, with the costs that belong straight to it; not below 0 |
| `exit` | What it costs to get out of it; left out, there is no way out. May be left out |

```sh
blood-finance onerous_contract --income 500000 --cost 800000 --exit 250000
```

```
Contract that still brings 5,00,000 and costs 8,00,000

  loss when it is carried out   8,00,000 - 5,00,000                      = 3,00,000
  provision                     the smaller one of 3,00,000 and 2,50,000 = 2,50,000
                                getting out is cheaper
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#onerous_contract?income=500000&cost=800000&exit=250000)

## site_restoration

**How does the later cost of clearing a site stand in the books (IAS 16, IAS 37, IFRIC 1)?** It gives the provision: today's value of the cost, amount / (1 + percent / 100)^years, rounded; with a change, the new provision on the day of the change, new_amount / (1 + new_percent / 100)^(years - after), rounded. On the first day the provision is added to the cost of the asset. The table has each year: the interest on the provision (the last year takes the difference), the depreciation of the asset in equal parts over the years, rounded, and both values at the end. On the day of a change, at the end of the year after, the difference of the two provisions goes to the asset, and the depreciation is worked out anew over the years left. When the provision falls by more than the asset stands for, the asset becomes 0, and the rest is income.

| Input | |
|---|---|
| `amount` | What the clearing will cost when it is done, above 0 |
| `percent` | The rate before tax in percent a year, from 0 to 1000 |
| `years` | In how many whole years it is done; also the life of the asset; from 1 to 200 |
| `asset` | What the asset itself cost, without the clearing. Left out: `0` |
| `after` | Only for a change: at the end of which year it comes, from 1 to years - 1. May be left out |
| `new_amount` | Only for a change: what the clearing will cost, as it is thought now; not below 0. Left out, it stays. May be left out |
| `new_percent` | Only for a change: the new rate. Left out, it stays. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance site_restoration --amount 500000 --percent 8 --years 10 --asset 2000000
```

```
Clearing a site in 10 years for 500000, at 8% a year

Years

  year   interest  provision at the end  depreciation  asset at the end
     1  18,527.74           2,50,124.48   2,23,159.67      20,08,437.07
     2  20,009.96           2,70,134.44   2,23,159.67      17,85,277.40
     3  21,610.76           2,91,745.20   2,23,159.67      15,62,117.73
     4  23,339.62           3,15,084.82   2,23,159.67      13,38,958.06
     5  25,206.79           3,40,291.61   2,23,159.67      11,15,798.39
     6  27,223.33           3,67,514.94   2,23,159.67       8,92,638.72
     7  29,401.20           3,96,916.14   2,23,159.67       6,69,479.05
     8  31,753.29           4,28,669.43   2,23,159.67       4,46,319.38
     9  34,293.55           4,62,962.98   2,23,159.67       2,23,159.71
    10  37,037.02           5,00,000.00   2,23,159.71              0.00

Clearing a site in 10 years for 5,00,000, at 8% a year

  provision on the first day   5,00,000 / (1 + 8 / 100)^10 = 2,31,596.74
  cost of the asset            20,00,000 + 2,31,596.74     = 22,31,596.74
  provision                    on the first day            = 2,31,596.74
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#site_restoration?amount=500000&percent=8&years=10&asset=2000000)

## events_after

**What happens after the end of the year: which events change the accounts, and which are only told (IAS 10)?** It gives the profit with all events that change the accounts. An event counts from the day after year_end until and including approved. It changes the accounts when what it shows was there at the end of the year already (existed=yes), such as a customer who was broke; otherwise it is only told in the notes, such as a fire or a dividend. An event after approved belongs to the next accounts. One on or before year_end is refused, because it belongs in the accounts anyway. Nothing is rounded and no tax is worked out. The table says for each event what to do.

| Input | |
|---|---|
| `profit` | The profit before these events; below 0 for a loss |
| `year_end` | The last day of the year |
| `approved` | The day on which the accounts are approved, after year_end |
| `events` | What happened; 200 at most |
| in each row: `name` | What happened |
| in each row: `date` | When it happened or was learned |
| in each row: `amount` | What it changes in the profit: below 0 for a loss |
| in each row: `existed` | Was it there at the end of the year already? |

```sh
blood-finance events_after --profit 1000000 --year_end 2026-03-31 --approved 2026-06-30 --events 'Customer broke=2026-05-10=-80000=yes;Fire=2026-04-20=-300000=no'
```

```
Events between 2026-03-31 and 2026-06-30

Events

  event           date           amount  what to do            changes the profit by
  Customer broke  2026-05-10    -80,000  change the accounts                 -80,000
  Fire            2026-04-20  -3,00,000  tell it in the notes                      0

  total                                                                      -80,000

Events between 2026-03-31 and 2026-06-30

  changes   -80,000               = -80,000
  profit    10,00,000 + (-80,000) = 9,20,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#events_after?profit=1000000&year_end=2026-03-31&approved=2026-06-30&events=Customer%20broke%3D2026-05-10%3D-80000%3Dyes%3BFire%3D2026-04-20%3D-300000%3Dno)
