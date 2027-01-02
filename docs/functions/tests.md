# Tests

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## confidence_interval

**In which range does the true average lie?** It gives the margin: half of the range. The working has the lines low and high, which are the average of the sample less the margin and with it. The margin is t x deviation / count^(1/2), with the Student t and count - 1 degrees of freedom; with `known` it is z x known / count^(1/2). Nothing is rounded on the way.

| Input | |
|---|---|
| `values` | The values of the sample, at least 2 and 10000 at most; or give mean, deviation and count. May be left out |
| `mean` | Instead of the values: their average. May be left out |
| `deviation` | Instead of the values: their standard deviation, divided by n - 1; with `known` it may be left out. May be left out |
| `count` | Instead of the values: how many there are, from 2 to 500000. May be left out |
| `confidence` | How often such a range holds the true average, in percent: from 1 to 99.999999. Left out: `95` |
| `known` | The standard deviation of all, when it is known from elsewhere, from 0.000001 to 1000000000000; then the normal distribution is used and not the Student t. May be left out |

```sh
blood-finance confidence_interval --values '48 52 51 47 55 49'
```

```
Range that holds the true average with 95% confidence, from 6 values

  mean                 (48 + 52 + 51 + 47 + 55 + 49) / 6                     = 50.33333333333333
  squares              (48 - 50.33333333333333)^2 + (52 - 50.33333333333333)^2 + (51 - 50.33333333333333)^2 + (47 - 50.33333333333333)^2 + (55 - 50.33333333333333)^2 + (49 - 50.33333333333333)^2
                                                                             = 43.333333333333
  standard deviation   (43.333333333333 / (6 - 1))^(1/2)                     = 2.943920288776
  standard error       2.943920288776 / 6^(1/2)                              = 1.2018504251547
                       how far the average of such a sample is typically off
  degrees of freedom   6 - 1                                                 = 5
  t                    the number with 97.5% of the Student t curve below it = 2.5705818356363
  margin               2.5705818356363 x 1.2018504251547                     = 3.0894548720544
  low                  50.33333333333333 - 3.0894548720544                   = 47.243878
  high                 50.33333333333333 + 3.0894548720544                   = 53.422788
                       of 100 such ranges about 95 hold the true average
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#confidence_interval?values=48%2052%2051%2047%2055%2049)

## test_mean

**Is the true average different from this number, or could that be chance?** It gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines standard error, t (or z with `known`), degrees of freedom, critical value. Two measurements of the same things (pairs) are tested with this function too: give the differences, and compare with 0. Also known as `t_test`.

| Input | |
|---|---|
| `compare` | The average to compare with |
| `values` | The values of the sample, at least 2 and 10000 at most; or give mean, deviation and count. May be left out |
| `mean` | Instead of the values: their average. May be left out |
| `deviation` | Instead of the values: their standard deviation, divided by n - 1; with `known` it may be left out. May be left out |
| `count` | Instead of the values: how many there are, from 2 to 500000. May be left out |
| `side` | What the test looks for. `two-sided` (another average in any direction), `less` (only below), `greater` (only above); left out: `two-sided` |
| `level` | How often the test may see a difference where there is none, in percent; from 0.000001, and below 50. Left out: `5` |
| `known` | The standard deviation of all, when it is known from elsewhere, from 0.000001 to 1000000000000; then the normal distribution is used and not the Student t. May be left out |

```sh
blood-finance test_mean --compare 50 --values '48 52 51 47 55 58'
```

```
Is the average different from 50? From 6 values

  mean                 (48 + 52 + 51 + 47 + 55 + 58) / 6                     = 51.83333333333333
  squares              (48 - 51.83333333333333)^2 + (52 - 51.83333333333333)^2 + (51 - 51.83333333333333)^2 + (47 - 51.83333333333333)^2 + (55 - 51.83333333333333)^2 + (58 - 51.83333333333333)^2
                                                                             = 86.833333333333
  standard deviation   (86.833333333333 / (6 - 1))^(1/2)                     = 4.167333280009
  standard error       4.167333280009 / 6^(1/2)                              = 1.701306687356646
                       how far the average of such a sample is typically off
  t                    (51.83333333333333 - 50) / 1.701306687356646          = 1.077603
                       how many standard errors the average is away from 50
  degrees of freedom   6 - 1                                                 = 5
  critical value       the number with 97.5% of the Student t curve below it = 2.570582
                       a t this far from 0 or farther, on either side, is more than chance
  p-value              twice the part of the Student t curve above 1.077603  = 33.043223%
                       The difference could well be chance: the p-value of 33.043223% is above the level of 5%, so this does not show that the true average is different from 50
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#test_mean?compare=50&values=48%2052%2051%2047%2055%2058)

## test_two_means

**Do two separate groups have different averages, or could that be chance?** It gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines standard error, t, degrees of freedom, critical value. With Welch the degrees of freedom are not rounded. For two measurements of the same things use test_mean with the differences.

| Input | |
|---|---|
| `spreads` | Are both groups spread alike? It changes the result. `equal` (yes, one spread is taken from both together (pooled), with n1 + n2 - 2 degrees of freedom), `unequal` (not for sure, each group has its own (Welch)) |
| `a` | The values of the first group, at least 2 and 10000 at most; or give mean_a, deviation_a and count_a. May be left out |
| `b` | The values of the second group; or give mean_b, deviation_b and count_b. May be left out |
| `mean_a` | Instead of the values of the first group: their average. May be left out |
| `deviation_a` | Instead of the values of the first group: their standard deviation, divided by n - 1. May be left out |
| `count_a` | Instead of the values of the first group: how many there are, from 2 to 500000. May be left out |
| `mean_b` | Instead of the values of the second group: their average. May be left out |
| `deviation_b` | Instead of the values of the second group: their standard deviation, divided by n - 1. May be left out |
| `count_b` | Instead of the values of the second group: how many there are, from 2 to 500000. May be left out |
| `difference` | The difference, first less second, that the test starts from. Left out: `0` |
| `side` | What the test looks for. `two-sided` (another difference in any direction), `less` (only below), `greater` (only above); left out: `two-sided` |
| `level` | How often the test may see a difference where there is none, in percent; from 0.000001, and below 50. Left out: `5` |

```sh
blood-finance test_two_means --spreads unequal --a '48 52 51 47 55' --b '58 54 60 52 57 61'
```

```
Are the averages of two groups different? From 5 and 6 values, each with its own spread (Welch)

  mean of a                 (48 + 52 + 51 + 47 + 55) / 5                                                  = 50.6
  squares of a              (48 - 50.6)^2 + (52 - 50.6)^2 + (51 - 50.6)^2 + (47 - 50.6)^2 + (55 - 50.6)^2 = 41.2
  standard deviation of a   (41.2 / (5 - 1))^(1/2)                                                        = 3.209361307176
  mean of b                 (58 + 54 + 60 + 52 + 57 + 61) / 6                                             = 57
  squares of b              (58 - 57)^2 + (54 - 57)^2 + (60 - 57)^2 + (52 - 57)^2 + (57 - 57)^2 + (61 - 57)^2
                                                                                                          = 60
  standard deviation of b   (60 / (6 - 1))^(1/2)                                                          = 3.464101615138
  squared error of a        3.209361307176^2 / 5                                                          = 2.06
  squared error of b        3.464101615138^2 / 6                                                          = 2
  standard error            (2.06 + 2)^(1/2)                                                              = 2.0149441679609884
                            how far the difference of two such averages is typically off
  t                         (50.6 - 57) / 2.0149441679609884                                              = -3.176267
  degrees of freedom        (2.06 + 2)^2 / (2.06^2 / (5 - 1) + 2^2 / (6 - 1))                             = 8.857864
  critical value            the number with 97.5% of the Student t curve below it                         = 2.267703
                            a t this far from 0 or farther, on either side, is more than chance
  p-value                   twice the part of the Student t curve below -3.176267                         = 1.147907%
                            More than chance: the p-value of 1.147907% is not above the level of 5%, so it looks as if the two groups have different averages
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#test_two_means?spreads=unequal&a=48%2052%2051%2047%2055&b=58%2054%2060%2052%2057%2061)

## test_variance

**Is the spread different from this one, or could that be chance?** It gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines chi-square, which is (count - 1) x deviation^2 / compare^2, degrees of freedom, and critical value, or for two-sided `critical value, low` and `critical value, high`, each with half of the level beyond it. The two-sided p-value is twice the smaller side, and 100% at most.

| Input | |
|---|---|
| `compare` | The standard deviation to compare with; above 0. For a variance give its root |
| `values` | The values of the sample, at least 2 and 10000 at most; or give deviation and count. May be left out |
| `deviation` | Instead of the values: their standard deviation, divided by n - 1. May be left out |
| `count` | Instead of the values: how many there are, from 2 to 500000. May be left out |
| `side` | What the test looks for. `two-sided` (another spread in any direction), `less` (only below), `greater` (only above); left out: `two-sided` |
| `level` | How often the test may see a difference where there is none, in percent; from 0.000001, and below 50. Left out: `5` |

```sh
blood-finance test_variance --compare 2 --values '48 52 51 47 55 49'
```

```
Is the standard deviation different from 2? From 6 values

  mean                   (48 + 52 + 51 + 47 + 55 + 49) / 6                      = 50.3333333333333333
  squares                (48 - 50.3333333333333333)^2 + (52 - 50.3333333333333333)^2 + (51 - 50.3333333333333333)^2 + (47 - 50.3333333333333333)^2 + (55 - 50.3333333333333333)^2 + (49 - 50.3333333333333333)^2
                                                                                = 43.333333333333
  standard deviation     (43.333333333333 / (6 - 1))^(1/2)                      = 2.943920288776
  chi-square             (6 - 1) x 2.943920288776^2 / 2^2                       = 10.833333
  degrees of freedom     6 - 1                                                  = 5
  critical value, low    the number with 2.5% of the chi-square curve below it  = 0.831212
  critical value, high   the number with 97.5% of the chi-square curve below it = 12.832502
                         a chi-square that is not between the two is more than chance
  p-value                twice the part of the chi-square curve above 10.833333 = 10.957297%
                         The difference could well be chance: the p-value of 10.957297% is above the level of 5%, so this does not show that the true standard deviation is different from 2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#test_variance?compare=2&values=48%2052%2051%2047%2055%2049)

## test_two_variances

**Are two groups spread differently, or could that be chance?** It gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines F, which is the variance of the first group divided by that of the second and not the larger by the smaller, degrees of freedom 1, degrees of freedom 2, and critical value, or for two-sided `critical value, low` and `critical value, high`, each with half of the level beyond it. The two-sided p-value is twice the smaller side, and 100% at most. Also known as `f_test`.

| Input | |
|---|---|
| `a` | The values of the first group, at least 2 and 10000 at most; or give deviation_a and count_a. May be left out |
| `b` | The values of the second group; or give deviation_b and count_b. May be left out |
| `deviation_a` | Instead of the values of the first group: their standard deviation, divided by n - 1. May be left out |
| `count_a` | Instead of the values of the first group: how many there are, from 2 to 500000. May be left out |
| `deviation_b` | Instead of the values of the second group: their standard deviation, divided by n - 1. May be left out |
| `count_b` | Instead of the values of the second group: how many there are, from 2 to 500000. May be left out |
| `side` | What the test looks for. `two-sided` (another spread in any direction), `less` (only below), `greater` (only above); left out: `two-sided` |
| `level` | How often the test may see a difference where there is none, in percent; from 0.000001, and below 50. Left out: `5` |

```sh
blood-finance test_two_variances --a '48 52 51 47 55' --b '58 54 60 42 57 61'
```

```
Is the spread of a different from that of b? From 5 and 6 values

  mean of a                 (48 + 52 + 51 + 47 + 55) / 5                                                  = 50.6
  squares of a              (48 - 50.6)^2 + (52 - 50.6)^2 + (51 - 50.6)^2 + (47 - 50.6)^2 + (55 - 50.6)^2 = 41.2
  standard deviation of a   (41.2 / (5 - 1))^(1/2)                                                        = 3.209361307176
  mean of b                 (58 + 54 + 60 + 42 + 57 + 61) / 6                                             = 55.3333333333333333
  squares of b              (58 - 55.3333333333333333)^2 + (54 - 55.3333333333333333)^2 + (60 - 55.3333333333333333)^2 + (42 - 55.3333333333333333)^2 + (57 - 55.3333333333333333)^2 + (61 - 55.3333333333333333)^2
                                                                                                          = 243.333333333333
  standard deviation of b   (243.333333333333 / (6 - 1))^(1/2)                                            = 6.976149845485
  F                         3.209361307176^2 / 6.976149845485^2                                           = 0.211644
                            1 would mean that both are spread alike
  degrees of freedom 1      5 - 1                                                                         = 4
  degrees of freedom 2      6 - 1                                                                         = 5
  critical value, low       the number with 2.5% of the F curve below it                                  = 0.106787
  critical value, high      the number with 97.5% of the F curve below it                                 = 7.387886
                            an F that is not between the two is more than chance
  p-value                   twice the part of the F curve below 0.211644                                  = 15.76292%
                            The difference could well be chance: the p-value of 15.76292% is above the level of 5%, so this does not show that the spread of a is different from that of b
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#test_two_variances?a=48%2052%2051%2047%2055&b=58%2054%2060%2042%2057%2061)

## test_correlation

**Do two things really move together, or could that be chance?** It gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines correlation, t, which is r x (count - 2)^(1/2) / (1 - r^2)^(1/2), degrees of freedom (count - 2) and critical value. The test starts from a correlation of 0.

| Input | |
|---|---|
| `a` | The first numbers, at least 3 and 10000 at most; or give correlation and count. May be left out |
| `b` | The second numbers, one for each of the first. May be left out |
| `correlation` | Instead of a and b: their correlation, above -1 and below 1. May be left out |
| `count` | Instead of a and b: how many pairs there are, from 3 to 500000. May be left out |
| `side` | What the test looks for. `two-sided` (another correlation than 0 in any direction), `less` (only below), `greater` (only above); left out: `two-sided` |
| `level` | How often the test may see a difference where there is none, in percent; from 0.000001, and below 50. Left out: `5` |

```sh
blood-finance test_correlation --a '2 -1 3 1 -2' --b '1 -1 2 2 -1'
```

```
Do two lists of 5 numbers move together?

  mean of a            (2 + (-1) + 3 + 1 + (-2)) / 5                                         = 0.6
  mean of b            (1 + (-1) + 2 + 2 + (-1)) / 5                                         = 0.6
  together             (2 - 0.6) x (1 - 0.6) + (-1 - 0.6) x (-1 - 0.6) + (3 - 0.6) x (2 - 0.6) + (1 - 0.6) x (2 - 0.6) + (-2 - 0.6) x (-1 - 0.6)
                                                                                             = 11.2
  squares of a         (2 - 0.6)^2 + (-1 - 0.6)^2 + (3 - 0.6)^2 + (1 - 0.6)^2 + (-2 - 0.6)^2 = 17.2
  squares of b         (1 - 0.6)^2 + (-1 - 0.6)^2 + (2 - 0.6)^2 + (2 - 0.6)^2 + (-1 - 0.6)^2 = 9.2
  correlation          11.2 / (17.2^(1/2) x 9.2^(1/2))                                       = 0.8903482010485
  t                    0.8903482010485 x (5 - 2)^(1/2) / (1 - 0.8903482010485^2)^(1/2)       = 3.387207
  degrees of freedom   5 - 2                                                                 = 3
  critical value       the number with 97.5% of the Student t curve below it                 = 3.182446
                       a t this far from 0 or farther, on either side, is more than chance
  p-value              twice the part of the Student t curve above 3.387207                  = 4.286297%
                       More than chance: the p-value of 4.286297% is not above the level of 5%, so it looks as if the true correlation is different from 0
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#test_correlation?a=2%20-1%203%201%20-2&b=1%20-1%202%202%20-1)

## test_independence

**Do two ways to sort people or things have to do with each other, or could that be chance?** It gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines chi-square, degrees of freedom ((rows - 1) x (columns - 1)) and critical value. What is expected in a cell is total of its row x total of its column / total of all. A note says when fewer than 5 are expected somewhere, because the result is rough then. Also known as `chi_square_test`.

| Input | |
|---|---|
| `table` | How many there are of each kind: a row with blanks between the numbers, and ; between the rows, such as 30 10;20 40, without totals. Whole numbers from 0; 2 to 50 rows and columns; no row and no column with only 0 |
| `yates` | Only for 2 rows and 2 columns: take 0.5 from every difference before it is squared, or the whole difference when that is smaller (Yates)?. Left out: `no` |
| `level` | How often the test may see a difference where there is none, in percent; from 0.000001, and below 50. Left out: `5` |

```sh
blood-finance test_independence --table '30 10;20 40'
```

```
Do the 2 rows and 2 columns of a table of 100 have to do with each other?

  row 1, column 1      (30 - 40 x 50 / 100)^2 / (40 x 50 / 100)             = 5
  row 1, column 2      (10 - 40 x 50 / 100)^2 / (40 x 50 / 100)             = 5
  row 2, column 1      (20 - 60 x 50 / 100)^2 / (60 x 50 / 100)             = 3.333333333333
  row 2, column 2      (40 - 60 x 50 / 100)^2 / (60 x 50 / 100)             = 3.333333333333
  chi-square           5 + 5 + 3.333333333333 + 3.333333333333              = 16.666667
                       what is expected in a cell is the total of its row x the total of its column / 100
  degrees of freedom   (2 - 1) x (2 - 1)                                    = 1
  critical value       the number with 95% of the chi-square curve below it = 3.841459
                       a chi-square that is not below it is more than chance
  p-value              the part of the chi-square curve above 16.666667     = 0.00445571%
                       More than chance: the p-value of 0.00445571% is not above the level of 5%, so it looks as if the rows and the columns have to do with each other
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#test_independence?table=30%2010%3B20%2040)

## test_ranks

**Is one group higher than the other, when only the order of the values counts?** It gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines rank sum and U for apart (U = rank sum of a - n1 x (n1 + 1) / 2), and W for pairs (the ranks of the differences above 0 added), and with the normal distribution middle, standard deviation, z and critical value. Equal values share the average of their ranks. Exact: all orders are counted; two-sided it is twice the smaller side, where each side has the found number in it, and 100% at most. Normal: z = (U - n1 n2 / 2) / s with s^2 = n1 n2 / 12 x (N + 1 - T / (N (N - 1))), or z = (W - n (n + 1) / 4) / s with s^2 = n (n + 1) (2 n + 1) / 24 - T / 48; T is the sum of t^3 - t over every group of t equal values. Pairs whose difference is 0 are left out first, and do not count in n. Also known as `mann_whitney`, `wilcoxon`.

| Input | |
|---|---|
| `of` | How the two lists belong together. `apart` (two separate groups (Wilcoxon rank sum, Mann-Whitney U)), `pairs` (two numbers for each thing, in the same order (Wilcoxon signed ranks); the test looks at a - b) |
| `a` | The first numbers; 1000 at most |
| `b` | The second numbers; 1000 at most |
| `method` | How the p-value is found. `usual` (exact when no values are equal and each group has 25 values at most, or for pairs 25 differences that are not 0, and otherwise normal), `exact` (always exact, and refused where the usual way would not do it), `normal` (always the normal distribution); left out: `usual` |
| `continuity` | Only with the normal distribution: move U or W by 0.5 before z is found, because they move in steps? Two-sided 0.5 nearer to the middle and never past it, for less 0.5 is added, for greater 0.5 is taken away. Left out: `yes` |
| `side` | What the test looks for. `two-sided` (another level in any direction), `less` (only below), `greater` (only above); left out: `two-sided` |
| `level` | How often the test may see a difference where there is none, in percent; from 0.000001, and below 50. Left out: `5` |

```sh
blood-finance test_ranks --of apart --a '48 52 51 47 55' --b '58 54 60 53 57 61'
```

```
Is a higher or lower than b, by the ranks of 5 and 6 values?

  rank sum   2 + 4 + 3 + 1 + 7    = 17
             the ranks of a among all 11 values, 1 for the smallest
  U          17 - 5 x (5 + 1) / 2 = 2
             in how many of all 30 pairs of one a and one b the a is higher
  p-value    2 x 4 / 462 x 100    = 1.731602%
             More than chance: the p-value of 1.731602% is not above the level of 5%, so it looks as if one group is higher than the other; exact: 4 of all 462 ways to share out the ranks give a U of 2 or less
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#test_ranks?of=apart&a=48%2052%2051%2047%2055&b=58%2054%2060%2053%2057%2061)

## test_signs

**Are more values above this number than below it, or could that be chance?** It gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines above, below. It is exact, from the binomial distribution with a chance of 50%: two-sided it is twice the smaller side, where each side has the found number in it, and 100% at most. Values equal to the number are left out. For two measurements of the same things give the differences. Also known as `sign_test`.

| Input | |
|---|---|
| `values` | The values, or the differences of pairs; 10000 at most |
| `compare` | The middle value (median) to compare with. Left out: `0` |
| `side` | What the test looks for. `two-sided` (another middle value in any direction), `less` (only below), `greater` (only above); left out: `two-sided` |
| `level` | How often the test may see a difference where there is none, in percent; from 0.000001, and below 50. Left out: `5` |

```sh
blood-finance test_signs --values '3 -1 4 2 5 6 2 -2 3 1'
```

```
Is the middle value different from 0? By the signs of 10 values

  above     how many values are above 0    = 8
  below     how many values are below 0    = 2
  p-value   2 x (1 + 10 + 45) / 2^10 x 100 = 10.9375%
            The difference could well be chance: the p-value of 10.9375% is above the level of 5%, so this does not show that the middle value is different from 0; if 0 were the middle, each value would be above or below it with a chance of 50%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#test_signs?values=3%20-1%204%202%205%206%202%20-2%203%201)

## test_power

**How many do I need to see a difference, and how likely does a test see it?** It gives for size the count, rounded up, and for two averages it is the count in each group; for power the chance in percent that the test sees the difference. By the normal distribution: power = N(d x n^(1/2) / deviation - z), and for two averages d x (n / 2)^(1/2) / deviation. z has the level beyond it, or half of it when two-sided; the side away from the difference is left out.

| Input | |
|---|---|
| `of` | What is asked. `size` (how many are needed for a power), `power` (how likely a test with this count sees the difference) |
| `means` | What is compared. `one` (one average with a fixed number, or pairs), `two` (the averages of two groups of the same size) |
| `difference` | The difference that should be seen; its sign does not matter |
| `deviation` | The standard deviation of the values, or of the differences for pairs; the same in both groups |
| `power` | Only for size: how likely the test should see the difference, in percent, such as 80; above the level, and 99.999999 at most. May be left out |
| `count` | Only for power: how many there are, and for two averages how many in each group; 1000000 at most. May be left out |
| `side` | What the test looks for. `two-sided` (a difference in any direction), `one-sided` (only in one direction); left out: `two-sided` |
| `level` | How often the test may see a difference where there is none, in percent; from 0.000001, and below 50. Left out: `5` |

```sh
blood-finance test_power --of size --means two --difference 5 --deviation 10 --power 80
```

```
Number of values in each group to see a difference of 5 in two averages, with a standard deviation of 10, two-sided at 5% and a power of 80%

  z for the level   the number with 97.5% of the normal distribution below it = 1.9599639845401
  z for the power   the number with 80% of the normal distribution below it   = 0.8416212335729
  needed            2 x ((1.9599639845401 + 0.8416212335729) x 10 / 5)^2      = 62.791037874793
  rounded           to whole numbers, always up                               = 63
                    in each of the two groups
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#test_power?of=size&means=two&difference=5&deviation=10&power=80)
