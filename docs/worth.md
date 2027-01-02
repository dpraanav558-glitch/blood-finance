# What is it worth

What came with version 0.4: the cost of capital, discounted cash flow, dividends, comparable companies and break-even. Everything else is in [the guide](guide.md).

A company is worth the money that it will bring, and money that comes later is worth less than money today. Everything here follows the four rules of the library: rates are in percent, rounding is your choice, a result that would mislead is refused, and every result shows its steps.

## What the money costs

Owners and lenders both want a return. The cost of capital (WACC) is the two together, each with its share. Interest lowers the tax, so debt counts after tax. Here there is equity of 600 that expects 14.2%, and debt of 400 at 9%, with a tax of 25%:

```blood
finance.cost_of_capital(equity, equity_cost, debt, debt_cost, tax)?.text(.Indian)
```

```
Cost of capital: equity 600 at 14.2%, debt 400 at 9%, tax 25%

  all capital       600 + 400                         = 1,000
  share of equity   600 / 1,000 x 100                 = 60%
                    use what equity and debt are worth in the market, not what the books say
  share of debt     400 / 1,000 x 100                 = 40%
  debt after tax    9 x (100 - 25) / 100              = 6.75%
  cost of capital   60 x 14.2 / 100 + 40 x 6.75 / 100 = 11.22%
```

`cost_of_equity` gives the 14.2% from a return without risk, a beta and a premium. `unlevered_beta` and `relevered_beta` move a beta from one amount of debt to another.

## Discounted cash flow

Take the cash of each coming year back to today, and add what comes after the last year. Here are five years, with 4% growth after them:

```blood
let claims: finance.Claims = finance.Claims { debt: n("300")?, cash: n("80")?, others: n("0")?, shares: n("50")? }
finance.dcf(flows, cost, .Growth(four), .YearEnd, claims, finance.paise())?.text(.Indian)
```

```
Discounted cash flow: 5 years at 11.22% a year, then 4% growth without end, cash at the end of each year

  year 1             100 / 1.1122^1                                = 89.911886351376
  year 2             112 / 1.1122^2                                = 90.542449841342
  year 3             125 / 1.1122^3                                = 90.857616742298
  year 4             138 / 1.1122^4                                = 90.187744006021
  year 5             150 / 1.1122^5                                = 88.140762927786
  first 5 years      all 5 together                                = 449.640459868823
  value at the end   150 x (1 + 4 / 100) / (11.22 / 100 - 4 / 100) = 2,160.664819944598
                     what all later years are worth at that time
  ending today       2,160.664819944598 / 1.1122^5                 = 1,269.617637740966
  enterprise value   449.640459868823 + 1,269.617637740966         = 1,719.258097609789
                     73.85% of it lies behind the last year
  equity value       1,719.258097609789 - 300 - 0 + 80             = 1,499.258097609789
                     what is left for the shareholders: less the debt and what others get, plus the cash
  per share          1,499.258097609789 / 50                       = 29.985162
  rounded            to 2 places, half up                          = 29.99
```

Read the line under `enterprise value` first. It says how much of the result lies behind the last year of your forecast.

- After the last year: `.Growth(percent)`, `.Multiple { times, of }` for a sale, or `.Nothing`.
- `.YearEnd` or `.MidYear`: does the cash come at the end of each year, or in the middle of it?
- `implied_growth` turns the question round: which growth does a price expect? The [README](../README.md#it-says-what-a-price-expects) has an example.
- `free_cash_flow` works out the cash of one year from the operating profit.

## How much the answer moves

One number hides how unsure it is. A table shows the worth of a share for several discount rates and several growth rates:

```
Worth of one share: discount rates down, growth after the last year across

rate     3%     4%     5%
 10%  32.30  37.18  44.01
 11%  27.57  31.10  35.80
 12%  23.89  26.54  29.94
 13%  20.95  22.99  25.55
```

## When is money earned

Fixed costs of 5,00,000, a price of 250 and 160 of costs for each unit:

```blood
finance.break_even(fixed, price, variable, finance.number("0")?)?.text(.Indian)
```

```
Break-even with fixed costs of 5,00,000, a price of 250 and 160 of costs for each unit

  from each unit   250 - 160     = 90
                   what one unit leaves for the fixed costs
  units            5,00,000 / 90 = 5,555.555555555556
  whole units      always up     = 5,556
  sales            5,556 x 250   = 13,89,000
```

`safety_margin` says how far sales can fall before there is a loss, and `operating_leverage` how fast the profit moves with the sales.

## All functions

| Function | What it answers |
|---|---|
| `cost_of_equity` | What do the owners expect? (CAPM) |
| `unlevered_beta`, `relevered_beta` | What is the beta without debt, or with another amount of it? (Hamada) |
| `cost_of_capital` | What do owners and lenders expect together? (WACC) |
| `free_cash_flow` | How much cash does a year leave? |
| `dcf` | What are the company and one share worth? |
| `implied_growth` | Which growth does a price expect? |
| `sensitivity` | How does the worth move with the rate and the ending? |
| `dividend_value` | What is a share worth when its dividend grows for ever? (Gordon) |
| `dividend_stages` | The same, with the dividends of the first years named one by one |
| `return_in_price` | Which yearly return does a buyer at this price get? |
| `peers` | What is the company worth at the multiples of others? |
| `break_even` | How many units must be sold? |
| `safety_margin` | How far can sales fall before there is a loss? |
| `operating_leverage` | How fast does the profit move with the sales? |

## What it does not do

- The answer is only as good as the forecast. Wrong cash flows give a wrong value with many exact digits.
- No forecast is made here. You bring the cash flows, the growth and the rates.
- One discount rate holds for all years.
- One growth rate holds after the last year, for ever.
- It is not advice to buy or to sell anything.
