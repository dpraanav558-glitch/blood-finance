# Interest and days

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## simple_interest

**How much simple interest is there between two dates?** It gives the interest.

| Input | |
|---|---|
| `amount` | The amount that earns interest |
| `percent` | The interest rate in percent a year, such as 9 |
| `from` | The first day; it counts |
| `to` | The last day; it does not count |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance simple_interest --amount 100000 --percent 8 --from 2026-01-01 --to 2026-07-01 --rule act365
```

```
Simple interest on 1,00,000 at 8% a year, actual/365

  days       2026-01-01 to 2026-07-01       = 181
             actual/365; the last day does not count
  interest   1,00,000 x 8 / 100 x 181 / 365 = 3,967.1233
  rounded    to 2 places, half up           = 3,967.12
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#simple_interest?amount=100000&percent=8&from=2026-01-01&to=2026-07-01&rule=act365)

## compound_interest

**What does an amount grow to with interest on interest?** It gives the amount at the end.

| Input | |
|---|---|
| `amount` | The amount at the start |
| `percent` | The interest rate in percent a year, such as 9 |
| `times_a_year` | How many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly |
| `periods` | For how many of these periods |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance compound_interest --amount 100000 --percent 8 --times_a_year 4 --periods 20
```

```
1,00,000 at 8% a year, interest added 4 times a year, 20 periods

  rate per period   8 / 400                = 0.02
  growth            (1 + 0.02)^20          = 1.485947396
  amount            1,00,000 x 1.485947396 = 1,48,594.7396
  rounded           to 2 places, half up   = 1,48,594.74
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#compound_interest?amount=100000&percent=8&times_a_year=4&periods=20)

## effective

**What is the real yearly rate behind a stated rate?** It gives the effective yearly rate in percent. Also known as `effect`.

| Input | |
|---|---|
| `percent` | The interest rate in percent a year, such as 9 |
| `times_a_year` | How many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly |

```sh
blood-finance effective --percent 12 --times_a_year 12
```

```
Effective rate of 12% a year, interest added 12 times a year

  rate per period    12 / 1,200                 = 0.01
  growth in a year   (1 + 0.01)^12              = 1.126825030132
  effective rate     (1.126825030132 - 1) x 100 = 12.6825030132%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#effective?percent=12&times_a_year=12)

## nominal

**Which stated yearly rate gives this real yearly rate?** It gives the nominal yearly rate in percent.

| Input | |
|---|---|
| `percent` | The effective yearly rate in percent |
| `times_a_year` | How many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly |

```sh
blood-finance nominal --percent 12.682503 --times_a_year 12
```

```
Nominal rate for 12.682503% effective, interest added 12 times a year

  growth in a year    1 + 12.682503 / 100                   = 1.12682503
  growth per period   1.12682503^(1/12)                     = 1.009999999990142701
  nominal rate        (1.009999999990142701 - 1) x 100 x 12 = 11.9999999882%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#nominal?percent=12.682503&times_a_year=12)

## days

**How many days lie between two dates, by a day rule?** It gives the number of days.

| Input | |
|---|---|
| `from` | The first day; it counts |
| `to` | The last day; it does not count |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |

```sh
blood-finance days --from 2026-01-31 --to 2026-03-31 --rule euro
```

```
From 2026-01-31 to 2026-03-31, 30E/360

  days             60
  part of a year   60 / 360
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#days?from=2026-01-31&to=2026-03-31&rule=euro)

## year_fraction

**Which part of a year lies between two dates?** It gives the part of a year, such as 0.5. Also known as `yearfrac`.

| Input | |
|---|---|
| `from` | The first day; it counts |
| `to` | The last day; it does not count |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |

```sh
blood-finance year_fraction --from 2026-01-01 --to 2026-07-01 --rule act365
```

```
Part of a year from 2026-01-01 to 2026-07-01, actual/365

  days             2026-01-01 to 2026-07-01 = 181
                   actual/365; the last day does not count
  part of a year   181 / 365                = 0.495890410959
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#year_fraction?from=2026-01-01&to=2026-07-01&rule=act365)
