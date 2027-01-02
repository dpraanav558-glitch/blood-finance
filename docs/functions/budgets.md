# Budgets

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## flexible_budget

**What should costs and profit be at another level of activity, and how far is the real result from that?** It gives the profit at the last level: all income less all costs. Each line at a level is fixed + for_one x level, rounded. The table "Budgets" has the column line and one column for each level, named at 8000, with the lines in their order and the last row profit. When every line has real, there is the table "Differences", with the columns line, budget (first level), flexible budget (last level), activity, real, spending, together and word, and the last row profit. activity = flexible budget - budget and spending = real - flexible budget for income and profit, and the other way round for costs, so that above 0 is good for the profit; together = activity + spending, and word (favourable or adverse) is about together. The working has "income", "costs" and "profit" at the last level, and with real also "real profit", "activity difference" and "spending difference".

| Input | |
|---|---|
| `lines` | The lines of the budget, each name once; 500 at most |
| in each row: `name` | The line |
| in each row: `kind` | What it is. `income` (money that is earned), `cost` (money that is spent) |
| in each row: `fixed` | The part that does not change with the activity, 0 or more. Left out: `0` |
| in each row: `for_one` | The part for each unit of activity, 0 or more. Left out: `0` |
| in each row: `real` | What it really was, for the last level; for all lines or for none. May be left out |
| `levels` | The levels of activity, such as units, hours or percent, each one once and none below 0; 12 at most. The first one is the budget, and the last one is the real level |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance flexible_budget --lines 'Sales=income==50=445000;Material=cost==20=182000;Power=cost=10000=2=27500;Rent=cost=60000==61000' --levels '10000 9000'
```

```
Flexible budget

Budgets

  line         at 10000      at 9000
  Sales     5,00,000.00  4,50,000.00
  Material  2,00,000.00  1,80,000.00
  Power       30,000.00    28,000.00
  Rent        60,000.00    60,000.00

  profit    2,10,000.00  1,82,000.00

Differences

  line           budget  flexible budget    activity         real   spending    together  word
  Sales     5,00,000.00      4,50,000.00  -50,000.00  4,45,000.00  -5,000.00  -55,000.00  adverse
  Material  2,00,000.00      1,80,000.00   20,000.00  1,82,000.00  -2,000.00   18,000.00  favourable
  Power       30,000.00        28,000.00    2,000.00    27,500.00     500.00    2,500.00  favourable
  Rent        60,000.00        60,000.00        0.00    61,000.00  -1,000.00   -1,000.00  adverse

  profit    2,10,000.00      1,82,000.00  -28,000.00  1,74,500.00  -7,500.00  -35,500.00  adverse

Flexible budget

  Sales                 0 + 50 x 9,000                        = 4,50,000.00
  Material              0 + 20 x 9,000                        = 1,80,000.00
  Power                 10,000 + 2 x 9,000                    = 28,000.00
  Rent                  60,000 + 0 x 9,000                    = 60,000.00
  income                4,50,000                              = 4,50,000
  costs                 1,80,000 + 28,000 + 60,000            = 2,68,000
  real profit           4,45,000 - 1,82,000 - 27,500 - 61,000 = 1,74,500
  activity difference   1,82,000 - 2,10,000                   = -28,000
  spending difference   1,74,500 - 1,82,000                   = -7,500
  profit                4,50,000 - 2,68,000                   = 1,82,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#flexible_budget?lines=Sales%3Dincome%3D%3D50%3D445000%3BMaterial%3Dcost%3D%3D20%3D182000%3BPower%3Dcost%3D10000%3D2%3D27500%3BRent%3Dcost%3D60000%3D%3D61000&levels=10000%209000)

## functional_budgets

**What must I make, buy and pay in wages for the sales that I plan?** It gives what the purchases of all materials cost. For each product: making = quantity + closing - opening. For each material: need = making x quantity of the use, added for all products; buying = need + closing - opening. Making and buying must not be below 0; when stock is larger than what is needed, it is refused with the reason. The tables are "Sales" (product, quantity, price, sales), "Making" (product, sales, closing, opening, making), "Materials" (material, need, closing, opening, buying, price, cost), when there are materials, and "Wages" (product, making, hours, rate, wages), which has only the products with hours and is left out when there are none; hours = making x hours of one. Sales, costs and wages have a last row total. The working has "sales", "wages", "need of ..." for each material and "purchases". Each amount of money (quantity x price) is rounded, and the totals are sums of rounded amounts. Quantities are not rounded.

| Input | |
|---|---|
| `products` | The products, each name once; 100 at most. Quantities are 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `name` | The product |
| in each row: `quantity` | How many are to be sold |
| in each row: `price` | The price of one |
| in each row: `opening` | The stock at the start. Left out: `0` |
| in each row: `closing` | The stock that is wanted at the end. Left out: `0` |
| in each row: `hours` | The hours of work for one piece. Left out: `0` |
| in each row: `rate` | The wage for an hour. Left out: `0` |
| `materials` | The materials, each name once; 100 at most. May be left out |
| in each row: `name` | The material |
| in each row: `price` | The price of one unit |
| in each row: `opening` | The stock at the start. Left out: `0` |
| in each row: `closing` | The stock that is wanted at the end. Left out: `0` |
| `uses` | Which product takes how much of which material; each pair once. May be left out |
| in each row: `product` | The name of the product |
| in each row: `material` | The name of the material |
| in each row: `quantity` | How much of it one piece takes, above 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance functional_budgets --products 'Table=1000=900=100=150=2=50;Chair=4000=300=500=300=0.5=50' --materials 'Wood=40=2000=1500;Screws=0.5=10000=12000' --uses 'Table=Wood=5;Chair=Wood=2;Table=Screws=16;Chair=Screws=8'
```

```
Budgets for sales, making, buying and wages

Sales

  product  quantity  price         sales
  Table       1,000    900   9,00,000.00
  Chair       4,000    300  12,00,000.00

  total                     21,00,000.00

Making

  product  sales  closing  opening  making
  Table    1,000      150      100   1,050
  Chair    4,000      300      500   3,800

Materials

  material    need  closing  opening  buying  price         cost
  Wood      12,850    1,500    2,000  12,350     40  4,94,000.00
  Screws    47,200   12,000   10,000  49,200    0.5    24,600.00

  total                                              5,18,600.00

Wages

  product  making  hours  rate        wages
  Table     1,050  2,100    50  1,05,000.00
  Chair     3,800  1,900    50    95,000.00

  total                         2,00,000.00

Budgets for sales, making, buying and wages

  sales of Table     1,000 x 900              = 9,00,000.00
  making of Table    1,000 + 150 - 100        = 1,050
  wages for Table    1,050 x 2 x 50           = 1,05,000.00
  sales of Chair     4,000 x 300              = 12,00,000.00
  making of Chair    4,000 + 300 - 500        = 3,800
  wages for Chair    3,800 x 0.5 x 50         = 95,000.00
  sales              9,00,000 + 12,00,000     = 21,00,000
  need of Wood       1,050 x 5 + 3,800 x 2    = 12,850
  buying of Wood     12,850 + 1,500 - 2,000   = 12,350
  cost of Wood       12,350 x 40              = 4,94,000.00
  need of Screws     1,050 x 16 + 3,800 x 8   = 47,200
  buying of Screws   47,200 + 12,000 - 10,000 = 49,200
  cost of Screws     49,200 x 0.5             = 24,600.00
  wages              1,05,000 + 95,000        = 2,00,000
  purchases          4,94,000 + 24,600        = 5,18,600
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#functional_budgets?products=Table%3D1000%3D900%3D100%3D150%3D2%3D50%3BChair%3D4000%3D300%3D500%3D300%3D0.5%3D50&materials=Wood%3D40%3D2000%3D1500%3BScrews%3D0.5%3D10000%3D12000&uses=Table%3DWood%3D5%3BChair%3DWood%3D2%3BTable%3DScrews%3D16%3BChair%3DScrews%3D8)

## cash_budget

**How much cash will I have at the end of each period, and when must I borrow?** It gives the cash at the end of the last period. Each amount moves as its shares say: the first share in the period of the amount, the second one in the next period, and so on; without shares all of it moves in its own period, rounded as well. The parts are rounded so that they add up: each one is the rounded (amount x all shares so far / 100) less the parts before it. What would move after the last period is not in the cash. Shares may add up to less than 100; the rest never comes. The cash of a period before a loan is: cash at the start + what comes in - what goes out - interest, where interest = (the loan owed at the start of the period) x percent_period / 100, rounded, and paid in the period. With minimum: when that is below minimum, the difference is borrowed at the end of the period; when it is above minimum and a loan is owed, the loan is paid back with what is above minimum, as far as it is owed. With a step above 0, a new loan is raised to a whole multiple of step, and a payment back is cut to a whole multiple of step, unless all of the loan can be paid back. Without minimum there is no new loan and nothing is paid back, and the cash may be below 0. The table "Cash" has the column line and a column period 1, period 2, ... for each period. Its rows are at the start, each line (money that goes out with a minus), change (all lines added), interest (with a minus), new loan, paid back (with a minus), at the end, and loan owed; the four rows about the loan are there only with minimum or loan. The working has "period 1" and so on with the cash at the end of each one, "lowest cash" and, with shares, "still to come" and "still to pay" for what moves after the last period.

| Input | |
|---|---|
| `lines` | What comes in and goes out, each name once; 200 at most. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | The line |
| in each row: `kind` | Which way the money goes. `in` (it comes in), `out` (it goes out) |
| in each row: `amounts` | One amount for each period, in order, with blanks between them; none below 0; the same number for all lines, 60 at most |
| in each row: `shares` | The part that moves in the same period, in the next one, and so on, in percent, such as 20 50 30; 24 at most, together 100 at most. May be left out |
| `opening` | The cash at the start; may be below 0. Left out: `0` |
| `minimum` | The cash that must always be there, 0 or more; leave it out for no new loans. May be left out |
| `loan` | The loan for the gap that is owed at the start, 0 or more. Left out: `0` |
| `percent_period` | The interest on that loan for one period (not for a year), in percent, from 0 to 100. Left out: `0` |
| `step` | New loans are whole multiples of this, 0 for any amount. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance cash_budget --lines 'Sales=in=100000 120000 90000=40 60;Old bills=in=50000 0 0;Purchases=out=70000 60000 50000=0 100;Wages=out=30000 32000 30000;Machine=out=0 40000 0' --opening 20000 --minimum 10000 --percent_period 1 --step 1000
```

```
Cash budget

Cash

  line            period 1     period 2     period 3
  at the start   20,000.00    80,000.00    46,000.00
  Sales          40,000.00  1,08,000.00  1,08,000.00
  Old bills      50,000.00         0.00         0.00
  Purchases           0.00   -70,000.00   -60,000.00
  Wages         -30,000.00   -32,000.00   -30,000.00
  Machine             0.00   -40,000.00         0.00
  change         60,000.00   -34,000.00    18,000.00
  interest            0.00         0.00         0.00
  new loan            0.00         0.00         0.00
  paid back           0.00         0.00         0.00
  at the end     80,000.00    46,000.00    64,000.00
  loan owed           0.00         0.00         0.00

Cash budget

  period 1        20,000 + 60,000         = 80,000
  period 2        80,000 - 34,000         = 46,000
  period 3        46,000 + 18,000         = 64,000
  lowest cash     the lowest of 3 periods = 46,000
                  at the end of period 2
  still to come   54,000                  = 54,000
  still to pay    50,000                  = 50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_budget?lines=Sales%3Din%3D100000%20120000%2090000%3D40%2060%3BOld%20bills%3Din%3D50000%200%200%3BPurchases%3Dout%3D70000%2060000%2050000%3D0%20100%3BWages%3Dout%3D30000%2032000%2030000%3BMachine%3Dout%3D0%2040000%200&opening=20000&minimum=10000&percent_period=1&step=1000)

## master_budget

**What will a whole business look like: sales, making, buying, wages, cash, profit and balance sheet in one plan?** It gives the profit after tax of all periods. Everything is worked out for each period, and every amount of money is rounded where it arises. SALES: sales x price. MAKING: sales + closing stock - opening stock, at least 0. The closing stock of a period is stock_percent of the sales of the next period, and closing in the last one; stock that is there and not needed stays. BUYING: need (making x uses) + closing stock - opening stock, at least 0, with the same rule for the stock. WAGES: making x hours x rate. OVERHEADS of a period: fixed + for_one x pieces (made, for making; sold, for selling) + for_hour x hours of work, rounded as one amount, and depreciation, which costs no cash and is taken as given, not rounded. COST OF ONE piece made, not rounded: its materials at their price + hours x rate + its part of all making overheads of all periods, which are shared by hours of work, or by pieces when no hours are worked at all. STOCK: materials stand at their price, goods made at the cost of one, and goods that were there at opening_cost; the oldest goods go out first, so closing stock is from the new ones as far as there are enough. COST OF SALES: opening stock of goods + materials used (opening + bought - closing, in money) + wages + making overheads - closing stock of goods. PROFIT: sales - cost of sales - selling overheads - interest; tax is tax_percent of it, rounded, and 0 for a loss. CASH: sales come in by collected and purchases are paid by paid; the opening bills move as given; wages and overheads without depreciation are paid in their period; others move as given. The parts are rounded so that they add up: each one is the rounded (amount x all shares so far / 100) less the parts before it. The cash of a period before a loan is: cash at the start + what comes in - what goes out - interest, where interest = (the loan owed at the start of the period) x percent_period / 100, rounded, and paid in the period. With minimum: when that is below minimum, the difference is borrowed at the end of the period; when it is above minimum and a loan is owed, the loan is paid back with what is above minimum, as far as it is owed. With a step above 0, a new loan is raised to a whole multiple of step, and a payment back is cut to a whole multiple of step, unless all of the loan can be paid back. Without minimum there is no new loan and nothing is paid back, and the cash may be below 0. Tax on this profit is owed at the end; only others with tax pays tax. BALANCE SHEET at the end: cash, customers (not yet paid), materials, goods, fixed assets (opening + bought - depreciation) against suppliers, loans, tax owed, capital and profits kept. Profits kept at the start are what the opening assets are above the opening debts and capital. The tables are "Sales" (product and a column for each period and total), "Making", "Buying" (quantities), "Cost of one" (product, materials, wages, overheads, cost), "Costs" (purchases, wages, making overheads, depreciation in making, selling overheads, depreciation in selling), "Cash", "Profit" (line, amount) and "Balance sheet" (line, at the start, at the end). Left out are: the table Buying without materials, the rows of old bills in Cash when they are 0, the rows interest, new loan, paid back and loan owed without minimum and loan, and lines of the balance sheet that are 0 at both ends. The working has "sales", "cost of sales", "gross profit", "profit before tax", "tax", "profit after tax", "cash at the end", "all assets" and "all debts and capital".

| Input | |
|---|---|
| `products` | The products, each name once; 30 at most |
| in each row: `name` | The product |
| in each row: `price` | The price of one |
| in each row: `sales` | How many are sold in each period, in order, with blanks between; the same number of periods for all, from 1 to 24 |
| in each row: `hours` | The hours of work for one piece. Left out: `0` |
| in each row: `rate` | The wage for an hour. Left out: `0` |
| in each row: `opening` | The stock at the start, in pieces. Left out: `0` |
| in each row: `opening_cost` | What one piece of that stock cost. Left out: `0` |
| in each row: `stock_percent` | The stock at the end of a period, in percent of the sales of the next period, from 0 to 1000. Left out: `0` |
| in each row: `closing` | The stock at the end of the last period, in pieces. Left out: `0` |
| `materials` | The materials, each name once; 50 at most. May be left out |
| in each row: `name` | The material |
| in each row: `price` | The price of one unit, also for the stock at the start |
| in each row: `opening` | The stock at the start. Left out: `0` |
| in each row: `stock_percent` | The stock at the end of a period, in percent of the need of the next period, from 0 to 1000. Left out: `0` |
| in each row: `closing` | The stock at the end of the last period. Left out: `0` |
| `uses` | Which product takes how much of which material; each pair once. May be left out |
| in each row: `product` | The name of the product |
| in each row: `material` | The name of the material |
| in each row: `quantity` | How much of it one piece takes, above 0 |
| `overheads` | The overheads, each name once; 100 at most. May be left out |
| in each row: `name` | The overhead |
| in each row: `kind` | Where it belongs. `making` (to the cost of the goods), `selling` (to selling and the office, a cost of the period) |
| in each row: `fixed` | The amount for each period. Left out: `0` |
| in each row: `for_one` | The amount for each piece. Left out: `0` |
| in each row: `for_hour` | The amount for each hour of work. Left out: `0` |
| in each row: `depreciation` | Depreciation for each period. Left out: `0` |
| `others` | Other money that moves, each name once; 50 at most. May be left out |
| in each row: `name` | What it is |
| in each row: `kind` | What it is for. `asset` (fixed assets bought), `loan` (a loan of its own, taken or paid back), `capital` (money of the owners), `dividend` (paid to the owners), `tax` (tax paid) |
| in each row: `amounts` | One amount for each period; above 0 comes in, below 0 goes out |
| `collected` | The part of the sales that is paid in the same period, in the next one, and so on, in percent, together 100. Left out: `100` |
| `paid` | The same for purchases of materials. Left out: `100` |
| `receivables` | What customers owe at the start: what comes in of it in period 1, 2, .... May be left out |
| `payables` | What is owed to suppliers at the start: what is paid of it in period 1, 2, .... May be left out |
| `fixed_assets` | The fixed assets at the start. Left out: `0` |
| `tax_owed` | The tax that is owed at the start. Left out: `0` |
| `capital` | The capital of the owners at the start, without profits kept. Left out: `0` |
| `tax_percent` | The tax on the profit, from 0 to 100. Left out: `0` |
| `opening` | The cash at the start; may be below 0. Left out: `0` |
| `minimum` | The cash that must always be there, 0 or more; leave it out for no new loans. May be left out |
| `loan` | The loan for the gap that is owed at the start, 0 or more. Left out: `0` |
| `percent_period` | The interest on that loan for one period (not for a year), in percent, from 0 to 100. Left out: `0` |
| `step` | New loans are whole multiples of this, 0 for any amount. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```
Master budget for 4 periods

Sales

  line    period 1   period 2   period 3   period 4        total
  Lamp   50,000.00  60,000.00  55,000.00  65,000.00  2,30,000.00

  total  50,000.00  60,000.00  55,000.00  65,000.00  2,30,000.00

Making

  line  period 1  period 2  period 3  period 4  total
  Lamp     1,020     1,190     1,120     1,290  4,620

Buying

  line   period 1  period 2  period 3  period 4   total
  Steel     3,274     3,528     3,462     3,696  13,960

Cost of one

  product  materials   wages  overheads     cost
  Lamp       12.0000  6.0000     5.3290  23.3290

Costs

  line                      period 1   period 2   period 3   period 4      total
  purchases                13,096.00  14,112.00  13,848.00  14,784.00  55,840.00
  wages                     6,120.00   7,140.00   6,720.00   7,740.00  27,720.00
  making overheads          5,020.00   5,190.00   5,120.00   5,290.00  20,620.00
  depreciation in making    1,000.00   1,000.00   1,000.00   1,000.00   4,000.00
  selling overheads         8,000.00   8,400.00   8,200.00   8,600.00  33,200.00
  depreciation in selling     500.00     500.00     500.00     500.00   2,000.00

Cash

  line                     period 1    period 2    period 3    period 4
  at the start            15,000.00   31,312.00   32,978.00   55,958.00
  from the sales          30,000.00   56,000.00   57,000.00   61,000.00
  from old bills          18,000.00        0.00        0.00        0.00
  purchases               -6,548.00  -13,604.00  -13,980.00  -14,316.00
  old bills of suppliers  -6,000.00        0.00        0.00        0.00
  wages                   -6,120.00   -7,140.00   -6,720.00   -7,740.00
  making overheads        -5,020.00   -5,190.00   -5,120.00   -5,290.00
  selling overheads       -8,000.00   -8,400.00   -8,200.00   -8,600.00
  Machine                      0.00  -20,000.00        0.00        0.00
  change                  16,312.00    1,666.00   22,980.00   25,054.00
  interest                     0.00        0.00        0.00        0.00
  new loan                     0.00        0.00        0.00        0.00
  paid back                    0.00        0.00        0.00        0.00
... 64 more lines
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#master_budget?products=Lamp%3D50%3D1000%201200%201100%201300%3D0.5%3D12%3D100%3D28%3D10%3D120&materials=Steel%3D4%3D500%3D20%3D600&uses=Lamp%3DSteel%3D3&overheads=Factory%3Dmaking%3D4000%3D1%3D%3D1000%3BOffice%3Dselling%3D6000%3D2%3D%3D500&others=Machine%3Dasset%3D0%20-20000%200%200&collected=60%2040&paid=50%2050&receivables=18000&payables=6000&fixed_assets=90000&capital=80000&tax_percent=25&opening=15000&minimum=10000&percent_period=1)

## rolling_budget

**How do I move a budget on by some periods, and build the new periods from the old ones or from zero?** It gives the profit (all income less all costs) of the new budget. The budget has n periods, and done of them are over. The new budget has the periods done + 1 to done + n: the periods that are left keep their amounts, and done new ones are added. A new amount is, in this order: the one in next, when the line has next; otherwise the amount of the period n periods earlier x (1 + percent / 100), rounded, when the line has percent; otherwise 0, as in zero-base budgeting, where nothing is carried on that nobody asks for. The amount n periods earlier is the real one when the line has real, otherwise the one of the budget. The table "New budget" has the columns line, period 3 and so on, and total, and the last row profit. The table "Done", when a line has real, has the columns line, budget, real, difference (good for the profit above 0) and word for the periods that are over, for those lines. The working has "income", "costs" and "profit".

| Input | |
|---|---|
| `lines` | The lines, each name once; 500 at most. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | The line |
| in each row: `kind` | What it is. `income` (money that is earned), `cost` (money that is spent) |
| in each row: `amounts` | The budget: one amount for each period, with blanks between; the same number for all lines, from 1 to 60 |
| in each row: `real` | What it really was in the periods that are over, one for each of them. May be left out |
| in each row: `percent` | By how much the amount grows from one round to the next, in percent, from -100 to 1000. May be left out |
| in each row: `next` | The amounts of the new periods, one for each, argued for from zero. May be left out |
| `done` | How many periods are over, from 1 to the number of periods |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance rolling_budget --lines 'Sales=income=100 110 120 130=104=5;Wages=cost=40 40 42 42=41=3;Adverts=cost=10 10 10 10==' --done 1
```

```
Rolling budget, moved on by 1 period

New budget

  line     period 2  period 3  period 4  period 5   total
  Sales      110.00    120.00    130.00    109.20  469.20
  Wages       40.00     42.00     42.00     42.23  166.23
  Adverts     10.00     10.00     10.00      0.00   30.00

  profit      60.00     68.00     78.00     66.97  272.97

Done

  line   budget    real  difference  word
  Sales  100.00  104.00        4.00  favourable
  Wages   40.00   41.00       -1.00  adverse

Rolling budget, moved on by 1 period

  Sales, period 5   104 x (100 + 5) / 100   = 109.20
  Sales             110 + 120 + 130 + 109.2 = 469.2
  Wages, period 5   41 x (100 + 3) / 100    = 42.23
  Wages             40 + 42 + 42 + 42.23    = 166.23
  Adverts           10 + 10 + 10 + 0        = 30
                    nobody asked for the new periods, so they are 0
  income            469.2                   = 469.2
  costs             166.23 + 30             = 196.23
  profit            469.2 - 196.23          = 272.97
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rolling_budget?lines=Sales%3Dincome%3D100%20110%20120%20130%3D104%3D5%3BWages%3Dcost%3D40%2040%2042%2042%3D41%3D3%3BAdverts%3Dcost%3D10%2010%2010%2010%3D%3D&done=1)

## activity_ratios

**How busy, how fast and how full was the work, against the plan?** It gives the activity ratio in percent: standard_hours / budget_hours x 100. The working has also "efficiency ratio" = standard_hours / hours x 100, "capacity ratio" = hours / budget_hours x 100, "calendar ratio" = days / budget_days x 100 (with both days), "planned use of capacity" = budget_hours / most_hours x 100 and "real use of capacity" = hours / most_hours x 100 (with most_hours). Activity ratio = efficiency ratio x capacity ratio / 100. Nothing is rounded; 15 decimals are kept.

| Input | |
|---|---|
| `standard_hours` | The hours that the real output should have taken, 0 or more |
| `hours` | The hours really worked, above 0 |
| `budget_hours` | The planned hours, above 0 |
| `days` | The real working days, 0 or more; together with budget_days. May be left out |
| `budget_days` | The planned working days, above 0. May be left out |
| `most_hours` | The hours that could be worked at most, above 0. May be left out |

```sh
blood-finance activity_ratios --standard_hours 9600 --hours 9000 --budget_hours 10000 --days 24 --budget_days 25 --most_hours 12000
```

```
Activity, efficiency and capacity

  efficiency ratio          9,600 / 9,000 x 100   = 106.666667%
                            above 100 the work went faster than the standard
  capacity ratio            9,000 / 10,000 x 100  = 90%
  calendar ratio            24 / 25 x 100         = 96%
  planned use of capacity   10,000 / 12,000 x 100 = 83.333333%
  real use of capacity      9,000 / 12,000 x 100  = 75%
  activity ratio            9,600 / 10,000 x 100  = 96%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#activity_ratios?standard_hours=9600&hours=9000&budget_hours=10000&days=24&budget_days=25&most_hours=12000)

## spread_budget

**How do I spread the budget of a year over its months, when some months are stronger?** It gives the sum of all lines. Each amount is shared out by the weights, and the rounded parts add up to it exactly: see split_rounded, whose rule of the largest remainder this is. The table "Months" has the columns line, one for each period and total, and a last row total. The columns are period 1, period 2, ..., or the names of the months (January, ...) when first_month is given; then there must be 12 weights. The working has one line for each period with the sum of its amounts, and "total".

| Input | |
|---|---|
| `lines` | The lines, each name once; 200 at most |
| in each row: `name` | The line |
| in each row: `amount` | The amount of the year, with no more decimals than places; below 0 for money that goes out |
| in each row: `weights` | Weights for this line alone, as many as in weights. May be left out |
| `weights` | How strong each period is: last year's numbers, percents, or 1 1 1 for equal parts; none below 0 and not all 0; from 1 to 60 |
| `first_month` | The month in which the year begins: 1 for January to 12 for December. May be left out |
| `places` | The number of decimals of each part, from 0 to 10. Left out: `2` |

```sh
blood-finance spread_budget --lines 'Sales=1200000;Rent=240000=1 1 1 1 1 1 1 1 1 1 1 1' --weights '5 5 6 7 8 9 9 10 12 13 9 7' --first_month 4 --places 0
```

```
Budget of a year, month by month

Months

  line    April     May    June      July    August  September   October  November  December   January  February     March      total
  Sales  60,000  60,000  72,000    84,000    96,000   1,08,000  1,08,000  1,20,000  1,44,000  1,56,000  1,08,000    84,000  12,00,000
  Rent   20,000  20,000  20,000    20,000    20,000     20,000    20,000    20,000    20,000    20,000    20,000    20,000   2,40,000

  total  80,000  80,000  92,000  1,04,000  1,16,000   1,28,000  1,28,000  1,40,000  1,64,000  1,76,000  1,28,000  1,04,000  14,40,000

Budget of a year, month by month

  April       60,000 + 20,000      = 80,000
  May         60,000 + 20,000      = 80,000
  June        72,000 + 20,000      = 92,000
  July        84,000 + 20,000      = 1,04,000
  August      96,000 + 20,000      = 1,16,000
  September   1,08,000 + 20,000    = 1,28,000
  October     1,08,000 + 20,000    = 1,28,000
  November    1,20,000 + 20,000    = 1,40,000
  December    1,44,000 + 20,000    = 1,64,000
  January     1,56,000 + 20,000    = 1,76,000
  February    1,08,000 + 20,000    = 1,28,000
  March       84,000 + 20,000      = 1,04,000
  total       12,00,000 + 2,40,000 = 14,40,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#spread_budget?lines=Sales%3D1200000%3BRent%3D240000%3D1%201%201%201%201%201%201%201%201%201%201%201&weights=5%205%206%207%208%209%209%2010%2012%2013%209%207&first_month=4&places=0)

## cash_projection

**How much cash will I have in the next weeks or months, from the bills and orders that are open today?** It gives the cash at the end of the last period. Each item is expected on due + late days, with amount x chance / 100, rounded. Period 1 begins on from. The next ones begin every week, every two weeks, or on the same day every 1, 3, 6 or 12 months after from (the last day of a month that is too short). An item that is expected before from counts in period 1, because it is overdue. One that is expected after the last period is left out. The table "Cash" has the columns period, from, to, at the start, in, out and at the end. The table "Items" has the columns item, expected (the date), amount (rounded, with a minus for money that goes out) and period (its number, or later). The working has one line for each period with the cash at its end, "lowest cash" with its period, and "later" for what was left out (in less out).

| Input | |
|---|---|
| `items` | The open bills and orders; 2000 at most |
| in each row: `name` | What it is |
| in each row: `kind` | Which way the money goes. `in` (it comes in), `out` (it goes out) |
| in each row: `due` | The day on which it is due |
| in each row: `amount` | The amount, 0 or more. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `late` | How many days after the due date it usually moves, 3650 at most. Left out: `0` |
| in each row: `chance` | How sure it is, in percent, from 0 to 100. Left out: `100` |
| `opening` | The cash on the morning of from; may be below 0 |
| `from` | The first day |
| `every` | How long a period is. `week` (7 days), `fortnight` (14 days), `month` (1 month), `quarter` (3 months), `half-year` (6 months), `year` (12 months); left out: `week` |
| `count` | How many periods, from 1 to 120. Left out: `13` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance cash_projection --items 'Bill 12=in=2026-04-10=50000=7;Order 7=in=2026-05-15=80000==60;Rent=out=2026-05-01=20000;Supplier=out=2026-04-03=35000' --opening 25000 --from 2026-04-06 --every month --count 2
```

```
Cash from 2026-04-06

Cash

  period  from        to          at the start         in        out  at the end
       1  2026-04-06  2026-05-05     25,000.00  50,000.00  55,000.00   20,000.00
       2  2026-05-06  2026-06-05     20,000.00  48,000.00       0.00   68,000.00

Items

  item      expected        amount  period
  Bill 12   2026-04-17   50,000.00       1
  Order 7   2026-05-15   48,000.00       2
  Rent      2026-05-01  -20,000.00       1
  Supplier  2026-04-03  -35,000.00       1

Cash from 2026-04-06

  period 1      25,000 + 50,000 - 55,000 = 20,000
  period 2      20,000 + 48,000 + 0      = 68,000
  lowest cash   the lowest of 2 periods  = 20,000
                at the end of period 1
  later         0                        = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_projection?items=Bill%2012%3Din%3D2026-04-10%3D50000%3D7%3BOrder%207%3Din%3D2026-05-15%3D80000%3D%3D60%3BRent%3Dout%3D2026-05-01%3D20000%3BSupplier%3Dout%3D2026-04-03%3D35000&opening=25000&from=2026-04-06&every=month&count=2)
