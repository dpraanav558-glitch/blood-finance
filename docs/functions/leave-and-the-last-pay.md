# Leave and the last pay

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## leave_balance

**How many days of leave do I have left?** It gives the days that are left at the end of the last month. In each month: with when=start the days of the month are earned before leave is taken, with when=end after it. Leave that is taken while nothing is left is not paid and does not make the balance go below 0. After each month the balance is cut to most, and what is above is lost. The table "Months" has the columns month (1, 2, ...), at the start, earned, taken, not paid, lost and at the end, and a last row total for earned, taken, not paid and lost; taken has all days that were taken, and not paid those of them without pay. So at the start + earned - (taken - not paid) - lost = at the end. The working has "earned", "taken with pay", "taken without pay", "lost" and last "left". Nothing is rounded.

| Input | |
|---|---|
| `earned` | How many days are earned in a month, 0 or more |
| `months` | How many months, from 1 to 600 |
| `used` | The days that were taken in month 1, 2, ..., 0 or more; months that are not in the list have 0. May be left out |
| `opening` | The days at the start, 0 or more. Left out: `0` |
| `when` | When the days of a month are earned. `start` (on its first day), `end` (on its last day); left out: `end` |
| `most` | The most days that can be kept, 0 or more, and not below opening. May be left out |

```sh
blood-finance leave_balance --earned 1.5 --months 12 --used '0 0 2 0 5 0 0 0 10' --opening 6 --most 15
```

```
Leave after 12 months

Months

  month  at the start  earned  taken  not paid  lost  at the end
      1             6     1.5      0         0     0         7.5
      2           7.5     1.5      0         0     0           9
      3             9     1.5      2         0     0         8.5
      4           8.5     1.5      0         0     0          10
      5            10     1.5      5         0     0         6.5
      6           6.5     1.5      0         0     0           8
      7             8     1.5      0         0     0         9.5
      8           9.5     1.5      0         0     0          11
      9            11     1.5     10         0     0         2.5
     10           2.5     1.5      0         0     0           4
     11             4     1.5      0         0     0         5.5
     12           5.5     1.5      0         0     0           7

  total                    18     17         0     0

Leave after 12 months

  earned              12 x 1.5                                = 18
  taken without pay   what was taken while nothing was left   = 0
  taken with pay      17 + 0                                  = 17
  lost                what was above 15 at the end of a month = 0
  left                6 + 18 - 17 + 0                         = 7
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#leave_balance?earned=1.5&months=12&used=0%200%202%200%205%200%200%200%2010&opening=6&most=15)

## leave_encashment

**How much money do I get for leave that I did not take?** It gives the amount that is paid: days that count x pay / month_days, rounded, and then at most most. Days that count = days, but at most most_days. The working has "days that count", "pay for a day" (not rounded), "leave pay", "taxed part" (the amount paid - free, not below 0) when free is above 0, and last "paid out".

| Input | |
|---|---|
| `days` | The days of leave that are left, 0 or more |
| `pay` | The pay of a month that counts, such as basic pay, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `month_days` | The days by which the pay of a month is divided: 30, 26, or what the rule says; above 0. Left out: `30` |
| `most_days` | The most days that are paid out, 0 or more. May be left out |
| `most` | The highest amount, 0 or more. May be left out |
| `free` | The part that is free of tax, 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance leave_encashment --days 45 --pay 52000 --month_days 26 --most_days 30
```

```
Leave that is paid out

  days that count   the lower one of 45 and 30 = 30
  pay for a day     52,000 / 26                = 2,000
  leave pay         30 x 52,000 / 26           = 60,000.00
  paid out          60,000                     = 60,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#leave_encashment?days=45&pay=52000&month_days=26&most_days=30)

## final_settlement

**What do I get on my last day: pay, leave, notice and gratuity?** It gives what is paid at the end; below 0, the employee owes it. Last pay = pay x days / month_days. Leave = pay x leave_days / leave_month_days. Notice = pay x notice_days / month_days; the employer pays it with notice_by=employer, and it is taken off with notice_by=employee. Gratuity = gratuity_pay x gratuity_days / gratuity_month_days x years, at most gratuity_most, and 0 without years; who has a right to it and how part years count is a matter of the law, so give the years that count. Others are added, and those below 0 taken off. Each amount is rounded, and sums are made of rounded amounts. The table "Settlement" has the columns line and amount, with the rows last pay, leave, notice, gratuity (those that are not 0), each of the others, and a last row paid at the end. The working has "last pay", "leave", "notice" (without a minus), "gratuity" (before the highest one), "gratuity that is paid" (gratuity_most, only when gratuity is above it), "all that is paid", "all that is taken off" and last "paid at the end".

| Input | |
|---|---|
| `pay` | The pay of a month that counts for pay, leave and notice, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `days` | The days of the last month that were worked and are not yet paid, 0 or more |
| `month_days` | The days by which the pay of a month is divided, above 0. Left out: `30` |
| `leave_days` | The days of leave that are paid out, 0 or more. Left out: `0` |
| `leave_month_days` | The divisor for leave, above 0. Left out: `30` |
| `notice_days` | The days of notice that were missing, 0 or more. Left out: `0` |
| `notice_by` | Who ended the work too early. `employer` (then the days are paid to the employee), `employee` (then they are taken off); left out: `employee` |
| `years` | The years that count for gratuity, 0 or more. Left out: `0` |
| `gratuity_pay` | The pay of a month for gratuity; without it pay. May be left out |
| `gratuity_days` | The days of pay for each year, 0 or more. Left out: `15` |
| `gratuity_month_days` | The days by which the pay of a month is divided for gratuity, above 0. Left out: `26` |
| `gratuity_most` | The highest gratuity, 0 or more. May be left out |
| `others` | Other amounts, such as a bonus or a loan; each name once; 100 at most. May be left out |
| in each row: `name` | What it is |
| in each row: `amount` | Above 0 is paid to the employee, below 0 is taken off |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance final_settlement --pay 60000 --days 18 --leave_days 12 --notice_days 10 --notice_by employee --years 6 --gratuity_pay 36000 --others 'Bonus=25000;Loan=-15000;Tax=-8000'
```

```
Final settlement

Settlement

  line                  amount
  last pay           36,000.00
  leave              24,000.00
  notice            -20,000.00
  gratuity         1,24,615.38
  Bonus              25,000.00
  Loan              -15,000.00
  Tax                -8,000.00

  paid at the end  1,66,615.38

Final settlement

  last pay                60,000 x 18 / 30                       = 36,000.00
  leave                   60,000 x 12 / 30                       = 24,000.00
  notice                  60,000 x 10 / 30                       = 20,000.00
                          taken off, because the employee leaves too early
  gratuity                36,000 x 15 / 26 x 6                   = 1,24,615.38
                          rounded to 2 places, half up; before that it is 1,24,615.3846
  all that is paid        36,000 + 24,000 + 1,24,615.38 + 25,000 = 2,09,615.38
  all that is taken off   20,000 + 15,000 + 8,000                = 43,000
  paid at the end         2,09,615.38 - 43,000                   = 1,66,615.38
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#final_settlement?pay=60000&days=18&leave_days=12&notice_days=10&notice_by=employee&years=6&gratuity_pay=36000&others=Bonus%3D25000%3BLoan%3D-15000%3BTax%3D-8000)
