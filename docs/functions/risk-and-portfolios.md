# Risk and portfolios

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## returns_of

**What are the returns behind a list of prices?** It gives no single value; the returns in percent.

| Input | |
|---|---|
| `prices` | The prices in the order of time |

```sh
blood-finance returns_of --prices '100 120 90 105'
```

```
3 returns in percent

  1  20%
  2  -25%
  3  16.666666666666667%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#returns_of?prices=100%20120%2090%20105)

## average_return

**What is the plain average of the returns?** It gives the average in percent.

| Input | |
|---|---|
| `returns` | The returns in percent, one for each period, in order |

```sh
blood-finance average_return --returns '12 -5 8 10'
```

```
Average of 4 returns

  sum              12 + (-5) + 8 + 10 = 25
  average return   25 / 4             = 6.25%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#average_return?returns=12%20-5%208%2010)

## yearly_return

**Which return a year gives the same growth as all periods together?** It gives the return in percent a year.

| Input | |
|---|---|
| `returns` | The returns in percent, one for each period, in order |
| `a_year` | How many of the periods are in a year, such as 12 for months or 252 for trading days |

```sh
blood-finance yearly_return --returns '2 -1 3 1' --a_year 12
```

```
Return a year from 4 returns, 12 a year

  growth in all   1.02 x 0.99 x 1.03 x 1.01     = 1.05049494
  yearly return   (1.05049494^(12/4) - 1) x 100 = 15.926279%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#yearly_return?returns=2%20-1%203%201&a_year=12)

## volatility

**How much do the returns jump around?** It gives the volatility in percent a year. Also known as `stdev`.

| Input | |
|---|---|
| `returns` | The returns in percent, one for each period, in order |
| `a_year` | How many of the periods are in a year, such as 12 for months or 252 for trading days |
| `spread` | Are the returns a part of more returns, or all there are?. `sample` (a part of more returns, divided by n - 1), `population` (all there are, divided by n) |

```sh
blood-finance volatility --returns '2 -1 3 1 -2' --a_year 12 --spread sample
```

```
Volatility of 5 returns, 12 a year, of a sample

  average               (2 + (-1) + 3 + 1 + (-2)) / 5    = 0.6%
  return 1              (2 - 0.6)^2                      = 1.96
  return 2              (-1 - 0.6)^2                     = 2.56
  return 3              (3 - 0.6)^2                      = 5.76
  return 4              (1 - 0.6)^2                      = 0.16
  return 5              (-2 - 0.6)^2                     = 6.76
  sum of squares        1.96 + 2.56 + 5.76 + 0.16 + 6.76 = 17.2
  variance              17.2 / 4                         = 4.3
  volatility a period   4.3^(1/2)                        = 2.073644135333%
  volatility a year     2.073644135333 x 12^(1/2)        = 7.183314%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#volatility?returns=2%20-1%203%201%20-2&a_year=12&spread=sample)

## tracking_error

**How far do the returns move away from a benchmark?** It gives the tracking error in percent a year.

| Input | |
|---|---|
| `returns` | The returns in percent, one for each period, in order |
| `benchmark` | The returns of the benchmark for the same periods |
| `a_year` | How many of the periods are in a year, such as 12 for months or 252 for trading days |
| `spread` | Are the returns a part of more returns, or all there are?. `sample` (a part of more returns, divided by n - 1), `population` (all there are, divided by n) |

```sh
blood-finance tracking_error --returns '2 -1 3 1 -2' --benchmark '1 -1 2 2 -1' --a_year 12 --spread sample
```

```
Tracking error of 5 returns against a benchmark, 12 a year, of a sample

  average difference    (1 + 0 + 1 + (-1) + (-1)) / 5 = 0%
  difference 1          (2 - 1 - 0)^2                 = 1
  difference 2          (-1 - (-1) - 0)^2             = 0
  difference 3          (3 - 2 - 0)^2                 = 1
  difference 4          (1 - 2 - 0)^2                 = 1
  difference 5          (-2 - (-1) - 0)^2             = 1
  sum of squares        1 + 0 + 1 + 1 + 1             = 4
  variance              4 / 4                         = 1
  volatility a period   1^(1/2)                       = 1%
  volatility a year     1 x 12^(1/2)                  = 3.464102%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#tracking_error?returns=2%20-1%203%201%20-2&benchmark=1%20-1%202%202%20-1&a_year=12&spread=sample)

## downside_risk

**How large is the risk of falling below a target?** It gives the downside risk in percent a year.

| Input | |
|---|---|
| `returns` | The returns in percent, one for each period, in order |
| `a_year` | How many of the periods are in a year, such as 12 for months or 252 for trading days |
| `target` | Returns below this count, in percent a period. Left out: `0` |

```sh
blood-finance downside_risk --returns '2 -1 3 1 -2' --a_year 12
```

```
Downside risk of 5 returns below 0% a period, 12 a year

  return 2            (-1 - 0)^2    = 1
  return 5            (-2 - 0)^2    = 4
  sum of squares      1 + 4         = 5
  downside a period   (5 / 5)^(1/2) = 1%
  downside a year     1 x 12^(1/2)  = 3.464102%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#downside_risk?returns=2%20-1%203%201%20-2&a_year=12)

## sharpe

**Was the return worth the risk (Sharpe ratio)?** It gives the Sharpe ratio.

| Input | |
|---|---|
| `returns` | The returns in percent, one for each period, in order |
| `risk_free` | The return without risk in percent a year |
| `a_year` | How many of the periods are in a year, such as 12 for months or 252 for trading days |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `spread` | Are the returns a part of more returns, or all there are?. `sample` (a part of more returns, divided by n - 1), `population` (all there are, divided by n) |

```sh
blood-finance sharpe --returns '2 -1 3 1 -2 4' --risk_free 6 --a_year 12 --split divided --spread sample
```

```
Sharpe ratio of 6 returns, 12 a year, of a sample, 6% a year without risk

  average                  (2 + (-1) + 3 + 1 + (-2) + 4) / 6                  = 1.1666666666666667%
  without risk             6 / 12                                             = 0.5%
  more than without risk   1.1666666666666667 - 0.5                           = 0.6666666666666667%
  volatility a period      (26.833333333333 / 5)^(1/2)                        = 2.3166067138525405%
                           26.833333333333 is the sum of the squared differences from the average
  Sharpe ratio             0.6666666666666667 / 2.3166067138525405 x 12^(1/2) = 0.99689
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#sharpe?returns=2%20-1%203%201%20-2%204&risk_free=6&a_year=12&split=divided&spread=sample)

## sortino

**Was the return worth the risk of losses (Sortino ratio)?** It gives the Sortino ratio.

| Input | |
|---|---|
| `returns` | The returns in percent, one for each period, in order |
| `risk_free` | The return without risk in percent a year |
| `a_year` | How many of the periods are in a year, such as 12 for months or 252 for trading days |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |

```sh
blood-finance sortino --returns '2 -1 3 1 -2 4' --risk_free 6 --a_year 12 --split divided
```

```
Sortino ratio of 6 returns, 12 a year, 6% a year without risk

  average                  (2 + (-1) + 3 + 1 + (-2) + 4) / 6                  = 1.1666666666666667%
  without risk             6 / 12                                             = 0.5%
  more than without risk   1.1666666666666667 - 0.5                           = 0.6666666666666667%
  downside a period        (8.5 / 6)^(1/2)                                    = 1.1902380714238083%
                           8.5 is the sum of the squared differences of the returns below the return without risk
  Sortino ratio            0.6666666666666667 / 1.1902380714238083 x 12^(1/2) = 1.940285
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#sortino?returns=2%20-1%203%201%20-2%204&risk_free=6&a_year=12&split=divided)

## correlation

**Do two lists of returns move together?** It gives the correlation, from -1 to 1. Also known as `correl`.

| Input | |
|---|---|
| `a` | The first returns |
| `b` | The second returns, for the same periods |

```sh
blood-finance correlation --a '2 -1 3 1 -2' --b '1 -1 2 2 -1'
```

```
Correlation of two lists of 5 returns

  average of the first    (2 + (-1) + 3 + 1 + (-2)) / 5                                         = 0.6%
  average of the second   (1 + (-1) + 2 + 2 + (-1)) / 5                                         = 0.6%
  together                (2 - 0.6) x (1 - 0.6) + (-1 - 0.6) x (-1 - 0.6) + (3 - 0.6) x (2 - 0.6) + (1 - 0.6) x (2 - 0.6) + (-2 - 0.6) x (-1 - 0.6)
                                                                                                = 11.2
  first alone             (2 - 0.6)^2 + (-1 - 0.6)^2 + (3 - 0.6)^2 + (1 - 0.6)^2 + (-2 - 0.6)^2 = 17.2
  second alone            (1 - 0.6)^2 + (-1 - 0.6)^2 + (2 - 0.6)^2 + (2 - 0.6)^2 + (-1 - 0.6)^2 = 9.2
  correlation             11.2 / (17.2^(1/2) x 9.2^(1/2))                                       = 0.890348
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#correlation?a=2%20-1%203%201%20-2&b=1%20-1%202%202%20-1)

## market_risk

**How did the returns move with the market (beta and alpha)?** It gives the beta. Also known as `beta`.

| Input | |
|---|---|
| `returns` | The returns in percent, one for each period, in order |
| `market` | The returns of the market in percent, for the same periods |
| `risk_free` | The return without risk in percent a year |
| `a_year` | How many of the periods are in a year, such as 12 for months or 252 for trading days |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |

```sh
blood-finance market_risk --returns '2 -1 3 1 -2' --market '1 -1 2 2 -1' --risk_free 6 --a_year 12 --split divided
```

```
Risk against the market from 5 returns, 12 a year, 6% a year without risk

  average of the returns    (2 + (-1) + 3 + 1 + (-2)) / 5                                         = 0.6%
  average of the market     (1 + (-1) + 2 + 2 + (-1)) / 5                                         = 0.6%
  together                  (2 - 0.6) x (1 - 0.6) + (-1 - 0.6) x (-1 - 0.6) + (3 - 0.6) x (2 - 0.6) + (1 - 0.6) x (2 - 0.6) + (-2 - 0.6) x (-1 - 0.6)
                                                                                                  = 11.2
  market alone              (1 - 0.6)^2 + (-1 - 0.6)^2 + (2 - 0.6)^2 + (2 - 0.6)^2 + (-1 - 0.6)^2 = 9.2
  beta                      11.2 / 9.2                                                            = 1.21739130434782609
  without risk              6 / 12                                                                = 0.5%
  alpha a period            0.6 - (0.5 + 1.21739130434782609 x (0.6 - 0.5))                       = -0.021739130434782609%
  alpha a year              -0.021739130434782609 x 12                                            = -0.26087%
  correlation               11.2 / (17.2^(1/2) x 9.2^(1/2))                                       = 0.89034820104845067
                            17.2 is the sum of squares of the returns
  explained by the market   0.89034820104845067^2 x 100                                           = 79.271992%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#market_risk?returns=2%20-1%203%201%20-2&market=1%20-1%202%202%20-1&risk_free=6&a_year=12&split=divided)

## time_weighted

**What did the money grow by, whatever was paid in or taken out?** It gives the time-weighted return in percent. Also known as `twr`.

| Input | |
|---|---|
| `stretches` | The stretches between two payments in or out |
| in each row: `start` | The value at the start, after any money came in or went out |
| in each row: `end` | The value right before the next time |

```sh
blood-finance time_weighted --stretches '100000=110000;160000=152000'
```

```
Time-weighted return over 2 stretches

  stretch 1              1,10,000 / 1,00,000    = 1.1
  stretch 2              1,52,000 / 1,60,000    = 0.95
  time-weighted return   (1.1 x 0.95 - 1) x 100 = 4.5%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#time_weighted?stretches=100000%3D110000%3B160000%3D152000)

## drawdown

**How deep did it fall from a high to a later low?** It gives the deepest fall in percent. Also known as `mdd`.

| Input | |
|---|---|
| `values` | The values in the order of time |

```sh
blood-finance drawdown --values '100 120 90 105 130 125'
```

```
Deepest fall in 6 values

  highest before   number 2 of 6          = 120
  lowest after     number 3 of 6          = 90
  drawdown         (120 - 90) / 120 x 100 = 25%
                   back at the peak at number 5
  to get back      (120 / 90 - 1) x 100   = 33.333333%
                   how far it must rise from the low
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#drawdown?values=100%20120%2090%20105%20130%20125)

## portfolio

**What do my holdings bring together, and how much do they move?** It gives the volatility of the whole in percent a year.

| Input | |
|---|---|
| `holdings` | What is held |
| in each row: `name` | The holding |
| in each row: `amount` | What it is worth |
| in each row: `percent` | Its expected return in percent a year |
| in each row: `volatility` | Its volatility in percent a year |
| `correlations` | How each holding moves with each other one: a row for each holding with blanks between the numbers, and ; between the rows, such as 1 0.2;0.2 1 |

```sh
blood-finance portfolio --holdings 'Shares=600000=12=18;Bonds=400000=7=5' --correlations '1 0.2;0.2 1'
```

```
Portfolio of 2 holdings

  all holdings         6,00,000 + 4,00,000                          = 10,00,000
  weight of Shares     6,00,000 / 10,00,000 x 100                   = 60%
  weight of Bonds      4,00,000 / 10,00,000 x 100                   = 40%
  expected return      60 x 12 / 100 + 40 x 7 / 100                 = 10%
  variance             every pair of holdings, with its correlation = 129.28
  volatility           129.28^(1/2)                                 = 11.370136322842%
  without spreading    60 x 18 / 100 + 40 x 5 / 100                 = 12.8%
                       the volatility if all holdings moved as one
  saved by spreading   12.8 - 11.370136322842                       = 1.429864%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#portfolio?holdings=Shares%3D600000%3D12%3D18%3BBonds%3D400000%3D7%3D5&correlations=1%200.2%3B0.2%201)

## least_risk

**Which mix of two holdings moves least?** It gives the share of the first holding in percent.

| Input | |
|---|---|
| `volatility_a` | The volatility of the first in percent |
| `volatility_b` | The volatility of the second in percent |
| `correlation` | How they move together, from -1 to 1 |

```sh
blood-finance least_risk --volatility_a 18 --volatility_b 5 --correlation 0.2
```

```
Lowest risk of two holdings: volatility 18% and 5%, correlation 0.2

  top                  5^2 - 0.2 x 18 x 5            = 7
  bottom               18^2 + 5^2 - 2 x 0.2 x 18 x 5 = 313
  share of the first   7 / 313 x 100                 = 2.23642172524%
  volatility then      ((2.23642172524 x 18)^2 + ((100 - 2.23642172524) x 5)^2 + 2 x 2.23642172524 x (100 - 2.23642172524) x 0.2 x 18 x 5)^(1/2) / 100
                                                     = 4.98432%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#least_risk?volatility_a=18&volatility_b=5&correlation=0.2)

## concentration

**To how many holdings of equal size does my portfolio compare?** It gives that number of holdings.

| Input | |
|---|---|
| `amounts` | What each holding is worth |

```sh
blood-finance concentration --amounts '500000 200000 200000 100000'
```

```
Concentration of 4 holdings

  all holdings     5,00,000 + 2,00,000 + 2,00,000 + 1,00,000         = 10,00,000
  sum of squares   5,00,000^2 + 2,00,000^2 + 2,00,000^2 + 1,00,000^2 = 3,40,00,00,00,000
  equal holdings   10,00,000^2 / 3,40,00,00,00,000                   = 2.941176
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#concentration?amounts=500000%20200000%20200000%20100000)

## rebalance

**What must I buy or sell to get back to my plan?** It gives no single value; the trades.

| Input | |
|---|---|
| `holdings` | What is held |
| in each row: `name` | The holding |
| in each row: `amount` | What it is worth now |
| in each row: `target` | Its share in your plan, in percent |
| `new_money` | Money paid in, or below 0 taken out. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance rebalance --holdings 'Shares=700000=60;Bonds=300000=40'
```

```
  name        now        wanted         trade
Shares   7,00,000   6,00,000.00  -1,00,000.00
 Bonds   3,00,000   4,00,000.00   1,00,000.00

   all  10,00,000  10,00,000.00          0.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rebalance?holdings=Shares%3D700000%3D60%3BBonds%3D300000%3D40)
