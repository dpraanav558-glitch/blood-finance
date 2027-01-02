# Risk and portfolios

Part of version 0.5: how much returns move, how deep a fall went, what holdings do together, and what to trade to get back to a plan. Everything else is in [the guide](guide.md).

A higher return often comes with wilder ups and downs. These functions put numbers on both. They follow the four rules of the library: rates are in percent, rounding is your choice, a result that would mislead is refused, and every result shows its steps.

Returns are a list of percentages, one for each period. You also say how many periods a year has: 12 for months, 52 for weeks, 252 for trading days.

## Return for the risk

The Sharpe ratio asks: how much did it bring beyond a return without risk, for each part of its ups and downs? Here are six months against 6% a year without risk:

```blood
let months: Vec<decimal.Decimal> = list("2 -1 3 1.5 -2.5 4")?
finance.sharpe(months, n("6")?, 12, .Divided, .Sample)?.text(.Indian)
```

```
Sharpe ratio of 6 returns, 12 a year, of a sample, 6% a year without risk

  average                  (2 + (-1) + 3 + 1.5 + (-2.5) + 4) / 6              = 1.1666666666666667%
  without risk             6 / 12                                             = 0.5%
  more than without risk   1.1666666666666667 - 0.5                           = 0.6666666666666667%
  volatility a period      (30.333333333333 / 5)^(1/2)                        = 2.4630604269214888%
                           30.333333333333 is the sum of the squared differences from the average
  Sharpe ratio             0.6666666666666667 / 2.4630604269214888 x 12^(1/2) = 0.937614
```

- `.Divided`: 6% a year is 0.5% a month. `.Root`: the monthly rate that gives exactly 6% after a year.
- `.Sample`: these returns are a part of more. `.Population`: they are all there are.
- Volatility is how far the returns lie from their average. Here it is 2.46% a month.

## How deep did it fall

A drawdown is the fall from a high value to a later low one:

```blood
finance.drawdown(list("100 120 90 105 130 125")?)?.text(.Indian)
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

A fall of 25% needs a rise of 33% to be made up.

## Holdings together

Holdings that do not move together calm each other. A correlation says how two move: 1 as one, 0 apart, -1 against each other. Each holding has an amount, an expected return a year and a volatility a year:

```blood
finance.portfolio(holdings, together)?.text(.Indian)
```

```
Portfolio of 3 holdings

  all holdings         6,00,000 + 3,00,000 + 1,00,000               = 10,00,000
  weight of shares     6,00,000 / 10,00,000 x 100                   = 60%
  weight of bonds      3,00,000 / 10,00,000 x 100                   = 30%
  weight of gold       1,00,000 / 10,00,000 x 100                   = 10%
  expected return      60 x 12 / 100 + 30 x 7 / 100 + 10 x 8 / 100  = 10.1%
  variance             every pair of holdings, with its correlation = 133.146
  volatility           133.146^(1/2)                                = 11.538890761247%
  without spreading    60 x 18 / 100 + 30 x 6 / 100 + 10 x 15 / 100 = 14.1%
                       the volatility if all holdings moved as one
  saved by spreading   14.1 - 11.538890761247                       = 2.561109%
```

The expected return and the volatilities are your own estimates. Nothing here guesses them.

## Back to the plan

Prices move, and the weights move with them. The plan here is 60% shares, 30% bonds and 10% gold, and 50,000 is new money:

```blood
finance.rebalance(names, now, list("60 30 10")?, n("50,000")?, finance.whole())?.text(.Indian)
```

```
  name        now     wanted    trade
shares   7,20,000   7,05,000  -15,000
 bonds   3,10,000   3,52,500   42,500
  gold     95,000   1,17,500   22,500

   all  11,25,000  11,75,000   50,000
```

A trade below 0 means sell. All trades together are exactly the new money.

## All functions

| Function | What it answers |
|---|---|
| `returns_of` | What are the returns behind a list of prices? |
| `average_return` | What is the plain average? |
| `yearly_return` | Which return a year gives the same growth? (geometric) |
| `volatility` | How far do the returns lie from their average, over a year? |
| `downside_risk` | The same, counting only returns below a target |
| `sharpe` | What did each part of volatility bring? |
| `sortino` | What did each part of downside risk bring? |
| `correlation` | Do two lists of returns move together? |
| `tracking_error` | How far does it stray from a benchmark? |
| `market_risk` | How strongly does it follow the market (beta), and what came on top (alpha)? |
| `time_weighted` | What did the money grow by, whatever was paid in or taken out? |
| `drawdown` | How deep was the worst fall, and was it made up? |
| `portfolio` | What do holdings bring and move together, and what does spreading save? |
| `least_risk` | Which mix of two holdings moves least? |
| `concentration` | With how many equal holdings can this portfolio be compared? |
| `rebalance` | What must be bought and sold to get back to the targets? |

## What it does not do

- The past says little about the future. A good ratio over last year promises nothing.
- Volatility treats a jump up like a fall. `downside_risk` and `sortino` look at the low side only.
- Few returns give a weak number. Six months, as above, show how it is worked out, and say almost nothing about the holding.
- Correlations rise when markets fall, so spreading saves less just when it is needed most.
- It does not fetch prices, and it does not forecast returns or correlations.
- Very large or very tiny differences between returns are refused, because 28 digits cannot carry them through the steps.
- It is not advice to buy or to sell anything.
