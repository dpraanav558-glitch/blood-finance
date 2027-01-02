# Lines and forecasts

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## regression

**Which straight line lies closest to the points (linear regression)?** It gives the slope of the line y = intercept + slope x x, by least squares. The working has "slope", "intercept" and "R2" (the part of the movement of y that the line explains, from 0 to 1; 0 when y never changes). With 3 points or more it also has "standard error" (of the line: the root of the squared distances of the points from it, divided by n - 2), "standard error of the slope", "standard error of the intercept", and when the points do not all lie on the line, "t of the slope", "t of the intercept" (each number divided by its standard error), "p of the slope" and "p of the intercept" (the chance, as a number from 0 to 1, that a t with n - 2 degrees of freedom is at least as far from 0 on either side). From 2 to 10000 points. Also known as `slope`, `linest`.

| Input | |
|---|---|
| `x` | The numbers that explain (the cause), such as what was spent on advertising; they must not all be the same. SLOPE and LINEST in Excel have y first |
| `y` | The numbers that are explained (the effect), one for each x |

```sh
blood-finance regression --x '1 2 3 4 5' --y '2 4 5 4 5'
```

```
Straight line through 5 points

  average of x                      (1 + 2 + 3 + 4 + 5) / 5                                              = 3
  average of y                      (2 + 4 + 5 + 4 + 5) / 5                                              = 4
  together                          (1 - 3) x (2 - 4) + (2 - 3) x (4 - 4) + (3 - 3) x (5 - 4) + (4 - 3) x (4 - 4) + (5 - 3) x (5 - 4)
                                                                                                         = 6
  x alone                           (1 - 3)^2 + (2 - 3)^2 + (3 - 3)^2 + (4 - 3)^2 + (5 - 3)^2            = 10
  y alone                           (2 - 4)^2 + (4 - 4)^2 + (5 - 4)^2 + (4 - 4)^2 + (5 - 4)^2            = 6
  slope                             6 / 10                                                               = 0.6
  intercept                         4 - 0.6 x 3                                                          = 2.2
  R2                                6^2 / (10 x 6)                                                       = 0.6
  left over                         the squared distances of the points from the line added              = 2.4
  standard error                    (2.4 / (5 - 2))^(1/2)                                                = 0.894427190999915879
  standard error of the slope       0.894427190999915879 / 10^(1/2)                                      = 0.28284271247461901
  standard error of the intercept   0.894427190999915879 x (1 / 5 + 3^2 / 10)^(1/2)                      = 0.938083151964685911
  t of the slope                    0.6 / 0.28284271247461901                                            = 2.12132
  t of the intercept                2.2 / 0.938083151964685911                                           = 2.345208
  p of the slope                    the chance of a t at least this far from 0 with 3 degrees of freedom = 0.124027
  p of the intercept                the chance of a t at least this far from 0 with 3 degrees of freedom = 0.100743
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#regression?x=1%202%203%204%205&y=2%204%205%204%205)

## multiple_regression

**How do several causes together explain a number (multiple regression)?** It gives R2, the part of the movement of y that all causes together explain. The equation is y = constant + b1 x cause 1 + b2 x cause 2 + ..., by least squares. The table "Causes" has the rows constant, cause 1, cause 2, ... with coefficient, standard error, t and p (two-sided, with n - k - 1 degrees of freedom for k causes). The table "Fit" has the rows R2, adjusted R2 (1 - (1 - R2)(n - 1) / (n - k - 1)), standard error (of the equation), F, p of F and observations, in the column value. Cells that have no meaning, such as t when every point fits exactly, are empty.

| Input | |
|---|---|
| `y` | The numbers that are explained |
| `causes` | A row for each y, in the same order, with the value of every cause: blanks between the numbers and ; between the rows, such as 1 2;2 1;3 4. 1 to 10 causes, 1000 rows at most, and at least 2 rows more than causes |

```sh
blood-finance multiple_regression --y '3 5 8 9 13 14' --causes '1 1;2 1;3 2;4 2;5 4;6 3'
```

```
2 causes and 6 rows

Causes

  cause     coefficient  standard error         t         p
  constant     0.409091        0.321412  1.272792  0.292775
  cause 1      1.761364        0.162703  10.82567  0.001686
  cause 2      0.965909        0.260374  3.709704  0.034048

Fit

  measure              value
  R2                0.996347
  adjusted R2       0.993912
  standard error      0.3371
  F               409.166667
  p of F            0.000221
  observations             6

How 2 causes explain a number, from 6 rows

  all              the squared distances of y from its average added                        = 93.333333333333333333
  left over        the squared distances of y from the equation added                       = 0.340909090909090909
  standard error   (0.340909090909090909 / (6 - 2 - 1))^(1/2)                               = 0.337099931231621043
  adjusted R2      1 - 0.340909090909090909 / 93.333333333333333333 x (6 - 1) / (6 - 2 - 1) = 0.993912
  F                (93.333333333333333333 - 0.340909090909090909) / 2 / (0.340909090909090909 / (6 - 2 - 1))
                                                                                            = 409.166667
  R2               1 - 0.340909090909090909 / 93.333333333333333333                         = 0.996347
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#multiple_regression?y=3%205%208%209%2013%2014&causes=1%201%3B2%201%3B3%202%3B4%202%3B5%204%3B6%203)

## anova

**Do groups really differ, or how good is the fit of a line (analysis of variance)?** It gives F: the mean square between groups (or of the line) divided by the mean square within groups (or of the rest). The table "ANOVA" has the rows "between groups", "within groups" and "total", or "line", "rest" and "total", with sum of squares, degrees of freedom, mean square, F and p (the chance that an F is at least this large when there is no difference). The working also has "R2", the first sum of squares divided by the total. It is refused when nothing is left within the groups or beside the line, because F would have no end. 1000 rows at most; a line needs at least 2 rows more than causes, and 10 causes at most; of groups, at least one must have 2 numbers.

| Input | |
|---|---|
| `rows` | For groups: a row for each group with its numbers, such as 6 8 4;8 12 9;13 9 11. For a line: a row for each point, the explained number first and then its causes, such as 3 1 1;5 2 1;8 3 2 |
| `of` | What the rows are. `groups` (groups of numbers, which may have different lengths (one-way ANOVA)), `line` (points of a regression with one cause or several) |

```sh
blood-finance anova --rows '6 8 4 5 3 4;8 12 9 11 6 8;13 9 11 8 7 12' --of groups
```

```
Analysis of variance of 3 groups

ANOVA

  source          sum of squares  degrees of freedom  mean square         F         p
  between groups              84                   2           42  9.264706  0.002399
  within groups               68                  15     4.533333

  total                      152                  17

Do 3 groups differ?

  between groups   6 x (5 - 8)^2 + 6 x (9 - 8)^2 + 6 x (10 - 8)^2                             = 84
  within groups    the squared distances of all numbers from the average of their group added = 68
  R2               84 / (84 + 68)                                                             = 0.552632
  F                (84 / 2) / (68 / 15)                                                       = 9.264706
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#anova?rows=6%208%204%205%203%204%3B8%2012%209%2011%206%208%3B13%209%2011%208%207%2012&of=groups)

## prediction_range

**In which range will y lie for a new x?** It gives the forecast, the y of the straight line at this x. The working has "low" and "high", the two ends of the range: forecast - t x error and forecast + t x error. t is the value of Student's t with n - 2 degrees of freedom that leaves half of (100 - confidence) percent on each side. error is s x (1 + 1/n + (at - average of x)^2 / sum of squares of x)^(1/2) for one new y, and the same without the first 1 for the average; s is the standard error of the line. From 3 to 10000 points.

| Input | |
|---|---|
| `x` | The numbers that explain (the cause), such as what was spent on advertising; they must not all be the same. SLOPE and LINEST in Excel have y first |
| `y` | The numbers that are explained (the effect), one for each x |
| `at` | The x for which y is wanted |
| `confidence` | How sure the range shall be, in percent, above 0 and below 100. Left out: `95` |
| `range_for` | What shall lie in the range. `one` (a single new y), `average` (the average of all y that belong to this x); left out: `one` |

```sh
blood-finance prediction_range --x '1 2 3 4 5' --y '2 4 5 4 5' --at 6
```

```
Range of y at x = 6, 95% sure, from 5 points

  average of x     (1 + 2 + 3 + 4 + 5) / 5                                             = 3
  average of y     (2 + 4 + 5 + 4 + 5) / 5                                             = 4
  together         (1 - 3) x (2 - 4) + (2 - 3) x (4 - 4) + (3 - 3) x (5 - 4) + (4 - 3) x (4 - 4) + (5 - 3) x (5 - 4)
                                                                                       = 6
  x alone          (1 - 3)^2 + (2 - 3)^2 + (3 - 3)^2 + (4 - 3)^2 + (5 - 3)^2           = 10
  y alone          (2 - 4)^2 + (4 - 4)^2 + (5 - 4)^2 + (4 - 4)^2 + (5 - 4)^2           = 6
  slope            6 / 10                                                              = 0.6
  intercept        4 - 0.6 x 3                                                         = 2.2
  R2               6^2 / (10 x 6)                                                      = 0.6
  left over        the squared distances of the points from the line added             = 2.4
  standard error   (2.4 / (5 - 2))^(1/2)                                               = 0.894427190999915879
  forecast         2.2 + 0.6 x 6                                                       = 5.8
  t                Student's t with 3 degrees of freedom that leaves 2.5% on each side = 3.182446305283709593
  error            0.894427190999915879 x (1 + 1 / 5 + (6 - 3)^2 / 10)^(1/2)           = 1.296148139681572046
  low              5.8 - 3.182446305283709593 x 1.296148139681572046                   = 1.675078
  high             5.8 + 3.182446305283709593 x 1.296148139681572046                   = 9.924922
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#prediction_range?x=1%202%203%204%205&y=2%204%205%204%205&at=6)

## curve_fit

**Which curved line lies closest to the points?** It gives b, the number that says how the curve bends. The working also has "a", "b" and "R2", and "y at ..." when `at` is given. When `a` needs more than 28 digits, as with years as x, a note stands in its place, and a note also says how small an `a` close to 0 is. From 2 to 10000 points. The curve is a straight line by least squares through the logarithms, as a trendline in Excel, so R2 is that of the line through the logarithms (and not of the values themselves).

| Input | |
|---|---|
| `x` | The numbers that explain (the cause), such as what was spent on advertising; they must not all be the same. SLOPE and LINEST in Excel have y first |
| `y` | The numbers that are explained (the effect), one for each x |
| `curve` | The shape. `logarithmic` (y = a + b x ln(x); every x must be above 0), `exponential` (y = a x e^(b x x), by a line through x and ln(y); every y must be above 0), `power` (y = a x x^b, by a line through ln(x) and ln(y); every x and y must be above 0) |
| `at` | An x for which y is wanted. May be left out |

```sh
blood-finance curve_fit --x '1 2 3 4' --y '3 12 27 48' --curve power
```

```
Curve y = a x x^b through 4 points

  average of ln(x)   (0 + 0.6931471805599453094172 + 1.0986122886681096913952 + 1.3862943611198906188345) / 4
                                                                                            = 0.79451345758698640491
  average of ln(y)   (1.0986122886681096913952 + 2.4849066497880003102297 + 3.2958368660043290741857 + 3.8712010109078909290642) / 4
                                                                                            = 2.68763920384208250122
  together           (0 - 0.79451345758698640491) x (1.0986122886681096913952 - 2.68763920384208250122) + (0.6931471805599453094172 - 0.79451345758698640491) x (2.4849066497880003102297 - 2.68763920384208250122) + (1.0986122886681096913952 - 0.79451345758698640491) x (3.2958368660043290741857 - 2.68763920384208250122) + (1.3862943611198906188345 - 0.79451345758698640491) x (3.8712010109078909290642 - 2.68763920384208250122)
                                                                                            = 2.168414986512553843
  ln(x) alone        (0 - 0.79451345758698640491)^2 + (0.6931471805599453094172 - 0.79451345758698640491)^2 + (1.0986122886681096913952 - 0.79451345758698640491)^2 + (1.3862943611198906188345 - 0.79451345758698640491)^2
                                                                                            = 1.084207493256276922
  ln(y) alone        (1.0986122886681096913952 - 2.68763920384208250122)^2 + (2.4849066497880003102297 - 2.68763920384208250122)^2 + (3.2958368660043290741857 - 2.68763920384208250122)^2 + (3.8712010109078909290642 - 2.68763920384208250122)^2
                                                                                            = 4.336829973025107686
  slope              2.168414986512553843 / 1.084207493256276922                            = 2
  intercept          2.68763920384208250122 - 2 x 0.79451345758698640491                    = 1.098612288668109691
  R2                 2.168414986512553843^2 / (1.084207493256276922 x 4.336829973025107686) = 1
  a                  e^(1.098612288668109691)                                               = 3
  b                  the slope                                                              = 2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#curve_fit?x=1%202%203%204&y=3%2012%2027%2048&curve=power)

## trend

**How do numbers go on that rise or fall by about the same amount each time (straight trend)?** It gives the forecast for the last period that is asked for. The straight line by least squares runs through the points (1, first value), (2, second value) and so on. The working has "slope" (the change each period) and "intercept" (the line at period 0). The table "Forecast" has the columns period and forecast, and goes on counting after the last period.

| Input | |
|---|---|
| `values` | The numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1 |
| `ahead` | For how many periods after the last one a forecast is made, from 1 to 100. Left out: `1` |

```sh
blood-finance trend --values '10 12 15 15 18'
```

```
Straight trend from 5 periods

Forecast

  period  forecast
       6      19.7

Straight trend through 5 periods

  average of period   (1 + 2 + 3 + 4 + 5) / 5                                             = 3
  average of value    (10 + 12 + 15 + 15 + 18) / 5                                        = 14
  together            (1 - 3) x (10 - 14) + (2 - 3) x (12 - 14) + (3 - 3) x (15 - 14) + (4 - 3) x (15 - 14) + (5 - 3) x (18 - 14)
                                                                                          = 19
  period alone        (1 - 3)^2 + (2 - 3)^2 + (3 - 3)^2 + (4 - 3)^2 + (5 - 3)^2           = 10
  value alone         (10 - 14)^2 + (12 - 14)^2 + (15 - 14)^2 + (15 - 14)^2 + (18 - 14)^2 = 38
  slope               19 / 10                                                             = 1.9
  intercept           14 - 1.9 x 3                                                        = 8.3
  R2                  19^2 / (10 x 38)                                                    = 0.95
  forecast            8.3 + 1.9 x 6                                                       = 19.7
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#trend?values=10%2012%2015%2015%2018)

## growth_trend

**How do numbers go on that grow by about the same percentage each time (growing trend)?** It gives the forecast for the last period that is asked for. The straight line by least squares runs through (period, ln(value)), and its numbers become values again with e^. The working has "growth", the growth in percent each period, and "start", the curve at period 0. The table "Forecast" has the columns period and forecast.

| Input | |
|---|---|
| `values` | The numbers of the past, all above 0, the oldest one first, one for each period without a gap |
| `ahead` | For how many periods after the last one a forecast is made, from 1 to 100. Left out: `1` |

```sh
blood-finance growth_trend --values '100 110 121 133.1'
```

```
Growing trend from 4 periods

Forecast

  period  forecast
       5    146.41

Growing trend through 4 periods

  average of period      (1 + 2 + 3 + 4) / 4                                   = 2.5
  average of ln(value)   (4.605170185988091368036 + 4.7004803657924162280799 + 4.7957905455967410881239 + 4.8911007254010659481678) / 4
                                                                               = 4.7481354556945786581
  together               (1 - 2.5) x (4.605170185988091368036 - 4.7481354556945786581) + (2 - 2.5) x (4.7004803657924162280799 - 4.7481354556945786581) + (3 - 2.5) x (4.7957905455967410881239 - 4.7481354556945786581) + (4 - 2.5) x (4.8911007254010659481678 - 4.7481354556945786581)
                                                                               = 0.4765508990216243
  period alone           (1 - 2.5)^2 + (2 - 2.5)^2 + (3 - 2.5)^2 + (4 - 2.5)^2 = 5
  ln(value) alone        (4.605170185988091368036 - 4.7481354556945786581)^2 + (4.7004803657924162280799 - 4.7481354556945786581)^2 + (4.7957905455967410881239 - 4.7481354556945786581)^2 + (4.8911007254010659481678 - 4.7481354556945786581)^2
                                                                               = 0.0454201518716636721
  slope                  0.4765508990216243 / 5                                = 0.09531017980432486
  intercept              4.7481354556945786581 - 0.09531017980432486 x 2.5     = 4.509860006183766508
  R2                     0.4765508990216243^2 / (5 x 0.0454201518716636721)    = 1
  start                  e^(4.509860006183766508)                              = 90.909090909090909091
  growth                 (e^(0.09531017980432486) - 1) x 100                   = 10%
  forecast               e^(4.509860006183766508 + 0.09531017980432486 x 5)    = 146.41
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#growth_trend?values=100%20110%20121%20133.1)

## moving_average

**What is the average of the last few periods (moving average)?** It gives the last moving average. The table "Averages" has the columns period, value and average; the average is empty where there are not enough periods for it.

| Input | |
|---|---|
| `values` | The numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1 |
| `periods` | How many periods go into each average, from 1 to as many as there are values |
| `rule` | Where an average stands. `trailing` (at the last of its periods, so that the last one is a forecast for the next period), `centred` (at the middle one of its periods; for an even number it is the average of two neighbouring averages, so that it stands on a period too); left out: `trailing` |
| `weights` | How much each period counts, the oldest one first; as many as there are periods, none below 0, not all 0, and only with the rule trailing. Left out, all count the same. May be left out |

```sh
blood-finance moving_average --values '10 12 14 16 18' --periods 3
```

```
Moving average of 3 periods

Averages

  period  value  average
       1     10
       2     12
       3     14       12
       4     16       14
       5     18       16

Moving average of 3 periods, from 5

  moving average   (14 + 16 + 18) / 3 = 16
                   it stands at period 5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#moving_average?values=10%2012%2014%2016%2018&periods=3)

## smoothing

**What comes next when new numbers count more than old ones (exponential smoothing)?** It gives the forecast for the last period that is asked for. The table "Past" has the columns period, value, forecast (made one period before), error (value - forecast), level, trend and season; the table "Forecast" has period and forecast. Nothing is rounded on the way. The kind multiplicative is refused when a level falls to 0 or below.

| Input | |
|---|---|
| `values` | The numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1 |
| `kind` | What is followed. L is the level, T the trend, S the season, y the value, t the period, s the number of seasons. `simple` (L1 = y1, or `first` is the forecast for period 1 and L1 = alpha x y1 + (1 - alpha) x first. Then L(t) = alpha x y(t) + (1 - alpha) x L(t-1). Every forecast is the last level), `trend` (with a trend (Holt). L1 = y1 and T1 = y2 - y1. From period 2 on L(t) = alpha x y(t) + (1 - alpha) x (L(t-1) + T(t-1)) and T(t) = beta x (L(t) - L(t-1)) + (1 - beta) x T(t-1). The forecast for m periods later is L + m x T), `additive` (with a trend and seasons that are added (Holt-Winters). After the first round of s periods L is the average of that round, T is the average of the second round less that of the first, divided by s, and S(i) = y(i) - L. From period s + 1 on L(t) = alpha x (y(t) - S(t-s)) + (1 - alpha) x (L(t-1) + T(t-1)), T as above, and S(t) = gamma x (y(t) - L(t)) + (1 - gamma) x S(t-s). The forecast is L + m x T + the newest S of that season), `multiplicative` (with a trend and seasons that are multiplied. As additive, with S(i) = y(i) / L, y(t) / S(t-s) in place of y(t) - S(t-s), y(t) / L(t) in place of y(t) - L(t), and the forecast (L + m x T) x S. All values must be above 0) |
| `alpha` | How much the newest value counts for the level, from 0 to 1, such as 0.3 |
| `beta` | How much the newest change counts for the trend, from 0 to 1; needed for all kinds but simple. May be left out |
| `gamma` | How much the newest value counts for its season, from 0 to 1; needed for additive and multiplicative. May be left out |
| `season` | How many periods a round of seasons has, from 2 to 366; needed for additive and multiplicative. At least two full rounds of values are needed. May be left out |
| `first` | Only for simple: the forecast for period 1, when there was one. May be left out |
| `ahead` | For how many periods after the last one a forecast is made, from 1 to 100. Left out: `1` |

```sh
blood-finance smoothing --values '50 52 47 51 49' --kind simple --alpha 0.3
```

```
Smoothing of 5 periods

Past

  period  value  forecast   error    level  trend  season
       1     50                         50
       2     52        50       2     50.6
       3     47      50.6    -3.6    49.52
       4     51     49.52    1.48   49.964
       5     49    49.964  -0.964  49.6748

Forecast

  period  forecast
       6   49.6748

Smoothing of 5 periods, simple

  first level   the first number        = 50
  last level    0.3 x 49 + 0.7 x 49.964 = 49.6748
  forecast      the last level          = 49.6748
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#smoothing?values=50%2052%2047%2051%2049&kind=simple&alpha=0.3)

## seasonal_index

**How strong is each season against the average (seasonal index)?** It gives no single value; the table "Index" with the columns season, average (of the ratios in percent, or of the values) and index. An index of 110 is a season that lies 10% above the average. All averages are multiplied with one number so that the indices have 100 as their average. It is refused when all averages together are 0 or below.

| Input | |
|---|---|
| `values` | The numbers of the past, the oldest one first, one for each period without a gap; for the rule ratio all above 0 |
| `season` | How many periods a round of seasons has: 4 for quarters, 12 for months; from 2 to 366. Period 1 belongs to season 1. At least two full rounds of numbers are needed |
| `rule` | How the index of a season is found. `ratio` (ratio to the moving average. The moving average of one round stands at the middle of its periods; for an even season it is the average of two neighbours (centred). Each value is divided by the one of its period, where there is one. These ratios are averaged for each season), `simple` (the average of the values of each season); left out: `ratio` |

```sh
blood-finance seasonal_index --values '10 20 30 40 12 22 33 45' --season 4 --rule simple
```

```
Seasonal index of 4 seasons

Index

  season  average       index
       1       11   41.509434
       2       21   79.245283
       3     31.5  118.867925
       4     42.5  160.377358

Index of 4 seasons from 8 periods, by simple averages

  averages together   11 + 21 + 31.5 + 42.5 = 106
  factor              100 x 4 / 106         = 3.77358490566037735849
                      every average is multiplied with this, and so the indices have 100 as their average
  season 1            11 x 100 x 4 / 106    = 41.509434
  season 2            21 x 100 x 4 / 106    = 79.245283
  season 3            31.5 x 100 x 4 / 106  = 118.867925
  season 4            42.5 x 100 x 4 / 106  = 160.377358
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#seasonal_index?values=10%2020%2030%2040%2012%2022%2033%2045&season=4&rule=simple)

## seasonal_forecast

**How do numbers with seasons go on?** It gives the forecast for the last period that is asked for. Each value is divided by the index of its season (see seasonal_index) and multiplied with 100; the straight trend by least squares runs through these numbers and the periods 1, 2, 3, ...; and its value for a later period is multiplied with the index of that season / 100. The table "Forecast" has the columns period, season, trend, index and forecast.

| Input | |
|---|---|
| `values` | The numbers of the past, all above 0, the oldest one first, one for each period without a gap |
| `season` | How many periods a round of seasons has: 4 for quarters, 12 for months; from 2 to 366. Period 1 belongs to season 1. At least two full rounds of numbers are needed |
| `rule` | How the index of a season is found. `ratio` (ratio to the moving average. The moving average of one round stands at the middle of its periods; for an even season it is the average of two neighbours (centred). Each value is divided by the one of its period, where there is one. These ratios are averaged for each season), `simple` (the average of the values of each season); left out: `ratio` |
| `ahead` | For how many periods after the last one a forecast is made, from 1 to 100. Left out: `1` |

```sh
blood-finance seasonal_forecast --values '10 20 30 40 12 22 33 45' --season 4 --rule simple
```

```
Forecast with 4 seasons

Forecast

  period  season      trend      index   forecast
       9       1  29.282167  41.509434  12.154862

Forecast with 4 seasons from 8 periods

  averages together                     11 + 21 + 31.5 + 42.5                                  = 106
  factor                                100 x 4 / 106                                          = 3.77358490566037735849
                                        every average is multiplied with this, and so the indices have 100 as their average
  average of period                     (1 + 2 + 3 + 4 + 5 + 6 + 7 + 8) / 8                    = 4.5
  average of value without its season   (24.09090909090909090909 + 25.23809523809523809524 + 25.23809523809523809524 + 24.94117647058823529412 + 28.90909090909090909091 + 27.76190476190476190476 + 27.76190476190476190476 + 28.05882352941176470588) / 8
                                                                                               = 26.5
  together                              (1 - 4.5) x (24.09090909090909090909 - 26.5) + (2 - 4.5) x (25.23809523809523809524 - 26.5) + (3 - 4.5) x (25.23809523809523809524 - 26.5) + (4 - 4.5) x (24.94117647058823529412 - 26.5) + (5 - 4.5) x (28.90909090909090909091 - 26.5) + (6 - 4.5) x (27.76190476190476190476 - 26.5) + (7 - 4.5) x (27.76190476190476190476 - 26.5) + (8 - 4.5) x (28.05882352941176470588 - 26.5)
                                                                                               = 25.966895849248790425
  period alone                          (1 - 4.5)^2 + (2 - 4.5)^2 + (3 - 4.5)^2 + (4 - 4.5)^2 + (5 - 4.5)^2 + (6 - 4.5)^2 + (7 - 4.5)^2 + (8 - 4.5)^2
                                                                                               = 42
  value without its season alone        (24.09090909090909090909 - 26.5)^2 + (25.23809523809523809524 - 26.5)^2 + (25.23809523809523809524 - 26.5)^2 + (24.94117647058823529412 - 26.5)^2 + (28.90909090909090909091 - 26.5)^2 + (27.76190476190476190476 - 26.5)^2 + (27.76190476190476190476 - 26.5)^2 + (28.05882352941176470588 - 26.5)^2
                                                                                               = 22.836914120696082679
  slope                                 25.966895849248790425 / 42                             = 0.618259424982114058
  intercept                             26.5 - 0.618259424982114058 x 4.5                      = 23.71783258758048674
  R2                                    25.966895849248790425^2 / (42 x 22.836914120696082679) = 0.702997
  trend                                 23.71783258758048674 + 0.618259424982114058 x 9        = 29.28216741241951325985
  forecast                              29.28216741241951325985 x 41.5094339622641509434 / 100 = 12.154862
                                        41.5094339622641509434 is the index of season 1
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#seasonal_forecast?values=10%2020%2030%2040%2012%2022%2033%2045&season=4&rule=simple)

## autoregression

**What comes next when each number depends on the ones before it (autoregression, AR)?** It gives the forecast for the last period that is asked for. The equation is y(t) = constant + b1 x y(t-1) + b2 x y(t-2) + ..., by least squares over all periods that have enough periods before them. Later forecasts are made from earlier ones. The table "Equation" has the columns part (constant, lag 1, lag 2, ...) and coefficient, and the table "Forecast" has period and forecast.

| Input | |
|---|---|
| `values` | The numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1 |
| `lags` | How many periods back the equation looks, from 1 to 10; at least 2 x lags + 1 values are needed. Left out: `1` |
| `ahead` | For how many periods after the last one a forecast is made, from 1 to 100. Left out: `1` |

```sh
blood-finance autoregression --values '10 12 13 15 16 18' --ahead 1
```

```
Autoregression from 6 periods

Equation

  part      coefficient
  constant     1.947368
  lag 1        0.973684

Forecast

  period   forecast
       7  19.473684

Autoregression over 1 period back, from 6 periods

  constant   by least squares over the periods 2 to 6                        = 1.94736842105263157895
  lag 1      what the number 1 period before counts                          = 0.97368421052631578947
  R2         1 - the squared errors / the squared distances from the average = 0.948061
  forecast   1.94736842105263157895 + 0.97368421052631578947 x 18            = 19.473684
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#autoregression?values=10%2012%2013%2015%2016%2018&ahead=1)

## forecast_errors

**How wrong were my forecasts (RMSE, MAE, MAPE)?** It gives the RMSE. An error is always actual - forecast. The table "Errors" has the columns measure and value with these rows: ME (average of the errors), MAE (average of their sizes), MSE (average of their squares, divided by n), RMSE (the root of MSE), MPE and MAPE (the average of error / actual, and of its size, in percent), U1 (RMSE divided by the sum of the root of the average squared actual and the root of the average squared forecast), U2 (the root of the sum of ((forecast - actual) / actual before)^2 over the root of the sum of ((actual - actual before) / actual before)^2, both from period 2 on; 1 is as good as saying that nothing changes) and tracking signal (the sum of the errors divided by MAE). A measure that would divide by 0 has an empty value. Also known as `rmse`.

| Input | |
|---|---|
| `actual` | What really came, in order |
| `forecast` | What was forecast for the same periods |

```sh
blood-finance forecast_errors --actual '100 110 120 130' --forecast '98 112 119 135'
```

```
Errors of 4 forecasts

Errors

  measure              value
  ME                      -1
  MAE                    2.5
  MSE                    8.5
  RMSE              2.915476
  MPE              -0.707751
  MAPE              2.124417
  U1                 0.01255
  U2                0.296673
  tracking signal       -1.6

Errors of 4 forecasts

  ME                (-4) / 4                                                   = -1
                    below 0: the forecasts were too high on average
  MAE               10 / 4                                                     = 2.5
  MSE               34 / 4                                                     = 8.5
  MPE               (-0.02831002331002331) / 4 x 100                           = -0.707751
  MAPE              0.0849766899766899767 / 4 x 100                            = 2.124417
  U1                (34 / 4)^(1/2) / ((53,400 / 4)^(1/2) + (54,534 / 4)^(1/2)) = 0.01255
  U2                (0.00221875573921028466 / 0.0252089072543617998)^(1/2)     = 0.296673
                    below 1: better than saying that nothing changes
  tracking signal   (-4) / (10 / 4)                                            = -1.6
  RMSE              (34 / 4)^(1/2)                                             = 2.915476
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#forecast_errors?actual=100%20110%20120%20130&forecast=98%20112%20119%20135)
