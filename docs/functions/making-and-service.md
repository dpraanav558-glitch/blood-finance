# Making and service

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## capacity

**How much can I make (capacity)?** It gives the pieces that can be made, not rounded (15 decimals): hours that work x 60 / minutes. Steps: "hours there" = machines x hours x shifts x days; "hours that work" = hours there x running / 100 x speed / 100; "at most" (design capacity) = hours there x 60 / minutes; "whole pieces" = the value cut off to a whole number; with need: "load in percent" = need / value x 100 and "machines needed" = the smallest whole number of machines that can make the need with the same hours; with made: "used in percent" (utilisation) = made / at most x 100 and "reached in percent" (efficiency) = made / value x 100; last "capacity".

| Input | |
|---|---|
| `machines` | How many machines or people work side by side, above 0, with 10 decimals at most and not above 10000000000 |
| `hours` | The hours of one shift, above 0 and 24 at most |
| `minutes` | The minutes that one machine needs for one piece, above 0, with 10 decimals at most and not above 10000000000 |
| `shifts` | How many shifts a day has, above 0; shifts x hours must not be above 24. Left out: `1` |
| `days` | How many days are worked, above 0, with 10 decimals at most and not above 10000000000. Left out: `1` |
| `running` | The part of the time in which the machines run, without cleaning, changes and repairs, above 0 and 100 at most. Left out: `100` |
| `speed` | How fast the work really goes, in percent of minutes, above 0 and 200 at most. Left out: `100` |
| `need` | How many pieces are needed, 0 or more. May be left out |
| `made` | How many pieces were really made, 0 or more. May be left out |

```sh
blood-finance capacity --machines 4 --hours 8 --minutes 12 --shifts 2 --days 25 --running 90 --speed 95 --need 8000
```

```
What can be made

  hours there       4 x 8 x 2 x 25                                = 1,600
  hours that work   1,600 x 90 / 100 x 95 / 100                   = 1,368
  at most           1,600 x 60 / 12                               = 8,000
                    without any break, and at full speed
  whole pieces      6,840, cut off                                = 6,840
  load in percent   8,000 / 6,840 x 100                           = 116.959064%
                    above 100: it cannot be made in this time
  machines needed   8,000 / (6,840 / 4), raised to a whole number = 5
  capacity          1,368 x 60 / 12                               = 6,840
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#capacity?machines=4&hours=8&minutes=12&shifts=2&days=25&running=90&speed=95&need=8000)

## production_plan

**How many people do I need in each month, and what does the plan cost (aggregate planning)?** It gives the cost of the plan: wages + hiring + letting go + holding + delivering late, each of these five rounded once for all months. In each month, made = people of the month x each, always in full. Open = opening stock + all made until then - all demand until then; stock = open when it is above 0, and short = -open when it is below 0 (it is delivered later, and the customers wait). Wages = people x wage in each month. People above those of the month before (before the first month: people) are hired, and those below are let go. Holding = stock at the end of each month x hold, and delivering late = short at the end of each month x late. The people with by: chase = each month by itself, the smallest whole number (0 is possible) with which open at the end of the month is not below reserve; level = the same whole number in all months, the smallest with which open at the end of the last month is not below reserve; never-short = the same whole number in all months, the smallest with which open at the end of every month is not below reserve; own = the list staff. The table "Plan" has the columns month (1, 2, ...), demand, people, hired, let go, made, stock and short, and a last row total (sums, without people, stock and short). The table "Costs" has the columns cost and amount with the rows wages, hiring, letting go, holding, late and total. Steps: "people" (only with level and never-short: the number that is the same in all months), "wages", "hiring", "letting go", "holding", "late", and last "cost of the plan". Also known as `aggregate_plan`.

| Input | |
|---|---|
| `demand` | How many pieces are needed in each month, 0 or more, with 10 decimals at most and not above 10000000000; 120 months at most |
| `people` | How many people there are before the first month, 0 or more |
| `each` | How many pieces one person makes in a month, above 0, with 10 decimals at most and not above 10000000000 |
| `by` | How the people are chosen. `chase` (as many as each month needs), `level` (the same all the time, and customers may wait in between), `never-short` (the same all the time, and nobody waits), `own` (the list staff) |
| `wage` | What one person costs in a month, 0 or more, with 10 decimals at most and not above 10000000000 |
| `hire` | What it costs to hire one person, 0 or more. Left out: `0` |
| `let_go` | What it costs to let one person go, 0 or more. Left out: `0` |
| `hold` | What it costs to keep one piece for a month, 0 or more. Left out: `0` |
| `late` | What it costs when one piece is a month late, 0 or more. Left out: `0` |
| `stock` | The stock before the first month, 0 or more. Left out: `0` |
| `reserve` | The stock that must be left, 0 or more. Left out: `0` |
| `staff` | Only for own: the people in each month, 0 or more, as many numbers as demand. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance production_plan --demand '1000 1200 1500 1900 1800 1600' --people 10 --each 100 --by level --wage 15000 --hire 4000 --let_go 6000 --hold 20 --late 50 --stock 200 --reserve 100
```

```
Plan for 6 months

Plan

  month  demand  people  hired  let go   made  stock  short
      1   1,000      15      5       0  1,500    700      0
      2   1,200      15      0       0  1,500  1,000      0
      3   1,500      15      0       0  1,500  1,000      0
      4   1,900      15      0       0  1,500    600      0
      5   1,800      15      0       0  1,500    300      0
      6   1,600      15      0       0  1,500    200      0

  total   9,000              5       0  9,000

Costs

  cost              amount
  wages       13,50,000.00
  hiring         20,000.00
  letting go          0.00
  holding        76,000.00
  late                0.00

  total       14,46,000.00

Plan for 6 months

  people             (9,000 + 100 - 200) / (6 x 100), raised to a whole number = 15
                     for all that is needed until the end
  wages              90 x 15,000                                               = 13,50,000.00
                     the people of all months added x the wage
  hiring             5 x 4,000                                                 = 20,000.00
                     all who are hired
  letting go         0 x 6,000                                                 = 0.00
                     all who are let go
  holding            3,800 x 20                                                = 76,000.00
                     the stock at the end of each month, added
  late               0 x 50                                                    = 0.00
                     what is short at the end of each month, added
  cost of the plan   13,50,000 + 20,000 + 0 + 76,000 + 0                       = 14,46,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#production_plan?demand=1000%201200%201500%201900%201800%201600&people=10&each=100&by=level&wage=15000&hire=4000&let_go=6000&hold=20&late=50&stock=200&reserve=100)

## material_plan

**Which parts must I order or make, how many, and when (MRP)?** It gives how many orders there are. A part is planned after everything that it goes into. For each part and each period t from 1 on: needed = its own needs in t + for each thing that it goes into, the quantity of that thing's orders that begin in t x quantity x (1 + extra / 100). An order that should begin before period 1 is late; its parts are needed in period 1. Then open = stock at the end of t - 1 + coming in t - needed in t. When open is below reserve, an order arrives in t: of reserve - open, but at least least, and then raised to the next multiple of lot when lot is above 0. It begins in t - lead, which can be 0 or below 0. Stock at the end of t = open + the order. The table "Orders" has the columns part, begins, arrives, quantity and note (late when it begins before period 1, otherwise empty), in the order of parts and then of periods. The table "Plan" has for each part the four rows needed, coming, arrives and stock, with the columns part, line and one for each period (1, 2, ...); arrives are the orders. Steps: for each part with orders "NAME ordered" (all its orders added), "late orders" (how many), and last "orders". Nothing is rounded. Goods that arrive in a period can be used in it. A list in which something goes into itself, also through other parts, is refused. Also known as `mrp`.

| Input | |
|---|---|
| `parts` | All products and parts; 200 at most |
| in each row: `name` | Each name once |
| in each row: `stock` | What is there before period 1, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| in each row: `lead` | How many periods pass between the order, or the start of the work, and the goods; 100 at most. Left out: `0` |
| in each row: `lot` | Orders are a multiple of this; 0 for exactly what is needed. Left out: `0` |
| in each row: `least` | The smallest order, 0 or more. Left out: `0` |
| in each row: `reserve` | The stock that must be left at the end of every period, 0 or more. Left out: `0` |
| `needs` | What customers want, or parts that are sold by themselves; 2000 at most. Several rows for the same part and period are added |
| in each row: `part` | A name of parts |
| in each row: `period` | In which period, from 1 to periods |
| in each row: `quantity` | How many, 0 or more, with 10 decimals at most and not above 10000000000 |
| `periods` | How many periods the plan has, from 1 to 104 |
| `uses` | What goes into what, one level at a time; 1000 at most, each pair once. May be left out |
| in each row: `into` | The larger thing, a name of parts |
| in each row: `part` | What goes into it, a name of parts |
| in each row: `quantity` | How many go into one, above 0, with 10 decimals at most and not above 10000000000 |
| in each row: `extra` | What is used up on top, in percent, because some of it is lost, from 0 to 1000. Left out: `0` |
| `coming` | Orders that are on their way already; 2000 at most. May be left out |
| in each row: `part` | A name of parts |
| in each row: `period` | When they arrive, from 1 to periods |
| in each row: `quantity` | How many, 0 or more |

```sh
blood-finance material_plan --parts 'Table=20=1;Top=10=2=25;Leg=100=1=50' --needs 'Table=4=80;Table=6=60' --periods 6 --uses 'Table=Top=1;Table=Leg=4=5' --coming Leg=2=50
```

```
Parts for 6 periods

Orders

  part   begins  arrives  quantity  note
  Table       3        4        60
  Table       5        6        60
  Top         1        3        50
  Top         3        5        75
  Leg         2        3       150
  Leg         4        5       250

Plan

  part   line       1    2    3   4    5   6
  Table  needed     0    0    0  80    0  60
  Table  coming     0    0    0   0    0   0
  Table  arrives    0    0    0  60    0  60
  Table  stock     20   20   20   0    0   0
  Top    needed     0    0   60   0   60   0
  Top    coming     0    0    0   0    0   0
  Top    arrives    0    0   50   0   75   0
  Top    stock     10   10    0   0   15  15
  Leg    needed     0    0  252   0  252   0
  Leg    coming     0   50    0   0    0   0
  Leg    arrives    0    0  150   0  250   0
  Leg    stock    100  150   48  48   46  46

Parts for 6 periods

  Table ordered   60 + 60              = 120
  Top ordered     50 + 75              = 125
  Leg ordered     150 + 250            = 400
  late orders     counted              = 0
  orders          counted in the table = 6
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#material_plan?parts=Table%3D20%3D1%3BTop%3D10%3D2%3D25%3BLeg%3D100%3D1%3D50&needs=Table%3D4%3D80%3BTable%3D6%3D60&periods=6&uses=Table%3DTop%3D1%3BTable%3DLeg%3D4%3D5&coming=Leg%3D2%3D50)

## line_balance

**How do I share out the work of a line over its stations?** It gives how many stations the line has. Stations are filled one after the other: of all tasks that are not placed yet, whose tasks in after are all placed (in this station or an earlier one) and whose time still fits into the station, the one that stands first by the rule goes in; when none is left, the next station begins. When two are equal by the rule, the one that stands first in the list goes first. The rule is a good guess (heuristic), and now and then fewer stations are possible. Steps: "all work" = all times added; "stations at least" = all work / cycle, raised to a whole number; "idle time" = stations x cycle - all work; "used in percent" (efficiency) = all work / (stations x cycle) x 100; last "stations". The table "Stations" has the columns station (1, 2, ...), tasks (the names with blanks between them, in the order in which they were placed), time and idle. Nothing is rounded.

| Input | |
|---|---|
| `tasks` | The pieces of work; 500 at most |
| in each row: `name` | Each name once, and no blanks in it |
| in each row: `time` | How long it takes, above 0, and not above cycle |
| in each row: `after` | The names of the tasks that must be done before it, with blanks between them, such as Cut Sew. May be left out |
| `cycle` | The time that each station has for one piece, in the same unit, above 0, with 10 decimals at most and not above 10000000000: the working time / the pieces that are needed in it |
| `by` | Which task goes first. `longest` (the one that takes longest), `followers` (the one with the most tasks after it, directly or through others), `weight` (the one with the highest time of its own and of all tasks after it, directly or through others (ranked positional weight)) |

```sh
blood-finance line_balance --tasks 'Cut=6;Drill=4=Cut;Bend=5=Cut;Weld=7=Drill Bend;Paint=3=Weld;Pack=2=Paint' --cycle 10 --by weight
```

```
A line for 6 tasks, 10 for each station

Stations

  station  tasks       time  idle
        1  Cut Drill     10     0
        2  Bend           5     5
        3  Weld Paint    10     0
        4  Pack           2     8

A line for 6 tasks, 10 for each station

  all work            6 + 4 + 5 + 7 + 3 + 2             = 27
  stations at least   27 / 10, raised to a whole number = 3
  idle time           4 x 10 - 27                       = 13
  used in percent     27 / (4 x 10) x 100               = 67.5%
  stations            counted in the table              = 4
                      perhaps another rule needs fewer; less than 3 are not possible
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#line_balance?tasks=Cut%3D6%3BDrill%3D4%3DCut%3BBend%3D5%3DCut%3BWeld%3D7%3DDrill%20Bend%3BPaint%3D3%3DWeld%3BPack%3D2%3DPaint&cycle=10&by=weight)

## productivity

**How much do I get out of what I put in: people, material, all together?** It gives the output for each 1 of cost of all inputs (total productivity), not rounded (15 decimals): output / the sum of quantity x price. The table "Inputs" has the columns input, quantity, cost (quantity x price), "output for one" (output / quantity), and, with output_before, before (output_before / the quantity before) and "change in percent" ((now / before - 1) x 100), and a last row all with the same for all inputs (quantity is empty there, and its "output for one" is the value). Before is counted with the same prices as now, so that only the work counts and not the prices. Steps: "cost of all inputs", with output_before "cost of all inputs before", "productivity before" and "change in percent", and last "productivity". Nothing is rounded.

| Input | |
|---|---|
| `output` | What came out: pieces, or their value, above 0, with 10 decimals at most and not above 1000000000000000 |
| `inputs` | What went in; 100 at most |
| in each row: `name` | What it is, such as hours or steel; each name once |
| in each row: `quantity` | How much, above 0, with 10 decimals at most and not above 10000000000 |
| in each row: `price` | What one of it costs, 0 or more, with 10 decimals at most and not above 10000000000; not all 0 |
| in each row: `before` | How much in the time before, above 0; for all rows or for none. May be left out |
| `output_before` | What came out in the time before, above 0, in the same unit; when it is a value, at the prices of now. Needed with before, and only then. May be left out |

```sh
blood-finance productivity --output 12000 --inputs 'Hours=800=250=820;Steel=3000=60=2900;Power=5000=8=5200' --output_before 11000
```

```
Output for what goes in

Inputs

  input  quantity      cost  output for one   before  change in percent
  Hours       800  2,00,000         15.0000  13.4146              11.82
  Steel     3,000  1,80,000          4.0000   3.7931               5.45
  Power     5,000    40,000          2.4000   2.1154              13.45

  all              4,20,000          0.0286   0.0262               9.25

Output for what goes in

  cost of all inputs          800 x 250 + 3,000 x 60 + 5,000 x 8                  = 4,20,000
  cost of all inputs before   820 x 250 + 2,900 x 60 + 5,200 x 8                  = 4,20,600
                              at the prices of now
  productivity before         11,000 / 4,20,600                                   = 0.02615311459819306
  change in percent           (12,000 / 4,20,000 / 0.02615311459819306 - 1) x 100 = 9.246753%
  productivity                12,000 / 4,20,000                                   = 0.02857142857142857
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#productivity?output=12000&inputs=Hours%3D800%3D250%3D820%3BSteel%3D3000%3D60%3D2900%3BPower%3D5000%3D8%3D5200&output_before=11000)

## control_chart

**Is my process steady, or did something change (control chart)?** It gives how many points lie outside their limits: above the upper or below the lower one; a point on a limit is inside. Limits are three standard deviations away from the middle. mean: the values are cut into samples of size (the first ones are sample 1); M = the average of all sample averages, R = the average of all ranges (highest - lowest of a sample); limits M - A2 x R and M + A2 x R. range: the points are the ranges; middle R, limits D3 x R and D4 x R. A2, D3 and D4 for a size of 2: 1.880 0 3.267; 3: 1.023 0 2.574; 4: 0.729 0 2.282; 5: 0.577 0 2.114; 6: 0.483 0 2.004; 7: 0.419 0.076 1.924; 8: 0.373 0.136 1.864; 9: 0.337 0.184 1.816; 10: 0.308 0.223 1.777. single: each value is a point; M = their average, R = the average of the differences between neighbours without their sign; limits M - 3 x R / 1.128 and M + 3 x R / 1.128. part (p chart): value / size is the faulty part; p = all values / all sizes; limits p - 3 x (p x (1 - p) / size)^(1/2), at least 0, and with + at most 1, for each point with its own size. number (np): middle m = the average of the values, p = m / size; limits m - 3 x (m x (1 - p))^(1/2), at least 0, and with + at most size. faults (c): middle c = the average; limits c - 3 x c^(1/2), at least 0, and c + 3 x c^(1/2). faults-each (u): value / size; u = all values / all sizes; limits u - 3 x (u / size)^(1/2), at least 0, and with +. The table "Points" has the columns point (1, 2, ...), value, lower, middle, upper and outside (yes or empty); each number has 15 decimals, and the comparison is made with more digits, so that a point on a limit is inside. Steps: "middle"; for mean and range "average range", for single "average difference"; "lower limit" and "upper limit" when they are the same for all points; last "points outside".

| Input | |
|---|---|
| `of` | What is watched. `mean` (the averages of samples (X-bar)), `range` (the ranges of samples (R)), `single` (single values), `part` (the faulty part of a lot (p)), `number` (how many are faulty in lots of the same size (np)), `faults` (how many faults a piece has (c)), `faults-each` (the faults for one unit, when the sizes differ (u)) |
| `values` | The numbers in the order of time, from 2 points to 10000 values. For mean, range and single any number; for part and number whole numbers from 0 to size; for faults and faults-each whole numbers from 0 on |
| `size` | For mean and range: one whole number from 2 to 10, the values of a sample. For number: one whole number above 0, the size of each lot. For part (whole numbers) and faults-each: the sizes above 0, one for all or one for each value. Not for single and faults. May be left out |

```sh
blood-finance control_chart --of mean --values '10.2 9.9 10.1 10.0 9.8 10.3 10.1 10.2 9.9 11.0 10.9 11.2' --size 3
```

```
Chart of averages

Points

  point      value    lower  middle     upper  outside
      1  10.066667  9.94195    10.3  10.65805
      2  10.033333  9.94195    10.3  10.65805
      3  10.066667  9.94195    10.3  10.65805
      4  11.033333  9.94195    10.3  10.65805  yes

Chart of averages

  average range    1.4 / 4              = 0.35
                   all ranges added / the number of samples
  middle           123.6 / 12           = 10.3
  lower limit      10.3 - 1.023 x 0.35  = 9.94195
  upper limit      10.3 + 1.023 x 0.35  = 10.65805
  points outside   counted in the table = 1
                   look for a reason at these points, and work out the limits again without them
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#control_chart?of=mean&values=10.2%209.9%2010.1%2010.0%209.8%2010.3%2010.1%2010.2%209.9%2011.0%2010.9%2011.2&size=3)

## maintenance_plan

**How often should I service machines before they fail?** It gives after how many periods all machines are serviced together, at the lowest cost of one period; 0 when it is cheapest to wait for every failure. All machines are new or serviced at the start. A machine that fails is repaired at once, for failure, and is as good as new; when all are serviced after n periods, every one of them costs service, also those that failed a short time ago. With p1, p2, ... = chances / 100 and F0 = machines, the failures in period t are Ft = F0 x pt + F1 x p(t-1) + ... + F(t-1) x p1. Cost of one period with n = (machines x service + (F1 + ... + Fn) x failure) / n. Waiting for every failure costs machines / average life x failure in one period, where average life = 1 x p1 + 2 x p2 + ...; it is chosen when it is not dearer than the best n. Of equal plans the shortest is chosen. n goes from 1 to the number of chances. The table "Plans" has the columns "service after" (n), failures (F1 + ... + Fn), service (machines x service), repairs (failures x failure) and "cost of one period", and a last row never (only the cost of one period). Steps: "average life", "cost when waiting", "lowest cost with service" (for one period), and last "service after". Nothing is rounded.

| Input | |
|---|---|
| `machines` | How many machines or lamps there are, above 0, with 10 decimals at most and not above 10000000000 |
| `chances` | How many percent of new ones fail in their first, second, third ... period. 0 or more, exactly 100 together; 60 at most |
| `service` | What it costs to service or replace one machine when all are done together, above 0, with 10 decimals at most and not above 10000000000 |
| `failure` | What it costs when one machine fails: repair and loss, above 0, with 10 decimals at most and not above 10000000000 |

```sh
blood-finance maintenance_plan --machines 100 --chances '5 10 15 20 25 25' --service 300 --failure 1500
```

```
When to service 100 machines

Plans

  service after   failures  service        repairs  cost of one period
              1          5   30,000     7,500.0000         37,500.0000
              2      15.25   30,000    22,875.0000         26,437.5000
              3    31.2625   30,000    46,893.7500         25,631.2500
              4  53.838125   30,000    80,757.1875         27,689.2969
              5  84.105656   30,000  1,26,158.4844         31,231.6969
              6  118.57847   30,000  1,77,867.7055         34,644.6176
          never                                            35,294.1176

When to service 100 machines

  average life               1 x 5 / 100 + 2 x 10 / 100 + 3 x 15 / 100 + 4 x 20 / 100 + 5 x 25 / 100 + 6 x 25 / 100
                                                               = 4.25
  cost when waiting          100 / 4.25 x 1,500                = 35,294.117647058824
                             for one period, when machines are only repaired after they failed
  lowest cost with service   (100 x 300 + 31.2625 x 1,500) / 3 = 25,631.25
                             for one period, with service after 3 periods
  service after              the plan with the lowest cost     = 3
                             periods
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#maintenance_plan?machines=100&chances=5%2010%2015%2020%2025%2025&service=300&failure=1500)

## spare_parts

**How many spare parts must I keep?** It gives the smallest whole number s with which the parts are enough with at least the wanted chance, until an order arrives. Failures come by chance (Poisson): expected = parts x failures x days / a_year; the chance that k or fewer parts are needed is the sum of e^(-expected) x expected^i / i! for i from 0 to k, in percent. The chances are compared with percent after a rounding to 15 decimals. The table "Spare parts" has the columns stock (0, 1, ... s), "enough in percent" and "short on average" (how many are missing on average, expected - s + the sum of (s - i) x the chance of i for i from 0 to s, 12 decimals). Steps: "expected", "enough in percent" (at s), with price "money in spare parts" = s x price, rounded, and last "spare parts". More than 1000 expected failures are refused.

| Input | |
|---|---|
| `parts` | How many of these parts are at work in all machines, above 0, with 10 decimals at most and not above 10000000000 |
| `failures` | How often one of them fails in a year, on average, above 0 |
| `days` | How many days pass until new ones arrive, above 0 |
| `percent` | How sure it must be that the parts are enough, above 0 and below 100, and 99.9999 at most |
| `a_year` | How many days a year has, above 0. Left out: `365` |
| `price` | What one spare part costs, 0 or more. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance spare_parts --parts 20 --failures 0.9 --days 73 --percent 95 --price 1200
```

```
Spare parts

Spare parts

  stock  enough in percent  short on average
      0             2.7324            3.6000
      1            12.5689            2.6273
      2            30.2747            1.7530
      3            51.5216            1.0558
      4            70.6438            0.5710
      5            84.4119            0.2774
      6            92.6727            0.1215
      7            96.9211            0.0483

Spare parts

  expected               20 x 0.9 x 73 / 365                                              = 3.6
                         failures until new parts arrive
  enough in percent      the chance that 7 or fewer fail, when 3.6 are expected (Poisson) = 96.921072%
  money in spare parts   7 x 1,200                                                        = 8,400.00
  spare parts            the smallest stock that is enough in 95% of all cases            = 7
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#spare_parts?parts=20&failures=0.9&days=73&percent=95&price=1200)

## best_location

**Where should a warehouse stand?** It gives load x way, added over all places, from the point that was found, not rounded (15 decimals); the smaller the better. straight: the way is the straight line, ((x - X)^2 + (y - Y)^2)^(1/2), and the point is the centre of gravity: X = the sum of load x x / all loads, and Y in the same way. This is the usual rule; it is near the best point, but not always the best one. streets: the way is |x - X| + |y - Y|, and the point is the weighted median, which is the best one: X = the lowest x at which the loads of all places with this x or a lower one are at least half of all loads, and Y in the same way. Each way has 15 decimals. Steps: "x" and "y" of the point (not rounded), with choices "best choice" (load x way of the best one, and its name in a note), and last "load x way". The table "Ways" has the columns place, load, way and "load x way" from the point that was found, and a last row total (way is empty). With choices, the table "Choices" has the columns choice, "load x way" and "more than the point in percent" (empty when load x way from the point is 0), in the order that is given; of equal ones the first is the best.

| Input | |
|---|---|
| `places` | The places that are served; 1000 at most |
| in each row: `name` | Each name once |
| in each row: `x` | Where it is on a map, from -10000000000 to 10000000000 |
| in each row: `y` | Where it is on the map |
| in each row: `load` | How much goes there, above 0, with 10 decimals at most and not above 10000000000: tonnes, trips, or tonnes x the cost for a kilometre |
| `way` | How a way is measured. `straight` (in a straight line), `streets` (along streets that cross at right angles) |
| `choices` | Places where the warehouse could really stand; 100 at most. May be left out |
| in each row: `name` | Each name once |
| in each row: `x` | Where it is on the map |
| in each row: `y` | Where it is on the map |

```sh
blood-finance best_location --places 'Pune=2=3=100;Nashik=5=9=60;Surat=1=14=80;Nagpur=20=10=40' --way straight --choices 'Dhule=5=11;Aurangabad=7=7'
```

```
A place for 4 other places

Ways

  place   load      way  load x way
  Pune     100   6.1681    616.8137
  Nashik    60   0.5759     34.5525
  Surat     80   6.8172    545.3776
  Nagpur    40  15.1531    606.1252

  total    280           1,802.8691

Choices

  choice      load x way  more than the point in percent
  Dhule       1,975.7322                            9.59
  Aurangabad  2,081.2482                           15.44

A place for 4 other places

  x             (100 x 2 + 60 x 5 + 80 x 1 + 40 x 20) / 280  = 4.928571428571
  y             (100 x 3 + 60 x 9 + 80 x 14 + 40 x 10) / 280 = 8.428571428571
                the centre of gravity of all loads; it is near the best point, and not always the best one
  best choice   the lowest load x way of all choices         = 1,975.732229666669
                Dhule
  load x way    100 x 6.168137349909 + 60 x 0.575875553449896 + 80 x 6.817220092964 + 40 x 15.153129938688
                                                             = 1,802.869073182624
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#best_location?places=Pune%3D2%3D3%3D100%3BNashik%3D5%3D9%3D60%3BSurat%3D1%3D14%3D80%3BNagpur%3D20%3D10%3D40&way=straight&choices=Dhule%3D5%3D11%3BAurangabad%3D7%3D7)

## efficiency_frontier

**Which of my shops get the most out of what they use, compared with each other (DEA)?** It gives how many of them have an efficiency of 100 percent. The efficiency of one shop is the smallest percentage E for which a mix of all shops (each with a weight of 0 or more) uses no more than E percent of each of its inputs and gives at least as much of each output (data envelopment analysis, looking at the inputs). With size=same the weights can add up to anything (constant returns to scale, the model of Charnes, Cooper and Rhodes); with size=any they add up to 1, so that a shop is only compared with a mix of its own size (variable returns, Banker, Charnes and Cooper). The efficiency has 10 decimals. The table "Shops" has the columns name, "efficiency in percent" and "compared with" (the names with weights above 0 in the mix, for an efficiency below 100, where there is always at least one; empty for 100. Weights that are 0 but for the rounding are left out. When several mixes are equally good, one of them is shown). Steps: "lowest efficiency in percent", "average efficiency in percent", and last "shops with 100 percent". A shop with 100 can still waste some of one input when another one cannot be less; that is not shown.

| Input | |
|---|---|
| `shops` | Shops, teams or machines that do the same kind of work, from 2 to 40; there should be three times as many of them as inputs and outputs together, otherwise almost all get 100 |
| in each row: `name` | Each name once |
| in each row: `uses` | What it uses, such as staff and floor space, above 0, with 10 decimals at most and not above 10000000000, with blanks between them; as many numbers in every row, 5 at most |
| in each row: `gives` | What it gives, such as sales and customers, 0 or more and not all 0, with 10 decimals at most and not above 10000000000, with blanks between them; as many numbers in every row, 5 at most |
| `size` | Does the size of a shop matter?. `same` (a small and a large shop can reach the same for each unit), `any` (each shop is compared with shops of its size) |

```sh
blood-finance efficiency_frontier --shops 'North=5 14=9 4 16;South=8 15=5 7 10;West=7 12=4 9 13' --size same
```

```
3 compared with each other, whatever their size is

Shops

  name   efficiency in percent  compared with
  North                 100.00
  South                  77.33  North West
  West                  100.00

3 compared with each other, whatever their size is

  lowest efficiency in percent    the lowest one in the table     = 77.3333333333%
  average efficiency in percent   (100 + 77.3333333333 + 100) / 3 = 92.444444%
  shops with 100 percent          counted in the table            = 2
                                  nobody in this list shows that they could use less; there are few of them for so many numbers, so many get 100 percent easily
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#efficiency_frontier?shops=North%3D5%2014%3D9%204%2016%3BSouth%3D8%2015%3D5%207%2010%3BWest%3D7%2012%3D4%209%2013&size=same)

## work_together

**How long does a job take when several work on it together?** It gives the time for what is left of the job, not rounded (15 decimals): (1 - done / 100) / (the sum of 1 / time). Each one keeps the same speed as alone. Steps: "done in one unit of time" = the sum of 1 / time, as a part of the whole job, and "time". A time below 0 stands for something that undoes the work, such as a leak that empties the whole tank in that time; when the sum is not above 0, the job never ends, and that is refused.

| Input | |
|---|---|
| `times` | How long each one needs for the whole job alone, in any unit of time, not 0, from -10000000000 to 10000000000; 100 at most |
| `done` | How much of the job is done already, in percent, from 0 to below 100. Left out: `0` |

```sh
blood-finance work_together --times '6 3 -12'
```

```
A job that 3 do together

  done in one unit of time   1 / 6 + 1 / 3 + 1 / (-12) = 0.4166666666666667
                             a part of the whole job
  time                       1 / 0.4166666666666667    = 2.4
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#work_together?times=6%203%20-12)

## parts_list_cost

**What does a product cost that is made of parts, in several levels (bill of materials)?** It gives the cost of units of the product, rounded at the end; nothing else is rounded. The cost of one of anything = its own cost + the sum over its parts of quantity x (1 + extra / 100) x the cost of one of that part. Steps: "one NAME" for each thing that is made of parts, in an order in which every part comes before what it goes into, the product last; "bought parts in one" (the own costs of all things without parts, in one product), "own work in one" (the own costs of all things with parts), and last "cost" = units x the cost of one product. The table "Levels" is the product taken apart: a row for each part in each place where it is used, the parts of a thing right below it and in the order of uses, with the columns level (0 for the product), part, quantity (in one product, with what is used up on top), "cost of one" and cost (quantity x cost of one). The table "Parts" has the columns part, "in one product" (all places together), "own cost" (of one), "cost of one" and "own cost in one product", a row for each thing that the product needs, in the order of parts, and a last row total, whose last number is the cost of one product. Things that the product does not need are left out. A list in which something goes into itself, also through other parts, is refused, and so is a product with more than 2000 rows in "Levels". Also known as `bom_cost`.

| Input | |
|---|---|
| `product` | The name of the product, one of parts |
| `parts` | The product and all parts; 500 at most |
| in each row: `name` | Each name once |
| in each row: `amount` | Its own cost for one, 0 or more, with 10 decimals at most and not above 1000000000000000: the price of a part that is bought, or the work for putting it together |
| `uses` | What goes into what, one level at a time; 2000 at most, each pair once |
| in each row: `into` | The larger thing, a name of parts |
| in each row: `part` | What goes into it, a name of parts |
| in each row: `quantity` | How many go into one, above 0, with 10 decimals at most and not above 10000000000 |
| in each row: `extra` | What is used up on top, in percent, because some of it is lost, from 0 to 1000. Left out: `0` |
| `units` | How many products, above 0, with 10 decimals at most and not above 10000000000. Left out: `1` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance parts_list_cost --product Table --parts 'Table=300;Top=150;Leg=40;Board=200;Screw=2' --uses 'Table=Top=1;Table=Leg=4;Table=Screw=16=5;Top=Board=2=10;Top=Screw=4' --units 10
```

```
Cost of 10 x Table

Levels

  level  part   quantity  cost of one        cost
      0  Table         1   1,091.6000  1,091.6000
      1  Top           1     598.0000    598.0000
      2  Board       2.2     200.0000    440.0000
      2  Screw         4       2.0000      8.0000
      1  Leg           4      40.0000    160.0000
      1  Screw      16.8       2.0000     33.6000

Parts

  part   in one product  own cost  cost of one  own cost in one product
  Table               1  300.0000   1,091.6000                 300.0000
  Top                 1  150.0000     598.0000                 150.0000
  Leg                 4   40.0000      40.0000                 160.0000
  Board             2.2  200.0000     200.0000                 440.0000
  Screw            20.8    2.0000       2.0000                  41.6000

  total                                                      1,091.6000

Cost of 10 x Table

  one Top               150 + 2 x (1 + 10 / 100) x 200 + 4 x 2                              = 598
  one Table             300 + 1 x 598 + 4 x 40 + 16 x (1 + 5 / 100) x 2                     = 1,091.6
  bought parts in one   own cost x how many are in one product, of all things without parts = 641.6
  own work in one       own cost x how many are in one product, of all things with parts    = 450
  cost                  10 x 1,091.6                                                        = 10,916.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#parts_list_cost?product=Table&parts=Table%3D300%3BTop%3D150%3BLeg%3D40%3BBoard%3D200%3BScrew%3D2&uses=Table%3DTop%3D1%3BTable%3DLeg%3D4%3BTable%3DScrew%3D16%3D5%3BTop%3DBoard%3D2%3D10%3BTop%3DScrew%3D4&units=10)

## work_order_cost

**What did an order cost, against its plan (work order)?** It gives the real cost of the order. planned and the planned quantity are for units pieces. For each line: plan = planned x planned_price; allowed = planned x made / units x planned_price (the plan for what was really made); real = used x price; difference = real - allowed; "by price" = used x (price - planned_price); "by quantity" = difference - by price. Above 0 is dearer. plan, allowed, real and by price are rounded, the others follow. The table "Order" has the columns line, plan, allowed, real, difference, by price and by quantity, and a last row total. Steps: "plan", "allowed", "difference", "by price" and "by quantity" (all of them the totals), "planned cost of one" = plan / units, "real cost of one" = real / made (left out when made is 0), both not rounded, and last "real cost".

| Input | |
|---|---|
| `lines` | Material, work, machines and all other costs; 1000 at most |
| in each row: `name` | Each name once |
| in each row: `planned` | The planned quantity for all units, such as kilograms or hours, 0 or more, with 10 decimals at most and not above 10000000000; 0 for a line that was not planned |
| in each row: `planned_price` | The planned price of one, 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `used` | The quantity that was really used, 0 or more |
| in each row: `price` | What one of it really cost, 0 or more |
| `units` | How many pieces were planned, above 0, with 10 decimals at most and not above 10000000000 |
| `made` | How many good pieces came out, 0 or more; left out, it is units. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance work_order_cost --lines 'Steel=500=60=540=62;Welding=80=250=75=260;Paint=20=150=22=145' --units 100 --made 95
```

```
Order for 100, 95 made

Order

  line          plan    allowed       real  difference  by price  by quantity
  Steel    30,000.00  28,500.00  33,480.00    4,980.00  1,080.00     3,900.00
  Welding  20,000.00  19,000.00  19,500.00      500.00    750.00      -250.00
  Paint     3,000.00   2,850.00   3,190.00      340.00   -110.00       450.00

  total    53,000.00  50,350.00  56,170.00    5,820.00  1,720.00     4,100.00

Order for 100, 95 made

  plan                  30,000 + 20,000 + 3,000 = 53,000
  allowed               28,500 + 19,000 + 2,850 = 50,350
                        the plan for what was really made, each line x 95 / 100
  difference            56,170 - 50,350         = 5,820
                        dearer than the plan
  by price              1,080 + 750 - 110       = 1,720
                        used x (price - planned price)
  by quantity           5,820 - 1,720           = 4,100
  planned cost of one   53,000 / 100            = 530
  real cost of one      56,170 / 95             = 591.263157894737
  real cost             33,480 + 19,500 + 3,190 = 56,170
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#work_order_cost?lines=Steel%3D500%3D60%3D540%3D62%3BWelding%3D80%3D250%3D75%3D260%3BPaint%3D20%3D150%3D22%3D145&units=100&made=95)

## downtime_cost

**What do stoppages cost me, and which cause costs most?** It gives the cost of all stoppages. For each cause: hours lost = times x hours; "lost margin" = hours lost x pieces x margin, idle = hours lost x idle, repairs = times x repair, each rounded, and cost = the three together. The table "Stoppages" has the columns cause, times, hours lost, lost margin, idle, repairs, cost and "in percent" (of all costs, empty when they are 0), from the highest cost to the lowest (in the given order when equal), and a last row total. Steps: "hours lost", "pieces not made" = hours lost x pieces, with planned_hours "running in percent" (availability) = (planned_hours - hours lost) / planned_hours x 100, "hours between two stops" (MTBF) = (planned_hours - hours lost) / all times and "hours of one stop" (MTTR) = hours lost / all times (the last two only when there was a stop), not rounded; last "cost".

| Input | |
|---|---|
| `stops` | The causes; 1000 at most |
| in each row: `name` | Each name once |
| in each row: `times` | How often it happened, 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `hours` | How many hours each time, 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `repair` | What the repair cost each time, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `pieces` | How many pieces are made in an hour, 0 or more, with 10 decimals at most and not above 10000000000 |
| `margin` | What is lost with each piece: price less variable cost, 0 or more; 0 when the pieces can be made later. Left out: `0` |
| `idle` | What runs on in an hour without work: wages, rent of a machine, 0 or more. Left out: `0` |
| `planned_hours` | The hours in which the machine should have worked, above 0, and not below the hours lost. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance downtime_cost --stops 'Breakdown=3=4=2500;Change of tools=20=0.5;No material=2=6' --pieces 50 --margin 12 --idle 400 --planned_hours 400
```

```
Cost of stoppages

Stoppages

  cause            times  hours lost  lost margin       idle   repairs       cost  in percent
  Breakdown            3          12     7,200.00   4,800.00  7,500.00  19,500.00       46.99
  No material          2          12     7,200.00   4,800.00      0.00  12,000.00       28.92
  Change of tools     20          10     6,000.00   4,000.00      0.00  10,000.00       24.10

  total               25          34    20,400.00  13,600.00  7,500.00  41,500.00      100.00

Cost of stoppages

  hours lost                times x hours of all causes, added = 34
  pieces not made           34 x 50                            = 1,700
  running in percent        (400 - 34) / 400 x 100             = 91.5%
  hours between two stops   (400 - 34) / 25                    = 14.64
  hours of one stop         34 / 25                            = 1.36
  cost                      19,500 + 12,000 + 10,000           = 41,500
                            Breakdown costs most
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#downtime_cost?stops=Breakdown%3D3%3D4%3D2500%3BChange%20of%20tools%3D20%3D0.5%3BNo%20material%3D2%3D6&pieces=50&margin=12&idle=400&planned_hours=400)
