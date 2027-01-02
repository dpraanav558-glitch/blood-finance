# Chance

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## normal_inverse

**Below which number does this part of the normal distribution lie?** It gives the number of standard deviations from the average, with 15 decimals, and not rounded in any other way; below 0 for a part below 0.5. It is the opposite of normal, and so it takes a part from 0 to 1 and no percent. Also known as `normsinv`.

| Input | |
|---|---|
| `part` | The part below the wanted number: above 0 and below 1, such as 0.975 for 97.5% |

```sh
blood-finance normal_inverse --part 0.975
```

```
N(1.959963984540054) = 0.975
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#normal_inverse?part=0.975)

## lognormal

**How likely is a number whose logarithm is normal, such as a price?** It gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `mean_log` | The average of the natural logarithm of the number, and not of the number itself; from -30 to 30 |
| `deviation_log` | The standard deviation of the natural logarithm; from 0.000001 to 5 |
| `of` | What is asked. `below` (the chance in percent of a number below x), `above` (the chance in percent of a number above x), `density` (the height of the curve at x, which is a plain number and no chance), `value` (the number that has the chance `chance` below it (the inverse)) |
| `x` | The number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0. May be left out |
| `chance` | Only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point. May be left out |

```sh
blood-finance lognormal --mean_log 0 --deviation_log 0.25 --of below --x 1.5
```

```
Chance below 1.5, lognormal; the logarithm has the average 0 and the standard deviation 0.25

  z          (ln(1.5) - 0) / 0.25                  = 1.6218604324327
             how many standard deviations the logarithm is above its average
  chance     N(1.6218604324327) x 100              = 94.758338%
  mean       e^(0 + 0.25^2 / 2)                    = 1.031743
  variance   (e^(0.25^2) - 1) x e^(2 x 0 + 0.25^2) = 0.068654
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#lognormal?mean_log=0&deviation_log=0.25&of=below&x=1.5)

## student_t

**How likely is a number of the Student t distribution?** It gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `degrees` | The degrees of freedom: from 1 to 1000000, and not always a whole number |
| `of` | What is asked. `below` (the chance in percent of a number below x), `above` (the chance in percent of a number above x), `density` (the height of the curve at x, which is a plain number and no chance), `value` (the number that has the chance `chance` below it (the inverse)) |
| `x` | The number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0. May be left out |
| `chance` | Only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point. May be left out |

```sh
blood-finance student_t --degrees 9 --of value --chance 97.5
```

```
Number with 97.5% below it, Student t with 9 degrees of freedom

  value      the number with 97.5% of the Student t curve below it = 2.262157
             found step by step with the incomplete beta function, because there is no formula
  mean       the curve is the same on both sides of 0              = 0
  variance   9 / (9 - 2)                                           = 1.285714
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#student_t?degrees=9&of=value&chance=97.5)

## chi_square

**How likely is a number of the chi-square distribution?** It gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `degrees` | The degrees of freedom: from 1 to 1000000, and not always a whole number |
| `of` | What is asked. `below` (the chance in percent of a number below x), `above` (the chance in percent of a number above x), `density` (the height of the curve at x, which is a plain number and no chance), `value` (the number that has the chance `chance` below it (the inverse)) |
| `x` | The number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0. May be left out |
| `chance` | Only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point. May be left out |

```sh
blood-finance chi_square --degrees 5 --of above --x 11.07
```

```
Chance above 11.07, chi-square with 5 degrees of freedom

  chance     the part of the chi-square curve above 11.07 = 5.000962%
             worked out with the incomplete gamma function, because there is no formula to type
  mean       the degrees of freedom                       = 5
  variance   2 x 5                                        = 10
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#chi_square?degrees=5&of=above&x=11.07)

## f_distribution

**How likely is a number of the F distribution?** It gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `degrees_1` | The degrees of freedom of the number above the line: from 1 to 1000000 |
| `degrees_2` | The degrees of freedom of the number below the line: from 1 to 1000000 |
| `of` | What is asked. `below` (the chance in percent of a number below x), `above` (the chance in percent of a number above x), `density` (the height of the curve at x, which is a plain number and no chance), `value` (the number that has the chance `chance` below it (the inverse)) |
| `x` | The number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0. May be left out |
| `chance` | Only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point. May be left out |

```sh
blood-finance f_distribution --degrees_1 3 --degrees_2 20 --of value --chance 95
```

```
Number with 95% below it, F with 3 and 20 degrees of freedom

  value      the number with 95% of the F curve below it           = 3.098391
             found step by step with the incomplete beta function, because there is no formula
  mean       20 / (20 - 2)                                         = 1.111111
  variance   2 x 20^2 x (3 + 20 - 2) / (3 x (20 - 2)^2 x (20 - 4)) = 1.080247
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#f_distribution?degrees_1=3&degrees_2=20&of=value&chance=95)

## binomial

**How likely are so many successes in a number of trials?** It gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `trials` | The number of trials, from 1 to 1000000 |
| `chance` | The chance of a success in each trial, in percent; the same in all trials, which do not touch each other; 0, or from 0.000001 to 100, and above 0 where a success is waited for |
| `of` | Which numbers are meant. `exactly` (this count), `at-most` (this count or fewer), `at-least` (this count or more), `between` (from count to up_to, both of them counted) |
| `count` | The number of successes; not more than there are trials |
| `up_to` | Only for between: the largest count that is meant. May be left out |

```sh
blood-finance binomial --trials 10 --chance 20 --of exactly --count 3
```

```
Chance of exactly 3 successes in 10 trials, each with a chance of 20%

  chance     120 x (20 / 100)^3 x (1 - 20 / 100)^7 x 100 = 20.132659%
             120 is the number of ways to have 3 of 10: 10! / (3! x 7!)
  mean       10 x 20 / 100                               = 2
  variance   10 x 20 / 100 x (1 - 20 / 100)              = 1.6
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#binomial?trials=10&chance=20&of=exactly&count=3)

## poisson

**How likely are so many events, when only their average number is known?** It gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `mean` | How many events there are on average in the same time; from 0.000001 to 100000 |
| `of` | Which numbers are meant. `exactly` (this count), `at-most` (this count or fewer), `at-least` (this count or more), `between` (from count to up_to, both of them counted) |
| `count` | The number of events; 1000000 at most |
| `up_to` | Only for between: the largest count that is meant. May be left out |

```sh
blood-finance poisson --mean 2.5 --of at-most --count 4
```

```
Chance of at most 4 events when there are 2.5 on average

  chance of 0   e^(-2.5) x 2.5^0 / 1 x 100   = 8.20849986239%
  chance of 1   e^(-2.5) x 2.5^1 / 1 x 100   = 20.521249655975%
  chance of 2   e^(-2.5) x 2.5^2 / 2 x 100   = 25.651562069968%
  chance of 3   e^(-2.5) x 2.5^3 / 6 x 100   = 21.376301724974%
                6 is 3!, all numbers from 1 to 3 multiplied
  chance of 4   e^(-2.5) x 2.5^4 / 24 x 100  = 13.360188578109%
  chance        8.20849986239 + 20.521249655975 + 25.651562069968 + 21.376301724974 + 13.360188578109
                                             = 89.117802%
  mean          the average number of events = 2.5
  variance      the same as the mean         = 2.5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#poisson?mean=2.5&of=at-most&count=4)

## negative_binomial

**How long does it take until there are so many successes?** It gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `successes` | How many successes are needed, from 1 to 100000 |
| `chance` | The chance of a success in each trial, in percent; the same in all trials, which do not touch each other; 0, or from 0.000001 to 100, and above 0 where a success is waited for |
| `counts` | What is counted; books differ. `failures` (the failures before the last success that is needed), `trials` (all trials up to it, with the successes) |
| `of` | Which numbers are meant. `exactly` (this count), `at-most` (this count or fewer), `at-least` (this count or more), `between` (from count to up_to, both of them counted) |
| `count` | The number of failures or of trials, as `counts` says; 1000000 at most; trials are never fewer than successes |
| `up_to` | Only for between: the largest count that is meant. May be left out |

```sh
blood-finance negative_binomial --successes 3 --chance 40 --counts failures --of exactly --count 4
```

```
Chance of exactly 4 failures until success number 3, each trial with a chance of 40%

  chance     15 x (40 / 100)^3 x (1 - 40 / 100)^4 x 100 = 12.4416%
             15 is the number of ways to place 4 failures before the last success: 6! / (4! x 2!)
  mean       3 x (1 - 40 / 100) / (40 / 100)            = 4.5
  variance   3 x (1 - 40 / 100) / (40 / 100)^2          = 11.25
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#negative_binomial?successes=3&chance=40&counts=failures&of=exactly&count=4)

## geometric

**How long does it take until the first success?** It gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `chance` | The chance of a success in each trial, in percent; the same in all trials, which do not touch each other; 0, or from 0.000001 to 100, and above 0 where a success is waited for |
| `counts` | What is counted; books differ. `failures` (the failures before the last success that is needed), `trials` (all trials up to it, with the successes) |
| `of` | Which numbers are meant. `exactly` (this count), `at-most` (this count or fewer), `at-least` (this count or more), `between` (from count to up_to, both of them counted) |
| `count` | The number of failures or of trials, as `counts` says; 1000000 at most; there is at least 1 trial |
| `up_to` | Only for between: the largest count that is meant. May be left out |

```sh
blood-finance geometric --chance 20 --counts trials --of at-most --count 3
```

```
Chance of at most 3 trials until the first success, each trial with a chance of 20%

  chance     (1 - (1 - 20 / 100)^3) x 100      = 48.8%
  mean       1 / (20 / 100)                    = 5
  variance   1 x (1 - 20 / 100) / (20 / 100)^2 = 20
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#geometric?chance=20&counts=trials&of=at-most&count=3)

## exponential

**How likely is such a wait until the next event?** It gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `mean` | The average wait, which is 1 divided by the number of events for each unit of time; from 0.000001 to 1000000000000 |
| `of` | What is asked. `below` (the chance in percent of a number below x), `above` (the chance in percent of a number above x), `density` (the height of the curve at x, which is a plain number and no chance), `value` (the number that has the chance `chance` below it (the inverse)) |
| `x` | The number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0. May be left out |
| `chance` | Only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point. May be left out |

```sh
blood-finance exponential --mean 10 --of below --x 5
```

```
Chance below 5, exponential with the average 10

  chance     (1 - e^(-(5 / 10))) x 100 = 39.346934%
  mean       the average wait          = 10
  variance   10^2                      = 100
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#exponential?mean=10&of=below&x=5)

## gamma_distribution

**How likely is a number of the gamma distribution, such as the wait for several events?** It gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `shape` | The shape, often k or alpha: from 0.01 to 1000000 |
| `scale` | The scale, often theta or beta; from 0.000001 to 1000000000000. The average is shape x scale. Where a book gives a rate, the scale is 1 / rate |
| `of` | What is asked. `below` (the chance in percent of a number below x), `above` (the chance in percent of a number above x), `density` (the height of the curve at x, which is a plain number and no chance), `value` (the number that has the chance `chance` below it (the inverse)) |
| `x` | The number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0. May be left out |
| `chance` | Only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point. May be left out |

```sh
blood-finance gamma_distribution --shape 3 --scale 2 --of below --x 5
```

```
Chance below 5, gamma with the shape 3 and the scale 2

  chance     the part of the gamma curve below 5 = 45.618688%
             worked out with the incomplete gamma function, because there is no formula to type
  mean       3 x 2                               = 6
  variance   3 x 2^2                             = 12
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#gamma_distribution?shape=3&scale=2&of=below&x=5)

## pareto

**How likely is a very large number, such as a large loss or income (Pareto)?** It gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `shape` | How fast large numbers become rare, often alpha: from 0.01 to 1000 |
| `least` | The smallest number that there can be; from 0.000001 to 1000000000000 |
| `of` | What is asked. `below` (the chance in percent of a number below x), `above` (the chance in percent of a number above x), `density` (the height of the curve at x, which is a plain number and no chance), `value` (the number that has the chance `chance` below it (the inverse)) |
| `x` | The number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0. May be left out |
| `chance` | Only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point. May be left out |

```sh
blood-finance pareto --shape 2 --least 1000 --of above --x 5000
```

```
Chance above 5,000, Pareto with the shape 2 and the smallest number 1,000

  chance   (1,000 / 5,000)^2 x 100 = 4%
  mean     2 x 1,000 / (2 - 1)     = 2,000
           there is a variance only with a shape above 2
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#pareto?shape=2&least=1000&of=above&x=5000)

## weibull

**How likely does something last for less than this time (Weibull)?** It gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

| Input | |
|---|---|
| `shape` | The shape, often k or beta: from 0.05 to 1000; below 1 failures become rarer with age, above 1 more frequent |
| `scale` | The scale, often lambda or eta: the time by which 63.2% have failed; from 0.000001 to 1000000000000 |
| `of` | What is asked. `below` (the chance in percent of a number below x), `above` (the chance in percent of a number above x), `density` (the height of the curve at x, which is a plain number and no chance), `value` (the number that has the chance `chance` below it (the inverse)) |
| `x` | The number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0. May be left out |
| `chance` | Only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point. May be left out |

```sh
blood-finance weibull --shape 1.5 --scale 10 --of below --x 5
```

```
Chance below 5, Weibull with the shape 1.5 and the scale 10

  power      (5 / 10)^1.5                               = 0.3535533905933
  chance     (1 - e^(-(0.3535533905933))) x 100         = 29.78115%
  mean       10 x G(1 + 1 / 1.5)                        = 9.027453
             G is the gamma function; for a whole number n, G(n) is (n - 1)!
  variance   10^2 x (G(1 + 2 / 1.5) - G(1 + 1 / 1.5)^2) = 37.569028
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#weibull?shape=1.5&scale=10&of=below&x=5)

## expected_value

**What do I get on average, and how far can it be off?** It gives the expected value. The working also has the lines variance and standard deviation (of all outcomes, each square weighed with its chance).

| Input | |
|---|---|
| `outcomes` | Everything that can happen; 1000 rows at most |
| in each row: `value` | What this outcome brings; below 0 for a loss |
| in each row: `chance` | Its chance in percent, from 0 to 100; all of them together must give exactly 100 |

```sh
blood-finance expected_value --outcomes '500=30;100=50;-400=20'
```

```
Expected value of 3 outcomes

  expected value       500 x 30 / 100 + 100 x 50 / 100 + (-400) x 20 / 100                             = 120
  variance             (500 - 120)^2 x 30 / 100 + (100 - 120)^2 x 50 / 100 + (-400 - 120)^2 x 20 / 100 = 97,600
  standard deviation   97,600^(1/2)                                                                    = 312.409987
                       how far an outcome is typically off
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#expected_value?outcomes=500%3D30%3B100%3D50%3B-400%3D20)

## bayes

**How likely is it now, after this news?** It gives the chance in percent after the news has come. The working also has the line `without the news`: the chance when it is known that the news did not come.

| Input | |
|---|---|
| `before` | How likely it was before, in percent, such as 1 for 1 firm in 100 that fails |
| `if_true` | How often the news comes when it is true, in percent, such as 90 |
| `if_false` | How often the news comes although it is not true, in percent, such as 5 |

```sh
blood-finance bayes --before 1 --if_true 90 --if_false 5
```

```
Chance after the news: 1% before, news in 90% of the cases when true and in 5% when not

  true, with the news       1 x 90 / 100                   = 0.9%
  not true, with the news   (100 - 1) x 5 / 100            = 4.95%
  all with the news         0.9 + 4.95                     = 5.85%
                            how often the news comes at all
  chance                    0.9 / 5.85 x 100               = 15.384615%
  without the news          (1 - 0.9) / (100 - 5.85) x 100 = 0.106213%
                            how likely it is when the news does not come
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bayes?before=1&if_true=90&if_false=5)

## chance_tree

**How likely is each end of a chain of chances?** It gives the expected value when every end has a value, and otherwise no single value. The table lists every end with its chance in percent: all chances on its way multiplied. In the working each end is a line of its own, named with its path, such as `up > down`, and the last line is `expected value` when there is one.

| Input | |
|---|---|
| `branches` | Each branch of the tree once, in any order; 1000 at most, and 20 on one way |
| in each row: `path` | The names from the start to this branch with > between them: `up` starts at the root, and `up > down` starts where `up` ends. Each name on the way needs a row of its own |
| in each row: `chance` | How likely this branch is taken by one who stands where it begins, in percent; the branches from one place must give exactly 100 together |
| in each row: `value` | What it brings when the tree ends here; only for ends, and for all of them or for none. May be left out |

```sh
blood-finance chance_tree --branches 'up=60;down=40;up > up=70=144;up > down=30=108;down > up=50=108;down > down=50=81'
```

```
        end  chance            value
    up > up     42%              144
  up > down     18%              108
  down > up     20%              108
down > down     20%               81

 all 4 ends    100%  117.72 expected

Tree with 4 ends

  up > up          60 / 100 x 70 / 100 x 100                                        = 42%
  up > down        60 / 100 x 30 / 100 x 100                                        = 18%
  down > up        40 / 100 x 50 / 100 x 100                                        = 20%
  down > down      40 / 100 x 50 / 100 x 100                                        = 20%
  expected value   144 x 42 / 100 + 108 x 18 / 100 + 108 x 20 / 100 + 81 x 20 / 100 = 117.72
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#chance_tree?branches=up%3D60%3Bdown%3D40%3Bup%20%3E%20up%3D70%3D144%3Bup%20%3E%20down%3D30%3D108%3Bdown%20%3E%20up%3D50%3D108%3Bdown%20%3E%20down%3D50%3D81)

## permutations

**In how many orders can things be taken?** It gives the number of ways, exact; the order counts, so first A and then B is another way than first B and then A. To take nothing is 1 way, also from 0 things. More than there are is refused, unless the same thing can be taken again. A number of ways with more than 24 digits is refused. Also known as `npr`.

| Input | |
|---|---|
| `things` | How many things there are; 1000000 at most |
| `taken` | How many of them are taken; 1000000 at most |
| `again` | May the same thing be taken more than once?. Left out: `no` |

```sh
blood-finance permutations --things 10 --taken 3
```

```
Orders of 3 out of 10 things

  ways   10 x 9 x 8 = 720
         10! / 7!: one thing less is left for each place
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#permutations?things=10&taken=3)

## combinations

**In how many ways can things be chosen, whatever the order?** It gives the number of ways, exact; the order does not count. To take nothing is 1 way, also from 0 things. More than there are is refused, unless the same thing can be taken again. A number of ways with more than 24 digits is refused. Also known as `ncr`.

| Input | |
|---|---|
| `things` | How many things there are; 1000000 at most |
| `taken` | How many of them are taken; 1000000 at most |
| `again` | May the same thing be taken more than once?. Left out: `no` |

```sh
blood-finance combinations --things 10 --taken 3
```

```
Choices of 3 out of 10 things

  ways   10 x 9 x 8 / (1 x 2 x 3) = 120
         10! / (3! x 7!)
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#combinations?things=10&taken=3)

## sample_size

**How many must I ask or measure?** It gives the number, always rounded up. It is z^2 x deviation^2 / margin^2 for an average and z^2 x share x (1 - share) / margin^2 for a share, where z is the number of standard deviations for the confidence with all its digits and not 1.96. With a population that number n, before it is rounded, becomes n / (1 + (n - 1) / population). A number above 1000000000000 is refused, before the population counts.

| Input | |
|---|---|
| `of` | What the sample should tell. `mean` (the average of a number), `share` (how large a part of all is, such as the customers who pay late) |
| `margin` | How far the answer may be off on each side: in the unit of the number for an average, and in percentage points for a share, such as 5; above 0, and for a share below 100 |
| `deviation` | Only for a mean: the standard deviation of the number. May be left out |
| `share` | Only for a share: what the share is likely to be, in percent, above 0 and below 100; 50 is the careful choice, because it gives the largest sample. May be left out |
| `confidence` | How sure the answer should be, in percent: from 1 to 99.999999. Left out: `95` |
| `population` | How many there are in all, when they are few; left out, there are very many. May be left out |

```sh
blood-finance sample_size --of share --margin 5 --share 50
```

```
Sample for a share of about 50%, 5 percentage points off at most, with 95% confidence

  z         the number of standard deviations with 97.5% of the normal distribution below it = 1.9599639845401
  needed    1.9599639845401^2 x 50 / 100 x (1 - 50 / 100) / (5 / 100)^2                      = 384.145882069413
  rounded   to whole numbers, always up                                                      = 385
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#sample_size?of=share&margin=5&share=50)
