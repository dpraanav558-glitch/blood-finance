# Loans with real dates

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## due_dates

**On which days are the payments due?** It gives no single value; the dates.

| Input | |
|---|---|
| `first` | The day of the first payment |
| `count` | How many dates |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |

```sh
blood-finance due_dates --first 2026-01-31 --count 6
```

```
6 due dates

  1  2026-01-31
  2  2026-02-28
  3  2026-03-31
  4  2026-04-30
  5  2026-05-31
  6  2026-06-30
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#due_dates?first=2026-01-31&count=6)

## broken_interest

**What is the interest for the days before the first normal period?** It gives the interest for those days.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `from` | The day of the payout |
| `to` | The day on which the first normal period begins |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance broken_interest --loan 1000000 --percent 9 --from 2026-01-12 --to 2026-01-31 --rule act365
```

```
Interest for a broken period, on 10,00,000 at 9% a year

  days       2026-01-12 to 2026-01-31                                     = 19
             actual/365; the last day does not count
  interest   10,00,000 x 9 / 100 x 19 / 365                               = 4,684.9315
  rounded    to 2 places, half up                                         = 4,684.93
  check      19 / 365 of a year first, then the rate, and the amount last = 4,684.931507
             a second way to work it out: both agree to 20 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#broken_interest?loan=1000000&percent=9&from=2026-01-12&to=2026-01-31&rule=act365)

## plan_dates

**What is the payment plan with real due dates?** It gives all interest of the loan together.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `payment` | What is paid each time, such as the EMI |
| `paid_out` | The day on which the loan is paid out |
| `first_due` | The day of the first payment; the same day as paid_out means payments at the start of each period |
| `interest` | How the interest of a whole period is worked out. `period` (each whole period costs the same part of the yearly rate, such as 1/12), `days` (each period costs its real days, by the day rule) |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `extra_days` | What happens to the interest for extra days before the first normal period. `apart` (paid apart, when the first normal period begins), `first` (paid on top of the first payment), `loan` (added to the loan) |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `count` | The number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed. May be left out |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance plan_dates --loan 1000000 --percent 9 --payment 87451.48 --paid_out 2026-01-12 --first_due 2026-02-28 --interest period --rule act365 --extra_days apart --day last --count 12
```

```
payment         due  days   owed before   interest     principal          paid    owed after
  extra                                   4,684.93                    4,684.93  10,00,000.00
      1  2026-02-28    28  10,00,000.00   7,500.00     79,951.48     87,451.48   9,20,048.52
      2  2026-03-31    31   9,20,048.52   6,900.36     80,551.12     87,451.48   8,39,497.40
      3  2026-04-30    30   8,39,497.40   6,296.23     81,155.25     87,451.48   7,58,342.15
      4  2026-05-31    31   7,58,342.15   5,687.57     81,763.91     87,451.48   6,76,578.24
      5  2026-06-30    30   6,76,578.24   5,074.34     82,377.14     87,451.48   5,94,201.10
      6  2026-07-31    31   5,94,201.10   4,456.51     82,994.97     87,451.48   5,11,206.13
      7  2026-08-31    31   5,11,206.13   3,834.05     83,617.43     87,451.48   4,27,588.70
      8  2026-09-30    30   4,27,588.70   3,206.92     84,244.56     87,451.48   3,43,344.14
      9  2026-10-31    31   3,43,344.14   2,575.08     84,876.40     87,451.48   2,58,467.74
     10  2026-11-30    30   2,58,467.74   1,938.51     85,512.97     87,451.48   1,72,954.77
     11  2026-12-31    31   1,72,954.77   1,297.16     86,154.32     87,451.48     86,800.45
     12  2027-01-31    31     86,800.45     651.00     86,800.45     87,451.45          0.00

  total                                  54,102.66  10,00,000.00  10,54,102.66

Loan of 10,00,000 at 9% a year, 87,451.48 every month, interest by months

  days             2026-01-12 to 2026-01-31                   = 19
                   actual/365; the last day does not count
  extra interest   10,00,000 x 9 / 100 x 19 / 365             = 4,684.9315
                   for the days before the first normal month; it is paid apart
  extra rounded    to 2 places, half up                       = 4,684.93
  payments         2026-02-28 to 2027-01-31, every month      = 12
  last payment     87,451.48 - 0.03                           = 87,451.45
                   it takes everything that is still owed
  interest         all of it together                         = 54,102.66
  paid             10,00,000 + 54,102.66                      = 10,54,102.66
  check            all payments added up, one after the other = 10,54,102.66
                   a second way to work it out: both agree to the last digit
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#plan_dates?loan=1000000&percent=9&payment=87451.48&paid_out=2026-01-12&first_due=2026-02-28&interest=period&rule=act365&extra_days=apart&day=last&count=12)

## plan_dates_early

**What is the dated plan when I pay something early between two due dates?** It gives all interest of the loan together.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `payment` | What is paid each time, such as the EMI |
| `paid_out` | The day on which the loan is paid out |
| `first_due` | The day of the first payment; the same day as paid_out means payments at the start of each period |
| `interest` | How the interest of a whole period is worked out. `period` (each whole period costs the same part of the yearly rate, such as 1/12), `days` (each period costs its real days, by the day rule) |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `extra_days` | What happens to the interest for extra days before the first normal period. `apart` (paid apart, when the first normal period begins), `first` (paid on top of the first payment), `loan` (added to the loan) |
| `early` | One early payment as date=amount, such as 2026-05-15=100000 |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `count` | The number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed. May be left out |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance plan_dates_early --loan 1000000 --percent 9 --payment 87451.48 --paid_out 2026-01-12 --first_due 2026-02-28 --interest days --rule act365 --extra_days apart --early 2026-05-15=100000 --day last --count 12
```

```
payment         due  days   owed before   interest     principal          paid    owed after
  extra                                   4,684.93                    4,684.93  10,00,000.00
      1  2026-02-28    28  10,00,000.00   6,904.11     80,547.37     87,451.48   9,19,452.63
      2  2026-03-31    31   9,19,452.63   7,028.14     80,423.34     87,451.48   8,39,029.29
      3  2026-04-30    30   8,39,029.29   6,206.52     81,244.96     87,451.48   7,57,784.33
  early  2026-05-15         7,57,784.33              1,00,000.00   1,00,000.00   6,57,784.33
      4  2026-05-31    31   6,57,784.33   5,397.86     82,053.62     87,451.48   5,75,730.71
      5  2026-06-30    30   5,75,730.71   4,258.83     83,192.65     87,451.48   4,92,538.06
      6  2026-07-31    31   4,92,538.06   3,764.88     83,686.60     87,451.48   4,08,851.46
      7  2026-08-31    31   4,08,851.46   3,125.19     84,326.29     87,451.48   3,24,525.17
      8  2026-09-30    30   3,24,525.17   2,400.60     85,050.88     87,451.48   2,39,474.29
      9  2026-10-31    31   2,39,474.29   1,830.50     85,620.98     87,451.48   1,53,853.31
     10  2026-11-30    30   1,53,853.31   1,138.09     86,313.39     87,451.48     67,539.92
     11  2026-12-31    31     67,539.92     516.26     67,539.92     68,056.18          0.00

  total                                  47,255.91  10,00,000.00  10,47,255.91

Loan of 10,00,000 at 9% a year, 87,451.48 every month, interest by real days, actual/365

  days             2026-01-12 to 2026-01-31                   = 19
                   actual/365; the last day does not count
  extra interest   10,00,000 x 9 / 100 x 19 / 365             = 4,684.9315
                   for the days before the first normal month; it is paid apart
  extra rounded    to 2 places, half up                       = 4,684.93
  payments         2026-02-28 to 2026-12-31, every month      = 11
  early payment    on 2026-05-15, all of it lowers the debt   = 1,00,000
  last payment     87,451.48 - 19,395.30                      = 68,056.18
                   it takes everything that is still owed
  interest         all of it together                         = 47,255.91
  paid             10,00,000 + 47,255.91                      = 10,47,255.91
  check            all payments added up, one after the other = 10,47,255.91
                   a second way to work it out: both agree to the last digit
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#plan_dates_early?loan=1000000&percent=9&payment=87451.48&paid_out=2026-01-12&first_due=2026-02-28&interest=days&rule=act365&extra_days=apart&early=2026-05-15%3D100000&day=last&count=12)

## plan_dates_explain

**How is one payment of a plan with due dates worked out?** It gives what is still owed after that payment.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `payment` | What is paid each time, such as the EMI |
| `paid_out` | The day on which the loan is paid out |
| `first_due` | The day of the first payment; the same day as paid_out means payments at the start of each period |
| `interest` | How the interest of a whole period is worked out. `period` (each whole period costs the same part of the yearly rate, such as 1/12), `days` (each period costs its real days, by the day rule) |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `extra_days` | What happens to the interest for extra days before the first normal period. `apart` (paid apart, when the first normal period begins), `first` (paid on top of the first payment), `loan` (added to the loan) |
| `number` | Which payment of the plan, from 1 on |
| `early` | One early payment as date=amount, such as 2026-05-15=100000. May be left out |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `count` | The number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed. May be left out |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance plan_dates_explain --loan 1000000 --percent 9 --payment 87451.48 --paid_out 2026-01-12 --first_due 2026-02-28 --interest period --rule act365 --extra_days apart --number 3 --day last --count 12
```

```
Payment 3 of 12, due on 2026-04-30

  days               2026-03-31 to 2026-04-30 = 30
                     actual/365; the last day does not count
  interest           8,39,497.40 x 9 / 1,200  = 6,296.2305
                     a whole month, whatever number of days it has
  interest rounded   to 2 places, half up     = 6,296.23
  principal          87,451.48 - 6,296.23     = 81,155.25
  still owed         8,39,497.40 - 81,155.25  = 7,58,342.15
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#plan_dates_explain?loan=1000000&percent=9&payment=87451.48&paid_out=2026-01-12&first_due=2026-02-28&interest=period&rule=act365&extra_days=apart&number=3&day=last&count=12)

## prepay_between

**What is the interest at the next due date when I pay something between two due dates?** It gives the interest at the next due date.

| Input | |
|---|---|
| `owed` | What is owed after the last due date |
| `percent` | The interest rate in percent a year, such as 9 |
| `last_due` | The last due date |
| `on` | The day of the early payment |
| `next_due` | The next due date |
| `extra` | The money that is paid early |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance prepay_between --owed 500000 --percent 9 --last_due 2026-03-05 --on 2026-03-20 --next_due 2026-04-05 --extra 100000 --rule act365
```

```
Paying 1,00,000 on 2026-03-20, with 5,00,000 owed at 9% a year, actual/365

  interest before    5,00,000 x 9 / 100 x 15 / 365                                   = 1,849.3151
                     2026-03-05 to 2026-03-20, on the whole debt
  owed after it      5,00,000 - 1,00,000                                             = 4,00,000
  interest after     4,00,000 x 9 / 100 x 16 / 365                                   = 1,578.0822
                     2026-03-20 to 2026-04-05, on what is left
  interest           1,849.3151 + 1,578.0822                                         = 3,427.3973
  interest rounded   to 2 places, half up                                            = 3,427.40
  check              3,821.917808 on the whole debt - 394.520548 that 1,00,000 saves = 3,427.39726
                     a second way to work it out: both agree to the last digit
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#prepay_between?owed=500000&percent=9&last_due=2026-03-05&on=2026-03-20&next_due=2026-04-05&extra=100000&rule=act365)

## close_on

**What do I pay to close the loan on this day?** It gives everything that is owed, with the interest since the last due date.

| Input | |
|---|---|
| `owed` | What is owed after the last due date |
| `percent` | The interest rate in percent a year, such as 9 |
| `last_due` | The last due date |
| `on` | The day on which the loan is closed |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance close_on --owed 500000 --percent 9 --last_due 2026-03-05 --on 2026-03-20 --rule act365
```

```
Closing a loan on 2026-03-20, with 5,00,000 owed at 9% a year

  days       2026-03-05 to 2026-03-20                                     = 15
             actual/365; the last day does not count
  interest   5,00,000 x 9 / 100 x 15 / 365                                = 1,849.3151
  rounded    to 2 places, half up                                         = 1,849.32
  to pay     5,00,000 + 1,849.32                                          = 5,01,849.32
             without a charge that a bank may ask for
  check      15 / 365 of a year first, then the rate, and the amount last = 1,849.315068
             a second way to work it out: both agree to 20 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#close_on?owed=500000&percent=9&last_due=2026-03-05&on=2026-03-20&rule=act365)

## late_charge

**What does a late payment cost?** It gives interest, penal charge and tax together.

| Input | |
|---|---|
| `overdue` | The amount that was not paid on time |
| `loan_percent` | The normal interest rate of the loan in percent a year |
| `from` | The day on which it was due |
| `to` | The day on which it is paid |
| `percent` | The penal charge in percent a year of the overdue amount |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `least` | The charge is never less than this. May be left out |
| `most` | The charge is never more than this. May be left out |
| `tax_percent` | Tax on the charge in percent. Left out: `0` |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance late_charge --overdue 87451.48 --loan_percent 9 --from 2026-06-05 --to 2026-06-25 --percent 24 --rule act365
```

```
Late payment of 87,451.48, due on 2026-06-05 and paid on 2026-06-25

  days               2026-06-05 to 2026-06-25                                     = 20
                     actual/365; the last day does not count
  normal interest    87,451.48 x 9 / 100 x 20 / 365                               = 431.2676
                     the rate of the loan goes on, on the overdue amount
  interest rounded   to 2 places, half up                                         = 431.27
  penal charge       87,451.48 x 24 / 100 x 20 / 365                              = 1,150.0469
                     a charge and not interest (Reserve Bank of India, circular of 2023-08-18), on the overdue amount and not on the loan (its questions and answers); for loans of lenders that it regulates
  charge rounded     to 2 places, half up                                         = 1,150.05
  tax                1,150.05 x 0 / 100                                           = 0.00
                     no GST is payable on penal charges of regulated lenders (CBIC circular 245 of 2025-01-28)
  together           431.27 + 1,150.05 + 0.00                                     = 1,581.32
                     besides the overdue amount; the charge is not added to the loan, and no interest runs on it
  check              20 / 365 of a year first, then the rate, and the amount last = 1,150.04686
                     a second way to work it out: both agree to 20 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#late_charge?overdue=87451.48&loan_percent=9&from=2026-06-05&to=2026-06-25&percent=24&rule=act365)
