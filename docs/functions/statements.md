# Statements

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## income_statement

**What did a company earn in the year (profit and loss)?** It gives the profit for the year, before other comprehensive income. The table "Profit and loss" has the columns line and amount: all lines, with expenses below 0, and the subtotals between them, each one after the lines that it adds up. The working has the subtotals: "gross profit" (revenue - cost), "operating profit" (+ income - expense), "profit before tax" (+ finance-income - finance-cost + associate), "profit from continuing business" (- tax) and "profit for the year" (+ discontinued). When there are lines of other-comprehensive, "total comprehensive income" follows. Groups without lines are 0. These are sums only, and nothing is rounded. Also known as `profit_and_loss`.

| Input | |
|---|---|
| `lines` | The lines in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `amount` | The amount above 0, for an income and for an expense; below 0 only when it goes the other way, such as tax that comes back. For associate, discontinued and other-comprehensive a profit is above 0 and a loss below 0 |
| in each row: `group` | Where the line belongs. `revenue` (sales), `cost` (cost of what was sold), `income` (other income of the business), `expense` (selling, offices, research and all other expenses of the business), `finance-income` (interest and dividends received), `finance-cost` (interest paid), `associate` (the share of the profit of associates, after their tax), `tax` (income tax), `discontinued` (the result of a stopped business, after tax), `other-comprehensive` (gains and losses that go past the profit, after tax) |

```sh
blood-finance income_statement --lines 'Sales=390000=revenue;Cost of sales=245000=cost;Other income=20667=income;Distribution=9000=expense;Administration=20000=expense;Other expenses=2100=expense;Interest=8000=finance-cost;Associates=35100=associate;Income tax=40417=tax'
```

```
Profit and loss

Profit and loss

  line                                amount
  Sales                             3,90,000
  Cost of sales                    -2,45,000
  gross profit                      1,45,000
  Other income                        20,667
  Distribution                        -9,000
  Administration                     -20,000
  Other expenses                      -2,100
  operating profit                  1,34,567
  Interest                            -8,000
  Associates                          35,100
  profit before tax                 1,61,667
  Income tax                         -40,417
  profit from continuing business   1,21,250
  profit for the year               1,21,250

Profit and loss

  gross profit                      3,90,000 - 2,45,000           = 1,45,000
  expenses                          -9,000 - 20,000 - 2,100       = -31,100
  operating profit                  1,45,000 + 20,667 - 31,100    = 1,34,567
  profit before tax                 1,34,567 + 0 - 8,000 + 35,100 = 1,61,667
  profit from continuing business   1,61,667 - 40,417             = 1,21,250
  profit for the year               1,21,250 + 0                  = 1,21,250
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#income_statement?lines=Sales%3D390000%3Drevenue%3BCost%20of%20sales%3D245000%3Dcost%3BOther%20income%3D20667%3Dincome%3BDistribution%3D9000%3Dexpense%3BAdministration%3D20000%3Dexpense%3BOther%20expenses%3D2100%3Dexpense%3BInterest%3D8000%3Dfinance-cost%3BAssociates%3D35100%3Dassociate%3BIncome%20tax%3D40417%3Dtax)

## balance_sheet

**What does a company own, what does it owe, and does the balance sheet balance?** It gives the total of all assets. The table "Balance sheet" has the columns line and amount. The working has "long-term assets", "current assets", "total assets", "equity", "long-term liabilities", "current liabilities", "equity and liabilities", "difference" (total assets less equity and liabilities; a balance sheet with a difference is not refused) and "working capital" (current assets less current liabilities). These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `lines` | The lines in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `amount` | The amount above 0, for assets and for liabilities; below 0 for what is taken away in its group, such as depreciation so far, or a loss carried forward in equity |
| in each row: `group` | Where the line belongs. `long-asset` (held for more than a year), `current-asset` (cash, and what becomes cash within a year), `equity` (capital, reserves and profits kept), `long-liability` (due after more than a year), `current-liability` (due within a year) |

```sh
blood-finance balance_sheet --lines 'Machines=500000=long-asset;Depreciation so far=-120000=long-asset;Stock=90000=current-asset;Cash=30000=current-asset;Capital=300000=equity;Profits kept=60000=equity;Bank loan=100000=long-liability;Suppliers=40000=current-liability'
```

```
Balance sheet

Balance sheet

  line                       amount
  Machines                 5,00,000
  Depreciation so far     -1,20,000
  long-term assets         3,80,000
  Stock                      90,000
  Cash                       30,000
  current assets           1,20,000
  total assets             5,00,000
  Capital                  3,00,000
  Profits kept               60,000
  equity                   3,60,000
  Bank loan                1,00,000
  long-term liabilities    1,00,000
  Suppliers                  40,000
  current liabilities        40,000
  equity and liabilities   5,00,000

Balance sheet

  long-term assets         5,00,000 - 1,20,000          = 3,80,000
  current assets           90,000 + 30,000              = 1,20,000
  total assets             3,80,000 + 1,20,000          = 5,00,000
  equity                   3,00,000 + 60,000            = 3,60,000
  long-term liabilities    1,00,000                     = 1,00,000
  current liabilities      40,000                       = 40,000
  equity and liabilities   3,60,000 + 1,00,000 + 40,000 = 5,00,000
  difference               5,00,000 - 5,00,000          = 0
                           the balance sheet balances
  working capital          1,20,000 - 40,000            = 80,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#balance_sheet?lines=Machines%3D500000%3Dlong-asset%3BDepreciation%20so%20far%3D-120000%3Dlong-asset%3BStock%3D90000%3Dcurrent-asset%3BCash%3D30000%3Dcurrent-asset%3BCapital%3D300000%3Dequity%3BProfits%20kept%3D60000%3Dequity%3BBank%20loan%3D100000%3Dlong-liability%3BSuppliers%3D40000%3Dcurrent-liability)

## cash_flow_indirect

**How did the profit become cash (cash flow statement, indirect method)?** It gives the change in cash: cash from operations + cash from investing + cash from financing, without the effect of exchange rates. Cash from operations is profit + non-cash - asset-rise + liability-rise + operating. The table "Cash flow" has the columns line and amount, with amounts as they change cash. After the three parts and "change in cash" the table goes on with the rows "cash at the start", "effect of exchange rates" (the lines of exchange added; only when there is one), "cash at the end" and, when closing is given and differs, "difference". The working has "cash from operations", "cash from investing", "cash from financing", "change in cash" (the three added), "effect of exchange rates" when there is such a line, and "cash at the end" (opening + change in cash + effect of exchange rates). With closing it also has "difference" (closing less cash at the end), which should be 0. These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `profit` | The profit that the statement starts from, after tax or before it; when it is before tax, the tax paid is a line of operating |
| `lines` | What makes cash differ from profit, and the other cash flows, in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `amount` | The amount; its sign is said at each group |
| in each row: `group` | Where the line belongs. `non-cash` (an expense that costs no cash, such as depreciation, above 0; a gain that brings none, or that belongs to investing, below 0), `asset-rise` (how much stock, customers' debts and other current assets rose; a fall is below 0), `liability-rise` (how much suppliers and other current liabilities rose; a fall is below 0), `operating` (other cash of operations; received above 0, paid below 0), `investing` (cash for assets and from their sale; received above 0, paid below 0), `financing` (cash from and to lenders and owners; received above 0, paid below 0), `exchange` (what exchange rates did to cash held in other currencies) |
| `opening` | Cash at the start. Left out: `0` |
| `closing` | Cash at the end as the books have it, to compare with. May be left out |

```sh
blood-finance cash_flow_indirect --profit 3350 --lines 'Depreciation=450=non-cash;Customers=500=asset-rise;Stock=-1050=asset-rise;Suppliers=-1740=liability-rise;Machines bought=-900=investing;Loan=250=financing;Dividend=-1200=financing' --opening 160
```

```
Cash flow, indirect

Cash flow

  line                  amount
  profit                 3,350
  Depreciation             450
  Customers               -500
  Stock                  1,050
  Suppliers             -1,740
  cash from operations   2,610
  Machines bought         -900
  cash from investing     -900
  Loan                     250
  Dividend              -1,200
  cash from financing     -950
  change in cash           760
  cash at the start        160
  cash at the end          920

Cash flow, from the profit

  rise of current assets   -500 + 1,050                  = 550
  cash from operations     3,350 + 450 + 550 - 1,740 + 0 = 2,610
  cash from investing      -900                          = -900
  cash from financing      250 - 1,200                   = -950
  change in cash           2,610 - 900 - 950             = 760
  cash at the end          160 + 760                     = 920
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_flow_indirect?profit=3350&lines=Depreciation%3D450%3Dnon-cash%3BCustomers%3D500%3Dasset-rise%3BStock%3D-1050%3Dasset-rise%3BSuppliers%3D-1740%3Dliability-rise%3BMachines%20bought%3D-900%3Dinvesting%3BLoan%3D250%3Dfinancing%3BDividend%3D-1200%3Dfinancing&opening=160)

## cash_flow_direct

**Where did cash come from and where did it go (cash flow statement, direct method)?** It gives the change in cash: cash from operations + cash from investing + cash from financing, without the effect of exchange rates. The table "Cash flow" has the columns line and amount. After the three parts and "change in cash" the table goes on with the rows "cash at the start", "effect of exchange rates" (the lines of exchange added; only when there is one), "cash at the end" and, when closing is given and differs, "difference". The working has "cash from operations", "cash from investing", "cash from financing", "change in cash" (the three added), "effect of exchange rates" when there is such a line, and "cash at the end" (opening + change in cash + effect of exchange rates). With closing it also has "difference" (closing less cash at the end), which should be 0. These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `lines` | Cash received and paid, in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `amount` | Cash received above 0, cash paid below 0 |
| in each row: `group` | Where the line belongs. `operating` (customers, suppliers, staff, tax), `investing` (assets bought and sold), `financing` (lenders and owners), `exchange` (what exchange rates did to cash held in other currencies) |
| `opening` | Cash at the start. Left out: `0` |
| `closing` | Cash at the end as the books have it, to compare with. May be left out |

```sh
blood-finance cash_flow_direct --lines 'From customers=30150=operating;To suppliers and staff=-27600=operating;Tax paid=-900=operating;Machines bought=-900=investing;Loan=250=financing;Dividend=-1200=financing' --opening 160 --closing -40
```

```
Cash flow, direct

Cash flow

  line                     amount
  From customers           30,150
  To suppliers and staff  -27,600
  Tax paid                   -900
  cash from operations      1,650
  Machines bought            -900
  cash from investing        -900
  Loan                        250
  Dividend                 -1,200
  cash from financing        -950
  change in cash             -200
  cash at the start           160
  cash at the end             -40

Cash flow, from cash received and paid

  cash from operations   30,150 - 27,600 - 900 = 1,650
  cash from investing    -900                  = -900
  cash from financing    250 - 1,200           = -950
  change in cash         1,650 - 900 - 950     = -200
  cash at the end        160 - 200             = -40
  difference             -40 + 40              = 0
                         it is what the books have
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_flow_direct?lines=From%20customers%3D30150%3Doperating%3BTo%20suppliers%20and%20staff%3D-27600%3Doperating%3BTax%20paid%3D-900%3Doperating%3BMachines%20bought%3D-900%3Dinvesting%3BLoan%3D250%3Dfinancing%3BDividend%3D-1200%3Dfinancing&opening=160&closing=-40)

## cash_flow_convert

**How do the lines of the profit and loss become cash received and paid (indirect turned into direct)?** It gives cash from operations: the sum of all lines as cash. Each line is amount - non_cash - asset_rise + liability_rise. The table "Cash by line" has the columns line, in the profit, without cash, rise of assets, rise of liabilities and cash, with the signs of the inputs, and a last row total. The working also starts from the profit (all amounts added) and comes to the same number: "profit", "without cash", "rise of assets", "rise of liabilities" and "cash from operations". These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `lines` | The lines of the profit and loss, each with its own changes; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is, such as customers or suppliers |
| in each row: `amount` | The line in the profit and loss: income above 0, expense below 0 |
| in each row: `non_cash` | The part of the amount that is no cash, with the sign of the amount: depreciation of 50 inside an expense is -50. Left out: `0` |
| in each row: `asset_rise` | How much the current assets of this line rose, such as customers' debts for sales, or stock for purchases; a fall is below 0. Left out: `0` |
| in each row: `liability_rise` | How much its current liabilities rose, such as suppliers for purchases; a fall is below 0. Left out: `0` |

```sh
blood-finance cash_flow_convert --lines 'Customers=30650=0=500;Suppliers and staff=-26910=-450=-1050=-1740;Tax=-300=0=0=-600'
```

```
Cash from operations, direct

Cash by line

  line                 in the profit  without cash  rise of assets  rise of liabilities     cash
  Customers                   30,650             0             500                    0   30,150
  Suppliers and staff        -26,910          -450          -1,050               -1,740  -27,150
  Tax                           -300             0               0                 -600     -900

  total                        3,440          -450            -550               -2,340    2,100

From the profit and loss to cash, line by line

  Customers              30,650 + 0 - 500 + 0          = 30,150
  Suppliers and staff    -26,910 + 450 + 1,050 - 1,740 = -27,150
  Tax                    -300 + 0 + 0 - 600            = -900
  profit                 30,650 - 26,910 - 300         = 3,440
  without cash           0 - 450 + 0                   = -450
  rise of assets         500 - 1,050 + 0               = -550
  rise of liabilities    0 - 1,740 - 600               = -2,340
  cash from operations   3,440 + 450 + 550 - 2,340     = 2,100
                         the cash of all lines added gives the same
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_flow_convert?lines=Customers%3D30650%3D0%3D500%3BSuppliers%20and%20staff%3D-26910%3D-450%3D-1050%3D-1740%3BTax%3D-300%3D0%3D0%3D-600)

## equity_changes

**How did the owners' equity change in the year, part by part?** It gives all equity at the end. The table "Changes in equity" has one column for each part of equity, in the order of opening, and a column total. Its rows are at the start, corrections, at the start corrected, profit for the year, other comprehensive income, shares, dividends, transfers, other changes and at the end; a row for which there is no change is left out, and "at the start corrected" is there only with a correction. Transfers between parts must add up to 0. These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `opening` | The parts of equity at the start of the year, such as capital and retained earnings; 20 at most, each name once |
| in each row: `part` | Its name |
| in each row: `amount` | The amount at the start; 0 for a part that is new |
| `changes` | What changed; 1000 at most |
| in each row: `part` | The part that changes, written as in opening |
| in each row: `why` | The reason. `correction` (a mistake of an earlier year, or a changed method), `profit` (profit or loss for the year), `other-comprehensive` (gains and losses that go past the profit), `shares` (shares issued, or bought back), `dividend` (paid or promised to the owners), `transfer` (from one part to another), `other` (anything else) |
| in each row: `amount` | As it changes the part: dividends, losses and shares bought back are below 0 |

```sh
blood-finance equity_changes --opening 'Capital=600000;Retained=118100;Reserves=-4000' --changes 'Retained=correction=400;Retained=profit=53200;Retained=dividend=-10000;Reserves=other-comprehensive=6400;Capital=shares=50000;Retained=transfer=-200;Reserves=transfer=200'
```

```
Changes in equity

Changes in equity

  what                         Capital  Retained  Reserves     total
  at the start                6,00,000  1,18,100    -4,000  7,14,100
  corrections                        0       400         0       400
  at the start corrected      6,00,000  1,18,500    -4,000  7,14,500
  profit for the year                0    53,200         0    53,200
  other comprehensive income         0         0     6,400     6,400
  shares                        50,000         0         0    50,000
  dividends                          0   -10,000         0   -10,000
  transfers                          0      -200       200         0
  at the end                  6,50,000  1,61,500     2,600  8,14,100

Changes in equity

  at the start                 6,00,000 + 1,18,100 - 4,000 = 7,14,100
  corrections                  0 + 400 + 0                 = 400
  at the start corrected       7,14,100 + 400              = 7,14,500
  profit for the year          0 + 53,200 + 0              = 53,200
  other comprehensive income   0 + 0 + 6,400               = 6,400
  shares                       50,000 + 0 + 0              = 50,000
  dividends                    0 - 10,000 + 0              = -10,000
  transfers                    0 - 200 + 200               = 0
  at the end                   6,50,000 + 1,61,500 + 2,600 = 8,14,100
                               the parts of equity added
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#equity_changes?opening=Capital%3D600000%3BRetained%3D118100%3BReserves%3D-4000&changes=Retained%3Dcorrection%3D400%3BRetained%3Dprofit%3D53200%3BRetained%3Ddividend%3D-10000%3BReserves%3Dother-comprehensive%3D6400%3BCapital%3Dshares%3D50000%3BRetained%3Dtransfer%3D-200%3BReserves%3Dtransfer%3D200)

## statements

**How do all statements of a company come out of its trial balance, and do they fit together?** It gives the profit for the year. Five tables, all made from the two trial balances. "Profit and loss", with the columns line, this year and year before: all accounts of profit and loss with expenses below 0, and the rows gross profit, operating profit, profit before tax and profit for the year. "Balance sheet", with the same columns: the accounts, and the rows long-term assets, current assets, total assets, retained earnings (retained + profit for the year - dividends), equity, long-term liabilities, current liabilities and equity and liabilities. "Cash flow" of this year, indirect, with the columns line and amount: it starts from the profit for the year, so interest and tax stay in operations; depreciation is added back, gains on sale are taken off, and the change of every other account since the year before is a cash flow: current-asset and current-liability in operations, fixed-asset and investment in investing, short-loan, long-loan, capital and dividends in financing; what is 0 has no line there. The rows that add up are cash from operations, cash from investing, cash from financing, change in cash, cash at the start and cash at the end. "Changes in equity", with the columns what, capital, retained earnings and total: at the start, profit for the year, shares, dividends, at the end. "Checks", with the columns check, difference and fits (yes or no): assets against equity and liabilities in both years, change in cash against the cash accounts, and retained earnings at the start against the end of the year before. The differences are total assets less equity and liabilities, for "balance sheet, this year" and "balance sheet, year before"; cash at the end less the cash accounts of this year, for "cash flow"; and retained earnings at the start of this year less those at the end of the year before, for "retained earnings". These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `trial` | The two trial balances, one row for each account. Debit is above 0 and credit below 0, and each of the two columns must add up to 0; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `account` | Its name, each one once |
| in each row: `group` | The kind of the account. `revenue` (sales), `cost` (cost of sales), `income` (other income), `expense` (other expenses, without depreciation), `depreciation` (depreciation and other write-offs of fixed assets in the year), `sale-gain` (gain (credit) or loss (debit) on fixed assets sold), `finance-income` (interest and dividends received), `finance-cost` (interest), `tax` (income tax), `cash` (cash and bank), `current-asset` (stock, customers and other current assets), `fixed-asset` (fixed assets, and the account with their depreciation so far), `investment` (shares and loans held for long), `current-liability` (suppliers, tax due and other current liabilities), `short-loan` (loans due within a year), `long-loan` (loans due later), `capital` (shares, share premium and reserves; every change counts as cash from or to the owners), `retained` (retained earnings at the start of each year, before its profit and its dividends), `dividend` (dividends of the year) |
| in each row: `now` | The balance at the end of this year, before the books are closed |
| in each row: `before` | The balance at the end of the year before, also before the books were closed. Left out: `0` |
| `sold` | What fixed assets that were sold in the year brought in cash; then they stand in a line of their own. Left out: `0` |

```
All statements from the trial balance

Profit and loss

  line                 this year  year before
  Sales                    5,000        4,000
  Cost of sales           -3,000       -2,500
  gross profit             2,000        1,500
  Wages                     -900         -800
  Depreciation              -200         -150
  operating profit           900          550
  Interest                   -50          -40
  profit before tax          850          510
  Tax                       -250         -150
  profit for the year        600          360

Balance sheet

  line                    this year  year before
  Machines                    2,500        2,000
  Depreciation so far          -550         -350
  long-term assets            1,950        1,650
  Customers                     700          500
  Cash                          650          460
  current assets              1,350          960
  total assets                3,300        2,610
  Capital                     1,000        1,000
  retained earnings           1,000          560
  equity                      2,000        1,560
  Bank loan                     700          600
  long-term liabilities         700          600
  Suppliers                     600          450
  current liabilities           600          450
  equity and liabilities      3,300        2,610

Cash flow

  line                           amount
  profit for the year               600
  Depreciation                      200
  Customers                        -200
  Suppliers                         150
  cash from operations              750
  fixed assets bought less sold    -500
  cash from investing              -500
  Bank loan                         100
  dividends                        -160
  cash from financing               -60
  change in cash                    190
  cash at the start                 460
... 42 more lines
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#statements?trial=Sales%3Drevenue%3D-5000%3D-4000%3BCost%20of%20sales%3Dcost%3D3000%3D2500%3BWages%3Dexpense%3D900%3D800%3BDepreciation%3Ddepreciation%3D200%3D150%3BInterest%3Dfinance-cost%3D50%3D40%3BTax%3Dtax%3D250%3D150%3BCash%3Dcash%3D650%3D460%3BCustomers%3Dcurrent-asset%3D700%3D500%3BMachines%3Dfixed-asset%3D2500%3D2000%3BDepreciation%20so%20far%3Dfixed-asset%3D-550%3D-350%3BSuppliers%3Dcurrent-liability%3D-600%3D-450%3BBank%20loan%3Dlong-loan%3D-700%3D-600%3BCapital%3Dcapital%3D-1000%3D-1000%3BRetained%3Dretained%3D-560%3D-240%3BDividends%3Ddividend%3D160%3D40)

## common_size

**What is every line in percent of sales or of all assets (common size)?** It gives the last line in percent of the base line: amount / amount of the base x 100. The table "Common size" has the columns line, amount and percent for every line, with 15 decimals in the data.

| Input | |
|---|---|
| `lines` | The lines of a profit and loss or of a balance sheet; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is, each name once |
| in each row: `amount` | The amount, with its sign |
| `base` | The line that is 100, such as sales or total assets, written as in lines (blanks around it do not count); its amount must be above 0 |

```sh
blood-finance common_size --lines 'Sales=250000;Cost of sales=-150000;Expenses=-62500;Profit=37500' --base Sales
```

```
Every line in percent of Sales

Common size

  line              amount  percent
  Sales           2,50,000   100.00
  Cost of sales  -1,50,000   -60.00
  Expenses         -62,500   -25.00
  Profit            37,500    15.00

Every line in percent of Sales

  Sales           2,50,000 / 2,50,000 x 100    = 100%
  Cost of sales   (-1,50,000) / 2,50,000 x 100 = -60%
  Expenses        (-62,500) / 2,50,000 x 100   = -25%
  Profit          37,500 / 2,50,000 x 100      = 15%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#common_size?lines=Sales%3D250000%3BCost%20of%20sales%3D-150000%3BExpenses%3D-62500%3BProfit%3D37500&base=Sales)

## trend_table

**How did the lines of a statement develop over several years, side by side?** It gives the first line in the last period, in percent of the first period. Three tables, each with a row for every line and a column for every period, both in the order in which they first appear: "Amounts", "Change in percent" (against the period before, and empty for the first one) and "Trend" (in percent of the first period). A percentage is empty when the amount that it is measured against is 0 or below, and an amount that is not given is empty too, with everything that needs it. There must be from 2 to 100 periods. The first line must have an amount above 0 in the first period, and one in the last. Percentages have 15 decimals in the data.

| Input | |
|---|---|
| `amounts` | One row for every line and period; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `line` | The line, such as sales |
| in each row: `period` | The period, such as 2024; the periods in the order of time. A line has one amount in a period |
| in each row: `amount` | The amount, with its sign |

```sh
blood-finance trend_table --amounts 'Sales=2022=200;Sales=2023=230;Sales=2024=260;Profit=2022=20;Profit=2023=18;Profit=2024=27'
```

```
Several periods side by side

Amounts

  line    2022  2023  2024
  Sales    200   230   260
  Profit    20    18    27

Change in percent

  line    2022    2023   2024
  Sales          15.00  13.04
  Profit        -10.00  50.00

Trend

  line      2022    2023    2024
  Sales   100.00  115.00  130.00
  Profit  100.00   90.00  135.00

Sales, the last period against the first one

  trend   260 / 200 x 100 = 130%
          the first period is 100%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#trend_table?amounts=Sales%3D2022%3D200%3BSales%3D2023%3D230%3BSales%3D2024%3D260%3BProfit%3D2022%3D20%3BProfit%3D2023%3D18%3BProfit%3D2024%3D27)

## restate_earlier

**How do earlier years look after a mistake is put right or a method is changed?** It gives what is added to the equity at the start of the last period, after tax (IAS 8): the effects of all periods before it. The effect of a period on profit is correction - correction x percent / 100, where the tax is rounded for each period by itself. The table "Restated" has the columns period, profit reported, effect on profit, profit restated, equity reported, effect on equity (all effects up to the end of that period, with before) and equity restated. All periods are corrected as if it had always been done right.

| Input | |
|---|---|
| `periods` | The periods in the order of time, as they were reported, the last one being the newest; 100 at most |
| in each row: `period` | Its name, each one once |
| in each row: `profit` | The profit after tax as reported |
| in each row: `equity` | The equity, or the retained earnings, at its end as reported |
| in each row: `correction` | What the correction adds to the profit of this period before tax; below 0 when it makes the profit smaller. Left out: `0` |
| `before` | What the correction adds before tax to the time before the first period. Left out: `0` |
| `percent` | The income tax on the correction, in percent from 0 to 100. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance restate_earlier --periods '2023=20000=34000=-6500;2024=23800=57800=0' --percent 30
```

```
Earlier periods put right

Restated

  period  profit reported  effect on profit  profit restated  equity reported  effect on equity  equity restated
  2023          20,000.00         -4,550.00        15,450.00        34,000.00         -4,550.00        29,450.00
  2024          23,800.00              0.00        23,800.00        57,800.00         -4,550.00        53,250.00

Earlier periods put right

  tax, before 2023              0 x 30 / 100        = 0.00
                                rounded to 2 places, half up
  effect, before 2023           0 + 0               = 0
  tax, 2023                     (-6,500) x 30 / 100 = -1,950.00
                                rounded to 2 places, half up
  effect, 2023                  -6,500 + 1,950      = -4,550
  equity at the start of 2024   0 - 4,550           = -4,550
  tax, 2024                     0 x 30 / 100        = 0.00
                                rounded to 2 places, half up
  effect, 2024                  0 + 0               = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#restate_earlier?periods=2023%3D20000%3D34000%3D-6500%3B2024%3D23800%3D57800%3D0&percent=30)

## segment_report

**Which parts of a company must be reported by themselves (segments)?** It gives how much of the outside sales the segments to report have, in percent. By IFRS 8 (and ASC 280) a segment is to be reported when it reaches 10% in one of three tests: its sales, outside and inside together, against those of all segments; its profit or loss, without the sign, against the larger one of all profits added and all losses added; its assets against those of all segments. The table "Segments" has the columns segment, sales in percent, profit in percent, assets in percent and report (yes or no); a percentage is empty when all segments together have 0. When the reported segments have less than 75% of the outside sales, a note says that more of them must be reported; which ones is the company's choice, so none is added. Without any outside sales the percentage has no meaning, and it is refused. Percentages have 15 decimals in the data.

| Input | |
|---|---|
| `segments` | The segments; 200 at most, each name once |
| in each row: `name` | Its name |
| in each row: `outside` | Sales to customers outside, 0 or more |
| in each row: `inside` | Sales to other segments, 0 or more |
| in each row: `profit` | Its profit, or its loss below 0 |
| in each row: `assets` | Its assets, 0 or more |

```sh
blood-finance segment_report --segments 'Cars=5000=0=200=4000;Engines=900=3000=-70=1500;Software=400=20=90=300;Finance=500=0=40=500;Other=100=0=5=40'
```

```
Segments that must be reported

Segments

  segment   sales in percent  profit in percent  assets in percent  report
  Cars                 50.40              59.70              63.09  yes
  Engines              39.31              20.90              23.66  yes
  Software              4.23              26.87               4.73  yes
  Finance               5.04              11.94               7.89  yes
  Other                 1.01               1.49               0.63  no

Segments that must be reported

  sales of all segments                       5,000 + 3,900 + 420 + 500 + 100                         = 9,920
                                              outside and inside together
  profit to measure against                   the larger one of 335 (all profits) and 70 (all losses) = 335
  assets of all segments                      4,000 + 1,500 + 300 + 500 + 40                          = 6,340
  sales to others                             5,000 + 900 + 400 + 500 + 100                           = 6,900
  sales to others of the segments to report   5,000 + 900 + 400 + 500                                 = 6,800
  reported                                    6,800 / 6,900 x 100                                     = 98.550725%
                                              75% or more, so these are enough
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#segment_report?segments=Cars%3D5000%3D0%3D200%3D4000%3BEngines%3D900%3D3000%3D-70%3D1500%3BSoftware%3D400%3D20%3D90%3D300%3BFinance%3D500%3D0%3D40%3D500%3BOther%3D100%3D0%3D5%3D40)

## interim_report

**What is the profit of a quarter or a half-year, with the tax rate of the whole year?** It gives the profit after tax of this part of the year. A line of this part is to_date - earlier. By IAS 34 the tax follows the rate that is expected for the whole year: tax from the start of the year = profit before tax x percent / 100, rounded; the tax of this part is that less earlier_tax, so a new expectation is caught up here. The same holds for a loss, where tax is below 0. The table "Part of the year" has the columns line, this part and year to date, with expenses below 0, and the rows profit before tax, tax and profit after tax.

| Input | |
|---|---|
| `lines` | The lines without income tax; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `group` | What it is. `income` (adds to the profit), `expense` (takes away from it) |
| in each row: `to_date` | The amount above 0 from the start of the year until now; below 0 only when it goes the other way, such as more goods sent back than sold |
| in each row: `earlier` | The amount from the start of the year until the last report; 0 in the first part of the year. Left out: `0` |
| `percent` | The tax expected for the whole year / the profit before tax expected for the whole year x 100; from 0 to 100 |
| `earlier_tax` | The tax in the reports of this year before this one. Without it, the earlier profit x percent / 100, rounded. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance interim_report --lines 'Sales=income=900000=400000;Costs=expense=700000=320000' --percent 25
```

```
Profit of a part of the year, with 25% tax expected for the whole year

Part of the year

  line                  this part  year to date
  Sales               5,00,000.00   9,00,000.00
  Costs              -3,80,000.00  -7,00,000.00
  profit before tax   1,20,000.00   2,00,000.00
  tax                  -30,000.00    -50,000.00
  profit after tax      90,000.00   1,50,000.00

Profit of a part of the year, with 25% tax expected for the whole year

  profit before tax, year to date   9,00,000 - 7,00,000 = 2,00,000
  profit before tax, earlier        4,00,000 - 3,20,000 = 80,000
  profit before tax                 2,00,000 - 80,000   = 1,20,000
  tax, year to date                 2,00,000 x 25 / 100 = 50,000.00
                                    rounded to 2 places, half up
  tax, earlier                      80,000 x 25 / 100   = 20,000.00
                                    rounded to 2 places, half up
  tax                               50,000 - 20,000     = 30,000
  profit after tax                  1,20,000 - 30,000   = 90,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#interim_report?lines=Sales%3Dincome%3D900000%3D400000%3BCosts%3Dexpense%3D700000%3D320000&percent=25)

## discontinued_part

**How is a stopped business shown apart from the rest (discontinued operations)?** It gives the one line for the stopped business after tax (IFRS 5): its income - its expenses - its tax + gain - gain_tax. The table "With and without the stopped business" has the columns line, whole company, stopped and going on, with expenses and tax below 0, and the rows profit before tax, profit after tax, gain of the sale after tax (gain - gain_tax; empty in the column going on), stopped business (in the column going on: the one line) and profit for the year (in the column going on: profit after tax of what goes on + that line). These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `lines` | The lines of the whole company; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `group` | What it is. `income` (adds to the profit), `expense` (takes away from it), `tax` (income tax) |
| in each row: `total` | The amount above 0 of the whole company, without the gain of the sale; below 0 only when it goes the other way, such as tax that comes back |
| in each row: `stopped` | The part of it that belongs to the stopped business, with the same signs. Left out: `0` |
| `gain` | The gain of selling the stopped business, or the loss below 0; also the write-down of its assets to what they will bring less the costs of the sale. Before tax. Left out: `0` |
| `gain_tax` | The income tax on that gain; below 0 when a loss saves tax. Left out: `0` |

```sh
blood-finance discontinued_part --lines 'Sales=income=100000=15000;Costs=expense=80000=17000;Tax=tax=5000=-500' --gain -3000 --gain_tax -750
```

```
Stopped business

With and without the stopped business

  line                        whole company  stopped  going on
  Sales                            1,00,000   15,000    85,000
  Costs                             -80,000  -17,000   -63,000
  profit before tax                  20,000   -2,000    22,000
  Tax                                -5,000      500    -5,500
  profit after tax                   15,000   -1,500    16,500
  gain of the sale after tax         -2,250   -2,250
  stopped business                            -3,750    -3,750
  profit for the year                12,750             12,750

Stopped business

  stopped business before tax   15,000 - 17,000 = -2,000
  its tax                       500             = 500
  stopped business after tax    -2,000 + 500    = -1,500
  gain of the sale after tax    -3,000 + 750    = -2,250
  stopped business              -1,500 - 2,250  = -3,750
                                one line after tax; its parts belong into the notes
  profit for the year           16,500 - 3,750  = 12,750
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#discontinued_part?lines=Sales%3Dincome%3D100000%3D15000%3BCosts%3Dexpense%3D80000%3D17000%3BTax%3Dtax%3D5000%3D-500&gain=-3000&gain_tax=-750)

## fund_flow

**Where did working capital come from and what was it used for (fund flow statement)?** It gives the change in working capital: current assets less current liabilities at the end, less the same at the start. The table "Working capital" has the columns account, before, now and effect (a current asset that rose and a current liability that fell are above 0), and a last row "working capital" with current assets less current liabilities. "Funds from operations" has the columns line and amount: profit + add-back - take-off. "Sources and uses" has the same columns: funds from operations and every source above 0, every use below 0, and a last row "sources less uses". The working has "working capital before", "working capital now", "change in working capital", "funds from operations", "sources less uses" and "difference" (sources less uses, less the change), which should be 0 and is not refused when it is not. These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `profit` | The profit of the year |
| `lines` | What belongs to the profit and what does not, and the long-term flows; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `amount` | The amount, 0 or more; below 0 it is refused, and belongs into the opposite group |
| in each row: `group` | Where the line belongs. `add-back` (taken off the profit without using funds, such as depreciation, or a loss on an asset sold), `take-off` (in the profit, but not from operations, such as a gain on an asset sold), `source` (shares issued, long loans taken, fixed assets sold (the whole price)), `use` (fixed assets bought, long loans paid back, dividends) |
| `balances` | The current assets and current liabilities; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | The account |
| in each row: `group` | What it is. `asset` (a current asset), `liability` (a current liability) |
| in each row: `before` | At the start, 0 or more; a bank account that is overdrawn is a liability |
| in each row: `now` | At the end, 0 or more |

```sh
blood-finance fund_flow --profit 50000 --lines 'Depreciation=12000=add-back;Gain on a machine sold=2000=take-off;Machine sold=10000=source;Shares issued=40000=source;Machines bought=70000=use;Dividend=15000=use' --balances 'Stock=asset=30000=45000;Customers=asset=25000=32000;Cash=asset=8000=13000;Suppliers=liability=20000=22000'
```

```
Fund flow

Working capital

  account          before     now  effect
  Stock            30,000  45,000  15,000
  Customers        25,000  32,000   7,000
  Cash              8,000  13,000   5,000
  Suppliers        20,000  22,000  -2,000

  working capital  43,000  68,000  25,000

Funds from operations

  line                    amount
  profit                  50,000
  Depreciation            12,000
  Gain on a machine sold  -2,000
  funds from operations   60,000

Sources and uses

  line                    amount
  funds from operations   60,000
  Machine sold            10,000
  Shares issued           40,000
  Machines bought        -70,000
  Dividend               -15,000
  sources less uses       25,000

Funds: where they came from and where they went

  working capital before      30,000 + 25,000 + 8,000 - 20,000  = 43,000
  working capital now         45,000 + 32,000 + 13,000 - 22,000 = 68,000
  change in working capital   68,000 - 43,000                   = 25,000
  funds from operations       50,000 + 12,000 - 2,000           = 60,000
  sources                     10,000 + 40,000                   = 50,000
  uses                        -70,000 - 15,000                  = -85,000
  sources less uses           60,000 + 50,000 - 85,000          = 25,000
  difference                  25,000 - 25,000                   = 0
                              sources less uses are the change in working capital
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#fund_flow?profit=50000&lines=Depreciation%3D12000%3Dadd-back%3BGain%20on%20a%20machine%20sold%3D2000%3Dtake-off%3BMachine%20sold%3D10000%3Dsource%3BShares%20issued%3D40000%3Dsource%3BMachines%20bought%3D70000%3Duse%3BDividend%3D15000%3Duse&balances=Stock%3Dasset%3D30000%3D45000%3BCustomers%3Dasset%3D25000%3D32000%3BCash%3Dasset%3D8000%3D13000%3BSuppliers%3Dliability%3D20000%3D22000)

## value_added_statement

**How much value did a company add, and who got it (value added statement)?** It gives the value added: sales + income - bought, and with net also - depreciation. The table "Value added" has the columns line and amount, with what is taken off below 0, then the row "gross value added" and, with net, depreciation and the row "net value added". The table "Who got it" has the columns line, amount and percent (of the value added, with 15 decimals in the data; empty when the value added is not above 0), and a last row total; with gross the depreciation is one of its lines, because it stays in the company. The working has "difference", the value added less all that was shared out; it should be 0 and is not refused when it is not. Apart from the percentages nothing is rounded.

| Input | |
|---|---|
| `lines` | The lines in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `amount` | The amount, 0 or more; only kept can be below 0 |
| in each row: `group` | Where the line belongs. `sales` (what customers paid for), `income` (other income), `bought` (materials and services bought from others), `depreciation` (depreciation of the year), `employees` (wages, pensions and all else for staff), `government` (taxes), `lenders` (interest), `owners` (dividends), `kept` (profit that stays in the company; a loss is below 0) |
| `by` | Is depreciation taken off first?. `gross` (no, it is a part of what is shared out), `net` (yes) |

```sh
blood-finance value_added_statement --lines 'Sales=500000=sales;Materials=260000=bought;Services=40000=bought;Depreciation=30000=depreciation;Wages=110000=employees;Taxes=20000=government;Interest=10000=lenders;Dividend=15000=owners;Kept=15000=kept' --by gross
```

```
Value added, gross

Value added

  line                  amount
  Sales               5,00,000
  Materials          -2,60,000
  Services             -40,000
  gross value added   2,00,000

Who got it

  line            amount  percent
  Wages         1,10,000    55.00
  Taxes           20,000    10.00
  Interest        10,000     5.00
  Dividend        15,000     7.50
  Depreciation    30,000    15.00
  Kept            15,000     7.50

  total         2,00,000   100.00

Value added, gross

  bought from others   -2,60,000 - 40,000                                    = -3,00,000
  gross value added    5,00,000 + 0 - 3,00,000                               = 2,00,000
  employees            1,10,000                                              = 1,10,000
  government           20,000                                                = 20,000
  lenders              10,000                                                = 10,000
  owners               15,000                                                = 15,000
  depreciation         30,000                                                = 30,000
  kept                 15,000                                                = 15,000
  shared out           1,10,000 + 20,000 + 10,000 + 15,000 + 30,000 + 15,000 = 2,00,000
  difference           2,00,000 - 2,00,000                                   = 0
                       all of it was shared out
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#value_added_statement?lines=Sales%3D500000%3Dsales%3BMaterials%3D260000%3Dbought%3BServices%3D40000%3Dbought%3BDepreciation%3D30000%3Ddepreciation%3BWages%3D110000%3Demployees%3BTaxes%3D20000%3Dgovernment%3BInterest%3D10000%3Dlenders%3BDividend%3D15000%3Downers%3BKept%3D15000%3Dkept&by=gross)

## trader_accounts

**What did a trader earn, and what do the trader's books look like at the end of the year (final accounts)?** It gives the net profit, or the net loss below 0. "Trading account": sales - returns - cost of goods sold, where that is opening stock + purchases - purchase returns + direct expenses - closing stock. "Profit and loss": gross profit + income - expenses, with the adjustments. "Balance sheet": fixed assets, current assets with the closing stock and prepaid expenses, against capital + net profit - drawings, loans and liabilities with unpaid expenses. All three tables have the columns line and amount, with what is taken off below 0; their rows that add up are cost of goods sold (below 0 in the table, above 0 in the working), gross profit, net profit, total assets, capital at the end, and capital and liabilities. The working has the same numbers. These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `trial` | The trial balance. All debits (opening-stock, purchases, sales-returns, direct, expense, drawings, fixed-asset and current-asset) must be equal to all credits (the rest); 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `amount` | The balance above 0 on the usual side of its group; below 0 on the other side, such as depreciation so far under fixed-asset |
| in each row: `group` | Where the line belongs. `opening-stock` (goods at the start of the year), `purchases` (goods bought), `purchase-returns` (goods sent back to suppliers), `direct` (expenses for the goods, such as freight in and wages in the workshop), `sales` (goods sold), `sales-returns` (goods that customers sent back), `income` (rent, interest and commission received), `expense` (all other expenses), `drawings` (what the trader took out), `fixed-asset` (machines, furniture, buildings), `current-asset` (customers, cash, bank), `capital` (the trader's capital at the start, with money added), `loan` (loans), `liability` (suppliers and others to pay) |
| `closing_stock` | The goods at the end of the year, 0 or more; they are not in the trial balance |
| `adjustments` | What is still to be put right at the end of the year; each one changes the profit and the balance sheet; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000. May be left out |
| in each row: `name` | What it is |
| in each row: `amount` | The amount, 0 or more |
| in each row: `group` | Where the line belongs. `unpaid` (an expense that is not paid yet), `prepaid` (an expense paid for the next year), `income-due` (income earned and not received yet), `income-early` (income received for the next year), `depreciation` (of fixed assets), `doubtful` (customers' debts that are lost or may be lost) |

```
Final accounts of a trader

Trading account

  line                   amount
  Sales                2,40,000
  Returns in             -4,000
  Opening stock         -20,000
  Purchases           -1,50,000
  Returns out             3,000
  Freight in             -5,000
  closing stock          25,000
  cost of goods sold  -1,47,000
  gross profit           89,000

Profit and loss

  line              amount
  gross profit      89,000
  Commission         2,000
  Rent             -12,000
  Salaries         -24,000
  Salaries unpaid   -2,000
  Rent prepaid       1,000
  Furniture         -4,000
  Doubtful debts    -1,500
  net profit        48,500

Balance sheet

  line                       amount
  Furniture                  40,000
  Furniture                  -4,000
  Customers                  30,000
  Cash                       15,000
  Doubtful debts             -1,500
  closing stock              25,000
  Rent prepaid                1,000
  total assets             1,05,500
  Capital                    45,000
  net profit                 48,500
  Drawings                  -10,000
  capital at the end         83,500
  Suppliers                  20,000
  Salaries unpaid             2,000
  capital and liabilities  1,05,500

Final accounts of a trader

  cost of goods sold        20,000 + 1,50,000 - 3,000 + 5,000 - 25,000                      = 1,47,000
  gross profit              2,40,000 - 4,000 - 1,47,000                                     = 89,000
  expenses                  -12,000 - 24,000                                                = -36,000
  net profit                89,000 + 2,000 + 0 + 0 - 36,000 - 2,000 + 1,000 - 4,000 - 1,500 = 48,500
  current assets            30,000 + 15,000                                                 = 45,000
  total assets              40,000 - 4,000 + 45,000 - 1,500 + 25,000 + 1,000 + 0            = 1,05,500
  capital at the end        45,000 + 48,500 - 10,000                                        = 83,500
  capital and liabilities   83,500 + 0 + 20,000 + 2,000 + 0                                 = 1,05,500
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#trader_accounts?trial=Opening%20stock%3D20000%3Dopening-stock%3BPurchases%3D150000%3Dpurchases%3BReturns%20out%3D3000%3Dpurchase-returns%3BFreight%20in%3D5000%3Ddirect%3BSales%3D240000%3Dsales%3BReturns%20in%3D4000%3Dsales-returns%3BRent%3D12000%3Dexpense%3BSalaries%3D24000%3Dexpense%3BCommission%3D2000%3Dincome%3BDrawings%3D10000%3Ddrawings%3BFurniture%3D40000%3Dfixed-asset%3BCustomers%3D30000%3Dcurrent-asset%3BCash%3D15000%3Dcurrent-asset%3BCapital%3D45000%3Dcapital%3BSuppliers%3D20000%3Dliability&closing_stock=25000&adjustments=Salaries%20unpaid%3D2000%3Dunpaid%3BRent%20prepaid%3D1000%3Dprepaid%3BFurniture%3D4000%3Ddepreciation%3BDoubtful%20debts%3D1500%3Ddoubtful)

## profit_by_part

**What does each branch, project, customer or product earn?** It gives the profit of all parts together: sales - own costs - shared costs. The table "Profit by part" has the columns part, sales, own costs, before shared costs, shared costs, profit and profit in percent (of its sales, with 15 decimals in the data; empty when the sales are 0 or below), and a last row total. The shared costs are shared out so that the rounded shares add up to them exactly: each share is cut off at places, and the units left over go to the parts that lost most by the cut, the first one in the list when they are equal.

| Input | |
|---|---|
| `parts` | The branches, projects, customers or products; 1000 at most, and amounts have 10 decimals at most and are not above 1000000000000000 |
| in each row: `name` | Its name |
| in each row: `sales` | Its sales |
| in each row: `costs` | The costs that belong to this part alone, above 0; below 0 only when more came back than was paid |
| in each row: `key` | Only when shared costs go by key: how much this part is counted, such as its area or its staff, 0 or more. May be left out |
| `shared` | Costs that belong to all parts together, such as the head office; 0 or more, with no more decimals than places. Left out: `0` |
| `by` | How the shared costs are shared out. `sales` (in the ratio of the sales, which must not be below 0 then), `key` (in the ratio of the column key), `equal` (the same for each part); left out: `sales` |
| `places` | The decimals of a share, from 0 to 10. Left out: `2` |

```sh
blood-finance profit_by_part --parts 'North=500000=350000;South=300000=240000;Online=200000=110000' --shared 100000
```

```
Profit by part

Profit by part

  part           sales    own costs  before shared costs  shared costs       profit  profit in percent
  North    5,00,000.00  3,50,000.00          1,50,000.00     50,000.00  1,00,000.00              20.00
  South    3,00,000.00  2,40,000.00            60,000.00     30,000.00    30,000.00              10.00
  Online   2,00,000.00  1,10,000.00            90,000.00     20,000.00    70,000.00              35.00

  total   10,00,000.00  7,00,000.00          3,00,000.00   1,00,000.00  2,00,000.00              20.00

Profit by part

  North                 5,00,000 - 3,50,000 - 50,000    = 1,00,000
  South                 3,00,000 - 2,40,000 - 30,000    = 30,000
  Online                2,00,000 - 1,10,000 - 20,000    = 70,000
  profit of all parts   10,00,000 - 7,00,000 - 1,00,000 = 2,00,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#profit_by_part?parts=North%3D500000%3D350000%3BSouth%3D300000%3D240000%3BOnline%3D200000%3D110000&shared=100000)

## compare_periods

**How does this month, quarter and year so far compare with the one before and with last year?** It gives the sum of the year so far. The table "Comparison" has the rows month, quarter to date and year to date, and the columns period, now, before, change, change in percent, a year ago, change in a year and change in a year in percent. Only whole months count: everything from the 1st of the first month to the last day of the month of on. "Before" is the month before, and for the quarter the same number of months from the start of the quarter before; it is empty for the year. "A year ago" is the same months of the year before. Quarters count from the first month of the year. Dates without an amount count as 0, and amounts outside these periods are left out. A percentage is the change / the earlier amount x 100, with 15 decimals in the data, and empty when the earlier amount is 0 or below.

| Input | |
|---|---|
| `amounts` | The amounts with their dates, in any order; 10000 at most |
| `on` | Any day in the last month that counts |
| `first_month` | The month in which the year starts: 1 for January, 4 for April. Left out: `1` |

```sh
blood-finance compare_periods --amounts '2025-04-30=100 2025-05-31=110 2026-01-31=120 2026-02-28=125 2026-03-31=130 2026-04-30=140 2026-05-31=150' --on 2026-05-31 --first_month 4
```

```
Compared at the end of 2026-05

Comparison

  period           now  before  change  change in percent  a year ago  change in a year  change in a year in percent
  month            150     140      10               7.14         110                40                        36.36
  quarter to date  290     245      45              18.37         210                80                        38.10
  year to date     290                                            210                80                        38.10

Compared at the end of 2026-05

  month                         150       = 150
  month, before                 140       = 140
  month, a year ago             110       = 110
  quarter to date               140 + 150 = 290
  quarter to date, before       120 + 125 = 245
  quarter to date, a year ago   100 + 110 = 210
  year to date                  140 + 150 = 290
  year to date, a year ago      100 + 110 = 210
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#compare_periods?amounts=2025-04-30%3D100%202025-05-31%3D110%202026-01-31%3D120%202026-02-28%3D125%202026-03-31%3D130%202026-04-30%3D140%202026-05-31%3D150&on=2026-05-31&first_month=4)

## income_statement_groups

**How does the profit and loss look in the new groups of IFRS 18?** It gives the operating profit. The table "Profit and loss" has the columns line and amount, sorted by group. The working has "operating profit" (all lines of operating), "profit before financing and income taxes" (+ investing), "profit before income taxes" (+ financing), "profit from continuing business" (+ tax) and "profit for the year" (+ discontinued). IFRS 18 asks for the first two and the last one, for years that begin in 2027 or later. These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `lines` | The lines in any order. A bank, an insurer or an investment company has in operating much that others have in investing or financing; the standard says what, and the caller chooses the group; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `amount` | Income above 0 and expense below 0, in every group |
| in each row: `group` | Where the line belongs. `operating` (everything that belongs to no other group), `investing` (income from associates, from cash and from assets that earn by themselves, such as shares, bonds and rented property), `financing` (interest on loans, leases and pensions), `tax` (income tax), `discontinued` (the result of a stopped business, after tax) |

```sh
blood-finance income_statement_groups --lines 'Sales=367000=operating;Cost of sales=-241600=operating;Selling=-28900=operating;Offices=-25900=operating;Associates=3200=investing;Interest received=2200=investing;Interest on loans=-7800=financing;Interest on leases=-3000=financing;Income tax=-16300=tax;Stopped business=-5500=discontinued'
```

```
Profit and loss in the groups of IFRS 18

Profit and loss

  line                                         amount
  Sales                                      3,67,000
  Cost of sales                             -2,41,600
  Selling                                     -28,900
  Offices                                     -25,900
  operating profit                             70,600
  Associates                                    3,200
  Interest received                             2,200
  profit before financing and income taxes     76,000
  Interest on loans                            -7,800
  Interest on leases                           -3,000
  profit before income taxes                   65,200
  Income tax                                  -16,300
  profit from continuing business              48,900
  Stopped business                             -5,500
  profit for the year                          43,400

Profit and loss in the groups of IFRS 18

  operating profit                           3,67,000 - 2,41,600 - 28,900 - 25,900 = 70,600
  investing                                  3,200 + 2,200                         = 5,400
  profit before financing and income taxes   70,600 + 5,400                        = 76,000
  financing                                  -7,800 - 3,000                        = -10,800
  profit before income taxes                 76,000 - 10,800                       = 65,200
  profit from continuing business            65,200 - 16,300                       = 48,900
  profit for the year                        48,900 - 5,500                        = 43,400
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#income_statement_groups?lines=Sales%3D367000%3Doperating%3BCost%20of%20sales%3D-241600%3Doperating%3BSelling%3D-28900%3Doperating%3BOffices%3D-25900%3Doperating%3BAssociates%3D3200%3Dinvesting%3BInterest%20received%3D2200%3Dinvesting%3BInterest%20on%20loans%3D-7800%3Dfinancing%3BInterest%20on%20leases%3D-3000%3Dfinancing%3BIncome%20tax%3D-16300%3Dtax%3BStopped%20business%3D-5500%3Ddiscontinued)

## government_funds

**What did each fund of a town or a state receive and spend, and what is left in it?** It gives what is left in all funds together at the end. The table "Funds" has one column for each fund, in the order of opening, and a column total. Its rows are revenue, spending (below 0), revenue less spending, transfers, borrowing, change, at the start and at the end; all rows are always there. Transfers between the funds must add up to 0. The table "Lines" has the columns line, fund and amount as it changes the fund; first all lines of revenue, then spending, transfer and borrowing, each in the order in which they were given. A note names every fund that ends below 0. These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `opening` | The funds with what was in them at the start; 50 at most, each name once |
| in each row: `fund` | Its name, such as general or roads |
| in each row: `amount` | The amount at the start |
| `lines` | What came in and went out; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `fund` | Its fund, written as in opening |
| in each row: `group` | What it does. `revenue` (taxes, fees, grants; 0 or more), `spending` (wages, services, buildings, interest, revenue and loans paid back; 0 or more), `transfer` (from one fund to another; above 0 in the fund that gets it, below 0 in the fund that gives it), `borrowing` (loans taken, 0 or more) |
| in each row: `amount` | The amount |

```sh
blood-finance government_funds --opening 'General=50000;Roads=12000' --lines 'Property tax=General=revenue=300000;Fuel tax=Roads=revenue=60000;Schools=General=spending=240000;Repairs=Roads=spending=110000;To roads=General=transfer=-30000;From general=Roads=transfer=30000;Bond=Roads=borrowing=20000'
```

```
Funds

Funds

  what                     General      Roads      total
  revenue                 3,00,000     60,000   3,60,000
  spending               -2,40,000  -1,10,000  -3,50,000
  revenue less spending     60,000    -50,000     10,000
  transfers                -30,000     30,000          0
  borrowing                      0     20,000     20,000
  change                    30,000          0     30,000
  at the start              50,000     12,000     62,000
  at the end                80,000     12,000     92,000

Lines

  line          fund        amount
  Property tax  General   3,00,000
  Fuel tax      Roads       60,000
  Schools       General  -2,40,000
  Repairs       Roads    -1,10,000
  To roads      General    -30,000
  From general  Roads       30,000
  Bond          Roads       20,000

Funds

  revenue        3,00,000 + 60,000    = 3,60,000
  spending       -2,40,000 - 1,10,000 = -3,50,000
  transfers      -30,000 + 30,000     = 0
  borrowing      0 + 20,000           = 20,000
  change         30,000 + 0           = 30,000
  at the start   50,000 + 12,000      = 62,000
  at the end     80,000 + 12,000      = 92,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#government_funds?opening=General%3D50000%3BRoads%3D12000&lines=Property%20tax%3DGeneral%3Drevenue%3D300000%3BFuel%20tax%3DRoads%3Drevenue%3D60000%3BSchools%3DGeneral%3Dspending%3D240000%3BRepairs%3DRoads%3Dspending%3D110000%3BTo%20roads%3DGeneral%3Dtransfer%3D-30000%3BFrom%20general%3DRoads%3Dtransfer%3D30000%3BBond%3DRoads%3Dborrowing%3D20000)
