# Tools underneath

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## random_numbers

**Can I have random numbers that come out the same every time?** It gives no single value; the numbers, one draw for each. In the data they are the list `values`.

| Input | |
|---|---|
| `count` | How many, from 1 to 10000 |
| `seed` | A whole number from 0 to 1000000000 that the random numbers begin with; the same seed gives the same numbers, everywhere and always. The generator is SplitMix64, with whole numbers of 64 bits where what goes beyond is dropped. The state begins as the seed. For each draw: state = state + 0x9E3779B97F4A7C15; z = state; z = (z xor (z >> 30)) x 0xBF58476D1CE4E5B9; z = (z xor (z >> 27)) x 0x94D049BB133111EB; z = z xor (z >> 31). A draw u is ((z mod 10^12) + 0.5) / 10^12, so it is never 0 and never 1. Seed 0 gives z = 16294208416658607535 first |
| `kind` | What the numbers look like. `uniform` (low + (high - low) x u), `whole` (whole numbers from low to high, both included, low + the whole part of u x (high - low + 1)), `normal` (mean + deviation x q, where q is the number below which the part u of the normal distribution lies, rounded to 12 places (half away from 0)); left out: `uniform` |
| `low` | For uniform and whole: the lower end. Left out: `0` |
| `high` | For uniform and whole: the upper end, not below the lower one. Left out: `1` |
| `mean` | For normal: the average. Left out: `0` |
| `deviation` | For normal: the standard deviation, not below 0. Left out: `1` |

```sh
blood-finance random_numbers --count 5 --seed 42
```

```
5 random numbers, uniform, seed 42

  1  0.5327552754135
  2  0.0921268922915
  3  0.7484627638585
  4  0.0602582557645
  5  0.7861419632505
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#random_numbers?count=5&seed=42)

## simulate

**What can come out when several things are uncertain (Monte Carlo)?** It gives the average result. The table "Results" has the columns measure and value with the rows average, standard deviation (divided by runs - 1), standard error (of the average: standard deviation / runs^(1/2)), lowest, 5%, 10%, 25%, 50%, 75%, 90%, 95% (percentiles with the rule inclusive, see percentile), highest, "chance below 0" and "chance below the limit" (in percent of all runs; a result of exactly 0 or of the limit is not below). The table "Groups" shares the stretch from the lowest to the highest result into groups of equal width, with group (1, 2, ...), from, to, count and percent; the lower edge belongs to a group, and the highest result to the last one. When all results are equal there is one group. The noise of the last digits is taken off each result first, so that 4 / 3 x 3 is 4. The order of the draws: run after run, and in each run one draw u for every input that is not fixed, in the order of the inputs, also for an input that the formula does not use.

| Input | |
|---|---|
| `formula` | A formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0, and a power that falls below 10^-28 is 0 |
| `inputs` | The names of the formula, each with what its numbers look like; 20 at most |
| in each row: `name` | The name as it stands in the formula |
| in each row: `kind` | What its numbers look like. `fixed` (always the number in first), `uniform` (from first to second, low + (high - low) x u), `whole` (whole numbers from first to second, both included, low + the whole part of u x (high - low + 1)), `triangular` (from first to third with the most likely number in second. With d = high - low, and when u is not above (likely - low) / d it is low + (u x d x (likely - low))^(1/2), otherwise high - ((1 - u) x d x (high - likely))^(1/2)), `normal` (the average in first and the standard deviation in second, mean + deviation x q, where q is the number below which the part u of the normal distribution lies, rounded to 12 places (half away from 0)), `data` (one of the n numbers in data, the one at the place 1 + the whole part of u x n) |
| in each row: `first` | Fixed: the number; uniform, whole, triangular: the lowest; normal: the average. May be left out |
| in each row: `second` | Uniform, whole: the highest; triangular: the most likely; normal: the standard deviation. May be left out |
| in each row: `third` | Triangular: the highest. May be left out |
| in each row: `data` | Data: your own numbers; 10000 at most. May be left out |
| `runs` | How often the formula is worked out, from 2 to 100000 |
| `seed` | A whole number from 0 to 1000000000 that the random numbers begin with; the same seed gives the same numbers, everywhere and always. The generator is SplitMix64, with whole numbers of 64 bits where what goes beyond is dropped. The state begins as the seed. For each draw: state = state + 0x9E3779B97F4A7C15; z = state; z = (z xor (z >> 30)) x 0xBF58476D1CE4E5B9; z = (z xor (z >> 27)) x 0x94D049BB133111EB; z = z xor (z >> 31). A draw u is ((z mod 10^12) + 0.5) / 10^12, so it is never 0 and never 1. Seed 0 gives z = 16294208416658607535 first |
| `limit` | The chance to fall below this number is given too. Left out: `0` |
| `groups` | How many groups the table has, from 1 to 100. Left out: `10` |

```sh
blood-finance simulate --formula 'units x (price - cost) - rent' --inputs 'units=normal=1000=150;price=fixed=50;cost=triangular=28=30=38;rent=uniform=8000=12000' --runs 1000 --seed 7 --limit 5000
```

```
1000 runs of units x (price - cost) - rent

Results

  measure                         value
  average                  7,997.353644
  standard deviation       3,583.604908
  standard error             113.323537
  lowest                  -2,646.387482
  5%                        2,272.12034
  10%                      3,546.688262
  25%                      5,393.914383
  50%                        7,906.7018
  75%                     10,412.175783
  90%                     12,707.897711
  95%                     13,937.035831
  highest                 20,613.956346
  chance below 0                    0.6
  chance below the limit           20.7

Groups

  group           from             to  count  percent
      1  -2,646.387482    -320.353099      5      0.5
      2    -320.353099   2,005.681284     40        4
      3   2,005.681284   4,331.715666    112     11.2
      4   4,331.715666   6,657.750049    213     21.3
      5   6,657.750049   8,983.784432    234     23.4
      6   8,983.784432  11,309.818815    210       21
      7  11,309.818815  13,635.853197    124     12.4
      8  13,635.853197   15,961.88758     50        5
      9   15,961.88758  18,287.921963      9      0.9
     10  18,287.921963  20,613.956346      3      0.3

units x (price - cost) - rent, worked out 1,000 times from seed 7

  run 1                1,038.3486373879 x (50 - 30.915340266770746314334850868) - 10,987.262437386     = 8,829.267991624319
  run 2                1,219.4885573938 x (50 - 34.484329067441038218350584564) - 9,821.862193222      = 9,099.320969321244
  run 3                924.52471093135 x (50 - 32.660961803339481632773496318) - 9,911.564311942       = 6,118.804964653202
  sum                  all 1,000 results added                                                         = 79,97,353.644409365498
  standard deviation   the squared distances from the average added, / (1,000 - 1), and the root of it = 3,583.604907860922
  standard error       3,583.604907860922 / 1,000^(1/2)                                                = 113.323537
  chance below 0       6 / 1,000 x 100                                                                 = 0.6%
  chance below 5000    207 / 1,000 x 100                                                               = 20.7%
  average              79,97,353.644409365498 / 1,000                                                  = 7,997.353644
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#simulate?formula=units%20x%20%28price%20-%20cost%29%20-%20rent&inputs=units%3Dnormal%3D1000%3D150%3Bprice%3Dfixed%3D50%3Bcost%3Dtriangular%3D28%3D30%3D38%3Brent%3Duniform%3D8000%3D12000&runs=1000&seed=7&limit=5000)

## bootstrap

**How sure is my average or my median (bootstrap)?** It gives no single value; the range. In every run as many numbers are drawn from your own as there are, each one as likely as any other and put back after its draw (the one at the place 1 + the whole part of u x n), and their average or median is noted. The working has "from your numbers", "average of the runs", "standard error" (the standard deviation of the noted numbers, divided by runs - 1), "low" and "high": the percentiles of (100 - confidence) / 2 and of 100 less that, with the rule inclusive.

| Input | |
|---|---|
| `values` | Your own numbers, from 2 to 10000 |
| `runs` | How many new samples are drawn, from 2 to 100000; runs x numbers may be 5000000 at most |
| `seed` | A whole number from 0 to 1000000000 that the random numbers begin with; the same seed gives the same numbers, everywhere and always. The generator is SplitMix64, with whole numbers of 64 bits where what goes beyond is dropped. The state begins as the seed. For each draw: state = state + 0x9E3779B97F4A7C15; z = state; z = (z xor (z >> 30)) x 0xBF58476D1CE4E5B9; z = (z xor (z >> 27)) x 0x94D049BB133111EB; z = z xor (z >> 31). A draw u is ((z mod 10^12) + 0.5) / 10^12, so it is never 0 and never 1. Seed 0 gives z = 16294208416658607535 first |
| `of` | What is taken from each sample. `mean` (the average), `median` (the median); left out: `mean` |
| `confidence` | How much of all runs lies in the range, in percent, above 0 and below 100. Left out: `95` |

```sh
blood-finance bootstrap --values '12 15 9 20 14 11' --runs 1000 --seed 7
```

```
Range of the average of 6 numbers, 95% sure, from 1,000 new samples with seed 7

  from your numbers     the average of the 6 numbers                          = 13.5
  average of the runs   the averages of all 1,000 samples added, / 1,000      = 13.473333
  standard error        the standard deviation of these 1,000 numbers         = 1.405362
  low                   the number with 2.5% of these 1,000 numbers below it  = 11
  high                  the number with 97.5% of these 1,000 numbers below it = 16.333333
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bootstrap?values=12%2015%209%2020%2014%2011&runs=1000&seed=7)

## goal_seek

**Which input makes the result what I want (goal seek)?** It gives the number for the name that is looked for, right to about 15 places. The result must go through the goal exactly once between low and high: the stretch is looked at in 200 equal steps, and the place is then found by halving. When the goal is reached at several places, or at none, it says so. A formula that only touches the goal, as (a - 3)^2 touches 0, does not go through it and is refused; at low and high themselves it is enough to reach the goal. Where the formula is very flat at the goal, as (a - 3)^5 + 1 is at 1, fewer places are right.

| Input | |
|---|---|
| `formula` | A formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0, and a power that falls below 10^-28 is 0 |
| `goal` | What the formula shall give |
| `find` | The name in the formula that is looked for |
| `low` | The lowest number that it can have |
| `high` | The highest number that it can have |
| `others` | The other names in the formula and their numbers. May be left out |
| in each row: `name` | The name as it stands in the formula |
| in each row: `value` | Its number |

```sh
blood-finance goal_seek --formula 'price x units - 20000' --goal 0 --find units --low 0 --high 10000 --others price=50
```

```
units so that price x units - 20,000 is 0

  check   50 x 400 - 20,000                     = 0
  units   found by halving between 0 and 10,000 = 400
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#goal_seek?formula=price%20x%20units%20-%2020000&goal=0&find=units&low=0&high=10000&others=price%3D50)

## interpolate

**What is the value between two known points (interpolation)?** It gives the value at this place. Only the two known points on both sides of it count, and a known point gives its own value. Outside of the known points it says no.

| Input | |
|---|---|
| `x` | The places that are known, in any order, none twice |
| `y` | The value at each of these places |
| `at` | The place between them |
| `rule` | How it goes from one point to the next. `line` (on the straight line, y1 + (y2 - y1) x (at - x1) / (x2 - x1)), `log` (on the straight line of the logarithms, y1 x (y2 / y1)^((at - x1) / (x2 - x1)), as for discount factors; every y must be above 0); left out: `line` |

```sh
blood-finance interpolate --x '1 2 5' --y '6 6.5 7.1' --at 3
```

```
Value at 3 from 3 known points

  value   6.5 + (7.1 - 6.5) x (3 - 2) / (5 - 2) = 6.7
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#interpolate?x=1%202%205&y=6%206.5%207.1&at=3)

## series_sum

**What do numbers add up to that follow a rule (arithmetic or geometric series)?** It gives the sum. The working also has the "last number".

| Input | |
|---|---|
| `first` | The first number |
| `rule` | How the next number is made. `add` (the same amount is added each time (arithmetic); the sum is count / 2 x (2 x first + (count - 1) x by)), `multiply` (it is multiplied with the same number each time (geometric); the sum is first x (by^count - 1) / (by - 1), or count x first when by is 1) |
| `by` | What is added, or what it is multiplied with: 1.05 for 5% more each time |
| `count` | How many numbers, from 1 to 1000000; left out, they go on without end, which has a sum only for multiply with by between -1 and 1: first / (1 - by). May be left out |

```sh
blood-finance series_sum --first 100 --rule multiply --by 1.1 --count 3
```

```
Sum of 3 numbers from 100, each one x 1.1

  last number   100 x 1.1^2                   = 121
  sum           100 x (1.1^3 - 1) / (1.1 - 1) = 331
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#series_sum?first=100&rule=multiply&by=1.1&count=3)

## solve_equations

**Which numbers fit several equations at once?** It gives no single value; the table "Solution" with the columns unknown (1, 2, ...) and value. Equations that have no solution or more than one are refused.

| Input | |
|---|---|
| `matrix` | A row for each equation, with the number in front of each unknown: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3 |
| `right` | The right side of each equation |

```sh
blood-finance solve_equations --matrix '2 1;1 3' --right '5 10'
```

```
Solution of 2 equations

Solution

  unknown  value
        1      1
        2      3

2 equations with as many unknown numbers

  equation 1   2 x 1 + 1 x 3 = 5
  equation 2   1 x 1 + 3 x 3 = 10
               each line has the solution put in
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#solve_equations?matrix=2%201%3B1%203&right=5%2010)

## matrix_product

**What is the product of two matrices?** It gives no single value; the table "Product" with the columns row, 1, 2, .... Also known as `mmult`.

| Input | |
|---|---|
| `a` | The first matrix, 20 rows and 20 columns at most: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3 |
| `b` | The second matrix, with as many rows as the first one has columns: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3 |

```sh
blood-finance matrix_product --a '1 2;3 4' --b '5 6;7 8'
```

```
Product of two matrices

Product

  row   1   2
    1  19  22
    2  43  50

A matrix of 2 x 2 times one of 2 x 2

  row 1, column 1   1 x 5 + 2 x 7 = 19
  row 1, column 2   1 x 6 + 2 x 8 = 22
  row 2, column 1   3 x 5 + 4 x 7 = 43
  row 2, column 2   3 x 6 + 4 x 8 = 50
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#matrix_product?a=1%202%3B3%204&b=5%206%3B7%208)

## matrix_inverse

**What is the inverse of a matrix?** It gives no single value; the table "Inverse" with the columns row, 1, 2, ..., and the "determinant" in the working, or a note when it needs more than 28 digits. A matrix with a determinant of 0 is refused. Also known as `minverse`.

| Input | |
|---|---|
| `matrix` | As many rows as columns, 20 at most: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3 |

```sh
blood-finance matrix_inverse --matrix '4 7;2 6'
```

```
Inverse of a matrix

Inverse

  row     1     2
    1   0.6  -0.7
    2  -0.2   0.4

Inverse of a matrix of 2 x 2

  determinant   4 x 6 - 7 x 2 = 10
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#matrix_inverse?matrix=4%207%3B2%206)

## split_rounded

**How do I split an amount so that the rounded parts add up to it?** It gives no single value; the table "Parts" with the columns part (1, 2, ...), exact and rounded, and a row total. Each part is cut off to its places, towards 0. What is left over goes out one smallest unit at a time, to the parts that lost most by the cut (largest remainder), and with equal losses to the one that stands first. An amount below 0 is split as the amount above 0, with a minus.

| Input | |
|---|---|
| `amount` | The amount, with no more decimals than `places` |
| `weights` | What each part is counted by: amounts, percents, or 1 1 1 for equal parts; none below 0 and not all 0; 1000 at most |
| `places` | The number of decimals of each part, from 0 to 10. Left out: `2` |

```sh
blood-finance split_rounded --amount 100 --weights '1 1 1'
```

```
100 in 3 parts

Parts

   part      exact  rounded
      1  33.333333    33.34
      2  33.333333    33.33
      3  33.333333    33.33

  total        100   100.00

100 split into 3 parts

  part 1   100 x 1 / 3             = 33.3333333333333333
           one smallest unit more than the cut: 33.34
  part 2   100 x 1 / 3             = 33.3333333333333333
           rounded: 33.33
  part 3   100 x 1 / 3             = 33.3333333333333333
           rounded: 33.33
  total    all rounded parts added = 100.00
           1 smallest unit was left over by the cut
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#split_rounded?amount=100&weights=1%201%201)

## share_in_ratio

**How do I share out an amount in a ratio such as 3:2:1?** It gives no single value; the table "Parts" with the columns part (1, 2, ...), exact and rounded, and a row total. The rounded parts add up to the amount exactly: see split_rounded, whose rule this is.

| Input | |
|---|---|
| `amount` | The amount, with no more decimals than `places` |
| `ratio` | The ratio with : between its numbers, such as 3:2:1 or 1.5:1 |
| `places` | The number of decimals of each part, from 0 to 10. Left out: `2` |

```sh
blood-finance share_in_ratio --amount 1000 --ratio 3:2:1
```

```
1000 in 3 parts

Parts

   part       exact   rounded
      1         500    500.00
      2  333.333333    333.33
      3  166.666667    166.67

  total       1,000  1,000.00

1,000 split into 3 parts

  part 1   1,000 x 3 / 6           = 500
           rounded: 500.00
  part 2   1,000 x 2 / 6           = 333.3333333333333333
           rounded: 333.33
  part 3   1,000 x 1 / 6           = 166.6666666666666667
           one smallest unit more than the cut: 166.67
  total    all rounded parts added = 1,000.00
           1 smallest unit was left over by the cut
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#share_in_ratio?amount=1000&ratio=3%3A2%3A1)

## amount_in_words

**How is this amount written in words?** It gives the words, such as One lakh twenty-three thousand four hundred fifty-six rupees and seventy-eight paise. The first letter is a capital one, all others are small. An amount below 0 begins with Minus. Without a small part only the large unit is named; when there is only a small part, only that one is named; 0 is zero of the large unit. Also known as `spell_number`.

| Input | |
|---|---|
| `amount` | The amount, below 10^18 and with no more decimals than `places` |
| `system` | How large numbers are named. `indian` (thousand, lakh (100000) and crore (10000000); beyond that, the number of crores is itself said in words, such as one lakh crore), `international` (thousand, million, billion, trillion, quadrillion) |
| `currency` | The name of the currency, for one and for many with / between them, such as rupee/rupees; a single name is used for both |
| `small` | The name of its small unit in the same way, such as paisa/paise; needed when the amount has a small part. May be left out |
| `places` | How many decimals the small unit has: 2 for paise and cents, 3 for fils, 0 for none. Left out: `2` |
| `and` | British style, with and before the last two digits of every three: one hundred and five, two thousand and five. Left out: `no` |

```sh
blood-finance amount_in_words --amount 123456.78 --system indian --currency rupee/rupees --small paisa/paise
```

```
One lakh twenty-three thousand four hundred fifty-six rupees and seventy-eight paise
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#amount_in_words?amount=123456.78&system=indian&currency=rupee%2Frupees&small=paisa%2Fpaise)
