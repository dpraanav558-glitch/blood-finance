# Time value of money

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## time_value

**Which one of payment, value now, value later, rate and number of periods belongs to the other four?** It gives the one that is left out. Money that you get is above 0 and money that you pay is below 0, so with g = 1 + percent_period / 100 this is 0: value_now x g^count + payment x (g^count - 1) / (g - 1) + value_later; with when=beginning the part with the payment is multiplied by g once more, and at a rate of 0 it is payment x count. A rate is in percent for one period, and there is no value when several rates fit or none does; when every rate fits, because the amounts cancel each other, it is refused. A number of periods can have a part, such as 22.57. Rates and numbers of periods have up to 15 decimals and are not rounded with round. Also known as `tvm`, `pv`, `nper`.

| Input | |
|---|---|
| `payment` | The same amount in every period; 0 when there is none. May be left out |
| `value_now` | The amount on the first day; 0 when there is none. May be left out |
| `value_later` | The amount at the end of the last period; 0 when there is none. May be left out |
| `percent_period` | The rate in percent for one period and not for a year: 1 for a loan at 12% a year that is paid every month. May be left out |
| `count` | The number of periods, a whole number, 5200 at most. May be left out |
| `when` | Where in its period a payment is made; the first day is the start of the first period. `end` (at the end of each period, so the first payment comes one period after the first day), `beginning` (at the start of each period, so the first payment is made on the first day); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance time_value --value_now 100000 --value_later 0 --percent_period 1 --count 12
```

```
Payment at 1% a period, 12 periods, payments at the end of each period

  rate per period   1 / 100                                                          = 0.01
  growth            (1 + 0.01)^12                                                    = 1.12682503013197
  payment           -(1,00,000 x 1.12682503013197) / ((1.12682503013197 - 1) / 0.01) = -8,884.8789
  rounded           to 2 places, half away from 0                                    = -8,884.88
                    below 0, so it is money that you pay
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#time_value?value_now=100000&value_later=0&percent_period=1&count=12)

## rate_of_payments

**Which rate is behind the payments of a loan or of a saving plan?** It gives the rate in percent for one period, up to 15 decimals; no value when several rates fit or none does, and a refusal when every rate fits, because the amounts cancel each other. The working also has the rate for a year in two ways: the rate of a period times the number of periods in a year, and with interest on interest. Also known as `rate`.

| Input | |
|---|---|
| `amount` | For a loan: what is paid out on the first day. For saving: what is put in on the first day, or 0 |
| `payment` | What is paid in every period. An amount below 0 goes the other way: for saving it is taken out |
| `count` | The number of payments, 5200 at most |
| `what` | Which way the money goes. `loan` (you get the amount, and then you pay the payments and the last sum), `saving` (you pay the amount and the payments, and at the end you get the last sum) |
| `last` | For a loan: a sum that is still to be paid at the end of the last period. For saving: what is there at the end of the last period. Left out: `0` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made; the first day is the start of the first period. `end` (at the end of each period, so the first payment comes one period after the first day), `beginning` (at the start of each period, so the first payment is made on the first day); left out: `end` |

```sh
blood-finance rate_of_payments --amount 100000 --payment 8884.88 --count 12 --what loan
```

```
Rate of a loan of 1,00,000, 12 payments of 8,884.88, one at the end of each month

  changes of sign             from money out to money in, or back, over 12 periods                 = 1
                              with one there is exactly one rate above -100%
  rate                        the amounts are worth 0 together                                     = 1.00000202%
  check                       1,00,000 - 8,884.88/1.01^1 - 8,884.88/1.01^2 - 8,884.88/1.01^3 + ... = 0.00
  rate a year                 1.000002016788125 x 12                                               = 12.0000242%
  with interest on interest   ((1 + 1.000002016788125 / 100)^12 - 1) x 100                         = 12.68253001%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rate_of_payments?amount=100000&payment=8884.88&count=12&what=loan)

## time_to_reach

**How long does it take until an amount has grown to a goal?** It gives the number of years with a part of a year: ln(goal / amount) / ln(1 + percent / 100), up to 15 decimals. The working also has the first whole year in which the goal is reached. Also known as `pduration`.

| Input | |
|---|---|
| `amount` | The amount today, above 0 |
| `goal` | The amount that it should become, above 0; below the amount when the rate is below 0 |
| `percent` | The growth in percent a year, with interest on interest once a year. Give the rate of another period, and the answer counts those periods |

```sh
blood-finance time_to_reach --amount 100000 --goal 200000 --percent 8
```

```
Time until 1,00,000 has become 2,00,000, at 8% a year

  years         ln(2,00,000 / 1,00,000) / ln(1.08)             = 9.006468342001
  whole years   the first end of a year at which it is reached = 10
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#time_to_reach?amount=100000&goal=200000&percent=8)

## growth_by_rates

**What does an amount grow to when every year has its own rate?** It gives the amount at the end, rounded once. The working also has the one rate that would give the same in every year. Also known as `fvschedule`.

| Input | |
|---|---|
| `amount` | The amount at the start |
| `rates` | The rate of each year in percent, in order, each one above -100; 5200 at most |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance growth_by_rates --amount 100000 --rates '8 7.5 -2 6'
```

```
1,00,000 over 4 years, each with its own rate

  growth                     1.08 x 1.075 x 0.98 x 1.06  = 1.2060468
  amount at the end          1,00,000 x 1.2060468        = 1,20,604.68
  rounded                    to 2 places, half up        = 1,20,604.68
  the same rate every year   (1.2060468^(1/4) - 1) x 100 = 4.79511538%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#growth_by_rates?amount=100000&rates=8%207.5%20-2%206)

## discount_rate_of

**What is a rate worth when the interest is taken off in advance, and the other way round?** It gives the other rate in percent for the same time, up to 15 decimals. Interest i is paid at the end on what was received, and a discount d is taken off at the start from what is paid back: d = i / (1 + i) and i = d / (1 - d).

| Input | |
|---|---|
| `percent` | The rate that is known, in percent, for the whole time of the loan |
| `known` | What this rate is. `interest` (interest at the end, and the discount rate is asked for; above -100), `discount` (taken off in advance, and the interest rate is asked for; below 100) |

```sh
blood-finance discount_rate_of --percent 10 --known interest
```

```
Discount rate that is the same as 10% interest

  growth          1 + 10 / 100 = 1.1
  discount rate   10 / 1.1     = 9.090909%
                  of 100 that is paid back at the end, this much is taken off at the start
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#discount_rate_of?percent=10&known=interest)

## interest_by_rates

**How much simple interest is there when the rate changes on the way?** It gives the interest of all parts together, rounded once at the end. It is simple interest: no interest on interest. Each part has amount x rate / 100 x its part of a year by the day rule, counted for itself.

| Input | |
|---|---|
| `amount` | The amount that earns interest |
| `rates` | Each rate in percent a year with the day from which it holds, such as 2026-01-01=8 2026-07-01=8.5; the first one must hold on the first day or before it. The day of a change has the new rate |
| `from` | The first day; it counts |
| `to` | The last day; it does not count |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance interest_by_rates --amount 100000 --rates '2026-01-01=8 2026-07-01=8.5' --from 2026-04-01 --to 2026-10-01 --rule act365
```

```
Simple interest on 1,00,000 from 2026-04-01 to 2026-10-01 with changing rates, actual/365

  from 2026-04-01 to 2026-07-01   1,00,000 x 8 / 100 x 91 / 365           = 1,994.520547945205
                                  91 days at 8%
  from 2026-07-01 to 2026-10-01   1,00,000 x 8.5 / 100 x 92 / 365         = 2,142.465753424658
                                  92 days at 8.5%
  interest                        1,994.520547945205 + 2,142.465753424658 = 4,136.9863
  rounded                         to 2 places, half up                    = 4,136.99
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#interest_by_rates?amount=100000&rates=2026-01-01%3D8%202026-07-01%3D8.5&from=2026-04-01&to=2026-10-01&rule=act365)

## annuity

**What are equal payments in every period worth today?** It gives the value on the first day, rounded once; the working also says what the payments are worth at the end of the last period, unless that has more than 19 digits before the point.

| Input | |
|---|---|
| `payment` | What is paid in every period, above 0 |
| `percent` | The rate in percent a year |
| `count` | The number of payments, 5200 at most |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `wait` | How many whole periods pass before the first period of the payments begins; 0 for none. Left out: `0` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made; the first day is the start of the first period. `end` (at the end of each period, so the first payment comes one period after the first day), `beginning` (at the start of each period, so the first payment is made on the first day); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance annuity --payment 10000 --percent 8 --count 120 --split divided
```

```
Worth of payments of 10,000, 120 payments, one at the end of each month, at 8% a year

  rate per month           8 / 1,200                                       = 0.0066666667
  growth                   (1 + 8/1,200)^120                               = 2.21964023454473
  worth on the first day   10,000 x (1 - 1 / 2.21964023454473) / (8/1,200) = 8,24,214.8089
  rounded                  to 2 places, half up                            = 8,24,214.81
  paid in all              10,000 x 120                                    = 12,00,000
  worth at the end         10,000 x (2.21964023454473 - 1) / (8/1,200)     = 18,29,460.3518
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#annuity?payment=10000&percent=8&count=120&split=divided)

## perpetuity

**What are payments that never end worth today?** It gives the value on the first day, rounded once: payment / (i - r) with the rate i and the rise r for one period, and with when=beginning that times 1 + i. The rate must be above the rise.

| Input | |
|---|---|
| `payment` | The first payment, above 0 |
| `percent` | The rate in percent a year |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `rise_percent` | By how much each payment is larger than the one before it, in percent for one period; 0 when all are equal. Left out: `0` |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made; the first day is the start of the first period. `end` (at the end of each period, so the first payment comes one period after the first day), `beginning` (at the start of each period, so the first payment is made on the first day); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance perpetuity --payment 5000 --percent 8 --split divided --every year
```

```
Worth of a payment of 5,000 at the end of each year for ever, at 8% a year

  rate per year            8 / 100              = 0.08
  worth on the first day   5,000 / 0.08         = 62,500
  rounded                  to 2 places, half up = 62,500.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#perpetuity?payment=5000&percent=8&split=divided&every=year)

## growing_annuity

**What are payments worth today when each one is larger by a percentage?** It gives the value on the first day, rounded once; the working also says what the payments are worth at the end of the last period, unless that has more than 19 digits before the point. Each payment is the one before it x (1 + rise_percent / 100), and none of them is rounded. rising_savings has payments that rise once a year.

| Input | |
|---|---|
| `payment` | The first payment, above 0 |
| `percent` | The rate in percent a year |
| `rise_percent` | By how much each payment is larger than the one before it, in percent; below 0 when they get smaller |
| `count` | The number of payments, 5200 at most |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made; the first day is the start of the first period. `end` (at the end of each period, so the first payment comes one period after the first day), `beginning` (at the start of each period, so the first payment is made on the first day); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance growing_annuity --payment 100000 --percent 8 --rise_percent 5 --count 20 --split divided --every year
```

```
Worth of payments that begin with 1,00,000, each one 5% larger, 20 payments, one at the end of each year, at 8% a year

  rate per year            8 / 100                                                 = 0.08
  last payment             1,00,000 x 1.05^19                                      = 2,52,695.019538
  worth on the first day   1,00,000 x (1 - (1.05 / (1 + 0.08))^20) / (0.08 - 0.05) = 14,35,799.1122
  rounded                  to 2 places, half up                                    = 14,35,799.11
  worth at the end         1,00,000 x ((1 + 0.08)^20 - 1.05^20) / (0.08 - 0.05)    = 66,92,198.129
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#growing_annuity?payment=100000&percent=8&rise_percent=5&count=20&split=divided&every=year)

## stepped_annuity

**What are payments worth today when each one is larger or smaller by a fixed amount?** It gives the value on the first day, rounded once; the working also says what the payments are worth at the end of the last period, unless that has more than 19 digits before the point. No payment may fall below 0.

| Input | |
|---|---|
| `payment` | The first payment, not below 0 |
| `percent` | The rate in percent a year |
| `step` | What each payment has more than the one before it; below 0 when they get smaller |
| `count` | The number of payments, 5200 at most |
| `split` | How a yearly rate becomes a rate for one period; the two ways give different results. `divided` (the yearly rate divided by the number of periods, so 12% a year is 1% a month), `root` (the rate that gives exactly the yearly rate after a year of interest on interest) |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made; the first day is the start of the first period. `end` (at the end of each period, so the first payment comes one period after the first day), `beginning` (at the start of each period, so the first payment is made on the first day); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stepped_annuity --payment 10000 --percent 8 --step 1000 --count 10 --split divided --every year
```

```
Worth of payments that begin with 10,000, each one 1,000 larger, 10 payments, one at the end of each year, at 8% a year

  rate per year            8 / 100              = 0.08
  last payment             10,000 + 1,000 x 9   = 19,000
  worth on the first day   10,000 x (1 - 1 / (1 + 0.08)^10) / 0.08 + 1,000 x ((1 - 1 / (1 + 0.08)^10) / 0.08 - 10 / (1 + 0.08)^10) / 0.08
                                                = 93,077.6455
  rounded                  to 2 places, half up = 93,077.65
  worth at the end         10,000 x ((1 + 0.08)^10 - 1) / 0.08 + 1,000 x (((1 + 0.08)^10 - 1) / 0.08 - 10) / 0.08
                                                = 2,00,947.6555
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stepped_annuity?payment=10000&percent=8&step=1000&count=10&split=divided&every=year)

## continuous_annuity

**What is money worth today that comes in evenly all the time?** It gives the value on the first day, rounded once: payment x (1 - e^(-c x years)) / c with the continuous rate c, and payment x years at a rate of 0; the working also says what the money is worth at the end.

| Input | |
|---|---|
| `payment` | How much comes in during a whole year, above 0 |
| `percent` | The rate in percent a year |
| `years` | The number of years, also with a part such as 2.5; 200 at most |
| `rate` | What the rate is; the two give different results. `yearly` (money grows by this much in a year, so c = ln(1 + percent / 100)), `continuous` (it is the continuous rate itself, so c = percent / 100) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance continuous_annuity --payment 100000 --percent 8 --years 10 --rate yearly
```

```
Worth of 1,00,000 a year that comes in evenly for 10 years, at 8% a year

  continuous rate          ln(1 + 8 / 100)                                                            = 0.07696104113612832498
  worth on the first day   1,00,000 x (1 - e^(-0.07696104113612832498 x 10)) / 0.07696104113612832498 = 6,97,504.2229
  rounded                  to 2 places, half up                                                       = 6,97,504.22
  paid in all              1,00,000 x 10                                                              = 10,00,000
  worth at the end         1,00,000 x (e^(0.07696104113612832498 x 10) - 1) / 0.07696104113612832498  = 15,05,859.3025
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#continuous_annuity?payment=100000&percent=8&years=10&rate=yearly)

## annuity_often

**What are payments worth when they are made more often than interest is added, such as every month with interest every quarter?** It gives the value on the day that at asks for, rounded once.

| Input | |
|---|---|
| `payment` | What is paid in every period, above 0 |
| `percent` | The stated rate in percent a year; divided by the number of times that interest is added in a year it is the rate j of one interest period |
| `count` | The number of payments, 5200 at most |
| `added` | How often interest is added. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year) |
| `between` | What a payment earns until interest is added the next time. `compound` (a payment period that is the part t of an interest period has the growth (1 + j)^t; payments can also come less often than interest), `simple` (simple interest, so a payment that waits for the part t of an interest period has grown to 1 + j x t when interest is added; every interest period must hold a whole number of payments, and the payments must fill whole interest periods) |
| `at` | On which day the payments are valued. `start` (on the first day, so what they are worth today), `end` (at the end of the last payment period, so what they have grown to) |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made; the first day is the start of the first period. `end` (at the end of each period, so the first payment comes one period after the first day), `beginning` (at the start of each period, so the first payment is made on the first day); left out: `end` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance annuity_often --payment 5000 --percent 8 --count 60 --added quarter --between compound --at end
```

```
Payments of 5,000, 60 payments, one at the end of each month, at 8% a year, with interest added every quarter, valued at the end

  rate per quarter   8 / 400                                               = 0.02
  rate per payment   (1 + 0.02)^(1/3) - 1                                  = 0.006622709560112934
                     the rate for one month that grows as fast, with interest on interest
  growth             (1 + 0.006622709560112934)^60                         = 1.48594739597835
  worth at the end   5,000 x (1.48594739597835 - 1) / 0.006622709560112934 = 3,66,879.5918
  rounded            to 2 places, half up                                  = 3,66,879.59
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#annuity_often?payment=5000&percent=8&count=60&added=quarter&between=compound&at=end)

## equation_of_value

**Which one payment settles several debts that are due at different times?** It gives the missing payment, rounded once: all that is owed less all that is paid, each amount brought to the period settle_at with interest on interest, forward or back. Below 0 more is paid than owed, and that much comes back.

| Input | |
|---|---|
| `owed` | What is owed, each amount with its time |
| in each row: `period` | After how many whole periods, 0 for today, 5200 at most |
| in each row: `amount` | The amount, not below 0 |
| `percent_period` | The rate in percent for one period |
| `settle_at` | After how many whole periods the missing payment is made; 0 for today, 5200 at most |
| `paid` | Other payments that are agreed already, each with its time. May be left out |
| in each row: `period` | After how many whole periods, 0 for today, 5200 at most |
| in each row: `amount` | The amount, not below 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance equation_of_value --owed '0=10000;4=20000' --percent_period 2 --settle_at 2 --paid 1=5000
```

```
Payment after 2 periods that settles 2 debts, at 2% a period

  owed after 0      10,000 x 1.02^2                      = 10,404
  owed after 4      20,000 / 1.02^2                      = 19,223.375624759708
  paid after 1      5,000 x 1.02^1                       = 5,100
  missing payment   10,404 + 19,223.375624759708 - 5,100 = 24,527.3756
  rounded           to 2 places, half up                 = 24,527.38
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#equation_of_value?owed=0%3D10000%3B4%3D20000&percent_period=2&settle_at=2&paid=1%3D5000)

## value_at

**What are amounts on different dates worth on any day that I choose?** It gives the value on that day, rounded once: each amount x (1 + percent / 100)^(days / 365), with the days from its own date to that day, which are below 0 for amounts that come later. All amounts count, those before the day and those after it.

| Input | |
|---|---|
| `percent` | The rate in percent a year, above -100 |
| `flows` | Each date with its amount; money that goes the other way is below 0 |
| `on` | The day on which everything is valued |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance value_at --percent 8 --flows '2026-01-01=100000 2028-01-01=100000' --on 2027-01-01
```

```
Value on 2027-01-01 of 2 amounts, at 8% a year

  2026-01-01   1,00,000 x 1.08^(365/365) = 1,08,000
  2028-01-01   1,00,000 / 1.08^(365/365) = 92,592.592593
  sum          all 2 together            = 2,00,592.592593
  rounded      to 2 places, half up      = 2,00,592.59
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#value_at?percent=8&flows=2026-01-01%3D100000%202028-01-01%3D100000&on=2027-01-01)
