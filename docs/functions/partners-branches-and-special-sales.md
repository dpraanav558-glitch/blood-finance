# Partners, branches and special sales

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## partnership

**What does each partner get when the profit is shared, when one joins or leaves, or when the firm is closed?** It gives depends on event. share: the profit that is left for the ratio after interest and salaries. join, change: the goodwill that moves between the partners. leave: what the firm owes to those who leave. close: the gain on the assets that are sold, realised - assets - expenses, below 0 for a loss. The table "capital accounts" has one row for each partner, with the capital before, each change, and the capital after, and a row total. Rules. share: interest on capital = capital x capital_percent / 100, and none on a capital below 0; interest on drawings = drawings x drawings_percent / 100 x drawings_months / 12, which the partner pays to the firm; the profit + interest on drawings - interest on capital - salaries is shared by share. When the profit together with the interest on drawings does not reach for interest on capital and salaries, the input short decides. The table "appropriation account" shows all this with debits and credits. join, leave, change: revaluation and reserves go to the old partners by share; goodwill x (old part - new part) goes to those whose part gets smaller, and is taken from those whose part grows; the old and the new parts are in the table "ratios", above 0 for a sacrifice and below 0 for a gain. brings is added to the capital. Goodwill itself does not stay in the books. close: the gain and the reserves are shared by share; a partner with a number in can_pay, also 0, counts as insolvent: this one pays can_pay at most and bears nothing for others, and the others bear what is missing, by the input shortfall; the last column is the money that each one gets, or pays in when it is below 0, and all of it together is the cash that is left after the liabilities. The tables "realisation account" and "cash account" show the sale and the money. Each share is rounded, and the last one that is not 0 takes what is left.

| Input | |
|---|---|
| `event` | What happens. `share` (the profit of a year is shared), `join` (somebody new comes in), `leave` (somebody goes, with a new_share of 0), `change` (only the ratio changes), `close` (the firm is closed) |
| `partners` | The partners; 50 at most |
| in each row: `partner` | The name; each one once |
| in each row: `capital` | The balance of the capital account before; below 0 when the partner owes the firm money. Left out: `0` |
| in each row: `share` | The share of the profit as a number of the ratio, such as 3 and 2 in 3:2; not below 0. Left out: `0` |
| in each row: `new_share` | The number in the new ratio; for join, leave and change. Left out, it is the same number as share; then those who stay keep their ratio among themselves. Somebody new has a share of 0 or none. May be left out |
| in each row: `drawings` | What was taken out in the year; for share. Left out: `0` |
| in each row: `salary` | The salary or commission that was agreed; for share. Left out: `0` |
| in each row: `brings` | The money that is paid in, for capital and for goodwill together; for join, leave and change. Left out: `0` |
| in each row: `can_pay` | Only for close and for a partner who is insolvent: what can still be paid in, not below 0. May be left out |
| `profit` | For share: the profit of the year before all this; below 0 for a loss. Left out: `0` |
| `capital_percent` | For share: interest on capital, in percent a year. Left out: `0` |
| `drawings_percent` | For share: interest on drawings, in percent a year. Left out: `0` |
| `drawings_months` | For share: how many months the drawings were out on average, from 0 to 12. With the same sum each month it is 6.5 at the start, 6 in the middle and 5.5 at the end of a month. Left out: `6` |
| `short` | For share: what happens when the profit does not reach for interest on capital and salaries. `reduce` (each of them is cut in the same proportion, and with a loss there are none), `full` (they are paid in full, and the loss that comes out is shared); left out: `reduce` |
| `goodwill` | For join, leave and change: what the goodwill of the whole firm is worth. Left out: `0` |
| `revaluation` | For join, leave and change: the gain on assets and liabilities at their new values, below 0 for a loss. Left out: `0` |
| `reserves` | Reserves and old profits that are shared now; below 0 for old losses. Left out: `0` |
| `cash` | For close: the cash in the books. Left out: `0` |
| `assets` | For close: what all other assets are worth in the books. Left out: `0` |
| `realised` | For close: what they brought. Left out: `0` |
| `liabilities` | For close: what is owed to others than the partners. Left out: `0` |
| `expenses` | For close: what the closing cost. Left out: `0` |
| `shortfall` | For close: how the others bear what an insolvent partner can't pay. `ratio` (by their shares of the profit), `garner_murray` (by their capitals before the closing, with the reserves (Garner v Murray); those with no capital bear nothing); left out: `ratio` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance partnership --event share --partners 'Asha=100000=3==12000;Ravi=60000=2===24000' --profit 100000 --capital_percent 10 --drawings_percent 12 --drawings_months 6
```

```
Profit of the partners

capital accounts

  partner  capital before  interest on capital     salary  part of the profit    drawings  interest on drawings  capital after
  Asha        1,00,000.00            10,000.00       0.00           36,432.00  -12,000.00               -720.00    1,33,712.00
  Ravi          60,000.00             6,000.00  24,000.00           24,288.00        0.00                  0.00    1,14,288.00

  total       1,60,000.00            16,000.00  24,000.00           60,720.00  -12,000.00               -720.00    2,48,000.00

appropriation account

  line                              debit       credit
  profit of the year                       1,00,000.00
  interest on drawings, Asha                    720.00
  interest on capital, Asha     10,000.00
  interest on capital, Ravi      6,000.00
  salary, Ravi                  24,000.00
  part of the profit, Asha      36,432.00
  part of the profit, Ravi      24,288.00

  total                       1,00,720.00  1,00,720.00

Profit of 1,00,000 for 2 partners

  interest on drawings, Asha         12,000 x 12 / 100 x 6 / 12              = 720
  interest on capital, Asha          1,00,000 x 10 / 100                     = 10,000
  interest on capital, Ravi          60,000 x 10 / 100                       = 6,000
  to be shared                       1,00,000 + 720                          = 1,00,720
  interest on capital and salaries   all together                            = 40,000
  part of the profit, Asha           60,720 x 3 / 5                          = 36,432
  part of the profit, Ravi           60,720 x 2 / 5                          = 24,288
  all capitals after                 the last column of the capital accounts = 2,48,000
  shared by the ratio                1,00,720 - 40,000                       = 60,720.00
  check                              debits 1,00,720 - credits 1,00,720      = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#partnership?event=share&partners=Asha%3D100000%3D3%3D%3D12000%3BRavi%3D60000%3D2%3D%3D%3D24000&profit=100000&capital_percent=10&drawings_percent=12&drawings_months=6)

## partner_death

**What does a firm owe to the family of a partner who died?** It gives what the executors get: the capital - drawings + interest on the capital for the months + the part of reserves, revaluation and the insurance policy + the part of the goodwill + the part of the profit since the last balance sheet. Profit until then: profit_year x months / 12, or with sales_year and sales_until profit_year / sales_year x sales_until; only the part of it is rounded. The policy (joint life policy) brings policy - policy_in_books to all partners by share. The goodwill x share is taken from the others in the ratio in which they gain: new part less old part, where without new_share they keep their ratio. The table "capital accounts" has all partners: reserves, revaluation and the policy change all of them, goodwill too; the interest and the profit until the death are only those of the partner who died, and are booked against "Profit and loss suspense". The table "ratios" has the old and the new part of each partner. Each share is rounded, and the last one that is not 0 takes what is left.

| Input | |
|---|---|
| `partners` | All partners, with the one who died; 50 at most |
| in each row: `partner` | The name; each one once |
| in each row: `capital` | The balance of the capital account before; below 0 when the partner owes the firm money. Left out: `0` |
| in each row: `share` | The share of the profit as a number of the ratio, such as 3 and 2 in 3:2; not below 0. Left out: `0` |
| in each row: `new_share` | The number in the ratio after the death; left out, it is the same as share. May be left out |
| in each row: `drawings` | What the partner who died took out since the last balance sheet. Left out: `0` |
| `who` | The partner who died, written as in the list |
| `months` | The months since the last balance sheet, from 0 to 12, such as 3 or 2.5 |
| `profit_year` | The profit of a whole year on which the estimate stands: that of the last year, or an average; below 0 for a loss. Left out: `0` |
| `sales_year` | The sales of that year, to estimate by sales and not by time. May be left out |
| `sales_until` | The sales from the last balance sheet to the death; with sales_year. May be left out |
| `capital_percent` | Interest on the capital in percent a year. Left out: `0` |
| `goodwill` | What the goodwill of the whole firm is worth, not below 0. Left out: `0` |
| `revaluation` | The gain on assets at their new values, below 0 for a loss. Left out: `0` |
| `reserves` | Reserves and old profits. Left out: `0` |
| `policy` | What the insurance pays on the joint life policy, not below 0. Left out: `0` |
| `policy_in_books` | What the policy is worth in the books, not below 0. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance partner_death --partners 'Asha=100000=3;Ravi=80000=2;Meera=60000=1' --who Ravi --months 3 --profit_year 120000 --goodwill 90000 --reserves 30000 --policy 60000
```

```
What is owed to the executors of Ravi

ratios

  partner  old part  new part  sacrifice  as a fraction
  Asha          0.5      0.75      -0.25  -1/4
  Ravi     0.333333         0   0.333333  1/3
  Meera    0.166667      0.25  -0.083333  -1/12

capital accounts

  partner  capital before   reserves     policy    goodwill  profit until then  capital after
  Asha        1,00,000.00  15,000.00  30,000.00  -22,500.00               0.00    1,22,500.00
  Ravi          80,000.00  10,000.00  20,000.00   30,000.00          10,000.00    1,50,000.00
  Meera         60,000.00   5,000.00  10,000.00   -7,500.00               0.00      67,500.00

  total       2,40,000.00  30,000.00  60,000.00        0.00          10,000.00    3,40,000.00

Ravi died 3 months after the last balance sheet

  reserves, Asha             30,000 x 3 / 6                             = 15,000
  reserves, Ravi             30,000 x 2 / 6                             = 10,000
  reserves, Meera            30,000 x 1 / 6                             = 5,000
  the policy brings          60,000 - 0                                 = 60,000
  policy, Asha               60,000 x 3 / 6                             = 30,000
  policy, Ravi               60,000 x 2 / 6                             = 20,000
  policy, Meera              60,000 x 1 / 6                             = 10,000
  goodwill, Asha             90,000 x (3 / 6 - 3 / 4)                   = -22,500
  goodwill, Ravi             90,000 x (2 / 6 - 0 / 4)                   = 30,000
  goodwill, Meera            90,000 x (1 / 6 - 1 / 4)                   = -7,500
  profit until then          1,20,000 x 3 / 12 x 2 / 6                  = 10,000
  profit and loss suspense   0 + 10,000                                 = 10,000
                             a debit until the profit of the year is known
  owed to the executors      80,000 + 10,000 + 20,000 + 30,000 + 10,000 = 1,50,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#partner_death?partners=Asha%3D100000%3D3%3BRavi%3D80000%3D2%3BMeera%3D60000%3D1&who=Ravi&months=3&profit_year=120000&goodwill=90000&reserves=30000&policy=60000)

## piecemeal_payments

**When a firm is closed bit by bit, who gets the money each time some comes in?** It gives what the partners lose in the end: all capitals less all that they got. Each time the liabilities are paid first, and the rest goes to the partners. surplus: those whose capital is highest for their share are paid first, until all capitals stand in the ratio of the shares (surplus capital method, also called highest relative capital). maximum_loss: each time it is assumed that no more money comes: the whole loss is shared by share, a partner whose capital would fall below 0 gets nothing, and the others bear this by their capitals at the start, as in Garner v Murray; the rest of each capital is paid out. The table "payments" has for each receipt the amount, what the liabilities get, and what each partner gets, and a row total. The table "partners" has the capital, what was paid, and the loss. Each share is rounded, and the last one that is not 0 takes what is left.

| Input | |
|---|---|
| `partners` | The partners; 50 at most |
| in each row: `partner` | The name; each one once |
| in each row: `capital` | The capital with its part of all reserves, not below 0 |
| in each row: `share` | The share of the profit as a number of the ratio, above 0 |
| `liabilities` | What is owed to others, with the costs of the closing; not below 0 |
| `receipts` | The money that comes in, in order, with the cash at the start as the first one; none below 0; 200 at most. All together must not be more than the liabilities and the capitals |
| `by` | How the partners are paid. `surplus` (the highest capital for its share first), `maximum_loss` (as if each payment were the last one); left out: `surplus` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance piecemeal_payments --partners 'Asha=50000=2;Ravi=30000=2;Meera=10000=1' --liabilities 20000 --receipts '30000 25000 20000'
```

```
A firm closed bit by bit

payments

  receipt     amount  liabilities       Asha       Ravi     Meera
  1        30,000.00    20,000.00  10,000.00       0.00      0.00
  2        25,000.00         0.00  17,500.00   7,500.00      0.00
  3        20,000.00         0.00   8,500.00   8,500.00  3,000.00

  total    75,000.00    20,000.00  36,000.00  16,000.00  3,000.00

partners

  partner    capital       paid       loss
  Asha     50,000.00  36,000.00  14,000.00
  Ravi     30,000.00  16,000.00  14,000.00
  Meera    10,000.00   3,000.00   7,000.00

  total    90,000.00  55,000.00  35,000.00

Payments bit by bit, by surplus capital

  receipt 1, for the partners   30,000 - 20,000 = 10,000
  receipt 2, for the partners   25,000 - 0      = 25,000
  receipt 3, for the partners   20,000 - 0      = 20,000
  paid to the partners          75,000 - 20,000 = 55,000
  loss of the partners          90,000 - 55,000 = 35,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#piecemeal_payments?partners=Asha%3D50000%3D2%3BRavi%3D30000%3D2%3BMeera%3D10000%3D1&liabilities=20000&receipts=30000%2025000%2020000)

## firm_to_company

**What does a company pay for a firm, and what does each partner get?** It gives the price (purchase consideration): price when it is given, and else the assets at their agreed values less the liabilities at theirs. The table "realisation" closes the books of the firm: the assets against the liabilities and the price, and the gain or the loss with the expenses. The table "partners" has each capital, its part of the gain by share, its shares in the company, and the cash; below 0 a partner pays in. The table "books of the company" has what the company takes over, with goodwill when the price is above the net assets ("Goodwill", or "Goodwill from the price" when the firm has an account with that name already), or a capital reserve when it is below. The shares go to the partners by share, or by their capital after the gain. Each share is rounded, and the last one that is not 0 takes what is left.

| Input | |
|---|---|
| `items` | All assets and liabilities in the books of the firm; 200 at most. Everything goes to the company, cash too when it is in the list |
| in each row: `name` | What it is |
| in each row: `kind` | What it is. `asset` (what the firm has), `liability` (what it owes to others) |
| in each row: `book` | Its value in the books, not below 0 |
| in each row: `agreed` | Its value that was agreed; left out, it is the value in the books. May be left out |
| `partners` | The partners; their capitals together must be the assets less the liabilities in the books; 50 at most |
| in each row: `partner` | The name; each one once |
| in each row: `capital` | The capital with its part of all reserves |
| in each row: `share` | The share of the profit as a number of the ratio, not below 0 |
| `price` | The price, when it was agreed as one sum. May be left out |
| `in_shares` | How much of the price is paid in shares of the company, from 0 to the price; the rest is cash. Left out, all of it. May be left out |
| `expenses` | What the firm paid for the sale, out of the cash from the company or of the partners; not below 0. Left out: `0` |
| `shares_by` | How the shares go to the partners. `ratio` (by their shares of the profit), `capital` (by their capitals after the gain); left out: `ratio` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance firm_to_company --items 'Machine=asset=60000=70000;Stock=asset=30000=28000;Suppliers=liability=20000' --partners 'Asha=40000=3;Ravi=30000=2' --price 90000 --in_shares 60000
```

```
A firm becomes a company

realisation

  line             debit       credit
  Machine      60,000.00
  Stock        30,000.00
  Suppliers                 20,000.00
  price                     90,000.00
  gain         20,000.00

  total      1,10,000.00  1,10,000.00

partners

  partner    capital  part of the gain  capital at the end     shares       cash
  Asha     40,000.00         12,000.00           52,000.00  36,000.00  16,000.00
  Ravi     30,000.00          8,000.00           38,000.00  24,000.00  14,000.00

  total    70,000.00         20,000.00           90,000.00  60,000.00  30,000.00

books of the company

  line                     kind             debit       credit
  Machine                  asset        70,000.00
  Stock                    asset        28,000.00
  Suppliers                liability                 20,000.00
  Goodwill                 asset        12,000.00
  Shares for the partners  equity                    60,000.00
  Cash for the firm        asset                     30,000.00

  total                               1,10,000.00  1,10,000.00

A firm becomes a company

  net assets in the books           assets less liabilities            = 70,000
  net assets at the agreed values   assets less liabilities            = 78,000
  goodwill of the company           90,000 - 78,000                    = 12,000
  gain of the firm                  90,000 - 70,000 - 0                = 20,000
  part of the gain, Asha            20,000 x 3 / 5                     = 12,000
  part of the gain, Ravi            20,000 x 2 / 5                     = 8,000
  shares, Asha                      60,000 x 3 / 5                     = 36,000
  shares, Ravi                      60,000 x 2 / 5                     = 24,000
  cash for the partners             90,000 - 60,000 - 0                = 30,000
  price                             as agreed                          = 90,000
  check                             debits 1,10,000 - credits 1,10,000 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#firm_to_company?items=Machine%3Dasset%3D60000%3D70000%3BStock%3Dasset%3D30000%3D28000%3BSuppliers%3Dliability%3D20000&partners=Asha%3D40000%3D3%3BRavi%3D30000%3D2&price=90000&in_shares=60000)

## branch_accounts

**What did a branch earn when the head office keeps its books?** It gives the profit of the branch, below 0 for a loss, by one branch account in the books of the head office (debtors system): goods_back + received + what the branch has at the end - what it had at the start - goods_sent - money_sent; liabilities count the other way round. When goods are sent at a price above cost, markup_percent takes the loading out of the two stocks, the goods sent and the goods back: amount x markup_percent / (100 + markup_percent), each rounded. The table "branch account" has every line with its debit or credit, the loadings, the profit, and a row total.

| Input | |
|---|---|
| `items` | The lines of the branch; 500 at most |
| in each row: `name` | What it is |
| in each row: `kind` | What it is. `stock_start` (goods at the branch at the start), `asset_start` (other assets there at the start, such as debtors and cash), `liability_start` (what the branch owed at the start), `goods_sent` (goods from the head office), `money_sent` (money from the head office for costs, such as rent and salaries), `goods_back` (goods sent back to the head office), `received` (money from the branch or from its customers), `stock_end` (goods at the end), `asset_end` (other assets at the end), `liability_end` (what it owes at the end) |
| in each row: `amount` | The amount, not below 0; goods and stocks at the price at which they are sent to the branch |
| `markup_percent` | How much the price for the branch is above cost, in percent of cost; 0 for goods at cost. A third of cost is 33.3333333333. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance branch_accounts --items 'Stock=stock_start=12000;Debtors=asset_start=6000;Goods=goods_sent=60000;Rent=money_sent=4000;Cash=received=75000;Stock=stock_end=18000;Debtors=asset_end=8000' --markup_percent 20
```

```
Branch account in the books of the head office

branch account

  line                                  debit       credit
  Stock, at the start               12,000.00
  Debtors, at the start              6,000.00
  Goods, sent                       60,000.00
  Rent, sent                         4,000.00
  Cash, received                                 75,000.00
  Stock, at the end                              18,000.00
  Debtors, at the end                             8,000.00
  loading in Stock, at the start                  2,000.00
  loading in Goods, sent                         10,000.00
  loading in Stock, at the end       3,000.00
  profit                            28,000.00

  total                           1,13,000.00  1,13,000.00

Branch account

  loading in Stock, at the start   12,000 x 20 / (100 + 20)           = 2,000
  loading in Goods, sent           60,000 x 20 / (100 + 20)           = 10,000
  loading in Stock, at the end     18,000 x 20 / (100 + 20)           = 3,000
  profit of the branch             credits 1,13,000 - debits 85,000   = 28,000.00
  check                            debits 1,13,000 - credits 1,13,000 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#branch_accounts?items=Stock%3Dstock_start%3D12000%3BDebtors%3Dasset_start%3D6000%3BGoods%3Dgoods_sent%3D60000%3BRent%3Dmoney_sent%3D4000%3BCash%3Dreceived%3D75000%3BStock%3Dstock_end%3D18000%3BDebtors%3Dasset_end%3D8000&markup_percent=20)

## department_accounts

**What does each department of a shop earn?** It gives the profit of all departments together. For each one: sales + stock_end - stock_start - purchases = gross profit, less its own expenses and its parts of the shared costs = profit. The table "departments" has one column for each number, a row for each department, and a row total. Goods that one department gives to another one at a price above cost are not looked at. Each share is rounded, and the last one that is not 0 takes what is left.

| Input | |
|---|---|
| `departments` | The departments; 50 at most |
| in each row: `department` | Its name; each one once |
| in each row: `sales` | What it sold. Left out: `0` |
| in each row: `stock_start` | Its goods at the start. Left out: `0` |
| in each row: `purchases` | What it bought. Left out: `0` |
| in each row: `stock_end` | Its goods at the end. Left out: `0` |
| in each row: `expenses` | Costs that are only its own. Left out: `0` |
| `shared` | Costs that the departments share; 100 at most. May be left out |
| in each row: `cost` | What it is |
| in each row: `amount` | The amount, not below 0 |
| in each row: `by` | How it is split. `sales` (by the sales, as for advertising), `purchases` (by the purchases, as for freight on them), `equal` (the same for each one), `ratio` (by the numbers in the next column, such as the floor space for rent) |
| in each row: `ratio` | Only with by=ratio: one number for each department in their order, with : between them, such as 3:2:1. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance department_accounts --departments 'Shoes=60000=8000=35000=6000=5000;Bags=40000=4000=22000=5000=3000' --shared 'Rent=6000=ratio=2:1;Advertising=5000=sales'
```

```
Departments

departments

  department        sales  stock at the start  purchases  stock at the end  gross profit  own expenses      Rent  Advertising     profit
  Shoes         60,000.00            8,000.00  35,000.00          6,000.00     23,000.00      5,000.00  4,000.00     3,000.00  11,000.00
  Bags          40,000.00            4,000.00  22,000.00          5,000.00     19,000.00      3,000.00  2,000.00     2,000.00  12,000.00

  total       1,00,000.00           12,000.00  57,000.00         11,000.00     42,000.00      8,000.00  6,000.00     5,000.00  23,000.00

Accounts of 2 departments

  profit of Shoes   60,000 + 6,000 - 8,000 - 35,000 - 5,000 - 7,000 = 11,000
  profit of Bags    40,000 + 5,000 - 4,000 - 22,000 - 3,000 - 4,000 = 12,000
  profit            11,000 + 12,000                                 = 23,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#department_accounts?departments=Shoes%3D60000%3D8000%3D35000%3D6000%3D5000%3BBags%3D40000%3D4000%3D22000%3D5000%3D3000&shared=Rent%3D6000%3Dratio%3D2%3A1%3BAdvertising%3D5000%3Dsales)

## foreign_branch

**How do the books of a branch in another currency look in the currency of the head office?** It gives the exchange difference that makes the trial balance agree in the own currency: debits less credits, above 0 for a gain, which is a credit. Assets and liabilities are turned at closing_rate, income and expenses at average_rate, each account rounded. An account with its own rate uses that one, such as a machine at the rate of the day on which it was bought. An account of the kind equity, such as the account of the head office, needs its own rate, or in home the amount that stands in the books of the head office; with a balance of 0 it needs neither. Accounts of 0 are left out of the table. The table "trial balance" has each account with its rate, its debit and its credit, the exchange difference, and a row total. The working also has the profit of the branch before this difference.

| Input | |
|---|---|
| `accounts` | The trial balance of the branch in its own currency; it must balance; 500 accounts at most |
| in each row: `account` | The name of the account; each name once |
| in each row: `kind` | What the account is. `asset` (what the business has), `liability` (what it owes), `equity` (what belongs to the owner), `income` (what it earned), `expense` (what it cost) |
| in each row: `debit` | Its balance when it is a debit, not below 0. Left out: `0` |
| in each row: `credit` | Its balance when it is a credit, not below 0. Left out: `0` |
| in each row: `rate` | Its own rate, when it is not the usual one; above 0. May be left out |
| in each row: `home` | Its amount in the own currency, not below 0, when it is known; it stays on the same side. May be left out |
| `closing_rate` | What one unit of the branch's currency costs in the own currency on the last day, above 0 |
| `average_rate` | The same as an average of the year, above 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance foreign_branch --accounts 'Bank=asset=5000;Machine=asset=10000==80;Head office=equity==12000==975000;Sales=income==9000;Salaries=expense=6000' --closing_rate 85 --average_rate 83
```

```
Foreign branch

trial balance

  account              kind     rate             debit        credit
  Bank                 asset    85         4,25,000.00
  Machine              asset    80         8,00,000.00
  Head office          equity   as given                 9,75,000.00
  Sales                income   83                       7,47,000.00
  Salaries             expense  83         4,98,000.00
  Exchange difference                                       1,000.00

  total                                   17,23,000.00  17,23,000.00

Books of a branch in the currency of the head office

  Bank                                    5,000 x 85                               = 4,25,000
  Machine                                 10,000 x 80                              = 8,00,000
  Sales                                   (-9,000) x 83                            = -7,47,000
  Salaries                                6,000 x 83                               = 4,98,000
  profit before the exchange difference   income less expenses in the own currency = 2,49,000
  exchange difference                     debits 17,23,000 - credits 17,22,000     = 1,000.00
                                          a gain, which is a credit
  check                                   debits 17,23,000 - credits 17,23,000     = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#foreign_branch?accounts=Bank%3Dasset%3D5000%3BMachine%3Dasset%3D10000%3D%3D80%3BHead%20office%3Dequity%3D%3D12000%3D%3D975000%3BSales%3Dincome%3D%3D9000%3BSalaries%3Dexpense%3D6000&closing_rate=85&average_rate=83)

## consignment

**What do I earn on goods that an agent sells for me, and what does the agent owe me?** It gives the profit on the consignment, below 0 for a loss: sales + goods left + goods lost - cost of the goods - sent_costs - agent_costs - selling_costs - commission - bad debts. Goods lost by accident: lost x (quantity x cost + sent_costs) / quantity; this happens on the way, before agent_costs, and what the insurance does not pay is a loss of its own and not of the consignment. Goods left: (quantity x cost + sent_costs - goods lost + agent_costs) x left / (quantity - lost - normal_loss), where left = quantity - lost - normal_loss - sold; so the goods that are good bear the normal loss. Commission: sales x (commission_percent + del_credere_percent) / 100, each rounded. Bad debts are mine when del_credere_percent is 0, and the agent's otherwise. The table "consignment account" has all lines and a row total. The table "agent's account" has what the agent owes: sales - agent_costs - selling_costs - commission - bad debts that are mine - advance.

| Input | |
|---|---|
| `quantity` | How many pieces were sent, above 0 |
| `cost` | What one piece cost me, not below 0 |
| `sold` | How many pieces were sold, not below 0 |
| `sales` | What they were sold for, all together |
| `sent_costs` | My costs of sending them, such as freight. Left out: `0` |
| `agent_costs` | Costs of the agent until the goods are in the store, such as duty and carriage; they are a part of the cost of the goods. Left out: `0` |
| `selling_costs` | Costs of the agent after that, such as storage and advertising. Left out: `0` |
| `commission_percent` | The commission of the agent, in percent of the sales. Left out: `0` |
| `del_credere_percent` | The extra commission for which the agent bears bad debts. Left out: `0` |
| `lost` | Pieces that were lost by accident on the way. Left out: `0` |
| `normal_loss` | Pieces that are always lost, such as by drying. Left out: `0` |
| `insurance` | What the insurance pays for the lost pieces. Left out: `0` |
| `bad_debts` | What customers of the agent did not pay. Left out: `0` |
| `advance` | What the agent has paid already. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance consignment --quantity 100 --cost 500 --sold 80 --sales 52000 --sent_costs 2000 --agent_costs 1000 --selling_costs 800 --commission_percent 5
```

```
Consignment

consignment account

  line                    debit     credit
  goods sent          50,000.00
  my costs             2,000.00
  costs of the agent   1,000.00
  selling costs          800.00
  commission           2,600.00
  sales                          52,000.00
  goods left                     10,600.00
  profit               6,200.00

  total               62,600.00  62,600.00

agent's account

  line                    debit     credit
  sales               52,000.00
  costs of the agent              1,000.00
  selling costs                     800.00
  commission                      2,600.00
  the agent owes                 47,600.00

  total               52,000.00  52,000.00

Consignment of 100 pieces

  cost of the goods   100 x 500                                         = 50,000
  goods left          (50,000 + 2,000 - 0 + 1,000) x 20 / 100           = 10,600
  commission          52,000 x 5 / 100                                  = 2,600
  the agent owes      sales less all costs, commissions and the advance = 47,600
  profit              credits 62,600 - debits 56,400                    = 6,200.00
  check               debits 62,600 - credits 62,600                    = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#consignment?quantity=100&cost=500&sold=80&sales=52000&sent_costs=2000&agent_costs=1000&selling_costs=800&commission_percent=5)

## venture_account

**What did a deal that we did together bring, and who pays whom?** It gives the profit of the deal, below 0 for a loss: all that was received + the goods that somebody kept - all that was paid - the commissions. The table "settlement" has for each one: paid + earned + the part of the profit - received - taken. Above 0 the others owe this, below 0 it is to be paid, and all of it together is 0. Each share is rounded, and the last one that is not 0 takes what is left.

| Input | |
|---|---|
| `people` | Those who do the deal together; 50 at most |
| in each row: `name` | The name; each one once |
| in each row: `share` | The share of the profit as a number of the ratio, not below 0 |
| in each row: `paid` | What this one paid for goods and costs. Left out: `0` |
| in each row: `received` | What this one got from sales. Left out: `0` |
| in each row: `taken` | Goods that this one kept, at the value that was agreed. Left out: `0` |
| in each row: `earned` | A commission or a salary that was agreed for this one. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance venture_account --people 'Asha=3=50000=20000;Ravi=2=10000=65000=5000'
```

```
Joint venture

settlement

  name        paid  earned  part of the profit   received     taken        gets
  Asha   50,000.00    0.00           18,000.00  20,000.00      0.00   48,000.00
  Ravi   10,000.00    0.00           12,000.00  65,000.00  5,000.00  -48,000.00

  total  60,000.00    0.00           30,000.00  85,000.00  5,000.00        0.00

A deal done together by 2

  received      what came in from sales              = 85,000
  goods kept    at the value that was agreed         = 5,000
  paid          goods and costs                      = 60,000
  commissions   what was agreed for single ones      = 0
  Asha gets     50,000 + 0 + 18,000 - 20,000 - 0     = 48,000
  Ravi gets     10,000 + 0 + 12,000 - 65,000 - 5,000 = -48,000
                below 0: Ravi pays this to the others
  profit        85,000 + 5,000 - 60,000 - 0          = 30,000
  check         what all of them get, together       = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#venture_account?people=Asha%3D3%3D50000%3D20000%3BRavi%3D2%3D10000%3D65000%3D5000)

## goods_on_approval

**Goods are with customers who may still give them back: what is sold, and what is my stock?** It gives the sales that count: the prices of the goods that customers kept. Goods that are still open were booked as sales when they were sent; the table "entries" takes them back: debit Sales, credit Customers at their price; and debit Stock with customers, credit Profit and loss (trading account) at their cost. Goods that came back: debit Sales, credit Customers. Cost of an item: price x 100 / (100 + markup_percent), rounded. The table "goods" has each item with its price, its state, and its cost when it is still open.

| Input | |
|---|---|
| `items` | The goods that were sent; 1000 at most |
| in each row: `customer` | Who has them |
| in each row: `price` | The price for the customer, above 0 |
| in each row: `state` | What the customer said. `kept` (the customer bought them, or the time to give them back is over), `returned` (they came back), `open` (the customer can still decide) |
| `markup_percent` | The profit in percent of the cost that is in the prices, not below 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance goods_on_approval --items 'Asha=12000=kept;Ravi=6000=open;Meera=2400=returned' --markup_percent 20
```

```
Goods on approval

goods

  customer      price  state         cost
  Asha      12,000.00  kept
  Ravi       6,000.00  open      5,000.00
  Meera      2,400.00  returned

entries

  customer  account                   debit     credit
  Ravi      Sales                  6,000.00
  Ravi      Customers                         6,000.00
  Ravi      Stock with customers   5,000.00
  Ravi      Profit and loss                   5,000.00
  Meera     Sales                  2,400.00
  Meera     Customers                         2,400.00

  total                           13,400.00  13,400.00

Goods on approval

  cost of the goods with Ravi   6,000 x 100 / (100 + 20)       = 5,000
  stock with customers          the cost of all open goods     = 5,000
  sales that count              20,400 - 2,400 - 6,000         = 12,000
                                all goods that were sent, less those that came back and those that are open
  check                         debits 13,400 - credits 13,400 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#goods_on_approval?items=Asha%3D12000%3Dkept%3BRavi%3D6000%3Dopen%3BMeera%3D2400%3Dreturned&markup_percent=20)

## hire_purchase

**How much interest is in each instalment when I buy something on hire purchase?** It gives all interest together: down + all instalments - cash price. With a rate, the interest of each period is what is still owed x percent / 100 / the periods in a year, rounded, and the last instalment takes what is left. Without a rate, the interest is shared by what is still to be paid in instalments before each one, as textbooks do it (equal instalments: the sum of the digits), and the last one takes the rest. Without a cash price, it is worked out from the rate: down + each instalment / (1 + rate of a period)^number, rounded. The table "instalments" has for each one what was owed, the interest, what it pays back, and what is left, and a row total.

| Input | |
|---|---|
| `down` | What is paid on the first day, not below 0 |
| `instalments` | The instalments in order, the first one after one period; each one above 0; 600 at most |
| `cash_price` | The price for somebody who pays at once; this or percent, or both. May be left out |
| `percent` | The interest rate in percent a year, not below 0; this or cash_price, or both. May be left out |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance hire_purchase --down 20000 --instalments '22000 22000 22000' --cash_price 74000 --every year
```

```
Hire purchase

instalments

  number  owed before  instalment   interest  paid back  owed after
  1         54,000.00   22,000.00   6,000.00  16,000.00   38,000.00
  2         38,000.00   22,000.00   4,000.00  18,000.00   20,000.00
  3         20,000.00   22,000.00   2,000.00  20,000.00        0.00

  total                 66,000.00  12,000.00  54,000.00

Hire purchase with 3 instalments

  price on hire purchase   20,000 + 66,000 = 86,000
  interest                 86,000 - 74,000 = 12,000.00
                           shared by what is still to be paid before each instalment
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#hire_purchase?down=20000&instalments=22000%2022000%2022000&cash_price=74000&every=year)

## split_cost_centres

**How do I split a cost over cost centres, when some pay a fixed amount and the rest is shared?** It gives the amount that is shared by the shares: amount less all fixed amounts. Each centre gets its fixed amount and its part of the rest. The parts are cut off to their places, and the smallest units that are left go to the parts that lost most by the cut, as in split_rounded. The table "cost centres" has the fixed amount, the shared one and the sum for each centre, and the row total is the amount exactly.

| Input | |
|---|---|
| `amount` | The cost, not below 0, with no more decimals than places |
| `centres` | The cost centres; 1000 at most |
| in each row: `centre` | Its name; each one once |
| in each row: `share` | What its part of the rest is counted by: percents, square metres, or people; not below 0. Left out: `0` |
| in each row: `fixed` | What it pays in any case, not below 0. Left out: `0` |
| `places` | How many decimals a part has, 10 at most. Left out: `2` |

```sh
blood-finance split_cost_centres --amount 10000 --centres 'Shop=50;Office=30;Store=20=1000'
```

```
Cost centres

cost centres

  centre  share     fixed    shared      total
  Shop       50      0.00  4,500.00   4,500.00
  Office     30      0.00  2,700.00   2,700.00
  Store      20  1,000.00  1,800.00   2,800.00

  total     100  1,000.00  9,000.00  10,000.00

10,000 over 3 cost centres

  fixed            all fixed amounts together = 1,000
  Shop, shared     9,000 x 50 / 100           = 4,500
  Office, shared   9,000 x 30 / 100           = 2,700
  Store, shared    9,000 x 20 / 100           = 1,800
  shared           10,000 - 1,000             = 9,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#split_cost_centres?amount=10000&centres=Shop%3D50%3BOffice%3D30%3BStore%3D20%3D1000)
