# Money before it is due

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## bill_discounting

**How much do I get now, when a bank buys a bill or an invoice that is paid later?** It gives the money that comes now: financed - discount - charges. financed = amount x (100 - margin_percent) / 100; the margin comes when the bill is paid. bank discount = financed x percent x days / (100 x year_days). true discount = the same / (1 + percent x days / (100 x year_days)), so that the money now with interest gives exactly financed. charges = amount x fee_percent / 100 + fee. The working has "financed", "discount", "charges", "margin that comes later" (amount - financed), "real cost a year" ((discount + charges) / money now x year_days / days x 100, in percent, not rounded, simple interest) and last "money now". Each amount is rounded, and sums are made of rounded amounts. Money now must be above 0.

| Input | |
|---|---|
| `amount` | The amount of the bill, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `percent` | The rate of the bank in percent a year, from 0 to 1000 |
| `days` | The days until the bill is paid, with days of grace, from 1 to 3650 |
| `discount` | What the interest is counted on. `bank` (on the amount that is financed, as banks do), `true` (on the money that is paid out); left out: `bank` |
| `margin_percent` | The part that the bank holds back until the bill is paid, from 0 to below 100. Left out: `0` |
| `fee_percent` | The commission, in percent of the amount, once and not for a year; from 0 to 100. Left out: `0` |
| `fee` | Other charges, as an amount, 0 or more. Left out: `0` |
| `year_days` | The days of a year that are counted, such as 365 or 360; from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance bill_discounting --amount 500000 --percent 12 --days 73 --margin_percent 10 --fee_percent 0.25 --fee 500
```

```
Discounting a bill of 5,00,000

  financed                  5,00,000 x (100 - 10) / 100        = 4,50,000.00
  discount                  4,50,000 x 12 / 100 x 73 / 365     = 10,800.00
                            bank discount: interest on the amount that is financed
  charges                   5,00,000 x 0.25 / 100 + 500        = 1,750.00
  margin that comes later   5,00,000 - 4,50,000                = 50,000
                            when the bill is paid
  real cost a year          12,550 / 4,37,450 x 365 / 73 x 100 = 14.344497%
  money now                 4,50,000 - 10,800 - 1,750          = 4,37,450
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bill_discounting?amount=500000&percent=12&days=73&margin_percent=10&fee_percent=0.25&fee=500)

## factoring

**Is it cheaper to sell my bills to a factor, or to wait for my customers?** It gives what factoring saves in a year: the cost now less the cost with the factor; below 0 when factoring costs more. NOW: open bills = sales x days_now / year_days; money = open bills x own_percent / 100; bad debts = sales x bad_percent / 100; cost now = money + bad debts + saved. WITH THE FACTOR: open bills = sales x days_then / year_days; advance = open bills x advance_percent / 100; commission = sales x commission_percent / 100; interest = advance x interest_percent / 100; money for the rest = (open bills - advance) x own_percent / 100; bad debts are as now with recourse=yes and 0 with recourse=no; cost = commission + interest + money for the rest + bad debts. Each amount is rounded, and sums are made of rounded amounts. The table "Costs" has the columns what, now and with the factor, with the rows open bills, advance, cost of own money, interest to the factor, commission, bad debts, own work with the bills (saved) and cost of a year. The working has the same amounts, "cost now", "cost with the factor" and "saved by factoring".

| Input | |
|---|---|
| `sales` | The credit sales of a year, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `days_now` | How long customers take to pay now, from 0 to 3650 |
| `days_then` | How long they take with the factor |
| `commission_percent` | The commission of the factor, in percent of the sales, from 0 to 100 |
| `interest_percent` | What the factor takes for the advance, in percent a year, from 0 to 1000 |
| `own_percent` | What other money costs, in percent a year, from 0 to 1000 |
| `recourse` | Must I pay when a customer does not? yes: with recourse, the risk stays with me; no: without recourse, the factor bears it |
| `advance_percent` | The part of the bills that the factor pays at once, from 0 to 100. Left out: `80` |
| `bad_percent` | The part of the sales that is never paid, from 0 to 100. Left out: `0` |
| `saved` | What my own work with the bills costs in a year and would not be needed, 0 or more. Left out: `0` |
| `year_days` | The days of a year that are counted, such as 365 or 360; from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance factoring --sales 8000000 --days_now 60 --days_then 40 --commission_percent 1.5 --interest_percent 14 --own_percent 12 --recourse no --bad_percent 1 --saved 90000 --year_days 360
```

```
Factoring without recourse

Costs

  what                              now  with the factor
  open bills               13,33,333.33      8,88,888.89
  advance                          0.00      7,11,111.11
  cost of own money         1,60,000.00        21,333.33
  interest to the factor           0.00        99,555.56
  commission                       0.00      1,20,000.00
  bad debts                   80,000.00             0.00
  own work with the bills     90,000.00             0.00

  cost of a year            3,30,000.00      2,40,888.89

Factoring without recourse

  open bills now                      80,00,000 x 60 / 360                 = 13,33,333.33
                                      rounded to 2 places, half up; before that it is 13,33,333.3333
  cost of own money now               13,33,333.33 x 12 / 100              = 1,60,000.00
                                      rounded to 2 places, half up; before that it is 1,59,999.9996
  bad debts                           80,00,000 x 1 / 100                  = 80,000.00
  cost now                            1,60,000 + 80,000 + 90,000           = 3,30,000
  open bills with the factor          80,00,000 x 40 / 360                 = 8,88,888.89
                                      rounded to 2 places, half up; before that it is 8,88,888.8889
  advance                             8,88,888.89 x 80 / 100               = 7,11,111.11
                                      rounded to 2 places, half up; before that it is 7,11,111.112
  commission                          80,00,000 x 1.5 / 100                = 1,20,000.00
  interest to the factor              7,11,111.11 x 14 / 100               = 99,555.56
                                      rounded to 2 places, half up; before that it is 99,555.5554
  open bills without the advance      8,88,888.89 - 7,11,111.11            = 1,77,777.78
  cost of own money with the factor   1,77,777.78 x 12 / 100               = 21,333.33
                                      rounded to 2 places, half up; before that it is 21,333.3336
  cost with the factor                1,20,000 + 99,555.56 + 21,333.33 + 0 = 2,40,888.89
                                      the factor bears the bad debts
  saved by factoring                  3,30,000 - 2,40,888.89               = 89,111.11
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#factoring?sales=8000000&days_now=60&days_then=40&commission_percent=1.5&interest_percent=14&own_percent=12&recourse=no&bad_percent=1&saved=90000&year_days=360)

## forfaiting

**How much do I get now for bills of an export that are paid in the years to come?** It gives the money that comes now, in the currency of exchange_rate: (all bills - all discounts - commitment fee - fee) x exchange_rate, rounded. For each bill T = (days + grace_days) / year_days. by=straight: discount = amount x percent / 100 x T. by=yield: the money for the bill is amount / (1 + percent / 100 x T), which is rounded, and the discount is what is left: amount - that money. commitment fee = all bills x commitment_percent / 100 x commitment_days / year_days. Each amount is rounded, and sums are made of rounded amounts. The table "Bills" has the columns bill (1, 2, ...), amount, days (with days of grace), discount and money now, and a last row total. The working has "bills", "discount", "commitment fee", "money in the currency of the bills", "cost in percent" (all that is taken off / bills x 100, not rounded) and last "money now". The money must be above 0. The buyer of the bills bears all risks, so nothing is paid back.

| Input | |
|---|---|
| `bills` | The bills; 100 at most. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `amount` | The amount, above 0 |
| in each row: `days` | The days until it is due, from 1 to 7300 |
| `percent` | The discount rate in percent a year, from 0 to 1000 |
| `by` | How the rate is used. `straight` (on the amount of the bill), `yield` (on the money that is paid out, with simple interest) |
| `grace_days` | Days that are added for a late payment, from 0 to 365. Left out: `0` |
| `commitment_percent` | The fee for keeping the offer open, in percent a year, from 0 to 100. Left out: `0` |
| `commitment_days` | For how many days the offer is kept open, from 0 to 3650. Left out: `0` |
| `fee` | Other fees in the currency of the bills, as an amount, 0 or more. Left out: `0` |
| `exchange_rate` | How much one unit of the currency of the bills is worth, above 0. Left out: `1` |
| `year_days` | The days of a year that are counted, from 1 to 366. Left out: `360` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance forfaiting --bills '100000=180;100000=360' --percent 8 --by straight --grace_days 3 --commitment_percent 1 --commitment_days 60 --exchange_rate 84.5
```

```
Forfaiting

Bills

   bill       amount  days   discount    money now
      1  1,00,000.00   183   4,066.67    95,933.33
      2  1,00,000.00   363   8,066.67    91,933.33

  total  2,00,000.00        12,133.34  1,87,866.66

Forfaiting

  discount 1                           1,00,000 x 8 / 100 x 183 / 360    = 4,066.67
                                       rounded to 2 places, half up; before that it is 4,066.6667
  discount 2                           1,00,000 x 8 / 100 x 363 / 360    = 8,066.67
                                       rounded to 2 places, half up; before that it is 8,066.6667
  bills                                1,00,000 + 1,00,000               = 2,00,000
  discount                             4,066.67 + 8,066.67               = 12,133.34
  commitment fee                       2,00,000 x 1 / 100 x 60 / 360     = 333.33
                                       rounded to 2 places, half up; before that it is 333.3333
  money in the currency of the bills   2,00,000 - 12,133.34 - 333.33 + 0 = 1,87,533.33
  cost in percent                      12,466.67 / 2,00,000 x 100        = 6.233335%
  money now                            1,87,533.33 x 84.5                = 1,58,46,566.39
                                       rounded to 2 places, half up; before that it is 1,58,46,566.385
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#forfaiting?bills=100000%3D180%3B100000%3D360&percent=8&by=straight&grace_days=3&commitment_percent=1&commitment_days=60&exchange_rate=84.5)

## cash_balance_baumol

**How much money should I take out of my investments each time, when I spend evenly (Baumol)?** It gives the best amount for one withdrawal: the square root of (2 x need x trade_cost / (percent / 100)), rounded. The working has "best amount", "withdrawals a year" (need / the exact amount, not rounded), "average cash" (half of the exact amount), "cost of withdrawals", "interest lost" (average cash x percent / 100) and "both costs" (the two rounded ones added). All of them are worked out with the exact amount, and money is rounded.

| Input | |
|---|---|
| `need` | The cash that is needed in a year, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `trade_cost` | What one sale of investments costs, above 0 |
| `percent` | What investments bring in percent a year, above 0 and not above 1000; when need is not for a year, for that time |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance cash_balance_baumol --need 2400000 --trade_cost 150 --percent 8
```

```
Best cash balance, Baumol

  best amount           (2 x 24,00,000 x 150 / (8 / 100))^(1/2) = 94,868.33
                        rounded to 2 places, half up; before that it is 94,868.3298
  withdrawals a year    24,00,000 / 94,868.32980505138          = 25.298221281347
  average cash          94,868.32980505138 / 2                  = 47,434.16
                        rounded to 2 places, half up; before that it is 47,434.1649
  cost of withdrawals   25.298221281347 x 150                   = 3,794.73
                        rounded to 2 places, half up; before that it is 3,794.7332
  interest lost         94,868.32980505138 / 2 x 8 / 100        = 3,794.73
                        rounded to 2 places, half up; before that it is 3,794.7332
  both costs            3,794.73 + 3,794.73                     = 7,589.46
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_balance_baumol?need=2400000&trade_cost=150&percent=8)

## cash_balance_miller_orr

**Between which limits should my cash move, when payments come and go by chance (Miller-Orr)?** It gives the return point: the cash to go back to. spread = 3 x the third root of (3 / 4 x trade_cost x deviation^2 / i), where i = percent / 100 / year_days is the interest of a day. return point = lowest + spread / 3, and upper limit = lowest + spread. At the upper limit, buy investments for upper limit - return point; at the lowest one, sell for return point - lowest. The working has "interest of a day", "variance" (deviation^2), "spread", "upper limit", "average cash" (lowest + 4 / 9 x spread) and last "return point". Each amount is worked out with the exact spread and then rounded.

| Input | |
|---|---|
| `trade_cost` | What one sale or purchase of investments costs, above 0 |
| `deviation` | The standard deviation of the change of the cash in a day, above 0; when you have the variance, its square root |
| `percent` | What investments bring in percent a year, above 0 and not above 1000 |
| `lowest` | The cash that must always be there, 0 or more. Left out: `0` |
| `year_days` | The days of a year that are counted, such as 365 or 360; from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance cash_balance_miller_orr --trade_cost 1000 --deviation 2000 --percent 9 --lowest 10000 --year_days 360
```

```
Limits for cash, Miller and Orr

  interest of a day   9 / 100 / 360                                           = 0.00025
                      as a plain number
  variance            2,000^2                                                 = 40,00,000
  spread              3 x (3 / 4 x 1,000 x 40,00,000 / (9 / 100 / 360))^(1/3) = 68,682.854553199912
  upper limit         10,000 + 68,682.854553199912                            = 78,682.85
                      rounded to 2 places, half up; before that it is 78,682.8546
  average cash        10,000 + 4 / 9 x 68,682.854553199912                    = 40,525.71
                      rounded to 2 places, half up; before that it is 40,525.7131
  return point        10,000 + 68,682.854553199912 / 3                        = 32,894.28
                      rounded to 2 places, half up; before that it is 32,894.2849
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_balance_miller_orr?trade_cost=1000&deviation=2000&percent=9&lowest=10000&year_days=360)

## commercial_paper

**What does a commercial paper bring me now, and what does it cost a year with all fees?** It gives the cost in percent a year with simple interest: (amount - net money) / net money x year_days / days x 100. T = days / year_days. issue price, rounded: amount / (1 + percent / 100 x T) with on=price, and amount x (1 - percent / 100 x T) with on=face. fees = amount x fee_percent / 100, rounded, + fee. net money = issue price - fees, above 0. The working has "issue price", "fees", "net money", "cost with interest on interest" (((amount / net money)^(1 / T) - 1) x 100) and last "cost a year". The two percentages are not rounded; 15 decimals are kept.

| Input | |
|---|---|
| `amount` | The amount that is paid back, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `percent` | The rate in percent a year, from 0 to 1000 |
| `days` | For how many days, from 1 to 3650 |
| `on` | What the rate is counted on. `price` (on the money that lenders pay (a yield)), `face` (on the amount that is paid back (a discount)) |
| `fee_percent` | Fees such as rating, agent and stamp duty, in percent of the amount, once and not for a year; from 0 to 100. Left out: `0` |
| `fee` | Other fees, as an amount, 0 or more. Left out: `0` |
| `year_days` | The days of a year that are counted, such as 365 or 360; from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance commercial_paper --amount 10000000 --percent 9 --days 90 --on price --fee_percent 0.2 --fee 15000
```

```
Commercial paper of 1,00,00,000 for 90 days

  issue price                      1,00,00,000 / (1 + 9 / 100 x 90 / 365)              = 97,82,900.03
                                   rounded to 2 places, half up; before that it is 97,82,900.0268
  fees in percent of the amount    1,00,00,000 x 0.2 / 100                             = 20,000.00
  fees                             20,000 + 15,000                                     = 35,000
  net money                        97,82,900.03 - 35,000                               = 97,47,900.03
  cost with interest on interest   ((1,00,00,000 / 97,47,900.03)^(365 / 90) - 1) x 100 = 10.910276%
  cost a year                      2,52,099.97 / 97,47,900.03 x 365 / 90 x 100         = 10.488469%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#commercial_paper?amount=10000000&percent=9&days=90&on=price&fee_percent=0.2&fee=15000)

## credit_letter_cost

**What does a letter of credit or a bank guarantee cost me?** It gives the whole cost: commission + fee + tax + lost interest. charged days = days, raised to a whole multiple of period_days, because banks count each period that has begun. commission = amount x percent / 100 x charged days / year_days, but at least least. tax = (commission + fee) x tax_percent / 100. margin = amount x margin_percent / 100, which lies at the bank. lost interest = margin x (own_percent - deposit_percent) / 100 x days / year_days, with the real days; it is below 0 when the deposit brings more than the money costs. Each amount is rounded, and sums are made of rounded amounts. The working has "charged days", "commission", "tax", "margin", "lost interest", "cost in percent a year" (cost / amount x year_days / days x 100, not rounded) and last "cost".

| Input | |
|---|---|
| `amount` | The amount that the bank promises, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `percent` | The commission in percent a year, from 0 to 100 |
| `days` | For how many days, from 1 to 36500 |
| `period_days` | The commission is charged for whole periods of so many days: 1 for real days, 90 for quarters of a year of 360 days; from 1 to 366. Left out: `1` |
| `least` | The lowest commission, 0 or more. Left out: `0` |
| `fee` | Other fees, such as for messages and papers, as an amount, 0 or more. Left out: `0` |
| `tax_percent` | The tax on commission and fees, from 0 to 100. Left out: `0` |
| `margin_percent` | The part of the amount that must lie at the bank, from 0 to 100. Left out: `0` |
| `own_percent` | What money costs me, in percent a year, from 0 to 1000. Left out: `0` |
| `deposit_percent` | What the bank pays on the margin, in percent a year, from 0 to 1000. Left out: `0` |
| `year_days` | The days of a year that are counted, such as 365 or 360; from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance credit_letter_cost --amount 2000000 --percent 1.8 --days 100 --period_days 90 --fee 1500 --tax_percent 18 --margin_percent 10 --own_percent 12 --deposit_percent 6 --year_days 360
```

```
Cost of a promise of a bank for 20,00,000

  charged days             2 x 90                                  = 180
                           100 days, and each period that has begun counts
  commission by the rate   20,00,000 x 1.8 / 100 x 180 / 360       = 18,000.00
  commission               the larger one of 18,000 and 0          = 18,000
  commission and fees      18,000 + 1,500                          = 19,500
  tax                      19,500 x 18 / 100                       = 3,510.00
  margin                   20,00,000 x 10 / 100                    = 2,00,000.00
  lost interest            2,00,000 x (12 - 6) / 100 x 100 / 360   = 3,333.33
                           rounded to 2 places, half up; before that it is 3,333.3333
  cost in percent a year   26,343.33 / 20,00,000 x 360 / 100 x 100 = 4.741799%
  cost                     19,500 + 3,510 + 3,333.33               = 26,343.33
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#credit_letter_cost?amount=2000000&percent=1.8&days=100&period_days=90&fee=1500&tax_percent=18&margin_percent=10&own_percent=12&deposit_percent=6&year_days=360)

## supply_chain_finance

**What does a supplier gain, when a bank pays early at the good rate of the customer (supply chain finance)?** It gives what the supplier saves: cost of waiting - cost of the programme. cost of waiting = amount x supplier_percent / 100 x (days - early_day) / year_days, the supplier's own loan for the same time. discount = amount x percent / 100 x (days - early_day) / year_days. programme fee = amount x fee_percent / 100. cost of the programme = discount + programme fee. Each amount is rounded, and sums are made of rounded amounts. The working has these names, "money for the supplier" (amount - cost of the programme), with days_before also "gain of the customer" = amount x customer_percent / 100 x (days - days_before) / year_days (below 0 when the customer now pays earlier), and last "gain of the supplier".

| Input | |
|---|---|
| `amount` | The bills, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `days` | On which day after the bill the customer pays the bank, from 1 to 3650 |
| `early_day` | On which day the supplier gets the money, before days |
| `percent` | The rate of the programme in percent a year, from 0 to 1000 |
| `supplier_percent` | What the supplier pays for its own loans, in percent a year, from 0 to 1000 |
| `fee_percent` | A fee of the programme, in percent of the amount, once and not for a year; from 0 to 100. Left out: `0` |
| `days_before` | On which day the customer paid before there was the programme, 3650 at most. May be left out |
| `customer_percent` | What money costs the customer, in percent a year, from 0 to 1000; needed with days_before. May be left out |
| `year_days` | The days of a year that are counted, such as 365 or 360; from 1 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance supply_chain_finance --amount 1000000 --days 90 --early_day 10 --percent 7 --supplier_percent 14 --fee_percent 0.1 --days_before 45 --customer_percent 8
```

```
Early payment for bills of 10,00,000

  cost of waiting          10,00,000 x 14 / 100 x 80 / 365       = 30,684.93
                           rounded to 2 places, half up; before that it is 30,684.9315; what a loan of the supplier costs for the 80 days from day 10 to day 90
  discount                 10,00,000 x 7 / 100 x 80 / 365        = 15,342.47
                           rounded to 2 places, half up; before that it is 15,342.4658
  programme fee            10,00,000 x 0.1 / 100                 = 1,000.00
  cost of the programme    15,342.47 + 1,000                     = 16,342.47
  money for the supplier   10,00,000 - 16,342.47                 = 9,83,657.53
  gain of the customer     10,00,000 x 8 / 100 x (90 - 45) / 365 = 9,863.01
                           rounded to 2 places, half up; before that it is 9,863.0137; from paying on day 90 and not on day 45
  gain of the supplier     30,684.93 - 16,342.47                 = 14,342.46
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#supply_chain_finance?amount=1000000&days=90&early_day=10&percent=7&supplier_percent=14&fee_percent=0.1&days_before=45&customer_percent=8)
