# Company numbers

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## read_company

**How is a company doing? All its ratios for two years.** It gives no single value; the table of ratios.

| Input | |
|---|---|
| `revenue` | Sales: two numbers, the year before and this year |
| `operating_profit` | Profit before interest and tax: two numbers, the year before and this year |
| `profit` | Profit after everything: two numbers, the year before and this year |
| `assets` | Everything that the company has: two numbers, the year before and this year |
| `equity` | What belongs to the owners: two numbers, the year before and this year |
| `days` | The length of the year that you count with, such as 365 |
| `name` | The name of the company. Left out: `The company` |
| `cost_of_sales` | Cost of the goods sold: two numbers, the year before and this year. Left out: `0 0` |
| `depreciation` | Depreciation: two numbers, the year before and this year. Left out: `0 0` |
| `interest` | Interest paid: two numbers, the year before and this year. Left out: `0 0` |
| `current_assets` | What becomes money within a year: two numbers, the year before and this year. Left out: `0 0` |
| `inventory` | Goods in store: two numbers, the year before and this year. Left out: `0 0` |
| `receivables` | What customers owe: two numbers, the year before and this year. Left out: `0 0` |
| `cash` | Cash: two numbers, the year before and this year. Left out: `0 0` |
| `current_liabilities` | What is due within a year: two numbers, the year before and this year. Left out: `0 0` |
| `payables` | What is owed to suppliers: two numbers, the year before and this year. Left out: `0 0` |
| `debt` | Borrowed money: two numbers, the year before and this year. Left out: `0 0` |

```sh
blood-finance read_company --revenue '1000 1200' --operating_profit '150 200' --profit '90 130' --assets '800 900' --equity '400 500' --days 365
```

```
The company

                      year before  this year
  growth of revenue             -     20.00%
  growth of profit              -     44.44%
  gross margin            100.00%    100.00%
  EBITDA margin            15.00%     16.67%
  operating margin         15.00%     16.67%
  net margin                9.00%     10.83%
  return on equity         22.50%     26.00%
  return on assets         11.25%     14.44%
  return on capital        18.75%     22.22%
  asset turnover             1.25       1.33
  debt to equity             0.00       0.00
  net debt to EBITDA         0.00       0.00
  interest cover                -          -
  current ratio                 -          -
  quick ratio                   -          -
  cash ratio                    -          -
  inventory days                -          -
  receivable days            0.00       0.00
  payable days                  -          -
  cash cycle                    -          -

  interest cover: interest must be above 0
  current ratio: current liabilities must be above 0
  quick ratio: current liabilities must be above 0
  cash ratio: current liabilities must be above 0
  inventory days: cost of sales must be above 0
  payable days: purchases must be above 0
  cash cycle: cost of sales must be above 0
  both years use the balance at the end of the year, so that they can be compared
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#read_company?revenue=1000%201200&operating_profit=150%20200&profit=90%20130&assets=800%20900&equity=400%20500&days=365)

## explain_company

**How is one ratio of read_company worked out for this year?** It gives that ratio.

| Input | |
|---|---|
| `revenue` | Sales: two numbers, the year before and this year |
| `operating_profit` | Profit before interest and tax: two numbers, the year before and this year |
| `profit` | Profit after everything: two numbers, the year before and this year |
| `assets` | Everything that the company has: two numbers, the year before and this year |
| `equity` | What belongs to the owners: two numbers, the year before and this year |
| `days` | The length of the year that you count with, such as 365 |
| `ratio` | The name of the ratio as read_company shows it, such as net margin |
| `name` | The name of the company. Left out: `The company` |
| `cost_of_sales` | Cost of the goods sold: two numbers, the year before and this year. Left out: `0 0` |
| `depreciation` | Depreciation: two numbers, the year before and this year. Left out: `0 0` |
| `interest` | Interest paid: two numbers, the year before and this year. Left out: `0 0` |
| `current_assets` | What becomes money within a year: two numbers, the year before and this year. Left out: `0 0` |
| `inventory` | Goods in store: two numbers, the year before and this year. Left out: `0 0` |
| `receivables` | What customers owe: two numbers, the year before and this year. Left out: `0 0` |
| `cash` | Cash: two numbers, the year before and this year. Left out: `0 0` |
| `current_liabilities` | What is due within a year: two numbers, the year before and this year. Left out: `0 0` |
| `payables` | What is owed to suppliers: two numbers, the year before and this year. Left out: `0 0` |
| `debt` | Borrowed money: two numbers, the year before and this year. Left out: `0 0` |

```sh
blood-finance explain_company --revenue '1000 1200' --operating_profit '150 200' --profit '90 130' --assets '800 900' --equity '400 500' --days 365 --ratio 'net margin'
```

```
Net margin on a revenue of 1,200

  net margin   130 / 1,200 x 100 = 10.833333%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#explain_company?revenue=1000%201200&operating_profit=150%20200&profit=90%20130&assets=800%20900&equity=400%20500&days=365&ratio=net%20margin)
