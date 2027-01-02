# Startups

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## cap_table

**Who owns how much of the company?** It gives all shares together.

| Input | |
|---|---|
| `holders` | Each owner with their shares |
| in each row: `name` | The owner |
| in each row: `shares` | The number of shares |

```sh
blood-finance cap_table --holders 'Asha=6000000;Ravi=4000000'
```

```
name       shares  percent
Asha    60,00,000    60.00
Ravi    40,00,000    40.00

 all  1,00,00,000   100.00

Cap table of 2 owners

  all shares   60,00,000 + 40,00,000         = 1,00,00,000
  Asha         60,00,000 / 1,00,00,000 x 100 = 60%
  Ravi         40,00,000 / 1,00,00,000 x 100 = 40%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cap_table?holders=Asha%3D6000000%3BRavi%3D4000000)

## funding_round

**What does each owner have after a funding round, with SAFEs, notes and an option pool?** It gives the price of one new share.

| Input | |
|---|---|
| `holders` | The owners before the round, with their shares |
| in each row: `name` | The owner |
| in each row: `shares` | The number of shares |
| `pre_money` | What the company is worth before the new money |
| `investment` | The new money of the round |
| `convertibles` | SAFEs and convertible notes that turn into shares now. May be left out |
| in each row: `name` | Who gave the money |
| in each row: `amount` | The money, for a note with its interest in it |
| in each row: `cap` | The highest company value at which it turns into shares. May be left out |
| in each row: `discount` | Percent off the price of the round. Left out: `0` |
| in each row: `basis` | What the cap means. `post` (the company after the new money), `pre` (the company before it); left out: `post` |
| `pool` | The option pool as a percentage of all shares after the round. May be left out |
| `pool_name` | The name of the pool as it stands among the owners. Left out: `Pool` |
| `investor` | The name of the new investor. Left out: `New investor` |
| `round_shares` | How a number of shares is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `0 down` |

```sh
blood-finance funding_round --holders 'Asha=6000000;Ravi=4000000' --pre_money 40000000 --investment 10000000 --convertibles Seed=2000000=20000000 --pool 10
```

```
        name       shares  percent
        Asha    60,00,000    37.80
        Ravi    40,00,000    25.20
        Seed    11,11,111     7.00
        Pool    15,87,301    10.00
New investor    31,74,603    20.00

         all  1,58,73,015   100.00

Funding round: 1,00,00,000 from New investor on a value of 4,00,00,000 before the money

  shares before the round          60,00,000 + 40,00,000                                           = 1,00,00,000
  post-money                       4,00,00,000 + 1,00,00,000                                       = 5,00,00,000
                                   what the company is worth with the new money in it
  the investor gets                1,00,00,000 / 5,00,00,000 x 100                                 = 20%
  shares before the new money      found so that every line below fits                             = 1,26,98,412.698412698413
  price per share                  4,00,00,000 / 1,26,98,412.698412698413                          = 3.15
  shares that count for the caps   1,00,00,000 + 11,11,111.111111111111                            = 1,11,11,111.111111111111
                                   the old shares, the pool as it was, and what the SAFEs and notes get
  Seed, cap price                  2,00,00,000 / 1,11,11,111.111111111111                          = 1.8
  Seed                             20,00,000 / 1.8                                                 = 11,11,111.111111111111
                                   the cap price counts; 11,11,111 shares, to whole numbers, cut off
  Pool                             10 / 100 x 1,26,98,412.698412698413 x 5,00,00,000 / 4,00,00,000 = 15,87,301.587301587302
                                   the whole pool; 15,87,301 new shares, to whole numbers, cut off
  New investor                     1,00,00,000 / 3.15                                              = 31,74,603.174603174603
                                   31,74,603 shares, to whole numbers, cut off
  Asha after                       60,00,000 / 1,58,73,015 x 100                                   = 37.800002%
  Ravi after                       40,00,000 / 1,58,73,015 x 100                                   = 25.200001%
  Seed after                       11,11,111 / 1,58,73,015 x 100                                   = 7%
  Pool after                       15,87,301 / 1,58,73,015 x 100                                   = 9.999997%
  New investor after               31,74,603 / 1,58,73,015 x 100                                   = 20%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#funding_round?holders=Asha%3D6000000%3BRavi%3D4000000&pre_money=40000000&investment=10000000&convertibles=Seed%3D2000000%3D20000000&pool=10)

## diluted_share

**What is left of my share after more funding rounds?** It gives the share in percent.

| Input | |
|---|---|
| `percent` | Your share now in percent |
| `sold` | The percentage of the company that each later round sells |

```sh
blood-finance diluted_share --percent 60 --sold '20 15 10'
```

```
Share of 60% after 3 rounds

  after round 1   60 x (1 - 20 / 100)   = 48%
  after round 2   48 x (1 - 15 / 100)   = 40.8%
  after round 3   40.8 x (1 - 10 / 100) = 36.72%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#diluted_share?percent=60&sold=20%2015%2010)

## exit_payout

**Who gets what when the company is sold?** It gives what one common share gets.

| Input | |
|---|---|
| `amount` | What the company is sold for |
| `common` | The owners of common shares |
| in each row: `name` | The owner |
| in each row: `shares` | The number of shares |
| `preferred` | The classes of preferred shares |
| in each row: `name` | The class |
| in each row: `shares` | The number of shares |
| in each row: `invested` | The money that was invested |
| in each row: `times` | How many times the money comes back first. Left out: `1` |
| in each row: `kind` | What it may do besides. `plain` (takes its money back or turns into common shares, whichever is more), `participating` (takes its money back and then shares the rest), `capped` (as participating, up to a limit; give cap); left out: `plain` |
| in each row: `cap` | For capped: how many times the money invested at most. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance exit_payout --amount 100000000 --common 'Asha=6000000;Ravi=4000000' --preferred 'Series A=2500000=20000000=1=plain'
```

```
    name             gets  percent
    Asha   4,80,00,000.00    48.00
    Ravi   3,20,00,000.00    32.00
Series A   2,00,00,000.00    20.00

     all  10,00,00,000.00   100.00

Sale of the company for 10,00,00,000

  preferences together   2,00,00,000                                = 2,00,00,000
                         what the preferred classes take before the common shares
  fixed amounts          2,00,00,000                                = 2,00,00,000
                         what does not depend on the amount for one share
  shares that share      60,00,000 + 40,00,000                      = 1,00,00,000
  for each share         (10,00,00,000 - 2,00,00,000) / 1,00,00,000 = 8
                         what one common share gets
  Asha                   60,00,000 x 8                              = 4,80,00,000.00
                         common shares; to 2 places, half up
  Ravi                   40,00,000 x 8                              = 3,20,00,000.00
                         common shares; to 2 places, half up
  Series A               2,00,00,000 x 1                            = 2,00,00,000.00
                         its money back first; to 2 places, half up
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#exit_payout?amount=100000000&common=Asha%3D6000000%3BRavi%3D4000000&preferred=Series%20A%3D2500000%3D20000000%3D1%3Dplain)

## runway

**How long does the cash last?** It gives the full months before the cash is gone; no value when it never runs out.

| Input | |
|---|---|
| `cash` | The cash now |
| `income` | The money that comes in each month |
| `costs` | The money that goes out each month |
| `income_growth` | By how much income changes every month, in percent. Left out: `0` |
| `cost_growth` | By how much costs change every month, in percent. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance runway --cash 5000000 --income 200000 --costs 800000 --income_growth 10 --cost_growth 2
```

```
month       income        costs          cash
    1  2,00,000.00  8,00,000.00  44,00,000.00
    2  2,20,000.00  8,16,000.00  38,04,000.00
    3  2,42,000.00  8,32,320.00  32,13,680.00
    4  2,66,200.00  8,48,966.40  26,30,913.60
    5  2,92,820.00  8,65,945.73  20,57,787.87
    6  3,22,102.00  8,83,264.64  14,96,625.23
    7  3,54,312.20  9,00,929.94   9,50,007.49
    8  3,89,743.42  9,18,948.53   4,20,802.38
    9  4,28,717.76  9,37,327.50    -87,807.36

Runway of 50,00,000: income 2,00,000 and costs 8,00,000 a month, changing by 10% and 2% a month

  lost in the first month   8,00,000 - 2,00,000                                                = 6,00,000
  full months               month by month, as long as the cash is not below 0                 = 8
                            cash after month 8: 4,20,802.38; after month 9: -87,807.36
  pays for itself           the first month in which the income covers the costs               = 20
                            month 20
  lowest cash               the lowest cash at the end of a month, up to where the table stops = -87,807.36
                            at the end of month 9
  missing                   the lowest cash on the whole way, without its minus, rounded up    = 30,40,628.82
                            this much more cash at the start would just be enough
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#runway?cash=5000000&income=200000&costs=800000&income_growth=10&cost_growth=2)

## burn_multiple

**How much money is burned for each 1 of new yearly revenue?** It gives the burn multiple.

| Input | |
|---|---|
| `burned` | What went out and did not come back |
| `new_yearly_revenue` | The new revenue a year |

```sh
blood-finance burn_multiple --burned 6000000 --new_yearly_revenue 4000000
```

```
Burn multiple: 60,00,000 burned for 40,00,000 of new yearly revenue

  burn multiple   60,00,000 / 40,00,000 = 1.5
                  burned for every 1 of new yearly revenue
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#burn_multiple?burned=6000000&new_yearly_revenue=4000000)

## acquisition_cost

**What does it cost to win one customer (CAC)?** It gives the cost for one customer. Also known as `cac`.

| Input | |
|---|---|
| `spent` | What was spent on winning customers |
| `customers` | The customers that were won |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance acquisition_cost --spent 1000000 --customers 400
```

```
Cost of a customer: 10,00,000 spent for 400 customers

  cost of a customer   10,00,000 / 400      = 2,500
  rounded              to 2 places, half up = 2,500.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#acquisition_cost?spent=1000000&customers=400)

## lifetime_value

**What does one customer bring while they stay (LTV)?** It gives the lifetime value. Also known as `ltv`.

| Input | |
|---|---|
| `revenue` | What a customer pays in one period |
| `margin_percent` | The part of it that is left after serving them, in percent |
| `churn_percent` | The part of the customers that leaves in one period, in percent |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance lifetime_value --revenue 1000 --margin_percent 70 --churn_percent 5
```

```
Lifetime value of a customer who brings 1,000 a month at a margin of 70%, with 5% churn a month

  earned a month            1,000 x 70 / 100     = 700
  months a customer stays   100 / 5              = 20
  lifetime value            700 x 20             = 14,000
  rounded                   to 2 places, half up = 14,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#lifetime_value?revenue=1000&margin_percent=70&churn_percent=5)

## value_to_cost

**What does a customer bring for each 1 that it costs to win them?** It gives lifetime value divided by acquisition cost.

| Input | |
|---|---|
| `lifetime_value` | See lifetime_value |
| `acquisition_cost` | See acquisition_cost |

```sh
blood-finance value_to_cost --lifetime_value 14000 --acquisition_cost 2500
```

```
Value to cost: 14,000 for 2,500

  value to cost   14,000 / 2,500 = 5.6
                  what a customer brings for every 1 spent to win them
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#value_to_cost?lifetime_value=14000&acquisition_cost=2500)

## cost_back

**After how many months has a customer earned back what they cost?** It gives the months.

| Input | |
|---|---|
| `acquisition_cost` | What it costs to win a customer |
| `revenue` | What a customer pays in a month |
| `margin_percent` | The part of it that is left, in percent |

```sh
blood-finance cost_back --acquisition_cost 2500 --revenue 1000 --margin_percent 70
```

```
Months to get back 2,500 from 1,000 a month at a margin of 70%

  earned a month                  1,000 x 70 / 100 = 700
  months until the cost is back   2,500 / 700      = 3.571429
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cost_back?acquisition_cost=2500&revenue=1000&margin_percent=70)

## revenue_kept

**How much of the revenue from the same customers is still there (net revenue retention)?** It gives the revenue kept in percent.

| Input | |
|---|---|
| `start_revenue` | The revenue of these customers at the start |
| `more` | What they added |
| `less` | What they cut |
| `lost` | What left with customers who went |

```sh
blood-finance revenue_kept --start_revenue 1000000 --more 150000 --less 30000 --lost 70000
```

```
Revenue kept from 10,00,000: 1,50,000 more, 30,000 less, 70,000 lost

  left of it     10,00,000 + 1,50,000 - 30,000 - 70,000 = 10,50,000
  revenue kept   10,50,000 / 10,00,000 x 100            = 105%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#revenue_kept?start_revenue=1000000&more=150000&less=30000&lost=70000)

## monthly_growth

**What growth a month leads from one number to another?** It gives the growth a month in percent.

| Input | |
|---|---|
| `before` | The number before |
| `now` | The number now |
| `months` | The months between them |

```sh
blood-finance monthly_growth --before 100000 --now 200000 --months 12
```

```
Growth a month from 1,00,000 to 2,00,000 in 12 months

  growth in all    2,00,000 / 1,00,000  = 2
  monthly growth   (2^(1/12) - 1) x 100 = 5.946309%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#monthly_growth?before=100000&now=200000&months=12)

## rule_of_40

**What do growth and margin add up to (rule of 40)?** It gives growth plus margin, in percent.

| Input | |
|---|---|
| `growth_percent` | The yearly growth in percent |
| `margin_percent` | The profit margin in percent |

```sh
blood-finance rule_of_40 --growth_percent 30 --margin_percent 15
```

```
Rule of 40: 30% growth and a margin of 15%

  together   30 + 15 = 45%
             40 or more is the usual mark
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rule_of_40?growth_percent=30&margin_percent=15)
