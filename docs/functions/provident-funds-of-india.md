# Provident funds of India

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## epf_limit

**What is the wage limit of the provident fund (EPF) on a day?** It gives the monthly wage limit.

| Input | |
|---|---|
| `on` | The day |

```sh
blood-finance epf_limit --on 2026-10-01
```

```
The wage limit on 2026-10-01 is 25,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#epf_limit?on=2026-10-01)

## epf_month

**What goes into my provident fund (EPF) in one month?** It gives what goes into the member's own account. Also known as `epf`.

| Input | |
|---|---|
| `wage` | The wage of the month that counts for the fund |
| `limit` | The wage limit of that month, see epf_limit |
| `paid_on` | On which wage both pay when it is above the limit. `up_to_limit` (on the wage up to the limit), `full_wage` (on all of it) |
| `pension_member` | Is the person a member of the pension scheme? |

```sh
blood-finance epf_month --wage 40000 --limit 25000 --paid_on up_to_limit --pension_member yes
```

```
One month of provident fund on a wage of 40,000, wage limit 25,000

  counted wage                 the smaller of 40,000 and 25,000 = 25,000
                               the wage limit since 2026-09-17
  employee                     25,000 x 12 / 100                = 3,000
                               paragraph 18 of the new provident fund scheme
  whole part of the employer   25,000 x 12 / 100                = 3,000
  pension                      25,000 x 8.33 / 100              = 2,082.5
  rounded                      to whole numbers, half up        = 2,083
                               paragraph 4 of the new pension scheme; on the wage up to the limit only
  employer to the fund         3,000 - 2,083                    = 917
  into the account             3,000 + 917                      = 3,917
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#epf_month?wage=40000&limit=25000&paid_on=up_to_limit&pension_member=yes)

## epf_year

**What is in my provident fund (EPF) after a year?** It gives the balance at the end of the year.

| Input | |
|---|---|
| `opening` | The balance at the start of the year, 1 April |
| `paid` | The 12 amounts that go into the account, April to March |
| `percent` | The interest rate of the fund in percent a year |

```sh
blood-finance epf_year --opening 500000 --paid '5000 5000 5000 5000 5000 5000 5000 5000 5000 5000 5000 5000' --percent 8.25
```

```
    month       paid      counted   interest      balance
    April   5,000.00  5,00,000.00   3,437.50  5,05,000.00
      May   5,000.00  5,05,000.00   3,471.88  5,10,000.00
     June   5,000.00  5,10,000.00   3,506.25  5,15,000.00
     July   5,000.00  5,15,000.00   3,540.63  5,20,000.00
   August   5,000.00  5,20,000.00   3,575.00  5,25,000.00
September   5,000.00  5,25,000.00   3,609.38  5,30,000.00
  October   5,000.00  5,30,000.00   3,643.75  5,35,000.00
 November   5,000.00  5,35,000.00   3,678.13  5,40,000.00
 December   5,000.00  5,40,000.00   3,712.50  5,45,000.00
  January   5,000.00  5,45,000.00   3,746.88  5,50,000.00
 February   5,000.00  5,50,000.00   3,781.25  5,55,000.00
    March   5,000.00  5,55,000.00   3,815.63  5,60,000.00

      all  60,000.00               43,519.00  6,03,519.00

A year of provident fund from 5,00,000 at 8.25% a year

  opening                       5,00,000                   = 5,00,000
  paid in                       5,000 + 5,000 + 5,000 + 5,000 + 5,000 + 5,000 + 5,000 + 5,000 + 5,000 + 5,000 + 5,000 + 5,000
                                                           = 60,000
  sum of the monthly balances   5,00,000 + 5,05,000 + 5,10,000 + 5,15,000 + 5,20,000 + 5,25,000 + 5,30,000 + 5,35,000 + 5,40,000 + 5,45,000 + 5,50,000 + 5,55,000
                                                           = 63,30,000
                                the balance at the start of each month; paragraph 42 of the new provident fund scheme
  interest                      63,30,000 x 8.25 / 1,200   = 43,518.75
  rounded                       to whole numbers, half up  = 43,519
                                paragraph 42 of the new provident fund scheme
  closing                       5,00,000 + 60,000 + 43,519 = 6,03,519
                                the interest is added at the end of the year
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#epf_year?opening=500000&paid=5000%205000%205000%205000%205000%205000%205000%205000%205000%205000%205000%205000&percent=8.25)

## ppf_year

**What is in my public provident fund (PPF) after a financial year?** It gives the balance at the end of the year.

| Input | |
|---|---|
| `opening` | The balance at the start of the year, 1 April |
| `first_year` | The year of the 1 April on which the year begins |
| `percent` | The interest rate of the fund in percent a year |
| `deposits` | The deposits with their days. May be left out |

```sh
blood-finance ppf_year --opening 100000 --first_year 2026 --percent 7.1 --deposits '2026-04-04=50000 2026-10-10=20000'
```

```
   month       paid      counted   interest      balance
Apr 2026  50,000.00  1,50,000.00     887.50  1,50,000.00
May 2026       0.00  1,50,000.00     887.50  1,50,000.00
Jun 2026       0.00  1,50,000.00     887.50  1,50,000.00
Jul 2026       0.00  1,50,000.00     887.50  1,50,000.00
Aug 2026       0.00  1,50,000.00     887.50  1,50,000.00
Sep 2026       0.00  1,50,000.00     887.50  1,50,000.00
Oct 2026  20,000.00  1,50,000.00     887.50  1,70,000.00
Nov 2026       0.00  1,70,000.00   1,005.83  1,70,000.00
Dec 2026       0.00  1,70,000.00   1,005.83  1,70,000.00
Jan 2027       0.00  1,70,000.00   1,005.83  1,70,000.00
Feb 2027       0.00  1,70,000.00   1,005.83  1,70,000.00
Mar 2027       0.00  1,70,000.00   1,005.83  1,70,000.00

     all  70,000.00               11,242.00  1,81,242.00

Public provident fund, year 2026-04-01 to 2027-03-31, from 1,00,000 at 7.1% a year

  opening                       1,00,000                                                = 1,00,000
  paid in                       50,000 + 0 + 0 + 0 + 0 + 0 + 20,000 + 0 + 0 + 0 + 0 + 0 = 70,000
  sum of the monthly balances   1,50,000 + 1,50,000 + 1,50,000 + 1,50,000 + 1,50,000 + 1,50,000 + 1,50,000 + 1,70,000 + 1,70,000 + 1,70,000 + 1,70,000 + 1,70,000
                                                                                        = 19,00,000
                                the lowest balance from the close of the 5th to the month's end; paragraph 7 of the Public Provident Fund Scheme
  interest                      19,00,000 x 7.1 / 1,200                                 = 11,241.67
  rounded                       to whole numbers, half up                               = 11,242
                                to the rupee, as the National Savings Institute writes of the earlier public fund scheme
  closing                       1,00,000 + 70,000 + 11,242                              = 1,81,242
                                the interest is added on 31 March
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#ppf_year?opening=100000&first_year=2026&percent=7.1&deposits=2026-04-04%3D50000%202026-10-10%3D20000)

## ppf_plan

**What does the same PPF deposit every year grow to?** It gives the balance at the end. Also known as `ppf`.

| Input | |
|---|---|
| `yearly` | The deposit on 1 April of every year |
| `years` | The number of years |
| `percent` | The interest rate of the fund in percent a year |

```sh
blood-finance ppf_plan --yearly 150000 --years 15 --percent 7.1
```

```
 year          paid      interest       balance
    1   1,50,000.00     10,650.00   1,60,650.00
    2   1,50,000.00     22,056.00   3,32,706.00
    3   1,50,000.00     34,272.00   5,16,978.00
    4   1,50,000.00     47,355.00   7,14,333.00
    5   1,50,000.00     61,368.00   9,25,701.00
    6   1,50,000.00     76,375.00  11,52,076.00
    7   1,50,000.00     92,447.00  13,94,523.00
    8   1,50,000.00   1,09,661.00  16,54,184.00
    9   1,50,000.00   1,28,097.00  19,32,281.00
   10   1,50,000.00   1,47,842.00  22,30,123.00
   11   1,50,000.00   1,68,989.00  25,49,112.00
   12   1,50,000.00   1,91,637.00  28,90,749.00
   13   1,50,000.00   2,15,893.00  32,56,642.00
   14   1,50,000.00   2,41,872.00  36,48,514.00
   15   1,50,000.00   2,69,694.00  40,68,208.00

total  22,50,000.00  18,18,208.00  40,68,208.00

Public provident fund: 1,50,000 on 1 April of every year for 15 years at 7.1% a year

  year 1 interest    (0 + 1,50,000) x 7.1 / 100         = 10,650
                     a year of interest on a deposit of 1 April; paragraph 7 of the Public Provident Fund Scheme
  year 1             0 + 1,50,000 + 10,650              = 1,60,650
  year 2 interest    (1,60,650 + 1,50,000) x 7.1 / 100  = 22,056.15
  rounded            to whole numbers, half up          = 22,056
  year 2             1,60,650 + 1,50,000 + 22,056       = 3,32,706
  year 3 interest    (3,32,706 + 1,50,000) x 7.1 / 100  = 34,272.13
  rounded            to whole numbers, half up          = 34,272
  year 3             3,32,706 + 1,50,000 + 34,272       = 5,16,978
  year 4 interest    (5,16,978 + 1,50,000) x 7.1 / 100  = 47,355.44
  rounded            to whole numbers, half up          = 47,355
  year 4             5,16,978 + 1,50,000 + 47,355       = 7,14,333
  year 5 interest    (7,14,333 + 1,50,000) x 7.1 / 100  = 61,367.64
  rounded            to whole numbers, half up          = 61,368
  year 5             7,14,333 + 1,50,000 + 61,368       = 9,25,701
  year 6 interest    (9,25,701 + 1,50,000) x 7.1 / 100  = 76,374.77
  rounded            to whole numbers, half up          = 76,375
  year 6             9,25,701 + 1,50,000 + 76,375       = 11,52,076
  year 7 interest    (11,52,076 + 1,50,000) x 7.1 / 100 = 92,447.4
  rounded            to whole numbers, half up          = 92,447
  year 7             11,52,076 + 1,50,000 + 92,447      = 13,94,523
  ... 16 more steps ...
  rounded            to whole numbers, half up          = 2,15,893
  year 13            28,90,749 + 1,50,000 + 2,15,893    = 32,56,642
  year 14 interest   (32,56,642 + 1,50,000) x 7.1 / 100 = 2,41,871.58
  rounded            to whole numbers, half up          = 2,41,872
  year 14            32,56,642 + 1,50,000 + 2,41,872    = 36,48,514
  year 15 interest   (36,48,514 + 1,50,000) x 7.1 / 100 = 2,69,694.49
  rounded            to whole numbers, half up          = 2,69,694
  year 15            36,48,514 + 1,50,000 + 2,69,694    = 40,68,208
  paid in            1,50,000 x 15                      = 22,50,000
  gain               40,68,208 - 22,50,000              = 18,18,208
                     an account can be closed freely only 15 years after the end of the year in which it was opened, so not before year 16 of this plan has ended; closing early has rules of its own
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#ppf_plan?yearly=150000&years=15&percent=7.1)
