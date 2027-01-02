# Saving and inflation

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## savings_plan

**What do my regular savings (such as a SIP) grow to?** It gives the value at the end. Also known as `fv`, `sip`.

| Input | |
|---|---|
| `payment` | What is paid in every period |
| `percent` | The return in percent a year |
| `count` | The number of payments, such as 120 months |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `start_amount` | What is there at the start. Left out: `0` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period, as a SIP is often shown); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance savings_plan --payment 5000 --percent 12 --count 120 --split divided --when beginning
```

```
Saving 5,000 every month at 12% a year, 120 payments at the beginning of each month

  rate per month      12 / 1,200                                         = 0.01
  growth              (1 + 0.01)^120                                     = 3.30038689457367
  from the payments   5,000 x (3.30038689457367 - 1) / 0.01 x (1 + 0.01) = 11,61,695.3818
  rounded             to 2 places, half up                               = 11,61,695.38
  paid in             5,000 x 120                                        = 6,00,000
  gain                11,61,695.38 - 6,00,000                            = 5,61,695.38
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#savings_plan?payment=5000&percent=12&count=120&split=divided&when=beginning)

## rising_savings

**What do my savings grow to when the payment rises every year?** It gives the value at the end.

| Input | |
|---|---|
| `payment` | What is paid in every period of the first year |
| `rise_percent` | By how much the payment rises once a year, in percent |
| `percent` | The return in percent a year |
| `years` | The number of years |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `start_amount` | What is there at the start. Left out: `0` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period, as a SIP is often shown); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance rising_savings --payment 5000 --rise_percent 10 --percent 12 --years 10 --split divided --when beginning
```

```
 year    payment  paid in the year         value
    1   5,000.00         60,000.00     64,046.64
    2   5,500.00         66,000.00   1,42,620.66
    3   6,050.00         72,600.00   2,38,204.97
    4   6,655.00         79,860.00   3,53,661.40
    5   7,320.50         87,846.00   4,92,285.20
    6   8,052.55         96,630.60   6,57,867.04
    7   8,857.81       1,06,293.72   8,54,763.64
    8   9,743.59       1,16,923.08  10,87,977.90
    9  10,717.94       1,28,615.28  13,63,250.34
   10  11,789.74       1,41,476.88  16,87,163.26

total                  9,56,245.56  16,87,163.26

Saving 5,000 every month, 10% more every year, at 12% a year for 10 years, each payment at the beginning of its month

  rate per month     12 / 1,200                                            = 0.01
  growth in a year   (1 + 0.01)^12                                         = 1.12682503013197
  year 1             5,000.00 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01) = 64,046.640216644709
  year 2             64,046.640216644709 x 1.12682503013197 + 5,500.00 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01)
                                                                           = 1,42,620.661530281278
  year 3             1,42,620.661530281278 x 1.12682503013197 + 6,050.00 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01)
                                                                           = 2,38,204.965888440753
  year 4             2,38,204.965888440753 x 1.12682503013197 + 6,655.00 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01)
                                                                           = 3,53,661.395993181179
  year 5             3,53,661.395993181179 x 1.12682503013197 + 7,320.50 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01)
                                                                           = 4,92,285.199137720376
  year 6             4,92,285.199137720376 x 1.12682503013197 + 8,052.55 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01)
                                                                           = 6,57,867.038887192947
  year 7             6,57,867.038887192947 x 1.12682503013197 + 8,857.81 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01)
                                                                           = 8,54,763.639952370422
  year 8             8,54,763.639952370422 x 1.12682503013197 + 9,743.59 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01)
                                                                           = 10,87,977.904974741362
  year 9             10,87,977.904974741362 x 1.12682503013197 + 10,717.94 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01)
                                                                           = 13,63,250.344964797223
  year 10            13,63,250.344964797223 x 1.12682503013197 + 11,789.74 x (1.12682503013197 - 1) / 0.01 x (1 + 0.01)
                                                                           = 16,87,163.2582
  rounded            to 2 places, half up                                  = 16,87,163.26
  paid in            60,000 + 66,000 + 72,600 + 79,860 + 87,846 + 96,630.6 + 1,06,293.72 + 1,16,923.08 + 1,28,615.28 + 1,41,476.88
                                                                           = 9,56,245.56
  gain               16,87,163.26 - 9,56,245.56                            = 7,30,917.7
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rising_savings?payment=5000&rise_percent=10&percent=12&years=10&split=divided&when=beginning)

## savings_needed

**How much must I save each time to reach a goal?** It gives the payment in every period.

| Input | |
|---|---|
| `goal` | The amount that you want to have |
| `percent` | The return in percent a year |
| `count` | The number of payments, such as 120 months |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `start_amount` | What is there at the start. Left out: `0` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period, as a SIP is often shown); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance savings_needed --goal 5000000 --percent 12 --count 120 --split divided
```

```
Payment every month to reach 50,00,000 at 12% a year, 120 payments at the end of each month

  rate per month      12 / 1,200                    = 0.01
  growth              (1 + 0.01)^120                = 3.30038689457367
  each payment adds   (3.30038689457367 - 1) / 0.01 = 230.038689457367
  payment             50,00,000 / 230.038689457367  = 21,735.4742
  rounded             to 2 places, half up          = 21,735.47
  check               21,735.47 x 230.038689457367  = 49,99,999.03354
                      what these payments grow to
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#savings_needed?goal=5000000&percent=12&count=120&split=divided)

## payments_to_goal

**How long does it take to reach a goal?** It gives the number of payments.

| Input | |
|---|---|
| `goal` | The amount that you want to have |
| `payment` | What is paid in every period |
| `percent` | The return in percent a year |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `start_amount` | What is there at the start. Left out: `0` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period, as a SIP is often shown); left out: `end` |

```sh
blood-finance payments_to_goal --goal 1000000 --payment 10000 --percent 10 --split divided
```

```
Payments of 10,000 every month until 10,00,000, at 10% a year, each at the end of its month

  rate per month             10 / 1,200                                                   = 0.0083333333
  payments                   the first payment with which the value is at least 10,00,000 = 74
  value one payment before   period by period, up to 73 payments                          = 9,99,289.079076
  value then                 period by period, up to 74 payments                          = 10,17,616.488068
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#payments_to_goal?goal=1000000&payment=10000&percent=10&split=divided)

## withdrawal

**How much can I take out each time so that the money lasts?** It gives the amount of each withdrawal. Also known as `swp`.

| Input | |
|---|---|
| `amount` | The money at the start |
| `percent` | The return in percent a year |
| `count` | How many times money is taken out |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `left` | What should be left at the end. Left out: `0` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance withdrawal --amount 5000000 --percent 8 --count 240 --split divided
```

```
Taking out 240 equal amounts from 50,00,000 at 8% a year, one at the end of each month

  rate per month   8 / 1,200                                        = 0.0066666667
  growth           (1 + 8/1,200)^240                                = 4.92680277080978
  withdrawal       50,00,000 x 8/1,200 / (1 - 1 / 4.92680277080978) = 41,822.0034
  rounded          to 2 places, half up                             = 41,822.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#withdrawal?amount=5000000&percent=8&count=240&split=divided)

## how_long

**How long does my money last?** It gives how many full withdrawals there are; 0 when it lasts for ever.

| Input | |
|---|---|
| `amount` | The money at the start |
| `takes` | What is taken out each time |
| `percent` | The return in percent a year |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance how_long --amount 1000000 --takes 10000 --percent 7 --split divided
```

```
Taking 10,000 every month out of 10,00,000 at 7% a year, at the end of each month

  rate per month                7 / 1,200                                    = 0.0058333333
  interest of the first month   10,00,000 x 7/1,200                          = 5,833.333333333333
  full withdrawals              period by period, as long as 10,000 is there = 150
  last withdrawal               what is left then, to 2 places, half up      = 5,183.91
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#how_long?amount=1000000&takes=10000&percent=7&split=divided)

## real_return

**What is left of a return after inflation?** It gives the return after inflation in percent.

| Input | |
|---|---|
| `percent` | The return in percent a year |
| `inflation` | How much prices rise, in percent a year |

```sh
blood-finance real_return --percent 12 --inflation 6
```

```
Real return of 12% with 6% inflation

  growth of money    1 + 12 / 100            = 1.12
  growth of prices   1 + 6 / 100             = 1.06
  real return        (1.12 / 1.06 - 1) x 100 = 5.660377%
                     taking one from the other would give 6%, which is a little off
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#real_return?percent=12&inflation=6)

## future_cost

**What will something cost after some years of inflation?** It gives the price after those years.

| Input | |
|---|---|
| `amount` | What it costs today |
| `inflation` | How much prices rise, in percent a year |
| `years` | The number of years |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance future_cost --amount 100000 --inflation 6 --years 10
```

```
Cost in 10 years of what costs 1,00,000 today, with 6% inflation a year

  growth of prices   (1 + 6 / 100)^10           = 1.7908476965429
  cost then          1,00,000 x 1.7908476965429 = 1,79,084.7697
  rounded            to 2 places, half up       = 1,79,084.77
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#future_cost?amount=100000&inflation=6&years=10)

## todays_money

**What can money that comes later buy, in the money of today?** It gives the value in money of today.

| Input | |
|---|---|
| `amount` | The amount that comes later |
| `inflation` | How much prices rise, in percent a year |
| `years` | After how many years it comes |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance todays_money --amount 1000000 --inflation 6 --years 10
```

```
Worth today of 10,00,000 in 10 years, with 6% inflation a year

  growth of prices   (1 + 6 / 100)^10             = 1.79084769654285
  worth today        10,00,000 / 1.79084769654285 = 5,58,394.7769
  rounded            to 2 places, half up         = 5,58,394.78
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#todays_money?amount=1000000&inflation=6&years=10)
