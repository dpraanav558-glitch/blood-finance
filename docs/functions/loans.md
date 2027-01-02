# Loans

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## emi

**What do I pay every month?** It gives the payment each month.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `months` | The number of monthly payments |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance emi --loan 1000000 --percent 9 --months 12
```

```
EMI for a loan of 10,00,000 at 9% a year, 12 months

  rate per month   9 / 1,200                                                  = 0.0075
  growth           (1 + 0.0075)^12                                            = 1.093806897671
  EMI              10,00,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1) = 87,451.4768
  rounded          to 2 places, half up                                       = 87,451.48
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#emi?loan=1000000&percent=9&months=12)

## payment

**What do I pay every week, quarter or half-year, also with a sum left for the end?** It gives the payment each time. Also known as `pmt`.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `count` | The number of payments |
| `every` | How often a payment is made. `week` (52 times a year), `fortnight` (26 times a year), `month` (12 times a year), `quarter` (4 times a year), `half-year` (twice a year), `year` (once a year); left out: `month` |
| `when` | Where in its period a payment is made. `end` (at the end of each period), `beginning` (at the start of each period); left out: `end` |
| `last` | A sum that is paid at the end, often called a balloon. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance payment --loan 1000000 --percent 9 --count 20 --every quarter --when end --last 100000
```

```
Payment for a loan of 10,00,000 at 9% a year, 20 payments, one at the end of each quarter, and 1,00,000 at the end

  rate per quarter   9 / 400                                                               = 0.0225
  growth             (1 + 0.0225)^20                                                       = 1.5605092007
  payment            (10,00,000 - 1,00,000) x 0.0225 x 1.5605092007 / (1.5605092007 - 1)   = 56,377.8637
  with interest      56,377.8637 + 1,00,000 x 0.0225                                       = 58,627.8637
                     1,00,000 is not paid back before the end, so it costs interest in every period; it is due with the last payment
  rounded            to 2 places, half up                                                  = 58,627.86
  check              all payments, taken back to the first day one quarter after the other = 10,00,000
                     a second way to work it out: both agree to 14 decimals
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#payment?loan=1000000&percent=9&count=20&every=quarter&when=end&last=100000)

## plan

**How much of each payment is interest, month by month?** It gives all interest of the loan together.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `months` | The number of monthly payments |
| `payment` | What is paid each time, such as the EMI |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance plan --loan 1000000 --percent 9 --months 12 --payment 87451.48
```

```
month   owed before   interest     principal       payment   owed after
    1  10,00,000.00   7,500.00     79,951.48     87,451.48  9,20,048.52
    2   9,20,048.52   6,900.36     80,551.12     87,451.48  8,39,497.40
    3   8,39,497.40   6,296.23     81,155.25     87,451.48  7,58,342.15
    4   7,58,342.15   5,687.57     81,763.91     87,451.48  6,76,578.24
    5   6,76,578.24   5,074.34     82,377.14     87,451.48  5,94,201.10
    6   5,94,201.10   4,456.51     82,994.97     87,451.48  5,11,206.13
    7   5,11,206.13   3,834.05     83,617.43     87,451.48  4,27,588.70
    8   4,27,588.70   3,206.92     84,244.56     87,451.48  3,43,344.14
    9   3,43,344.14   2,575.08     84,876.40     87,451.48  2,58,467.74
   10   2,58,467.74   1,938.51     85,512.97     87,451.48  1,72,954.77
   11   1,72,954.77   1,297.16     86,154.32     87,451.48    86,800.45
   12     86,800.45     651.00     86,800.45     87,451.45         0.00

total                49,417.73  10,00,000.00  10,49,417.73
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#plan?loan=1000000&percent=9&months=12&payment=87451.48)

## plan_until_paid

**How long does it take when I keep paying this much, and what is the plan?** It gives all interest of the loan together.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `payment` | What is paid each time, such as the EMI |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance plan_until_paid --loan 500000 --percent 10 --payment 25000
```

```
month  owed before   interest    principal      payment   owed after
    1  5,00,000.00   4,166.67    20,833.33    25,000.00  4,79,166.67
    2  4,79,166.67   3,993.06    21,006.94    25,000.00  4,58,159.73
    3  4,58,159.73   3,818.00    21,182.00    25,000.00  4,36,977.73
    4  4,36,977.73   3,641.48    21,358.52    25,000.00  4,15,619.21
    5  4,15,619.21   3,463.49    21,536.51    25,000.00  3,94,082.70
    6  3,94,082.70   3,284.02    21,715.98    25,000.00  3,72,366.72
    7  3,72,366.72   3,103.06    21,896.94    25,000.00  3,50,469.78
    8  3,50,469.78   2,920.58    22,079.42    25,000.00  3,28,390.36
    9  3,28,390.36   2,736.59    22,263.41    25,000.00  3,06,126.95
   10  3,06,126.95   2,551.06    22,448.94    25,000.00  2,83,678.01
   11  2,83,678.01   2,363.98    22,636.02    25,000.00  2,61,041.99
   12  2,61,041.99   2,175.35    22,824.65    25,000.00  2,38,217.34
   13  2,38,217.34   1,985.14    23,014.86    25,000.00  2,15,202.48
   14  2,15,202.48   1,793.35    23,206.65    25,000.00  1,91,995.83
   15  1,91,995.83   1,599.97    23,400.03    25,000.00  1,68,595.80
   16  1,68,595.80   1,404.97    23,595.03    25,000.00  1,45,000.77
   17  1,45,000.77   1,208.34    23,791.66    25,000.00  1,21,209.11
   18  1,21,209.11   1,010.08    23,989.92    25,000.00    97,219.19
   19    97,219.19     810.16    24,189.84    25,000.00    73,029.35
   20    73,029.35     608.58    24,391.42    25,000.00    48,637.93
   21    48,637.93     405.32    24,594.68    25,000.00    24,043.25
   22    24,043.25     200.36    24,043.25    24,243.61         0.00

total               49,243.61  5,00,000.00  5,49,243.61
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#plan_until_paid?loan=500000&percent=10&payment=25000)

## explain

**How is one payment of a monthly plan worked out?** It gives what is still owed after that payment.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `months` | The number of monthly payments |
| `payment` | What is paid each time, such as the EMI |
| `number` | Which payment of the plan, from 1 on |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance explain --loan 12000 --percent 12 --months 3 --payment 4080.27 --number 2
```

```
Payment 2 of 3, for a loan of 12,000 at 12% a year

  interest           8,039.73 x 12 / 1,200 = 80.3973
  interest rounded   to 2 places, half up  = 80.40
  principal          4,080.27 - 80.40      = 3,999.87
  still owed         8,039.73 - 3,999.87   = 4,039.86
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#explain?loan=12000&percent=12&months=3&payment=4080.27&number=2)

## prepay

**What do I save when I pay something early: fewer months, or a smaller payment?** It gives no single value; the text has both ways.

| Input | |
|---|---|
| `loan` | The amount borrowed |
| `percent` | The interest rate in percent a year, such as 9 |
| `months` | The number of monthly payments |
| `payment` | What is paid each time, such as the EMI |
| `extra` | The money that is paid early |
| `after` | The number of the payment that it comes with |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance prepay --loan 1000000 --percent 9 --months 60 --payment 20758.36 --extra 100000 --after 12
```

```
Paying 1,00,000 early, with payment 12 of a loan of 10,00,000 at 9% a year

  owed after it     8,34,169.91 - 1,00,000                    = 7,34,169.91
  interest before   all 60 together                           = 2,45,501.23
  same payment      20,758.36 a month, ends after 54 payments = 2,05,431.12
  saved             2,45,501.23 - 2,05,431.12                 = 40,070.11
                    6 payments fewer
  same end          18,269.85 a month, ends after 60 payments = 2,26,053.10
  saved             2,45,501.23 - 2,26,053.1                  = 19,448.13
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#prepay?loan=1000000&percent=9&months=60&payment=20758.36&extra=100000&after=12)

## apr

**What does a loan really cost a year, with all its fees?** It gives the yearly cost in percent (APR), as the Reserve Bank of India works it out.

| Input | |
|---|---|
| `received` | The money that was really paid out: the loan less the fees that were kept back |
| `payments` | All monthly payments, in order |

```sh
blood-finance apr --received 980000 --payments '87451.48 87451.48 87451.48 87451.48 87451.48 87451.48 87451.48 87451.48 87451.48 87451.48 87451.48 87451.48'
```

```
Yearly cost of a loan: 9,80,000 paid out, 12 monthly payments

  payments       all 12 together                                 = 10,49,417.76
  monthly rate   the rate at which they are worth 9,80,000 today = 1.068929746823%
  APR            1.068929746823 x 12                             = 12.82715696%
                 with interest on interest it would be 13.6088%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#apr?received=980000&payments=87451.48%2087451.48%2087451.48%2087451.48%2087451.48%2087451.48%2087451.48%2087451.48%2087451.48%2087451.48%2087451.48%2087451.48)
