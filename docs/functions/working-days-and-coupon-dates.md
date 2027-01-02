# Working days and coupon dates

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## working_days

**How many working days lie between two dates?** It gives the number of days that are no weekend and no holiday. The first day counts, and the last one too unless last_counts is no. Also known as `networkdays`.

| Input | |
|---|---|
| `from` | The first day; it counts |
| `to` | The last day, not before the first one |
| `weekend` | The days of the week on which nobody works, such as saturday sunday, or friday saturday, or none |
| `holidays` | The holidays, with blanks between the dates, such as 2026-01-26 2026-08-15. One on a weekend, or one that stands there twice, takes nothing away a second time. May be left out |
| `last_counts` | Does the last day count? Spreadsheets say yes. Left out: `yes` |

```sh
blood-finance working_days --from 2026-01-01 --to 2026-01-31 --weekend 'saturday sunday' --holidays '2026-01-01 2026-01-26'
```

```
Working days from 2026-01-01 to 2026-01-31

  days           2026-01-01 to 2026-01-31                 = 31
                 the first and the last day both count
  on a weekend   days of these that are in the weekend    = 9
  holidays       holidays of these that are on no weekend = 2
  working days   31 - 9 - 2                               = 20
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#working_days?from=2026-01-01&to=2026-01-31&weekend=saturday%20sunday&holidays=2026-01-01%202026-01-26)

## add_working_days

**Which day is so many working days later, or earlier?** It gives the date. The first day itself never counts, so 1 is the next working day after it. With 0 it is the first day itself, whatever day that is. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts. Also known as `workday`.

| Input | |
|---|---|
| `from` | The day from which the count starts |
| `count` | How many working days later, a whole number; below 0 for earlier; 100000 at most |
| `weekend` | The days of the week on which nobody works, such as saturday sunday, or friday saturday, or none |
| `holidays` | The holidays, with blanks between the dates, such as 2026-01-26 2026-08-15. One on a weekend, or one that stands there twice, takes nothing away a second time. May be left out |

```sh
blood-finance add_working_days --from 2026-01-23 --count 5 --weekend 'saturday sunday' --holidays 2026-01-26
```

```
5 working days after 2026-01-23

  weekend days on the way   they do not count                               = 4
  holidays on the way       they do not count, unless they are on a weekend = 1
  days of the calendar      5 + 4 + 1                                       = 10
  date                      2026-01-23 and so many days on                  = 2026-02-02
                            a Monday
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#add_working_days?from=2026-01-23&count=5&weekend=saturday%20sunday&holidays=2026-01-26)

## business_day

**On which working day is something due when its date is a holiday?** It gives the date. A date that is a working day stays as it is. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.

| Input | |
|---|---|
| `on` | The date in the contract |
| `roll` | Where a date goes that is no working day. `following` (to the next working day), `modified-following` (to the next one, but back to the one before when the next one is in another month), `preceding` (to the working day before it), `modified-preceding` (to the one before, but on to the next one when the one before is in another month) |
| `weekend` | The days of the week on which nobody works, such as saturday sunday, or friday saturday, or none |
| `holidays` | The holidays, with blanks between the dates, such as 2026-01-26 2026-08-15. One on a weekend, or one that stands there twice, takes nothing away a second time. May be left out |

```sh
blood-finance business_day --on 2026-01-31 --roll modified-following --weekend 'saturday sunday'
```

```
Working day for 2026-01-31, modified following

  the date itself        in the weekend                              = 2026-01-31
                         a Saturday
  the next working day   in another month, so the other way is taken = 2026-02-02
                         a Monday
  date                   the working day before it                   = 2026-01-30
                         a Friday
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#business_day?on=2026-01-31&roll=modified-following&weekend=saturday%20sunday)

## date_after

**Which date is so many days, weeks, months or years later, or earlier?** It gives the date. The first day does not count, so 1 day after 31 January is 1 February. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.

| Input | |
|---|---|
| `from` | The day from which the count starts |
| `count` | How many, a whole number; below 0 for earlier; 1000000 at most |
| `unit` | What is counted. `day` (days of the calendar), `week` (7 days), `month` (to the same day of a later month), `year` (12 months); left out: `day` |
| `day` | For months and years: where in its month the new date is. `same` (the same day, or the last day of a month that is too short), `last` (the last day of the month, whatever the first day is); left out: `same` |

```sh
blood-finance date_after --from 2026-01-31 --count 90
```

```
90 days after 2026-01-31

  date   2026-01-31 and 90 days on = 2026-05-01
         a Friday
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#date_after?from=2026-01-31&count=90)

## day_of_week

**Which day of the week is a date?** It gives a number from 1 for Monday to 7 for Sunday, as WEEKDAY(date, 2) in a spreadsheet; the working has the name.

| Input | |
|---|---|
| `on` | The date |

```sh
blood-finance day_of_week --on 2026-01-26
```

```
Day of the week of 2026-01-26

  day of the week   Monday is 1 and Sunday is 7 = 1
                    Monday
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#day_of_week?on=2026-01-26)

## financial_year

**In which financial year, quarter and month does a day lie?** It gives the first day of the financial year, as a date. The working has its last day, its number of days, and which quarter, month and day of the year it is. A month of the year begins on the day of the month on which the year begins. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.

| Input | |
|---|---|
| `on` | The day |
| `start_month` | The month in which a financial year begins, from 1 to 12 |
| `start_day` | The day of that month on which it begins, from 1 to 28. Left out: `1` |

```sh
blood-finance financial_year --on 2026-02-10 --start_month 4
```

```
Financial year of 2026-02-10, for years that begin on day 1 of month 4

  first day          the last such day that is not after 2026-02-10  = 2025-04-01
                     a Tuesday
  last day           the day before the next year begins             = 2026-03-31
                     a Tuesday
  days of the year   2025-04-01 to 2026-03-31, both counted          = 365
  month              months of the year that have begun              = 11
  quarter            quarters of the year that have begun            = 4
  day                days of the year until 2026-02-10, both counted = 316
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#financial_year?on=2026-02-10&start_month=4)

## periods_of_year

**On which days do the months or quarters of a financial year begin and end?** It gives the number of days of the year. The table has each period with its first day, its last day and its number of days.

| Input | |
|---|---|
| `first` | The first day of the financial year; its day of the month is 28 at most |
| `every` | Which periods. `month` (12 of them), `quarter` (4), `half-year` (2), `year` (the whole year) |

```sh
blood-finance periods_of_year --first 2026-04-01 --every quarter
```

```
The year from 2026-04-01 by the quarter

periods

  number  from        to          days
  1       2026-04-01  2026-06-30    91
  2       2026-07-01  2026-09-30    92
  3       2026-10-01  2026-12-31    92
  4       2027-01-01  2027-03-31    90

The year from 2026-04-01 by the quarter

  quarter 1          2026-04-01 to 2026-06-30, both counted = 91
  quarter 2          2026-07-01 to 2026-09-30, both counted = 92
  quarter 3          2026-10-01 to 2026-12-31, both counted = 92
  quarter 4          2027-01-01 to 2027-03-31, both counted = 90
  days of the year   91 + 92 + 92 + 90                      = 365
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#periods_of_year?first=2026-04-01&every=quarter)

## coupon_dates

**When was the last coupon of a bond, and when is the next one?** It gives the date of the next coupon after the day settle (COUPNCD), or with which=last the one on or before it (COUPPCD). The text has both, and all that are still to come. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts. Also known as `coupncd`.

| Input | |
|---|---|
| `settle` | The day on which the bond is bought; it must be before the maturity |
| `maturity` | The day on which the bond is paid back; all coupon dates are counted back from it. It is 100 years after settle at most |
| `every` | How often a coupon is paid. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year) |
| `day` | What every month means when the maturity is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month, as spreadsheets do it; when the maturity is no last day of a month, it changes nothing); left out: `same` |
| `which` | Which date is the value. `next` (the first coupon after the day), `last` (the last coupon on that day or before it); left out: `next` |

```sh
blood-finance coupon_dates --settle 2026-02-10 --maturity 2030-06-15 --every half-year
```

```
Coupon dates around 2026-02-10, until 2030-06-15

  last coupon     the last one on 2026-02-10 or before it           = 2025-12-15
                  a Monday
  next coupon     the first one after 2026-02-10                    = 2026-06-15
                  a Monday
  still to come   one every half-year from 2026-06-15 to 2030-06-15 = 9

  All that are still to come:

  1  2026-06-15
  2  2026-12-15
  3  2027-06-15
  4  2027-12-15
  5  2028-06-15
  6  2028-12-15
  7  2029-06-15
  8  2029-12-15
  9  2030-06-15
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#coupon_dates?settle=2026-02-10&maturity=2030-06-15&every=half-year)

## coupon_days

**How many days of this coupon period are over, and how many are left?** It gives the number of days that which asks for. gone: from the last coupon to the day settle (COUPDAYBS). whole: the whole coupon period (COUPDAYS), which is 360 / coupons a year with the three rules of 30-day months. left: from the day settle to the next coupon (COUPDAYSNC). With the three rules of 30-day months left is never below 0. The working has all three. Also known as `coupdaybs`.

| Input | |
|---|---|
| `settle` | The day on which the bond is bought; it must be before the maturity |
| `maturity` | The day on which the bond is paid back; all coupon dates are counted back from it. It is 100 years after settle at most |
| `every` | How often a coupon is paid. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year) |
| `count_by` | How days are counted; the number in brackets is the basis of a spreadsheet. `actual` (real days, and the whole period has its real days (1)), `act360` (real days, and a whole period has 360 / coupons a year (2)), `act365` (real days, and a whole period has 365 / coupons a year, which can be a half such as 182.5 (3)), `us` (months of 30 days as in the United States; left is whole less gone (0)), `euro` (months of 30 days, 30E/360; left is whole less gone (4)), `bond` (months of 30 days, 30/360 bond basis; left is whole less gone) |
| `which` | Which number is the value. `gone` (days since the last coupon), `whole` (days of the whole period), `left` (days until the next coupon); left out: `gone` |
| `day` | What every month means when the maturity is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month, as spreadsheets do it; when the maturity is no last day of a month, it changes nothing); left out: `same` |

```sh
blood-finance coupon_days --settle 2026-02-10 --maturity 2030-06-15 --every half-year --count_by actual
```

```
Days of the coupon period on 2026-02-10, real days

  gone    2025-12-15 to 2026-02-10 = 57
          since the last coupon
  whole   2025-12-15 to 2026-06-15 = 182
  left    2026-02-10 to 2026-06-15 = 125
          until the next coupon
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#coupon_days?settle=2026-02-10&maturity=2030-06-15&every=half-year&count_by=actual)

## coupon_count

**How many coupons are still to come until a bond is paid back?** It gives the number of coupons after the day settle, with the last one at the maturity. Also known as `coupnum`.

| Input | |
|---|---|
| `settle` | The day on which the bond is bought; it must be before the maturity |
| `maturity` | The day on which the bond is paid back; all coupon dates are counted back from it. It is 100 years after settle at most |
| `every` | How often a coupon is paid. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year) |
| `day` | What every month means when the maturity is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month, as spreadsheets do it; when the maturity is no last day of a month, it changes nothing); left out: `same` |

```sh
blood-finance coupon_count --settle 2026-02-10 --maturity 2030-06-15 --every half-year
```

```
Coupons after 2026-02-10, until 2030-06-15

  coupons   one every half-year from 2026-06-15 to 2030-06-15 = 9
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#coupon_count?settle=2026-02-10&maturity=2030-06-15&every=half-year)
