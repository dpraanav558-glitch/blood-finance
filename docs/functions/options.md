# Options

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## option_price

**What is an option worth (Black-Scholes-Merton)?** It gives the price of an option that can be used on the last day only.

| Input | |
|---|---|
| `kind` | What the option is. `call` (the right to buy at the strike), `put` (the right to sell at the strike) |
| `spot` | The price of the share today |
| `strike` | The price at which the option lets you buy or sell |
| `years` | The years until the last day, such as 0.5 |
| `percent` | The interest rate in percent a year |
| `volatility` | The volatility of the share in percent a year |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |
| `dividend` | The dividend yield of the share in percent a year. Left out: `0` |

```sh
blood-finance option_price --kind call --spot 100 --strike 95 --years 0.5 --percent 5 --volatility 20
```

```
Price of a call at 95 on a share at 100, 0.5 years, 5% interest, 0% dividend, 20% volatility

  d1                 (ln(100 / 95) + (5 / 100 - 0 / 100 + (20 / 100)^2 / 2) x 0.5) / (20 / 100 x 0.5^(1/2))
                                                                                            = 0.6101857363236402
  d2                 0.6101857363236402 - 20 / 100 x 0.5^(1/2)                              = 0.4687643800863307
  N(d1)              N(0.6101857363236402)                                                  = 0.729130611328804
  N(d2)              N(0.4687643800863307)                                                  = 0.6803809684113933
  worth of 1 later   e^(-(5 / 100) x 0.5)                                                   = 0.9753099120283327
                     what 1 that is paid on the last day is worth today
  price              100 x 0.729130611328804 - 95 x 0.9753099120283327 x 0.6803809684113933 = 9.8727
  rounded            to 2 places, half up                                                   = 9.87
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#option_price?kind=call&spot=100&strike=95&years=0.5&percent=5&volatility=20)

## option_risks

**How does an option price move (delta, gamma, vega, theta, rho)?** It gives the delta; the text has all five.

| Input | |
|---|---|
| `kind` | What the option is. `call` (the right to buy at the strike), `put` (the right to sell at the strike) |
| `spot` | The price of the share today |
| `strike` | The price at which the option lets you buy or sell |
| `years` | The years until the last day, such as 0.5 |
| `percent` | The interest rate in percent a year |
| `volatility` | The volatility of the share in percent a year |
| `dividend` | The dividend yield of the share in percent a year. Left out: `0` |

```sh
blood-finance option_risks --kind call --spot 100 --strike 95 --years 0.5 --percent 5 --volatility 20
```

```
Risks of a call at 95 on a share at 100, 0.5 years, 5% interest, 0% dividend, 20% volatility

  d1                 (ln(100 / 95) + (5 / 100 - 0 / 100 + (20 / 100)^2 / 2) x 0.5) / (20 / 100 x 0.5^(1/2))
                                                                                   = 0.61018573632364025
  d2                 0.61018573632364025 - 20 / 100 x 0.5^(1/2)                    = 0.46876438008633075
  N(d1)              N(0.61018573632364025)                                        = 0.72913061132880401
  N(d2)              N(0.46876438008633075)                                        = 0.68038096841139327
  height at d1       e^(-(0.61018573632364025)^2 / 2) / 6.283185307179586477^(1/2) = 0.33117715026026154
                     how high the normal curve is there
  worth of 1 later   e^(-(5 / 100) x 0.5)                                          = 0.97530991202833267
                     what 1 that is paid on the last day is worth today
  delta              0.72913061132880401                                           = 0.729131
                     what the price changes by when the share rises by 1
  gamma              0.33117715026026154 / (100 x 20 / 100 x 0.5^(1/2))            = 0.023418
                     what the delta changes by when the share rises by 1
  vega               100 x 0.33117715026026154 x 0.5^(1/2) / 100                   = 0.234178
                     what the price changes by when the volatility rises by 1 percentage point
  theta a day        (-(100 x 0.33117715026026154 x 20 / 100 / (2 x 0.5^(1/2))) - 5 / 100 x 95 x 0.97530991202833267 x 0.68038096841139327) / 365
                                                                                   = -0.021467
                     what the price changes by when one day passes
  rho                95 x 0.5 x 0.97530991202833267 x 0.68038096841139327 / 100    = 0.315202
                     what the price changes by when the interest rises by 1 percentage point
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#option_risks?kind=call&spot=100&strike=95&years=0.5&percent=5&volatility=20)

## option_tree

**What is an option worth by a tree, also when it can be used early?** It gives the price of the option.

| Input | |
|---|---|
| `kind` | What the option is. `call` (the right to buy at the strike), `put` (the right to sell at the strike) |
| `spot` | The price of the share today |
| `strike` | The price at which the option lets you buy or sell |
| `years` | The years until the last day, such as 0.5 |
| `percent` | The interest rate in percent a year |
| `volatility` | The volatility of the share in percent a year |
| `early` | Can it be used on any day before the last one (often called American)? |
| `count` | The number of steps of the tree |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |
| `dividend` | The dividend yield of the share in percent a year. Left out: `0` |

```sh
blood-finance option_tree --kind put --spot 100 --strike 105 --years 1 --percent 5 --volatility 20 --early yes --count 50
```

```
Tree of 50 steps for a put at 105 on a share at 100, 1 year, 5% interest, 0% dividend, 20% volatility, can be used on any step

  one step                  1 / 50                                            = 0.02
                            in years
  up                        e^(20 / 100 x 0.02^(1/2))                         = 1.02868806930185833717
                            what the share is multiplied with when it goes up
  down                      1 / 1.02868806930185833717                        = 0.9721119840328972387
  chance of up              (e^((5 / 100 - 0 / 100) x 0.02) - 0.9721119840328972387) / (1.02868806930185833717 - 0.9721119840328972387)
                                                                              = 0.5106135568849615
                            the chance with which the share grows with the interest, less the dividend
  worth of 1 a step later   e^(-(5 / 100) x 0.02)                             = 0.999000499833375
  price                     back through the tree from the last day, 50 steps = 8.7357
                            waiting is worth at least as much as using it at once
  rounded                   to 2 places, half up                              = 8.74
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#option_tree?kind=put&spot=100&strike=105&years=1&percent=5&volatility=20&early=yes&count=50)

## implied_volatility

**Which volatility does an option price stand for?** It gives the volatility in percent a year.

| Input | |
|---|---|
| `kind` | What the option is. `call` (the right to buy at the strike), `put` (the right to sell at the strike) |
| `spot` | The price of the share today |
| `strike` | The price at which the option lets you buy or sell |
| `years` | The years until the last day, such as 0.5 |
| `price` | The price of the option |
| `percent` | The interest rate in percent a year |
| `dividend` | The dividend yield of the share in percent a year. Left out: `0` |

```sh
blood-finance implied_volatility --kind call --spot 100 --strike 95 --years 0.5 --price 9.87 --percent 5
```

```
Volatility that a price of 9.87 expects for a call at 95 on a share at 100, 0.5 years, 5% interest, 0% dividend

  lowest price    100 - 95 x e^(-(5 / 100) x 0.5) = 7.3455583573083965
                  what it is worth even when the share does not move
  highest price   100                             = 100
                  what it can never be worth more than
  volatility      found by halving                = 19.98828825%
                  a year: the price grows with the volatility, and here it gives 9.87
  check           100 x N((ln(100 / 95) + (5 / 100 - 0 / 100 + (19.98828825 / 100)^2 / 2) x 0.5) / (19.98828825 / 100 x 0.5^(1/2))) - 95 x e^(-(5 / 100) x 0.5) x N((ln(100 / 95) + (5 / 100 - 0 / 100 + (19.98828825 / 100)^2 / 2) x 0.5) / (19.98828825 / 100 x 0.5^(1/2)) - 19.98828825 / 100 x 0.5^(1/2))
                                                  = 9.87
                  the price at the printed volatility
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#implied_volatility?kind=call&spot=100&strike=95&years=0.5&price=9.87&percent=5)

## parity

**Do a call price and a put price fit each other (put-call parity)?** It gives the gap; above 0 the call is too dear next to the put.

| Input | |
|---|---|
| `call` | The price of the call |
| `put_price` | The price of the put with the same strike and last day |
| `spot` | The price of the share today |
| `strike` | The price at which the option lets you buy or sell |
| `years` | The years until the last day, such as 0.5 |
| `percent` | The interest rate in percent a year |
| `dividend` | The dividend yield of the share in percent a year. Left out: `0` |

```sh
blood-finance parity --call 9.87 --put_price 2.52 --spot 100 --strike 95 --years 0.5 --percent 5
```

```
Do a call at 9.87 and a put at 2.52 fit? Strike 95, share 100, 0.5 years, 5% interest, 0% dividend

  call less put       9.87 - 2.52                     = 7.35
  share less strike   100 - 95 x e^(-(5 / 100) x 0.5) = 7.3455583573083965
                      both as they are worth today
  gap                 7.35 - 7.3455583573083965       = 0.004442
                      above 0, so the call is too dear against the put
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#parity?call=9.87&put_price=2.52&spot=100&strike=95&years=0.5&percent=5)

## at_the_end

**What is the profit of a bought option when the share ends at this price?** It gives the profit for one share.

| Input | |
|---|---|
| `kind` | What the option is. `call` (the right to buy at the strike), `put` (the right to sell at the strike) |
| `strike` | The price at which the option lets you buy or sell |
| `paid` | What the option cost |
| `later` | The price of the share at the end |

```sh
blood-finance at_the_end --kind call --strike 95 --paid 9.87 --later 120
```

```
A call at 95 bought for 9.87, when the share ends at 120

  worth on the last day   120 - 95  = 25
  profit                  25 - 9.87 = 15.13
  break-even              95 + 9.87 = 104.87
                          where the share must end so that nothing is won or lost
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#at_the_end?kind=call&strike=95&paid=9.87&later=120)

## continuous_rate

**Which continuous rate gives the same growth as a yearly rate?** It gives the continuous rate in percent a year.

| Input | |
|---|---|
| `percent` | The yearly rate in percent |

```sh
blood-finance continuous_rate --percent 5
```

```
Continuous rate that gives the same as 5% a year

  growth            1 + 5 / 100    = 1.05
  continuous rate   ln(1.05) x 100 = 4.879016%
                    a year; money that grows by e^(rate x years) with it grows as much
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#continuous_rate?percent=5)

## currency_option

**What is an option on a foreign currency worth?** It gives the price in the own currency of an option that can be used on the last day only, for amount units of the foreign currency, rounded (Garman and Kohlhagen). It is option_price with foreign_percent in the place of the dividend: S x e^(-f x T) x N(d1) - K x e^(-r x T) x N(d2) for a call and K x e^(-r x T) x N(-d2) - S x e^(-f x T) x N(-d1) for a put, d1 = (ln(S / K) + (r - f + s^2 / 2) x T) / (s x T^(1/2)), d2 = d1 - s x T^(1/2). Both rates are continuous, e^(rate x years); continuous_rate makes one from a yearly rate. Only the price for the whole amount is rounded. Also known as `garman_kohlhagen`.

| Input | |
|---|---|
| `kind` | What the option is. `call` (the right to buy the foreign currency at the strike), `put` (the right to sell it at the strike) |
| `spot` | The price of one unit of the foreign currency today, in the own currency |
| `strike` | The price at which the option lets you buy or sell one unit |
| `years` | The years until the last day, such as 0.5 |
| `percent` | The interest rate of the own currency in percent a year, continuous |
| `foreign_percent` | The interest rate of the foreign currency in percent a year, continuous |
| `volatility` | The volatility of the exchange rate in percent a year |
| `amount` | How many units of the foreign currency it is for, above 0. Left out: `1` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance currency_option --kind call --spot 85 --strike 87 --years 0.5 --percent 6.5 --foreign_percent 4.5 --volatility 8 --amount 100000
```

```
Price of a call at 87 on 1,00,000 of a foreign currency at 85, 0.5 years, 6.5% own and 4.5% foreign interest, 8% volatility

  d1                              (ln(85 / 87) + (6.5 / 100 - 4.5 / 100 + (8 / 100)^2 / 2) x 0.5) / (8 / 100 x 0.5^(1/2))
                                                                                      = -0.206066157092756921439199
  d2                              (-0.206066157092756921439199) - 8 / 100 x 0.5^(1/2) = -0.262634699587680723391267
  N(d1)                           N(-0.206066157092756921439199)                      = 0.418369617071698068468375
  N(d2)                           N(-0.262634699587680723391267)                      = 0.39641607612588581656889
  worth of 1 foreign unit later   e^(-(4.5 / 100) x 0.5)                              = 0.977751237193336363928604
                                  the holder of an option gets no foreign interest
  worth of 1 later                e^(-(6.5 / 100) x 0.5)                              = 0.968022449831306047067951
                                  what 1 that is paid on the last day is worth today
  price for one                   85 x 0.977751237193336363928604 x 0.418369617071698068468375 - 87 x 0.968022449831306047067951 x 0.39641607612588581656889
                                                                                      = 1.384869387897454
  price                           1,00,000 x 1.384869387897454                        = 1,38,486.9388
  rounded                         to 2 places, half up                                = 1,38,486.94
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#currency_option?kind=call&spot=85&strike=87&years=0.5&percent=6.5&foreign_percent=4.5&volatility=8&amount=100000)

## forward_price

**At which price is a later sale fair today (forward and futures price)?** It gives the forward price, rounded: (spot - the worth today of all incomes) x growth / growth of the income rate. The growth is (1 + percent / 100 / n)^(n x years), where n is how often interest is added in a year, or e^(percent / 100 x years) with continuous, and the growth of the income rate is the same with income_percent. Each income is divided by the growth until its own time. The working has "worth of the incomes", "growth" and "forward price". No one earns without risk at this price; a real futures price can differ a little, because gains and losses are paid every day.

| Input | |
|---|---|
| `spot` | The price today, above 0 |
| `percent` | The interest rate in percent a year |
| `years` | The years until the sale, such as 0.25; above 0 and 100 at most |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `income_percent` | What the thing earns in percent a year, in the same compounding: the dividend yield of shares, or the foreign rate for a currency; below 0 for storage in percent. Left out: `0` |
| `incomes` | Amounts that the owner gets before the sale, such as dividends and coupons; 200 at most. May be left out |
| in each row: `years` | After how many years, 0 or more and not after the sale |
| in each row: `amount` | How much it is; below 0 for a cost such as storage |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance forward_price --spot 1000 --percent 7 --years 0.5 --compounding continuous --incomes 0.25=15
```

```
Fair price of a sale in 0.5 years, at 1,000 today and 7% interest

  income after 0.25 years   15 / e^(7 / 100 x 0.25)                       = 14.739783534976
  worth of the incomes      the only one                                  = 14.739783534976
  growth                    e^(7 / 100 x 0.5)                             = 1.0356197087996233
                            interest added all the time
  forward price             (1,000 - 14.739783534976) x e^(7 / 100 x 0.5) = 1,020.3549
  rounded                   to 2 places, half up                          = 1,020.35
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#forward_price?spot=1000&percent=7&years=0.5&compounding=continuous&incomes=0.25%3D15)

## protective_put

**What do I win or lose with a share that is protected by a put?** It gives the profit on the last day for all shares; below 0 it is a loss: ((later - spot) + (the larger one of strike - later and 0) - paid) x shares. The working has "share", "put" and "profit for one", and "worst result" ((strike - spot - paid) x shares, when the share ends at the strike or below) and "break-even" (spot + paid when that is at the strike or above; when it lies below the strike there is none, because no loss is possible). Nothing is rounded, and no interest is counted.

| Input | |
|---|---|
| `spot` | What the share cost, above 0 |
| `strike` | The price at which the option lets you buy or sell |
| `paid` | What the put for one share cost, 0 or more |
| `later` | The price of the share on the last day, 0 or more |
| `shares` | How many shares and as many puts, above 0. Left out: `1` |

```sh
blood-finance protective_put --spot 100 --strike 95 --paid 2.5 --later 80 --shares 200
```

```
A share bought at 100 with a put at 95, when it ends at 80

  share            80 - 100               = -20
  put              95 - 80                = 15
  profit for one   (-20) + 15 - 2.5       = -7.5
  worst result     (95 - 100 - 2.5) x 200 = -1,500
                   when the share ends at the strike or below
  break-even       100 + 2.5              = 102.5
                   where the share must end so that nothing is won or lost
  profit           (-7.5) x 200           = -1,500
                   below 0, so this is a loss
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#protective_put?spot=100&strike=95&paid=2.5&later=80&shares=200)

## collar

**What do I win or lose with a share, a bought put and a sold call (collar)?** It gives the profit on the last day for all shares; below 0 it is a loss: ((later - spot) + (the larger one of put_strike - later and 0) - (the larger one of later - call_strike and 0) - put_paid + call_got) x shares. The working has "share" (later - spot), "put" (what it is worth then, 0 or more), "call" (what it is worth to its buyer then, 0 or more, so it is taken away from the profit), "cost of the options" (put_paid - call_got; below 0 money was left) and "profit for one", and "worst result" ((put_strike - spot - cost of the options) x shares) and "best result" ((call_strike - spot - cost of the options) x shares). Nothing is rounded, and no interest is counted.

| Input | |
|---|---|
| `spot` | What the share cost, above 0 |
| `put_strike` | The strike of the put that is bought, above 0 |
| `put_paid` | What the put for one share cost, 0 or more |
| `call_strike` | The strike of the call that is sold, not below put_strike |
| `call_got` | What was paid to you for the call on one share, 0 or more |
| `later` | The price of the share on the last day, 0 or more |
| `shares` | How many shares, puts and calls, above 0. Left out: `1` |

```sh
blood-finance collar --spot 100 --put_strike 95 --put_paid 2.5 --call_strike 110 --call_got 2 --later 120 --shares 200
```

```
A share bought at 100 with a put at 95 and a sold call at 110, when it ends at 120

  share                 120 - 100               = 20
  put                   0                       = 0
                        nobody uses it on the last day
  call                  120 - 110               = 10
                        the buyer of the call gets this
  cost of the options   2.5 - 2                 = 0.5
  profit for one        20 + 0 - 10 - 0.5       = 9.5
  worst result          (95 - 100 - 0.5) x 200  = -1,100
                        when the share ends at the strike of the put or below
  best result           (110 - 100 - 0.5) x 200 = 1,900
                        when it ends at the strike of the call or above
  profit                9.5 x 200               = 1,900
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#collar?spot=100&put_strike=95&put_paid=2.5&call_strike=110&call_got=2&later=120&shares=200)
