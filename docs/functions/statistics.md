# Statistics

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## harmonic_mean

**What is the average of prices, speeds or ratios when the same amount goes into each (harmonic mean)?** It gives the harmonic mean: the number of values divided by the sum of 1 / value; with weights, the sum of the weights divided by the sum of weight / value. Also known as `harmean`.

| Input | |
|---|---|
| `values` | The numbers, all above 0; 10000 at most |
| `weights` | How much goes into each one, all above 0 and as many as there are values; left out, all count the same. May be left out |

```sh
blood-finance harmonic_mean --values '60 40'
```

```
Harmonic mean of 2 numbers

  harmonic mean   2 / (1 / 60 + 1 / 40) = 48
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#harmonic_mean?values=60%2040)

## weighted_mean

**What is the average when some numbers count more than others?** It gives the weighted average: the sum of value x weight, divided by the sum of the weights.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `weights` | How much each one counts, in the same order; amounts, percents or plain numbers, none below 0, and not all 0 |

```sh
blood-finance weighted_mean --values '12 8 6' --weights '50000 30000 20000'
```

```
Weighted average of 3 numbers

  values x weights   12 x 50,000 + 8 x 30,000 + 6 x 20,000 = 9,60,000
  weights            50,000 + 30,000 + 20,000              = 1,00,000
  weighted average   9,60,000 / 1,00,000                   = 9.6
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#weighted_mean?values=12%208%206&weights=50000%2030000%2020000)

## median

**Which number lies in the middle?** It gives the median: the number in the middle of the sorted list, or the average of the two in the middle when there is an even number of them.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |

```sh
blood-finance median --values '12 7 30 9'
```

```
Median of 4 numbers

  median   (9 + 12) / 2 = 10.5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#median?values=12%207%2030%209)

## mode

**Which number is there most often?** It gives the most common number. When several are equally common, it is the one that stands first in the list, and the working names all of them, in the order in which they first stand there. When no number is there twice, it says so and gives no result; a list of one number gives that number.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |

```sh
blood-finance mode --values '8 5 9 5 8 5'
```

```
Most common of 6 numbers

  times   how often it is there            = 3
  mode    the number that is there 3 times = 5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#mode?values=8%205%209%205%208%205)

## trimmed_mean

**What is the average without the extreme numbers?** It gives the average. From n numbers, k are taken at the lower end and k at the upper end, with k = n x percent / 200, cut off to a whole number. Also known as `trimmean`.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `percent` | The part of all numbers that is taken, both ends together, from 0 to below 100; 20 takes the lowest tenth and the highest tenth, as TRIMMEAN in Excel does with 0.2 |
| `ends` | What happens with the numbers at the ends. `leave` (they are left out (trimmed)), `cap` (each one is replaced by the nearest number that stays (winsorized), and the average is taken of all n); left out: `leave` |

```sh
blood-finance trimmed_mean --values '4 5 6 7 8 9 10 11 12 90' --percent 20
```

```
Average of 10 numbers without both ends, 20% taken

  taken at each end   10 x 20 / 200                    = 1
                      cut off to 1 at each end
  sum                 5 + 6 + 7 + 8 + 9 + 10 + 11 + 12 = 68
  trimmed average     68 / 8                           = 8.5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#trimmed_mean?values=4%205%206%207%208%209%2010%2011%2012%2090&percent=20)

## percentile

**Below which number lies this part of all numbers (percentile, quartile)?** It gives the percentile.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `percent` | The part that lies below, from 0 to 100: 50 is the median, 25 and 75 are the lower and the upper quartile, 90 is the ninth decile |
| `rule` | How a percentile is found in the sorted list of n numbers; quartile 1 is the percentile of 25, quartile 2 that of 50, and quartile 3 that of 75. `inclusive` (the place 1 + (n - 1) x percent / 100 in the sorted list, and between two numbers on the straight line (PERCENTILE.INC and QUARTILE.INC in Excel)), `exclusive` (the same with the place (n + 1) x percent / 100, which must lie from 1 to n (PERCENTILE.EXC and QUARTILE.EXC in Excel)), `nearest` (the place n x percent / 100, rounded up to a whole place, so that the result is always a number of the list; for 0 percent the first place); left out: `inclusive` |

```sh
blood-finance percentile --values '15 20 35 40 50' --percent 40
```

```
Percentile 40 of 5 numbers

  place        1 + (5 - 1) x 40 / 100 = 2.6
               between place 2 and place 3 of the sorted list
  percentile   20 + 0.6 x (35 - 20)   = 29
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#percentile?values=15%2020%2035%2040%2050&percent=40)

## variance

**How far do the numbers spread, in squares (variance)?** It gives the variance: the squared distances from the average, added up and divided by n - 1 or n. The working also has its root, the "standard deviation". Also known as `var`.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `spread` | Are the numbers a part of more numbers, or all there are?. `sample` (a part of more numbers, divided by n - 1), `population` (all there are, divided by n) |

```sh
blood-finance variance --values '2 4 4 4 5 5 7 9' --spread population
```

```
Variance of 8 numbers, of all there are

  average              (2 + 4 + 4 + 4 + 5 + 5 + 7 + 9) / 8 = 5
  sum of squares       (2 - 5)^2 + (4 - 5)^2 + (4 - 5)^2 + (4 - 5)^2 + (5 - 5)^2 + (5 - 5)^2 + (7 - 5)^2 + (9 - 5)^2
                                                           = 32
  variance             32 / 8                              = 4
  standard deviation   (32 / 8)^(1/2)                      = 2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#variance?values=2%204%204%204%205%205%207%209&spread=population)

## mean_deviation

**How far are the numbers from their middle on average (mean deviation)?** It gives the average distance, always counted above 0 and divided by n. Also known as `avedev`.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `around` | The middle that the distances are taken from. `mean` (the average, as AVEDEV in Excel does), `median` (the median); left out: `mean` |

```sh
blood-finance mean_deviation --values '4 7 8 9 12'
```

```
Average distance of 5 numbers from their average

  average            (4 + 7 + 8 + 9 + 12) / 5                         = 8
  distances          (8 - 4) + (8 - 7) + (8 - 8) + (9 - 8) + (12 - 8) = 10
  average distance   10 / 5                                           = 2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#mean_deviation?values=4%207%208%209%2012)

## variation

**How large is the spread against the average (coefficient of variation)?** It gives the standard deviation in percent of the average. When the average is below 0, its size without the minus is used. An average of 0 is refused. Also known as `cv`.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `spread` | Are the numbers a part of more numbers, or all there are?. `sample` (a part of more numbers, divided by n - 1), `population` (all there are, divided by n) |

```sh
blood-finance variation --values '10 12 14' --spread sample
```

```
Spread against the average of 3 numbers, of a sample

  average              (10 + 12 + 14) / 3                      = 12
  sum of squares       (10 - 12)^2 + (12 - 12)^2 + (14 - 12)^2 = 8
  standard deviation   (8 / 2)^(1/2)                           = 2
  variation            2 / 12 x 100                            = 16.666667%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#variation?values=10%2012%2014&spread=sample)

## quartile_deviation

**How wide is half of the middle half of the numbers (quartile deviation)?** It gives (quartile 3 - quartile 1) / 2. The working also has the "coefficient", (quartile 3 - quartile 1) / (quartile 3 + quartile 1), unless the two together are 0.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `rule` | How a percentile is found in the sorted list of n numbers; quartile 1 is the percentile of 25, quartile 2 that of 50, and quartile 3 that of 75. `inclusive` (the place 1 + (n - 1) x percent / 100 in the sorted list, and between two numbers on the straight line (PERCENTILE.INC and QUARTILE.INC in Excel)), `exclusive` (the same with the place (n + 1) x percent / 100, which must lie from 1 to n (PERCENTILE.EXC and QUARTILE.EXC in Excel)), `nearest` (the place n x percent / 100, rounded up to a whole place, so that the result is always a number of the list; for 0 percent the first place); left out: `inclusive` |

```sh
blood-finance quartile_deviation --values '20 28 40 12 30 15 50' --rule exclusive
```

```
Quartile deviation of 7 numbers

  quartile 1           the number at place 2 of 7 when they are sorted = 15
                       place (7 + 1) x 25 / 100 = 2
  quartile 3           the number at place 6 of 7 when they are sorted = 40
                       place (7 + 1) x 75 / 100 = 6
  quartile deviation   (40 - 15) / 2                                   = 12.5
  coefficient          (40 - 15) / (40 + 15)                           = 0.454545
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#quartile_deviation?values=20%2028%2040%2012%2030%2015%2050&rule=exclusive)

## skewness

**Do the numbers lean to one side (skewness)?** It gives the skewness: 0 when both sides are alike, above 0 with a long tail of high numbers, below 0 with a long tail of low ones. It is made from z = (value - average) / standard deviation. Also known as `skew`.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `spread` | Are the numbers a part of more numbers, or all there are?. `sample` (n / ((n - 1)(n - 2)) x the sum of z^3, with the standard deviation of a sample, as SKEW in Excel; at least 3 numbers), `population` (the sum of z^3 / n, with the standard deviation of all there are, as SKEW.P in Excel) |

```sh
blood-finance skewness --values '3 4 5 2 3 4 5 6 4 7' --spread sample
```

```
Skewness of 10 numbers, of a sample

  average              (3 + 4 + 5 + 2 + 3 + 4 + 5 + 6 + 4 + 7) / 10                    = 4.3
  sum of squares       (3 - 4.3)^2 + (4 - 4.3)^2 + (5 - 4.3)^2 + (2 - 4.3)^2 + (3 - 4.3)^2 + (4 - 4.3)^2 + (5 - 4.3)^2 + (6 - 4.3)^2 + (4 - 4.3)^2 + (7 - 4.3)^2
                                                                                       = 20.1
  standard deviation   (20.1 / 9)^(1/2)                                                = 1.494434118097326274
  sum of z^3           all 10 numbers ((value - average) / standard deviation)^3 added = 2.588710114129
  skewness             10 / ((10 - 1) x (10 - 2)) x 2.588710114129                     = 0.359543
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#skewness?values=3%204%205%202%203%204%205%206%204%207&spread=sample)

## quartile_skewness

**Do the numbers lean to one side, judged by their quartiles (Bowley)?** It gives (quartile 3 + quartile 1 - 2 x median) / (quartile 3 - quartile 1), from -1 to 1. The median is quartile 2 by the same rule. Equal quartiles are refused.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `rule` | How a percentile is found in the sorted list of n numbers; quartile 1 is the percentile of 25, quartile 2 that of 50, and quartile 3 that of 75. `inclusive` (the place 1 + (n - 1) x percent / 100 in the sorted list, and between two numbers on the straight line (PERCENTILE.INC and QUARTILE.INC in Excel)), `exclusive` (the same with the place (n + 1) x percent / 100, which must lie from 1 to n (PERCENTILE.EXC and QUARTILE.EXC in Excel)), `nearest` (the place n x percent / 100, rounded up to a whole place, so that the result is always a number of the list; for 0 percent the first place); left out: `inclusive` |

```sh
blood-finance quartile_skewness --values '1 2 3 5 9'
```

```
Lean of 5 numbers, from their quartiles

  quartile 1   the number at place 2 of 5 when they are sorted = 2
               place 1 + (5 - 1) x 25 / 100 = 2
  quartile 2   the number at place 3 of 5 when they are sorted = 3
               place 1 + (5 - 1) x 50 / 100 = 3
  quartile 3   the number at place 4 of 5 when they are sorted = 5
               place 1 + (5 - 1) x 75 / 100 = 4
  lean         (5 + 2 - 2 x 3) / (5 - 2)                       = 0.333333
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#quartile_skewness?values=1%202%203%205%209)

## kurtosis

**Are there more extreme numbers than in a normal distribution (kurtosis)?** It gives the excess kurtosis: 0 for a normal distribution, above 0 with more extreme numbers, below 0 with fewer. 3 is already taken away; add 3 for the kurtosis itself. It is made from z = (value - average) / standard deviation. Also known as `kurt`.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `spread` | Are the numbers a part of more numbers, or all there are?. `sample` (n (n + 1) / ((n - 1)(n - 2)(n - 3)) x the sum of z^4 - 3 (n - 1)^2 / ((n - 2)(n - 3)), with the standard deviation of a sample, as KURT in Excel; at least 4 numbers), `population` (the sum of z^4 / n - 3, with the standard deviation of all there are) |

```sh
blood-finance kurtosis --values '3 4 5 2 3 4 5 6 4 7' --spread sample
```

```
Excess kurtosis of 10 numbers, of a sample

  average              (3 + 4 + 5 + 2 + 3 + 4 + 5 + 6 + 4 + 7) / 10                    = 4.3
  sum of squares       (3 - 4.3)^2 + (4 - 4.3)^2 + (5 - 4.3)^2 + (2 - 4.3)^2 + (3 - 4.3)^2 + (4 - 4.3)^2 + (5 - 4.3)^2 + (6 - 4.3)^2 + (4 - 4.3)^2 + (7 - 4.3)^2
                                                                                       = 20.1
  standard deviation   (20.1 / 9)^(1/2)                                                = 1.494434118097326274
  sum of z^4           all 10 numbers ((value - average) / standard deviation)^4 added = 19.186299844063
  excess kurtosis      10 x (10 + 1) / ((10 - 1) x (10 - 2) x (10 - 3)) x 19.186299844063 - 3 x (10 - 1)^2 / ((10 - 2) x (10 - 3))
                                                                                       = -0.1518
                       3, the kurtosis of a normal distribution, is already taken away
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#kurtosis?values=3%204%205%202%203%204%205%206%204%207&spread=sample)

## covariance

**Do two lists of numbers move together, in their own units (covariance)?** It gives the covariance: the products of the distances from the two averages, added up and divided by n - 1 or n. The library has the correlation as a function of its own.

| Input | |
|---|---|
| `a` | The first numbers |
| `b` | The second numbers, one for each of the first |
| `spread` | Are the numbers a part of more numbers, or all there are?. `sample` (a part of more numbers, divided by n - 1), `population` (all there are, divided by n) |

```sh
blood-finance covariance --a '3 2 4 5 6' --b '9 7 12 15 17' --spread population
```

```
Covariance of two lists of 5 numbers, of all there are

  average of the first    (3 + 2 + 4 + 5 + 6) / 5    = 4
  average of the second   (9 + 7 + 12 + 15 + 17) / 5 = 12
  together                (3 - 4) x (9 - 12) + (2 - 4) x (7 - 12) + (4 - 4) x (12 - 12) + (5 - 4) x (15 - 12) + (6 - 4) x (17 - 12)
                                                     = 26
  covariance              26 / 5                     = 5.2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#covariance?a=3%202%204%205%206&b=9%207%2012%2015%2017&spread=population)

## rank_correlation

**Do two lists put things into the same order (rank correlation)?** It gives the rank correlation, from -1 to 1.

| Input | |
|---|---|
| `a` | The first numbers; only their order counts |
| `b` | The second numbers, one for each of the first |
| `rule` | How the two orders are compared. `spearman` (the correlation of the ranks, where equal numbers share the average of their places; without equal numbers this is 1 - 6 x the sum of d^2 / (n (n^2 - 1))), `kendall` (tau-b, which is (pairs in the same order - pairs in the opposite order) / ((n0 - ties in a)^(1/2) x (n0 - ties in b)^(1/2)), with n0 = n (n - 1) / 2 pairs; 2000 numbers at most); left out: `spearman` |

```sh
blood-finance rank_correlation --a '86 97 99 100 101 103 106 110 112 113' --b '2 20 28 27 50 29 7 17 6 12'
```

```
Rank correlation of two lists of 10 numbers (Spearman)

  sum of d^2         (1 - 1)^2 + (2 - 6)^2 + (3 - 8)^2 + (4 - 7)^2 + (5 - 10)^2 + (6 - 9)^2 + (7 - 3)^2 + (8 - 5)^2 + (9 - 2)^2 + (10 - 4)^2
                                                     = 194
  rank correlation   1 - 6 x 194 / (10 x (10^2 - 1)) = -0.175758
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rank_correlation?a=86%2097%2099%20100%20101%20103%20106%20110%20112%20113&b=2%2020%2028%2027%2050%2029%207%2017%206%2012)

## z_score

**How many standard deviations is a number away from the average (z-score)?** It gives (value - mean) / deviation: above 0 when the number is above the average, below 0 when it is below. Also known as `standardize`.

| Input | |
|---|---|
| `value` | The number |
| `mean` | The average |
| `deviation` | The standard deviation, above 0 |

```sh
blood-finance z_score --value 42 --mean 40 --deviation 1.5
```

```
Distance of 42 from an average of 40, in standard deviations of 1.5

  z   (42 - 40) / 1.5 = 1.333333
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#z_score?value=42&mean=40&deviation=1.5)

## outliers

**Which numbers do not fit in with the others?** It gives how many outliers there are. The working has the lines "low limit" and "high limit", and a line "outlier" for each one, in the order of the list. A number that lies exactly on a limit is no outlier.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `how` | Where the limits are. `fences` (quartile 1 - times x (quartile 3 - quartile 1), and quartile 3 + times x (quartile 3 - quartile 1) (Tukey)), `deviations` (the average - times x the standard deviation, and the average + times x the standard deviation); left out: `fences` |
| `times` | How far the limits are, above 0; left out, 1.5 for fences and 3 for deviations. May be left out |
| `rule` | Only for fences: how a quartile is found in the sorted list. `inclusive` (the place 1 + (n - 1) x percent / 100 in the sorted list, and between two numbers on the straight line (PERCENTILE.INC and QUARTILE.INC in Excel)), `exclusive` (the same with the place (n + 1) x percent / 100, which must lie from 1 to n (PERCENTILE.EXC and QUARTILE.EXC in Excel)), `nearest` (the place n x percent / 100, rounded up to a whole place, so that the result is always a number of the list; for 0 percent the first place); left out: `inclusive` |
| `spread` | Only for deviations: are the numbers a part of more numbers, or all there are?. `sample` (a part of more numbers, divided by n - 1), `population` (all there are, divided by n); left out: `sample` |

```sh
blood-finance outliers --values '10 12 11 13 12 11 48'
```

```
Outliers among 7 numbers

  quartile 1    11 + 0.5 x (11 - 11)                       = 11
                place 1 + (7 - 1) x 25 / 100 = 2.5; between place 2 and place 3 of the sorted list
  quartile 3    12 + 0.5 x (13 - 12)                       = 12.5
                place 1 + (7 - 1) x 75 / 100 = 5.5; between place 5 and place 6 of the sorted list
  middle half   12.5 - 11                                  = 1.5
  low limit     11 - 1.5 x 1.5                             = 8.75
  high limit    12.5 + 1.5 x 1.5                           = 14.75
  outlier       number 7 of the list, above the high limit = 48
  how many      the numbers outside of the two limits      = 1
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#outliers?values=10%2012%2011%2013%2012%2011%2048)

## frequency_table

**How many numbers are in each group?** It gives no single value; the table "Groups" with a row for each group from the first one to the one with the largest number, also for empty ones. Its columns are group (such as 10 to 20), from, to, count, percent (of all numbers), count so far and percent so far.

| Input | |
|---|---|
| `values` | The numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken |
| `width` | How wide each group is, above 0 |
| `first` | Where the first group begins; left out, the largest multiple of the width that leaves no number out. No number may lie below the first group. May be left out |
| `edge` | Which edge belongs to a group. `lower` (10 to 20 has 10 but not 20), `upper` (10 to 20 has 20 but not 10, as FREQUENCY in Excel counts); left out: `lower` |

```sh
blood-finance frequency_table --values '12 15 20 21 29 30 38 41' --width 10
```

```
8 numbers in groups of 10

Groups

  group     from  to  count  percent  count so far  percent so far
  10 to 20    10  20      2       25             2              25
  20 to 30    20  30      3     37.5             5            62.5
  30 to 40    30  40      2       25             7            87.5
  40 to 50    40  50      1     12.5             8             100

How often 8 numbers fall into groups of 10

  numbers   2 + 3 + 2 + 1 = 8
            a number on an edge belongs to the group that begins there
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#frequency_table?values=12%2015%2020%2021%2029%2030%2038%2041&width=10)
