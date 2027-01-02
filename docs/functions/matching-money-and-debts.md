# Matching money and debts

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## cash_matching

**Which bonds do I buy so that they pay exactly what I owe, year after year (cash matching)?** It gives what the bonds cost together, rounded. It is worked out from the last debt back to the first one: in each period, what is owed less the coupons of the later bonds is paid by the bond that ends then, and its face value is that need / (1 + coupon / 100 / m), where m is how many periods a year has. Any face value can be bought. A bond whose end nobody needs is not bought. When the coupons of later bonds are more than what is owed, the rest is left over; it is shown, and not used for later debts. It is refused when a period needs money and no bond ends then. The table "Bonds" has the columns name, ends after, face value and cost, in the order of bonds, and a last row total. The table "Periods" has the columns period, owed, paid by bonds and left over. Only the cost of each bond is rounded, and the total is their sum.

| Input | |
|---|---|
| `debts` | What must be paid at the end of each period, in order, 0 or more; from 1 to 200, and the last one above 0 |
| `bonds` | The bonds that can be bought; not two that end in the same period |
| in each row: `name` | What it is; each name once |
| in each row: `price` | Its price now for a face value of 100, above 0 |
| in each row: `coupon` | Its interest in percent a year, 0 or more |
| in each row: `ends` | After how many periods it is paid back, from 1 on |
| `every` | How long a period is; the coupons are paid at the end of each. `month` (12 a year), `quarter` (4 a year), `half-year` (2 a year), `year` (one a year); left out: `year` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance cash_matching --debts '50000 60000 70000' --bonds 'A=99=5=1;B=98=5.5=2;C=97=6=3'
```

```
Bonds that pay 3 debts exactly, one period is a year

Bonds

  name   ends after  face value         cost
  A               1   41,063.18    40,652.55
  B               2   53,116.34    52,054.01
  C               3   66,037.74    64,056.60

  total                          1,56,763.16

Periods

  period    owed  paid by bonds  left over
       1  50,000      50,000.00       0.00
       2  60,000      60,000.00       0.00
       3  70,000      70,000.00       0.00

Bonds that pay 3 debts exactly, one period is a year

  face value of C   (70,000 - 0) / (1 + 6 / 100)                    = 66,037.7358490566
                    period 3: what is owed, less the coupons of the later bonds
  face value of B   (60,000 - 3,962.264150943396) / (1 + 5.5 / 100) = 53,116.337297684
                    period 2: what is owed, less the coupons of the later bonds
  face value of A   (50,000 - 6,883.662702316015) / (1 + 5 / 100)   = 41,063.1783787467
                    period 1: what is owed, less the coupons of the later bonds
  cost of A         41,063.1783787467 x 99 / 100, rounded           = 40,652.55
  cost of B         53,116.337297684 x 98 / 100, rounded            = 52,054.01
  cost of C         66,037.7358490566 x 97 / 100, rounded           = 64,056.60
  cost              40,652.55 + 52,054.01 + 64,056.6                = 1,56,763.16
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cash_matching?debts=50000%2060000%2070000&bonds=A%3D99%3D5%3D1%3BB%3D98%3D5.5%3D2%3BC%3D97%3D6%3D3)

## immunise

**Is my money protected when rates move (immunisation)?** It gives what the assets are worth today, not rounded. Every amount is divided by (1 + percent / 100 / n)^(n x years), where n is how often interest is added in a year, or multiplied with e^(-percent / 100 x years) with continuous. When no asset has an amount, there must be exactly two of them, and then both amounts are worked out so that worth and duration fit those of the debts; an amount below 0 is refused. The table "Sides" has the rows assets and debts, with the columns side, worth today, duration (Macaulay's, in years) and convexity (the average of years x years, weighted with the worth). The table "Assets" has the columns years, amount and worth today. The table "Tests" has the columns test and answer (yes or no), with the rows: "worth fits", "duration fits" (worth x duration of both sides), both yes when they differ by less than a millionth of the debts' number; "convexity is larger" (that of the assets, by more than a millionth); "Redington" (all three: protected against small moves); "full" (protected against a move of any size that is the same for all years: worth and duration fit, and all debts come on one day).

| Input | |
|---|---|
| `assets` | The money that comes in; 1200 at most |
| in each row: `years` | After how many years it comes, 0 or more and 100 at most |
| in each row: `amount` | How much it is, above 0; leave it out for both of two assets, and it is worked out. May be left out |
| `debts` | What must be paid; 1200 at most |
| in each row: `years` | After how many years, 0 or more and 100 at most |
| in each row: `amount` | How much it is, above 0 |
| `percent` | The rate in percent a year, the same for all years |
| `compounding` | How often interest is added in a year. `year` (once a year), `half-year` (twice a year), `quarter` (4 times a year), `month` (12 times a year), `continuous` (all the time, so money grows by e^(rate x years)); left out: `year` |

```sh
blood-finance immunise --assets '2;8' --debts 5=1000000 --percent 7
```

```
Protection against a move of rates, at 7%, interest added once a year

Sides

  side    worth today  duration  convexity
  assets  7,12,986.18  5.000000  34.000000
  debts   7,12,986.18  5.000000  25.000000

Assets

  years       amount  worth today
      2  4,08,148.94  3,56,493.09
      8  6,12,521.50  3,56,493.09

Tests

  test                 answer
  worth fits           yes
  duration fits        yes
  convexity is larger  yes
  Redington            yes
  full                 yes

Protection against a move of rates, at 7%, interest added once a year

  worth of the debts       10,00,000 / (1 + 7 / 100)^5                               = 7,12,986.1794836684
  duration of the debts    the years of the only one                                 = 5
  asset after 2 years      7,12,986.1794836684 x (8 - 5) / (8 - 2) x (1 + 7 / 100)^2 = 4,08,148.93844543
                           so that worth and duration are those of the debts
  asset after 8 years      7,12,986.1794836684 x (2 - 5) / (2 - 8) x (1 + 7 / 100)^8 = 6,12,521.5
                           so that worth and duration are those of the debts
  duration of the assets   their years, weighted with their worth                    = 5
  worth of the assets      all 2 assets, each one discounted                         = 7,12,986.1794836684
                           protected, as long as rates move by the same for all years
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#immunise?assets=2%3B8&debts=5%3D1000000&percent=7)

## maturity_gap

**How much more money than debts gets a new rate or comes due in each stretch of time (gap)?** It gives the gap of all stretches together: all assets less all debts. The table "Gaps" has the columns time, assets, debts, gap (assets - debts), gap so far (this gap and all before it), and ratio (assets / debts, empty when there are no debts), and a last row total, where gap so far is empty. The working has "assets", "debts", "gap", and "lowest gap so far" and "highest gap so far". These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `times` | The stretches of time in order, from 1 to 200 |
| in each row: `name` | The stretch, such as up to 3 months; each name once |
| in each row: `assets` | The assets that come due or get a new rate in it, 0 or more |
| in each row: `debts` | The debts that come due or get a new rate in it, 0 or more |

```sh
blood-finance maturity_gap --times 'up to 3 months=400=650;3 to 12 months=300=350;1 to 5 years=700=300;later=200=100'
```

```
Gap between assets and debts over time

Gaps

  time            assets  debts   gap  gap so far   ratio
  up to 3 months     400    650  -250        -250  0.6154
  3 to 12 months     300    350   -50        -300  0.8571
  1 to 5 years       700    300   400         100  2.3333
  later              200    100   100         200  2.0000

  total            1,600  1,400   200              1.1429

Gap between assets and debts over time

  assets               400 + 300 + 700 + 200                            = 1,600
  debts                650 + 350 + 300 + 100                            = 1,400
  lowest gap so far    the lowest of the sums from the first stretch on = -300
                       until then more debts than assets get a new rate, so higher rates cost income
  highest gap so far   the highest of these sums                        = 200
  gap                  1,600 - 1,400                                    = 200
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#maturity_gap?times=up%20to%203%20months%3D400%3D650%3B3%20to%2012%20months%3D300%3D350%3B1%20to%205%20years%3D700%3D300%3Blater%3D200%3D100)

## rate_shock

**What does a sudden move of rates do to my yearly income and to what I own?** It gives the change of what is owned (assets less debts), rounded. Each line changes its worth by -amount x duration x points / 100 + amount x convexity x points x points / 20000, and the income of the next 12 months by amount x points / 100 x (12 - reset_months) / 12 when it gets a new rate after reset_months, and by 0 when that is 12 or more or is left out. Debts count with the other sign. The table "Lines" has the columns name, kind, amount, change of income and change of worth, and a last row total, where the amount is assets less debts. Each cell is rounded, and the totals are their sums. The working has "change of income" and "change of worth", and when assets less debts is above 0 also "change of worth in percent" of it.

| Input | |
|---|---|
| `lines` | The assets and debts, from 1 to 1000 |
| in each row: `name` | What it is |
| in each row: `kind` | What it is. `asset` (money that is owned or lent), `debt` (money that is owed) |
| in each row: `amount` | What it is worth now, 0 or more |
| in each row: `duration` | Its modified duration, 0 or more |
| in each row: `reset_months` | After how many months it gets a new rate, 0 or more; leave it out for a rate that stays. May be left out |
| in each row: `convexity` | Its convexity. Left out: `0` |
| `points` | The move of all rates in percentage points, such as 2 or -2 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance rate_shock --lines 'Loans=asset=8000000=3.2=3;Bonds=asset=2000000=5.5;Deposits=debt=9000000=1.1=1' --points 2
```

```
A move of all rates by 2 points

Lines

  name      kind      amount  change of income  change of worth
  Loans     asset  80,00,000       1,20,000.00     -5,12,000.00
  Bonds     asset  20,00,000              0.00     -2,20,000.00
  Deposits  debt   90,00,000      -1,65,000.00      1,98,000.00

  total            10,00,000        -45,000.00     -5,34,000.00

A move of all rates by 2 points

  income of Loans              80,00,000 x 2 / 100 x (12 - 3) / 12, rounded    = 1,20,000.00
  worth of Loans               -(80,00,000) x 3.2 x 2 / 100, rounded           = -5,12,000.00
  worth of Bonds               -(20,00,000) x 5.5 x 2 / 100, rounded           = -2,20,000.00
  income of Deposits           (-90,00,000) x 2 / 100 x (12 - 1) / 12, rounded = -1,65,000.00
  worth of Deposits            -(-90,00,000) x 1.1 x 2 / 100, rounded          = 1,98,000.00
  change of income             1,20,000 + 0 - 1,65,000                         = -45,000.00
                               in the next 12 months; lines without a new rate in that time change nothing
  change of worth in percent   (-5,34,000) / 10,00,000 x 100                   = -53.4%
                               of assets less debts
  change of worth              -5,12,000 - 2,20,000 + 1,98,000                 = -5,34,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rate_shock?lines=Loans%3Dasset%3D8000000%3D3.2%3D3%3BBonds%3Dasset%3D2000000%3D5.5%3BDeposits%3Ddebt%3D9000000%3D1.1%3D1&points=2)
