# Books

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## account_list

**Which accounts do I have, and on which side does each of them grow?** It gives the number of accounts. The table "chart of accounts" has them in the order assets, liabilities, equity, income, expenses, and inside a kind as they were given. Each one has a number (assets from 1001, liabilities from 2001, equity from 3001, income from 4001, expenses from 5001), its kind, the side on which it grows (debit for assets and expenses, credit for the others), and the statement in which it ends (balance sheet, or profit and loss).

| Input | |
|---|---|
| `accounts` | The accounts, 900 of a kind at most |
| in each row: `account` | The name of the account; each name once |
| in each row: `kind` | What the account is. `asset` (what the business has), `liability` (what it owes), `equity` (what belongs to the owner), `income` (what it earned), `expense` (what it cost) |

```sh
blood-finance account_list --accounts 'Cash=asset;Sales=income;Capital=equity;Rent=expense'
```

```
Chart of accounts

chart of accounts

  number  account  kind     grows on  ends in
  1001    Cash     asset    debit     balance sheet
  3001    Capital  equity   credit    balance sheet
  4001    Sales    income   credit    profit and loss
  5001    Rent     expense  debit     profit and loss

Chart of accounts

  asset       accounts of this kind = 1
  liability   accounts of this kind = 0
  equity      accounts of this kind = 1
  income      accounts of this kind = 1
  expense     accounts of this kind = 1
  accounts    1 + 0 + 1 + 1 + 1     = 4
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#account_list?accounts=Cash%3Dasset%3BSales%3Dincome%3BCapital%3Dequity%3BRent%3Dexpense)

## journal_entry

**Does my journal entry balance, and if not, by how much?** It gives how far the entries are from balancing: for each entry the debits less the credits, without its sign, and all of these together. It is 0 when every entry balances. The table "entries" has one row for each entry with the columns entry, debit, credit and difference, which is debit less credit. For an entry that does not balance the working says what could be the reason: a row that is missing, a row on the wrong side (the difference is twice its amount), or two digits that changed places (the difference can be divided by 9). Also known as `journal`.

| Input | |
|---|---|
| `entries` | The rows of one entry or of several ones; 5000 at most |
| in each row: `date` | The day of the entry |
| in each row: `account` | The name of the account |
| in each row: `debit` | The amount, when it is a debit; not below 0. Left out: `0` |
| in each row: `credit` | The amount, when it is a credit; not below 0. Left out: `0` |
| in each row: `text` | What it was for. May be left out |
| in each row: `entry` | The number of the entry. Rows with the same number belong together; rows without a number belong together when they have the same date. May be left out |

```sh
blood-finance journal_entry --entries '2026-04-01=Cash=50000==Capital paid in;2026-04-01=Capital==50000'
```

```
The entries balance

entries

  entry           debit     credit  difference
  2026-04-01  50,000.00  50,000.00        0.00

  total       50,000.00  50,000.00        0.00

1 entry of a journal

  entry 2026-04-01   debits 50,000 - credits 50,000 = 0
                     it balances
  not balanced       0                              = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#journal_entry?entries=2026-04-01%3DCash%3D50000%3D%3DCapital%20paid%20in%3B2026-04-01%3DCapital%3D%3D50000)

## ledger

**What is on each account after all entries, and do the books balance?** It gives the total of the debits in the trial balance at the end, which is the same as the total of its credits. There is one table for each account, called "account NAME", with its opening balance, its entries in the order of their dates, and the running balance; the balance is counted on the side on which the account grows, so a balance below 0 stands on the unusual side. The table "trial balance" has all accounts in the order in which they were given, each with its balance in the column debit or credit, and a row total. The working has the profit so far (income less expenses), and checks that assets = liabilities + equity + profit. An entry that does not balance is refused, and so are opening balances that do not.

| Input | |
|---|---|
| `accounts` | The accounts with their opening balances; 500 at most |
| in each row: `account` | The name of the account; each name once |
| in each row: `kind` | What the account is. `asset` (what the business has), `liability` (what it owes), `equity` (what belongs to the owner), `income` (what it earned), `expense` (what it cost) |
| in each row: `debit` | Its balance when it is a debit, not below 0. Left out: `0` |
| in each row: `credit` | Its balance when it is a credit, not below 0. Left out: `0` |
| `entries` | The entries, in any order; 5000 rows at most. Each account must be in the list of accounts |
| in each row: `date` | The day of the entry |
| in each row: `account` | The name of the account |
| in each row: `debit` | The amount, when it is a debit; not below 0. Left out: `0` |
| in each row: `credit` | The amount, when it is a credit; not below 0. Left out: `0` |
| in each row: `text` | What it was for. May be left out |
| in each row: `entry` | The number of the entry. Rows with the same number belong together; rows without a number belong together when they have the same date. May be left out |

```sh
blood-finance ledger --accounts 'Cash=asset=20000;Capital=equity==20000;Sales=income;Rent=expense' --entries '2026-04-02=Cash=9000==Sold goods;2026-04-02=Sales==9000;2026-04-05=Rent=4000;2026-04-05=Cash==4000'
```

```
Ledger

account Cash

  date        text                debit    credit    balance
              opening balance                      20,000.00
  2026-04-02  Sold goods       9,000.00            29,000.00
  2026-04-05                             4,000.00  25,000.00

account Capital

  date  text             debit  credit    balance
        opening balance                 20,000.00

account Sales

  date        text             debit    credit   balance
              opening balance                       0.00
  2026-04-02                          9,000.00  9,000.00

account Rent

  date        text                debit  credit   balance
              opening balance                        0.00
  2026-04-05                   4,000.00          4,000.00

trial balance

  account  kind         debit     credit
  Cash     asset    25,000.00
  Capital  equity              20,000.00
  Sales    income               9,000.00
  Rent     expense   4,000.00

  total             29,000.00  29,000.00

Ledger with 4 accounts and 4 rows of entries

  profit so far                    income 9,000 - expenses 4,000  = 5,000
  assets                           the balances of all assets     = 25,000
  liabilities, equity and profit   0 + 20,000 + 5,000             = 25,000
                                   the same as the assets
  total of the trial balance       all debits together            = 29,000
  check                            debits 29,000 - credits 29,000 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#ledger?accounts=Cash%3Dasset%3D20000%3BCapital%3Dequity%3D%3D20000%3BSales%3Dincome%3BRent%3Dexpense&entries=2026-04-02%3DCash%3D9000%3D%3DSold%20goods%3B2026-04-02%3DSales%3D%3D9000%3B2026-04-05%3DRent%3D4000%3B2026-04-05%3DCash%3D%3D4000)

## trial_balance

**Do the balances of all my accounts agree?** It gives the total of the debits less the total of the credits. 0 means that they agree. An account with both a debit and a credit is netted first, so totals can be given as well as balances. The table "trial balance" has each account with its balance in the column debit or credit, and a row total. When they do not agree, the working has the numbers to look for: the difference itself (an amount booked on one side only), half of it (an amount booked on the wrong side), and whether it can be divided by 9 (two digits that changed places).

| Input | |
|---|---|
| `accounts` | The accounts with their balances; 500 at most |
| in each row: `account` | The name of the account; each name once |
| in each row: `kind` | What the account is. `asset` (what the business has), `liability` (what it owes), `equity` (what belongs to the owner), `income` (what it earned), `expense` (what it cost) |
| in each row: `debit` | Its balance when it is a debit, not below 0. Left out: `0` |
| in each row: `credit` | Its balance when it is a credit, not below 0. Left out: `0` |

```sh
blood-finance trial_balance --accounts 'Cash=asset=25000;Capital=equity==20000;Sales=income==9000;Rent=expense=4000'
```

```
The trial balance agrees

trial balance

  account  kind         debit     credit
  Cash     asset    25,000.00
  Capital  equity              20,000.00
  Sales    income               9,000.00
  Rent     expense   4,000.00

  total             29,000.00  29,000.00

Trial balance of 4 accounts

  debits       all debit balances together  = 29,000
  credits      all credit balances together = 29,000
  difference   29,000 - 29,000              = 0
               they agree
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#trial_balance?accounts=Cash%3Dasset%3D25000%3BCapital%3Dequity%3D%3D20000%3BSales%3Dincome%3D%3D9000%3BRent%3Dexpense%3D4000)

## day_book

**What goes into the sales book, the purchase book and the other registers, and what is posted from them?** It gives all money that is posted, which is the total of the debits and the same as the total of the credits. There is a table for each register that has rows: "sales", "purchases", "sales returns", "purchase returns", "receipts" and "payments", with the columns date, party, amount, tax and total, in the order of the dates, and a row total. The table "posting" has the totals with the accounts they go to: sales: debit Customers, credit Sales and Tax on sales. Purchases: debit Purchases and Tax on purchases, credit Suppliers. Returns are the other way round, on Sales returns and Purchase returns, with their tax. Receipts: debit Bank, credit Customers. Payments: debit Suppliers, credit Bank.

| Input | |
|---|---|
| `documents` | The documents, in any order; 5000 at most |
| in each row: `date` | Its day |
| in each row: `kind` | What it is. `sale` (a bill to a customer), `purchase` (a bill from a supplier), `sale_return` (goods that a customer gave back), `purchase_return` (goods that went back to a supplier), `receipt` (money from a customer), `payment` (money to a supplier) |
| in each row: `party` | The customer or the supplier |
| in each row: `amount` | The amount without tax, above 0 |
| in each row: `tax` | The tax on top of it, not below 0; only for bills and returns. Left out: `0` |

```sh
blood-finance day_book --documents '2026-04-02=sale=Asha=10000=1800;2026-04-03=purchase=Ravi=6000=1080;2026-04-09=receipt=Asha=5000'
```

```
Day books

sales

  date        party     amount       tax      total
  2026-04-02  Asha   10,000.00  1,800.00  11,800.00

  total              10,000.00  1,800.00  11,800.00

purchases

  date        party    amount       tax     total
  2026-04-03  Ravi   6,000.00  1,080.00  7,080.00

  total              6,000.00  1,080.00  7,080.00

receipts

  date        party    amount   tax     total
  2026-04-09  Asha   5,000.00        5,000.00

  total              5,000.00  0.00  5,000.00

posting

  register   account               debit     credit
  sales      Customers         11,800.00
  sales      Sales                        10,000.00
  sales      Tax on sales                  1,800.00
  purchases  Purchases          6,000.00
  purchases  Tax on purchases   1,080.00
  purchases  Suppliers                     7,080.00
  receipts   Bank               5,000.00
  receipts   Customers                     5,000.00

  total                        23,880.00  23,880.00

Registers of 3 documents

  sales       10,000 + tax 1,800             = 11,800
  purchases   6,000 + tax 1,080              = 7,080
  receipts    5,000 + tax 0                  = 5,000
  posted      11,800 + 7,080 + 5,000         = 23,880
  check       debits 23,880 - credits 23,880 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#day_book?documents=2026-04-02%3Dsale%3DAsha%3D10000%3D1800%3B2026-04-03%3Dpurchase%3DRavi%3D6000%3D1080%3B2026-04-09%3Dreceipt%3DAsha%3D5000)

## running_balance

**What was the balance of an account after each entry?** It gives the balance at the end. The table "balance" has each row in the order of the dates (rows of one date stay in the order in which they were given) with the balance after it. The working also has the highest and the lowest balance, with the opening one among them.

| Input | |
|---|---|
| `opening` | The balance at the start; below 0 when it is on the other side |
| `lines` | The entries of this account, in any order; 5000 at most |
| in each row: `date` | The day |
| in each row: `debit` | The amount, when it is a debit; not below 0. Left out: `0` |
| in each row: `credit` | The amount, when it is a credit; not below 0. Left out: `0` |
| in each row: `text` | What it was for. May be left out |
| `side` | What makes the balance larger. `debit` (debits add and credits take away, as on an account of an asset, such as the own cash book), `credit` (credits add and debits take away, as on the statement that a bank sends); left out: `debit` |

```sh
blood-finance running_balance --opening 1000 --lines '2026-04-02=500==Sale;2026-04-05==700=Rent'
```

```
Running balance

balance

  date        text              debit  credit   balance
              opening balance                  1,000.00
  2026-04-02  Sale             500.00          1,500.00
  2026-04-05  Rent                     700.00    800.00

Balance after 2 rows

  debits               all debits together                             = 500
  credits              all credits together                            = 700
  highest balance      the highest one, the opening balance among them = 1,500
  lowest balance       the lowest one, the opening balance among them  = 800
  balance at the end   1,000 + 500 - 700                               = 800
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#running_balance?opening=1000&lines=2026-04-02%3D500%3D%3DSale%3B2026-04-05%3D%3D700%3DRent)

## average_balance

**What was the average balance of an account?** It gives the average balance, rounded. days: the balance at the end of each day from the first to the last day, both counted, added up and divided by the number of days. month_ends: the average of the balances at the end of each month of the calendar that ends in this time, and of the last day when no month ends on it. ends: (the balance before the first day + the balance at the end of the last day) / 2. A change counts from the end of its own day on. The time can be 100 years at most. The table "balances" has each balance with the days that it lasted.

| Input | |
|---|---|
| `opening` | The balance before the first day |
| `changes` | What came in, and what went out with a minus, with the date; in any order, each date from the first to the last day; 5000 at most |
| `from` | The first day |
| `to` | The last day; it counts |
| `by` | Which balances are averaged. `days` (those of every day, as banks do it), `month_ends` (those at the end of each month), `ends` (those at the start and at the end); left out: `days` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance average_balance --opening 10000 --changes '2026-04-11=5000 2026-04-21=-3000' --from 2026-04-01 --to 2026-04-30
```

```
Average balance

balances

  from        to          days    balance
  2026-04-01  2026-04-10    10  10,000.00
  2026-04-11  2026-04-20    10  15,000.00
  2026-04-21  2026-04-30    10  12,000.00

Average balance from 2026-04-01 to 2026-04-30

  balances x days   10,000 x 10 + 15,000 x 10 + 12,000 x 10 = 3,70,000
  average balance   3,70,000 / 30                           = 12,333.3333
  rounded           to 2 places, half up                    = 12,333.33
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#average_balance?opening=10000&changes=2026-04-11%3D5000%202026-04-21%3D-3000&from=2026-04-01&to=2026-04-30)

## opening_balance

**Which opening balances do I book, and which amount makes them balance?** It gives what the account into gets so that debits and credits agree: debits less credits of everything else. Above 0 it is a credit, such as the owner's capital; below 0 it is a debit. Rows with the same account are parts of one balance and are added up, such as the open bills of one customer. Accounts of 0 are left out of the table. The table "opening entry" has each account with its balance on one side, then the account into, and a row total.

| Input | |
|---|---|
| `accounts` | The assets, liabilities and equity on the first day, in one or more parts; 5000 rows at most. Income and expenses start at 0 and are refused |
| in each row: `account` | The name of the account; it can be there several times |
| in each row: `kind` | What the account is. `asset` (what the business has), `liability` (what it owes), `equity` (what belongs to the owner), `income` (refused here), `expense` (refused here) |
| in each row: `debit` | The amount when it is a debit, not below 0. Left out: `0` |
| in each row: `credit` | The amount when it is a credit, not below 0. Left out: `0` |
| `into` | The account that takes the difference; refused when it is in the list of accounts. Left out: `Capital` |

```sh
blood-finance opening_balance --accounts 'Cash=asset=5000;Customers=asset=3000;Customers=asset=4500;Suppliers=liability==2500'
```

```
Opening entry

opening entry

  account    kind           debit     credit
  Cash       asset       5,000.00
  Customers  asset       7,500.00
  Suppliers  liability              2,500.00
  Capital    equity                10,000.00

  total                 12,500.00  12,500.00

Opening balances from 4 parts

  debits    all debit balances together    = 12,500
  credits   all credit balances together   = 2,500
  Capital   12,500 - 2,500                 = 10,000
            a credit
  check     debits 12,500 - credits 12,500 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#opening_balance?accounts=Cash%3Dasset%3D5000%3BCustomers%3Dasset%3D3000%3BCustomers%3Dasset%3D4500%3BSuppliers%3Dliability%3D%3D2500)

## petty_cash

**How much does the petty cash need to be full again, and what was it spent on?** It gives the money that fills it up to its fixed amount (imprest): float less what is in the box. What is in the box is counted, or without counted it is float less all payments. The table "petty cash book" has each payment in the order of the dates. The table "entry" has the debit for each kind of cost and the credit of the petty cash; when the count shows less or more than there should be, the difference goes to "Cash short or over". Also known as `imprest`.

| Input | |
|---|---|
| `float` | The fixed amount with which the petty cash starts, above 0 |
| `payments` | What was paid out of it; 2000 at most |
| in each row: `date` | The day |
| in each row: `head` | The kind of cost, such as Tea or Post |
| in each row: `amount` | The amount, above 0 |
| in each row: `text` | What it was for. May be left out |
| `counted` | The money that was counted in the box, not below 0. May be left out |

```sh
blood-finance petty_cash --float 5000 --payments '2026-04-02=Tea=400;2026-04-03=Post=250;2026-04-09=Tea=350' --counted 3980
```

```
Petty cash

petty cash book

  date        head  text    paid      left
  2026-04-02  Tea         400.00  4,600.00
  2026-04-03  Post        250.00  4,350.00
  2026-04-09  Tea         350.00  4,000.00

entry

  account                debit    credit
  Tea                   750.00
  Post                  250.00
  Cash short or over     20.00
  Petty cash                    1,020.00

  total               1,020.00  1,020.00

Petty cash with a fixed amount of 5,000

  spent                  all 3 payments together      = 1,000
  should be in the box   5,000 - 1,000                = 4,000
  short                  4,000 - 3,980                = 20
  fills it up            5,000 - 3,980                = 1,020
  check                  debits 1,020 - credits 1,020 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#petty_cash?float=5000&payments=2026-04-02%3DTea%3D400%3B2026-04-03%3DPost%3D250%3B2026-04-09%3DTea%3D350&counted=3980)
