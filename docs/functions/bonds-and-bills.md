# Bonds and bills

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## accrued_interest

**How much interest has built up since the last coupon?** It gives the accrued interest for a face value of 100.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance accrued_interest --bond indian --maturity 2034-10-07 --coupon 6.79 --settle 2025-07-24
```

```
Accrued interest on 2025-07-24, 6.79% bond until 2034-10-07, a coupon every half-year

  days               2025-04-07 to 2025-07-24                      = 107
                     30E/360: 107 of 180 days since the last coupon; the next one of 19 coupons comes on 2025-10-07
  accrued interest   6.79 / 2 x 107 / 180                          = 2.018138888889
  check              the whole coupon of 3.395 less 73 / 180 of it = 2.018139
                     a second way to work it out: both agree to the last digit
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#accrued_interest?bond=indian&maturity=2034-10-07&coupon=6.79&settle=2025-07-24)

## bond_price

**What is a bond worth at this yield?** It gives the quoted price for a face value of 100, without accrued interest.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `percent` | The yield in percent a year |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance bond_price --bond indian --maturity 2034-10-07 --coupon 6.79 --settle 2025-07-24 --percent 6.4
```

```
Price of a 6.79% bond until 2034-10-07, a coupon every half-year, at a yield of 6.4% on 2025-07-24

  days                2025-04-07 to 2025-07-24                                          = 107
                      30E/360: 107 of 180 days since the last coupon; the next one of 19 coupons comes on 2025-10-07
  accrued interest    6.79 / 2 x 107 / 180                                              = 2.018138888889
  growth              1 + 6.4 / 200                                                     = 1.032
                      for one half-year; the yield is compounded 2 times a year
  until next coupon   1.032^(73/180)                                                    = 1.012856401375
                      interest on interest in the broken period too
  with interest       (3.395 + 3.395/1.032^1 + ... + 103.395/1.032^18) / 1.012856401375 = 104.6862538911
  price               104.6862538911 - 2.0181388889                                     = 102.668115
  rounded             to 2 places, half up                                              = 102.67
  check               the same payments with the formula for a row of equal ones        = 104.686254
                      a second way to work it out: both agree to the last digit
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bond_price?bond=indian&maturity=2034-10-07&coupon=6.79&settle=2025-07-24&percent=6.4)

## bond_yield

**What does a bond yield at this price?** It gives the yield in percent a year, compounded as often as the coupon is paid.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `clean` | The quoted price for a face value of 100, without accrued interest |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance bond_yield --bond indian --maturity 2034-10-07 --coupon 6.79 --settle 2025-07-24 --clean 102.5
```

```
Yield of a 6.79% bond until 2034-10-07, a coupon every half-year, at a price of 102.5 on 2025-07-24

  days               2025-04-07 to 2025-07-24                                               = 107
                     30E/360: 107 of 180 days since the last coupon; the next one of 19 coupons comes on 2025-10-07
  accrued interest   6.79 / 2 x 107 / 180                                                   = 2.018138888889
  with interest      102.5 + 2.0181388889                                                   = 104.5181388889
  yield              the payments that are left are worth 104.5181388889 together           = 6.4240720732%
                     compounded 2 times a year; interest on interest in the broken period
  answers            a higher yield makes every payment worth less, so the price only falls = 1
                     proved: there is exactly one yield; 0.000000001 points lower the price is already too high, and 0.000000001 points higher it is too low
  check              the price at this yield, worked out from the start                     = 102.5
                     a second way to work it out: both agree to 16 decimals
  once a year        the same yield, compounded once a year                                 = 6.5272438282%
                     for comparing with a yield that is said this way
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bond_yield?bond=indian&maturity=2034-10-07&coupon=6.79&settle=2025-07-24&clean=102.5)

## bond_risk

**How much does a bond price move when the yield moves (duration)?** It gives the modified duration.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `percent` | The yield in percent a year |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance bond_risk --bond indian --maturity 2034-10-07 --coupon 6.79 --settle 2025-07-24 --percent 6.4
```

```
Duration of a 6.79% bond until 2034-10-07, a coupon every half-year, at a yield of 6.4% on 2025-07-24

  growth              1 + 6.4 / 200                                                              = 1.032
                      for one half-year; the yield is compounded 2 times a year
  until next coupon   1.032^(73/180)                                                             = 1.012856401375
                      interest on interest in the broken period too
  with interest       (3.395 + 3.395/1.032^1 + ... + 103.395/1.032^18) / 1.012856401375          = 104.6862538911
  duration            years until each of 19 payments, weighted with its worth in 104.6862538911 = 6.8917202461 years
                      Macaulay's duration, measured with the price including accrued interest
  modified duration   6.8917202461 / 1.032                                                       = 6.6780234943
  for 0.01 points     6.6780234943 x 104.6862538911 / 10,000                                     = 0.0699097263
                      what the price of 100 loses when the yield rises by 0.01 points
  convexity           how fast the duration changes, in years x years                            = 56.8173788446
                      in half-years x half-years it would be 227.269515
  check               from the prices 0.0001 points lower and higher                             = 6.67802349 and 56.817379
                      a second way for modified duration and convexity: both agree in their first 5 digits or more
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bond_risk?bond=indian&maturity=2034-10-07&coupon=6.79&settle=2025-07-24&percent=6.4)

## current_yield

**What is the coupon as a part of the price?** It gives the current yield in percent.

| Input | |
|---|---|
| `coupon` | The coupon in percent a year |
| `clean` | The quoted price for a face value of 100 |

```sh
blood-finance current_yield --coupon 6.79 --clean 102.5
```

```
Current yield of a 6.79% bond at a price of 102.5

  current yield   6.79 / 102.5 x 100                         = 6.6243902439%
                  without the gain or loss until the maturity
  check           this part of the price is the coupon again = 6.79
                  a second way to work it out: both agree to 16 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#current_yield?coupon=6.79&clean=102.5)

## bill_yield

**What does an Indian treasury bill yield at this price?** It gives the yield in percent a year.

| Input | |
|---|---|
| `price` | The price for a face value of 100 |
| `days_left` | The days until the bill is paid back |

```sh
blood-finance bill_yield --price 98.65 --days_left 91
```

```
Yield of a treasury bill at 98.65, 91 days left

  gain    100 - 98.65                   = 1.35
  yield   1.35 / 98.65 x 365 / 91 x 100 = 5.4889357981%
          simple interest on the price, actual/365
  check   the price at this yield       = 98.65
          a second way to work it out: both agree to 16 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bill_yield?price=98.65&days_left=91)

## bill_price

**What is the price of an Indian treasury bill at this yield?** It gives the price for a face value of 100.

| Input | |
|---|---|
| `percent` | The yield in percent a year |
| `days_left` | The days until the bill is paid back |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance bill_price --percent 5.5 --days_left 91
```

```
Price of a treasury bill at a yield of 5.5%, 91 days left

  price     100 / (1 + 5.5 x 91 / 36,500)          = 98.6473
            simple interest on the price, actual/365
  rounded   to 2 places, half up                   = 98.65
  check     the price and its interest for 91 days = 100
            a second way to work it out: both agree to 18 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bill_price?percent=5.5&days_left=91)

## bill_discount

**What is the discount rate of a United States treasury bill at this price?** It gives the discount rate in percent.

| Input | |
|---|---|
| `price` | The price for a face value of 100 |
| `days_left` | The days until the bill is paid back |

```sh
blood-finance bill_discount --price 98.65 --days_left 91
```

```
Discount rate of a bill at 98.65, 91 days left

  discount        100 - 98.65                 = 1.35
  discount rate   1.35 / 100 x 360 / 91 x 100 = 5.3406593407%
                  on the face value, actual/360, as the United States Treasury says it
  check           the price at this rate      = 98.65
                  a second way to work it out: both agree to 16 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bill_discount?price=98.65&days_left=91)

## bill_price_from_discount

**What is the price of a United States treasury bill at this discount rate?** It gives the price for a face value of 100.

| Input | |
|---|---|
| `percent` | The discount rate in percent |
| `days_left` | The days until the bill is paid back |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance bill_price_from_discount --percent 5.25 --days_left 91
```

```
Price of a bill at a discount rate of 5.25%, 91 days left

  price     100 x (1 - 5.25 x 91 / 36,000)  = 98.6729
            on the face value, actual/360
  rounded   to 2 places, half up            = 98.67
  check     the discount rate of this price = 5.25
            a second way to work it out: both agree to 20 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bill_price_from_discount?percent=5.25&days_left=91)
