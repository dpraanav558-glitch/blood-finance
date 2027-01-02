# Returns

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## npv

**What are future amounts worth today, when the first amount is today?** It gives the net present value.

| Input | |
|---|---|
| `percent` | The discount rate in percent for one period: what money must earn |
| `flows` | The amounts in order, one period apart; money you pay out is below 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance npv --percent 10 --flows '-1000 400 400 400'
```

```
Present value at 10% a period, first amount today

  period 0   -1,000                        = -1,000
  period 1   400 / 1.1^1                   = 363.636364
  period 2   400 / 1.1^2                   = 330.578512
  period 3   400 / 1.1^3                   = 300.52592
  sum        all 4 together                = -5.259204
  rounded    to 2 places, half away from 0 = -5.26
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#npv?percent=10&flows=-1000%20400%20400%20400)

## npv_excel

**What does NPV in a spreadsheet give, where the first amount is one period away?** It gives the present value as a spreadsheet works it out.

| Input | |
|---|---|
| `percent` | The discount rate in percent for one period: what money must earn |
| `flows` | The amounts in order; the first one is one period from today |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance npv_excel --percent 10 --flows '-1000 400 400 400'
```

```
Present value at 10% a period, first amount after one period (as in Excel)

  period 1   -1,000 / 1.1^1                = -909.090909
  period 2   400 / 1.1^2                   = 330.578512
  period 3   400 / 1.1^3                   = 300.52592
  period 4   400 / 1.1^4                   = 273.205382
  sum        all 4 together                = -4.781094
  rounded    to 2 places, half away from 0 = -4.78
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#npv_excel?percent=10&flows=-1000%20400%20400%20400)

## xnpv

**What are amounts on dates worth on the day of the first one?** It gives the present value.

| Input | |
|---|---|
| `percent` | The discount rate in percent a year |
| `flows` | Each date with its amount; money you pay out is below 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance xnpv --percent 10 --flows '2026-01-01=-1000 2026-07-01=400 2027-01-01=800'
```

```
Present value on 2026-01-01 at 10% a year

  2026-01-01   -1,000               = -1,000
  2026-07-01   400 / 1.1^(181/365)  = 381.534448
  2027-01-01   800 / 1.1^(365/365)  = 727.272727
  sum          all 3 together       = 108.807175
  rounded      to 2 places, half up = 108.81
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#xnpv?percent=10&flows=2026-01-01%3D-1000%202026-07-01%3D400%202027-01-01%3D800)

## irr

**What is the rate of return of these amounts, one period apart?** It gives the rate in percent for one period; no value when there are several rates or none.

| Input | |
|---|---|
| `flows` | The amounts in order, one period apart; money you pay out is below 0 |

```sh
blood-finance irr --flows '-1000 400 400 400'
```

```
Rate of return of 4 amounts, one period apart

  changes of sign   from money out to money in, or back, over 3 periods    = 1
                    with one there is exactly one rate above -100%
  rate              the amounts are worth 0 together                       = 9.70102574%
  check             -1,000 + 400/1.09701^1 + 400/1.09701^2 + 400/1.09701^3 = 0.00

  Answer: 9.70102574%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#irr?flows=-1000%20400%20400%20400)

## xirr

**What is the yearly rate of return of amounts on dates?** It gives the rate in percent a year; no value when there are several rates or none.

| Input | |
|---|---|
| `flows` | Each date with its amount; money you pay out is below 0 |

```sh
blood-finance xirr --flows '2026-04-10=-50000 2027-04-10=60000'
```

```
Yearly rate of return of 2 amounts on dates

  changes of sign   from money out to money in, or back, over 365 days = 1
                    with one there is exactly one rate above -100%
  rate              the amounts are worth 0 together                   = 20%
                    this rate is exact
  check             -50,000 + 60,000/1.2^1                             = 0.00

  Answer: 20%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#xirr?flows=2026-04-10%3D-50000%202027-04-10%3D60000)

## cagr

**By how much did it grow a year, over whole years (CAGR)?** It gives the growth in percent a year.

| Input | |
|---|---|
| `begin` | The value at the start |
| `end` | The value at the end |
| `years` | The number of whole years |

```sh
blood-finance cagr --begin 100000 --end 161051 --years 5
```

```
Yearly growth from 1,00,000 to 1,61,051 in 5 years

  growth in all      1,61,051 / 1,00,000 = 1.61051
  growth in a year   1.61051^(1/5)       = 1.1
  CAGR               (1.1 - 1) x 100     = 10%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cagr?begin=100000&end=161051&years=5)

## cagr_dates

**By how much did it grow a year, between two dates?** It gives the growth in percent a year.

| Input | |
|---|---|
| `begin` | The value at the start |
| `end` | The value at the end |
| `from` | The day of the start value |
| `to` | The day of the end value |

```sh
blood-finance cagr_dates --begin 100000 --end 150000 --from 2023-04-01 --to 2026-10-01
```

```
Yearly growth from 1,00,000 on 2023-04-01 to 1,50,000 on 2026-10-01

  days               2023-04-01 to 2026-10-01 = 1,279
  growth in all      1,50,000 / 1,00,000      = 1.5
  growth in a year   1.5^(365/1279)           = 1.1226717203
  CAGR               (1.1226717203 - 1) x 100 = 12.26717203%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cagr_dates?begin=100000&end=150000&from=2023-04-01&to=2026-10-01)

## payback

**When do I have my money back?** It gives the years until it is paid back, with money coming in evenly; no value when never.

| Input | |
|---|---|
| `flows` | The amounts, one a year; the first one is today and what you pay out is below 0 |

```sh
blood-finance payback --flows '-1000 400 400 400'
```

```
Payback of 4 yearly amounts

  after year 0      -1,000        = -1,000
  after year 1      -1,000 + 400  = -600
  after year 2      -600 + 400    = -200
  after year 3      -200 + 400    = 200
  paid back after   2 + 200 / 400 = 2.5 years
                    or 3 years if the money comes at the end of each year

  Answer: 2.5 years, or 3 years if the money comes at the end of each year
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#payback?flows=-1000%20400%20400%20400)

## payback_discounted

**When do I have my money back, if later money counts for less?** It gives the years until it is paid back; no value when never.

| Input | |
|---|---|
| `percent` | The discount rate in percent for one period: what money must earn |
| `flows` | The amounts, one a year; the first one is today and what you pay out is below 0 |

```sh
blood-finance payback_discounted --percent 10 --flows '-1000 400 400 400 400'
```

```
Payback of 5 yearly amounts, discounted at 10% a year

  after year 0      -1,000                        = -1,000
  after year 1      -1,000 + 363.63636364         = -636.363636
                    363.63636364 is 400 / 1.1^1
  after year 2      -636.36363636 + 330.5785124   = -305.785124
                    330.5785124 is 400 / 1.1^2
  after year 3      -305.78512397 + 300.52592036  = -5.259204
                    300.52592036 is 400 / 1.1^3
  after year 4      -5.25920361 + 273.20538215    = 267.946179
                    273.20538215 is 400 / 1.1^4
  paid back after   3 + 5.25920361 / 273.20538215 = 3.0193 years
                    or 4 years if the money comes at the end of each year

  Answer: 3.0193 years, or 4 years if the money comes at the end of each year
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#payback_discounted?percent=10&flows=-1000%20400%20400%20400%20400)
