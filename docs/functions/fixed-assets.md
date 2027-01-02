# Fixed assets

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## fixed_declining

**How much does an asset lose in a year with one fixed percentage that is worked out from its life?** It gives the depreciation of that period, rounded once at the end, as DB of Excel works it out. The rate is 1 - (residual / cost)^(1 / life), rounded to three decimals, half up. Period 1: cost x rate x months / 12. Each later period: (cost - all depreciation before) x rate. When months is below 12 there is a period life + 1, with the rate x (12 - months) / 12; with 12 months it is refused. The residual value is not met exactly, because the rate is rounded. Excel's order is cost, residual, life, period, months. Also known as `db`.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, from 0 to the cost |
| `life` | Its life in years, from 1 to 200 |
| `period` | For which period; 1 is the first one |
| `months` | How many months of the first year the asset was there, from 1 to 12. Left out: `12` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance fixed_declining --cost 1000000 --residual 100000 --life 6 --period 1 --months 7
```

```
Depreciation of period 1 with a fixed rate: cost 10,00,000, residual 1,00,000, 6 years

  rate           1 - (1,00,000 / 10,00,000)^(1/6) = 0.319
                 rounded to three decimals, half up
  depreciation   10,00,000 x 0.319 x 7 / 12       = 1,86,083.3333
  rounded        to 2 places, half up             = 1,86,083.33
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#fixed_declining?cost=1000000&residual=100000&life=6&period=1&months=7)

## double_declining

**How much does an asset lose in a period with the double declining method?** It gives the depreciation of that period, rounded once at the end, as DDB of Excel works it out: the smaller one of (cost - all depreciation before) x factor / life and what is still left above the residual value. A rate of factor / life above 1 counts as 1. It never changes to equal parts; variable_declining does. Also known as `ddb`.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, from 0 to the cost |
| `life` | Its life in periods, most of the time years; from 1 to 10000 |
| `period` | For which period; 1 is the first one |
| `factor` | How fast it goes, above 0: 2 is double declining, 1.5 is 150% declining. Left out: `2` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance double_declining --cost 2400 --residual 300 --life 10 --period 1
```

```
Depreciation of period 1, declining with factor 2: cost 2,400, residual 300, 10 periods

  rate                 2 / 10               = 0.2
  value at the start   2,400                = 2,400
  depreciation         2,400 x 0.2          = 480
  rounded              to 2 places, half up = 480.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#double_declining?cost=2400&residual=300&life=10&period=1)

## variable_declining

**How much does an asset lose between two times, when the declining method changes to equal parts as soon as that is more?** It gives the depreciation between start and end, rounded once at the end, as VDB of Excel works it out. Each whole period takes the larger one of: value x factor / life (never more than what is left above the residual value), and what is left above the residual value / periods left. Once equal parts are larger, they stay to the end. A part of a period takes the same part of that period's depreciation. With switch=no it stays with the declining method. Also known as `vdb`.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, from 0 to the cost |
| `life` | Its life in periods, most of the time years; from 1 to 10000 |
| `start` | From when, in periods after the purchase: 0 is the purchase, 1 the end of the first period; parts such as 0.5 are fine |
| `end` | Until when, in periods after the purchase; from start to life |
| `factor` | How fast it goes, above 0: 2 is double declining. Left out: `2` |
| `switch` | Change to equal parts when they are more; Excel asks the other way round, with no_switch. Left out: `yes` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance variable_declining --cost 2400 --residual 300 --life 120 --start 6 --end 18
```

```
Depreciation from 6 to 18, declining with factor 2: cost 2,400, residual 300, 120 periods

  rate           2 / 120                                  = 0.01666666666666667
  period 7       2,169.780537088477 x 0.01666666666666667 = 36.163008951475
  period 8       2,133.617528137003 x 0.01666666666666667 = 35.560292135617
  period 9       2,098.057236001386 x 0.01666666666666667 = 34.967620600023
  period 10      2,063.089615401363 x 0.01666666666666667 = 34.384826923356
  period 11      2,028.704788478007 x 0.01666666666666667 = 33.811746474633
  period 12      1,994.893042003373 x 0.01666666666666667 = 33.248217366723
  period 13      1,961.644824636651 x 0.01666666666666667 = 32.694080410611
  period 14      1,928.95074422604 x 0.01666666666666667  = 32.149179070434
  period 15      1,896.801565155606 x 0.01666666666666667 = 31.61335941926
  period 16      1,865.188205736346 x 0.01666666666666667 = 31.086470095606
  period 17      1,834.10173564074 x 0.01666666666666667  = 30.568362260679
  period 18      1,803.533373380061 x 0.01666666666666667 = 30.058889556334
  depreciation   36.163008951475 + 35.560292135617 + 34.967620600023 + 34.384826923356 + 33.811746474633 + 33.248217366723 + 32.694080410611 + 32.149179070434 + 31.61335941926 + 31.086470095606 + 30.568362260679 + 30.058889556334
                                                          = 396.3061
  rounded        to 2 places, half up                     = 396.31
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#variable_declining?cost=2400&residual=300&life=120&start=6&end=18)

## sum_of_years

**How much does an asset lose in a year by the sum of the years' digits?** It gives the depreciation of that period, rounded once at the end: (cost - residual) x (life - period + 1) / (1 + 2 + ... + life), as SYD of Excel. Also known as `syd`.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, from 0 to the cost |
| `life` | Its life in periods, most of the time years; from 1 to 10000 |
| `period` | For which period; 1 is the first one |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance sum_of_years --cost 30000 --residual 7500 --life 10 --period 1
```

```
Depreciation of period 1 by the sum of the digits: cost 30,000, residual 7,500, 10 periods

  sum of the digits   10 x 11 / 2                = 55
  periods left        10 - 1 + 1                 = 10
  depreciation        (30,000 - 7,500) x 10 / 55 = 4,090.9091
  rounded             to 2 places, half up       = 4,090.91
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#sum_of_years?cost=30000&residual=7500&life=10&period=1)

## units_of_production

**How much does a machine lose in value by what it makes?** It gives the depreciation of the last period in the list; the table has all periods. Each period: units x (cost - residual) / total_units, rounded, and never more than what is left above the residual value. In the period in which all units together reach total_units, the charge is all that is left; units above that cost nothing more.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, from 0 to the cost |
| `total_units` | How many units, hours or kilometres it can make in its whole life, above 0 |
| `units` | What it made in each period, in order; none below 0; 1000 periods at most |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance units_of_production --cost 100000 --residual 10000 --total_units 90000 --units '20000 25000'
```

```
Depreciation by units: cost 100000, residual 10000, 90000 units in its life

Periods

  period   units  value at the start  depreciation  value at the end
       1  20,000         1,00,000.00     20,000.00         80,000.00
       2  25,000           80,000.00     25,000.00         55,000.00

Depreciation by units: cost 1,00,000, residual 10,000, 90,000 units in its life

  period 1   20,000 x (1,00,000 - 10,000) / 90,000 = 20,000.00
  period 2   25,000 x (1,00,000 - 10,000) / 90,000 = 25,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#units_of_production?cost=100000&residual=10000&total_units=90000&units=20000%2025000)

## french_linear

**How much does an asset lose in a year by the French straight-line method (AMORLINC)?** It gives the depreciation of that period, rounded once at the end. Period 0 is the one in which the asset was bought: cost x percent / 100 x the part of a year from bought to first_end. Each later period: cost x percent / 100, as long as all charges together are not more than cost - residual; the last one takes the rest, and after it there is 0. If period 0 alone is more than cost - residual, it is not cut, as in Excel. The rule actact is that of ISDA: days of a leap year over 366 and all others over 365. Basis 1 of Excel can count differently when the first period crosses a new year. Excel's order is cost, bought, first_end, residual, period, rate, basis. Also known as `amorlinc`.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, from 0 to the cost |
| `percent` | The depreciation in percent of the cost a year, above 0 and at most 100 |
| `bought` | The day on which it was bought |
| `first_end` | The last day of the first accounting period, on or after bought and at most a year after it |
| `period` | For which period: 0 is the one in which it was bought, 1 the next one |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance french_linear --cost 2400 --residual 300 --percent 15 --bought 2008-08-19 --first_end 2008-12-31 --period 1 --rule actact
```

```
French straight-line depreciation of period 1: cost 2,400, residual 300, 15% a year

  part of a year   134 / 366                            = 0.366120218579235
                   2008-08-19 to 2008-12-31, actual/actual ISDA; the last day does not count
  period 0         2,400 x 15 / 100 x 0.366120218579235 = 131.803278688525
  a whole year     2,400 x 15 / 100                     = 360
  depreciation     360                                  = 360
  rounded          to 2 places, half up                 = 360.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#french_linear?cost=2400&residual=300&percent=15&bought=2008-08-19&first_end=2008-12-31&period=1&rule=actact)

## french_declining

**How much does an asset lose in a year by the French declining method (AMORDEGRC)?** It gives the depreciation of that period in whole units. The life is 100 / percent years, and it decides how much faster it goes: 3 to 4 years 1.5 times, 5 to 6 years 2 times, more than 6 years 2.5 times. Other lives (below 3, or between 4 and 5) are refused, as Microsoft describes it. The rate is percent x that coefficient. Period 0: cost x rate x the part of a year from bought to first_end. Each later period: what is left x rate. Every charge is rounded half up to a whole unit before the next one. The first period after period 0 whose charge would bring the value below the residual value takes half of what is left instead, and after it there is 0. That end follows OpenOffice and LibreOffice; Excel may end in another way. The rule actact is that of ISDA: days of a leap year over 366 and all others over 365. Basis 1 of Excel can count differently when the first period crosses a new year. Excel's order is cost, bought, first_end, residual, period, rate, basis. Also known as `amordegrc`.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, from 0 to the cost |
| `percent` | The straight depreciation in percent of the cost a year, such as 15; it gives the life |
| `bought` | The day on which it was bought |
| `first_end` | The last day of the first accounting period, on or after bought and at most a year after it |
| `period` | For which period: 0 is the one in which it was bought, 1 the next one; 1000 at most |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |

```sh
blood-finance french_declining --cost 2400 --residual 300 --percent 15 --bought 2008-08-19 --first_end 2008-12-31 --period 1 --rule actact
```

```
French declining depreciation of period 1: cost 2,400, residual 300, 15% a year

  rate             15 x 2.5                               = 37.5%
                   for a life of 100 / 15 = 6.67 years
  part of a year   134 / 366                              = 0.366120218579235
                   2008-08-19 to 2008-12-31, actual/actual ISDA; the last day does not count
  period 0         2,400 x 37.5 / 100 x 0.366120218579235 = 330
                   every charge is a whole number, half up
  period 1         2,070 x 37.5 / 100                     = 776
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#french_declining?cost=2400&residual=300&percent=15&bought=2008-08-19&first_end=2008-12-31&period=1&rule=actact)

## part_year_depreciation

**How much depreciation belongs to a year in which the asset was there only for a part?** It gives the part of the yearly charge, rounded once at the end, and never more than the whole charge. What counts as the part is chosen with by.

| Input | |
|---|---|
| `yearly` | The depreciation for a whole year, not below 0 |
| `from` | The first day in this year on which the asset was there |
| `to` | The last day in this year on which it was there; this day counts too. At most a year after from |
| `by` | How a part of a year is counted. `days` (the days from from to to, both counted, over year_days, and never more than 1), `months` (every month of the calendar in which it was there at all counts as a whole one, over 12), `nearest` (whole months over 12. The month of from counts as 1 when from is on day 1 to 15, and as 0 from day 16 on; the month of to counts as 1 when to is on day 16 or later, and as 0 up to day 15; every month between them counts as 1. When both lie in the same month of the same year, it counts as 1 only if both conditions hold), `half-year` (always half a year's charge), `whole-year` (always the whole charge) |
| `year_days` | For by=days: the days of a year, from 360 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance part_year_depreciation --yearly 36500 --from 2026-10-01 --to 2027-03-31 --by days
```

```
Depreciation from 2026-10-01 to 2027-03-31, with 36,500 for a whole year

  days           2026-10-01 to 2027-03-31 = 182
                 both days count
  depreciation   36,500 x 182 / 365       = 18,200
  rounded        to 2 places, half up     = 18,200.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#part_year_depreciation?yearly=36500&from=2026-10-01&to=2027-03-31&by=days)

## asset_components

**How is an asset written off when its parts have different lives (IAS 16)?** It gives the depreciation of all parts together in that year. Each part is written off in equal yearly parts over its own life: (cost - residual) / life, rounded. The last year of a part takes what is left, and after it there is nothing more. The table has each part with its value at the end of the year.

| Input | |
|---|---|
| `parts` | The parts of the asset; 200 at most |
| in each row: `name` | What it is |
| in each row: `cost` | Its cost, above 0 |
| in each row: `residual` | What it is still worth at the end, from 0 to its cost |
| in each row: `life` | Its life in years, from 1 to 200 |
| `year` | For which year; 1 is the first one. Left out: `1` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance asset_components --parts 'Body=6000000=600000=20;Engines=3000000=0=10;Cabin=1000000=0=5'
```

```
Depreciation of year 1 of an asset with 3 parts

Parts

  part               cost  residual value  life  depreciation  value at the end
  Body       60,00,000.00     6,00,000.00    20   2,70,000.00      57,30,000.00
  Engines    30,00,000.00            0.00    10   3,00,000.00      27,00,000.00
  Cabin      10,00,000.00            0.00     5   2,00,000.00       8,00,000.00

  total    1,00,00,000.00     6,00,000.00         7,70,000.00      92,30,000.00

Depreciation of year 1 of an asset with 3 parts

  Body           (60,00,000 - 6,00,000) / 20    = 2,70,000.00
  Engines        (30,00,000 - 0) / 10           = 3,00,000.00
  Cabin          (10,00,000 - 0) / 5            = 2,00,000.00
  depreciation   2,70,000 + 3,00,000 + 2,00,000 = 7,70,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#asset_components?parts=Body%3D6000000%3D600000%3D20%3BEngines%3D3000000%3D0%3D10%3BCabin%3D1000000%3D0%3D5)

## capitalised_interest

**How much interest belongs to the cost of something that is being built (IAS 23)?** It gives the interest that becomes a part of the cost. A loan taken only for this pays for the first spending, up to special_loan; its real interest counts in full (special_interest). What is spent above that is paid from general loans: each such amount x percent / 100 x days from its date to to / year_days. The general part is rounded once, after adding, and it is never more than most. Days are real days, and the last one does not count. Spending on to or later is refused.

| Input | |
|---|---|
| `spending` | What was paid for the building, with dates; each above 0; 1000 at most. They are taken in the order of their dates |
| `percent` | The average rate of the general loans in percent a year, not below 0 |
| `to` | The day on which it is ready, or the last day of the year |
| `special_loan` | The amount of a loan taken only for this. Left out: `0` |
| `special_interest` | The interest of that loan for the time, less what was earned on the part not spent yet. Left out: `0` |
| `most` | The interest really paid on the general loans in this time. May be left out |
| `year_days` | The days of a year, from 360 to 366. Left out: `365` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance capitalised_interest --spending '2026-04-01=1000000 2026-10-01=2000000' --percent 10 --to 2027-03-31
```

```
Interest inside the cost until 2027-03-31, at 10% a year

Spending

  date               spent  from the special loan  from general loans  days  amount x days
  2026-04-01  10,00,000.00                   0.00        10,00,000.00   364   36,40,00,000
  2026-10-01  20,00,000.00                   0.00        20,00,000.00   181   36,20,00,000

  total       30,00,000.00                   0.00        30,00,000.00         72,60,00,000

Interest inside the cost until 2027-03-31, at 10% a year

  amounts x days              10,00,000 x 364 + 20,00,000 x 181 = 72,60,00,000
                              only what the special loan did not pay for; the last day does not count
  interest on general loans   72,60,00,000 x 10 / 100 / 365     = 1,98,904.11
  interest in the cost        1,98,904.11 + 0                   = 1,98,904.11
  cost with interest          30,00,000 + 1,98,904.11           = 31,98,904.11
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#capitalised_interest?spending=2026-04-01%3D1000000%202026-10-01%3D2000000&percent=10&to=2027-03-31)

## changed_estimate

**What is the depreciation after the life or the residual value of an asset was estimated anew?** It gives the new depreciation a year in equal parts: (book value - new residual value) / years left, rounded. The book value is the cost less the old yearly charge, (cost - residual) / life rounded, for each year that has passed. The years before are not changed (IAS 8). If the new residual value is not below the book value, the charge is 0.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, from 0 to the cost |
| `life` | The life in years that was used until now, from 1 to 200 |
| `after` | How many whole years have passed; less than life |
| `years_left` | How many years are left from now, by the new estimate; from 1 to 200 |
| `new_residual` | The new residual value; left out, it stays as it was. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance changed_estimate --cost 100000 --residual 10000 --life 10 --after 4 --years_left 8
```

```
New depreciation after 4 years, with 8 years left

  depreciation a year until now   (1,00,000 - 10,000) / 10 = 9,000.00
  value in the books              1,00,000 - 4 x 9,000     = 64,000
  new depreciation a year         (64,000 - 10,000) / 8    = 6,750.00
                                  the years before stay as they are
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#changed_estimate?cost=100000&residual=10000&life=10&after=4&years_left=8)

## asset_improvement

**Does money spent on an asset count as a cost of the year, or does it add to the asset?** It gives the value of the asset in the books after it. With adds=yes: book value + spent - the book value of a part that was replaced; that part is a loss of the year. With adds=no: the book value stays, and the money is a cost of the year. The working also has the cost of the year and the new depreciation a year: (new value - residual) / years_left, rounded, and 0 when nothing is left above the residual value.

| Input | |
|---|---|
| `book_value` | What the asset stands for in the books before it, not below 0 |
| `spent` | The money spent, above 0 |
| `adds` | Yes: it is a new part, or it brings more use than before (IAS 16). no: it only keeps the asset running |
| `years_left` | How many years it will still be used after this, from 1 to 200 |
| `replaced` | Only with adds=yes: the book value of the old part that was taken out, at most book_value. Left out: `0` |
| `residual` | What it is still worth at the end. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance asset_improvement --book_value 500000 --spent 200000 --adds yes --years_left 10 --replaced 50000
```

```
2,00,000 spent on an asset with a book value of 5,00,000

  cost of the year          50,000                                  = 50,000
                            the old part is gone
  new depreciation a year   (5,00,000 + 2,00,000 - 50,000 - 0) / 10 = 65,000.00
  value in the books        5,00,000 + 2,00,000 - 50,000            = 6,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#asset_improvement?book_value=500000&spent=200000&adds=yes&years_left=10&replaced=50000)

## asset_sale

**What is the gain or the loss when an asset is sold?** It gives the gain, or a loss below 0: price - costs - (cost - depreciation). Nothing is rounded. A surplus from an earlier revaluation does not pass through the profit; it moves to retained earnings (IAS 16), and it is a line of its own.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `depreciation` | All depreciation and impairment until the day of the sale, from 0 to the cost |
| `price` | What the buyer pays, not below 0; 0 when it is thrown away |
| `costs` | The costs of selling. Left out: `0` |
| `surplus` | The revaluation surplus of this asset in equity. Left out: `0` |

```sh
blood-finance asset_sale --cost 500000 --depreciation 320000 --price 210000 --costs 5000
```

```
Sale of an asset for 2,10,000

  value in the books   5,00,000 - 3,20,000 = 1,80,000
  the sale brings      2,10,000 - 5,000    = 2,05,000
  gain                 2,05,000 - 1,80,000 = 25,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#asset_sale?cost=500000&depreciation=320000&price=210000&costs=5000)

## government_grant

**How does a grant from the state for an asset stand in the books (IAS 20)?** It gives what the asset costs the profit of that year: depreciation less grant income. Equal yearly parts over the life; each of the two is rounded, and the last year takes what is left. With way=income the asset is written off from its whole cost, and the grant is income in equal parts; with way=cost the grant is taken off the cost first. Both give the same, apart from rounding. The working also has the asset and the grant not yet used at the end of the year.

| Input | |
|---|---|
| `grant` | The grant, above 0 and at most cost - residual |
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, from 0 to the cost |
| `life` | Its life in years, from 1 to 200 |
| `way` | Where the grant stands. `income` (as income of later years), `cost` (taken off the cost of the asset) |
| `year` | For which year, from 1 to life. Left out: `1` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance government_grant --grant 300000 --cost 1000000 --residual 0 --life 10 --way income
```

```
Grant of 3,00,000 for an asset of 10,00,000, year 1 of 10

  asset at the end        10,00,000 less the depreciation until year 1 = 9,00,000.00
  grant not yet used      3,00,000 less the income until year 1        = 2,70,000.00
                          it stands among the debts as income of later years
  depreciation            (10,00,000 - 0) / 10                         = 1,00,000.00
  income from the grant   (3,00,000 - 0) / 10                          = 30,000.00
  cost of the year        1,00,000.00 - 30,000.00                      = 70,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#government_grant?grant=300000&cost=1000000&residual=0&life=10&way=income)

## two_books

**How far apart are the company's books and the tax books for one asset, and what deferred tax comes from it?** It gives the deferred tax at the end of the last year shown: a debt above 0 when the books have the higher value, an asset below 0. Books: equal yearly parts, (cost - residual) / life rounded, the last year takes the rest. Tax: tax_percent of the value left, or of the cost, rounded, never below 0. Deferred tax: (value in the books - value for tax) x tax_rate / 100, rounded. The table has each year with the change of the deferred tax.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `residual` | What it is still worth at the end of its life, in the company's books |
| `life` | Its life in years in the company's books, from 1 to 200 |
| `tax_percent` | The depreciation for tax in percent a year, above 0 and at most 100 |
| `tax_by` | Of what the tax percentage is taken. `left` (of the value that is left, a declining method), `cost` (of the cost, in equal parts) |
| `tax_rate` | The tax rate in percent, from 0 to 100 |
| `years` | How many years are shown, from 1 to 200 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance two_books --cost 100000 --residual 0 --life 5 --tax_percent 40 --tax_by left --tax_rate 25 --years 3
```

```
Two books for an asset of 100000, after 3 years

Years

  year  depreciation in the books  value in the books  depreciation for tax  value for tax  difference  deferred tax     change
     1                  20,000.00           80,000.00             40,000.00      60,000.00   20,000.00      5,000.00   5,000.00
     2                  20,000.00           60,000.00             24,000.00      36,000.00   24,000.00      6,000.00   1,000.00
     3                  20,000.00           40,000.00             14,400.00      21,600.00   18,400.00      4,600.00  -1,400.00

Two books for an asset of 1,00,000, after 3 years

  value in the books   1,00,000 less the depreciation of 3 years = 40,000.00
  value for tax        1,00,000 less 40% a year of what is left  = 21,600.00
  difference           40,000.00 - 21,600.00                     = 18,400.00
  deferred tax         18,400 x 25 / 100                         = 4,600.00
                       a debt: less tax was paid until now than the books say
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#two_books?cost=100000&residual=0&life=5&tax_percent=40&tax_by=left&tax_rate=25&years=3)

## revaluation

**What happens when an asset is put in the books at a new value (IAS 16)?** It gives what goes into the revaluation surplus in equity; below 0 it is taken out of it. A rise is first income, as far as it makes good an earlier loss of this asset in the profit, and the rest is surplus. A fall first uses up the surplus of this asset, and the rest is a loss of the year. The working has the part in the profit, the new surplus, and the new cost and depreciation in the books. Without any tax. Only the new cost of way=gross is rounded.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `depreciation` | All depreciation until now, from 0 to below the cost |
| `new_value` | The new value, not below 0 |
| `surplus_before` | The surplus of this asset in equity before. Left out: `0` |
| `loss_before` | Earlier losses of value of this asset that went into the profit and were not made good yet. Left out: `0` |
| `way` | How cost and depreciation are written after it. `net` (the depreciation is taken off, and the cost becomes the new value), `gross` (both grow in the same ratio as the book value); left out: `net` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance revaluation --cost 1000000 --depreciation 400000 --new_value 750000
```

```
Revaluation to 7,50,000

  value in the books   10,00,000 - 4,00,000              = 6,00,000
  change               7,50,000 - 6,00,000               = 1,50,000
  into the profit      the smaller one of 0 and 1,50,000 = 0
  new cost             7,50,000                          = 7,50,000
  new depreciation     0                                 = 0
  surplus after it     0 + 1,50,000                      = 1,50,000
  into equity          1,50,000 - 0                      = 1,50,000
                       without tax; deferred_tax works it out
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#revaluation?cost=1000000&depreciation=400000&new_value=750000)

## impairment

**How much must be written off when an asset is worth less than it stands for in the books (IAS 36)?** It gives the loss, above 0. What can be got back is the higher one of fair_value and value_in_use, or the only one given. The loss is book_value less that, and 0 when the book value is not higher. It first uses up a revaluation surplus of this asset; the rest goes into the profit. When more can be got back than stands in the books and without_loss is given, an earlier loss is made good: then the value is below 0, and the asset rises at most to without_loss. That is not for goodwill. Nothing is rounded.

| Input | |
|---|---|
| `book_value` | What the asset stands for in the books, not below 0 |
| `fair_value` | What a sale would bring, less the costs of selling. May be left out |
| `value_in_use` | What its use will bring, discounted to today; npv works it out. May be left out |
| `surplus` | The revaluation surplus of this asset in equity. Left out: `0` |
| `without_loss` | Only after an earlier loss: what it would stand for today if that loss had never been booked. May be left out |

```sh
blood-finance impairment --book_value 800000 --fair_value 600000 --value_in_use 650000
```

```
Impairment test of an asset with a book value of 8,00,000

  what can be got back     the higher one of 6,00,000 and 6,50,000      = 6,50,000
  from the surplus         the smaller one of 0 and 8,00,000 - 6,50,000 = 0
  loss in the profit       8,00,000 - 6,50,000 - 0                      = 1,50,000
  new value in the books   6,50,000                                     = 6,50,000
  loss                     8,00,000 - 6,50,000                          = 1,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#impairment?book_value=800000&fair_value=600000&value_in_use=650000)

## impairment_of_unit

**How is a loss shared among assets that earn money only together (IAS 36)?** It gives the loss that is written off. The loss of the unit is goodwill + all book values - recoverable, and 0 when that is not above 0. It takes the goodwill first. The rest is shared in the ratio of the book values, but no asset goes below its least value; what one cannot take is shared again among the others. Each share is rounded, and the last asset that has room takes the difference. When all assets are at their least value, the rest is not written off; the working says how much that is.

| Input | |
|---|---|
| `goodwill` | The goodwill of the unit, not below 0 |
| `assets` | The other assets of the unit; 200 at most |
| in each row: `name` | What it is |
| in each row: `book_value` | Its book value, not below 0 |
| in each row: `least` | The highest of its own fair value less costs of selling, its own value in use, and 0; left out, it is 0. May be left out |
| `recoverable` | What the whole unit can bring: the higher one of a sale less its costs and its use; not below 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance impairment_of_unit --goodwill 100000 --assets 'Building=500000=450000;Machines=300000;Patent=200000' --recoverable 800000
```

```
Loss of a unit that can bring 800000

Assets

  asset           before  least value         loss        after
  Goodwill   1,00,000.00               1,00,000.00         0.00
  Building   5,00,000.00  4,50,000.00    50,000.00  4,50,000.00
  Machines   3,00,000.00         0.00    90,000.00  2,10,000.00
  Patent     2,00,000.00         0.00    60,000.00  1,40,000.00

  total     11,00,000.00               3,00,000.00  8,00,000.00

Loss of a unit that can bring 8,00,000

  value in the books     1,00,000 + 5,00,000 + 3,00,000 + 2,00,000 = 11,00,000
  loss of the unit       11,00,000 - 8,00,000                      = 3,00,000
  from goodwill          the smaller one of 1,00,000 and 3,00,000  = 1,00,000
  for the other assets   3,00,000 - 1,00,000                       = 2,00,000
  loss written off       1,00,000 + 2,00,000                       = 3,00,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#impairment_of_unit?goodwill=100000&assets=Building%3D500000%3D450000%3BMachines%3D300000%3BPatent%3D200000&recoverable=800000)

## investment_property

**What does a property that is let bring to the profit of a year (IAS 40)?** It gives the part of the profit: rent - running costs, and then with model=fair + (closing - opening - added), and with model=cost - depreciation. The depreciation is (opening + added - residual) / years_left, rounded, and never below 0.

| Input | |
|---|---|
| `model` | How the property stands in the books. `fair` (at its fair value, without depreciation; changes go into the profit), `cost` (at cost less depreciation) |
| `opening` | Its value in the books at the start of the year, not below 0 |
| `rent` | The rent of the year |
| `costs` | The running costs of the year. Left out: `0` |
| `added` | What was spent on it in the year and added to it. Left out: `0` |
| `closing` | Only for model=fair: the fair value at the end of the year. May be left out |
| `years_left` | Only for model=cost: the years left at the start of the year, this one included; from 1 to 200. May be left out |
| `residual` | Only for model=cost: what it is still worth at the end, with the land. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance investment_property --model fair --opening 10000000 --rent 600000 --costs 150000 --closing 10400000
```

```
Property that is let, at fair value

  rent less costs       6,00,000 - 1,50,000           = 4,50,000
  change of the value   1,04,00,000 - 1,00,00,000 - 0 = 4,00,000
  value at the end      1,04,00,000                   = 1,04,00,000
  part of the profit    4,50,000 + 4,00,000           = 8,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#investment_property?model=fair&opening=10000000&rent=600000&costs=150000&closing=10400000)

## held_for_sale

**At what value does an asset stand that is to be sold soon (IFRS 5)?** It gives its new value in the books: the lower one of book_value and fair_value - selling_costs. When the sale would bring more than the book value, an earlier loss can come back, at most earlier_loss. The working has the loss, or the gain below 0. From this day there is no depreciation. Nothing is rounded.

| Input | |
|---|---|
| `book_value` | What it stands for in the books now, not below 0 |
| `fair_value` | The price that can be got for it, not below 0 |
| `selling_costs` | The costs of selling, at most fair_value. Left out: `0` |
| `earlier_loss` | Losses of value booked before that may come back; on the day when it is first held for sale, 0. Left out: `0` |

```sh
blood-finance held_for_sale --book_value 500000 --fair_value 470000 --selling_costs 20000
```

```
Asset held for sale, with a book value of 5,00,000

  the sale brings          4,70,000 - 20,000                      = 4,50,000
  loss                     5,00,000 - 4,50,000                    = 50,000
  new value in the books   the lower one of 5,00,000 and 4,50,000 = 4,50,000
                           from now on there is no depreciation
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#held_for_sale?book_value=500000&fair_value=470000&selling_costs=20000)

## living_assets

**What did animals and plants gain in value in a year (IAS 41)?** It gives the gain in the profit, rounded once: value now - value at the start + taken. For each group the value at the start is count_before x price_before, and the value now is count_now x price_now. The gain from prices is count_before x (price_same - price_before); all the rest of it is from growth, births, deaths and what was taken. So animals born in the year, with a count_before of 0, get no gain from prices: all they are worth counts as growth. All prices are less the costs of selling.

| Input | |
|---|---|
| `groups` | The animals or plants in groups of the same age or kind; 200 at most |
| in each row: `name` | What it is |
| in each row: `count_before` | How many there were at the start, or how many were bought; 0 for those born in the year |
| in each row: `price_before` | The price of one at that time |
| in each row: `price_same` | The price now of one that is as it was then, so of the same age and weight |
| in each row: `count_now` | How many there are at the end |
| in each row: `price_now` | The price now of one as it is now |
| `taken` | The value of what was sold, milked or harvested in the year, on the day it was taken. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance living_assets --groups 'Cows of 2 years=10=100=105=10=120;Bought cow=1=108=111=1=120;Calf=0=0=0=1=80'
```

```
Gain of 3 groups of animals or plants

Groups

  group            value at the start  gain from prices  gain from growth  value now
  Cows of 2 years            1,000.00             50.00            150.00   1,200.00
  Bought cow                   108.00              3.00              9.00     120.00
  Calf                           0.00              0.00             80.00      80.00

  total                      1,108.00             53.00            239.00   1,400.00

Gain of 3 groups of animals or plants

  Cows of 2 years      10 x 120 - 10 x 100                                          = 200
  Bought cow           1 x 120 - 1 x 108                                            = 12
  Calf                 1 x 80 - 0 x 0                                               = 80
  value at the start   count before x price before, added                           = 1,108
  value now            count now x price now, added                                 = 1,400
  gain from prices     count before x (price now of the same - price before), added = 53
  gain from growth     239 + 0                                                      = 239
                       growth, births, deaths and what was taken
  gain                 1,400 - 1,108 + 0                                            = 292.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#living_assets?groups=Cows%20of%202%20years%3D10%3D100%3D105%3D10%3D120%3BBought%20cow%3D1%3D108%3D111%3D1%3D120%3BCalf%3D0%3D0%3D0%3D1%3D80)

## asset_pool

**How much is written off when assets of one kind are written down together in one pool or block?** It gives the allowance of the year, rounded. The pool is opening + added + added_part - sold. Assets in added_part get only part_percent of the rate, and only as far as the pool is not smaller than added_part: allowance = (pool - low) x percent / 100 + low x percent / 100 x part_percent / 100, where low is the smaller one of added_part and pool. When sold is more than all the rest, the pool is 0 and the difference is a gain. When the pool is empty of assets, there is no allowance, and what is left of it is a loss. The working has the value carried to the next year, the gain and the loss.

| Input | |
|---|---|
| `opening` | The value of the pool at the start of the year, not below 0 |
| `percent` | The rate of the pool in percent a year, from 0 to 100 |
| `added` | The cost of assets added in the year that get the whole rate. Left out: `0` |
| `added_part` | The cost of assets added so late that they get only a part of the rate. Left out: `0` |
| `part_percent` | Which part of the rate those get, in percent. Left out: `50` |
| `sold` | What the sale of assets of the pool brought in the year. Left out: `0` |
| `empty` | Is no asset left in the pool at the end of the year?. Left out: `no` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance asset_pool --opening 1000000 --percent 15 --added 200000 --added_part 100000 --sold 300000
```

```
Pool of assets with 15% a year

  pool                       10,00,000 + 2,00,000 + 1,00,000 - 3,00,000           = 10,00,000
  allowance                  9,00,000 x 15 / 100 + 1,00,000 x 15 / 100 x 50 / 100 = 1,42,500.00
  carried to the next year   10,00,000 - 1,42,500.00                              = 8,57,500
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#asset_pool?opening=1000000&percent=15&added=200000&added_part=100000&sold=300000)

## first_adoption

**What changes in equity when a company uses new accounting standards for the first time (IFRS 1)?** It gives the change of the equity on the first day, after tax. For each item: new value - old value, and the other way round for a debt. The deferred tax is the sum of these x tax_percent / 100, rounded once, and it is taken off. For an asset the new value may be its fair value on that day, its old book value, or the value as if the new standards had always been used; that is your choice here.

| Input | |
|---|---|
| `items` | Every item whose value changes; 200 at most |
| in each row: `name` | What it is |
| in each row: `kind` | What it is. `asset` (something owned), `debt` (something owed) |
| in each row: `old` | Its value by the old rules; 0 when it was not in the books |
| in each row: `new` | Its value by the new standards; 0 when it leaves the books |
| `tax_percent` | The tax rate for the deferred tax on the changes, from 0 to 100. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance first_adoption --items 'Land=asset=1000000=2500000;Pension=debt=300000=500000' --tax_percent 25
```

```
Change of equity with new standards, 2 items

Items

  item             old value     new value  change of equity
  Land          10,00,000.00  25,00,000.00      15,00,000.00
  Pension        3,00,000.00   5,00,000.00      -2,00,000.00
  deferred tax                                  -3,25,000.00

  total                                          9,75,000.00

Change of equity with new standards, 2 items

  Land               25,00,000 - 10,00,000   = 15,00,000
  Pension            3,00,000 - 5,00,000     = -2,00,000
  before tax         15,00,000 - 2,00,000    = 13,00,000
  deferred tax       13,00,000 x 25 / 100    = 3,25,000.00
  change of equity   13,00,000 - 3,25,000.00 = 9,75,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#first_adoption?items=Land%3Dasset%3D1000000%3D2500000%3BPension%3Ddebt%3D300000%3D500000&tax_percent=25)

## asset_register

**How do all assets of a company develop in a year: cost, additions, depreciation, sales and value at the end?** It gives the value of all assets at the end of the year. One table has the assets by group and one has each asset, with cost and depreciation at the start, added, taken out, and at the end; a third one has the gain or loss of each sale. The day of buying counts, and the day of the sale does not. method=line: all depreciation until a day is (cost - residual) x time since buying / whole life, rounded, and the charge of the year is the difference of two such numbers; the life ends on the same day of the calendar after that many years, and nothing is written off after it. method=declining: each year of accounts takes the value at its start x percent / 100, for the part of the year in which the asset was there, rounded, and never below the residual value; the years before are worked out in the same way. method=none: no depreciation, as for land.

| Input | |
|---|---|
| `assets` | The assets; 1000 at most. An asset that was sold before the year is left out, one bought after the year is refused |
| in each row: `name` | What it is; each name once |
| in each row: `group` | Its group, such as Machines |
| in each row: `cost` | What it cost, above 0 |
| in each row: `bought` | The day from which it is used |
| in each row: `method` | How it is written off. `line` (in equal parts over its life), `declining` (a percentage of what is left), `none` (not at all) |
| in each row: `life` | For line: its life in years, from 1 to 200. May be left out |
| in each row: `percent` | For declining: the percentage a year, above 0 and below 100. May be left out |
| in each row: `residual` | What it is still worth at the end; left out, it is 0. May be left out |
| in each row: `sold` | The day on which it was sold or thrown away; left out, it is still there. May be left out |
| in each row: `price` | What the sale brought, less its costs; left out, it is 0. May be left out |
| `from` | The first day of the year of accounts; the year has 12 months, and all earlier years began on the same day |
| `by` | How the time is counted. `days` (real days, for line out of all days of the life, for declining out of all days of that year), `months` (months; a month in which the asset was bought counts as a whole one, and the month of a sale does not count); left out: `days` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance asset_register --assets 'Land=Land=5000000=2015-04-01=none;Press=Machines=1000000=2024-04-01=line=10;Car=Vehicles=800000=2025-10-01=declining==15=0;Old press=Machines=500000=2020-04-01=line=10==0=2026-10-01=250000' --from 2026-04-01 --by months
```

```
Assets in the year from 2026-04-01

Groups

  group     cost at the start  cost added  cost taken out  cost at the end  depreciation at the start  depreciation of the year  depreciation taken out  depreciation at the end  value at the start  value at the end
  Land           50,00,000.00        0.00            0.00     50,00,000.00                       0.00                      0.00                    0.00                     0.00        50,00,000.00      50,00,000.00
  Machines       15,00,000.00        0.00     5,00,000.00     10,00,000.00                5,00,000.00               1,25,000.00             3,25,000.00              3,00,000.00        10,00,000.00       7,00,000.00
  Vehicles        8,00,000.00        0.00            0.00      8,00,000.00                  60,000.00               1,11,000.00                    0.00              1,71,000.00         7,40,000.00       6,29,000.00

  total          73,00,000.00        0.00     5,00,000.00     68,00,000.00                5,60,000.00               2,36,000.00             3,25,000.00              4,71,000.00        67,40,000.00      63,29,000.00

Assets

  asset      group     cost at the start  cost added  cost taken out  cost at the end  depreciation at the start  depreciation of the year  depreciation taken out  depreciation at the end  value at the start  value at the end
  Land       Land           50,00,000.00        0.00            0.00     50,00,000.00                       0.00                      0.00                    0.00                     0.00        50,00,000.00      50,00,000.00
  Press      Machines       10,00,000.00        0.00            0.00     10,00,000.00                2,00,000.00               1,00,000.00                    0.00              3,00,000.00         8,00,000.00       7,00,000.00
  Car        Vehicles        8,00,000.00        0.00            0.00      8,00,000.00                  60,000.00               1,11,000.00                    0.00              1,71,000.00         7,40,000.00       6,29,000.00
  Old press  Machines        5,00,000.00        0.00     5,00,000.00             0.00                3,00,000.00                 25,000.00             3,25,000.00                     0.00         2,00,000.00              0.00

  total                     73,00,000.00        0.00     5,00,000.00     68,00,000.00                5,60,000.00               2,36,000.00             3,25,000.00              4,71,000.00        67,40,000.00      63,29,000.00

Sales

  asset      day               price  value in the books       gain
  Old press  2026-10-01  2,50,000.00         1,75,000.00  75,000.00

Assets in the year from 2026-04-01

  cost at the end           73,00,000 + 0 - 5,00,000                            = 68,00,000
  depreciation at the end   5,60,000 + 2,36,000 - 3,25,000                      = 4,71,000
  gain from sales           what the sales brought less the values in the books = 75,000
  value at the end          68,00,000 - 4,71,000                                = 63,29,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#asset_register?assets=Land%3DLand%3D5000000%3D2015-04-01%3Dnone%3BPress%3DMachines%3D1000000%3D2024-04-01%3Dline%3D10%3BCar%3DVehicles%3D800000%3D2025-10-01%3Ddeclining%3D%3D15%3D0%3BOld%20press%3DMachines%3D500000%3D2020-04-01%3Dline%3D10%3D%3D0%3D2026-10-01%3D250000&from=2026-04-01&by=months)
