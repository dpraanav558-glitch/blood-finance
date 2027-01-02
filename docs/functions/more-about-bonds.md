# More about bonds

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## interest_at_maturity

**How much interest is paid when all of it comes at the end?** It gives the interest: amount x percent / 100 x the part of a year, rounded. Simple interest. In Excel (ACCRINTM) the rules us, act360, act365 and euro are the bases 0, 2, 3 and 4. Basis 1 is near to actact, and the two can differ when the time touches a leap year. Also known as `accrintm`.

| Input | |
|---|---|
| `amount` | The face value, above 0 |
| `percent` | The interest in percent a year, 0 or more |
| `from` | The day of issue |
| `to` | The day on which the interest is counted up to, after from |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance interest_at_maturity --amount 1000 --percent 10 --from 2008-04-01 --to 2008-06-15 --rule act365
```

```
Interest on 1,000 at 10%, all at the end

  days       2008-04-01 to 2008-06-15    = 75
             days, actual/365; 75 / 365 of a year
  interest   1,000 x 10 / 100 x 75 / 365 = 20.5479
  rounded    to 2 places, half up        = 20.55
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#interest_at_maturity?amount=1000&percent=10&from=2008-04-01&to=2008-06-15&rule=act365)

## price_at_maturity

**What is a paper worth that pays all its interest at the end?** It gives the quoted price for a face value of 100, without accrued interest, rounded: (100 + coupon x T) / (1 + percent / 100 x L) - coupon x G. T, L and G are parts of a year by the rule, each one counted by itself: T from issued to maturity, L from settle to maturity, G from issued to settle. Simple interest, as PRICEMAT in Excel. The working has "accrued interest" (coupon x G), "with interest" and "price". Also known as `pricemat`.

| Input | |
|---|---|
| `coupon` | The interest of the bond in percent a year of the face value, 0 or more |
| `percent` | The yield in percent a year, with simple interest |
| `issued` | The day of issue, from which interest is counted |
| `settle` | The day on which it is paid for, on or after issued |
| `maturity` | The day on which everything is paid back, after settle |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance price_at_maturity --coupon 6.1 --percent 6.1 --issued 2007-11-11 --settle 2008-02-15 --maturity 2008-04-13 --rule us
```

```
Price of a 6.1% paper with its interest at the end, at a yield of 6.1%

  days of interest   2007-11-11 to 2008-04-13                             = 152
                     days, 30/360 US; 152 / 360 of a year
  days gone          2007-11-11 to 2008-02-15                             = 94
                     days, 30/360 US; 94 / 360 of a year
  days left          2008-02-15 to 2008-04-13                             = 58
                     days, 30/360 US; 58 / 360 of a year
  accrued interest   6.1 x 94 / 360                                       = 1.592777777778
  with interest      (100 + 6.1 x 152 / 360) / (1 + 6.1 / 100 x 58 / 360) = 101.577276653335
  price              101.577276653335 - 1.592777777778                    = 99.9845
  rounded            to 2 places, half up                                 = 99.98
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_at_maturity?coupon=6.1&percent=6.1&issued=2007-11-11&settle=2008-02-15&maturity=2008-04-13&rule=us)

## yield_at_maturity

**What does a paper yield that pays all its interest at the end?** It gives the yield in percent a year with simple interest: ((100 + coupon x T) / (clean + coupon x G) - 1) / L x 100. T, L and G are parts of a year by the rule, each one counted by itself: T from issued to maturity, L from settle to maturity, G from issued to settle. As YIELDMAT in Excel. Also known as `yieldmat`.

| Input | |
|---|---|
| `coupon` | The interest of the bond in percent a year of the face value, 0 or more |
| `clean` | The quoted price for a face value of 100, without accrued interest |
| `issued` | The day of issue, from which interest is counted |
| `settle` | The day on which it is paid for, on or after issued |
| `maturity` | The day on which everything is paid back, after settle |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |

```sh
blood-finance yield_at_maturity --coupon 6.25 --clean 100.0123 --issued 2007-11-08 --settle 2008-03-15 --maturity 2008-11-03 --rule us
```

```
Yield of a 6.25% paper with its interest at the end, at a price of 100.0123

  days of interest   2007-11-08 to 2008-11-03                                              = 355
                     days, 30/360 US; 355 / 360 of a year
  days gone          2007-11-08 to 2008-03-15                                              = 127
                     days, 30/360 US; 127 / 360 of a year
  days left          2008-03-15 to 2008-11-03                                              = 228
                     days, 30/360 US; 228 / 360 of a year
  accrued interest   6.25 x 127 / 360                                                      = 2.204861111111
  with interest      100.0123 + 2.204861111111                                             = 102.217161111111
  yield              ((100 + 6.25 x 355 / 360) / 102.217161111111 - 1) / (228 / 360) x 100 = 6.095433%
                     simple interest
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#yield_at_maturity?coupon=6.25&clean=100.0123&issued=2007-11-08&settle=2008-03-15&maturity=2008-11-03&rule=us)

## odd_first_price

**What is a bond worth whose first coupon period is shorter or longer than the others?** It gives the quoted price for a face value of 100, without accrued interest. The dates of normal coupon periods are counted back from the maturity, also before first_coupon. Inside each normal period, days are counted from its first day by the day rule of the bond (30E/360, 30/360 or real days), and divided by the whole period (180 for a half-year, or its real days). A longer first period is cut into normal periods, and the parts are added. So the first coupon is coupon / coupons a year x (the periods from issued to first_coupon), and the accrued interest the same from issued to settle. All payments are discounted to settle: with g = 1 + percent / 100 / coupons a year, a payment that comes n whole periods and a part p of a period later is divided by g^(n + p), or with part_period=simple by g^n x (1 + (g - 1) x p). The bond kind indian and part_period=end give interest on interest here, because more than one payment is left. As ODDFPRICE in Excel. The working has "first coupon", "accrued interest" and "with interest". Also known as `oddfprice`.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `issued` | The day of issue, from which interest is counted; on or before settle |
| `first_coupon` | The day of the first coupon, after settle and before the maturity; it must be a day on which a coupon is paid, counted back from the maturity |
| `percent` | The yield in percent a year |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance odd_first_price --bond own --every half-year --days actual --part_period compound --maturity 2021-03-01 --coupon 7.85 --settle 2008-11-11 --issued 2008-10-15 --first_coupon 2009-03-01 --percent 6.25
```

```
Price of a 7.85% bond until 2021-03-01, a coupon every half-year, with an odd first period, at a yield of 6.25% on 2008-11-11

  first coupon         7.85 / 2 x (137/181)          = 2.970856353591
                       on 2009-03-01; 24 normal coupons of 3.925 follow
  accrued interest     7.85 / 2 x (27/181)           = 0.585497237569
                       actual/actual by coupon period, the days of each normal coupon period over its length
  growth               1 + 6.25 / 200                = 1.03125
                       for one half-year
  until first coupon   1.03125^(110/181)             = 1.0188769670389522
                       interest on interest in the broken period too
  with interest        (2.970856353591 + 3.925 x (1 - 1 / 1.03125^24) / (1.03125 - 1) + 100 / 1.03125^24) / 1.0188769670389522
                                                     = 114.1832147116
  price                114.1832147116 - 0.5854972376 = 113.5977
  rounded              to 2 places, half up          = 113.60
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#odd_first_price?bond=own&every=half-year&days=actual&part_period=compound&maturity=2021-03-01&coupon=7.85&settle=2008-11-11&issued=2008-10-15&first_coupon=2009-03-01&percent=6.25)

## odd_first_yield

**What does a bond yield whose first coupon period is shorter or longer than the others?** It gives the yield in percent a year, compounded as often as the coupon is paid: the one at which odd_first_price, before rounding, gives this price. As ODDFYIELD in Excel. Also known as `oddfyield`.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `issued` | The day of issue, from which interest is counted; on or before settle |
| `first_coupon` | The day of the first coupon, after settle and before the maturity; it must be a day on which a coupon is paid, counted back from the maturity |
| `clean` | The quoted price for a face value of 100, without accrued interest |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance odd_first_yield --bond own --every half-year --days bond --part_period compound --maturity 2021-03-01 --coupon 5.75 --settle 2008-11-11 --issued 2008-10-15 --first_coupon 2009-03-01 --clean 84.5
```

```
Yield of a 5.75% bond until 2021-03-01, a coupon every half-year, with an odd first period, at a price of 84.5 on 2008-11-11

  first coupon       5.75 / 2 x (136/180)                                        = 2.172222222222
                     on 2009-03-01; 24 normal coupons of 2.875 follow
  accrued interest   5.75 / 2 x (26/180)                                         = 0.415277777778
                     30/360 bond basis, the days of each normal coupon period over its length
  with interest      84.5 + 0.4152777778                                         = 84.9152777778
  yield              the payments that are left are worth 84.9152777778 together = 7.7245541598%
                     compounded 2 times a year; a higher yield makes every payment worth less, so there is only one
  check              the price at this yield, worked out from the start          = 84.5
                     a second way to work it out: both agree to 14 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#odd_first_yield?bond=own&every=half-year&days=bond&part_period=compound&maturity=2021-03-01&coupon=5.75&settle=2008-11-11&issued=2008-10-15&first_coupon=2009-03-01&clean=84.5)

## odd_last_price

**What is a bond worth whose last coupon period is shorter or longer than the others?** It gives the quoted price for a face value of 100, without accrued interest. Normal coupon periods are counted on from last_coupon. Inside each of them, days are counted from its first day by the day rule of the bond, and divided by the whole period (180 for a half-year, or its real days). The parts are added. So the last payment is 100 + coupon / coupons a year x (the periods from last_coupon to maturity), and the accrued interest is the same from last_coupon to settle. With p = the periods from settle to maturity, which are the periods from last_coupon to maturity less those from last_coupon to settle, and i = percent / 100 / coupons a year, the last payment is divided by 1 + i x p, because only one payment is left. Spreadsheets do it like this (ODDLPRICE). Only with part_period=compound it is divided by (1 + i)^p. The working has "last payment", "accrued interest" and "with interest". Also known as `oddlprice`.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `last_coupon` | The day of the last normal coupon, on or before settle |
| `percent` | The yield in percent a year |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance odd_last_price --bond own --every half-year --days bond --part_period end --maturity 2008-06-15 --coupon 3.75 --settle 2008-02-07 --last_coupon 2007-10-15 --percent 4.05
```

```
Price of a 3.75% bond until 2008-06-15, a coupon every half-year, in its odd last period, at a yield of 4.05% on 2008-02-07

  last payment       100 + 3.75 / 2 x (180/180 + 60/180)          = 102.5
  accrued interest   3.75 / 2 x (112/180)                         = 1.166666666667
                     30/360 bond basis, the days of each normal coupon period over its length
  periods left       68/180 + 60/180                              = 0.711111111111111
  with interest      102.5 / (1 + 4.05 / 200 x (68/180 + 60/180)) = 101.0449526814
                     simple interest, because one payment is left
  price              101.0449526814 - 1.1666666667                = 99.8783
  rounded            to 2 places, half up                         = 99.88
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#odd_last_price?bond=own&every=half-year&days=bond&part_period=end&maturity=2008-06-15&coupon=3.75&settle=2008-02-07&last_coupon=2007-10-15&percent=4.05)

## odd_last_yield

**What does a bond yield whose last coupon period is shorter or longer than the others?** It gives the yield in percent a year: the one at which odd_last_price, before rounding, gives this price. With simple interest: (last payment / (clean + accrued interest) - 1) / p x coupons a year x 100, where p is the number of periods from settle to maturity. As ODDLYIELD in Excel. Also known as `oddlyield`.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `last_coupon` | The day of the last normal coupon, on or before settle |
| `clean` | The quoted price for a face value of 100, without accrued interest |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance odd_last_yield --bond own --every half-year --days bond --part_period end --maturity 2008-06-15 --coupon 3.75 --settle 2008-04-20 --last_coupon 2007-12-24 --clean 99.875
```

```
Yield of a 3.75% bond until 2008-06-15, a coupon every half-year, in its odd last period, at a price of 99.875 on 2008-04-20

  last payment       100 + 3.75 / 2 x (171/180)                          = 101.78125
  accrued interest   3.75 / 2 x (116/180)                                = 1.208333333333
                     30/360 bond basis, the days of each normal coupon period over its length
  periods left       55/180                                              = 0.305555555555556
  with interest      99.875 + 1.208333333333                             = 101.083333333333
  yield              (101.78125 / 101.083333333333 - 1) / (55/180) x 200 = 4.5192235629%
                     compounded 2 times a year; a higher yield makes every payment worth less, so there is only one
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#odd_last_yield?bond=own&every=half-year&days=bond&part_period=end&maturity=2008-06-15&coupon=3.75&settle=2008-04-20&last_coupon=2007-12-24&clean=99.875)

## bill_bond_yield

**What does a United States treasury bill yield when it is compared with a bond?** It gives the bond-equivalent yield in percent a year. The price is P = 100 - percent x days_left / 360. Up to half a year (days_left x 2 is not more than year_days) it is (100 - P) / P x year_days / days_left x 100. For more days a bond would pay a coupon in between, so it is the i with P x (1 + i / 2) x (1 + i x (days_left / year_days - 1/2)) = 100, in percent. As TBILLEQ in Excel and as the US Treasury works it out. Also known as `tbilleq`.

| Input | |
|---|---|
| `percent` | The discount rate of the bill in percent, over 360 days of the face value |
| `days_left` | The days until the bill is paid back, from 1 to year_days |
| `year_days` | The days of the year that begins now: 365, or 366 when it has a 29 February. Left out: `365` |

```sh
blood-finance bill_bond_yield --percent 9.14 --days_left 62
```

```
Yield like a bond of a bill at a discount rate of 9.14%, 62 days left

  price   100 - 9.14 x 62 / 360                                              = 98.4258888888888889
  yield   (100 - 98.4258888888888889) / 98.4258888888888889 x 365 / 62 x 100 = 9.415149%
          simple interest on the price, because a bond would pay no coupon before the end
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bill_bond_yield?percent=9.14&days_left=62)

## received_at_maturity

**How much do I get at the end for money put into a paper that is sold at a discount?** It gives the amount at the end, rounded: amount / (1 - percent / 100 x the part of a year). The discount is a part of the amount at the end, and not of what is paid in. As RECEIVED in Excel. Also known as `received`.

| Input | |
|---|---|
| `amount` | What is paid for it, above 0 |
| `percent` | The discount rate in percent a year, 0 or more |
| `from` | The day on which it is paid for |
| `to` | The day on which it is paid back, after from |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance received_at_maturity --amount 1000000 --percent 5.75 --from 2008-02-15 --to 2008-05-15 --rule act360
```

```
Paid back for 10,00,000 at a discount of 5.75%

  days       2008-02-15 to 2008-05-15                = 90
             days, actual/360; 90 / 360 of a year
  received   10,00,000 / (1 - 5.75 / 100 x 90 / 360) = 10,14,584.6544
  rounded    to 2 places, half up                    = 10,14,584.65
             the discount is a part of what is paid back
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#received_at_maturity?amount=1000000&percent=5.75&from=2008-02-15&to=2008-05-15&rule=act360)

## invested_rate

**Which rate did I earn on a paper that was bought and held to the end?** It gives the rate in percent a year with simple interest: (received / amount - 1) / the part of a year x 100. As INTRATE in Excel. Also known as `intrate`.

| Input | |
|---|---|
| `amount` | What was paid for it, above 0 |
| `received` | What was paid back, above 0 |
| `from` | The day on which it was paid for |
| `to` | The day on which it was paid back, after from |
| `rule` | How days are counted; the contract says it. `act365` (real days over 365), `act360` (real days over 360), `actact` (real days, split at 1 January, over 366 or 365 (ISDA actual/actual)), `bond` (months of 30 days, bond basis 30/360), `us` (months of 30 days, as in the United States), `euro` (months of 30 days, 30E/360), `isda` (months of 30 days, 30E/360 ISDA; also give matures) |
| `matures` | Only for the rule isda: the day on which the contract ends. May be left out |

```sh
blood-finance invested_rate --amount 1000000 --received 1014420 --from 2008-02-15 --to 2008-05-15 --rule act360
```

```
Rate earned when 10,00,000 became 10,14,420

  days   2008-02-15 to 2008-05-15                       = 90
         days, actual/360; 90 / 360 of a year
  rate   (10,14,420 / 10,00,000 - 1) / (90 / 360) x 100 = 5.768%
         a year, simple interest
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#invested_rate?amount=1000000&received=1014420&from=2008-02-15&to=2008-05-15&rule=act360)

## bond_price_change

**By how much does a bond price move when the yield moves, from duration and convexity?** It gives the change of the price in percent: -duration x points + convexity x points x points / 200. This is near the truth for small moves only. The working has "from duration", "from convexity" (both in percent), "change" (the value), and "new price" (price x (1 + change / 100), not rounded).

| Input | |
|---|---|
| `duration` | The modified duration, as bond_risk gives it |
| `convexity` | The convexity in years x years, as bond_risk gives it; 0 leaves it out |
| `points` | By how many percentage points the yield moves: 0.5 is from 7% to 7.5%; below 0 it falls |
| `price` | The price now, with accrued interest, above 0. Left out: `100` |

```sh
blood-finance bond_price_change --duration 6.68 --convexity 55 --points 1
```

```
Change of a price when the yield moves by 1 points

  from duration    -6.68 x 1                  = -6.68%
  from convexity   55 x 1 x 1 / 200           = 0.275%
  change           (-6.68) + 0.275            = -6.405%
  new price        100 x (1 + (-6.405) / 100) = 93.595
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bond_price_change?duration=6.68&convexity=55&points=1)

## duration_of_flows

**After how many years does money come back on average (duration of any payments)?** It gives Macaulay's duration in years: the years of each payment, weighted with its worth today, which is amount / (1 + percent / 100 / m)^(m x years), where m is how often interest is added in a year, or amount x e^(-percent / 100 x years) with continuous. The table "Payments" has the columns years, amount, worth today and share in percent, and a last row total. The working has "worth today", "duration", "modified duration" (duration / (1 + percent / 100 / m), or the duration itself with continuous) and "convexity" (the average of years x (years + 1 / m), weighted in the same way, / (1 + percent / 100 / m)^2, or of years x years with continuous).

| Input | |
|---|---|
| `flows` | The payments; 1200 at most |
| in each row: `years` | After how many years it comes, such as 0.5; 0 is today, and 100 is the most |
| in each row: `amount` | How much it is |
| `percent` | The yield in percent a year |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |

```sh
blood-finance duration_of_flows --flows '1=100;2=100;3=1100' --percent 8
```

```
Duration of 3 payments at 8%, interest added once a year

Payments

  years  amount  worth today    share
      1     100      92.5926   8.8054
      2     100      85.7339   8.1532
      3   1,100     873.2155  83.0414

  total   1,300   1,051.5419      100

Duration of 3 payments at 8%, interest added once a year

  after 1 year        100 / (1 + 8 / 100)^1                           = 92.592592592593
  after 2 years       100 / (1 + 8 / 100)^2                           = 85.733882030178
  after 3 years       1,100 / (1 + 8 / 100)^3                         = 873.215465122187
  worth today         all 3 payments added                            = 1,051.541939744958
  duration            (1 x 92.592592592593 + 2 x 85.733882030178 + 3 x 873.215465122187) / 1,051.541939744958
                                                                      = 2.74236019 years
  modified duration   2.742360188429 / (1 + 8 / 100)                  = 2.5392224
                      by how many percent the worth falls when the rate rises by one point, for small moves
  convexity           how fast the duration changes, in years x years = 9.11374259
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#duration_of_flows?flows=1%3D100%3B2%3D100%3B3%3D1100&percent=8)

## basis_point_value

**How much money do I lose when the yield rises by one basis point (0.01 points)?** It gives the money that is lost when the yield rises by points, and won when it falls by as much: amount x duration x points / 100, rounded. The working also has "money duration" (amount x duration), which is 100 times what one percentage point costs. Also known as `dv01`, `pvbp`.

| Input | |
|---|---|
| `amount` | What the bond or the whole holding is worth now, with accrued interest; above 0 |
| `duration` | Its modified duration |
| `points` | The move in percentage points; one basis point is 0.01. Left out: `0.01` |
| `round` | How the result is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |

```sh
blood-finance basis_point_value --amount 10000000 --duration 6.68
```

```
What 0.01 points cost a holding of 1,00,00,000 with a duration of 6.68

  money duration    1,00,00,000 x 6.68         = 6,68,00,000
  for 0.01 points   6,68,00,000 x 0.01 / 100   = 6,680
  rounded           to 15 places, half to even = 6,680
                    lost when the yield rises, won when it falls
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#basis_point_value?amount=10000000&duration=6.68)

## portfolio_duration

**What is the duration of several bonds together?** It gives the average of the durations, weighted with what each bond is worth. It fits when all yields move by the same points. The table "Bonds" has the columns name, amount, share (in percent), duration and part (share / 100 x duration), and a last row total. The working has "amount" (the total) and "duration"; when every bond has a convexity, also "convexity", weighted in the same way.

| Input | |
|---|---|
| `bonds` | The bonds; 1000 at most |
| in each row: `name` | What it is; each name once |
| in each row: `amount` | What it is worth now, with accrued interest, 0 or more; not all 0 |
| in each row: `duration` | Its duration; all modified, or all Macaulay's |
| in each row: `convexity` | Its convexity. May be left out |

```sh
blood-finance portfolio_duration --bonds 'Short=400000=1.9;Long=600000=7.2'
```

```
Duration of 2 bonds together

Bonds

  name      amount  share  duration      part
  Short   4,00,000  40.00       1.9  0.760000
  Long    6,00,000  60.00       7.2  4.320000

  total  10,00,000    100      5.08  5.080000

Duration of 2 bonds together

  amount     4,00,000 + 6,00,000                           = 10,00,000
  duration   (4,00,000 x 1.9 + 6,00,000 x 7.2) / 10,00,000 = 5.08
             right when all yields move by the same points
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#portfolio_duration?bonds=Short%3D400000%3D1.9%3BLong%3D600000%3D7.2)

## yield_to_call

**What does a bond yield when the company pays it back early (yield to call)?** It gives the yield in percent a year, compounded as often as the coupon is paid: as bond_yield, but the bond ends on called, and then call_price is paid with the coupon of that day. part_period=end and the kind indian use simple interest when called is the next coupon day. Also known as `ytc`.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `clean` | The quoted price for a face value of 100, without accrued interest |
| `called` | The day on which it is paid back: a day on which a coupon is paid, counted back from the maturity, after settle; it can be the maturity |
| `call_price` | What is paid back then for a face value of 100, without the coupon, above 0 |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance yield_to_call --bond own --every half-year --days bond --part_period compound --maturity 2036-01-01 --coupon 8 --settle 2026-01-01 --clean 105 --called 2031-01-01 --call_price 103
```

```
Yield of a 8% bond until 2036-01-01, a coupon every half-year, paid back at 103 on 2031-01-01, at a price of 105 on 2026-01-01

  days               2026-01-01 to 2026-01-01                           = 0
                     30/360 bond basis: 0 of 180 days since the last coupon; the next one of 20 coupons comes on 2026-07-01
  accrued interest   8 / 2 x 0 / 180                                    = 0
  with interest      105 + 0                                            = 105
  yield              10 coupons of 4 and 103 are worth 105 together     = 7.2965372379%
                     compounded 2 times a year; interest on interest in the broken period
  check              the price at this yield, worked out from the start = 105
                     a second way to work it out: both agree to 14 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#yield_to_call?bond=own&every=half-year&days=bond&part_period=compound&maturity=2036-01-01&coupon=8&settle=2026-01-01&clean=105&called=2031-01-01&call_price=103)

## yield_to_worst

**What is the least that a bond can yield when the company may pay it back early (yield to worst)?** It gives the lowest of all yields in percent a year: to each call, as yield_to_call, and to the maturity at 100, as bond_yield. The table "Yields" has the columns date, paid back and yield, in the order of time; the last row is the maturity. Also known as `ytw`.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `clean` | The quoted price for a face value of 100, without accrued interest |
| `calls` | The days on which the company may pay back early; from 1 to 200 |
| in each row: `date` | A coupon day after settle and before the maturity; each one once |
| in each row: `price` | What is paid back then for a face value of 100, without the coupon of that day, above 0 |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance yield_to_worst --bond own --every half-year --days bond --part_period compound --maturity 2036-01-01 --coupon 8 --settle 2026-01-01 --clean 105 --calls '2029-01-01=104;2031-01-01=103;2033-01-01=101'
```

```
Lowest yield of a 8% bond until 2036-01-01, a coupon every half-year, with 3 calls, at a price of 105 on 2026-01-01

Yields

  date        paid back     yield
  2029-01-01        104  7.329452
  2031-01-01        103  7.296537
  2033-01-01        101  7.190829
  2036-01-01        100  7.287215

Lowest yield of a 8% bond until 2036-01-01, a coupon every half-year, with 3 calls, at a price of 105 on 2026-01-01

  days                  2026-01-01 to 2026-01-01                              = 0
                        30/360 bond basis: 0 of 180 days since the last coupon; the next one of 20 coupons comes on 2026-07-01
  accrued interest      8 / 2 x 0 / 180                                       = 0
  with interest         105 + 0                                               = 105
  yield to 2029-01-01   the coupons until then and 104 are worth 105 together = 7.3294521092%
  yield to 2031-01-01   the coupons until then and 103 are worth 105 together = 7.2965372379%
  yield to 2033-01-01   the coupons until then and 101 are worth 105 together = 7.1908290803%
  yield to 2036-01-01   the coupons until then and 100 are worth 105 together = 7.2872153673%
  lowest yield          the lowest of all 4                                   = 7.1908290803%
                        when the bond ends on 2033-01-01
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#yield_to_worst?bond=own&every=half-year&days=bond&part_period=compound&maturity=2036-01-01&coupon=8&settle=2026-01-01&clean=105&calls=2029-01-01%3D104%3B2031-01-01%3D103%3B2033-01-01%3D101)

## callable_price

**What may I pay for a bond that can be paid back early, when I want this yield at least?** It gives the highest quoted price for a face value of 100, without accrued interest, at which every ending still yields percent or more. It is the lowest of all prices at that yield: for each call, and for the maturity at 100. The table "Prices" has the columns date, paid back and price, in the order of time; the last row is the maturity. Every price is rounded.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `percent` | The lowest yield that is wanted, in percent a year, compounded as often as the coupon is paid |
| `calls` | The days on which the company may pay back early; from 1 to 200 |
| in each row: `date` | A coupon day after settle and before the maturity; each one once |
| in each row: `price` | What is paid back then for a face value of 100, without the coupon of that day, above 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance callable_price --bond own --every half-year --days bond --part_period compound --maturity 2036-01-01 --coupon 8 --settle 2026-01-01 --percent 7 --calls '2029-01-01=104;2031-01-01=103;2033-01-01=101'
```

```
Price of a 8% bond until 2036-01-01, a coupon every half-year, with 3 calls, that yields 7% at least on 2026-01-01

Prices

  date        paid back   price
  2029-01-01        104  105.92
  2031-01-01        103  106.29
  2033-01-01        101  106.08
  2036-01-01        100  107.11

Price of a 8% bond until 2036-01-01, a coupon every half-year, with 3 calls, that yields 7% at least on 2026-01-01

  days                  2026-01-01 to 2026-01-01    = 0
                        30/360 bond basis: 0 of 180 days since the last coupon; the next one of 20 coupons comes on 2026-07-01
  accrued interest      8 / 2 x 0 / 180             = 0
  price to 2029-01-01   105.9182790871 - 0, rounded = 105.92
  price to 2031-01-01   106.2850591024 - 0, rounded = 106.29
  price to 2033-01-01   106.0780419292 - 0, rounded = 106.08
  price to 2036-01-01   107.106201651 - 0, rounded  = 107.11
  price                 the lowest of all 4         = 105.92
                        set by the ending on 2029-01-01; at a higher price this ending would yield less than 7%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#callable_price?bond=own&every=half-year&days=bond&part_period=compound&maturity=2036-01-01&coupon=8&settle=2026-01-01&percent=7&calls=2029-01-01%3D104%3B2031-01-01%3D103%3B2033-01-01%3D101)

## zero_coupon

**What is a bond worth that pays no coupon (zero-coupon bond)?** It gives the price, rounded: amount / (1 + percent / 100 / m)^(m x years), where m is how often interest is added in a year; amount x e^(-percent / 100 x years) with continuous. The working also has "gain until the end" (amount - price) and "modified duration" (years / (1 + percent / 100 / m), or the years with continuous).

| Input | |
|---|---|
| `amount` | The face value, which is paid back at the end; above 0 |
| `percent` | The yield in percent a year |
| `years` | The years until it is paid back, such as 7.5; above 0 and 100 at most |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `half-year` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance zero_coupon --amount 100000 --percent 7 --years 10
```

```
Price of a bond without a coupon, 1,00,000 after 10 years, at 7%

  price                1,00,000 / (1 + 7 / 100 / 2)^(2 x 10) = 50,256.5884
  rounded              to 2 places, half up                  = 50,256.59
                       interest added 2 times a year
  gain until the end   1,00,000 - 50,256.59                  = 49,743.41
  modified duration    10 / (1 + 7 / 100 / 2)                = 9.661835748792
                       Macaulay's duration is the 10 years, because there is one payment only
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#zero_coupon?amount=100000&percent=7&years=10)

## amortising_bond

**What is a bond worth that is paid back in parts?** It gives the price of the whole bond on a coupon day, rounded. The face value is the sum of parts. Each payment is the part and the interest on what was still owed: owed x coupon / 100 / m, where m is how many coupons a year has. It is divided by (1 + percent / 100 / m)^number. Only the price is rounded. The table "Payments" has the columns number, owed (before the payment), interest, part, payment and worth today. The working has "price" and "average life" in years: each part weighted with its years, number / m.

| Input | |
|---|---|
| `parts` | The part of the face value that is paid back with each coupon, in order, 0 or more, such as 0 0 50 50; from 1 to 600 of them, and the last one above 0 |
| `coupon` | The interest of the bond in percent a year of the face value, 0 or more |
| `percent` | The yield in percent a year, compounded as often as the coupon is paid |
| `every` | How often the coupon is paid; the yield is compounded as often. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance amortising_bond --parts '25000 25000 25000 25000' --coupon 8 --percent 7 --every year
```

```
Price of a 8% bond of 100000 that is paid back in 4 parts, at a yield of 7%

Payments

  number         owed  interest    part    payment  worth today
       1  1,00,000.00  8,000.00  25,000  33,000.00    30,841.12
       2    75,000.00  6,000.00  25,000  31,000.00    27,076.60
       3    50,000.00  4,000.00  25,000  29,000.00    23,672.64
       4    25,000.00  2,000.00  25,000  27,000.00    20,598.17

Price of a 8% bond of 1,00,000 that is paid back in 4 parts, at a yield of 7%

  payment 1      (1,00,000 x 8 / 100 + 25,000) / (1 + 7 / 100)^1 = 30,841.12149533
  payment 2      (75,000 x 8 / 100 + 25,000) / (1 + 7 / 100)^2   = 27,076.60057647
  payment 3      (50,000 x 8 / 100 + 25,000) / (1 + 7 / 100)^3   = 23,672.63842983
  payment 4      (25,000 x 8 / 100 + 25,000) / (1 + 7 / 100)^4   = 20,598.17072528
                 each line is the interest on what was still owed and the part, and what both are worth today
  average life   the years of each part, weighted with the part  = 2.5 years
  price          all 4 payments added                            = 1,02,188.5312
  rounded        to 2 places, half up                            = 1,02,188.53
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#amortising_bond?parts=25000%2025000%2025000%2025000&coupon=8&percent=7&every=year)

## floating_note

**What is a floating-rate note worth?** It gives the price for a face value of 100 on a coupon day, rounded. The reference rate is taken to stay as it is: every coupon is (reference + margin) / m and every payment is divided by (1 + (reference + wanted_margin) / 100 / m)^number, where m is how many coupons a year has. When next_percent is given, the next coupon is next_percent / m instead. So at margin = wanted_margin the price is 100. The working has "coupon", "rate per period" and "price".

| Input | |
|---|---|
| `reference` | The reference rate now in percent a year, such as a three-month rate |
| `margin` | What the note pays on top of it, in percentage points |
| `wanted_margin` | What the market wants on top of it for such a borrower, in percentage points |
| `count` | How many coupons are still to come, from 1 to 1200; today is a coupon day, and its coupon is paid already |
| `every` | How often the coupon is paid; the yield is compounded as often. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `next_percent` | The rate of the next coupon in percent a year, when it was fixed already. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance floating_note --reference 5 --margin 0.5 --wanted_margin 0.75 --count 20 --every quarter
```

```
Price of a floating-rate note, 5% with 0.5 points on top, when the market wants 0.75

  coupon            (5 + 0.5) / 4        = 1.375
  rate per period   (5 + 0.75) / 4       = 1.4375%
  price             1.375 x (1 - 1 / (1 + 5.75 / 100 / 4)^20) / (5.75 / 100 / 4) + 100 / (1 + 5.75 / 100 / 4)^20
                                         = 98.9203
  rounded           to 2 places, half up = 98.92
                    for a face value of 100 on a coupon day
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#floating_note?reference=5&margin=0.5&wanted_margin=0.75&count=20&every=quarter)

## inflation_bond

**What do I pay for a bond that is linked to prices (inflation-linked bond)?** It gives what the buyer pays for a first face value of 100, with accrued interest, rounded: (real price + accrued interest) x index ratio. The real price is that of bond_price at the real yield, without rounding. The index ratio is index_now / index_begin, rounded by ratio_round. The working has "index ratio", "real price", "accrued interest" (real), "quoted price with inflation" (real price x index ratio), "face value now" (100 x index ratio) and "next coupon now" (coupon / coupons a year x index ratio, at the index of today). Many of these bonds pay back at least 100 when prices have fallen; that right is not in the price.

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `percent` | The real yield in percent a year, before inflation |
| `index_begin` | The price index of the bond at its start, above 0 |
| `index_now` | The same index on the day settle, above 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |
| `ratio_round` | How the index ratio is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none; the US Treasury rounds to 5. Left out: `none` |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance inflation_bond --bond own --every half-year --days actual --part_period compound --maturity 2036-01-15 --coupon 2 --settle 2026-04-15 --percent 1.8 --index_begin 300 --index_now 330
```

```
Price of a 2% bond until 2036-01-15, a coupon every half-year, linked to prices, at a real yield of 1.8% on 2026-04-15

  days                          2026-01-15 to 2026-04-15                              = 90
                                actual/actual by coupon period: 90 of 181 days since the last coupon; the next one of 20 coupons comes on 2026-07-15
  accrued interest              2 / 2 x 90 / 181                                      = 0.497237569061
  growth                        1 + 1.8 / 200                                         = 1.009
                                for one half-year; the yield is compounded 2 times a year
  until next coupon             1.009^(91/181)                                        = 1.004514782411
                                interest on interest in the broken period too
  with interest                 (1 + 1/1.009^1 + ... + 101/1.009^19) / 1.004514782411 = 102.2775003839
  real price                    102.2775003839 - 0.4972375691                         = 101.780262814838872
  index ratio                   330 / 300                                             = 1.1
  quoted price with inflation   101.780262814839 x 1.1                                = 111.9582891
  face value now                100 x 1.1                                             = 110
  next coupon now               2 / 2 x 1.1                                           = 1.1
                                at the index of today; the real coupon grows until 2026-07-15
  paid by the buyer             (101.780262814839 + 0.497237569061) x 1.1             = 112.5053
  rounded                       to 2 places, half up                                  = 112.51
                                for a first face value of 100, with accrued interest
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#inflation_bond?bond=own&every=half-year&days=actual&part_period=compound&maturity=2036-01-15&coupon=2&settle=2026-04-15&percent=1.8&index_begin=300&index_now=330)

## perpetual_bond

**What is a bond worth that is never paid back (perpetual bond)?** It gives the price on a coupon day, rounded: amount x coupon / percent. The coupon and the yield are for the same periods, so how often it pays does not change the price. The working also has "interest a year" (amount x coupon / 100) and "modified duration" (100 / percent).

| Input | |
|---|---|
| `amount` | The face value, which is paid back at the end; above 0 |
| `coupon` | The interest of the bond in percent a year of the face value, 0 or more |
| `percent` | The yield in percent a year, compounded as often as the coupon is paid; above 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance perpetual_bond --amount 1000 --coupon 8 --percent 9.5
```

```
Price of a 8% bond of 1,000 without an end, at a yield of 9.5%

  interest a year     1,000 x 8 / 100      = 80
  modified duration   100 / 9.5            = 10.526315789474
  price               1,000 x 8 / 9.5      = 842.1053
  rounded             to 2 places, half up = 842.11
                      on a coupon day; between two of them the accrued interest comes on top
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#perpetual_bond?amount=1000&coupon=8&percent=9.5)

## preference_share

**What is a preference share worth?** It gives the worth today of its dividends, and of what is paid back, rounded. With D = amount x dividend_percent / 100, paid at the end of every year, and i = percent / 100: without years it is D / i. With years it is D x (1 - (1 + i)^-years) / i + paid_back / (1 + i)^years. The next dividend comes in a year.

| Input | |
|---|---|
| `amount` | The face value of one share, above 0 |
| `dividend_percent` | The dividend in percent a year of the face value, 0 or more |
| `percent` | The return that is wanted, in percent a year; above 0 |
| `years` | After how many years it is paid back, from 1 to 200; leave it out when it never is. May be left out |
| `paid_back` | What is paid back then; without it the face value. Only with years. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance preference_share --amount 100 --dividend_percent 9 --percent 10 --years 5 --paid_back 105
```

```
Worth of a 9% preference share of 100, when 10% is wanted

  dividend   100 x 9 / 100                                                        = 9
  worth      9 x (1 - 1 / (1 + 10 / 100)^5) / (10 / 100) + 105 / (1 + 10 / 100)^5 = 99.3138
  rounded    to 2 places, half up                                                 = 99.31
             the dividends of 5 years, and 105 at the end
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#preference_share?amount=100&dividend_percent=9&percent=10&years=5&paid_back=105)

## bond_book_value

**At what value does a bond stand in the books over time?** It gives the book value after the coupon number after. The first book value is the price at percent, rounded: the coupons and amount, each divided by (1 + percent / 100 / m)^number, where m is how many coupons a year has. The coupon amount x coupon / 100 / m is rounded too. effective: the interest of each period is the book value x percent / 100 / m, rounded, and the book value changes by interest - coupon. straight: the book value changes by the same sum each time, (amount - first book value) / count, rounded, and the interest is the coupon + that sum. In the last period the book value becomes amount exactly, and the interest takes the rest. The table "Book value" has the columns number, before, interest, coupon, change and after. The working has "first book value", "coupon" and "book value".

| Input | |
|---|---|
| `amount` | The face value, which is paid back at the end; above 0 |
| `coupon` | The interest of the bond in percent a year of the face value, 0 or more |
| `percent` | The yield at which it was sold or bought, in percent a year, compounded as often as the coupon is paid |
| `count` | How many coupons it pays, from 1 to 600 |
| `after` | After how many coupons the value is asked for; 0 is the start |
| `way` | How the difference to the face value is spread. `effective` (by the effective interest method, as IFRS 9 and US GAAP want it), `straight` (the same sum in each period); left out: `effective` |
| `every` | How often the coupon is paid; the yield is compounded as often. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance bond_book_value --amount 1000000 --coupon 8 --percent 9 --count 10 --after 4
```

```
Book value of a 8% bond of 1000000 after 4 coupons, at 9%, effective interest

Book value

  number       before   interest     coupon    change         after
       1  9,60,436.41  43,219.64  40,000.00  3,219.64   9,63,656.05
       2  9,63,656.05  43,364.52  40,000.00  3,364.52   9,67,020.57
       3  9,67,020.57  43,515.93  40,000.00  3,515.93   9,70,536.50
       4  9,70,536.50  43,674.14  40,000.00  3,674.14   9,74,210.64
       5  9,74,210.64  43,839.48  40,000.00  3,839.48   9,78,050.12
       6  9,78,050.12  44,012.26  40,000.00  4,012.26   9,82,062.38
       7  9,82,062.38  44,192.81  40,000.00  4,192.81   9,86,255.19
       8  9,86,255.19  44,381.48  40,000.00  4,381.48   9,90,636.67
       9  9,90,636.67  44,578.65  40,000.00  4,578.65   9,95,215.32
      10  9,95,215.32  44,784.68  40,000.00  4,784.68  10,00,000.00

Book value of a 8% bond of 10,00,000 after 4 coupons, at 9%, effective interest

  first book value     10,00,000 x 8 / 100 / 2 x (1 - 1 / (1 + 9 / 100 / 2)^10) / (9 / 100 / 2) + 10,00,000 / (1 + 9 / 100 / 2)^10, rounded
                                                          = 9,60,436.41
                       the price at which the yield is 9%
  coupon               10,00,000 x 8 / 100 / 2, rounded   = 40,000.00
  interest 1           9,60,436.41 x 9 / 100 / 2, rounded = 43,219.64
  book value after 1   9,60,436.41 + 43,219.64 - 40,000   = 9,63,656.05
  interest 2           9,63,656.05 x 9 / 100 / 2, rounded = 43,364.52
  book value after 2   9,63,656.05 + 43,364.52 - 40,000   = 9,67,020.57
  interest 3           9,67,020.57 x 9 / 100 / 2, rounded = 43,515.93
  book value after 3   9,67,020.57 + 43,515.93 - 40,000   = 9,70,536.50
  interest 4           9,70,536.5 x 9 / 100 / 2, rounded  = 43,674.14
  book value after 4   9,70,536.5 + 43,674.14 - 40,000    = 9,74,210.64
  book value           after 4 coupons                    = 9,74,210.64
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bond_book_value?amount=1000000&coupon=8&percent=9&count=10&after=4)

## bond_return_sources

**Where does the return of a bond come from: coupons, interest on them, or its price?** It gives the whole gain in money for a face value of 100, rounded. Bought and sold on coupon days. coupons: count x coupon / m, where m is how many coupons a year has. interest on coupons: what the coupons have grown to on the last day, each one put away at reinvest_percent / 100 / m a period, less the coupons. price: sold - price. Each one is rounded, and the gain is their sum. The table "Sources" has the rows coupons, interest on coupons, price and total, with the columns source, money and share (in percent of the gain; empty when the gain is not above 0).

| Input | |
|---|---|
| `price` | What was paid for a face value of 100, above 0 |
| `coupon` | The interest of the bond in percent a year of the face value, 0 or more |
| `reinvest_percent` | The rate at which the coupons are put away, in percent a year, with interest added as often as the coupon is paid |
| `sold` | The price at the end, or 100 when it is held until it is paid back |
| `count` | How many coupons are received, from 1 to 1200; the last one on the day of the sale |
| `every` | How often the coupon is paid; the yield is compounded as often. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance bond_return_sources --price 95 --coupon 8 --reinvest_percent 6 --sold 100 --count 10
```

```
Where the return of a 8% bond comes from, bought at 95 and ended at 100 after 10 coupons

Sources

  source               money   share
  coupons              40.00   78.65
  interest on coupons   5.86   11.52
  price                 5.00    9.83

  total                50.86  100.00

Where the return of a 8% bond comes from, bought at 95 and ended at 100 after 10 coupons

  coupons               8 / 2 x 10, rounded                                                      = 40.00
  interest on coupons   8 / 2 x ((1 + 6 / 100 / 2)^10 - 1) / (6 / 100 / 2) - 8 / 2 x 10, rounded = 5.86
  price                 100 - 95, rounded                                                        = 5.00
  gain                  40 + 5.86 + 5                                                            = 50.86
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bond_return_sources?price=95&coupon=8&reinvest_percent=6&sold=100&count=10)

## bond_holding_return

**What did I earn on a bond that I held for a while?** It gives the return for the whole time in percent: (sold_clean + accrued interest then + coupons in between) / (clean + accrued interest at the start) x 100 - 100. settle is the day of the purchase. The coupons after settle up to sold_on count, that of sold_on too, and no interest on them. Accrued interest is counted as accrued_interest does it, and it is 0 on a coupon day. When sold_on is the maturity, sold_clean is what is paid back for 100. The working has "paid", "coupons", "received", "return" and "return a year" (return x 365 / real days, without interest on interest).

| Input | |
|---|---|
| `bond` | Which kind of bond. `indian` (a bond of the Indian government, a coupon every half-year, 30E/360), `treasury` (a United States Treasury note or bond; also give part_period), `own` (another bond; also give every, days and part_period) |
| `maturity` | The day on which the bond is paid back |
| `coupon` | The interest of the bond in percent a year of a face value of 100 |
| `settle` | The day on which the bond is paid for and changes hands |
| `clean` | The quoted price for a face value of 100, without accrued interest |
| `sold_on` | The day on which it was sold, after settle and not after the maturity |
| `sold_clean` | The quoted price then, without accrued interest |
| `day` | What every month means when the first date is at the end of its month. `same` (the same day, or the last day of a month that is too short), `last` (always the last day of the month); left out: `same` |
| `accrued` | How the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |
| `part_period` | Only for treasury and own: how a part of a coupon period is discounted. `compound` (interest on interest), `end` (the same, but simple interest when one coupon is left, as spreadsheets do), `simple` (simple interest, as the US Treasury prices new notes); may be left out |
| `every` | Only for own: how often the coupon is paid. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); may be left out |
| `days` | Only for own: how days in a coupon period are counted. `euro` (months of 30 days, 30E/360), `bond` (months of 30 days, 30/360), `actual` (real days over the real period); may be left out |

```sh
blood-finance bond_holding_return --bond indian --maturity 2034-10-07 --coupon 6.79 --settle 2025-07-24 --clean 102.5 --sold_on 2026-07-24 --sold_clean 103.1
```

```
Return of a 6.79% bond until 2034-10-07, a coupon every half-year, from 2025-07-24 to 2026-07-24

  paid            102.5 + 2.018138888889                          = 104.518138888889
                  the price and 107 of 180 days of accrued interest
  coupons         2 x 3.395                                       = 6.79
  received        103.1 + 2.018138888889 + 6.79                   = 111.908138888889
                  the price at the end, the accrued interest then, and the coupons
  return          111.908138888889 / 104.518138888889 x 100 - 100 = 7.070543%
  return a year   7.070543045027 x 365 / 365                      = 7.070543%
                  without interest on interest
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bond_holding_return?bond=indian&maturity=2034-10-07&coupon=6.79&settle=2025-07-24&clean=102.5&sold_on=2026-07-24&sold_clean=103.1)

## bond_total_return

**What does a bond earn a year when the coupons are put away at another rate (total return)?** It gives the return in percent a year, compounded as often as the coupon is paid: ((money at the end / price)^(1 / count) - 1) x m x 100, where m is how many coupons a year has. The money at the end is sold and all coupons, each one grown at reinvest_percent / 100 / m a period from its day to the last day. Bought and sold on coupon days. The working has "coupons at the end", "money at the end", "return" and "once a year" (the same return compounded once a year).

| Input | |
|---|---|
| `price` | What was paid for a face value of 100, above 0 |
| `coupon` | The interest of the bond in percent a year of the face value, 0 or more |
| `reinvest_percent` | The rate at which the coupons are put away, in percent a year, with interest added as often as the coupon is paid |
| `sold` | The price at the end, or 100 when it is held until it is paid back; 0 or more |
| `count` | How many coupons are received, from 1 to 1200; the last one on the day of the sale |
| `every` | How often the coupon is paid; the yield is compounded as often. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |

```sh
blood-finance bond_total_return --price 95 --coupon 8 --reinvest_percent 6 --sold 100 --count 10
```

```
Return a year of a 8% bond from 95 to 100 after 10 coupons, with the coupons put away at 6%

  coupons at the end   8 / 2 x ((1 + 6 / 100 / 2)^10 - 1) / (6 / 100 / 2) = 45.855517245883
  money at the end     100 + 45.855517245883                              = 145.855517245883
  return               ((145.855517245883 / 95)^(1/10) - 1) x 200         = 8.76126571%
                       a year, compounded 2 times a year
  once a year          ((145.855517245883 / 95)^(2/10) - 1) x 100         = 8.95316516%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bond_total_return?price=95&coupon=8&reinvest_percent=6&sold=100&count=10)

## convertible_bond

**What is a bond worth at least that can be changed into shares (convertible bond)?** It gives the larger one of two values, on a coupon day: the bond value (coupons and amount, discounted with (1 + percent / 100 / m)^number, where m is how many coupons a year has) and the conversion value (shares x share_price). Both are rounded. The right to wait and choose later is worth more on top; no option model is in this number. The working has "bond value", "conversion value", "least value", "conversion price" (amount / shares), "price paid for a share" (price / shares), "premium over conversion value" and "premium over bond value" (both (price - value) / value, in percent). With a dividend, and when it is less than the coupon, also "years to earn the premium back": (price - conversion value) / (amount x coupon / 100 - shares x dividend).

| Input | |
|---|---|
| `amount` | The face value, which is paid back at the end; above 0 |
| `coupon` | The interest of the bond in percent a year of the face value, 0 or more |
| `percent` | The yield of a bond of the same kind that cannot be changed into shares, in percent a year, compounded as often as the coupon is paid |
| `count` | How many coupons are still to come, from 1 to 1200; today is a coupon day, and its coupon is paid already |
| `shares` | How many shares one bond becomes, above 0 |
| `share_price` | The price of one share now, above 0 |
| `price` | The price of the convertible bond now, for its face value amount, above 0 |
| `dividend` | The dividend of one share in a year, 0 or more. May be left out |
| `every` | How often the coupon is paid; the yield is compounded as often. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance convertible_bond --amount 1000 --coupon 5 --percent 8 --count 20 --shares 25 --share_price 36 --price 1050 --dividend 0.8
```

```
A 5% bond of 1,000 that can become 25 shares, at a price of 1,050

  coupon                           1,000 x 5 / 100 / 2                          = 25
  bond value before rounding       25 x (1 - 1 / (1 + 8 / 100 / 2)^20) / (8 / 100 / 2) + 1,000 / (1 + 8 / 100 / 2)^20
                                                                                = 796.1451
                                   what it would be worth without the right to change it
  bond value                       to 2 places, half up                         = 796.15
  conversion value                 25 x 36, rounded                             = 900.00
  conversion price                 1,000 / 25                                   = 40
                                   what one share costs in face value
  price paid for a share           1,050 / 25                                   = 42
  premium over conversion value    (1,050 - 900) / 900 x 100                    = 16.666667%
  premium over bond value          (1,050 - 796.15) / 796.15 x 100              = 31.884695%
  years to earn the premium back   (1,050 - 900) / (1,000 x 5 / 100 - 25 x 0.8) = 5
                                   the coupon is more than the dividends of the shares, and pays for the premium over time
  least value                      the larger one of 796.15 and 900.00          = 900.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#convertible_bond?amount=1000&coupon=5&percent=8&count=20&shares=25&share_price=36&price=1050&dividend=0.8)

## refunding

**Is it worth it to call back our bond and to borrow again at a lower rate (refunding)?** It gives what the company gains today, rounded; above 0 it is worth it. With t = tax_percent / 100. Paid now: amount x premium_percent / 100 x (1 - t), new_costs, and the interest of both bonds for the months in which both run, amount x old_percent / 1200 x overlap_months x (1 - t); less the tax saved on old costs, old_costs x t, which can be taken off at once. Saved each year for years: amount x (old_percent - new_percent) / 100 x (1 - t), and the tax on new_costs / years, less the tax on old_costs / years, which is lost. The yearly saving comes at the end of each year and is discounted with new_percent x (1 - t), the cost of the new bond after tax. Both bonds have the same amount and end on the same day. The working has "paid now", "saved each year", "worth of the savings" and "gain". Nothing but the gain is rounded.

| Input | |
|---|---|
| `amount` | The face value of the old bond, and of the new one; above 0 |
| `old_percent` | The coupon of the old bond in percent a year |
| `new_percent` | The coupon of the new bond in percent a year, above 0 |
| `years` | The years that are left, from 1 to 100 |
| `premium_percent` | What is paid on top when the old bond is called, in percent of amount. Left out: `0` |
| `new_costs` | What the new bond costs to sell, 0 or more; the tax takes it off in equal parts over the years. Left out: `0` |
| `old_costs` | The costs of the old bond that the tax has not taken off yet, 0 or more. Left out: `0` |
| `tax_percent` | The income tax of the company in percent, from 0 to below 100. Left out: `0` |
| `overlap_months` | For how many months both bonds run, 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance refunding --amount 60000000 --old_percent 15 --new_percent 12 --years 20 --premium_percent 10 --new_costs 2650000 --old_costs 2400000 --tax_percent 40 --overlap_months 1
```

```
A bond of 6,00,00,000 at 15% called back for one at 12%, 20 years left

  premium after tax        6,00,00,000 x 10 / 100 x 0.6                                             = 36,00,000
  interest for two bonds   6,00,00,000 x 15 / 1,200 x 1 x 0.6                                       = 4,50,000
  tax saved on old costs   24,00,000 x 0.4                                                          = 9,60,000
  paid now                 36,00,000 + 26,50,000 + 4,50,000 - 9,60,000                              = 57,40,000
  saved each year          6,00,00,000 x (15 - 12) / 100 x 0.6 + (26,50,000 - 24,00,000) / 20 x 0.4 = 10,85,000
                           interest after tax, and the tax on the costs that are spread over the years
  rate after tax           12 x 0.6                                                                 = 7.2%
  worth of the savings     10,85,000 x (1 - 1 / (1 + 7.2 / 100)^20) / (7.2 / 100)                   = 1,13,17,973.953692
  gain                     1,13,17,973.953692 - 57,40,000                                           = 55,77,973.9537
  rounded                  to 2 places, half up                                                     = 55,77,973.95
                           above 0, so it is worth it today; rates that fall further could make waiting better
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#refunding?amount=60000000&old_percent=15&new_percent=12&years=20&premium_percent=10&new_costs=2650000&old_costs=2400000&tax_percent=40&overlap_months=1)

## effective_duration

**How strongly does a price move when the payments themselves can change (effective duration)?** It gives the effective duration: (price_down - price_up) / (2 x price x points / 100). The three prices come from a model that knows how the payments change, such as calls. The working also has "effective convexity": (price_down + price_up - 2 x price) / (price x (points / 100)^2).

| Input | |
|---|---|
| `price` | The price now, with accrued interest, above 0 |
| `price_down` | The price when all rates are lower by points, above 0 |
| `price_up` | The price when all rates are higher by points, above 0 |
| `points` | The move in percentage points, above 0, such as 0.5 |

```sh
blood-finance effective_duration --price 101.5 --price_down 103.2 --price_up 99.1 --points 0.5
```

```
Effective duration at a price of 101.5, when rates move by 0.5 points

  effective convexity   (103.2 + 99.1 - 2 x 101.5) / (101.5 x (0.5 / 100)^2) = -275.862069
                        below 0: the price rises less than it falls, as with a bond that can be called
  effective duration    (103.2 - 99.1) / (2 x 101.5 x 0.5 / 100)             = 4.039409
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#effective_duration?price=101.5&price_down=103.2&price_up=99.1&points=0.5)

## key_rate_duration

**How strongly does a price move when only one point of the rate curve moves (key rates)?** It gives the sum of all key rate durations, which is close to the effective duration for a move of the whole curve. For each point of the curve its rate alone is moved down and up by points, all payments are valued again as price_on_curve does it, and its key rate duration is (price when down - price when up) / (2 x price x points / 100). Rates between the points move with their neighbours, as the input between says. The table "Key rates" has the columns years, percent, price when down, price when up and duration, and a last row total. Prices are not rounded.

| Input | |
|---|---|
| `flows` | The payments; 1200 at most |
| in each row: `years` | After how many years it comes, such as 0.5; 0 is today, and 100 is the most |
| in each row: `amount` | How much it is |
| `curve` | The spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point |
| in each row: `years` | The years of this point, above 0 and 100 at most; each one once |
| in each row: `percent` | The spot rate in percent a year, with interest added as compounding says |
| `points` | The move in percentage points, above 0. Left out: `0.01` |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |

```sh
blood-finance key_rate_duration --flows '1=6;2=6;3=6;5=106' --curve '1=5;2=5.5;5=6.2'
```

```
Key rate durations of 4 payments, each point moved by 0.01 points

Key rates

  years  percent  price when down  price when up  duration
      1        5        94.647792      94.646704  0.057500
      2      5.5        94.649230      94.645266  0.209417
      5      6.2        94.684681      94.609836  3.953922

  total                                           4.220838

Key rate durations of 4 payments, each point moved by 0.01 points

  price                 every payment at the rate of the curve = 94.6472478684
  duration at 1 year    (94.647792137950689561 - 94.646703702566667471) / (2 x 94.647247868428422134 x 0.01 / 100)
                                                               = 0.0575
  duration at 2 years   (94.649230208993331241 - 94.645266060614828873) / (2 x 94.647247868428422134 x 0.01 / 100)
                                                               = 0.209417
  duration at 5 years   (94.68468111723158326 - 94.609835551752899552) / (2 x 94.647247868428422134 x 0.01 / 100)
                                                               = 3.953922
  sum of all            the key rate durations added           = 4.220838
                        close to the effective duration, when the whole curve moves
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#key_rate_duration?flows=1%3D6%3B2%3D6%3B3%3D6%3B5%3D106&curve=1%3D5%3B2%3D5.5%3B5%3D6.2)
