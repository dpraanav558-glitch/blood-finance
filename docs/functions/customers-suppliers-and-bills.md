# Customers, suppliers and bills

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## party_balances

**How much does each customer owe me, and how much do I owe each supplier?** It gives what all of them owe less what they are owed: all debits less all credits. The table "parties" has each party in the order in which it comes first, with its debits, its credits, and in the column owes_me or i_owe the difference; the row total adds up each column. A party that is both customer and supplier under one name is netted.

| Input | |
|---|---|
| `entries` | The entries with each party; an opening balance is a row as well; 5000 at most |
| in each row: `date` | The day |
| in each row: `party` | The customer or the supplier |
| in each row: `debit` | What the party owes more: a bill to a customer, or a payment to a supplier; not below 0. Left out: `0` |
| in each row: `credit` | What the party owes less: a payment of a customer, or a bill of a supplier; not below 0. Left out: `0` |
| in each row: `text` | What it was for. May be left out |

```sh
blood-finance party_balances --entries '2026-04-01=Asha=10000;2026-04-03=Ravi==6000;2026-04-09=Asha==4000'
```

```
Balances of customers and suppliers

parties

  party     debits    credits   owes_me     i_owe
  Asha   10,000.00   4,000.00  6,000.00
  Ravi        0.00   6,000.00            6,000.00

  total  10,000.00  10,000.00  6,000.00  6,000.00

Balances of 2 parties

  owed to me   all debit balances together  = 6,000
  owed by me   all credit balances together = 6,000
  difference   6,000 - 6,000                = 0
  check        10,000 - 10,000              = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#party_balances?entries=2026-04-01%3DAsha%3D10000%3B2026-04-03%3DRavi%3D%3D6000%3B2026-04-09%3DAsha%3D%3D4000)

## match_payments

**Which bills does a payment pay, and what is still open?** It gives what is still open on all bills together. First each payment with a named bill goes to this bill. Then, in the order of their dates, all payments and rests go to the oldest bill that is open, and bills of one date are taken in the order of the list. A bill that is younger than the payment is paid too. The table "matches" has each payment with its bill, the amount, and chosen or oldest; the table "bills" has each bill with its amount, what was paid and what is open, and a row total; the table "payments" has what each payment has left, which is an advance. Also known as `fifo_match`.

| Input | |
|---|---|
| `bills` | The bills; 1000 at most |
| in each row: `bill` | The name or the number of the bill; each one once |
| in each row: `date` | The day of the bill, or the day on which it is due: the oldest bill is the one with the first date |
| in each row: `amount` | What is to be paid, above 0 |
| `payments` | The payments; 1000 at most |
| in each row: `payment` | Its name or number; each one once |
| in each row: `date` | Its day |
| in each row: `amount` | The amount, above 0 |
| in each row: `bill` | The bill that it was made for, when somebody chose one. May be left out |
| `rest` | What happens with the rest of a payment for a named bill, when it is more than what is open on the bill. `oldest` (it goes to the oldest open bill), `keep` (it stays an advance); left out: `oldest` |

```sh
blood-finance match_payments --bills 'B1=2026-04-01=5000;B2=2026-04-20=3000' --payments P1=2026-05-02=6000
```

```
Payments and their bills

matches

  payment  bill    amount  how
  P1       B1    5,000.00  oldest
  P1       B2    1,000.00  oldest

bills

  bill   date          amount      paid      open
  B1     2026-04-01  5,000.00  5,000.00      0.00
  B2     2026-04-20  3,000.00  1,000.00  2,000.00

  total              8,000.00  6,000.00  2,000.00

payments

  payment  date          amount      used  left
  P1       2026-05-02  6,000.00  6,000.00  0.00

  total                6,000.00  6,000.00  0.00

1 payment for 2 bills

  payments     all together                             = 6,000
  not used     what is left of the payments, an advance = 0
  still open   8,000 - (6,000 - 0)                      = 2,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#match_payments?bills=B1%3D2026-04-01%3D5000%3BB2%3D2026-04-20%3D3000&payments=P1%3D2026-05-02%3D6000)

## days_to_pay

**How many days does a customer take to pay, bill by bill?** It gives the average number of days from a bill to its payment over all paid bills, each one weighted by its amount: sum of amount x days / sum of amounts. The day of the bill does not count, and the day of the payment does. The working also has the plain average, and with due dates the days late on average, weighted in the same way, over the paid bills that have a due date: days from due to paid, and a payment before the due date counts as 0 days late. The table "bills" has each bill with its days and its days late. A bill without a payment does not count; with the input on, the table says how old it is.

| Input | |
|---|---|
| `bills` | The bills; 5000 at most, and one of them must be paid |
| in each row: `bill` | The name or the number of the bill |
| in each row: `date` | The day of the bill |
| in each row: `amount` | Its amount, above 0 |
| in each row: `paid` | The day on which it was paid, not before the bill; leave it out when it is open. May be left out |
| in each row: `due` | The day on which it was due. May be left out |
| `on` | The day on which the age of the open bills is counted. May be left out |

```sh
blood-finance days_to_pay --bills 'B1=2026-04-01=1000=2026-05-01;B2=2026-04-10=3000=2026-04-20'
```

```
Days to pay

bills

  bill  date          amount  paid        days  days late
  B1    2026-04-01  1,000.00  2026-05-01    30
  B2    2026-04-10  3,000.00  2026-04-20    10

Days to pay, for 2 paid bills

  plain average    40 / 2                  = 20
  amounts          all paid bills together = 4,000
  amounts x days   all paid bills together = 60,000
  average days     60,000 / 4,000          = 15
                   each bill is weighted by its amount
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#days_to_pay?bills=B1%3D2026-04-01%3D1000%3D2026-05-01%3BB2%3D2026-04-10%3D3000%3D2026-04-20)

## apply_advance

**How much of an advance is used for each bill, and what is left of it?** It gives what is left of the advance after all bills. The bills take from it in the order of the list. Each bill takes percent of its amount, rounded, but never more than what is left; with 100 percent it takes its whole amount, which is not rounded. The table "bills" has each bill with its amount, what it takes from the advance, what is still to be paid, and the advance that is left after it.

| Input | |
|---|---|
| `advance` | The money that was paid in advance, above 0 |
| `bills` | The bills in the order in which they come; 1000 at most |
| in each row: `bill` | The name or the number of the bill |
| in each row: `amount` | Its amount, above 0 |
| `percent` | The part of each bill that is taken from the advance, above 0 and up to 100. Contracts for buildings often have a rate such as 10. Left out: `100` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance apply_advance --advance 10000 --bills 'B1=6000;B2=7000' --percent 100
```

```
Advance and bills

bills

  bill      amount  from the advance    to pay  advance left
  B1      6,000.00          6,000.00      0.00      4,000.00
  B2      7,000.00          4,000.00  3,000.00          0.00

  total  13,000.00         10,000.00  3,000.00          0.00

Advance of 10,000 for 2 bills

  used           6,000 + 4,000   = 10,000
  still to pay   13,000 - 10,000 = 3,000
  advance left   10,000 - 10,000 = 0.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#apply_advance?advance=10000&bills=B1%3D6000%3BB2%3D7000&percent=100)

## bill_of_exchange

**When is a bill of exchange due, what does the bank pay for it, and how is it booked?** It gives the money that the one who drew the bill gets: amount less the discount when a bank buys it, and the amount when it is kept until it is due. When it is dishonoured, it is what the one who accepted it then owes: amount + noting. Due date: drawn and count days or months later (the same day of the month, or the last day of a shorter month), and then the days of grace; holidays are not looked at. Discount: amount x discount_percent / 100 x the time from discount_on to the due date, counted by rule; it is rounded, and refused when it is more than the bill. The table "dates" has the days; the tables "books of the drawer" and "books of the acceptor" have the entries of both, from the acceptance to the end.

| Input | |
|---|---|
| `amount` | The amount of the bill, above 0 |
| `drawn` | The day from which the time runs |
| `count` | After how many months or days it is due; 1200 at most |
| `unit` | What count counts. `month` (months), `day` (days); left out: `month` |
| `grace` | Days of grace; 3 in the law of India, and 0 in most other countries; 30 at most. Left out: `0` |
| `discount_percent` | The bank's rate in percent a year, when the bill is sold to a bank; not below 0. May be left out |
| `discount_on` | The day on which it is sold; when it is left out, the day drawn. May be left out |
| `rule` | How the time of the discount is counted. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures); left out: `act365` |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `dishonoured` | The one who accepted it does not pay on the due date: yes or no. Left out: `no` |
| `noting` | What it costs to have this noted; only with dishonoured=yes. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance bill_of_exchange --amount 50000 --drawn 2026-04-01 --count 3 --grace 3 --discount_percent 12 --discount_on 2026-04-04
```

```
Bill of exchange, due on 2026-07-04

dates

  what                       date
  drawn                      2026-04-01
  without the days of grace  2026-07-01
  sold to the bank           2026-04-04
  due                        2026-07-04

books of the drawer

  date        account                 debit       credit
  2026-04-01  Bills receivable    50,000.00
  2026-04-01  Acceptor                         50,000.00
  2026-04-04  Bank                48,504.11
  2026-04-04  Discount             1,495.89
  2026-04-04  Bills receivable                 50,000.00

  total                         1,00,000.00  1,00,000.00

books of the acceptor

  date        account              debit       credit
  2026-04-01  Drawer           50,000.00
  2026-04-01  Bills payable                 50,000.00
  2026-07-04  Bills payable    50,000.00
  2026-07-04  Bank                          50,000.00

  total                      1,00,000.00  1,00,000.00

Bill of exchange of 50,000, due on 2026-07-04

  days until it is due   2026-04-01 to 2026-07-04           = 94
                         3 months and 3 days of grace
  days                   2026-04-04 to 2026-07-04           = 91
                         actual/365; the last day does not count
  discount               50,000 x 12 / 100 x 91 / 365       = 1,495.8904
                         rounded: 1,495.89
  the bank pays          50,000 - 1,495.89                  = 48,504.11
  check                  debits 1,00,000 - credits 1,00,000 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bill_of_exchange?amount=50000&drawn=2026-04-01&count=3&grace=3&discount_percent=12&discount_on=2026-04-04)

## average_due_date

**On which one day can I pay several bills, so that nobody loses interest?** It gives the date: the base day + the sum of amount x days from the base day, divided by the sum of the amounts. The days are rounded to a whole day, half a day up. The base day does not change the result. Bills that go the other way have a minus, and the sum must not be 0. Then the day can lie outside of the due dates, which the working notes; when it lies further outside than the whole time from the first to the last due date, it is refused, because the two sides cancel each other for the most part. The table "products" has each bill with its days and its product.

| Input | |
|---|---|
| `amounts` | The amounts with the days on which they are due; 1000 at most |
| `base` | The day from which the days are counted; when it is left out, the first of the due dates. May be left out |

```sh
blood-finance average_due_date --amounts '2026-04-10=5000 2026-05-20=3000 2026-06-15=2000'
```

```
Average due date: 2026-05-05

products

  date           amount  days      product
  2026-04-10   5,000.00     0         0.00
  2026-05-20   3,000.00    40  1,20,000.00
  2026-06-15   2,000.00    66  1,32,000.00

  total       10,000.00        2,52,000.00

Average due date, with days from 2026-04-10

  amounts            all together                = 10,000
  products           amount x days, all together = 2,52,000
  days               2,52,000 / 10,000           = 25.2
                     rounded to a whole day, half a day up
  average due date   2026-04-10 and 25 days      = 2026-05-05
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#average_due_date?amounts=2026-04-10%3D5000%202026-05-20%3D3000%202026-06-15%3D2000)

## account_current

**What is the balance of a running account between two people, with interest?** It gives the balance at the end of the day to, with the interest: above 0 the other one owes it to me (a debit), below 0 I owe it. Interest of each row: amount x percent / 100 x the time from its date to the day to, counted by rule; the first day does not count. Debits bring interest to me, credits take it away, and it is simple interest. A row after the day to counts in the balance and its interest is taken back (red ink). Only the sum of the interest is rounded. The table "account" has each row with its days and its product, amount x days.

| Input | |
|---|---|
| `lines` | The rows, with an opening balance as a row on its day; 1000 at most |
| in each row: `date` | The day |
| in each row: `debit` | The amount, when it is a debit; not below 0. Left out: `0` |
| in each row: `credit` | The amount, when it is a credit; not below 0. Left out: `0` |
| in each row: `text` | What it was for. May be left out |
| `to` | The day to which the account is made up |
| `percent` | The rate in percent a year for both sides, not below 0 |
| `rule` | How the time is counted. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures); left out: `act365` |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance account_current --lines '2026-01-01=10000;2026-02-15==4000;2026-03-10=2500' --to 2026-06-30 --percent 10
```

```
Account current

account

  date        text          debit     credit  days       product
  2026-01-01            10,000.00              180  18,00,000.00
  2026-02-15                        4,000.00   135  -5,40,000.00
  2026-03-10             2,500.00              112   2,80,000.00
  2026-06-30  interest     421.92
  2026-06-30  balance               8,921.92

  total                 12,921.92  12,921.92        15,40,000.00

Account current to 2026-06-30 with 10% interest

  balance without interest   12,500 - 4,000                       = 8,500
  products                   amount x days, all together          = 15,40,000
                             actual/365
  interest                   15,40,000 x 10 / 100 / 365           = 421.9178
                             rounded: 421.92
  balance at the end         8,500 + 421.92                       = 8,921.92
                             the other one owes it to me
  check                      debits 12,921.92 - credits 12,921.92 = 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#account_current?lines=2026-01-01%3D10000%3B2026-02-15%3D%3D4000%3B2026-03-10%3D2500&to=2026-06-30&percent=10)
