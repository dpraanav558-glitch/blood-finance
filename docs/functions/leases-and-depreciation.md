# Leases and depreciation

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## lease

**How does a lease stand in the books (IFRS 16)?** It gives the lease liability on the first day.

| Input | |
|---|---|
| `payments` | One amount for each period of the lease, from the first one to the last one |
| `percent` | The rate of the lease in percent a year, or your own borrowing rate |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `asset_periods` | Over how many periods the asset is written off, most of the time the length of the lease |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period); left out: `end` |
| `paid_before` | Paid to the lessor before the lease begins. Left out: `0` |
| `incentives` | Received from the lessor. Left out: `0` |
| `costs` | Direct costs of the lessee, such as a commission. Left out: `0` |
| `restoring` | What it will cost to bring the thing back into its old state. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance lease --payments '120000 120000 120000 120000 120000' --percent 9 --split divided --asset_periods 5 --every year --when beginning
```

```
 year    liability         paid   interest   at the end  written off  asset at the end
    1  3,88,766.39         0.00  34,988.98  4,23,755.37  1,01,753.28       4,07,013.11
    2  4,23,755.37  1,20,000.00  27,337.98  3,31,093.35  1,01,753.28       3,05,259.83
    3  3,31,093.35  1,20,000.00  18,998.40  2,30,091.75  1,01,753.28       2,03,506.55
    4  2,30,091.75  1,20,000.00   9,908.25  1,20,000.00  1,01,753.28       1,01,753.27
    5  1,20,000.00  1,20,000.00       0.00         0.00  1,01,753.27              0.00

total               4,80,000.00  91,233.61               5,08,766.39

  the first payment of 1,20,000 was made on the first day, so it is not in this table

Lease with 5 payments, one at the beginning of each year, at 9% a year

  rate per year   9 / 100                                                               = 0.09
  liability       1,20,000/1.09^1 + 1,20,000/1.09^2 + 1,20,000/1.09^3 + 1,20,000/1.09^4 = 3,88,766.3852
                  1,20,000 is paid on the first day, so it is no debt and not in it
  rounded         to 2 places, half up                                                  = 3,88,766.39
  check           each payment discounted on its own, and then added up                 = 3,88,766.385246
                  a second way to work it out: both agree to 14 decimals
  asset           3,88,766.39 + 1,20,000                                                = 5,08,766.39
                  the right-of-use asset: the liability, what is paid by the first day, and costs, less incentives
  written off     5,08,766.39 / 5                                                       = 1,01,753.28
                  in each of the 5 years of the asset, the same amount; the last one takes the difference that rounding leaves
  interest        4,80,000 - 3,88,766.39                                                = 91,233.61
                  over the whole time; it is what the payments are more than the liability, and the last one takes the difference that rounding leaves
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#lease?payments=120000%20120000%20120000%20120000%20120000&percent=9&split=divided&asset_periods=5&every=year&when=beginning)

## lease_change

**What happens to a lease when its length or its payments change?** It gives the lease liability after the change.

| Input | |
|---|---|
| `payments` | One amount for each period of the lease, from the first one to the last one |
| `percent` | The rate of the lease in percent a year, or your own borrowing rate |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `asset_periods` | Over how many periods the asset is written off, most of the time the length of the lease |
| `after` | The change is at the end of this period |
| `new_payments` | All payments from then on |
| `change` | What changes; it decides which rate is right. `longer` (the lease gets longer; give new_percent), `index` (the payments change with a price index or a rent review; the old rate stays), `payment` (only the amount of the payments changes, by agreement; give new_percent), `less` (less space or a shorter time, which is refused here; lease_reduction works it out) |
| `new_asset_periods` | Over how many periods the asset is still written off |
| `new_percent` | The new rate in percent a year, for longer and payment. May be left out |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period); left out: `end` |
| `paid_before` | Paid to the lessor before the lease begins. Left out: `0` |
| `incentives` | Received from the lessor. Left out: `0` |
| `costs` | Direct costs of the lessee, such as a commission. Left out: `0` |
| `restoring` | What it will cost to bring the thing back into its old state. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance lease_change --payments '120000 120000 120000' --percent 9 --split divided --asset_periods 3 --after 2 --new_payments '130000 130000 130000' --change longer --new_asset_periods 3 --new_percent 10 --every year
```

```
 year    liability         paid   interest   at the end  written off  asset at the end
    3  3,23,290.76  1,30,000.00  32,329.08  2,25,619.84  1,04,816.93       2,09,633.87
    4  2,25,619.84  1,30,000.00  22,561.98  1,18,181.82  1,04,816.93       1,04,816.94
    5  1,18,181.82  1,30,000.00  11,818.18         0.00  1,04,816.94              0.00

total               3,90,000.00  66,709.24               3,14,450.80

Change of a lease after year 2: 3 payments from then on, at 10% a year

  rate per year   10 / 100                                              = 0.1
                  a new rate, because the lease gets longer
  liability       1,30,000/1.1^1 + 1,30,000/1.1^2 + 1,30,000/1.1^3      = 3,23,290.7588
  rounded         to 2 places, half up                                  = 3,23,290.76
  check           each payment discounted on its own, and then added up = 3,23,290.758828
                  a second way to work it out: both agree to 14 decimals
  difference      3,23,290.76 - 1,10,091.74                             = 2,13,199.02
  asset           1,01,251.78 + 2,13,199.02                             = 3,14,450.80
                  the difference goes to the right-of-use asset
  written off     3,14,450.80 / 3                                       = 1,04,816.93
                  in each of the 3 years of the asset, the same amount; the last one takes the difference that rounding leaves
  interest        3,90,000 - 3,23,290.76                                = 66,709.24
                  over the whole time; it is what the payments are more than the liability, and the last one takes the difference that rounding leaves
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#lease_change?payments=120000%20120000%20120000&percent=9&split=divided&asset_periods=3&after=2&new_payments=130000%20130000%20130000&change=longer&new_asset_periods=3&new_percent=10&every=year)

## straight_line

**How much value does an asset lose each year, in equal parts?** It gives no single value; the table of the years. Also known as `sln`.

| Input | |
|---|---|
| `cost` | What the asset cost |
| `residual` | What it is still worth at the end of its life |
| `life` | Its life in years |
| `days` | In a short first year, the days for which the asset was there. May be left out |
| `year_days` | The days of that year. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance straight_line --cost 100000 --residual 10000 --life 5
```

```
 year      opening     charge    closing
    1  1,00,000.00  18,000.00  82,000.00
    2    82,000.00  18,000.00  64,000.00
    3    64,000.00  18,000.00  46,000.00
    4    46,000.00  18,000.00  28,000.00
    5    28,000.00  18,000.00  10,000.00

total               90,000.00

Straight line: cost 1,00,000, residual 10,000, 5 years

  to write off    1,00,000 - 10,000               = 90,000
  charge a year   90,000 / 5                      = 18,000
  rounded         to 2 places, half up            = 18,000.00
  last year       what is left above the residual = 18,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#straight_line?cost=100000&residual=10000&life=5)

## written_down

**How much value does an asset lose each year, as a percentage of what is left?** It gives no single value; the table of the years. Also known as `wdv`.

| Input | |
|---|---|
| `cost` | What the asset cost |
| `residual` | What it is still worth at the end of its life |
| `percent` | The percentage of the value that is left, taken off each year; rate_from_life gives it |
| `life` | Its life in years |
| `days` | In a short first year, the days for which the asset was there. May be left out |
| `year_days` | The days of that year. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance written_down --cost 100000 --residual 10000 --percent 36.9 --life 5
```

```
 year      opening     charge    closing
    1  1,00,000.00  36,900.00  63,100.00
    2    63,100.00  23,283.90  39,816.10
    3    39,816.10  14,692.14  25,123.96
    4    25,123.96   9,270.74  15,853.22
    5    15,853.22   5,853.22  10,000.00

total               90,000.00

Written down value: cost 1,00,000, residual 10,000, 36.9% a year, 5 years

  year 1   1,00,000 x 36.9 / 100  = 36,900.00
           each charge is rounded to 2 places, half up
  year 2   63,100 x 36.9 / 100    = 23,283.90
  year 3   39,816.1 x 36.9 / 100  = 14,692.14
  year 4   25,123.96 x 36.9 / 100 = 9,270.74
  year 5   15,853.22 - 10,000     = 5,853.22
           this year leads to the residual value
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#written_down?cost=100000&residual=10000&percent=36.9&life=5)

## rate_from_life

**Which yearly percentage writes an asset down to its residual value?** It gives the percentage for written_down.

| Input | |
|---|---|
| `cost` | What the asset cost |
| `residual` | What it is still worth at the end of its life |
| `life` | Its life in years |

```sh
blood-finance rate_from_life --cost 100000 --residual 10000 --life 5
```

```
Written down rate for 1,00,000 down to 10,000 in 5 years

  what is left in all   10,000 / 1,00,000         = 0.1
  what is left a year   0.1^(1/5)                 = 0.63095734448
  rate                  (1 - 0.63095734448) x 100 = 36.904265552%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rate_from_life?cost=100000&residual=10000&life=5)
