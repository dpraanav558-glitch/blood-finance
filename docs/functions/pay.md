# Pay

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## salary_slip

**What is the salary slip of a month, by the rules that I give: earnings, deductions, net pay and the part of the employer?** It gives the net pay: all earnings - all deductions, rounded by round_net. The lines are worked out from top to bottom, and a line can only use lines above it. The amount of a line = amount + base x percent / 100, where the base is the sum of the lines named in of, but at most base_most; the whole is at most most, and it is rounded. When from or to is given, the line is 0 unless the base before base_most is at least from and at most to; such a line needs of. EARNINGS are first worked out for a full month, from the full amounts of the lines above. Then the pay of the month = full amount x paid_days / days, rounded, unless by_days=no. One line can have the kind rest: its full amount is gross less the full amounts of all other earnings, rounded like every line, and it must not be below 0; no other earning can use it as a base. DEDUCTIONS and EMPLOYER lines use the pay of the month of the earnings, not the full amounts, and are not cut by days again; in them of can also name deductions and employer lines above. gross in of means all earnings of the slip; an earning cannot use it. WANTED NET PAY: with net and find, the amount of the line find (or the input gross, with find=gross) is searched: it is the smallest amount, in steps of the last decimal of round (0.01 for none), whose net pay is not below net; when rules jump, the net pay can be a little higher, and a note says so. When a rule makes the net pay fall while the amount rises, several amounts can fit, and one of them is found. The tables are "Earnings" (line, full month, this month), "Deductions" (line, amount), "Employer" (line, amount), each with a last row total and only when it has lines, and "Totals" with the rows gross pay, deductions, net pay, part of the employer and cost of the employer (gross pay + part of the employer). The working has one line for each amount, "gross pay", "deductions", "part of the employer" and "net pay", and with find first "searched amount". Also known as `payslip`.

| Input | |
|---|---|
| `lines` | The lines, each name once and none named gross; 60 at most |
| in each row: `name` | The line; no + in it |
| in each row: `kind` | What it is. `earning` (paid to the employee), `rest` (the earning that fills up to gross), `deduction` (taken off), `employer` (paid by the employer on top) |
| in each row: `amount` | A fixed amount, 0 or more. Left out: `0` |
| in each row: `percent` | A part of the base, from 0 to 1000. Left out: `0` |
| in each row: `of` | The lines that make the base, with + between them, such as Basic + Allowance; or gross. May be left out |
| in each row: `base_most` | The base counts up to this, 0 or more. May be left out |
| in each row: `most` | The line is at most this, 0 or more. May be left out |
| in each row: `from` | The line only holds for a base from this on. May be left out |
| in each row: `to` | And up to this. May be left out |
| in each row: `by_days` | For earnings: is it less when days are not paid?. Left out: `yes` |
| `gross` | The full pay of a month, needed with a line rest. May be left out |
| `days` | The days of the month that count, above 0 and not above 31. Left out: `30` |
| `paid_days` | The days that are paid, from 0 to days; without it all of them. May be left out |
| `net` | The net pay that is wanted, above 0. May be left out |
| `find` | With net: the line whose amount is searched, or gross. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |
| `round_net` | How the net pay is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance salary_slip --lines 'Basic=earning=30000;House=earning==40=Basic;Other=rest;Fund=deduction==12=Basic=15000;Insurance=deduction==0.75=gross===1=21000;Local tax=deduction=200==gross===15000;Fund of employer=employer==12=Basic=15000' --gross 50000 --days 30 --paid_days 28
```

```
Salary slip

Earnings

  line   full month  this month
  Basic   30,000.00   28,000.00
  House   12,000.00   11,200.00
  Other    8,000.00    7,466.67

  total   50,000.00   46,666.67

Deductions

  line         amount
  Fund       1,800.00
  Insurance      0.00
  Local tax    200.00

  total      2,000.00

Employer

  line                amount
  Fund of employer  1,800.00

  total             1,800.00

Totals

  what                     amount
  gross pay             46,666.67
  deductions             2,000.00
  net pay               44,666.67
  part of the employer   1,800.00
  cost of the employer  48,466.67

Salary slip

  Basic, full month      30,000                                = 30,000.00
  Basic                  30,000 x 28 / 30                      = 28,000.00
  House, full month      30,000 x 40 / 100                     = 12,000.00
  House                  12,000 x 28 / 30                      = 11,200.00
  Other, full month      50,000 - the other earnings of 42,000 = 8,000.00
  Other                  8,000 x 28 / 30                       = 7,466.67
                         rounded to 2 places, half up; before that it is 7,466.6667
  gross pay              28,000 + 11,200 + 7,466.67            = 46,666.67
  Fund                   15,000 x 12 / 100                     = 1,800.00
                         the base of 28,000 counts up to 15,000
  Insurance              0                                     = 0
                         the base of 46,666.67 is outside the limits of this line
  Local tax              200                                   = 200.00
  Fund of employer       15,000 x 12 / 100                     = 1,800.00
                         the base of 28,000 counts up to 15,000
  deductions             1,800 + 0 + 200                       = 2,000
  part of the employer   1,800                                 = 1,800
  net pay                46,666.67 - 2,000                     = 44,666.67
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#salary_slip?lines=Basic%3Dearning%3D30000%3BHouse%3Dearning%3D%3D40%3DBasic%3BOther%3Drest%3BFund%3Ddeduction%3D%3D12%3DBasic%3D15000%3BInsurance%3Ddeduction%3D%3D0.75%3Dgross%3D%3D%3D1%3D21000%3BLocal%20tax%3Ddeduction%3D200%3D%3Dgross%3D%3D%3D15000%3BFund%20of%20employer%3Demployer%3D%3D12%3DBasic%3D15000&gross=50000&days=30&paid_days=28)

## salary_breakup

**What does a yearly offer mean in a month, when it is split into its parts?** It gives what is paid in a month: all parts of the kind monthly and the rest, divided by 12, rounded, before tax and deductions. The parts are worked out for the year, from top to bottom: amount + base x percent / 100, at most most, rounded. The base of a percentage is cost, or the sum of the parts above that of names, with + between them. The rest = cost - all parts; it is a monthly part, and it must not be below 0. The table "Parts" has the columns part, kind, a year, a month (the year / 12, rounded; empty for yearly parts) and percent of the cost (15 decimals in the data), and a last row total with the year and 100. The working has one line for each part, the rest, "paid in a year" (all parts that are not of the kind employer) and "paid in a month", which is made from the sum of the year and not from the rounded months.

| Input | |
|---|---|
| `cost` | The whole cost of a year for the employer, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `parts` | The parts, each name once and none named cost; 50 at most |
| in each row: `name` | The part; no + in it |
| in each row: `kind` | How it reaches the employee. `monthly` (paid every month), `yearly` (paid once a year, such as a bonus), `employer` (a cost that is not paid out, such as a part for a fund) |
| in each row: `amount` | A fixed amount for the year, 0 or more. Left out: `0` |
| in each row: `percent` | A part of the base, from 0 to 1000. Left out: `0` |
| in each row: `of` | Cost, or the parts that make the base, with + between them. Left out: `cost` |
| in each row: `most` | The part is at most this in a year, 0 or more. May be left out |
| `rest` | The name of the part that takes the rest. Left out: `Special allowance` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance salary_breakup --cost 1200000 --parts 'Basic=monthly==40;House=monthly==50=Basic;Bonus=yearly=60000;Fund of employer=employer==12=Basic=21600;Gratuity=employer==4.81=Basic'
```

```
A yearly cost of 1200000, in parts

Parts

  part               kind            a year    a month  percent of the cost
  Basic              monthly    4,80,000.00  40,000.00                40.00
  House              monthly    2,40,000.00  20,000.00                20.00
  Bonus              yearly       60,000.00                            5.00
  Fund of employer   employer     21,600.00   1,800.00                 1.80
  Gratuity           employer     23,088.00   1,924.00                 1.92
  Special allowance  monthly    3,75,312.00  31,276.00                31.28

  total                        12,00,000.00                          100.00

A yearly cost of 12,00,000, in parts

  Basic                     12,00,000 x 40 / 100                            = 4,80,000.00
  House                     4,80,000 x 50 / 100                             = 2,40,000.00
  Bonus                     60,000                                          = 60,000.00
  Fund of employer          the lower one of 4,80,000 x 12 / 100 and 21,600 = 21,600.00
  Gratuity                  4,80,000 x 4.81 / 100                           = 23,088.00
  all parts                 4,80,000 + 2,40,000 + 60,000 + 21,600 + 23,088  = 8,24,688
  Special allowance         12,00,000 - 8,24,688                            = 3,75,312
  paid in a year            4,80,000 + 2,40,000 + 60,000 + 3,75,312         = 11,55,312
  monthly parts of a year   4,80,000 + 2,40,000 + 3,75,312                  = 10,95,312
  paid in a month           10,95,312 / 12                                  = 91,276.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#salary_breakup?cost=1200000&parts=Basic%3Dmonthly%3D%3D40%3BHouse%3Dmonthly%3D%3D50%3DBasic%3BBonus%3Dyearly%3D60000%3BFund%20of%20employer%3Demployer%3D%3D12%3DBasic%3D21600%3BGratuity%3Demployer%3D%3D4.81%3DBasic)

## employee_cost

**What does an employee really cost in a year and for each hour of work?** It gives the cost of a year: pay + all extras, each one = amount + pay x percent / 100, at most most, rounded. The table "Cost" has the columns line, a year and percent of the pay (15 decimals in the data), with the row pay, a row for each extra and a last row total. The working has the same lines, "hours at work" ((days - days_off) x hours), "useful hours" (that x useful_percent / 100), "cost of an hour at work", "cost of a useful hour" (each: cost of a year / hours, rounded), "cost for 100 of pay" (cost / pay x 100, not rounded), and last "cost of a year".

| Input | |
|---|---|
| `pay` | The gross pay of a year, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `extras` | What comes on top, such as funds, insurance, a desk, training; each name once; 100 at most. May be left out |
| in each row: `name` | What it is |
| in each row: `amount` | An amount for the year, 0 or more. Left out: `0` |
| in each row: `percent` | A part of the pay, from 0 to 1000. Left out: `0` |
| in each row: `most` | At most this in a year, 0 or more. May be left out |
| `days` | The days of a year that are paid and would be worked, above 0 and not above 366. Left out: `260` |
| `days_off` | Of these: holidays, leave and sick days; below days. Left out: `0` |
| `hours` | The hours of a day, above 0 and not above 24. Left out: `8` |
| `useful_percent` | The part of the time in which work is done that somebody pays for, above 0 and not above 100. Left out: `100` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance employee_cost --pay 600000 --extras 'Fund=0=12=21600;Insurance=15000;Desk and software=48000;Training=12000' --days 260 --days_off 35 --useful_percent 80
```

```
Cost of an employee

Cost

  line                    a year  percent of the pay
  pay                6,00,000.00              100.00
  Fund                 21,600.00                3.60
  Insurance            15,000.00                2.50
  Desk and software    48,000.00                8.00
  Training             12,000.00                2.00

  total              6,96,600.00              116.10

Cost of an employee

  Fund                      the lower one of 6,00,000 x 12 / 100 and 21,600 = 21,600.00
  Insurance                 15,000                                          = 15,000.00
  Desk and software         48,000                                          = 48,000.00
  Training                  12,000                                          = 12,000.00
  hours at work             (260 - 35) x 8                                  = 1,800
  useful hours              1,800 x 80 / 100                                = 1,440
  cost of an hour at work   6,96,600 / 1,800                                = 387.00
  cost of a useful hour     6,96,600 / 1,440                                = 483.75
  cost for 100 of pay       6,96,600 / 6,00,000 x 100                       = 116.1
  cost of a year            6,00,000 + 21,600 + 15,000 + 48,000 + 12,000    = 6,96,600
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#employee_cost?pay=600000&extras=Fund%3D0%3D12%3D21600%3BInsurance%3D15000%3BDesk%20and%20software%3D48000%3BTraining%3D12000&days=260&days_off=35&useful_percent=80)

## hiring_plan

**What will new people cost, month by month?** It gives the cost of all months together. A row costs count x pay x (100 + extra_percent) / 100 in each month from from to to, rounded as one amount. With rise_percent the pay is higher by that after every 12 months of the plan: in months 13 to 24 it is pay x (1 + rise_percent / 100), then that again with the same rise, and so on, not rounded. In the month from, count x start_cost is added, rounded. The table "Months" has the columns month, people (at work in that month), pay (with extras), start costs, cost and so far, and a last row total without people and so far. The table "Jobs" has the columns job, people, months, pay, start costs and cost. The working has the cost of each job, "most people" (the highest number in one month) and last "cost of all months".

| Input | |
|---|---|
| `jobs` | The jobs, each name once; 200 at most |
| in each row: `name` | The job |
| in each row: `count` | How many people, above 0 and not above 1000000; 0.5 is a half job |
| in each row: `pay` | The pay of one of them in a month, 0 or more. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `from` | The first month, where 1 is the first month of the plan |
| in each row: `to` | The last month; without it to the end of the plan. May be left out |
| `months` | How long the plan is, from 1 to 120 |
| `extra_percent` | What the employer pays on top of the pay, in percent of it, from 0 to 1000. Left out: `0` |
| `start_cost` | What it costs once to hire one person, 0 or more. Left out: `0` |
| `rise_percent` | The rise of the pay after every 12 months, from 0 to 1000. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance hiring_plan --jobs 'Developer=2=80000=1;Seller=3=50000=4;Helper=1=20000=2=5' --months 12 --extra_percent 15 --start_cost 40000
```

```
Hiring plan for 12 months

Months

  month  people           pay  start costs          cost        so far
      1       2   1,84,000.00    80,000.00   2,64,000.00   2,64,000.00
      2       3   2,07,000.00    40,000.00   2,47,000.00   5,11,000.00
      3       3   2,07,000.00         0.00   2,07,000.00   7,18,000.00
      4       6   3,79,500.00  1,20,000.00   4,99,500.00  12,17,500.00
      5       6   3,79,500.00         0.00   3,79,500.00  15,97,000.00
      6       5   3,56,500.00         0.00   3,56,500.00  19,53,500.00
      7       5   3,56,500.00         0.00   3,56,500.00  23,10,000.00
      8       5   3,56,500.00         0.00   3,56,500.00  26,66,500.00
      9       5   3,56,500.00         0.00   3,56,500.00  30,23,000.00
     10       5   3,56,500.00         0.00   3,56,500.00  33,79,500.00
     11       5   3,56,500.00         0.00   3,56,500.00  37,36,000.00
     12       5   3,56,500.00         0.00   3,56,500.00  40,92,500.00

  total          38,52,500.00  2,40,000.00  40,92,500.00

Jobs

  job        people  months           pay  start costs          cost
  Developer       2      12  22,08,000.00    80,000.00  22,88,000.00
  Seller          3       9  15,52,500.00  1,20,000.00  16,72,500.00
  Helper          1       4     92,000.00    40,000.00   1,32,000.00

Hiring plan for 12 months

  Developer, start costs               2 x 40,000                       = 80,000.00
  Developer, a month from month 1 on   2 x 80,000 x (100 + 15) / 100    = 1,84,000.00
  Developer, pay                       the amounts of 12 months added   = 22,08,000
  Developer                            22,08,000 + 80,000               = 22,88,000
  Seller, start costs                  3 x 40,000                       = 1,20,000.00
  Seller, a month from month 4 on      3 x 50,000 x (100 + 15) / 100    = 1,72,500.00
  Seller, pay                          the amounts of 9 months added    = 15,52,500
  Seller                               15,52,500 + 1,20,000             = 16,72,500
  Helper, start costs                  1 x 40,000                       = 40,000.00
  Helper, a month from month 2 on      1 x 20,000 x (100 + 15) / 100    = 23,000.00
  Helper, pay                          the amounts of 4 months added    = 92,000
  Helper                               92,000 + 40,000                  = 1,32,000
  most people                          the highest number in one month  = 6
  cost of all months                   22,88,000 + 16,72,500 + 1,32,000 = 40,92,500
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#hiring_plan?jobs=Developer%3D2%3D80000%3D1%3BSeller%3D3%3D50000%3D4%3BHelper%3D1%3D20000%3D2%3D5&months=12&extra_percent=15&start_cost=40000)

## commission

**How much commission do I get for my sales, when the rate rises in steps?** It gives the commission. by=parts: each part of the sales gets the rate of its own step, such as income in tax slabs. by=all: all sales get the rate of the highest step that they reach; sales that are equal to a from have reached it. Sales below the first from get nothing in both ways. The sum is rounded, and after that the commission is at least least and at most most, which are not rounded again. The working has a line "part ..." for each step that is reached (one line "at the rate that is reached" with by=all), "all parts", "rounded commission", "lowest or highest" when least or most changes it, "rate on all sales" (commission / sales x 100, in percent, not rounded, when there are sales), and last "commission".

| Input | |
|---|---|
| `sales` | The sales that count, 0 or more. Money has 10 decimals at most and is not above 1000000000000000 |
| `steps` | The steps, rising; 50 at most |
| in each row: `from` | The sales from which the rate holds, 0 or more |
| in each row: `percent` | The rate, from 0 to 100 |
| `by` | What a step means. `parts` (its rate holds for the sales above its from), `all` (its rate holds for all sales once from is reached) |
| `least` | The lowest commission that is paid in any case, 0 or more. May be left out |
| `most` | The highest one, not below least. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance commission --sales 750000 --steps '0=2;300000=3;600000=5' --by parts
```

```
Commission on 7,50,000

  part from 0          (3,00,000 - 0) x 2 / 100        = 6,000
  part from 300000     (6,00,000 - 3,00,000) x 3 / 100 = 9,000
  part from 600000     (7,50,000 - 6,00,000) x 5 / 100 = 7,500
  all parts            6,000 + 9,000 + 7,500           = 22,500
  rounded commission   22,500                          = 22,500.00
  rate on all sales    22,500 / 7,50,000 x 100         = 3%
  commission           22,500                          = 22,500
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#commission?sales=750000&steps=0%3D2%3B300000%3D3%3B600000%3D5&by=parts)

## piece_rate

**How much do I earn, when I am paid for each piece?** It gives the pay: pieces x rate x P / 100, rounded, but at least least. E = pieces / standard x 100 is how much was made of what is expected. by=straight: P = 100. by=taylor: P = low_percent when E is below 100, and high_percent from 100 on. by=merrick: P = 100 when E is 83 or less, 110 when E is above 83 and not above 100, and 120 when E is above 100. by=steps: P is the percent of the highest step whose from is not above E; an E below the first from gets 0. The P holds for all pieces. The working has "made of the standard" (E, in percent, not rounded; not for straight), "rate that holds" (rate x P / 100, not rounded), "for the pieces", and last "pay".

| Input | |
|---|---|
| `pieces` | How many good pieces were made, 0 or more |
| `rate` | The normal rate for a piece, above 0 |
| `by` | The plan. `straight` (the same for every piece), `taylor` (a low and a high rate), `merrick` (three rates), `steps` (own steps) |
| `standard` | How many are expected in the same time, above 0; needed for all but straight. May be left out |
| `low_percent` | Taylor: the low rate in percent of the normal one, from 0 to 1000. Left out: `80` |
| `high_percent` | Taylor: the high rate, not below low_percent. Left out: `120` |
| `steps` | Steps: the steps, rising; 50 at most. May be left out |
| in each row: `from` | E from which it holds, in percent, 0 or more |
| in each row: `percent` | The rate in percent of the normal one, from 0 to 1000 |
| `least` | The pay that is paid in any case, such as the wage for the time, 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance piece_rate --pieces 110 --rate 5 --by taylor --standard 100
```

```
Pay for 110 pieces

  made of the standard   110 / 100 x 100             = 110%
                         120% of the normal rate for all pieces
  rate that holds        5 x 120 / 100               = 6
  for the pieces         110 x 6                     = 660.00
  pay                    the larger one of 660 and 0 = 660
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#piece_rate?pieces=110&rate=5&by=taylor&standard=100)

## pay_by_hours

**What is my pay from a time sheet, with overtime and holidays?** It gives the pay of all days. On a free day all hours are free-day hours. On another day, the hours above day_hours are overtime. Then, in each week, the normal hours that are left are counted from its first day on, and those above week_hours are overtime too; free-day hours do not count there. A week begins on week_start, and the first and the last week count only the days of the list. Pay = normal hours x rate + overtime x rate x overtime_percent / 100 + free-day hours x rate x free_percent / 100; each of the three is rounded once for all days. The table "Days" has the columns date, hours, normal, overtime and free day, and a last row total. The table "Pay" has the rows normal, overtime, free days and total, with the columns what, hours, rate (not rounded) and pay. The working has the three amounts and last "pay".

| Input | |
|---|---|
| `days` | The days, each date once, in the order of time; 400 at most |
| in each row: `date` | The day |
| in each row: `hours` | The hours worked without breaks, from 0 to 24 |
| in each row: `kind` | What day it is. `work` (a day of work), `free` (a holiday or a day of rest); left out: `work` |
| `rate` | The pay for a normal hour, above 0 |
| `day_hours` | The normal hours of a day, from 0 to 24. Left out: `8` |
| `week_hours` | The normal hours of a week, from 0 to 168. Left out: `48` |
| `overtime_percent` | What an hour of overtime is paid, in percent of a normal hour: 200 is double; from 0 to 1000. Left out: `200` |
| `free_percent` | The same for an hour on a free day. Left out: `200` |
| `week_start` | The first day of a week: 1 for Monday to 7 for Sunday. Left out: `1` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance pay_by_hours --days '2026-04-06=9;2026-04-07=8;2026-04-08=8;2026-04-09=10;2026-04-10=8;2026-04-11=8;2026-04-12=4=free' --rate 150 --week_hours 44
```

```
Pay by hours

Pay

  what       hours  rate       pay
  normal        44   150  6,600.00
  overtime       7   300  2,100.00
  free days      4   300  1,200.00

  total         55        9,900.00

Days

  date        hours  normal  overtime  free day
  2026-04-06      9       8         1         0
  2026-04-07      8       8         0         0
  2026-04-08      8       8         0         0
  2026-04-09     10       8         2         0
  2026-04-10      8       8         0         0
  2026-04-11      8       4         4         0
  2026-04-12      4       0         0         4

  total          55      44         7         4

Pay by hours

  normal      44 x 150 x 100 / 100  = 6,600.00
  overtime    7 x 150 x 200 / 100   = 2,100.00
  free days   4 x 150 x 200 / 100   = 1,200.00
  pay         6,600 + 2,100 + 1,200 = 9,900
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#pay_by_hours?days=2026-04-06%3D9%3B2026-04-07%3D8%3B2026-04-08%3D8%3B2026-04-09%3D10%3B2026-04-10%3D8%3B2026-04-11%3D8%3B2026-04-12%3D4%3Dfree&rate=150&week_hours=44)

## pay_deductions

**How are loans and advances taken from my pay, and what is left of both?** It gives what is taken in the first month. In each month the interest of a loan = what is owed x percent / 1200, rounded, is added first. Then the loans are served in their order: each takes the smallest of its instalment, what is owed with interest, and what is left of the most that may be taken, which is pay x most_percent / 100, rounded. What is not taken stays owed. The table "Months" has the columns month, loan, owed before, interest, taken and owed after, with a row for each loan that is still owed, until all is paid or months are over. The table "Pay" has the columns month, pay, taken and paid out. The working has "most that may be taken", a line for each loan in the first month, "paid out" in the first month, "owed after month ..." with the last month of the table, and last "taken in the first month". A note names a loan that never gets smaller.

| Input | |
|---|---|
| `pay` | The pay of a month before these deductions, 0 or more. Money has 10 decimals at most and is not above 1000000000000000 |
| `loans` | The loans and advances, the most important one first, each name once; 30 at most |
| in each row: `name` | The loan |
| in each row: `left` | What is owed now, above 0 |
| in each row: `instalment` | What is taken each month, above 0 |
| in each row: `percent` | The interest in percent a year, from 0 to 1000. Left out: `0` |
| `most_percent` | The part of the pay that may be taken at most, from 0 to 100. Left out: `50` |
| `months` | For how many months the table goes, from 1 to 600. Left out: `12` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance pay_deductions --pay 40000 --loans 'Advance=10000=5000;House loan=300000=18000=6' --most_percent 50 --months 3
```

```
Loans taken from the pay

Months

  month  loan        owed before  interest      taken   owed after
      1  Advance       10,000.00      0.00   5,000.00     5,000.00
      1  House loan  3,00,000.00  1,500.00  15,000.00  2,86,500.00
      2  Advance        5,000.00      0.00   5,000.00         0.00
      2  House loan  2,86,500.00  1,432.50  15,000.00  2,72,932.50
      3  House loan  2,72,932.50  1,364.66  18,000.00  2,56,297.16

Pay

  month        pay      taken   paid out
      1  40,000.00  20,000.00  20,000.00
      2  40,000.00  20,000.00  20,000.00
      3  40,000.00  18,000.00  22,000.00

Loans taken from the pay

  most that may be taken     40,000 x 50 / 100                         = 20,000.00
  Advance                    the lowest of 5,000, 10,000 and 20,000    = 5,000
                             the instalment, what is owed, and what may still be taken
  interest of House loan     3,00,000 x 6 / 1,200                      = 1,500.00
  House loan                 the lowest of 18,000, 3,01,500 and 15,000 = 15,000
                             the instalment, what is owed, and what may still be taken
  owed after month 3         0 + 2,56,297.16                           = 2,56,297.16
  paid out                   40,000 - 20,000                           = 20,000
  taken in the first month   5,000 + 15,000                            = 20,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#pay_deductions?pay=40000&loans=Advance%3D10000%3D5000%3BHouse%20loan%3D300000%3D18000%3D6&most_percent=50&months=3)

## pay_arrears

**How much pay do I still get, when a rise holds from a day in the past?** It gives the arrears after deductions: all arrears - all arrears x deduction_percent / 100, rounded. For each part of the pay and each month from from to to, both days counted, the arrears are (after - before) x days of the month that count / days of the month, rounded; a whole month gives exactly after - before. The table "Months" has the columns month (such as 2026-04), days (that count), a column for each part, and total, with a last row total. The working has the arrears of each part, "arrears", "deductions" and "paid out".

| Input | |
|---|---|
| `parts` | The parts of the pay of a month, each name once; 30 at most |
| in each row: `name` | The part |
| in each row: `before` | What was paid, 0 or more. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `after` | What should have been paid, 0 or more; when it is lower, the arrears are below 0 |
| `from` | The first day of the new pay |
| `to` | The last day for which the old pay was paid; 120 months at most |
| `deduction_percent` | What is taken from the arrears, such as for a fund, from 0 to 100. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance pay_arrears --parts 'Basic=30000=33000;House=12000=13200' --from 2026-04-16 --to 2026-07-31 --deduction_percent 12
```

```
Arrears of pay

Months

  month    days      Basic     House      total
  2026-04    15   1,500.00    600.00   2,100.00
  2026-05    31   3,000.00  1,200.00   4,200.00
  2026-06    30   3,000.00  1,200.00   4,200.00
  2026-07    31   3,000.00  1,200.00   4,200.00

  total          10,500.00  4,200.00  14,700.00

Arrears of pay

  rise of Basic      33,000 - 30,000               = 3,000
  rise of House      13,200 - 12,000               = 1,200
  Basic in 2026-04   3,000 x 15 / 30               = 1,500.00
  House in 2026-04   1,200 x 15 / 30               = 600.00
  Basic              1,500 + 3,000 + 3,000 + 3,000 = 10,500
  House              600 + 1,200 + 1,200 + 1,200   = 4,200
  arrears            10,500 + 4,200                = 14,700
  deductions         14,700 x 12 / 100             = 1,764.00
  paid out           14,700 - 1,764                = 12,936
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#pay_arrears?parts=Basic%3D30000%3D33000%3BHouse%3D12000%3D13200&from=2026-04-16&to=2026-07-31&deduction_percent=12)

## retention_bonus

**How much of a bonus for staying have I earned, when I leave early?** It gives the part that is earned, rounded. stayed counts up to months. by=whole: nothing before months are over, and all of it then. by=monthly: amount x stayed / months. by=steps: amount x the percent of the highest step whose from is not above stayed, and nothing before the first step. The working has "months that count", "earned in percent" (not rounded), with paid_ahead=yes "to pay back" (amount - earned), with paid_ahead=no "lost" (the same), and last "earned".

| Input | |
|---|---|
| `amount` | The bonus, above 0. Money has 10 decimals at most and is not above 1000000000000000 |
| `months` | For how many months one must stay, from 1 to 600 |
| `stayed` | How many full months one stayed |
| `by` | How it is earned. `whole` (all or nothing at the end), `monthly` (a part for each full month), `steps` (in steps) |
| `steps` | Steps: what is earned after how many months, rising in both; 50 at most. May be left out |
| in each row: `from` | Full months, from 0 to months |
| in each row: `percent` | The part of the bonus that is earned by then, from 0 to 100 |
| `paid_ahead` | Was the bonus paid at the start?. Left out: `no` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance retention_bonus --amount 300000 --months 24 --stayed 15 --by monthly --paid_ahead yes
```

```
Bonus for staying 24 months

  months that count   the lower one of 15 and 24 = 15
  earned in percent   15 / 24 x 100              = 62.5%
  to pay back         3,00,000 - 1,87,500        = 1,12,500
  earned              3,00,000 x 15 / 24         = 1,87,500.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#retention_bonus?amount=300000&months=24&stayed=15&by=monthly&paid_ahead=yes)

## expense_claim

**How much do I get back for my expenses, or must I give back of an advance?** It gives what the employee still gets: allowed expenses - advance; below 0, that much of the advance goes back. An expense in the own currency = amount x rate, rounded. Allowed is that, but at most most. Without a receipt it is 0, unless the expense in the own currency is not above no_receipt. The table "Expenses" has the columns expense, amount, rate, in own currency, allowed and not allowed, and a last row total. The working has "expenses", "not allowed", "allowed", "advance" and last "still to pay".

| Input | |
|---|---|
| `expenses` | The expenses; 1000 at most. Money has 10 decimals at most and is not above 1000000000000000 |
| in each row: `name` | What it was |
| in each row: `amount` | The amount, or kilometres or days, 0 or more |
| in each row: `rate` | The exchange rate, or the rate for a kilometre or a day, above 0. Left out: `1` |
| in each row: `most` | The limit of the company for it, in the own currency, 0 or more. May be left out |
| in each row: `receipt` | Is there a receipt?. Left out: `yes` |
| `advance` | The money that was given ahead, 0 or more. Left out: `0` |
| `no_receipt` | Up to this amount an expense needs no receipt, 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance expense_claim --expenses 'Flight=8200;Hotel=12500==10000;Own car=240=9;Taxi=450===no;Dinner=40=84.5' --advance 20000 --no_receipt 200
```

```
Claim for expenses

Expenses

  expense  amount  rate  in own currency    allowed  not allowed
  Flight    8,200     1         8,200.00   8,200.00         0.00
  Hotel    12,500     1        12,500.00  10,000.00     2,500.00
  Own car     240     9         2,160.00   2,160.00         0.00
  Taxi        450     1           450.00       0.00       450.00
  Dinner       40  84.5         3,380.00   3,380.00         0.00

  total                        26,690.00  23,740.00     2,950.00

Claim for expenses

  Flight         8,200 x 1                            = 8,200.00
  Hotel          12,500 x 1                           = 12,500.00
                 10,000 are allowed at most
  Own car        240 x 9                              = 2,160.00
  Taxi           450 x 1                              = 450.00
                 no receipt, so nothing is allowed
  Dinner         40 x 84.5                            = 3,380.00
  expenses       8,200 + 12,500 + 2,160 + 450 + 3,380 = 26,690
  allowed        8,200 + 10,000 + 2,160 + 0 + 3,380   = 23,740
  not allowed    26,690 - 23,740                      = 2,950
  advance        20,000                               = 20,000
  still to pay   23,740 - 20,000                      = 3,740
                 the company pays this to the employee
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#expense_claim?expenses=Flight%3D8200%3BHotel%3D12500%3D%3D10000%3BOwn%20car%3D240%3D9%3BTaxi%3D450%3D%3D%3Dno%3BDinner%3D40%3D84.5&advance=20000&no_receipt=200)
