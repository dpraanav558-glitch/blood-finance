# Worth of a company

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## cost_of_equity

**What return do owners expect (CAPM)?** It gives the cost of equity in percent a year. Also known as `capm`.

| Input | |
|---|---|
| `risk_free` | The return without risk in percent a year |
| `beta` | How much the share moves with the market; 1 is like the market |
| `premium` | What the market pays for its risk, in percent a year |
| `extra` | Anything extra, such as for a small company. Left out: `0` |

```sh
blood-finance cost_of_equity --risk_free 7 --beta 1.2 --premium 6
```

```
Cost of equity at a return without risk of 7%, a beta of 1.2 and a market premium of 6%

  for the risk     1.2 x 6 = 7.2%
                   beta says how much the share moves when the whole market moves: 1 is the same, 2 is twice as much
  cost of equity   7 + 7.2 = 14.2%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cost_of_equity?risk_free=7&beta=1.2&premium=6)

## unlevered_beta

**What would the beta be without debt?** It gives the beta without debt.

| Input | |
|---|---|
| `beta` | How much the share moves with the market; 1 is like the market |
| `debt` | The debt |
| `equity` | The value of the shares, or the equity |
| `tax_percent` | The tax rate on profit in percent |

```sh
blood-finance unlevered_beta --beta 1.2 --debt 300 --equity 700 --tax_percent 25
```

```
Beta of 1.2 with the debt taken out: debt 300, equity 700, tax 25%

  debt to equity   300 / 700                                 = 0.4285714285714286
  factor           1 + (100 - 25) / 100 x 0.4285714285714286 = 1.321428571429
                   how much the debt makes the risk of the owners larger; the tax saved on interest takes a part away
  unlevered beta   1.2 / 1.321428571429                      = 0.908108
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#unlevered_beta?beta=1.2&debt=300&equity=700&tax_percent=25)

## relevered_beta

**What is the beta with this much debt?** It gives the beta with the debt.

| Input | |
|---|---|
| `unlevered` | The beta without debt |
| `debt` | The debt |
| `equity` | The value of the shares, or the equity |
| `tax_percent` | The tax rate on profit in percent |

```sh
blood-finance relevered_beta --unlevered 0.9 --debt 300 --equity 700 --tax_percent 25
```

```
Beta of 0.9 with the debt put in: debt 300, equity 700, tax 25%

  debt to equity   300 / 700                                 = 0.4285714285714286
  factor           1 + (100 - 25) / 100 x 0.4285714285714286 = 1.321428571429
                   how much the debt makes the risk of the owners larger; the tax saved on interest takes a part away
  beta             0.9 x 1.321428571429                      = 1.189286
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#relevered_beta?unlevered=0.9&debt=300&equity=700&tax_percent=25)

## cost_of_capital

**What does the money of a company cost (WACC)?** It gives the weighted average cost of capital in percent a year. Also known as `wacc`.

| Input | |
|---|---|
| `equity` | The value of the shares, or the equity |
| `cost_of_equity` | What owners expect, in percent a year |
| `debt` | The debt |
| `cost_of_debt` | What lenders ask, in percent a year |
| `tax_percent` | The tax rate on profit in percent |

```sh
blood-finance cost_of_capital --equity 700 --cost_of_equity 14.2 --debt 300 --cost_of_debt 10 --tax_percent 25
```

```
Cost of capital: equity 700 at 14.2%, debt 300 at 10%, tax 25%

  all capital       700 + 300                        = 1,000
  share of equity   700 / 1,000 x 100                = 70%
                    use what equity and debt are worth in the market, not what the books say
  share of debt     300 / 1,000 x 100                = 30%
  debt after tax    10 x (100 - 25) / 100            = 7.5%
  cost of capital   70 x 14.2 / 100 + 30 x 7.5 / 100 = 12.19%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cost_of_capital?equity=700&cost_of_equity=14.2&debt=300&cost_of_debt=10&tax_percent=25)

## free_cash_flow

**What cash does a year of business leave for owners and lenders?** It gives the free cash flow. Also known as `fcf`.

| Input | |
|---|---|
| `operating_profit` | The profit before interest and tax |
| `tax_percent` | The tax rate on profit in percent |
| `depreciation` | The depreciation of the year |
| `capital_spending` | What was spent on new things that last |
| `more_working_capital` | What more is tied up in working capital; below 0 when less. Left out: `0` |

```sh
blood-finance free_cash_flow --operating_profit 200 --tax_percent 25 --depreciation 50 --capital_spending 80 --more_working_capital 20
```

```
Free cash flow from an operating profit of 200

  after tax        200 x (100 - 25) / 100 = 150
  free cash flow   150 + 50 - 80 - 20     = 100
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#free_cash_flow?operating_profit=200&tax_percent=25&depreciation=50&capital_spending=80&more_working_capital=20)

## dcf

**What is a company and one share worth (discounted cash flow)?** It gives the worth of one share.

| Input | |
|---|---|
| `flows` | The free cash flows of the coming years, one a year |
| `percent` | The discount rate a year in percent, such as the cost of capital |
| `ending` | What comes after the last year. `growth` (the last cash flow grows for ever; give growth), `multiple` (the company is sold; give times and of), `nothing` (nothing comes) |
| `shares` | The number of shares |
| `debt` | Debt that comes before the shareholders. Left out: `0` |
| `cash` | Cash that comes with the company. Left out: `0` |
| `others` | Other claims before the shareholders, such as minority owners. Left out: `0` |
| `growth` | For ending=growth: the growth a year in percent, for ever. May be left out |
| `times` | For ending=multiple: how many times the amount. May be left out |
| `of` | For ending=multiple: the amount, such as the EBITDA of the last year. May be left out |
| `timing` | When the cash of a year comes in. `year_end` (at the end of each year), `mid_year` (in the middle of each year); left out: `year_end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance dcf --flows '100 112 125 138 150' --percent 11 --ending growth --shares 100 --debt 200 --cash 50 --growth 3
```

```
Discounted cash flow: 5 years at 11% a year, then 3% growth without end, cash at the end of each year

  year 1             100 / 1.11^1                               = 90.09009009009
  year 2             112 / 1.11^2                               = 90.901712523334
  year 3             125 / 1.11^3                               = 91.398922662619
  year 4             138 / 1.11^4                               = 90.90487443201
  year 5             150 / 1.11^5                               = 89.017699208784
  first 5 years      all 5 together                             = 452.313298916837
  value at the end   150 x (1 + 3 / 100) / (11 / 100 - 3 / 100) = 1,931.25
                     what all later years are worth at that time
  ending today       1,931.25 / 1.11^5                          = 1,146.102877313092
  enterprise value   452.313298916837 + 1,146.102877313092      = 1,598.416176229929
                     71.70% of it lies behind the last year
  equity value       1,598.416176229929 - 200 - 0 + 50          = 1,448.416176229929
                     what is left for the shareholders: less the debt and what others get, plus the cash
  per share          1,448.416176229929 / 100                   = 14.484162
  rounded            to 2 places, half up                       = 14.48
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#dcf?flows=100%20112%20125%20138%20150&percent=11&ending=growth&shares=100&debt=200&cash=50&growth=3)

## implied_growth

**What growth does a price expect?** It gives the growth after the last year in percent, for ever.

| Input | |
|---|---|
| `flows` | The free cash flows of the coming years, one a year |
| `percent` | The discount rate a year in percent, such as the cost of capital |
| `enterprise` | The enterprise value that is asked |
| `timing` | When the cash of a year comes in. `year_end` (at the end of each year), `mid_year` (in the middle of each year); left out: `year_end` |

```sh
blood-finance implied_growth --flows '100 112 125 138 150' --percent 11.22 --enterprise 2400
```

```
What an enterprise value of 2,400 expects after 5 years, at 11.22% a year

  first 5 years    all 5 together                                                              = 449.640459868823
  left for later   2,400 - 449.640459868823                                                    = 1,950.359540131177
  at the end       1,950.359540131177 x 1.1122^5                                               = 3,319.167219591301
                   what all later years must be worth at that time
  implied growth   (3,319.167219591301 x 11.22 / 100 - 150) / (3,319.167219591301 + 150) x 100 = 6.4110649029%
                   a year, without end
  check            449.640459868823 + 150 x (1 + 6.4110649029 / 100) / (11.22 / 100 - 6.4110649029 / 100) / 1.1122^5
                                                                                               = 2,400
                   a second way to work it out: both agree to 20 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#implied_growth?flows=100%20112%20125%20138%20150&percent=11.22&enterprise=2400)

## dividend_value

**What is a share worth from its growing dividend (Gordon)?** It gives the worth of one share. Also known as `ddm`.

| Input | |
|---|---|
| `next_dividend` | The dividend that comes a year from now |
| `cost_percent` | The return that an owner expects, in percent a year |
| `growth_percent` | The growth of the dividend in percent a year, for ever |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance dividend_value --next_dividend 5 --cost_percent 12 --growth_percent 7
```

```
Worth of a share with a next dividend of 5 that grows by 7% a year

  cost less growth   12 - 7               = 5%
  value              5 / (5 / 100)        = 100
  rounded            to 2 places, half up = 100.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#dividend_value?next_dividend=5&cost_percent=12&growth_percent=7)

## dividend_stages

**What is a share worth from the dividends of coming years and a steady growth after?** It gives the worth of one share.

| Input | |
|---|---|
| `dividends` | The dividends of the coming years, one a year |
| `cost_percent` | The return that an owner expects, in percent a year |
| `growth_percent` | The growth of the dividend in percent a year, for ever |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance dividend_stages --dividends '5 6 7' --cost_percent 12 --growth_percent 7
```

```
Worth of a share from 3 years of dividends, then 7% growth without end, at 12% a year

  year 1             5 / 1.12^1                                                          = 4.464285714286
  year 2             6 / 1.12^2                                                          = 4.783163265306
  year 3             7 / 1.12^3                                                          = 4.982461734694
  value at the end   7 x (1 + 7 / 100) / (12 / 100 - 7 / 100)                            = 149.8
                     what all later dividends are worth at that time
  ending today       149.8 / 1.12^3                                                      = 106.624681122449
  value              4.464285714286 + 4.783163265306 + 4.982461734694 + 106.624681122449 = 120.854592
  rounded            to 2 places, half up                                                = 120.85
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#dividend_stages?dividends=5%206%207&cost_percent=12&growth_percent=7)

## return_in_price

**What yearly return can a buyer expect at this share price?** It gives the return in percent a year.

| Input | |
|---|---|
| `price` | The price of one share |
| `next_dividend` | The dividend that comes a year from now |
| `growth_percent` | The growth of the dividend in percent a year, for ever |

```sh
blood-finance return_in_price --price 100 --next_dividend 5 --growth_percent 7
```

```
Return in a price of 100, with a next dividend of 5 that grows by 7% a year

  dividend yield        5 / 100 x 100 = 5%
  return in the price   5 + 7         = 12%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#return_in_price?price=100&next_dividend=5&growth_percent=7)

## sensitivity

**How does the worth of a share move with the rate and the ending?** It gives no single value; a table.

| Input | |
|---|---|
| `flows` | The free cash flows of the coming years, one a year |
| `rates` | The discount rates to try, in percent |
| `endings` | The endings to try: growth percentages, or times for a sale |
| `ending` | What comes after the last year. `growth` (the last cash flow grows for ever), `multiple` (the company is sold; give of), `nothing` (nothing comes) |
| `shares` | The number of shares |
| `debt` | Debt that comes before the shareholders. Left out: `0` |
| `cash` | Cash that comes with the company. Left out: `0` |
| `others` | Other claims before the shareholders, such as minority owners. Left out: `0` |
| `of` | For ending=multiple: the amount, such as the EBITDA of the last year. May be left out |
| `timing` | When the cash of a year comes in. `year_end` (at the end of each year), `mid_year` (in the middle of each year); left out: `year_end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance sensitivity --flows '100 112 125 138 150' --rates '10 11 12' --endings '2 3 4' --ending growth --shares 100 --debt 200 --cash 50
```

```
Worth of one share: discount rates down, growth after the last year across

rate     2%     3%     4%
 10%  15.02  16.85  19.29
 11%  13.11  14.48  16.25
 12%  11.59  12.64  13.97
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#sensitivity?flows=100%20112%20125%20138%20150&rates=10%2011%2012&endings=2%203%204&ending=growth&shares=100&debt=200&cash=50)

## peers

**What is a company worth next to others like it?** It gives the worth at the median multiple.

| Input | |
|---|---|
| `what` | The number that is compared, such as EBITDA |
| `peers` | The other companies |
| in each row: `name` | The company |
| in each row: `worth` | What it is worth: market value or enterprise value |
| in each row: `metric` | Its profit, EBITDA or other number, in the same unit |
| `metric` | That number of your own company |

```sh
blood-finance peers --what EBITDA --peers 'A=900=100;B=1500=150;C=800=100' --metric 120
```

```
What EBITDA of 120 is worth at the multiples of others

  A                      900 / 100                 = 9
  B                      1,500 / 150               = 10
  C                      800 / 100                 = 8
  lowest                 the smallest of 3         = 8
  median                 the middle one of 3       = 9
  average                all 3 added, divided by 3 = 9
  highest                the largest of 3          = 10
  worth at the lowest    8 x 120                   = 960
  worth at the average   9 x 120                   = 1,080
  worth at the highest   10 x 120                  = 1,200
  worth at the median    9 x 120                   = 1,080
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#peers?what=EBITDA&peers=A%3D900%3D100%3BB%3D1500%3D150%3BC%3D800%3D100&metric=120)

## break_even

**How much must I sell to lose nothing?** It gives the number of whole units.

| Input | |
|---|---|
| `fixed` | The costs that stay the same however much is sold |
| `price` | What one unit brings |
| `variable` | What one unit costs |
| `profit` | A profit to earn on top. Left out: `0` |

```sh
blood-finance break_even --fixed 500000 --price 250 --variable 150
```

```
Break-even with fixed costs of 5,00,000, a price of 250 and 150 of costs for each unit

  from each unit   250 - 150      = 100
                   what one unit leaves for the fixed costs
  units            5,00,000 / 100 = 5,000
  whole units      always up      = 5,000
  sales            5,000 x 250    = 12,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#break_even?fixed=500000&price=250&variable=150)

## safety_margin

**How far can sales fall before there is a loss?** It gives the fall in percent.

| Input | |
|---|---|
| `sales` | The sales |
| `break_even_sales` | The sales that cover all costs |

```sh
blood-finance safety_margin --sales 2000000 --break_even_sales 1250000
```

```
Safety margin of sales of 20,00,000 over a break-even of 12,50,000

  safety margin   (20,00,000 - 12,50,000) / 20,00,000 x 100 = 37.5%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#safety_margin?sales=2000000&break_even_sales=1250000)

## operating_leverage

**By how much does profit move when sales move by 1%?** It gives the operating leverage.

| Input | |
|---|---|
| `units` | The units that are sold |
| `price` | What one unit brings |
| `variable` | What one unit costs |
| `fixed` | The fixed costs |

```sh
blood-finance operating_leverage --units 8000 --price 250 --variable 150 --fixed 500000
```

```
Operating leverage at 8,000 units, a price of 250, 150 of costs for each and 5,00,000 of fixed costs

  contribution         8,000 x (250 - 150) = 8,00,000
                       what all units together leave for the fixed costs and the profit
  operating profit     8,00,000 - 5,00,000 = 3,00,000
  operating leverage   8,00,000 / 3,00,000 = 2.666667
                       when the sales move by 1%, the operating profit moves by this many percent
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#operating_leverage?units=8000&price=250&variable=150&fixed=500000)
