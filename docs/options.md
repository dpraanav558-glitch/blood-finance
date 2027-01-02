# Options

Part of version 0.6: what an option costs, how its price moves, which volatility a price expects, and what using it early is worth. Everything else is in [the guide](guide.md).

An option is the right, and not the duty, to buy a share (a **call**) or to sell it (a **put**) at an agreed price, the **strike**, on or until a last day. Whoever buys it pays a price today, and can lose that price at most.

These functions follow the four rules of the library: rates are in percent, rounding is your choice, a result that would mislead is refused, and every result shows its steps.

A contract says the kind, the price of the share today (`spot`), the strike and the years until the last day. The market says three things, all in percent a year: the interest, the dividend and the **volatility**, which is how strongly the share price moves.

The interest and the dividend are **continuous** rates: money grows by e^(rate x years). If your rate is a rate a year, `continuous_rate` turns it into one: 6% a year is 5.826891% continuous.

## The price of a call

The right to buy at 95, in half a year, a share that stands at 100 today:

```blood
let call: finance.Contract = finance.Contract { kind: .Call, spot: n("100")?, strike: n("95")?, years: n("0.5")? }
let market: finance.Market = finance.Market { percent: n("5")?, dividend: n("0")?, volatility: n("20")? }
finance.option_price(call, market, finance.paise())?.text(.Indian)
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

This is the formula of Black, Scholes and Merton. `N(x)` is the part of the normal distribution below `x`, a number from 0 to 1. The option can only be used on the last day.

## The volatility that a price expects

Somebody asks 11 for the same call. A higher price means that a wilder share is expected. This is often called implied volatility:

```blood
finance.implied_volatility(call, n("11")?, n("5")?, n("0")?)?.text(.Indian)
```

```
Volatility that a price of 11 expects for a call at 95 on a share at 100, 0.5 years, 5% interest, 0% dividend

  lowest price    100 - 95 x e^(-(5 / 100) x 0.5) = 7.3455583573083965
                  what it is worth even when the share does not move
  highest price   100                             = 100
                  what it can never be worth more than
  volatility      found by halving                = 24.68506087%
                  a year: the price grows with the volatility, and here it gives 11
  ...
```

The last line, left out here, puts 24.68506087% back into the formula of the price and gets 11.

## A put that can be used early

Some options can be used on any day until the last one (often called American). There is no short formula for them. A tree of steps works: in each step the share goes up or down, and the price is worked out backwards from the last day. This is the tree of Cox, Ross and Rubinstein.

```blood
let put: finance.Contract = finance.Contract { kind: .Put, spot: n("100")?, strike: n("110")?, years: n("1")? }
finance.option_tree(put, market, true, 100, finance.paise())?.text(.Indian)
```

```
Tree of 100 steps for a put at 110 on a share at 100, 1 year, 5% interest, 0% dividend, 20% volatility, can be used on any step

  one step                  1 / 100                                            = 0.01
                            in years
  up                        e^(20 / 100 x 0.01^(1/2))                          = 1.02020134002675581016
                            what the share is multiplied with when it goes up
  down                      1 / 1.02020134002675581016                         = 0.98019867330675530222
  chance of up              (e^((5 / 100 - 0 / 100) x 0.01) - 0.98019867330675530222) / (1.02020134002675581016 - 0.98019867330675530222)
                                                                               = 0.5075024586780943
                            the chance with which the share grows with the interest, less the dividend
  worth of 1 a step later   e^(-(5 / 100) x 0.01)                              = 0.9995001249791693
  price                     back through the tree from the last day, 100 steps = 11.9812
                            waiting is worth at least as much as using it at once
  rounded                   to 2 places, half up                               = 11.98
```

- `true`: the option can be used after every step. `false`: only on the last day, and then the tree comes close to the formula.
- `100` is the number of steps, from 1 to 500. More steps come closer, and the price still moves a little with their number. With 500 steps this put is 11.97.

## All functions

| Function | What it answers |
|---|---|
| `option_price` | What does an option cost that can only be used on the last day? |
| `option_risks` | How does that price move with the share (delta, gamma), the volatility (vega), a day that passes (theta) and the interest (rho)? |
| `implied_volatility` | Which volatility does a price expect? |
| `parity` | Do the prices of a call and a put with the same strike and last day fit together? |
| `option_tree` | What does an option cost by a tree of steps, also when it can be used early? |
| `at_the_end` | What is won or lost when the share ends at a certain price, and where is the break-even? |
| `continuous_rate` | Which continuous rate gives the same growth as a rate a year? |
| `exp` | e to a power |
| `ln` | The natural logarithm |
| `normal` | The part of the normal distribution below a number |

A `Decimal` has no `exp`, `ln` or normal distribution of its own. The last three are worked out in this library, without floating point.

## What it does not do

- The formula assumes that the volatility stays the same until the last day, that the price never jumps, and that trading costs nothing. Real markets do none of this for certain.
- One volatility for every strike is a simplification. In real markets, options on the same share with other strikes often ask for another one.
- The volatility of the future is not known to anybody. The price is only as good as the number that you put in.
- Dividends come as one rate that runs all the time. A dividend that is paid on one day is not modelled.
- `parity` is for options that can only be used on the last day. It leaves out costs of trading and of borrowing.
- The tree has 500 steps at most. A call with a very high volatility can reach share prices that do not fit into 28 digits, and then it is refused.
- A price that is next to nothing is given as 0: less than a millionth of a millionth of a millionth of the share or the strike. The same is done with very small risks.
- It does not fetch prices or rates.
- It is not advice to buy or to sell anything. Selling options can lose far more than was received for them.
