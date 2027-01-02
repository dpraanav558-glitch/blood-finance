# Financial instruments

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## effective_interest

**What is the real interest rate of a loan or a bond with all its fees, and what does it stand for after each period (effective interest method, IFRS 9)?** It gives the real rate in percent a year: (1 + rate of a period)^(periods in a year) - 1, 15 places. The working also has the rate of one period. The real rate of a period is the one at which all payments together are worth the first amount; it is not rounded, and it is kept with 20 places. Interest of a period: the amount at its start x this rate, rounded; the last one takes the difference, so that the amount ends at exactly 0. It is refused when the interest of the last period would be off by more than 1 and 1% of its payment, as with coarse rounding, very many periods or very high rates. The table has each period: at the start, interest, paid, at the end (amortised cost), and a row total. Also known as `amortised_cost`.

| Input | |
|---|---|
| `amount` | What was paid out or received on the first day, after all fees and with any premium; above 0 |
| `payments` | What is paid in each period, interest and repayment together, from the first one to the last one; from 1 to 1200, none below 0, the last one above 0 |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance effective_interest --amount 1000 --payments '59 59 59 59 1309' --every year --round 0
```

```
Loan or bond of 1000 with 5 payments

Periods

  period  at the start  interest   paid  at the end
       1         1,000       100     59       1,041
       2         1,041       104     59       1,086
       3         1,086       109     59       1,136
       4         1,136       114     59       1,191
       5         1,191       118  1,309           0

   total                     545  1,545

Loan or bond of 1,000 with 5 payments

  real rate for a year      the rate at which all 5 payments are worth 1,000 on the first day = 0.09995318668906872611
  interest of all periods   1,545 - 1,000                                                     = 545
  real rate for a year      ((1 + 0.09995318668906872611)^1 - 1) x 100                        = 9.995318668906873%
                            with interest on interest
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#effective_interest?amount=1000&payments=59%2059%2059%2059%201309&every=year&round=0)

## spread_fees

**How are fees and a premium or discount spread over the life of a loan or a bond?** It gives the whole amount that is spread: premium + fees for the one who lends, and premium - fees for the one who borrows. Above 0 it makes the interest of each period smaller than what is paid, below 0 larger. The loan starts at face + this amount and ends at face. way=effective: interest at the real rate; the part of a period is what is paid as interest less that. The real rate of a period is the one at which all payments together are worth the first amount; it is not rounded, and it is kept with 20 places. Interest of a period: the amount at its start x this rate, rounded; the last one takes the difference, so that the amount ends at exactly 0. It is refused when the interest of the last period would be off by more than 1 and 1% of its payment, as with coarse rounding, very many periods or very high rates. way=equal: the same part each period, rounded, and the last one takes the difference. The interest paid in a period is face x percent / 100 / periods in a year, rounded. The table has each period with the interest paid, the part, the interest in the profit, and the loan at the end.

| Input | |
|---|---|
| `face` | The amount that is paid back at the end, above 0 |
| `percent` | The interest that is paid, in percent a year, from 0 to 1000; divided by the periods of a year |
| `count` | How many periods, from 1 to 1200 |
| `premium` | What was paid above the face value; below 0 for a discount. Left out: `0` |
| `fees` | Fees and costs of your side that belong to the loan; below 0 when you received them. Left out: `0` |
| `side` | Who you are. `lend` (you gave the money), `borrow` (you got the money); left out: `lend` |
| `way` | How it is spread. `effective` (at the real rate, as IFRS 9 wants it), `equal` (in equal parts); left out: `effective` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance spread_fees --face 100000 --percent 8 --count 4 --premium -3000 --fees 500 --side borrow --every year
```

```
Fees and premium of a loan taken of 100000, over 4 periods

Periods

  period  at the start  interest paid  part that is spread  interest in the profit   at the end
       1     96,500.00       8,000.00              -764.41                8,764.41    97,264.41
       2     97,264.41       8,000.00              -833.84                8,833.84    98,098.25
       3     98,098.25       8,000.00              -909.57                8,909.57    99,007.82
       4     99,007.82       8,000.00              -992.18                8,992.18  1,00,000.00

   total                    32,000.00            -3,500.00               35,500.00

Fees and premium of a loan taken of 1,00,000, over 4 periods

  interest paid in a period             1,00,000 x 8 / 100 / 1 = 8,000.00
  on the first day                      1,00,000 - 3,000 - 500 = 96,500
  real rate for a year                  the rate at which 4 x 8,000 and 1,00,000 at the end are worth 96,500 on the first day
                                                               = 0.09082292360162963825
  interest in the profit, all periods   32,000 - (-3,500)      = 35,500
  spread over the life                  96,500 - 1,00,000      = -3,500
                                        below 0: it makes the interest in the profit larger than what is paid
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#spread_fees?face=100000&percent=8&count=4&premium=-3000&fees=500&side=borrow&every=year)

## fair_value_changes

**Where do the changes go when shares or bonds stand in the books at fair value (IFRS 9)?** It gives all changes that go into the profit, below 0 for a loss. kind=profit: each change goes into the profit, and costs too, on the first day. kind=shares: everything goes into a reserve in equity (other comprehensive income) and never into the profit; when they are sold, the reserve moves to other reserves. kind=debt: a change of the fair value less the change of the amortised cost goes into the reserve (the interest that makes the amortised cost change is not shown here); when it is sold, the whole reserve, with the last change, goes into the profit: in that row of the table "into equity" has the change less what goes out of the reserve, and the reserve is 0. For shares and debt the costs are a part of the first amount. Nothing is rounded. The table has each date with the value, the change, what goes to the profit, what goes to equity, and the reserve.

| Input | |
|---|---|
| `values` | What was paid on the first day without costs, and then the fair value on each later date, the last one being the price when it is sold; from 2 to 500, none below 0 |
| `kind` | How the investment is treated. `profit` (through the profit), `shares` (shares for which equity was chosen), `debt` (debt that is held for its interest and for sale) |
| `costs` | The costs of buying, not below 0. Left out: `0` |
| `amortised` | For kind=debt: the amortised cost on the same dates, as effective_interest gives it; left out, it stays at the first amount. May be left out |
| `sold` | Is the last value the price of a sale?. Left out: `no` |

```sh
blood-finance fair_value_changes --values '100000 104000 101000' --kind debt --amortised '100000 100500 101000' --sold yes
```

```
Investment at fair value, debt with changes into equity

Dates

  date          value  change  into the profit  into equity  reserve in equity
  first day  1,00,000                        0            0                  0
  date 1     1,04,000   4,000                0        3,500              3,500
  sold       1,01,000  -3,000                0       -3,500                  0

Investment at fair value, debt with changes into equity

  change 1                 1,04,000 - 1,00,000               = 4,000
  into equity 1            4,000 - (1,00,500 - 1,00,000)     = 3,500
  change 2                 1,01,000 - 1,04,000               = -3,000
  into equity 2            (-3,000) - (1,01,000 - 1,00,500)  = -3,500
  reserve until the sale   all changes that went into equity = 0
  out of the reserve       0                                 = 0
                           into the profit with the sale
  reserve in equity        0                                 = 0
                           nothing is left in it after the sale
  into the profit          0                                 = 0
                           without the interest, which goes there too
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#fair_value_changes?values=100000%20104000%20101000&kind=debt&amortised=100000%20100500%20101000&sold=yes)

## credit_loss_table

**How much is set aside for customers who may not pay, by the age of their bills (expected credit losses, IFRS 9)?** It gives the allowance at the end: for each age amount x percent / 100, rounded, all added. With opening and written_off the working has the cost of the year: allowance - (opening - written_off), below 0 for income. The table has each age, and a row total.

| Input | |
|---|---|
| `ages` | The ages of the bills; 50 at most |
| in each row: `name` | The age, such as 1 to 30 days late |
| in each row: `amount` | What customers owe, not below 0 |
| in each row: `percent` | How much of it will be lost, from 0 to 100, from the past and with what is expected now |
| `opening` | The allowance at the start of the year, not below 0. Left out: `0` |
| `written_off` | Bills written off in the year against the allowance, less what came back later. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance credit_loss_table --ages 'Not due=15000000=0.3;1 to 30 days=7500000=1.6;31 to 60 days=4000000=3.6;61 to 90 days=2500000=6.6;Over 90 days=1000000=10.6'
```

```
Expected losses by the age of the bills

Ages

  age                 amount  loss in percent    allowance
  Not due        1,50,00,000              0.3    45,000.00
  1 to 30 days     75,00,000              1.6  1,20,000.00
  31 to 60 days    40,00,000              3.6  1,44,000.00
  61 to 90 days    25,00,000              6.6  1,65,000.00
  Over 90 days     10,00,000             10.6  1,06,000.00

  total          3,00,00,000                   5,80,000.00

Expected losses by the age of the bills

  Not due            1,50,00,000 x 0.3 / 100                            = 45,000.00
  1 to 30 days       75,00,000 x 1.6 / 100                              = 1,20,000.00
  31 to 60 days      40,00,000 x 3.6 / 100                              = 1,44,000.00
  61 to 90 days      25,00,000 x 6.6 / 100                              = 1,65,000.00
  Over 90 days       10,00,000 x 10.6 / 100                             = 1,06,000.00
  allowance          45,000 + 1,20,000 + 1,44,000 + 1,65,000 + 1,06,000 = 5,80,000
  cost of the year   5,80,000 - (0 - 0)                                 = 5,80,000
                     what must be added to the allowance that is still there
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#credit_loss_table?ages=Not%20due%3D15000000%3D0.3%3B1%20to%2030%20days%3D7500000%3D1.6%3B31%20to%2060%20days%3D4000000%3D3.6%3B61%20to%2090%20days%3D2500000%3D6.6%3BOver%2090%20days%3D1000000%3D10.6)

## credit_loss_stages

**How much is set aside for loans in the three stages (expected credit losses, IFRS 9)?** It gives the allowance for all loans, each one rounded. Stage 1: exposure x default_percent x loss_percent / (1 + rate), that is the loss of the next 12 months. Stage 2: the same for every year until the end: in year t the loan fails with the chance (1 - default)^(t - 1) x default, and the loss of that year is divided by (1 + rate)^t. Stage 3: exposure x loss_percent, because the loan has failed already; default_percent and years are not used. A loss counts at the end of its year, and the exposure stays the same. The table also has the interest of the next year: exposure x rate, and for stage 3 (exposure - allowance) x rate, rounded. Also known as `ecl`.

| Input | |
|---|---|
| `loans` | The loans or groups of loans; 500 at most |
| in each row: `name` | The loan |
| in each row: `stage` | The stage. `1` (as good as on the first day), `2` (clearly worse than on the first day), `3` (has failed) |
| in each row: `exposure` | What is owed when it fails, not below 0 |
| in each row: `default_percent` | The chance that it fails within a year, from 0 to 100; not needed for stage 3. May be left out |
| in each row: `loss_percent` | How much of the exposure is lost then, from 0 to 100 |
| in each row: `rate` | The real interest rate of the loan in percent a year, from 0 to 1000. Left out: `0` |
| in each row: `years` | For stage 2: in how many whole years it ends, from 1 to 100. Left out: `1` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance credit_loss_stages --loans 'A=1=1000000=2=40=10;B=2=500000=8=50=10=3;C=3=200000==60=10'
```

```
Expected losses of 3 loans in three stages

Loans

  loan   stage   exposure    allowance  allowance in percent  interest of the next year
  A          1  10,00,000     7,272.73                  0.73                1,00,000.00
  B          2   5,00,000    46,106.69                  9.22                  50,000.00
  C          3   2,00,000  1,20,000.00                 60.00                   8,000.00

  total         17,00,000  1,73,379.42                 10.20                1,58,000.00

Expected losses of 3 loans in three stages

  A                      10,00,000 x 40 / 100 x 2 / 100 / 1.1                              = 7,272.73
                         stage 1: the losses of the next 12 months
  from year to year, B   (1 - 8 / 100) / 1.1                                               = 0.83636363636363636364
  years that count, B    1 + a + a^2 + ... with 3 parts, where a is 0.83636363636363636364 = 2.53586776859504132231
  B                      5,00,000 x 50 / 100 x 8 / 100 / 1.1 x 2.53586776859504132231      = 46,106.69
                         stage 2: the losses of all 3 years
  C                      2,00,000 x 60 / 100                                               = 1,20,000.00
                         stage 3: it has failed already
  allowance              7,272.73 + 46,106.69 + 1,20,000                                   = 1,73,379.42
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#credit_loss_stages?loans=A%3D1%3D1000000%3D2%3D40%3D10%3BB%3D2%3D500000%3D8%3D50%3D10%3D3%3BC%3D3%3D200000%3D%3D60%3D10)

## split_convertible

**How much of a convertible bond is debt, and how much is equity, for the company that issued it (IAS 32)?** It gives the debt part: all payments at today's value, at the rate of a bond without the right to convert, rounded once. The equity part is the rest: amount - debt, and it never changes later. It is refused when the debt is more than the amount. Costs of the issue are shared in the ratio of the two parts: the part of the debt is rounded. The table has the debt over time, starting at debt - its costs, at its real rate. The real rate of a period is the one at which all payments together are worth the first amount; it is not rounded, and it is kept with 20 places. Interest of a period: the amount at its start x this rate, rounded; the last one takes the difference, so that the amount ends at exactly 0. It is refused when the interest of the last period would be off by more than 1 and 1% of its payment, as with coarse rounding, very many periods or very high rates.

| Input | |
|---|---|
| `amount` | What the company received, before costs; above 0 |
| `payments` | What is paid in each period when nobody converts, with the repayment in the last one; from 1 to 1200, none below 0, the last one above 0 |
| `percent` | The rate of the same bond without the right to convert, in percent a year, from 0 to 1000 |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `costs` | The costs of the issue, not below 0. Left out: `0` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance split_convertible --amount 2000000 --payments '120000 120000 2120000' --percent 9 --split divided --every year --round 0
```

```
Convertible bond issued for 2000000

Periods

  period  at the start  interest       paid  at the end
       1     18,48,122  1,66,331   1,20,000   18,94,453
       2     18,94,453  1,70,501   1,20,000   19,44,954
       3     19,44,954  1,75,046  21,20,000           0

   total                5,11,878  23,60,000

Convertible bond issued for 20,00,000

  rate per year             9 / 100                                                               = 0.09
                            the rate of a bond without the right to convert
  debt                      1,20,000 / 1.09^1 + 1,20,000 / 1.09^2 + 21,20,000 / 1.09^3            = 18,48,122
  equity                    20,00,000 - 18,48,122                                                 = 1,51,878
                            the right to convert; it never changes later
  debt after costs          18,48,122                                                             = 18,48,122
  real rate for a year      the rate at which all 3 payments are worth 18,48,122 on the first day = 0.09000006678772128255
  interest of all periods   23,60,000 - 18,48,122                                                 = 5,11,878
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#split_convertible?amount=2000000&payments=120000%20120000%202120000&percent=9&split=divided&every=year&round=0)

## hedge_effect

**Does a hedge work: do its gains make up for the losses of what it protects?** It gives the dollar offset in percent: -(all changes of the hedge added) / (all changes of the item added) x 100, 15 places. 100 is a perfect hedge. The working says whether it lies from low_percent to high_percent. With 3 or more periods it also has the regression with the item as x and the hedge as y: the slope (-1 is perfect) and R2. IFRS 9 has no limits in numbers any more; 80 to 125 comes from IAS 39 and is still used by many. The table has each period with its own offset and the one of all periods until then; where the item did not change there is none.

| Input | |
|---|---|
| `item` | The change of value of what is protected, in each period; from 1 to 1000 |
| `hedge` | The change of value of the hedge in the same periods; as many numbers |
| `low_percent` | The lowest offset that is called effective. Left out: `80` |
| `high_percent` | The highest one. Left out: `125` |

```sh
blood-finance hedge_effect --item '-1000 400 -700 500' --hedge '950 -420 690 -460'
```

```
Hedge over 4 periods

Periods

  period    item  hedge  offset in percent  offset until then in percent
       1  -1,000    950              95.00                         95.00
       2     400   -420             105.00                         88.33
       3    -700    690              98.57                         93.85
       4     500   -460              92.00                         95.00

   total    -800    760              95.00

Hedge over 4 periods

  slope                      the straight line that lies closest to the points, with the item as x and the hedge as y
                                                                                          = -0.964943
                             -1 is a perfect hedge
  R2                         the part of the changes of the hedge that this line explains = 0.998729
                             1 is all of them; many want at least 0.8
  all changes of the item    -1,000 + 400 - 700 + 500                                     = -800
  all changes of the hedge   950 - 420 + 690 - 460                                        = 760
  offset                     -760 / (-800) x 100                                          = 95%
                             from 80% to 125%, so it is called effective
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#hedge_effect?item=-1000%20400%20-700%20500&hedge=950%20-420%20690%20-460)

## hedge_entries

**How are the gains and losses of a hedge booked (IFRS 9, part 6.5)?** It gives what goes into the profit in all periods together, below 0 for a loss. kind=fair (fair value hedge): the changes of the hedge and of the item both go into the profit, so only what does not fit together is left. kind=cash (cash flow hedge, and a hedge of a foreign company): the reserve in equity at the end of each period is the smaller one, without sign, of all changes of the hedge until then and all changes of the item until then, with the sign of the hedge; it is 0 when both have the same sign; the change of the reserve goes to equity, and the rest of the change of the hedge goes into the profit. What was in the reserve goes into the profit or into the cost of the goods when the hedged payment comes; that is not shown here. Nothing is rounded. The table "Periods" has all changes, and the table "Entries" has what is debited and credited.

| Input | |
|---|---|
| `kind` | What is hedged. `fair` (the value of something that is there), `cash` (payments that come later) |
| `item` | The change of value of what is protected, in each period; for cash the change of today's value of the later payments; from 1 to 1000 |
| `hedge` | The change of value of the hedge in the same periods; as many numbers |

```sh
blood-finance hedge_entries --kind cash --item '-1000 -300 500' --hedge '1100 250 -520'
```

```
Cash flow hedge

Periods

  period  hedge    item  into the profit  into equity  reserve in equity
       1  1,100  -1,000              100        1,000              1,000
       2    250    -300              -50          300              1,300
       3   -520     500              -20         -500                800

   total    830    -800               30          800

Entries

  period  debit              credit             amount
       1  hedge              reserve in equity   1,000
       1  hedge              profit                100
       2  hedge              reserve in equity     300
       2  profit             hedge                  50
       3  reserve in equity  hedge                 500
       3  profit             hedge                  20

Cash flow hedge

  reserve after period 1   the smaller one, without sign, of 1,100 and -1,000 = 1,000
  profit of period 1       1,100 - (1,000 - 0)                                = 100
  reserve after period 2   the smaller one, without sign, of 1,350 and -1,300 = 1,300
  profit of period 2       250 - (1,300 - 1,000)                              = -50
  reserve after period 3   the smaller one, without sign, of 830 and -800     = 800
  profit of period 3       -520 - (800 - 1,300)                               = -20
  into the profit          100 - 50 - 20                                      = 30
                           the part that does not work as a hedge
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#hedge_entries?kind=cash&item=-1000%20-300%20500&hedge=1100%20250%20-520)

## loan_modification

**What is gained or lost when the terms of a loan are changed, or when it is paid back early (IFRS 9)?** It gives the gain of the one who borrowed, below 0 for a loss. Test: new_payments at today's value at the old rate (percent) + fees, against book. When the difference is at least test_percent of book, the old loan is gone and a new one starts: gain = book - new_payments at today's value at market_percent - fees. When it is less, the loan goes on: gain = book - new_payments at today's value at the old rate; the fees come off the loan and are spread over its life. Today's values are rounded once. Without new_payments the loan is paid back with paid: gain = book - paid - fees. The working has the difference in percent and the new book value.

| Input | |
|---|---|
| `book` | What the loan stands for in the books on that day, above 0; for a part that is paid back, this part of it |
| `new_payments` | All payments after the change, one for each period; the first one comes one period later; from 1 to 1200, none below 0. Leave it out when the loan is paid back. May be left out |
| `percent` | With new_payments: the real rate of the loan from its first day, in percent a year, from 0 to 1000. May be left out |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest); may be left out |
| `market_percent` | The rate that a new loan would have today; needed when the test says that the old loan is gone. May be left out |
| `paid` | Without new_payments: what is paid to end the loan, not below 0. May be left out |
| `fees` | Fees and costs of the change, not below 0. Left out: `0` |
| `test_percent` | The limit of the test, from 0 to 100; IFRS 9 says 10. Left out: `10` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance loan_modification --book 100000 --new_payments '5000 5000 5000 105000' --percent 8 --split divided --market_percent 9 --fees 1000 --every year
```

```
Loan of 1,00,000 with new terms

  rate per year                  8 / 100                                                              = 0.08
                                 the old rate
  new payments at the old rate   5,000 / 1.08^1 + 5,000 / 1.08^2 + 5,000 / 1.08^3 + 1,05,000 / 1.08^4 = 90,063.62
  difference                     the distance of 90,063.62 + 1,000 from 1,00,000, / 1,00,000 x 100    = 8.93638%
                                 less than 10%, so the loan goes on
  new book value                 90,063.62 - 1,000                                                    = 89,063.62
                                 the fees come off and are spread over the time that is left
  gain                           1,00,000 - 90,063.62                                                 = 9,936.38
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#loan_modification?book=100000&new_payments=5000%205000%205000%20105000&percent=8&split=divided&market_percent=9&fees=1000&every=year)

## financial_guarantee

**What does a guarantee for the loan of somebody else stand for in the books of the one who gives it (IFRS 9)?** It gives the liability at the end of period done: the larger one of the expected loss and what is left of the fee. What is left of the fee is fee - fee x done / periods, where the part that was earned is rounded. The working has the income until then, and what the expected loss adds to the cost.

| Input | |
|---|---|
| `fee` | The fair value of the guarantee on the first day, which is most of the time the fee; not below 0 |
| `periods` | For how many periods it runs, from 1 to 1200 |
| `done` | How many of them are over, from 0 to periods |
| `expected_loss` | What will have to be paid, as credit_loss_stages gives it; not below 0. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance financial_guarantee --fee 30000 --periods 5 --done 2 --expected_loss 25000
```

```
Guarantee for 5 periods, 2 of them over

  earned until then    30,000 x 2 / 5                      = 12,000.00
  fee that is left     30,000 - 12,000                     = 18,000
  expected loss adds   25,000 - 18,000                     = 7,000
                       a cost in the profit, less what was added in earlier periods
  liability            the larger one of 18,000 and 25,000 = 25,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#financial_guarantee?fee=30000&periods=5&done=2&expected_loss=25000)

## investment_accounts

**What do shares or bonds stand for after buying, selling, bonus shares and dividends, and what was gained?** It gives the cost of what is left at the end, rounded as below. by=average: a sale takes cost x quantity sold / quantity held, rounded, and everything when nothing is left. by=fifo: the oldest pieces are sold first, each purchase at its own cost; a part of a purchase takes its cost in the ratio of the pieces, rounded. Rows in their order. buy: amount without interest joins the cost. bonus: more pieces for no cost, a purchase of their own with cost 0 for fifo. sell: gain = amount - the cost of what is sold. income: dividends and interest, straight into the profit. back: money that gives back a part of the cost, such as a dividend from profits of the time before the purchase; it comes off the cost in the ratio of the costs of the purchases, never from pieces without cost such as bonus shares (rounded; the last purchase with a cost takes the difference; none gives more than it cost, and what one cannot give comes off the purchases before it, the nearest one first), and it cannot be more than the whole cost. A sale never takes more cost than the purchase still has, also when rounding would. interest: what was paid for interest that had run up inside a purchase comes off the income, and what was received for it in a sale adds to it. The table has each row with the pieces, the cost afterwards, the gain and the income, and a row total.

| Input | |
|---|---|
| `moves` | What happened, in order; 1000 at most |
| in each row: `what` | What happened. `buy` (bought), `bonus` (pieces for nothing), `sell` (sold), `income` (dividend or interest received), `back` (a part of the cost came back) |
| in each row: `quantity` | How many pieces, above 0; for bonds the face value may be used; only for buy, bonus and sell. May be left out |
| in each row: `amount` | The money, costs of buying added and costs of selling taken off, without interest that had run up; not below 0; not for bonus. May be left out |
| in each row: `interest` | For bonds: interest that had run up and was paid on top when buying, or received when selling; not below 0. May be left out |
| `by` | Which pieces are sold first. `average` (all at their average cost), `fifo` (the oldest ones) |
| `worth` | The market value of what is left, to compare; not below 0. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance investment_accounts --moves 'buy=100=10000;bonus=50;sell=60=6000;income==900;buy=20=2400' --by average --worth 8000
```

```
Investment account, at the average cost

Moves

  move    pieces   money   gain  income  pieces held  cost of them
  buy        100  10,000      0       0          100        10,000
  bonus       50       0      0       0          150        10,000
  sell        60   6,000  2,000       0           90         6,000
  income             900      0     900           90         6,000
  buy         20   2,400      0       0          110         8,400

  total                   2,000     900          110         8,400

Investment account, at the average cost

  cost of what is sold in move 3   10,000 x 60 / 150                                   = 4,000
  gain of move 3                   6,000 - 4,000                                       = 2,000
  gains of all sales               2,000                                               = 2,000
  income                           900                                                 = 900
                                   dividends and interest, less interest that was bought with a purchase
  pieces held                      all bought and bonus pieces less those sold         = 110
  market value less cost           8,000 - 8,400                                       = -400
                                   worth less than the cost
  cost of what is held             all purchases less what was sold and what came back = 8,400
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#investment_accounts?moves=buy%3D100%3D10000%3Bbonus%3D50%3Bsell%3D60%3D6000%3Bincome%3D%3D900%3Bbuy%3D20%3D2400&by=average&worth=8000)

## fair_value_level

**Which price is the fair value when there are several sources (IFRS 13)?** It gives the fair value: quantity x (price - transport) of the source that counts, rounded. First only the sources with the lowest level number that is there. Among them, when each one has a volume, the principal market counts, the one with the largest volume; the first one in the list when two are equal. Otherwise the most advantageous one counts: the largest price - transport - costs. Costs of selling decide which market that is, but they never come off the fair value. It is refused when transport costs more than the price in the market that counts. The table has each source.

| Input | |
|---|---|
| `sources` | The prices that are known; 100 at most |
| in each row: `name` | The market or the way the price was found |
| in each row: `level` | How good the source is. `1` (a price for the same thing on an active market), `2` (other things that can be seen, such as prices of similar things, or rates), `3` (an own estimate) |
| in each row: `price` | The price of one piece, not below 0 |
| in each row: `transport` | What it costs to bring one piece to that market, not below 0. Left out: `0` |
| in each row: `costs` | What it costs to sell one piece there, not below 0. Left out: `0` |
| in each row: `volume` | How much is traded there, not below 0. May be left out |
| `quantity` | How many pieces, above 0. Left out: `1` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance fair_value_level --sources 'Market A=1=26=2=3;Market B=1=25=2=1;Own model=3=27' --quantity 100
```

```
Fair value from Market B

Sources

  source     level  price  transport  costs  price less both  volume  counts
  Market A       1     26          2      3               21          no
  Market B       1     25          2      1               22          yes
  Own model      3     27          0      0               27          no

Fair value from Market B

  level                            the lowest level that is there = 1
                                   a price for the same thing on an active market, taken as it is
  price less transport and costs   25 - 2 - 1                     = 22
                                   the most advantageous market: no other one of this level leaves more
  fair value                       100 x (25 - 2)                 = 2,300.00
                                   the costs of selling do not come off
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#fair_value_level?sources=Market%20A%3D1%3D26%3D2%3D3%3BMarket%20B%3D1%3D25%3D2%3D1%3BOwn%20model%3D3%3D27&quantity=100)
