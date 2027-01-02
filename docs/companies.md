# Reading a company

What came with version 0.3: margins, returns, debt, working capital, numbers for one share and for the price of a share. Everything else is in [the guide](guide.md).

Give all amounts of one call in the same unit, such as lakhs. A ratio in percent is a rate. A ratio in "times" is a plain number. A number that would mislead is not given: you get the reason in words.

## A whole company in one go

`read_company` takes 15 numbers for each of two years. Acme Tools is an invented company, and [example/company.blood](../example/company.blood) has its numbers:

```blood
let c: finance.Company = finance.read_company("Acme Tools", year_before, this_year, 365)?
c.text(.Indian)
```

```
Acme Tools

                      year before  this year
  growth of revenue             -     18.13%
  growth of profit              -     29.91%
  gross margin             35.00%     35.98%
  EBITDA margin            15.00%     15.34%
  operating margin         12.00%     12.49%
  net margin                7.31%      8.04%
  return on equity         24.38%     26.21%
  return on assets         11.70%     13.57%
  return on capital        26.67%     28.78%
  asset turnover             1.60       1.69
  debt to equity             0.63       0.48
  net debt to EBITDA         1.04       0.76
  interest cover             5.33       7.15
  current ratio              1.57       1.73
  quick ratio                1.00       1.10
  cash ratio                 0.18       0.20
  inventory days            56.15      57.31
  receivable days           41.06      42.49
  payable days              49.13      47.06
  cash cycle                48.08      52.74

  both years use the balance at the end of the year, so that they can be compared
```

Every number of this year can be asked for its steps, with `c.explain("return on capital")`:

```
Return on capital with an operating profit of 1,180

  capital             5,600 - 1,500       = 4,100
                      all assets less current liabilities
  return on capital   1,180 / 4,100 x 100 = 28.780488%
                      before tax; often called ROCE
```

Payable days are counted on the cost of sales. Numbers that cannot be true, such as current assets above all assets, are refused as a whole, because they are most likely a typing mistake.

## Where a return comes from

`dupont` takes the return on equity apart: what is earned on each sale, how often the assets are sold over, and how much of them is paid for by others. With `Average`, the middle of the start and the end of the year is used:

```blood
finance.dupont(profit, revenue, .Average { before: assets_before, after: assets_now }, .Average { before: equity_before, after: equity_now })?.text(.Indian)
```

```
Return on equity in three parts, with a profit of 760

  average assets     (5,000 + 5,600) / 2                 = 5,300
  average equity     (2,400 + 2,900) / 2                 = 2,650
  net margin         760 / 9,450 x 100                   = 8.042328042328%
  asset turnover     9,450 / 5,300                       = 1.783018867925
  leverage           5,300 / 2,650                       = 2
  return on equity   8.042328042328 x 1.783018867925 x 2 = 28.679245%
  check              760 / 2,650 x 100                   = 28.679245%
                     a second way to work it out: both agree to 16 decimals
```

`dupont_five` splits the margin once more, into what tax takes, what interest takes and what the business itself earns.

## One ratio on its own

```blood
finance.quick_ratio(current_assets, inventory, current_liabilities)?.text(.Indian)
```

```
Quick ratio with current liabilities of 1,500

  without inventory   2,600 - 950   = 1,650
  quick ratio         1,650 / 1,500 = 1.1
```

## All functions

Where a function takes `Held`, say how you count a number of the balance sheet: `.AtEnd(amount)` or `.Average { before, after }`.

| Function | What the number tells |
|---|---|
| `gross_margin` | What is left of 100 of sales after the cost of the goods |
| `ebitda_margin` | What is left of 100 of sales before interest, tax and depreciation |
| `operating_margin` | What is left of 100 of sales from the business itself |
| `net_margin` | What is left of 100 of sales at the end |
| `return_on_equity` | What the owners earn on 100 of theirs |
| `return_on_assets` | What is earned on 100 of everything the company has |
| `return_on_capital` | What is earned on 100 of capital at work, before tax (ROCE) |
| `return_on_invested_capital` | What is earned on 100 put into the business, after tax |
| `dupont`, `dupont_five` | Where the return on equity comes from |
| `debt_to_equity` | Debt for each 1 of the owners |
| `debt_to_assets` | Which part of the assets is paid for with debt |
| `net_debt` | Debt less cash |
| `net_debt_to_ebitda` | Years of EBITDA that the net debt is |
| `interest_cover` | How many times the operating profit pays the interest |
| `debt_service_cover` | How many times the money at hand pays interest and repayments |
| `current_ratio` | How many times the short-term assets pay the short-term bills |
| `quick_ratio` | The same without the inventory |
| `cash_ratio` | The same with the cash alone |
| `working_capital` | Current assets less current liabilities |
| `turnover` | Sales for each 1 of what is held |
| `inventory_days` | How long goods lie in store |
| `receivable_days` | How long customers take to pay |
| `payable_days` | How long the company takes to pay |
| `cash_cycle` | Days from paying for goods to being paid for them |
| `growth` | By how much a number grew |
| `earnings_per_share` | Profit for one share |
| `diluted_earnings_per_share` | The same if options and the like had become shares |
| `weighted_shares` | The number of shares over a year in which it changed |
| `book_value_per_share` | Equity for one share |
| `payout` | Which part of the profit is paid as dividends |
| `price_to_earnings` | Years of earnings that the price is |
| `price_to_book` | Price against the book value |
| `price_to_sales` | Market value against one year of sales |
| `dividend_yield` | Dividend on 100 of price |
| `peg` | Price to earnings against the growth of the earnings |
| `enterprise_value` | What the whole business costs, with its debt and less its cash |
| `ev_to_ebitda` | Years of EBITDA that the whole business costs |
| `ev_to_sales` | Years of sales that the whole business costs |
| `read_company` | Two years side by side |

## What it does not do

- Banks, insurers and lenders need other ratios. Debt is their raw material, so most of the ratios here say little about them.
- Companies and data services differ in what they count as debt, capital or ROCE. Compare like with like: work out both companies the same way, from the same kind of numbers.
- Bonus shares and splits are not handled. They change the numbers per share of earlier years too, so adjust those yourself before you compare.
- It does not say whether a number is good. That depends on the trade and on the year.
- It does not fetch numbers. You type them in from the accounts.
