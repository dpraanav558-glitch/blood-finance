# The end of a year in the books

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## adjusting_entries

**Which entries bring my accounts up to date at the end of the year, and what is the profit then?** It gives the profit after the adjustments: all income less all expenses. The table "adjusting entries" has two rows for each adjustment, the debit and the credit. The table "adjusted trial balance" has all accounts after them, the new ones at the end, and a row total. accrued_expense: debit the account, credit Accrued expenses. prepaid_expense: debit Prepaid expenses, credit the account. accrued_income: debit Accrued income, credit the account. income_in_advance: debit the account, credit Income in advance. depreciation: debit Depreciation, credit the account. bad_debt: debit Bad debts, credit the account. stock_left: debit Stock at the end, credit the account. goods_taken: debit Drawings, credit the account. An account with such a name that is in the list already is used. The accounts must balance before, and then they balance after.

| Input | |
|---|---|
| `accounts` | The trial balance before the adjustments; 500 accounts at most |
| in each row: `account` | The name of the account; each name once |
| in each row: `kind` | What the account is. `asset` (what the business has), `liability` (what it owes), `equity` (what belongs to the owner), `income` (what it earned), `expense` (what it cost) |
| in each row: `debit` | Its balance when it is a debit, not below 0. Left out: `0` |
| in each row: `credit` | Its balance when it is a credit, not below 0. Left out: `0` |
| `adjustments` | What is still missing; 200 at most |
| in each row: `kind` | What it is. `accrued_expense` (a cost of this year that is not paid and not booked yet), `prepaid_expense` (a part of a booked cost that belongs to the next year), `accrued_income` (income of this year that has not come in and is not booked yet), `income_in_advance` (a part of booked income that belongs to the next year), `depreciation` (the wear of an asset), `bad_debt` (a customer who will not pay), `stock_left` (goods that were bought and are still there), `goods_taken` (goods that the owner took home) |
| in each row: `account` | The account in the list that it is about: the expense, the income, the asset, the customers, or for the two kinds of goods the purchases |
| in each row: `amount` | The amount, above 0 |

```sh
blood-finance adjusting_entries --accounts 'Cash=asset=15000;Machine=asset=20000;Capital=equity==25000;Sales=income==22000;Rent=expense=12000' --adjustments 'accrued_expense=Rent=1000;depreciation=Machine=2000'
```

```
Adjusting entries

adjusting entries

  entry  account              debit    credit
  1      Rent              1,000.00
  1      Accrued expenses            1,000.00
  2      Depreciation      2,000.00
  2      Machine                     2,000.00

  total                    3,000.00  3,000.00

adjusted trial balance

  account           kind           debit     credit
  Cash              asset      15,000.00
  Machine           asset      18,000.00
  Capital           equity                25,000.00
  Sales             income                22,000.00
  Rent              expense    13,000.00
  Accrued expenses  liability              1,000.00
  Depreciation      expense     2,000.00

  total                        48,000.00  48,000.00

2 adjustments at the end of the year

  profit before   22,000 - 12,000                = 10,000
  income          after the adjustments          = 22,000
  expenses        after the adjustments          = 15,000
  profit          22,000 - 15,000                = 7,000
  check           debits 48,000 - credits 48,000 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#adjusting_entries?accounts=Cash%3Dasset%3D15000%3BMachine%3Dasset%3D20000%3BCapital%3Dequity%3D%3D25000%3BSales%3Dincome%3D%3D22000%3BRent%3Dexpense%3D12000&adjustments=accrued_expense%3DRent%3D1000%3Bdepreciation%3DMachine%3D2000)

## closing_entries

**Which entries close the income and the expenses at the end of the year?** It gives the profit of the year, below 0 for a loss. The table "closing entries" has the rows that take every income and expense to 0 against "Profit and loss", then the profit from there to the account capital, and then the drawings to it. The table "trial balance after closing" has the accounts that are left: assets, liabilities and equity, and a row total.

| Input | |
|---|---|
| `accounts` | The trial balance at the end of the year; it must balance; 500 accounts at most |
| in each row: `account` | The name of the account; each name once |
| in each row: `kind` | What the account is. `asset` (what the business has), `liability` (what it owes), `equity` (what belongs to the owner), `income` (what it earned), `expense` (what it cost) |
| in each row: `debit` | Its balance when it is a debit, not below 0. Left out: `0` |
| in each row: `credit` | Its balance when it is a credit, not below 0. Left out: `0` |
| `capital` | The equity account that gets the profit |
| `drawings` | The equity account with what the owner took out, when there is one; it is closed too. May be left out |

```sh
blood-finance closing_entries --accounts 'Cash=asset=23000;Capital=equity==20000;Drawings=equity=2000;Sales=income==9000;Rent=expense=4000' --capital Capital --drawings Drawings
```

```
Closing entries

closing entries

  entry  account              debit     credit
  1      Sales             9,000.00
  1      Profit and loss              9,000.00
  2      Rent                         4,000.00
  2      Profit and loss   4,000.00
  3      Profit and loss   5,000.00
  3      Capital                      5,000.00
  4      Capital           2,000.00
  4      Drawings                     2,000.00

  total                   20,000.00  20,000.00

trial balance after closing

  account  kind        debit     credit
  Cash     asset   23,000.00
  Capital  equity             23,000.00

  total            23,000.00  23,000.00

Closing of the year

  income                      all accounts of income         = 9,000
  expenses                    all accounts of expenses       = 4,000
  drawings                    the balance of Drawings        = 2,000
  capital after the closing   the balance of Capital         = 23,000
  profit                      9,000 - 4,000                  = 5,000
  check                       debits 23,000 - credits 23,000 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#closing_entries?accounts=Cash%3Dasset%3D23000%3BCapital%3Dequity%3D%3D20000%3BDrawings%3Dequity%3D2000%3BSales%3Dincome%3D%3D9000%3BRent%3Dexpense%3D4000&capital=Capital&drawings=Drawings)

## correct_errors

**Which entries correct errors in the books, and what was on the suspense account?** It gives the balance of the suspense account before the corrections: the credits less the debits of all that was booked wrongly, above 0 for a debit balance. It is 0 when each wrong entry balanced in itself. The table "correcting entries" has for each error and account what is right less what was booked, on the side where it is missing; what does not balance then goes to Suspense. The table "suspense account" shows that the corrections close it. When the accounts have a kind, the working says by how much the profit changes.

| Input | |
|---|---|
| `rows` | For each error the rows as they were booked and the rows as they are right; 1000 at most. Rows that are missing in the books have only the word right |
| in each row: `error` | A name or a number; rows with the same one belong to one error |
| in each row: `which` | Which entry the row belongs to. `booked` (what stands in the books), `right` (what should stand there) |
| in each row: `account` | The name of the account |
| in each row: `debit` | The amount, when it is a debit; not below 0. Left out: `0` |
| in each row: `credit` | The amount, when it is a credit; not below 0. Left out: `0` |
| in each row: `kind` | What the account is, for the effect on the profit. `asset` (what the business has), `liability` (what it owes), `equity` (what belongs to the owner), `income` (what it earned), `expense` (what it cost); may be left out |

```sh
blood-finance correct_errors --rows '1=booked=Rent=540==expense;1=booked=Cash==450=asset;1=right=Rent=450==expense;1=right=Cash==450=asset'
```

```
Correction of errors

correcting entries

  error  account   debit  credit
  1      Rent              90.00
  1      Suspense  90.00

  total            90.00   90.00

suspense account

  text                             debit  credit
  difference in the trial balance          90.00
  error 1                          90.00

  total                            90.00   90.00

Correction of 1 error

  error 1                credits less debits of what was booked = -90
  change of the profit   the corrections of income and expenses = 90
  suspense account       -90                                    = -90
                         a credit balance before the corrections
  check                  debits 90 - credits 90                 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#correct_errors?rows=1%3Dbooked%3DRent%3D540%3D%3Dexpense%3B1%3Dbooked%3DCash%3D%3D450%3Dasset%3B1%3Dright%3DRent%3D450%3D%3Dexpense%3B1%3Dright%3DCash%3D%3D450%3Dasset)

## bank_reconciliation

**Why does my bank show another balance than my cash book, and is everything explained?** It gives what is not explained: the bank's balance less the balance that it should show. 0 means that everything fits. It should show book_balance + cheques not paid yet - deposits not seen yet + what the bank added - what the bank took + errors in the cash book - errors of the bank. The table "from the cash book to the bank" goes this way line by line. The table "right balance" has both balances after their own corrections: the cash book with what the bank added and took and with its errors, and the bank with the cheques, the deposits and its errors. Also known as `brs`.

| Input | |
|---|---|
| `book_balance` | The balance of the bank account in the own books; below 0 for an overdraft |
| `bank_balance` | The balance on the bank's statement; below 0 for an overdraft |
| `items` | What is in one of the two and not in the other; 1000 at most |
| in each row: `text` | What it is |
| in each row: `kind` | Why it is a difference. `cheque_not_paid` (a cheque that was given to somebody and that the bank has not paid yet), `deposit_not_seen` (money that was paid in and that the bank does not show yet), `bank_added` (what only the bank has booked so far and what raises the balance, such as interest or money from a customer), `bank_took` (what only the bank has booked so far and what lowers the balance, such as charges or a cheque that bounced), `book_error` (an error in the cash book; the amount by which it is too low, below 0 when it is too high), `bank_error` (an error of the bank; the amount by which its balance is too low, below 0 when it is too high) |
| in each row: `amount` | The amount; above 0, but for the two kinds of errors |

```sh
blood-finance bank_reconciliation --book_balance 50000 --bank_balance 54600 --items 'Cheque 101=cheque_not_paid=8000;Deposit of 31 March=deposit_not_seen=3000;Charges=bank_took=400'
```

```
Bank reconciliation: everything is explained

from the cash book to the bank

  line                         amount    balance
  balance of the cash book             50,000.00
  Cheque 101                 8,000.00  58,000.00
  Deposit of 31 March       -3,000.00  55,000.00
  Charges                     -400.00  54,600.00

right balance

  line                 cash book       bank
  balance              50,000.00  54,600.00
  Cheque 101                      -8,000.00
  Deposit of 31 March              3,000.00
  Charges                -400.00

  right balance        49,600.00  49,600.00

Bank reconciliation with 3 items

  the bank should show             50,000 + 8,000 - 3,000 - 400                           = 54,600
  right balance of the cash book   with what only the bank had booked, and its own errors = 49,600
  right balance of the bank        with what it has not seen yet, and its own errors      = 49,600
  not explained                    54,600 - 54,600                                        = 0
                                   everything fits
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bank_reconciliation?book_balance=50000&bank_balance=54600&items=Cheque%20101%3Dcheque_not_paid%3D8000%3BDeposit%20of%2031%20March%3Ddeposit_not_seen%3D3000%3BCharges%3Dbank_took%3D400)

## incomplete_records

**What was the profit when there are no full books?** It gives the profit, below 0 for a loss: capital at the end + drawings - new capital - capital at the start, where capital is assets less liabilities. This is the way by two statements of affairs. A single amount that is missing, such as the sales on credit, comes from roll_forward. The table "statement of affairs" has everything at the start and at the end.

| Input | |
|---|---|
| `items` | What the business had and owed on both days; 500 at most |
| in each row: `name` | What it is |
| in each row: `kind` | What it is. `asset` (what the business has), `liability` (what it owes to others) |
| in each row: `start` | The amount at the start, not below 0. Left out: `0` |
| in each row: `end` | The amount at the end, not below 0. Left out: `0` |
| `drawings` | What the owner took out in between, in money and in goods, not below 0. Left out: `0` |
| `added` | New capital that the owner paid in, not below 0. Left out: `0` |

```sh
blood-finance incomplete_records --items 'Cash=asset=5000=9000;Stock=asset=20000=26000;Suppliers=liability=8000=7000' --drawings 12000 --added 3000
```

```
Profit from incomplete records

statement of affairs

  name       kind           start        end
  Cash       asset       5,000.00   9,000.00
  Stock      asset      20,000.00  26,000.00
  Suppliers  liability   8,000.00   7,000.00

  capital               17,000.00  28,000.00

Profit from two statements of affairs

  capital at the start   assets less liabilities          = 17,000
  capital at the end     assets less liabilities          = 28,000
  profit                 28,000 + 12,000 - 3,000 - 17,000 = 20,000
                         drawings had been earned before they were taken out, and new capital was not earned
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#incomplete_records?items=Cash%3Dasset%3D5000%3D9000%3BStock%3Dasset%3D20000%3D26000%3BSuppliers%3Dliability%3D8000%3D7000&drawings=12000&added=3000)

## non_profit_accounts

**What is the surplus of a club, a trust or a society, and how does its balance sheet look?** It gives the surplus: income less expenses, below 0 when there is a deficit. The table "income and expenditure" has them. The table "funds" has each fund for a purpose: what was there + its own income - its own expenses; these do not touch the surplus, but where a fund falls below 0, what is missing is charged to the surplus. The table "balance sheet" has assets, liabilities, the funds, and the general fund: at the start + to_general_fund + surplus. Without a row general_fund, the one at the start is the amount that makes the balance sheet balance. With one, the working says by how much it does not balance.

| Input | |
|---|---|
| `items` | Everything for the year, already without what belongs to other years (see income_from_receipts); 1000 at most |
| in each row: `name` | What it is; for the three kinds of a fund, the name of the fund |
| in each row: `kind` | What it is. `income` (such as subscriptions of the year and small gifts), `expense` (a cost of the year), `asset` (what is there at the end), `liability` (what is owed at the end, such as subscriptions for the next year), `general_fund` (the general fund at the start), `to_general_fund` (money that is kept as capital, such as a legacy or fees for life), `fund` (a fund for a purpose at the start, or a new gift to it), `fund_income` (what the fund itself earned), `fund_expense` (what was spent for its purpose) |
| in each row: `amount` | The amount, not below 0 |

```sh
blood-finance non_profit_accounts --items 'Subscriptions=income=50000;Salaries=expense=32000;Prizes=fund=10000;Prizes=fund_income=800;Prizes=fund_expense=900;Bank=asset=80000;Advance subscriptions=liability=2000'
```

```
Accounts of a non-profit

income and expenditure

  name               debit     credit
  Subscriptions             50,000.00
  Salaries       32,000.00
  surplus        18,000.00

  total          50,000.00  50,000.00

funds

  fund       before  income  expenses  charged to the surplus     after
  Prizes  10,000.00  800.00    900.00                    0.00  9,900.00

balance sheet

  name                   kind              debit     credit
  Bank                   asset         80,000.00
  Advance subscriptions  liability                 2,000.00
  Prizes                 fund                      9,900.00
  General fund           general fund             68,100.00

  total                                80,000.00  80,000.00

Accounts of a non-profit

  income                      all income of the year   = 50,000
  expenses                    all expenses of the year = 32,000
  general fund at the start   68,100 - 0 - 18,000      = 50,100
                              assets less liabilities, funds, new capital and surplus
  general fund at the end     50,100 + 0 + 18,000      = 68,100
  surplus                     50,000 - 32,000          = 18,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#non_profit_accounts?items=Subscriptions%3Dincome%3D50000%3BSalaries%3Dexpense%3D32000%3BPrizes%3Dfund%3D10000%3BPrizes%3Dfund_income%3D800%3BPrizes%3Dfund_expense%3D900%3BBank%3Dasset%3D80000%3BAdvance%20subscriptions%3Dliability%3D2000)

## income_from_receipts

**How do money received and paid become the income and the expenses of the year?** It gives the surplus: all income less all expenses of the year, below 0 for a deficit. For each head: the money of the year - what was due at the start + what is due at the end + what was paid in advance at the start - what is paid in advance at the end. The same rule holds for income and for expenses. The table "income and expenditure" has each head with these numbers and the result. The working also has what goes into the balance sheet at the end: assets (income due, expenses in advance) and liabilities (expenses due, income in advance). Receipts that are capital, and the buying of assets, do not belong here.

| Input | |
|---|---|
| `heads` | Each kind of income and of cost; 500 at most |
| in each row: `name` | What it is, such as Subscriptions |
| in each row: `kind` | What it is. `income` (money that came in), `expense` (money that went out) |
| in each row: `cash` | The money received or paid in the year, for whatever year, not below 0 |
| in each row: `due_start` | Of this, or still, due at the start: income not yet received, or a cost not yet paid. Left out: `0` |
| in each row: `due_end` | The same at the end. Left out: `0` |
| in each row: `advance_start` | Received or paid before the start for this year. Left out: `0` |
| in each row: `advance_end` | Received or paid by the end for the next year. Left out: `0` |

```sh
blood-finance income_from_receipts --heads 'Subscriptions=income=52000=3000=4000=1000=2000;Rent=expense=12000==1000'
```

```
Income and expenditure

income and expenditure

  name           kind          cash  due at the start  due at the end  advance at the start  advance at the end  of the year
  Subscriptions  income   52,000.00          3,000.00        4,000.00              1,000.00            2,000.00    52,000.00
  Rent           expense  12,000.00              0.00        1,000.00                  0.00                0.00    13,000.00

Income and expenditure from receipts and payments

  Subscriptions                       52,000 - 3,000 + 4,000 + 1,000 - 2,000         = 52,000
  Rent                                12,000 - 0 + 1,000 + 0 - 0                     = 13,000
  income                              all income of the year                         = 52,000
  expenses                            all expenses of the year                       = 13,000
  assets for the balance sheet        income due and expenses in advance, at the end = 4,000
  liabilities for the balance sheet   expenses due and income in advance, at the end = 3,000
  surplus                             52,000 - 13,000                                = 39,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#income_from_receipts?heads=Subscriptions%3Dincome%3D52000%3D3000%3D4000%3D1000%3D2000%3BRent%3Dexpense%3D12000%3D%3D1000)

## accrual_from_cash

**What is my profit when it is counted by what was earned, and not by when money moved?** It gives the profit on the accrual basis: money received - money paid + the growth of each asset - the growth of each liability - depreciation. Assets here are open bills of customers, stock and costs paid in advance; liabilities are open bills of suppliers, costs not paid yet and income received in advance. The table "from cash to accrual" has each of them with its change and its effect on the profit.

| Input | |
|---|---|
| `received` | Money from customers and other income, not below 0 |
| `paid` | Money paid for goods and costs, not below 0; without loans, drawings and the buying of machines |
| `balances` | What was open at the start and at the end; 500 at most |
| in each row: `name` | What it is |
| in each row: `kind` | What it is. `asset` (what the business has), `liability` (what it owes to others) |
| in each row: `start` | The amount at the start, not below 0. Left out: `0` |
| in each row: `end` | The amount at the end, not below 0. Left out: `0` |
| `depreciation` | The wear of the machines and other assets in this time, not below 0. Left out: `0` |

```sh
blood-finance accrual_from_cash --received 500000 --paid 380000 --balances 'Customers=asset=40000=55000;Stock=asset=30000=26000;Suppliers=liability=25000=31000' --depreciation 10000
```

```
From cash to accrual

from cash to accrual

  name       kind           start        end     change  effect on the profit
  Customers  asset      40,000.00  55,000.00  15,000.00             15,000.00
  Stock      asset      30,000.00  26,000.00  -4,000.00             -4,000.00
  Suppliers  liability  25,000.00  31,000.00   6,000.00             -6,000.00

Profit on the accrual basis

  profit on the cash basis      5,00,000 - 3,80,000       = 1,20,000
  changes                       15,000 - 4,000 - 6,000    = 5,000
                                an asset that grew was earned and not received yet; a liability that grew is a cost that was not paid yet
  profit on the accrual basis   1,20,000 + 5,000 - 10,000 = 1,15,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#accrual_from_cash?received=500000&paid=380000&balances=Customers%3Dasset%3D40000%3D55000%3BStock%3Dasset%3D30000%3D26000%3BSuppliers%3Dliability%3D25000%3D31000&depreciation=10000)

## roll_forward

**How does an opening balance become the closing balance, and which number is missing?** It gives the one number that was left out: the opening balance, the closing balance, or the amount of one movement. opening + all movements = closing. When nothing is left out, it is what does not fit: closing less (opening + all movements), and 0 when all is well. So the sales on credit come out as the missing movement on the account of the customers. The table "roll forward" has every line with the balance after it.

| Input | |
|---|---|
| `movements` | What changed the balance, in order; 1000 at most |
| in each row: `text` | What it is |
| in each row: `amount` | The amount, with a minus when it lowers the balance; leave it out for the one that is not known. May be left out |
| `opening` | The balance at the start. May be left out |
| `closing` | The balance at the end. May be left out |

```sh
blood-finance roll_forward --movements 'Sales on credit;Money received=-90000;Returns=-2000' --opening 25000 --closing 31000
```

```
Roll forward

roll forward

  line                 amount      balance
  opening balance                25,000.00
  Sales on credit   98,000.00  1,23,000.00
  Money received   -90,000.00    33,000.00
  Returns           -2,000.00    31,000.00

  closing balance                31,000.00

Roll forward

  movements         -90,000 - 2,000             = -92,000
  Sales on credit   31,000 - 25,000 - (-92,000) = 98,000
                    the amount that was missing
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#roll_forward?movements=Sales%20on%20credit%3BMoney%20received%3D-90000%3BReturns%3D-2000&opening=25000&closing=31000)

## doubtful_debts

**What do bad and doubtful customers cost this year, and what goes into the balance sheet?** It gives the charge to the profit: written_off + write_off + the new provision for doubtful debts - the old one + the new provision for discounts - the old one - recovered. Below 0 it is a gain. New provision for doubtful debts: (debtors - write_off) x doubtful_percent / 100. New provision for discounts: (debtors - write_off - that provision) x discount_percent / 100. Both are rounded. The table "charge" has each part, and the table "balance sheet" has the debtors less the three.

| Input | |
|---|---|
| `debtors` | What customers owe according to the books, before write_off; not below 0 |
| `doubtful_percent` | The part of the good debts that will probably not be paid, from 0 to 100 |
| `write_off` | Debts that are written off now and are still in debtors. Left out: `0` |
| `discount_percent` | The discount that customers will take, from 0 to 100. Left out: `0` |
| `written_off` | Bad debts that were written off in the year already and are no more in debtors. Left out: `0` |
| `old_doubtful` | The provision for doubtful debts from last year. Left out: `0` |
| `old_discount` | The provision for discounts from last year. Left out: `0` |
| `recovered` | Money that came in for debts written off in earlier years. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance doubtful_debts --debtors 102000 --doubtful_percent 5 --write_off 2000 --discount_percent 2 --written_off 1500 --old_doubtful 4000
```

```
Bad and doubtful debts

charge

  line                                 amount
  written off in the year already    1,500.00
  written off now                    2,000.00
  new provision for doubtful debts   5,000.00
  old provision for doubtful debts  -4,000.00
  new provision for discounts        1,900.00

  total                              6,400.00

balance sheet

  line                               amount
  debtors                       1,02,000.00
  written off now                 -2,000.00
  provision for doubtful debts    -5,000.00
  provision for discounts         -1,900.00

  total                           93,100.00

Bad and doubtful debts

  debts after the writing off    1,02,000 - 2,000                              = 1,00,000
  provision for doubtful debts   1,00,000 x 5 / 100                            = 5,000
  provision for discounts        (1,00,000 - 5,000) x 2 / 100                  = 1,900
  debtors in the balance sheet   1,00,000 - 5,000 - 1,900                      = 93,100
  charge to the profit           1,500 + 2,000 + 5,000 - 4,000 + 1,900 - 0 - 0 = 6,400.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#doubtful_debts?debtors=102000&doubtful_percent=5&write_off=2000&discount_percent=2&written_off=1500&old_doubtful=4000)

## spread_over_months

**How much of a payment for a longer time belongs to each month, and how much until today?** It gives the part that belongs to the time until the end of the day on. The rest is paid or received in advance. The table "months" has each month of the calendar with its days, its part, and what is left after it; the row total is the amount. Each part is the rounded sum until then less the rounded sum before, so the parts add up exactly.

| Input | |
|---|---|
| `amount` | The amount for the whole time; below 0 is allowed |
| `from` | The first day for which it is paid |
| `to` | The last day for which it is paid; it counts; 1200 months at most |
| `on` | The day until whose end is asked, such as the last day of the year. Before the first day nothing belongs to it, and after the last day all does |
| `by` | What each month counts. `days` (every day the same, so a longer month gets more), `months` (every whole month the same, and a part of a month its days / the days of that month); left out: `days` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance spread_over_months --amount 12000 --from 2026-01-16 --to 2027-01-15 --on 2026-03-31 --by months
```

```
Amount spread over months

months

  from        to          days     amount       left
  2026-01-16  2026-01-31    16     516.13  11,483.87
  2026-02-01  2026-02-28    28   1,000.00  10,483.87
  2026-03-01  2026-03-31    31   1,000.00   9,483.87
  2026-04-01  2026-04-30    30   1,000.00   8,483.87
  2026-05-01  2026-05-31    31   1,000.00   7,483.87
  2026-06-01  2026-06-30    30   1,000.00   6,483.87
  2026-07-01  2026-07-31    31   1,000.00   5,483.87
  2026-08-01  2026-08-31    31   1,000.00   4,483.87
  2026-09-01  2026-09-30    30   1,000.00   3,483.87
  2026-10-01  2026-10-31    31   1,000.00   2,483.87
  2026-11-01  2026-11-30    30   1,000.00   1,483.87
  2026-12-01  2026-12-31    31   1,000.00     483.87
  2027-01-01  2027-01-15    15     483.87       0.00

  total                    365  12,000.00

12,000 spread from 2026-01-16 to 2027-01-15

  months in all       whole months, and the parts of months = 12
  months until then   2026-01-16 to 2026-03-31              = 2.516129032258
  until 2026-03-31    12,000 x 2.516129032258 / 12          = 2,516.129
  rounded             to 2 places, half up                  = 2,516.13
  left for later      12,000 - 2,516.13                     = 9,483.87
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#spread_over_months?amount=12000&from=2026-01-16&to=2027-01-15&on=2026-03-31&by=months)

## recurring_bill

**What does a bill that comes every month or quarter add up to, with a first and a last part?** It gives the total of all bills. The table "bills" has each one with its first day, its last day, its days, and its amount. A period that is not whole costs, by the input part, amount x its days / the days of the whole period, or the full amount, or nothing. Each bill is rounded for itself.

| Input | |
|---|---|
| `amount` | The amount for one whole period, not below 0 |
| `from` | The first day; it counts |
| `to` | The last day; it counts |
| `every` | How long a period is. `month` (a month), `quarter` (3 months), `half-year` (6 months), `year` (12 months); left out: `month` |
| `periods` | Where the periods begin. `calendar` (with the calendar, on the 1st of a month; quarters in January, April, July and October, half-years in January and July, years in January), `first_day` (on the day of the month of the first day, or the last day of a month that is too short); left out: `calendar` |
| `part` | What a period costs that is not whole. `days` (its days / the days of the whole period), `full` (the full amount), `free` (nothing); left out: `days` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance recurring_bill --amount 3000 --from 2026-01-15 --to 2026-04-10
```

```
Repeating bill

bills

  from        to          days    amount
  2026-01-15  2026-01-31    17  1,645.16
  2026-02-01  2026-02-28    28  3,000.00
  2026-03-01  2026-03-31    31  3,000.00
  2026-04-01  2026-04-10    10  1,000.00

  total                     86  8,645.16

Bills of 3,000, month, from 2026-01-15 to 2026-04-10

  2026-01-15 to 2026-01-31   3,000 x 17 / 31                  = 1,645.1613
                             rounded: 1,645.16
  2026-04-01 to 2026-04-10   3,000 x 10 / 30                  = 1,000
  whole periods              bills for a whole period         = 2
  total                      1,645.16 + 3,000 + 3,000 + 1,000 = 8,645.16
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#recurring_bill?amount=3000&from=2026-01-15&to=2026-04-10)

## currency_gain

**What did I gain or lose because the rate of another currency changed, on bills that are paid and on open ones?** It gives the gain of all bills together, below 0 for a loss, in the own currency. Settled: the part that was paid x (settled_rate - rate). Not settled: the open part x (closing_rate - rate). For a payable the signs are turned round, because a higher rate costs more. Each of the two is rounded for each bill. The table "currency gains" has both for each bill, and a row total.

| Input | |
|---|---|
| `bills` | The bills in the other currency; 1000 at most |
| in each row: `name` | The bill or the party |
| in each row: `kind` | Who pays. `receivable` (a customer pays me), `payable` (I pay a supplier) |
| in each row: `amount` | The amount in the other currency, above 0 |
| in each row: `rate` | The rate on the day of the bill: how much of the own currency one unit costs, above 0 |
| in each row: `settled` | How much of the amount is paid already, from 0 to the amount. Left out: `0` |
| in each row: `settled_rate` | The rate on the day of the payment; needed when something is settled. May be left out |
| `closing_rate` | The rate on the closing day, above 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance currency_gain --bills 'Bill 1=receivable=1000=83=400=84.5;Bill 2=payable=500=82.5' --closing_rate 85
```

```
Gains on another currency

currency gains

  name    kind        settled  not settled      total
  Bill 1  receivable   600.00     1,200.00   1,800.00
  Bill 2  payable        0.00    -1,250.00  -1,250.00

  total                600.00       -50.00     550.00

Currency gains on 2 bills

  Bill 1, settled       400 x (84.5 - 83)  = 600
  Bill 1, not settled   600 x (85 - 83)    = 1,200
  Bill 2, not settled   500 x (82.5 - 85)  = -1,250
  settled               all bills together = 600
  not settled           all bills together = -50
  gain                  600 + (-50)        = 550.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#currency_gain?bills=Bill%201%3Dreceivable%3D1000%3D83%3D400%3D84.5%3BBill%202%3Dpayable%3D500%3D82.5&closing_rate=85)
