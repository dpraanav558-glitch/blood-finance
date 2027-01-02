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

## future_value_of_flows

**What do amounts come to at the end, when each one earns interest until then?** It gives the net future value on the day of the last amount, rounded once: each amount x (1 + percent / 100)^(periods until the last amount). Also known as `nfv`.

| Input | |
|---|---|
| `percent` | The rate in percent for one period, above -100 |
| `flows` | The amounts in order, one period apart; money you pay out is below 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance future_value_of_flows --percent 10 --flows '-1000 400 400 400'
```

```
Value of 4 amounts on the day of the last one, at 10% a period

  period 0   (-1,000) x 1.1^3              = -1,331
  period 1   400 x 1.1^2                   = 484
  period 2   400 x 1.1^1                   = 440
  period 3   400                           = 400
  sum        all 4 together                = -7
  rounded    to 2 places, half away from 0 = -7.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#future_value_of_flows?percent=10&flows=-1000%20400%20400%20400)

## future_value_on_dates

**What do amounts on dates come to on the last of these dates?** It gives the net future value on the latest date in the list, rounded once: each amount x (1 + percent / 100)^(days until then / 365). value_at takes any other day.

| Input | |
|---|---|
| `percent` | The rate in percent a year, above -100 |
| `flows` | Each date with its amount, in any order; money you pay out is below 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance future_value_on_dates --percent 10 --flows '2026-01-01=-1000 2026-07-01=400 2027-01-01=800'
```

```
Value of 3 amounts on the last date, 2027-01-01, at 10% a year

  2026-01-01   (-1,000) x 1.1^(365/365) = -1,100
  2026-07-01   400 x 1.1^(184/365)      = 419.687893
  2027-01-01   800                      = 800
  sum          all 3 together           = 119.687893
  rounded      to 2 places, half up     = 119.69
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#future_value_on_dates?percent=10&flows=2026-01-01%3D-1000%202026-07-01%3D400%202027-01-01%3D800)

## holding_return

**What did it bring in all while I held it, with price and income?** It gives the return of the whole time in percent: (end - begin + income) / begin x 100. It is not a rate for a year. Also known as `hpr`.

| Input | |
|---|---|
| `begin` | What was paid for it, above 0 |
| `end` | What it is worth or was sold for, not below 0 |
| `income` | What it paid out in the time, such as dividends, interest or rent. Left out: `0` |

```sh
blood-finance holding_return --begin 1000 --end 1100 --income 50
```

```
Return while it was held, from 1,000 to 1,100, with an income of 50

  from the value    (1,100 - 1,000) / 1,000 x 100      = 10%
  from the income   50 / 1,000 x 100                   = 5%
  return            (1,100 - 1,000 + 50) / 1,000 x 100 = 15%
                    for the whole time, and not for a year
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#holding_return?begin=1000&end=1100&income=50)

## return_on_investment

**How much did an investment bring for the money that went in (ROI)?** It gives the gain in percent of the cost: (returned - cost) / cost x 100. The time plays no part. Also known as `roi`.

| Input | |
|---|---|
| `cost` | All that was spent on it, above 0 |
| `returned` | All that came back from it, with what it is still worth |

```sh
blood-finance return_on_investment --cost 80000 --returned 100000
```

```
Return on an investment of 80,000 that brought 1,00,000

  gain                   1,00,000 - 80,000     = 20,000
  return on investment   20,000 / 80,000 x 100 = 25%
                         for the whole time; cagr gives the growth a year
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#return_on_investment?cost=80000&returned=100000)

## yearly_from_short

**What is a return of some days as a return of a year?** It gives the return in percent a year, up to 15 decimals. compound: ((1 + percent / 100)^(year_days / count) - 1) x 100. simple: percent x year_days / count.

| Input | |
|---|---|
| `percent` | The return of the whole time, in percent, above -100 |
| `count` | How many days the time has, 36600 at most; or months, with year_days=12 |
| `by` | How the short time is repeated. `compound` (with interest on interest), `simple` (without interest on interest) |
| `year_days` | How many of these days a year has: 365, 360, or 252 trading days; 366 at most. Left out: `365` |

```sh
blood-finance yearly_from_short --percent 2 --count 90 --by compound
```

```
Return of a year from 2% in 90 days, with 365 in a year

  return a year   ((1 + 2 / 100)^(365/90) - 1) x 100 = 8.362365%
                  what a whole year would bring if it went on like this
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#yearly_from_short?percent=2&count=90&by=compound)

## log_returns

**What are the continuous (log) returns behind a list of prices?** It gives the log return from the first price to the last one in percent, which is the sum of all of them. The working has each one: ln(price / price before) x 100.

| Input | |
|---|---|
| `prices` | The prices in the order of time, each one above 0; from 2 to 5000 of them |

```sh
blood-finance log_returns --prices '100 120 90 105'
```

```
Log returns of 4 prices

  return 1       ln(120 / 100) x 100 = 18.232156%
  return 2       ln(90 / 120) x 100  = -28.768207%
  return 3       ln(105 / 90) x 100  = 15.415068%
  all together   ln(105 / 100) x 100 = 4.879016%
                 the same as all log returns added
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#log_returns?prices=100%20120%2090%20105)

## dietz_return

**What was the return between two valuations when money went in and out (Dietz)?** It gives the return of the whole time in percent, not of a year: (end - begin - F) / (begin + D) x 100, where F is the sum of the deposits. modified: D is the sum of each deposit x (days from its date to the last day) / (days from the first day to the last day). simple: D is F / 2.

| Input | |
|---|---|
| `begin` | The value at the end of the first day, not below 0 |
| `end` | The value at the end of the last day, with all deposits |
| `from` | The day of the first valuation |
| `to` | The day of the last valuation |
| `way` | How deposits are weighted. `modified` (by the days that each one was there; it counts from the end of its day), `simple` (as if all came in the middle of the time) |
| `deposits` | What was put in on each date; what was taken out is below 0. The dates are from the first day to the last day. May be left out |

```sh
blood-finance dietz_return --begin 100000 --end 115000 --from 2026-01-01 --to 2026-03-31 --way modified --deposits 2026-02-15=10000
```

```
Return from 2026-01-01 to 2026-03-31, modified Dietz

  days                    2026-01-01 to 2026-03-31              = 89
  deposit of 2026-02-15   10,000 x 44 / 89                      = 4,943.820224719101
                          44 days of the time
  put in                  all deposits, less what was taken out = 10,000
  money on average        1,00,000 + 4,943.820224719101         = 1,04,943.820224719101
  gain                    1,15,000 - 1,00,000 - 10,000          = 5,000
  return                  5,000 / 1,04,943.820224719101 x 100   = 4.764454%
                          for the whole time, and not for a year
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#dietz_return?begin=100000&end=115000&from=2026-01-01&to=2026-03-31&way=modified&deposits=2026-02-15%3D10000)

## return_after_fees

**What is left of a yearly return after fees?** It gives the return in percent a year after all fees, up to 15 decimals: what gives the same end with interest on interest. In all: (1 - entry) x ((1 + return) x (1 - fee))^years x (1 - exit).

| Input | |
|---|---|
| `percent` | The return before fees in percent a year, above -100 |
| `fee_percent` | The fee of each year in percent, taken at the end of the year from the value that is there then; from 0 to below 100 |
| `years` | For how many years the money stays; from 1 to 200 |
| `entry_percent` | Taken off once at the start, in percent of what is paid in; from 0 to below 100. Left out: `0` |
| `exit_percent` | Taken off once at the end, in percent of the value; from 0 to below 100. Left out: `0` |

```sh
blood-finance return_after_fees --percent 10 --fee_percent 1.5 --years 10
```

```
Return of 10% a year after fees, over 10 years

  growth of a year after its fee   (1 + 10 / 100) x (1 - 1.5 / 100) = 1.0835
  return after fees                (1.0835 - 1) x 100               = 8.35%
  lost to fees                     10 - 8.35                        = 1.65%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#return_after_fees?percent=10&fee_percent=1.5&years=10)

## return_after_tax

**What is left of a yearly return after tax?** It gives the return in percent a year after tax, up to 15 decimals. yearly: return x (1 - tax). end: the whole gain is taxed once, so it is (G - (G - 1) x tax)^(1 / years) - 1 with G = (1 + return)^years. A loss is not taxed, and no tax comes back for it.

| Input | |
|---|---|
| `percent` | The return before tax in percent a year, above -100 |
| `tax_percent` | The tax on the gain in percent, from 0 to 100 |
| `years` | For how many years the money stays; from 1 to 200. It changes nothing when the tax is paid every year |
| `taxed` | When the gain is taxed. `yearly` (every year, out of the money that is invested), `end` (once, when everything is sold after the last year) |

```sh
blood-finance return_after_tax --percent 10 --tax_percent 20 --years 10 --taxed end
```

```
Return of 10% a year after a tax of 20% on the gain, paid once after 10 years

  growth before tax   (1 + 10 / 100)^10                            = 2.5937424601
  growth after tax    2.5937424601 - (2.5937424601 - 1) x 20 / 100 = 2.27499396808
  return after tax    (2.27499396808^(1/10) - 1) x 100             = 8.567047%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#return_after_tax?percent=10&tax_percent=20&years=10&taxed=end)
