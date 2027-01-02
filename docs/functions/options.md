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
