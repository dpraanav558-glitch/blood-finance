# Rates over time

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## rate_curve

**Which rates for every length of time are hidden in market prices (spot rates, bootstrapping)?** It gives the spot rate of the last quote in percent. The quotes are worked through in the order of their years, and each one gives the spot rate at its years that makes its price right with the rates before it. deposit: simple interest, factor = price / (100 x (1 + percent / 100 x years)). spot: a rate that is known already, in the same compounding. bond: pays percent / m with every coupon and 100 at the end, where m is how many coupons a year has, and its price is the sum of all payments x their factors; coupons between the last known point and the end of the bond use the curve that goes to the new point. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Curve" has the columns years, factor, spot, forward and par. forward is the rate from the point before (or from today) to this one, in the same compounding: with n = how often interest is added, ((factor before / factor)^(1 / (n x years between)) - 1) x n x 100. par is the coupon at which a bond of these years costs 100, as par_rate gives it; it is empty when the years are no whole number of coupons (within 0.00001). Nothing is rounded. Also known as `zero_curve`.

| Input | |
|---|---|
| `quotes` | The market, from 1 to 100 quotes, each with other years |
| in each row: `kind` | What it is. `deposit` (money lent with simple interest, paid back once), `bond` (a bond with a coupon, on a coupon day), `spot` (a spot rate that is known) |
| in each row: `years` | The years until the end, above 0 and 50 at most; for a bond a whole number of coupons. Years within 0.00001 of one count as it, so 0.08333 is one month, and the bond ends exactly then |
| in each row: `percent` | The rate of the deposit, the coupon of the bond, or the spot rate, in percent a year |
| in each row: `price` | For a deposit or a bond: its price for 100, above 0. A bond at 100 is a par bond. Left out: `100` |
| `every` | How often interest is paid. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |

```sh
blood-finance rate_curve --quotes 'deposit=0.5=5;bond=1=5.4;bond=1.5=5.6;bond=2=6=100.3'
```

```
Spot rates from 4 quotes, interest added once a year

Curve

  years      factor      spot   forward       par
    0.5  0.97560976  5.062500  5.062500  5.000000
      1  0.94806089  5.478457  5.896061  5.400000
    1.5  0.92036695  5.688076  6.108564  5.600000
      2  0.89095036  5.943239  6.712430  5.839357

Spot rates from 4 quotes, interest added once a year

  factor after 0.5 years      100 / (100 x (1 + 5 / 100 x 0.5))              = 0.975609756097561
                              a deposit with simple interest
  spot rate after 0.5 years   ((1 / 0.975609756097561)^(1 / 0.5) - 1) x 100  = 5.0625%
  factor after 1 year         (100 - 2.7 x 0.97560975609756) / (100 + 2.7)   = 0.9480608924881849
                              a bond: 0.97560975609756 are the factors of its earlier coupons together
  spot rate after 1 year      ((1 / 0.9480608924881849)^(1 / 1) - 1) x 100   = 5.47845691%
  factor after 1.5 years      (100 - 2.8 x 1.92367064858575) / (100 + 2.8)   = 0.9203669473147851
                              a bond: 1.92367064858575 are the factors of its earlier coupons together
  spot rate after 1.5 years   ((1 / 0.9203669473147851)^(1 / 1.5) - 1) x 100 = 5.68807576%
  factor after 2 years        (100.3 - 3 x 2.84403759590053) / (100 + 3)     = 0.8909503612844506
                              a bond: 2.84403759590053 are the factors of its earlier coupons together
  spot rate after 2 years     ((1 / 0.8909503612844506)^(1 / 2) - 1) x 100   = 5.94323885%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rate_curve?quotes=deposit%3D0.5%3D5%3Bbond%3D1%3D5.4%3Bbond%3D1.5%3D5.6%3Bbond%3D2%3D6%3D100.3)

## forward_rate

**Which rate for a later time is hidden in the rates of today (forward rate)?** It gives the forward rate in percent a year from after years_from to after years_to, in the same compounding as the curve: with n = how often interest is added, ((factor at years_from / factor at years_to)^(1 / (n x (years_to - years_from))) - 1) x n x 100, or ln(factor at years_from / factor at years_to) / (years_to - years_from) x 100 with continuous. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The working also has the two spot rates and the two factors.

| Input | |
|---|---|
| `curve` | The spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point |
| in each row: `years` | The years of this point, above 0 and 100 at most; each one once |
| in each row: `percent` | The spot rate in percent a year, with interest added as compounding says |
| `years_from` | When the later loan starts, 0 or more |
| `years_to` | When it ends, after years_from and 100 at most |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |

```sh
blood-finance forward_rate --curve '1=5;2=6' --years_from 1 --years_to 2
```

```
Forward rate from 1 to 2 years, interest added once a year

  rate after 1 year      the point after 1 years                                             = 5%
  factor after 1 year    1 / (1 + 5 / 100)^1                                                 = 0.9523809523809524
  rate after 2 years     the point after 2 years                                             = 6%
  factor after 2 years   1 / (1 + 6 / 100)^2                                                 = 0.8899964400142399
  forward rate           ((0.9523809523809524 / 0.8899964400142399)^(1 / (2 - 1)) - 1) x 100 = 7.00952381%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#forward_rate?curve=1%3D5%3B2%3D6&years_from=1&years_to=2)

## par_rate

**Which coupon must a new bond pay so that it costs exactly 100 (par rate)?** It gives the coupon in percent a year: m x (1 - last factor) / (the sum of the factors at all coupons) x 100, where m is how many coupons a year has. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous.

| Input | |
|---|---|
| `curve` | The spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point |
| in each row: `years` | The years of this point, above 0 and 100 at most; each one once |
| in each row: `percent` | The spot rate in percent a year, with interest added as compounding says |
| `years` | The years of the bond; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years. Years within 0.00001 of a whole number of payments count as that number, so 0.08333 is one month |
| `every` | How often interest is paid. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |

```sh
blood-finance par_rate --curve '1=5;2=6;3=6.5' --years 3 --every year
```

```
Coupon of a bond that costs 100, 3 years, a coupon every year

  last factor          the discount factor after 3 years                      = 0.82784909180298
                       interest added once a year
  sum of the factors   0.95238095238095 + 0.88999644001424 + 0.82784909180298 = 2.67022648419817
  par rate             1 x (1 - 0.82784909180298) / 2.67022648419817 x 100    = 6.44705268%
  check                the price of a bond with this coupon                   = 100
                       a second way to work it out: both agree to 16 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#par_rate?curve=1%3D5%3B2%3D6%3B3%3D6.5&years=3&every=year)

## price_on_curve

**What are payments worth today when each time has its own rate?** It gives the worth today, rounded: the sum of amount x factor. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous; the rate is that of the curve at t, with spread added. The table "Payments" has the columns years, amount, rate (with the spread), factor and worth today.

| Input | |
|---|---|
| `flows` | The payments; 1200 at most |
| in each row: `years` | After how many years it comes, such as 0.5; 0 is today, and 100 is the most |
| in each row: `amount` | How much it is |
| `curve` | The spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point |
| in each row: `years` | The years of this point, above 0 and 100 at most; each one once |
| in each row: `percent` | The spot rate in percent a year, with interest added as compounding says |
| `spread` | Percentage points on top of every rate, for the risk of the borrower. Left out: `0` |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance price_on_curve --flows '1=6;2=6;3=106' --curve '1=5;2=6;3=6.5'
```

```
Worth today of 3 payments on a curve of rates

Payments

  years  amount  rate      factor  worth today
      1       6     5  0.95238095       5.7143
      2       6     6  0.88999644       5.3400
      3     106   6.5  0.82784909      87.7520

Worth today of 3 payments on a curve of rates

  after 1 year    6 / (1 + 5 / 100)^1     = 5.71428571
  after 2 years   6 / (1 + 6 / 100)^2     = 5.33997864
  after 3 years   106 / (1 + 6.5 / 100)^3 = 87.75200373
  worth today     all 3 payments added    = 98.8063
  rounded         to 2 places, half up    = 98.81
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_on_curve?flows=1%3D6%3B2%3D6%3B3%3D106&curve=1%3D5%3B2%3D6%3B3%3D6.5)

## curve_rate

**What is the rate between two points of a rate curve?** It gives the spot rate at years in percent a year. With between=rates it lies on a straight line between the two points next to it. With between=factors the logarithm of the discount factor lies on a straight line, and the rate follows from it. Before the first point and after the last one the rate is that of the nearest point. The working also has "factor", the discount factor. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous.

| Input | |
|---|---|
| `curve` | The spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point |
| in each row: `years` | The years of this point, above 0 and 100 at most; each one once |
| in each row: `percent` | The spot rate in percent a year, with interest added as compounding says |
| `years` | The time that is asked for, above 0 and 100 at most |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |

```sh
blood-finance curve_rate --curve '1=5;2=6;5=7' --years 3
```

```
Spot rate after 3 years, interest added once a year

  rate after 3 years   6 + (7 - 6) x (3 - 2) / (5 - 2)                         = 6.333333333333%
  factor               1 / (1 + 6.3333333333333333 / 100)^3                    = 0.8317479037411374
  check                the rate that belongs to a factor of 0.8317479037411374 = 6.333333
                       a second way to work it out: both agree to 14 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#curve_rate?curve=1%3D5%3B2%3D6%3B5%3D7&years=3)

## curve_spread

**By how much does a bond yield more than a curve of safe rates (spread over the curve)?** It gives the spread in percentage points that must be added to every rate of the curve so that the payments are worth price: the one at which price_on_curve, before rounding, gives this price. No payment may be below 0, so there is only one. It is searched between -50 and 1000 points. Also known as `z_spread`.

| Input | |
|---|---|
| `flows` | The payments, none below 0, and one after today; 1200 at most |
| in each row: `years` | After how many years it comes, such as 0.5; 0 is today, and 100 is the most |
| in each row: `amount` | How much it is |
| `price` | What the payments cost today, with accrued interest; above 0 |
| `curve` | The spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point |
| in each row: `years` | The years of this point, above 0 and 100 at most; each one once |
| in each row: `percent` | The spot rate in percent a year, with interest added as compounding says |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |

```sh
blood-finance curve_spread --flows '1=6;2=6;3=106' --price 97 --curve '1=5;2=6;3=6.5'
```

```
Spread over a curve of rates, for 3 payments at a price of 97

  worth without a spread   every payment at the rate of the curve                         = 98.80626809
  spread                   what is added to every rate, so that the payments are worth 97 = 0.6963944933
                           in percentage points, interest added once a year; a higher spread makes every payment worth less, so there is only one
  check                    the worth with this spread                                     = 97
                           a second way to work it out: both agree to 14 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#curve_spread?flows=1%3D6%3B2%3D6%3B3%3D106&price=97&curve=1%3D5%3B2%3D6%3B3%3D6.5)

## interest_swap

**What is an interest rate swap worth, and which fixed rate would be fair?** It gives what the swap is worth today for the one who asks, rounded, on a day of payment: the fixed side less the floating side for side=gets_fixed, and the other way round for pays_fixed. Both sides pay on the same days. Fixed: amount x percent / 100 / m; floating: amount x the forward rate / 100 / m, or float_percent for the next payment when it is given. The forward rate of a period is (factor at its start / factor at its end - 1) x m x 100, where m is how many payments a year has. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Payments" has the columns years, factor, fixed, forward (in percent), floating and worth (the worth today of this payment to the one who asks). The working has "fixed side", "floating side", "worth" and "fair rate": the fixed rate in percent at which the swap is worth 0. Only the worth is rounded.

| Input | |
|---|---|
| `amount` | The loan that the swap is for; it is never paid itself, above 0 |
| `percent` | The fixed rate in percent a year |
| `side` | What the one who asks does. `pays_fixed` (pays the fixed rate and gets the floating one, as a company with a floating loan that wants a fixed one), `gets_fixed` (gets the fixed rate and pays the floating one) |
| `years` | The years that are left; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years. Years within 0.00001 of a whole number of payments count as that number, so 0.08333 is one month |
| `curve` | The spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point |
| in each row: `years` | The years of this point, above 0 and 100 at most; each one once |
| in each row: `percent` | The spot rate in percent a year, with interest added as compounding says |
| `every` | How often interest is paid. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `float_percent` | The floating rate of the next payment in percent a year, when it was fixed already. May be left out |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance interest_swap --amount 10000000 --percent 6 --side pays_fixed --years 3 --curve '1=5;2=6;3=6.5' --every year
```

```
Swap of 10000000 for 3 years, paying 6% fixed

Payments

  years      factor        fixed   forward     floating        worth
      1  0.95238095  6,00,000.00  5.000000  5,00,000.00   -95,238.10
      2  0.88999644  6,00,000.00  7.009524  7,00,952.38    89,847.26
      3  0.82784909  6,00,000.00  7.507087  7,50,708.66  1,24,764.03

Swap of 1,00,00,000 for 3 years, paying 6% fixed

  sum of the factors   0.952380952380952381 + 0.889996440014239943 + 0.8278490918029797807       = 2.6702264841981721047
                       what 1 at every payment is worth today
  fixed side           1,00,00,000 x 6 / 100 / 1 x 2.6702264841981721047                         = 16,02,135.8905189032628
  floating side        1,00,00,000 x (1 - 0.8278490918029797807)                                 = 17,21,509.0819702021928
                       all forward rates, each discounted, add up to 1 less the last factor
  worth                17,21,509.0819702021928 - 16,02,135.8905189032628                         = 1,19,373.1915
  rounded              to 2 places, half up                                                      = 1,19,373.19
  fair rate            17,21,509.0819702021928 / (1,00,00,000 x 2.6702264841981721047 / 1) x 100 = 6.44705268%
                       the fixed rate at which both sides are worth the same
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#interest_swap?amount=10000000&percent=6&side=pays_fixed&years=3&curve=1%3D5%3B2%3D6%3B3%3D6.5&every=year)

## forward_rate_agreement

**What is paid for a forward rate agreement (FRA) when its day comes?** It gives what the one who asks gets, rounded; below 0 it is paid. It is paid at the start of the time, so it is discounted: amount x (market_percent - percent) / 100 x days / year_days / (1 + market_percent / 100 x days / year_days) for side=buyer, and the same with the other sign for seller. The working also has "difference at the end", the same before it is discounted. Also known as `fra`.

| Input | |
|---|---|
| `amount` | The loan that it is for, above 0 |
| `percent` | The agreed rate in percent a year |
| `market_percent` | The reference rate on the day on which it is fixed, in percent a year |
| `days` | The days of the loan, from 1 to 3660 |
| `side` | What the one who asks is. `buyer` (wants to borrow, and gets money when the rate has risen), `seller` (wants to lend, and gets money when the rate has fallen) |
| `year_days` | The days of a year: 360 or 365. Left out: `360` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance forward_rate_agreement --amount 10000000 --percent 6 --market_percent 6.8 --days 91 --side buyer
```

```
Forward rate agreement over 1,00,00,000 at 6%, for the buyer

  difference at the end   1,00,00,000 x (6.8 - 6) / 100 x 91 / 360                              = 20,222.22222222
                          what the other rate costs or saves over the time of the loan
  payment                 1,00,00,000 x (6.8 - 6) / 100 x 91 / 360 / (1 + 6.8 / 100 x 91 / 360) = 19,880.4985
  rounded                 to 2 places, half up                                                  = 19,880.50
                          paid at the start of the loan, and so discounted
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#forward_rate_agreement?amount=10000000&percent=6&market_percent=6.8&days=91&side=buyer)

## rate_cap

**What does it cost to make sure that the rate of a loan never goes above a limit (cap)?** It gives the price of the cap today. Every period but the first one has an option of its own; the rate of the first period is known today, so nothing is paid for it. The forward rate of a period is (factor at its start / factor at its end - 1) x m x 100, where m is how many payments a year has. With F the forward rate and K the strike as parts of 1, s = volatility / 100 and T the years until the period starts: d1 = (ln(F / K) + s^2 x T / 2) / (s x T^(1/2)) and d2 = d1 - s x T^(1/2). It is paid at the end of the period. This is Black's model, and every forward rate must be above 0. Each option is rounded, and the value is their sum. One option (caplet) is worth amount / m x factor at the end of the period x (F x N(d1) - K x N(d2)). The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Periods" has the columns from (years), to, forward (in percent), factor and price.

| Input | |
|---|---|
| `amount` | The loan, above 0 |
| `strike` | The agreed rate in percent a year, above 0 |
| `volatility` | How strongly the forward rates move, in percent a year, above 0; the same one for all periods |
| `years` | How long it lasts, 2 payments at least; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years. Years within 0.00001 of a whole number of payments count as that number, so 0.08333 is one month |
| `curve` | The spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point |
| in each row: `years` | The years of this point, above 0 and 100 at most; each one once |
| in each row: `percent` | The spot rate in percent a year, with interest added as compounding says |
| `every` | How often interest is paid. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance rate_cap --amount 10000000 --strike 6.5 --volatility 20 --years 3 --curve '1=5;2=6;3=6.5' --every year
```

```
Price of a cap at 6.5% on 10000000 for 3 years

Periods

  from  to   forward      factor        price
     1   2  7.009524  0.88999644    73,916.50
     2   3  7.507087  0.82784909  1,15,095.38

Price of a cap at 6.5% on 1,00,00,000 for 3 years

  forward rate of period 2   1 x (0.952380952380952381 / 0.889996440014239943 - 1)  = 0.070095238095238095238095
  d1 of period 2             (ln(0.070095238095238095238095 / (6.5 / 100)) + (20 / 100)^2 x 1 / 2) / (20 / 100 x 1^(1/2))
                                                                                    = 0.477337958348807201
  d2 of period 2             0.477337958348807201 - 20 / 100 x 1^(1/2)              = 0.277337958348807201
  price of period 2          1,00,00,000 / 1 x 0.889996440014239943 x (0.070095238095238095238095 x N(0.477337958348807201) - 6.5 / 100 x N(0.277337958348807201))
                                                                                    = 73,916.495831
  forward rate of period 3   1 x (0.889996440014239943 / 0.8278490918029797807 - 1) = 0.075070865966536133855465
  d1 of period 3             (ln(0.075070865966536133855465 / (6.5 / 100)) + (20 / 100)^2 x 2 / 2) / (20 / 100 x 2^(1/2))
                                                                                    = 0.650698317331808267
  d2 of period 3             0.650698317331808267 - 20 / 100 x 2^(1/2)              = 0.367855604857189257
  price of period 3          1,00,00,000 / 1 x 0.8278490918029797807 x (0.075070865966536133855465 x N(0.650698317331808267) - 6.5 / 100 x N(0.367855604857189257))
                                                                                    = 1,15,095.378899
  price                      73,916.5 + 1,15,095.38                                 = 1,89,011.88
                             each period rounded to 2 places, half up; the first period has no option, because its rate is known
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rate_cap?amount=10000000&strike=6.5&volatility=20&years=3&curve=1%3D5%3B2%3D6%3B3%3D6.5&every=year)

## rate_floor

**What does it cost to make sure that a rate never goes below a limit (floor)?** It gives the price of the floor today. Every period but the first one has an option of its own; the rate of the first period is known today, so nothing is paid for it. The forward rate of a period is (factor at its start / factor at its end - 1) x m x 100, where m is how many payments a year has. With F the forward rate and K the strike as parts of 1, s = volatility / 100 and T the years until the period starts: d1 = (ln(F / K) + s^2 x T / 2) / (s x T^(1/2)) and d2 = d1 - s x T^(1/2). It is paid at the end of the period. This is Black's model, and every forward rate must be above 0. Each option is rounded, and the value is their sum. One option (floorlet) is worth amount / m x factor at the end of the period x (K x N(-d2) - F x N(-d1)). The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Periods" has the columns from (years), to, forward (in percent), factor and price.

| Input | |
|---|---|
| `amount` | The loan, above 0 |
| `strike` | The agreed rate in percent a year, above 0 |
| `volatility` | How strongly the forward rates move, in percent a year, above 0; the same one for all periods |
| `years` | How long it lasts, 2 payments at least; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years. Years within 0.00001 of a whole number of payments count as that number, so 0.08333 is one month |
| `curve` | The spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point |
| in each row: `years` | The years of this point, above 0 and 100 at most; each one once |
| in each row: `percent` | The spot rate in percent a year, with interest added as compounding says |
| `every` | How often interest is paid. `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `half-year` |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |
| `between` | How the curve goes between two points. `rates` (a straight line between the two rates), `factors` (a straight line between the logarithms of the two discount factors, so that the forward rate stays the same between them); left out: `rates` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance rate_floor --amount 10000000 --strike 6.5 --volatility 20 --years 3 --curve '1=5;2=6;3=6.5' --every year
```

```
Price of a floor at 6.5% on 10000000 for 3 years

Periods

  from  to   forward      factor      price
     1   2  7.009524  0.88999644  28,569.06
     2   3  7.507087  0.82784909  31,723.81

Price of a floor at 6.5% on 1,00,00,000 for 3 years

  forward rate of period 2   1 x (0.952380952380952381 / 0.889996440014239943 - 1)  = 0.070095238095238095238095
  d1 of period 2             (ln(0.070095238095238095238095 / (6.5 / 100)) + (20 / 100)^2 x 1 / 2) / (20 / 100 x 1^(1/2))
                                                                                    = 0.477337958348807201
  d2 of period 2             0.477337958348807201 - 20 / 100 x 1^(1/2)              = 0.277337958348807201
  price of period 2          1,00,00,000 / 1 x 0.889996440014239943 x (6.5 / 100 x N(-0.277337958348807201) - 0.070095238095238095238095 x N(-0.477337958348807201))
                                                                                    = 28,569.058174
  forward rate of period 3   1 x (0.889996440014239943 / 0.8278490918029797807 - 1) = 0.075070865966536133855465
  d1 of period 3             (ln(0.075070865966536133855465 / (6.5 / 100)) + (20 / 100)^2 x 2 / 2) / (20 / 100 x 2^(1/2))
                                                                                    = 0.650698317331808267
  d2 of period 3             0.650698317331808267 - 20 / 100 x 2^(1/2)              = 0.367855604857189257
  price of period 3          1,00,00,000 / 1 x 0.8278490918029797807 x (6.5 / 100 x N(-0.367855604857189257) - 0.075070865966536133855465 x N(-0.650698317331808267))
                                                                                    = 31,723.806458
  price                      28,569.06 + 31,723.81                                  = 60,292.87
                             each period rounded to 2 places, half up; the first period has no option, because its rate is known
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rate_floor?amount=10000000&strike=6.5&volatility=20&years=3&curve=1%3D5%3B2%3D6%3B3%3D6.5&every=year)

## rate_futures_hedge

**How many interest rate futures protect a loan, and which rate do I end up with?** It gives the number of contracts: amount / contract_amount x months / contract_months, rounded by round. A borrower sells them, a lender buys them. When price_then and percent_then are given, the working also has "interest" (amount x percent_then / 100 x months / 12), "gain on futures" (contracts x contract_amount x (price_now - price_then) / 100 x contract_months / 12 for a borrower; for a lender price_then - price_now) and "rate in the end": for a borrower (interest - gain) and for a lender (interest + gain), divided by amount x months / 12, in percent a year. Prices are 100 less the rate.

| Input | |
|---|---|
| `amount` | The loan, or the money to be lent, above 0 |
| `months` | For how many months, above 0 |
| `side` | What the one who asks does. `borrow` (will borrow, and fears higher rates), `lend` (will lend, and fears lower rates) |
| `contract_amount` | The amount of one contract, above 0. Left out: `1000000` |
| `contract_months` | The months of one contract, above 0. Left out: `3` |
| `price_now` | The price of the futures now, such as 93.5; needed with price_then. May be left out |
| `price_then` | Their price when the loan starts and the futures are closed. May be left out |
| `percent_then` | The rate in percent a year at which the loan is really made then. May be left out |
| `round` | How the number of contracts is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `0` |

```sh
blood-finance rate_futures_hedge --amount 20000000 --months 6 --side borrow --price_now 94 --price_then 92.8 --percent_then 7.1
```

```
Futures to protect a loan of 2,00,00,000 for 6 months

  contracts         2,00,00,000 / 10,00,000 x 6 / 3                      = 40
  rounded           to whole numbers, half up                            = 40
                    they are sold now, and bought back when the loan starts
  interest          2,00,00,000 x 7.1 / 100 x 6 / 12                     = 7,10,000
  gain on futures   40 x 10,00,000 x (94 - 92.8) / 100 x 3 / 12          = 1,20,000
  rate in the end   (7,10,000 - 1,20,000) / (2,00,00,000 x 6 / 12) x 100 = 5.9%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rate_futures_hedge?amount=20000000&months=6&side=borrow&price_now=94&price_then=92.8&percent_then=7.1)
