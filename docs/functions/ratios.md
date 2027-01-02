# Ratios

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## gross_margin

**What is left of sales after the cost of the goods?** It gives the gross margin in percent.

| Input | |
|---|---|
| `revenue` | The sales of the year |
| `cost_of_sales` | What the goods that were sold cost |

```sh
blood-finance gross_margin --revenue 1200 --cost_of_sales 700
```

```
Gross margin on a revenue of 1,200

  gross profit   1,200 - 700       = 500
  gross margin   500 / 1,200 x 100 = 41.666667%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#gross_margin?revenue=1200&cost_of_sales=700)

## ebitda_margin

**What is the EBITDA margin?** It gives operating profit before depreciation, in percent of sales.

| Input | |
|---|---|
| `revenue` | The sales of the year |
| `operating_profit` | The profit of the business before interest and tax |
| `depreciation` | The depreciation of the year |

```sh
blood-finance ebitda_margin --revenue 1200 --operating_profit 200 --depreciation 50
```

```
EBITDA margin on a revenue of 1,200

  EBITDA          200 + 50          = 250
                  the operating profit before depreciation is taken off
  EBITDA margin   250 / 1,200 x 100 = 20.833333%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#ebitda_margin?revenue=1200&operating_profit=200&depreciation=50)

## operating_margin

**What is the operating margin?** It gives operating profit in percent of sales.

| Input | |
|---|---|
| `revenue` | The sales of the year |
| `operating_profit` | The profit of the business before interest and tax |

```sh
blood-finance operating_margin --revenue 1200 --operating_profit 200
```

```
Operating margin on a revenue of 1,200

  operating margin   200 / 1,200 x 100 = 16.666667%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#operating_margin?revenue=1200&operating_profit=200)

## net_margin

**How much of each sale is profit?** It gives profit in percent of sales.

| Input | |
|---|---|
| `revenue` | The sales of the year |
| `profit` | The profit after everything |

```sh
blood-finance net_margin --revenue 1200 --profit 130
```

```
Net margin on a revenue of 1,200

  net margin   130 / 1,200 x 100 = 10.833333%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#net_margin?revenue=1200&profit=130)

## return_on_equity

**What does the company earn on the owners' money (ROE)?** It gives the return on equity in percent. Also known as `roe`.

| Input | |
|---|---|
| `profit` | The profit after everything |
| `equity` | What belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |

```sh
blood-finance return_on_equity --profit 130 --equity '400 500'
```

```
Return on equity with a profit of 130

  average equity     (400 + 500) / 2 = 450
  return on equity   130 / 450 x 100 = 28.888889%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#return_on_equity?profit=130&equity=400%20500)

## return_on_assets

**What does the company earn on everything it has (ROA)?** It gives the return on assets in percent. Also known as `roa`.

| Input | |
|---|---|
| `profit` | The profit after everything |
| `assets` | Everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |

```sh
blood-finance return_on_assets --profit 130 --assets 900
```

```
Return on assets with a profit of 130

  return on assets   130 / 900 x 100 = 14.444444%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#return_on_assets?profit=130&assets=900)

## return_on_capital

**What does the business earn on the capital at work (ROCE)?** It gives the return on capital employed in percent, before tax. Also known as `roce`.

| Input | |
|---|---|
| `operating_profit` | The profit of the business before interest and tax |
| `capital` | The capital at work: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |

```sh
blood-finance return_on_capital --operating_profit 200 --capital 700
```

```
Return on capital with an operating profit of 200

  return on capital   200 / 700 x 100 = 28.571429%
                      before tax; often called ROCE
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#return_on_capital?operating_profit=200&capital=700)

## return_on_invested_capital

**What does the business earn on the money put into it, after tax (ROIC)?** It gives the return on invested capital in percent. Also known as `roic`.

| Input | |
|---|---|
| `operating_profit` | The profit of the business before interest and tax |
| `tax_percent` | The tax rate on profit in percent |
| `invested` | The capital that was put into the business: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |

```sh
blood-finance return_on_invested_capital --operating_profit 200 --tax_percent 25 --invested 700
```

```
Return on invested capital with an operating profit of 200 and 25% tax

  after tax                    200 x (100 - 25) / 100 = 150
  return on invested capital   150 / 700 x 100        = 21.428571%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#return_on_invested_capital?operating_profit=200&tax_percent=25&invested=700)

## debt_to_equity

**How large is the debt next to the owners' money?** It gives debt divided by equity.

| Input | |
|---|---|
| `debt` | All borrowed money that costs interest |
| `equity` | What belongs to the owners |

```sh
blood-finance debt_to_equity --debt 300 --equity 500
```

```
Debt of 300 against equity of 500

  debt to equity   300 / 500 = 0.6
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#debt_to_equity?debt=300&equity=500)

## debt_to_assets

**Which part of the assets is paid for with debt?** It gives debt in percent of the assets.

| Input | |
|---|---|
| `debt` | All borrowed money that costs interest |
| `assets` | Everything that the company has |

```sh
blood-finance debt_to_assets --debt 300 --assets 900
```

```
Debt of 300 against assets of 900

  debt to assets   300 / 900 x 100 = 33.333333%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#debt_to_assets?debt=300&assets=900)

## net_debt

**What debt is left after paying with all the cash?** It gives the net debt.

| Input | |
|---|---|
| `debt` | All borrowed money that costs interest |
| `cash` | Cash and what is as good as cash |

```sh
blood-finance net_debt --debt 300 --cash 80
```

```
Net debt with debt of 300 and cash of 80

  net debt   300 - 80 = 220
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#net_debt?debt=300&cash=80)

## net_debt_to_ebitda

**How many years of EBITDA would pay the net debt?** It gives the number of years.

| Input | |
|---|---|
| `debt` | All borrowed money that costs interest |
| `cash` | Cash and what is as good as cash |
| `ebitda` | Operating profit before depreciation |

```sh
blood-finance net_debt_to_ebitda --debt 300 --cash 80 --ebitda 250
```

```
Net debt against an EBITDA of 250

  net debt             300 - 80  = 220
  net debt to EBITDA   220 / 250 = 0.88
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#net_debt_to_ebitda?debt=300&cash=80&ebitda=250)

## interest_cover

**How many times does the profit pay the interest?** It gives the interest cover, in times. Also known as `icr`.

| Input | |
|---|---|
| `operating_profit` | The profit of the business before interest and tax |
| `interest` | The interest of the year |

```sh
blood-finance interest_cover --operating_profit 200 --interest 30
```

```
Interest cover with interest of 30

  interest cover   200 / 30 = 6.666667
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#interest_cover?operating_profit=200&interest=30)

## debt_service_cover

**How many times is a year of interest and repayments covered (DSCR)?** It gives the debt service cover, in times. Also known as `dscr`.

| Input | |
|---|---|
| `available` | The money that is there to pay with in the year |
| `interest` | The interest of the year |
| `principal` | The repayments of the year |

```sh
blood-finance debt_service_cover --available 250 --interest 30 --principal 70
```

```
Debt service cover with 250 available

  debt service         30 + 70   = 100
                       interest and repayments together
  debt service cover   250 / 100 = 2.5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#debt_service_cover?available=250&interest=30&principal=70)

## current_ratio

**Can the company pay what is due within a year?** It gives the current ratio, in times.

| Input | |
|---|---|
| `current_assets` | What becomes money within a year |
| `current_liabilities` | What is due within a year |

```sh
blood-finance current_ratio --current_assets 500 --current_liabilities 250
```

```
Current ratio with current liabilities of 250

  current ratio   500 / 250 = 2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#current_ratio?current_assets=500&current_liabilities=250)

## quick_ratio

**Can it pay without selling its goods first?** It gives the quick ratio, in times.

| Input | |
|---|---|
| `current_assets` | What becomes money within a year |
| `inventory` | The goods in store |
| `current_liabilities` | What is due within a year |

```sh
blood-finance quick_ratio --current_assets 500 --inventory 200 --current_liabilities 250
```

```
Quick ratio with current liabilities of 250

  without inventory   500 - 200 = 300
  quick ratio         300 / 250 = 1.2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#quick_ratio?current_assets=500&inventory=200&current_liabilities=250)

## cash_ratio

**Can it pay with its cash alone?** It gives the cash ratio, in times.

| Input | |
|---|---|
| `cash` | Cash and what is as good as cash |
| `current_liabilities` | What is due within a year |

```sh
blood-finance cash_ratio --cash 80 --current_liabilities 250
```

```
Cash ratio with current liabilities of 250

  cash ratio   80 / 250 = 0.32
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_ratio?cash=80&current_liabilities=250)

## working_capital

**What is the working capital?** It gives current assets less current liabilities.

| Input | |
|---|---|
| `current_assets` | What becomes money within a year |
| `current_liabilities` | What is due within a year |

```sh
blood-finance working_capital --current_assets 500 --current_liabilities 250
```

```
Working capital with current assets of 500

  working capital   500 - 250 = 250
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#working_capital?current_assets=500&current_liabilities=250)

## turnover

**How many times a year do the sales turn over what is held, such as the assets?** It gives the turnover, in times.

| Input | |
|---|---|
| `revenue` | The sales of the year |
| `held` | What is held, such as all assets: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |

```sh
blood-finance turnover --revenue 1200 --held '800 900'
```

```
Turnover with a revenue of 1,200

  average held   (800 + 900) / 2 = 850
  turnover       1,200 / 850     = 1.411765
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#turnover?revenue=1200&held=800%20900)

## inventory_days

**How many days do the goods lie in store?** It gives the days.

| Input | |
|---|---|
| `inventory` | The goods in store: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |
| `cost_of_sales` | What the goods that were sold cost |
| `days` | The length of the year that you count with, such as 365 or 360 |

```sh
blood-finance inventory_days --inventory 200 --cost_of_sales 700 --days 365
```

```
Days of inventory, with cost of sales of 700 and a year of 365 days

  inventory days   200 x 365 / 700 = 104.285714
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#inventory_days?inventory=200&cost_of_sales=700&days=365)

## receivable_days

**How many days do customers take to pay?** It gives the days.

| Input | |
|---|---|
| `receivables` | What customers owe: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |
| `revenue` | The sales of the year |
| `days` | The length of the year that you count with, such as 365 or 360 |

```sh
blood-finance receivable_days --receivables 150 --revenue 1200 --days 365
```

```
Days of receivables, with revenue of 1,200 and a year of 365 days

  receivable days   150 x 365 / 1,200 = 45.625
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#receivable_days?receivables=150&revenue=1200&days=365)

## payable_days

**How many days does the company take to pay its suppliers?** It gives the days.

| Input | |
|---|---|
| `payables` | What is owed to suppliers: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |
| `purchases` | What was bought from them in the year |
| `days` | The length of the year that you count with, such as 365 or 360 |

```sh
blood-finance payable_days --payables 100 --purchases 720 --days 365
```

```
Days of payables, with purchases of 720 and a year of 365 days

  payable days   100 x 365 / 720 = 50.694444
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#payable_days?payables=100&purchases=720&days=365)

## cash_cycle

**How many days pass from paying a supplier to being paid by a customer?** It gives the days of the cash cycle.

| Input | |
|---|---|
| `inventory_days` | The days that goods lie in store |
| `receivable_days` | The days that customers take |
| `payable_days` | The days that you take to pay |

```sh
blood-finance cash_cycle --inventory_days 104 --receivable_days 46 --payable_days 51
```

```
Cash cycle in days

  cash cycle   104 + 46 - 51 = 99
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_cycle?inventory_days=104&receivable_days=46&payable_days=51)

## growth

**By how many percent did a number grow?** It gives the growth in percent.

| Input | |
|---|---|
| `before` | The number before |
| `now` | The number now |

```sh
blood-finance growth --before 1000 --now 1200
```

```
Growth from 1,000 to 1,200

  growth   (1,200 - 1,000) / 1,000 x 100 = 20%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#growth?before=1000&now=1200)

## earnings_per_share

**What profit belongs to one share (EPS)?** It gives the earnings per share. Also known as `eps`.

| Input | |
|---|---|
| `profit` | The profit after everything |
| `shares` | The number of shares |
| `preferred_dividend` | The dividend of preferred shares, which comes first. Left out: `0` |

```sh
blood-finance earnings_per_share --profit 1300000 --shares 100000
```

```
Earnings per share with a profit of 13,00,000 and 1,00,000 shares

  earnings per share   13,00,000 / 1,00,000 = 13
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#earnings_per_share?profit=1300000&shares=100000)

## diluted_earnings_per_share

**What is the profit for one share if more shares existed already?** It gives the diluted earnings per share.

| Input | |
|---|---|
| `profit` | The profit after everything |
| `shares` | The number of shares |
| `added_shares` | The shares that could come on top |
| `added_profit` | What the company would save then, such as interest after tax. Left out: `0` |
| `preferred_dividend` | The dividend of preferred shares. Left out: `0` |

```sh
blood-finance diluted_earnings_per_share --profit 1300000 --shares 100000 --added_shares 20000
```

```
Diluted earnings per share with a profit of 13,00,000 and 20,000 new shares

  earnings per share           13,00,000 / 1,00,000                  = 13
  with the new shares          (13,00,000 + 0) / (1,00,000 + 20,000) = 10.833333333333
  diluted earnings per share   the lower of 13 and 10.833333333333   = 10.833333
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#diluted_earnings_per_share?profit=1300000&shares=100000&added_shares=20000)

## weighted_shares

**How many shares earned the profit, when shares were issued or bought back in the year?** It gives the weighted number of shares.

| Input | |
|---|---|
| `at_start` | The shares on the first day of the year |
| `from` | The first day of the year |
| `to` | The last day of the year |
| `changes` | Shares issued (above 0) or bought back (below 0) with their days. May be left out |

```sh
blood-finance weighted_shares --at_start 100000 --from 2025-04-01 --to 2026-03-31 --changes 2025-10-01=20000
```

```
Weighted number of shares from 2025-04-01 to 2026-03-31

  2025-10-01        20,000 x 182 / 365            = 9,972.602739726027
  weighted shares   1,00,000 + 9,972.602739726027 = 1,09,972.60274
                    bonus shares and splits are not handled here, because they change earlier years too
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#weighted_shares?at_start=100000&from=2025-04-01&to=2026-03-31&changes=2025-10-01%3D20000)

## book_value_per_share

**What equity belongs to one share?** It gives the book value of one share. Also known as `bvps`.

| Input | |
|---|---|
| `equity` | What belongs to the owners |
| `shares` | The number of shares |
| `preferred` | The part of the equity that belongs to preferred shares. Left out: `0` |

```sh
blood-finance book_value_per_share --equity 5000000 --shares 100000
```

```
Book value per share with equity of 50,00,000 and 1,00,000 shares

  book value per share   50,00,000 / 1,00,000 = 50
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#book_value_per_share?equity=5000000&shares=100000)

## payout

**Which part of the profit was paid out as dividends?** It gives the payout in percent.

| Input | |
|---|---|
| `dividends` | The dividends of the year |
| `profit` | The profit after everything |

```sh
blood-finance payout --dividends 40 --profit 130
```

```
Payout of 40 in dividends from a profit of 130

  payout   40 / 130 x 100 = 30.769231%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#payout?dividends=40&profit=130)

## price_to_earnings

**How many years of earnings does a share cost (P/E)?** It gives the price to earnings ratio. Also known as `pe`.

| Input | |
|---|---|
| `price` | The price of one share |
| `earnings_per_share` | The profit for one share |

```sh
blood-finance price_to_earnings --price 260 --earnings_per_share 13
```

```
Price of 260 against earnings of 13 per share

  price to earnings   260 / 13 = 20
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_to_earnings?price=260&earnings_per_share=13)

## price_to_book

**How many times the book value does a share cost?** It gives the price to book ratio. Also known as `pb`.

| Input | |
|---|---|
| `price` | The price of one share |
| `book_value_per_share` | The equity for one share |

```sh
blood-finance price_to_book --price 260 --book_value_per_share 50
```

```
Price of 260 against a book value of 50 per share

  price to book   260 / 50 = 5.2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_to_book?price=260&book_value_per_share=50)

## price_to_sales

**How many years of sales do all shares cost?** It gives the price to sales ratio. Also known as `ps`.

| Input | |
|---|---|
| `market_value` | The price of all shares together |
| `revenue` | The sales of the year |

```sh
blood-finance price_to_sales --market_value 2600 --revenue 1200
```

```
Market value of 2,600 against a revenue of 1,200

  price to sales   2,600 / 1,200 = 2.166667
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_to_sales?market_value=2600&revenue=1200)

## dividend_yield

**What does the dividend bring on the price?** It gives the dividend yield in percent.

| Input | |
|---|---|
| `dividend` | The dividend of a year for one share |
| `price` | The price of one share |

```sh
blood-finance dividend_yield --dividend 4 --price 260
```

```
Dividend of 4 at a price of 260

  dividend yield   4 / 260 x 100 = 1.538462%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#dividend_yield?dividend=4&price=260)

## peg

**Is the price high for the growth (PEG)?** It gives the P/E divided by the growth.

| Input | |
|---|---|
| `price_to_earnings` | The price to earnings ratio |
| `growth_percent` | The yearly growth of the earnings in percent |

```sh
blood-finance peg --price_to_earnings 20 --growth_percent 16
```

```
Price to earnings of 20 with 16% growth

  price to earnings to growth   20 / 16 = 1.25
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#peg?price_to_earnings=20&growth_percent=16)

## enterprise_value

**What does the whole business cost?** It gives the enterprise value. Also known as `ev`.

| Input | |
|---|---|
| `market_value` | The price of all shares together |
| `debt` | All borrowed money that costs interest |
| `cash` | Cash and what is as good as cash |
| `minority` | What belongs to minority owners of subsidiaries. Left out: `0` |
| `preferred` | Preferred shares. Left out: `0` |

```sh
blood-finance enterprise_value --market_value 2600 --debt 300 --cash 80
```

```
Enterprise value with a market value of 2,600

  enterprise value   2,600 + 300 + 0 + 0 - 80 = 2,820
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#enterprise_value?market_value=2600&debt=300&cash=80)

## ev_to_ebitda

**How many years of EBITDA does the whole business cost?** It gives EV / EBITDA.

| Input | |
|---|---|
| `enterprise_value` | What the whole business costs, see enterprise_value |
| `ebitda` | Operating profit before depreciation |

```sh
blood-finance ev_to_ebitda --enterprise_value 2820 --ebitda 250
```

```
Enterprise value of 2,820 against an EBITDA of 250

  enterprise value to EBITDA   2,820 / 250 = 11.28
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#ev_to_ebitda?enterprise_value=2820&ebitda=250)

## ev_to_sales

**How many years of sales does the whole business cost?** It gives EV / sales.

| Input | |
|---|---|
| `enterprise_value` | What the whole business costs, see enterprise_value |
| `revenue` | The sales of the year |

```sh
blood-finance ev_to_sales --enterprise_value 2820 --revenue 1200
```

```
Enterprise value of 2,820 against a revenue of 1,200

  enterprise value to sales   2,820 / 1,200 = 2.35
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#ev_to_sales?enterprise_value=2820&revenue=1200)

## dupont

**Where does the return on equity come from (DuPont)?** It gives the return on equity in percent.

| Input | |
|---|---|
| `profit` | The profit after everything |
| `revenue` | The sales of the year |
| `assets` | Everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |
| `equity` | What belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |

```sh
blood-finance dupont --profit 130 --revenue 1200 --assets 900 --equity 500
```

```
Return on equity in three parts, with a profit of 130

  net margin         130 / 1,200 x 100                      = 10.833333333333%
  asset turnover     1,200 / 900                            = 1.333333333333
  leverage           900 / 500                              = 1.8
  return on equity   10.833333333333 x 1.333333333333 x 1.8 = 26%
  check              130 / 500 x 100                        = 26%
                     a second way to work it out: both agree to 20 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#dupont?profit=130&revenue=1200&assets=900&equity=500)

## dupont_five

**Where does the return on equity come from, in five parts?** It gives the return on equity in percent.

| Input | |
|---|---|
| `profit` | The profit after everything |
| `before_tax` | The profit before tax |
| `operating_profit` | The profit of the business before interest and tax |
| `revenue` | The sales of the year |
| `assets` | Everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |
| `equity` | What belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both |

```sh
blood-finance dupont_five --profit 130 --before_tax 170 --operating_profit 200 --revenue 1200 --assets 900 --equity 500
```

```
Return on equity in five parts, with a profit of 130

  tax burden         130 / 170                                                          = 0.7647058823529412
                     what tax leaves of each 1 of profit before tax
  interest burden    170 / 200                                                          = 0.85
                     what interest leaves of each 1 of operating profit
  operating margin   200 / 1,200 x 100                                                  = 16.666666666667%
  asset turnover     1,200 / 900                                                        = 1.333333333333
  leverage           900 / 500                                                          = 1.8
  return on equity   0.7647058823529412 x 0.85 x 16.666666666667 x 1.333333333333 x 1.8 = 26%
  check              130 / 500 x 100                                                    = 26%
                     a second way to work it out: both agree to 20 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#dupont_five?profit=130&before_tax=170&operating_profit=200&revenue=1200&assets=900&equity=500)
