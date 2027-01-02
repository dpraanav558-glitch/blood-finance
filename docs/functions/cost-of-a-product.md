# Cost of a product

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## cost_sheet

**What did my goods cost, step by step (cost sheet)?** It gives the cost of sales, rounded. The table "Cost sheet" has the columns line and amount: all lines, and under them these sums, which are also in the working. "material used" = material-start + material - material-end. "prime cost" = material used + wages + direct. "works cost" = prime cost + works + work-start - work-end - scrap. "cost of production" = works cost + admin. "cost of goods sold" = cost of production + finished-start - finished-end. "cost of sales" = cost of goods sold + office + selling. Only with sales: "profit" = sales - cost of sales, and "profit in percent of sales" (15 decimals). Only with units: "cost of one unit made" = cost of production / units, rounded. When the rounding changes the cost of sales, the line "cost of sales, rounded" has the value. Nothing else is rounded. What is taken off stands in the table with a minus. It is refused when material used is below 0, so that more material is left than there ever was; a works cost below 0 is not refused, and a note says so.

| Input | |
|---|---|
| `lines` | All costs and stocks; a group can have several lines or none. 1000 at most |
| in each row: `name` | What it is |
| in each row: `group` | Where it belongs. `material-start` (material in stock at the start), `material` (material bought, with its freight and less what was sent back), `material-end` (material in stock at the end), `wages` (direct wages), `direct` (other direct costs), `works` (overheads of the factory), `work-start` (half-finished goods at the start), `work-end` (half-finished goods at the end), `scrap` (what scrap of the factory brought in), `admin` (administration of the production), `finished-start` (finished goods at the start), `finished-end` (finished goods at the end), `office` (general administration), `selling` (selling and distribution) |
| in each row: `amount` | The amount, 0 or more, with 10 decimals at most and not above 1000000000000000. What is taken off is given without a minus |
| `sales` | The sales, for the profit. May be left out |
| `units` | How many were made, above 0, for the cost of one. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```
Cost sheet

Cost sheet

  line                      amount
  Stock of material         20,000
  Material bought         1,80,000
  Material left            -30,000
  material used           1,70,000
  Wages                     90,000
  prime cost              2,60,000
  Factory rent and power    60,000
  Half-finished before      15,000
  Half-finished now        -25,000
  Scrap sold                -2,000
  works cost              3,08,000
  cost of production      3,08,000
  Finished before           40,000
  Finished now             -48,000
  cost of goods sold      3,00,000
  Office                    25,000
  Selling                   35,000
  cost of sales           3,60,000
  sales                   4,20,000
  profit                    60,000

Cost sheet

  material used                20,000 + 1,80,000 - 30,000                  = 1,70,000
  prime cost                   1,70,000 + 90,000                           = 2,60,000
  works cost                   2,60,000 + 60,000 + 15,000 - 25,000 - 2,000 = 3,08,000
  cost of production           3,08,000                                    = 3,08,000
  cost of goods sold           3,08,000 + 40,000 - 48,000                  = 3,00,000
  cost of sales                3,00,000 + 25,000 + 35,000                  = 3,60,000
  profit                       4,20,000 - 3,60,000                         = 60,000
  profit in percent of sales   60,000 / 4,20,000 x 100                     = 14.285714%
  cost of one unit made        3,08,000 / 1,000                            = 308.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cost_sheet?lines=Stock%20of%20material%3Dmaterial-start%3D20000%3BMaterial%20bought%3Dmaterial%3D180000%3BMaterial%20left%3Dmaterial-end%3D30000%3BWages%3Dwages%3D90000%3BFactory%20rent%20and%20power%3Dworks%3D60000%3BHalf-finished%20before%3Dwork-start%3D15000%3BHalf-finished%20now%3Dwork-end%3D25000%3BScrap%20sold%3Dscrap%3D2000%3BFinished%20before%3Dfinished-start%3D40000%3BFinished%20now%3Dfinished-end%3D48000%3BOffice%3Doffice%3D25000%3BSelling%3Dselling%3D35000&sales=420000&units=1000)

## material_loss

**What does usable material cost when some of it is lost?** It gives the cost of one good unit, not rounded (15 decimals, or 16 digits that count below 1). Normal loss is what cannot be avoided: its cost is borne by the good units. What is lost beyond it (abnormal loss) is a loss of its own, and less loss than normal is an abnormal gain. Steps: "cost" = quantity x price + extra; "normal loss" = quantity x loss / 100; "normal scrap" = normal loss x scrap_price; "expected units" = quantity - normal loss; "cost of one" = (cost - normal scrap) / expected units; "good units" = quantity - lost; "cost of the good units" = good units x cost of one, rounded; "abnormal loss" = lost - normal loss (units; below 0 it is a gain); "cost of the abnormal loss" = abnormal loss x cost of one, rounded; "scrap of the abnormal loss" = abnormal loss x scrap_price, rounded; "into the profit" = scrap of the abnormal loss - cost of the abnormal loss (below 0: a loss). The table "Material" has the rows bought, normal loss, abnormal loss (or abnormal gain) and good units with the columns what, units and amount; for a gain the units and the amount are below 0, and normal loss has its scrap value. It is refused when the normal scrap brings in more than the cost.

| Input | |
|---|---|
| `quantity` | How much was bought, above 0, with 10 decimals at most and not above 10000000000 |
| `price` | What one unit cost, 0 or more, with 10 decimals at most and not above 10000000000 |
| `loss` | The normal loss in percent of the quantity, from 0 to below 100 |
| `lost` | How much was really lost, from 0 to below the quantity |
| `extra` | Freight and other costs of all of it, 0 or more. Left out: `0` |
| `scrap_price` | What one lost unit brings in as scrap, 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance material_loss --quantity 1000 --price 50 --extra 4000 --loss 10 --lost 130 --scrap_price 5
```

```
Material with a loss

Material

  what           units     amount
  bought         1,000  54,000.00
  normal loss      100     500.00
  abnormal loss     30   1,783.33
  good units       870  51,716.67

Material with a loss

  cost                         1,000 x 50 + 4,000    = 54,000
  normal loss                  1,000 x 10 / 100      = 100
  normal scrap                 100 x 5               = 500
  expected units               1,000 - 100           = 900
  cost of one                  (54,000 - 500) / 900  = 59.444444444444
  good units                   1,000 - 130           = 870
  cost of the good units       870 x 59.444444444444 = 51,716.67
                               rounded to 2 places, half up; before that it is 51,716.6667
  abnormal loss                130 - 100             = 30
  cost of the abnormal loss    30 x 59.444444444444  = 1,783.33
                               rounded to 2 places, half up; before that it is 1,783.3333
  scrap of the abnormal loss   30 x 5                = 150.00
  into the profit              150.00 - 1,783.33     = -1,633.33
                               a loss of its own, which the good units do not bear
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#material_loss?quantity=1000&price=50&loss=10&lost=130&extra=4000&scrap_price=5)

## wage_cost

**What do wages cost with overtime and idle time, and who bears it?** It gives all wages, rounded: hours x rate + overtime hours x rate x premium / 100. Overtime hours are hours - normal_hours, or 0. Three parts add up to it, and the table "Wages" has them as the rows direct wages, factory overhead, loss and total, with the column amount. Hours worked = hours - idle_normal - idle_abnormal; they are direct wages at the plain rate. Abnormal idle time at the plain rate is always a loss. Normal idle time at the plain rate goes where idle_to says, and the extra pay for overtime where premium_to says. Overhead and loss are rounded each, and the direct wages take the rest. Other steps: "overtime" (hours), "extra pay for overtime" (rounded), "hours worked", and "one hour worked" = all wages / hours worked, not rounded.

| Input | |
|---|---|
| `hours` | All hours that are paid, with idle time and overtime, above 0, with 10 decimals at most and not above 10000000000 |
| `normal_hours` | The hours after which overtime begins, 0 or more, with 10 decimals at most and not above 10000000000 |
| `rate` | The pay for one hour, 0 or more, with 10 decimals at most and not above 10000000000 |
| `premium` | What is paid on top of the rate for an hour of overtime, in percent: 100 means double pay, 50 means one and a half. From 0 to 1000 |
| `premium_to` | Who bears the extra pay for overtime. `overhead` (all jobs, when there is much work in general), `job` (the job, when the customer wanted it fast), `loss` (nobody, when it came from a fault) |
| `idle_to` | Who bears the normal idle time. `overhead` (all jobs), `job` (the job, as a higher rate for an hour worked) |
| `idle_normal` | Idle hours that cannot be avoided, such as setting up, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `idle_abnormal` | Idle hours that should not be, such as a strike or a power cut, 0 or more. Together the idle hours must be fewer than hours, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance wage_cost --hours 56 --normal_hours 48 --rate 100 --premium 100 --idle_normal 2 --idle_abnormal 3 --premium_to overhead --idle_to overhead
```

```
Wages for 56 hours

Wages

  part                amount
  direct wages      5,100.00
  factory overhead  1,000.00
  loss                300.00

  total             6,400.00

Wages for 56 hours

  overtime                 56 - 48                        = 8
  extra pay for overtime   8 x 100 x 100 / 100            = 800.00
  hours worked             56 - 2 - 3                     = 51
  all wages                56 x 100 + 8 x 100 x 100 / 100 = 6,400.00
  factory overhead         2 x 100 + 8 x 100 x 100 / 100  = 1,000.00
  loss                     3 x 100                        = 300.00
  direct wages             6,400 - 1,000 - 300            = 5,100
  one hour worked          6,400 / 51                     = 125.490196078431
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#wage_cost?hours=56&normal_hours=48&rate=100&premium=100&premium_to=overhead&idle_to=overhead&idle_normal=2&idle_abnormal=3)

## halsey_bonus

**What bonus does a worker get for saved time (Halsey)?** It gives the bonus, rounded: (allowed - taken) x rate x share / 100, and 0 when no time was saved. Steps: "time wages" = taken x rate, rounded; "time saved"; "earnings" = time wages + bonus; "earnings of one hour" = earnings / taken, not rounded; "bonus" comes last. Slow workers keep their time wages.

| Input | |
|---|---|
| `allowed` | The hours that the work should take, above 0, with 10 decimals at most and not above 10000000000 |
| `taken` | The hours that it took, above 0, with 10 decimals at most and not above 10000000000 |
| `rate` | The pay for one hour, 0 or more, with 10 decimals at most and not above 10000000000 |
| `share` | The worker's share of what was saved, in percent, from 0 to 100; Halsey has 50, and Halsey-Weir 33.33. Left out: `50` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance halsey_bonus --allowed 10 --taken 8 --rate 60
```

```
Bonus by Halsey for 8 hours where 10 are allowed

  time wages             8 x 60            = 480.00
  time saved             10 - 8            = 2
  earnings               480 + 60          = 540
  earnings of one hour   540 / 8           = 67.5
  bonus                  2 x 60 x 50 / 100 = 60.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#halsey_bonus?allowed=10&taken=8&rate=60)

## rowan_bonus

**What bonus does a worker get for saved time (Rowan)?** It gives the bonus, rounded: (allowed - taken) / allowed x taken x rate, and 0 when no time was saved. So it is never more than the time wages. Steps: "time wages" = taken x rate, rounded; "time saved"; "earnings" = time wages + bonus; "earnings of one hour" = earnings / taken, not rounded; "bonus" comes last.

| Input | |
|---|---|
| `allowed` | The hours that the work should take, above 0, with 10 decimals at most and not above 10000000000 |
| `taken` | The hours that it took, above 0, with 10 decimals at most and not above 10000000000 |
| `rate` | The pay for one hour, 0 or more, with 10 decimals at most and not above 10000000000 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance rowan_bonus --allowed 10 --taken 8 --rate 60
```

```
Bonus by Rowan for 8 hours where 10 are allowed

  time wages             8 x 60          = 480.00
  time saved             10 - 8          = 2
  earnings               480 + 96        = 576
  earnings of one hour   576 / 8         = 72
  bonus                  2 / 10 x 8 x 60 = 96.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rowan_bonus?allowed=10&taken=8&rate=60)

## staff_turnover

**How many of my people leave (staff turnover)?** It gives the turnover of the period in percent of the average staff, by the chosen method, with 15 decimals. Average staff = (start + end) / 2, and end = start + joined - left. The table "Turnover" has a row for every method, with the columns method, people, percent (of the period) and percent a year (percent x 12 / months). People: separation = left; replacement = replaced; joining = joined; flux = left + replaced; flux-all = left + joined.

| Input | |
|---|---|
| `start` | The people at the start |
| `joined` | How many came, in all |
| `left` | How many left, not more than start + joined |
| `by` | The method for the value. `separation` (those who left), `replacement` (those who were replaced), `joining` (all who came), `flux` (those who left and those who were replaced), `flux-all` (those who left and all who came) |
| `replaced` | How many of those who came took the place of somebody who left; not more than joined and not more than left. Left out: `0` |
| `months` | How many months the period has, above 0 and 1200 at most. Left out: `12` |

```sh
blood-finance staff_turnover --start 480 --joined 60 --left 40 --replaced 25 --by separation
```

```
Staff turnover

Turnover

  method       people  percent  percent a year
  separation       40     8.16            8.16
  replacement      25     5.10            5.10
  joining          60    12.24           12.24
  flux             65    13.27           13.27
  flux-all        100    20.41           20.41

Staff turnover

  people at the end   480 + 60 - 40   = 500
  average staff       (480 + 500) / 2 = 490
  separation          40 / 490 x 100  = 8.163265%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#staff_turnover?start=480&joined=60&left=40&by=separation&replaced=25)

## overhead_shares

**How are common costs shared out over departments?** It gives all costs together. Each cost is shared out by itself, in the ratio of its shares: each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. The table "Overheads" has the columns cost, one for each department with its name, and total; a row for each cost, and a last row total.

| Input | |
|---|---|
| `departments` | The departments, such as Cutting;Sewing;Stores. 50 at most |
| in each row: `name` | Each name once |
| `costs` | The costs; 200 at most |
| in each row: `name` | What it is, such as rent; each name once |
| in each row: `amount` | The amount, 0 or more, with no more decimals than places |
| in each row: `shares` | One number for each department, in their order, with blanks between them, such as the floor space for rent: 300 500 200. 0 or more, and not all 0 |
| `places` | The decimals of money, from 0 to 10. Left out: `2` |

```sh
blood-finance overhead_shares --departments 'Cutting;Sewing;Stores' --costs 'Rent=50000=300 500 200;Power=12000=40 60 0;Canteen=9000=10 25 5'
```

```
Overheads shared out over 3 departments

Overheads

  cost       Cutting     Sewing     Stores      total
  Rent     15,000.00  25,000.00  10,000.00  50,000.00
  Power     4,800.00   7,200.00       0.00  12,000.00
  Canteen   2,250.00   5,625.00   1,125.00   9,000.00

  total    22,050.00  37,825.00  11,125.00  71,000.00

Overheads shared out over 3 departments

  Cutting     15,000 + 4,800 + 2,250  = 22,050
  Sewing      25,000 + 7,200 + 5,625  = 37,825
  Stores      10,000 + 0 + 1,125      = 11,125
  all costs   50,000 + 12,000 + 9,000 = 71,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#overhead_shares?departments=Cutting%3BSewing%3BStores&costs=Rent%3D50000%3D300%20500%20200%3BPower%3D12000%3D40%2060%200%3BCanteen%3D9000%3D10%2025%205)

## service_departments

**How does the cost of departments that serve each other reach the production departments?** It gives the overheads of all departments together, which is also what the production departments have at the end. Four methods. direct: each service department gives its cost to the production departments only, in the ratio of their shares. step: the service departments are closed one after the other, in the order in which they are given; each one gives its own cost and what it got to the production departments and to the service departments after it. repeated: as step, but to all departments, also to those before it, again and again in the same order, until no service department has more than a hundredth of the smallest unit (by places). One turn closes one department; a department that has no more than this hundredth when its turn comes is skipped, and that is no turn and no row. More than 2000 turns are refused. The step "turns" has their number. equations: the whole cost of each service department is its own cost + its share of the whole cost of the others; these equations are solved exactly, and the whole cost is shared out once. repeated and equations give the same but for rounding. Inside nothing is rounded. The table "Result" has the columns department, own overhead, from service departments and total, a row for each production department, and a last row total: the totals are rounded half up, the last production department takes the rest so that they add up, and from service departments = total - own overhead. The table "Distribution" has the columns step and one for each department: the row own overhead, then a row for each department that was closed (what it gave away stands in its own column with a minus), then the row total; its cells are rounded each by itself. For equations the steps have the whole cost of each service department as "whole cost of NAME".

| Input | |
|---|---|
| `production` | The production departments; 50 at most |
| in each row: `name` | Each name once |
| in each row: `amount` | Its own overhead, 0 or more, with no more decimals than places |
| `services` | The service departments; 20 at most. Their order counts for step; usually the one that serves most others is first |
| in each row: `name` | Each name once |
| in each row: `amount` | Its own overhead, 0 or more, with no more decimals than places |
| in each row: `shares` | How its service is used: one number for each production department, and then one for each service department, in their order, with blanks between them. Percent, hours or anything else, 0 or more. Its own place must be 0, because what it uses itself is left out |
| `method` | How the service departments are treated. `direct` (as if they did not serve each other), `step` (one after the other), `repeated` (again and again, until nothing is left), `equations` (all at once (simultaneous equations)) |
| `places` | The decimals of money, from 0 to 10. Left out: `2` |

```sh
blood-finance service_departments --production 'Machines=60000;Assembly=40000' --services 'Power=20000=50 30 0 20;Repairs=10000=40 50 10 0' --method equations
```

```
Service departments, with equations

Result

  department  own overhead  from service departments        total
  Machines       60,000.00                 16,428.57    76,428.57
  Assembly       40,000.00                 13,571.43    53,571.43

  total        1,00,000.00                 30,000.00  1,30,000.00

Distribution

  step           Machines   Assembly       Power     Repairs
  own overhead  60,000.00  40,000.00   20,000.00   10,000.00
  Power         10,714.29   6,428.57  -21,428.57    4,285.71
  Repairs        5,714.29   7,142.86    1,428.57  -14,285.71

  total         76,428.57  53,571.43        0.00        0.00

Service departments, with equations

  whole cost of Power     20,000 + 14,285.714285714286 x 10 / 100 = 21,428.571428571429
  whole cost of Repairs   10,000 + 21,428.571428571429 x 20 / 100 = 14,285.714285714286
  Machines                60,000 + 16,428.57                      = 76,428.57
  Assembly                40,000 + 13,571.43                      = 53,571.43
  all overheads           60,000 + 40,000 + 20,000 + 10,000       = 1,30,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#service_departments?production=Machines%3D60000%3BAssembly%3D40000&services=Power%3D20000%3D50%2030%200%2020%3BRepairs%3D10000%3D40%2050%2010%200&method=equations)

## overhead_rate

**At what rate are overheads charged to the work?** It gives the rate, with 15 decimals, or 16 digits that count below 1 and not rounded: overhead / base, or overhead / base x 100 as percent. With used, the step "charged" = overhead x used / base, rounded; the value stays the rate.

| Input | |
|---|---|
| `overhead` | The overheads, usually those of the plan, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `base` | What they are spread over, above 0: machine hours, labour hours, units, or the amount of wages or of material |
| `written` | How the rate is written. `each` (an amount for each hour or unit), `percent` (a percentage, when the base is money) |
| `used` | How much of the base one job took, 0 or more, for what it is charged. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance overhead_rate --overhead 450000 --base 30000 --written each --used 12
```

```
Overhead rate

  rate      4,50,000 / 30,000      = 15
  charged   4,50,000 x 12 / 30,000 = 180.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#overhead_rate?overhead=450000&base=30000&written=each&used=12)

## overhead_difference

**Were too many or too few overheads charged?** It gives charged - real: above 0 too much was charged (over-absorbed), below 0 too little. Steps: "rate" = planned / base_planned; "charged" = planned x base_real / base_planned, rounded half up to places; "difference" = charged - real; "because of the costs" = planned - real; "because of the work" = charged - planned, and these two add up to the difference; "correction for one" = -difference / base_real, not rounded, only when base_real is above 0. With parts the difference is shared out in the ratio of their amounts: each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. The table "Parts" then has the columns part, charged on and correction (what is added to its cost: above 0 when too little was charged), and a last row total.

| Input | |
|---|---|
| `planned` | The overheads of the plan, 0 or more, with no more decimals than places |
| `base_planned` | The hours or units of the plan, above 0, with 10 decimals at most and not above 10000000000 |
| `real` | The overheads that came, 0 or more, with no more decimals than places |
| `base_real` | The hours or units that were really worked, 0 or more, with 10 decimals at most and not above 10000000000 |
| `parts` | Where the work is now, when the difference is to be shared out: goods that were sold, finished goods, half-finished goods. 100 at most. May be left out |
| in each row: `name` | Each name once |
| in each row: `amount` | The hours, units or money in it, 0 or more, with 10 decimals at most and not above 10000000000 |
| `places` | The decimals of money, from 0 to 10. Left out: `2` |

```sh
blood-finance overhead_difference --planned 500000 --base_planned 25000 --real 530000 --base_real 26000 --parts 'Sold=18000;Finished=5000;Half-finished=3000'
```

```
Overheads charged and real overheads

Overheads

  line             amount
  charged     5,20,000.00
  real        5,30,000.00
  difference   -10,000.00

Parts

  part           charged on  correction
  Sold               18,000    6,923.08
  Finished            5,000    1,923.08
  Half-finished       3,000    1,153.84

  total              26,000   10,000.00

Overheads charged and real overheads

  rate                   5,00,000 / 25,000          = 20
  charged                5,00,000 x 26,000 / 25,000 = 5,20,000.00
  because of the costs   5,00,000 - 5,30,000        = -30,000
  because of the work    5,20,000 - 5,00,000        = 20,000
  difference             5,20,000 - 5,30,000        = -10,000
                         too little was charged, so the work cost more than the books say
  correction for one     10,000 / 26,000            = 0.3846153846153846
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#overhead_difference?planned=500000&base_planned=25000&real=530000&base_real=26000&parts=Sold%3D18000%3BFinished%3D5000%3BHalf-finished%3D3000)

## activity_costing

**What does each product cost when overheads follow the work that it causes (activity based costing, ABC)?** It gives the cost of all products together: all direct costs + the cost of all activities. Each activity is shared out by itself, in the ratio of its shares: each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. The table "Activities" has the columns activity, cost, driver (all shares added) and rate (cost / driver, not rounded). The table "Products" has the columns product, units, direct costs, one for each activity with its name, cost, and for one (cost / units, not rounded), and a last row total. Also known as `activity_based_costing`.

| Input | |
|---|---|
| `activities` | The activities; 100 at most |
| in each row: `name` | What is done, such as setting up; each name once |
| in each row: `amount` | What it costs in the period, 0 or more, with no more decimals than places |
| in each row: `shares` | How often each product needs it (the cost driver), in the order of the products, with blanks between them: 20 5. 0 or more, and not all 0 |
| `products` | The products; 50 at most |
| in each row: `name` | Each name once |
| in each row: `units` | How many are made, above 0, with 10 decimals at most and not above 10000000000 |
| in each row: `direct` | The direct costs of all of them: material and wages, 0 or more, with no more decimals than places. Left out: `0` |
| `places` | The decimals of money, from 0 to 10. Left out: `2` |

```sh
blood-finance activity_costing --activities 'Setting up=60000=20 40;Machines=150000=3000 2000;Checking=24000=10 30' --products 'Plain=10000=400000;Special=2000=120000'
```

```
Costs by activities

Activities

  activity           cost  driver        rate
  Setting up    60,000.00      60  1,000.0000
  Machines    1,50,000.00   5,000     30.0000
  Checking      24,000.00      40    600.0000

Products

  product   units  direct costs  Setting up     Machines   Checking         cost   for one
  Plain    10,000   4,00,000.00   20,000.00    90,000.00   6,000.00  5,16,000.00   51.6000
  Special   2,000   1,20,000.00   40,000.00    60,000.00  18,000.00  2,38,000.00  119.0000

  total             5,20,000.00   60,000.00  1,50,000.00  24,000.00  7,54,000.00

Costs by activities

  rate of Setting up     60,000 / 60                         = 1,000
  rate of Machines       1,50,000 / 5,000                    = 30
  rate of Checking       24,000 / 40                         = 600
  Plain                  4,00,000 + 20,000 + 90,000 + 6,000  = 5,16,000
                         51.6 for one
  Special                1,20,000 + 40,000 + 60,000 + 18,000 = 2,38,000
                         119 for one
  cost of all products   5,16,000 + 2,38,000                 = 7,54,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#activity_costing?activities=Setting%20up%3D60000%3D20%2040%3BMachines%3D150000%3D3000%202000%3BChecking%3D24000%3D10%2030&products=Plain%3D10000%3D400000%3BSpecial%3D2000%3D120000)

## job_cost

**What does a job cost, and what should it be sold for?** It gives the whole cost of the job, rounded. The table "Job" has the columns line and amount: all lines, and these sums and additions, which are also in the working. "prime cost" = all lines. "overhead on wages" = all wages x wages_percent / 100. "overhead by the hour" = hours x hour_rate. "works cost" = prime cost + both. "office overhead" = works cost x office_percent / 100. "total cost" = works cost + office overhead. "profit" = total cost x profit / 100 when it is on cost, or total cost x profit / (100 - profit) when it is on price. "price" = total cost + profit. "cost of one" = total cost / units and "price of one" = price / units, not rounded. Each overhead and the profit are rounded when they are found, the others are their sums. When the rounding changes the total cost, the line "total cost, rounded" has the value. An addition that is 0 is left out.

| Input | |
|---|---|
| `lines` | What the job took directly; 1000 at most |
| in each row: `name` | What it is |
| in each row: `group` | What kind it is. `material` (direct material), `wages` (direct wages), `direct` (other direct costs) |
| in each row: `amount` | The amount, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `wages_percent` | Overhead of the factory in percent of the wages, from 0 to 10000. Left out: `0` |
| `hours` | Hours of machines or people, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `hour_rate` | Overhead of the factory for one hour, 0 or more, with 10 decimals at most and not above 10000000000. Left out: `0` |
| `office_percent` | Overhead of the office and of selling in percent of the works cost, from 0 to 10000. Left out: `0` |
| `profit` | The profit in percent, from 0 to 10000, and below 100 when it is on the price. Left out: `0` |
| `profit_on` | What the profit in percent is counted on. `cost` (on the whole cost), `price` (on the price, so that the cost is the rest); left out: `cost` |
| `units` | How many pieces the job has, above 0, with 10 decimals at most and not above 10000000000. Left out: `1` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance job_cost --lines 'Steel=material=40000;Cutting=wages=15000;Welding=wages=10000;Drawing=direct=5000' --wages_percent 60 --hours 50 --hour_rate 100 --office_percent 10 --profit 20 --profit_on price --units 100
```

```
Cost of a job

Job

  line                       amount
  Steel                   40,000.00
  Cutting                 15,000.00
  Welding                 10,000.00
  Drawing                  5,000.00
  prime cost              70,000.00
  overhead on wages       15,000.00
  overhead by the hour     5,000.00
  works cost              90,000.00
  office overhead          9,000.00
  total cost              99,000.00
  profit                  24,750.00
  price                 1,23,750.00

Cost of a job

  prime cost             40,000 + 15,000 + 10,000 + 5,000 = 70,000
  wages                  15,000 + 10,000                  = 25,000
  overhead on wages      25,000 x 60 / 100                = 15,000.00
  overhead by the hour   50 x 100                         = 5,000.00
  works cost             70,000 + 15,000 + 5,000          = 90,000
  office overhead        90,000 x 10 / 100                = 9,000.00
  total cost             90,000 + 9,000                   = 99,000
  profit                 99,000 x 20 / (100 - 20)         = 24,750.00
                         20% of the price is 20 for every 80 of cost
  price                  99,000 + 24,750                  = 1,23,750
  cost of one            99,000 / 100                     = 990
  price of one           1,23,750 / 100                   = 1,237.5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#job_cost?lines=Steel%3Dmaterial%3D40000%3BCutting%3Dwages%3D15000%3BWelding%3Dwages%3D10000%3BDrawing%3Ddirect%3D5000&wages_percent=60&hours=50&hour_rate=100&office_percent=10&profit=20&profit_on=price&units=100)

## batch_size

**How many should I make in one batch?** It gives the batch with the lowest cost, exactly (15 decimals, or 16 digits that count below 1), which can be a part of a unit: the square root of 2 x demand x setup / holding. With makes, holding is first multiplied by (1 - demand / makes), because goods leave while others are made. The step "whole units" has the whole number with the lower cost of the two around it (the lower one when they cost the same, and at least 1). The table "Costs" has the columns batch (the words best, whole units and, with size, yours), units, batches a year (demand / units), setting up (batches x setup), holding (units / 2 x holding, with the factor above) and both. Nothing is rounded. Also known as `ebq`, `economic_batch_quantity`.

| Input | |
|---|---|
| `demand` | How many are needed in a year, above 0, with 10 decimals at most and not above 10000000000 |
| `setup` | What it costs to get one batch ready, above 0, with 10 decimals at most and not above 10000000000 |
| `holding` | What it costs to keep one unit for a year, above 0, with 10 decimals at most and not above 10000000000 |
| `makes` | How many could be made in a year without a break, above the demand; without it a whole batch is there at once. May be left out |
| `size` | A batch of your own to compare, above 0. May be left out |

```sh
blood-finance batch_size --demand 24000 --setup 300 --holding 4 --size 1500
```

```
Best batch for 24000 units a year

Costs

  batch               units  batches a year  setting up   holding      both
  best         1,897.366596       12.649111    3,794.73  3,794.73  7,589.47
  whole units         1,897       12.651555    3,795.47  3,794.00  7,589.47
  yours               1,500              16    4,800.00  3,000.00  7,800.00

Best batch for 24,000 units a year

  best batch                 (2 x 24,000 x 300 / 4)^(1/2)                                   = 1,897.366596101028
  whole units                the cheaper one of 1,897 and 1,898                             = 1,897
  cost a year, best          24,000 / 1,897.366596101028 x 300 + 1,897.366596101028 / 2 x 4 = 7,589.46638440411
  cost a year, whole units   24,000 / 1,897 x 300 + 1,897 / 2 x 4                           = 7,589.466526093832
  cost a year, yours         24,000 / 1,500 x 300 + 1,500 / 2 x 4                           = 7,800
  saved with whole units     7,800 - 7,589.466526093832                                     = 210.533473906168
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#batch_size?demand=24000&setup=300&holding=4&size=1500)

## contract_cost_account

**What did I earn so far on a contract that is not finished?** It gives the profit that is taken now, rounded; below 0 it is a loss. Steps: "cost of the work" = all costs - left; "value of the work" = certified + uncertified; "profit so far" (notional profit) = value of the work - cost of the work; "certified in percent" = certified / price x 100. Only with to_complete: "cost in the end" = cost of the work + to_complete and "profit in the end" = price - cost in the end. Then "profit taken", "kept back" = profit so far - profit taken, "work in progress" = value of the work - kept back, and "still to get" = work in progress - cash (below 0: paid in advance). With fractions, the old cautious rule of textbooks: when the profit so far is a loss, all of it is taken; certified under 25%: nothing; from 25% to under 50%: 1/3 x profit so far x cash / certified; from 50% to under 90%: 2/3 x profit so far x cash / certified; from 90%: profit in the end x certified / price, which needs to_complete. With stage: profit in the end x certified / price, which always needs to_complete. In both, when the profit in the end is known and is a loss, all of that loss is taken now. The table "Contract" has the columns line and amount: all costs, and these amounts.

| Input | |
|---|---|
| `costs` | What was spent until now: material, wages, plant, overheads. 1000 at most |
| in each row: `name` | What it is |
| in each row: `amount` | The amount, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `price` | The price of the whole contract, above 0 |
| `certified` | The work that was certified, at its price, from 0 to the price |
| `cash` | The cash received, 0 or more; for fractions not more than certified |
| `rule` | When the profit is taken. `fractions` (one third or two thirds of it, as textbooks of cost accounting have it), `stage` (in the ratio of the certified work, as IFRS 15 and Ind AS 115 have it for work measured by its output) |
| `left` | The value of material and plant that is still on the site, 0 or more, and not more than the costs. Left out: `0` |
| `uncertified` | Work that is done and not certified, at its cost, 0 or more. Left out: `0` |
| `to_complete` | The costs that are still to come until the end, 0 or more. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance contract_cost_account --costs 'Material=400000;Wages=300000;Plant=200000;Overheads=50000' --price 2000000 --left 170000 --certified 1000000 --uncertified 20000 --cash 800000 --rule fractions
```

```
Contract for 2000000

Contract

  line                     amount
  Material            4,00,000.00
  Wages               3,00,000.00
  Plant               2,00,000.00
  Overheads             50,000.00
  still on the site  -1,70,000.00
  cost of the work    7,80,000.00
  value of the work  10,20,000.00
  profit so far       2,40,000.00
  profit taken        1,28,000.00
  kept back           1,12,000.00
  work in progress    9,08,000.00
  still to get        1,08,000.00

Contract for 20,00,000

  cost of the work       4,00,000 + 3,00,000 + 2,00,000 + 50,000 - 1,70,000 = 7,80,000
  value of the work      10,00,000 + 20,000                                 = 10,20,000
  profit so far          10,20,000 - 7,80,000                               = 2,40,000
  certified in percent   10,00,000 / 20,00,000 x 100                        = 50%
  profit taken           2,40,000 x 2 / 3 x 8,00,000 / 10,00,000            = 1,28,000.00
                         from 50% to below 90% certified: two thirds, as far as it was paid
  kept back              2,40,000 - 1,28,000                                = 1,12,000
  work in progress       10,20,000 - 1,12,000                               = 9,08,000
  still to get           9,08,000 - 8,00,000                                = 1,08,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#contract_cost_account?costs=Material%3D400000%3BWages%3D300000%3BPlant%3D200000%3BOverheads%3D50000&price=2000000&certified=1000000&cash=800000&rule=fractions&left=170000&uncertified=20000)

## process_cost

**What do goods cost that go through several processes, with losses and half-finished units?** It gives the cost of the good units of the last process. The good units of a process go to the next one with their rounded cost. Three kinds of cost are kept apart: from before (units of the process before, always fully done), material, and conversion (wages and overheads). For each process: units that came in = units from before + units put in. Normal loss = loss percent of them (or of opening + came in - closing, see loss_of); it bears no cost, and its scrap value (normal loss x scrap) is taken off the cost of this period: off from before when units came from the process before, otherwise off material. Abnormal loss = opening + came in - done - closing - normal loss; below 0 it is an abnormal gain. It counts as fully done in all three kinds. Equivalent units with average: done + closing x its degree + abnormal loss; the cost is that of the opening units + this period. With fifo: done - opening x its degree + closing x its degree + abnormal loss; the cost is that of this period only, and opening units are finished first, so done must not be less than opening. Cost of one = cost / equivalent units, for each kind, not rounded. Closing units, abnormal loss and scrap value are rounded half up to places, and the good units take the rest, so that everything adds up. For each process there is a table "Cost of NAME" with the columns line, units and amount: the rows opening units, from before, units put in (with the material), conversion, abnormal gain, to account for; then normal loss (with its scrap value), abnormal loss, good units, closing units, accounted for. Rows that are 0 in units and amount are left out. A table "Units of NAME" has the columns what, from before, material and conversion, and the rows good units, abnormal loss (below 0 for a gain), closing units, less opening units (only with fifo; below 0), equivalent units, cost, and cost of one; the column from before is empty in the first process. Steps for each process: "NAME: good units" (their cost), "NAME: cost of one good unit" = that / done, not rounded, and when there is one "NAME: abnormal loss" or "NAME: abnormal gain" = what it does to the profit: abnormal units x scrap less their cost, each of the two rounded by itself (above 0 for a gain). It is refused when done + closing is more than opening + came in; when the scrap of the normal loss brings in more than the units that bear it cost; and when there is a cost of one kind and no equivalent units for it.

| Input | |
|---|---|
| `processes` | The processes in their order; 20 at most |
| in each row: `name` | Each name once |
| in each row: `done` | The good units that were finished, above 0, with 10 decimals at most and not above 10000000000 |
| in each row: `units` | Units put in from outside: all of them in the first process, and those that are added in a later one, 0 or more. Left out: `0` |
| in each row: `material` | The cost of these units and of other material of this process, 0 or more; no cost has more decimals than places. Left out: `0` |
| in each row: `conversion` | Wages and overheads of this process, 0 or more, with 10 decimals at most and not above 1000000000000000. Left out: `0` |
| in each row: `loss` | The normal loss in percent, from 0 to below 100. Left out: `0` |
| in each row: `scrap` | What one lost unit brings in, 0 or more. Left out: `0` |
| `opening` | Half-finished units at the start, for the processes that have some. May be left out |
| in each row: `process` | The name of the process; each one once |
| in each row: `units` | How many, above 0 |
| in each row: `conversion_done` | How far the conversion was done, from 0 to 100 percent |
| in each row: `before` | Their cost from the processes before, 0 or more; must be 0 in the first process. Left out: `0` |
| in each row: `material` | The cost of their material, 0 or more. Left out: `0` |
| in each row: `conversion` | The cost of their wages and overheads, 0 or more. Left out: `0` |
| in each row: `material_done` | How far the material was put in, from 0 to 100 percent. Left out: `100` |
| `closing` | Half-finished units at the end, for the processes that have some. May be left out |
| in each row: `process` | The name of the process; each one once |
| in each row: `units` | How many, above 0 |
| in each row: `conversion_done` | How far the conversion is done, from 0 to 100 percent |
| in each row: `material_done` | How far the material was put in, from 0 to 100 percent. Left out: `100` |
| `by` | What happens with the work of the last period. `average` (it is mixed with the work of this period (weighted average)), `fifo` (the units of the start are finished first, and this period's cost is spread over this period's work only); left out: `average` |
| `loss_of` | What the normal loss is a percentage of. `input` (of the units that came in during the period), `throughput` (of the units that went through, which is opening + came in - closing); left out: `input` |
| `places` | The decimals of money, from 0 to 10. Left out: `2` |

```sh
blood-finance process_cost --processes 'Mixing=900=1000=50000=32000=5=10;Baking=870=0=6000=17000=4=0' --closing Mixing=40=50 --by average
```

```
2 processes, weighted average

Cost of Mixing

  line            units     amount
  units put in    1,000  50,000.00
  conversion             32,000.00
  to account for  1,000  82,000.00
  normal loss        50     500.00
  abnormal loss      10     865.14
  good units        900  77,862.48
  closing units      40   2,772.38
  accounted for   1,000  82,000.00

Units of Mixing

  what              from before   material  conversion
  good units                           900         900
  abnormal loss                         10          10
  closing units                         40          20
  equivalent units                     950         930
  cost                           49,500.00   32,000.00
  cost of one                      52.1053     34.4086

Cost of Baking

  line            units       amount
  from before       900    77,862.48
  units put in        0     6,000.00
  conversion               17,000.00
  abnormal gain       6       700.43
  to account for    906  1,01,562.91
  normal loss        36         0.00
  good units        870  1,01,562.91
  accounted for     906  1,01,562.91

Units of Baking

  what              from before  material  conversion
  good units                870       870         870
  abnormal loss              -6        -6          -6
  closing units               0         0           0
  equivalent units          864       864         864
  cost                77,862.48  6,000.00   17,000.00
  cost of one           90.1186    6.9444     19.6759

2 processes, weighted average

  Mixing: material for one        49,500 / 950                                = 52.105263157895
                                  after 500 for the scrap of the normal loss
... 16 more lines
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#process_cost?processes=Mixing%3D900%3D1000%3D50000%3D32000%3D5%3D10%3BBaking%3D870%3D0%3D6000%3D17000%3D4%3D0&closing=Mixing%3D40%3D50&by=average)

## equivalent_units

**How many whole units are half-finished units worth?** It gives the equivalent units of one period for one kind of cost, such as material or wages. average: finished + lost + closing x closing_done / 100. fifo: that less opening x opening_done / 100. Not rounded. With cost, the step "cost of one" = (opening_cost + cost) / equivalent units with average, and cost / equivalent units with fifo, not rounded; the value stays the units. Units started = finished + lost + closing - opening, which must not be below 0.

| Input | |
|---|---|
| `finished` | Good units that were finished, with those that were half-finished at the start, 0 or more, with 10 decimals at most and not above 10000000000 |
| `by` | What happens with the work of the last period. `average` (it is mixed with the work of this period (weighted average)), `fifo` (the units of the start are finished first, and this period's cost is spread over this period's work only) |
| `closing` | Half-finished units at the end, 0 or more. Left out: `0` |
| `closing_done` | How far they are done for this kind of cost, from 0 to 100. Left out: `0` |
| `opening` | Half-finished units at the start, 0 or more; for fifo not more than finished. Left out: `0` |
| `opening_done` | How far they were done, from 0 to 100. Left out: `0` |
| `lost` | Units lost beyond the normal loss, fully done, 0 or more; a normal loss is left out. Left out: `0` |
| `cost` | The cost of this period, 0 or more, with 10 decimals at most and not above 1000000000000000. May be left out |
| `opening_cost` | The cost that the half-finished units had at the start, 0 or more. Left out: `0` |

```sh
blood-finance equivalent_units --finished 800 --closing 200 --closing_done 40 --opening 100 --opening_done 60 --by fifo --cost 41000
```

```
Equivalent units, first in, first out

  units started                  800 + 0 + 200 - 100 = 900
  work in the units at the end   200 x 40 / 100      = 80
  work done before this period   100 x 60 / 100      = 60
  equivalent units               800 + 80 - 60       = 820
  cost of one                    41,000 / 820        = 50
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#equivalent_units?finished=800&by=fifo&closing=200&closing_done=40&opening=100&opening_done=60&cost=41000)

## joint_products

**How is one cost shared out over several products of the same process?** It gives the cost of all products together: the common cost + all further costs. units: in the ratio of the quantities. sales: in the ratio of quantity x split_price. net: in the ratio of quantity x price - further (net realisable value), which must not be below 0 for any of them. For these three, each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. margin: so that every product has the same gross margin: the margin of all = (all sales - all further costs - cost) / all sales, and the share of a product = its sales x (1 - margin) - its further costs, rounded half up to places, and the last product takes the rest; a share can be below 0, and a note says so. The table "Products" has the columns product, quantity, share of the common cost, further costs, cost, for one (cost / quantity, not rounded), sales (quantity x price, or quantity x split_price when there is no price; empty without both), profit (sales - cost) and margin in percent (of the sales), and a last row total.

| Input | |
|---|---|
| `cost` | The common cost, 0 or more, with no more decimals than places |
| `products` | The products; 50 at most |
| in each row: `name` | Each name once |
| in each row: `quantity` | How much of it came out, above 0, with 10 decimals at most and not above 10000000000 |
| in each row: `split_price` | What one brings when it is sold right after the common process, 0 or more; needed for sales. May be left out |
| in each row: `price` | What one brings after its further costs, 0 or more; needed for net and margin. May be left out |
| in each row: `further` | The further costs of all of it, 0 or more, with no more decimals than places. Left out: `0` |
| `by` | How the common cost is shared out. `units` (by the quantities), `sales` (by what they could bring in right after the common process), `net` (by what they bring in later, less their further costs), `margin` (so that all have the same gross margin) |
| `places` | The decimals of money, from 0 to 10. Left out: `2` |

```sh
blood-finance joint_products --cost 120000 --products 'Petrol=2000=40=55=20000;Diesel=3000=30=38=24000' --by net
```

```
A common cost of 120000 for 2 products

Products

  product  quantity  share of the common cost  further costs         cost  for one        sales     profit  margin in percent
  Petrol      2,000                 60,000.00      20,000.00    80,000.00  40.0000  1,10,000.00  30,000.00              27.27
  Diesel      3,000                 60,000.00      24,000.00    84,000.00  28.0000  1,14,000.00  30,000.00              26.32

  total                           1,20,000.00      44,000.00  1,64,000.00           2,24,000.00  60,000.00              26.79

A common cost of 1,20,000 for 2 products

  weight of Petrol       2,000 x 55 - 20,000          = 90,000
  weight of Diesel       3,000 x 38 - 24,000          = 90,000
  share of Petrol        1,20,000 x 90,000 / 1,80,000 = 60,000
                         rounded so that all shares add up
  share of Diesel        1,20,000 x 90,000 / 1,80,000 = 60,000
                         rounded so that all shares add up
  cost of all products   1,20,000 + 44,000            = 1,64,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#joint_products?cost=120000&products=Petrol%3D2000%3D40%3D55%3D20000%3BDiesel%3D3000%3D30%3D38%3D24000&by=net)

## by_product

**What does my main product cost when a side product brings in some money?** It gives the cost of the main product, rounded. Steps: "value of the side product" = by_quantity x by_price - by_costs, rounded; "cost of the main product" = cost - that value with cost, or cost itself with income; "cost of one" = cost of the main product / quantity, not rounded. Only with sold and price: "sales" = sold x price, rounded; "cost of what was sold" = cost of the main product x sold / quantity, rounded; "other income" = the value of the side product, only with income; "profit" = sales - cost of what was sold + other income. The table "Main product" has these lines with the columns line and amount, without cost of one.

| Input | |
|---|---|
| `cost` | The cost of the whole process, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `quantity` | How much of the main product came out, above 0, with 10 decimals at most and not above 10000000000 |
| `by_quantity` | How much of the side product came out, 0 or more, with 10 decimals at most and not above 10000000000 |
| `by_price` | What one unit of the side product brings, 0 or more |
| `by` | What happens with its value. `cost` (it is taken off the cost of the main product, as in IAS 2, paragraph 14), `income` (it is other income, and the main product bears the whole cost) |
| `by_costs` | The costs of finishing and selling all of the side product, 0 or more. Left out: `0` |
| `sold` | How much of the main product was sold, from 0 to quantity, for the profit; give price with it. May be left out |
| `price` | What one unit of the main product brings, 0 or more. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance by_product --cost 200000 --quantity 10000 --by_quantity 500 --by_price 24 --by_costs 2000 --by cost --sold 8000 --price 25
```

```
A main product and a side product

Main product

  line                            amount
  value of the side product    10,000.00
  cost of the main product   1,90,000.00
  sales                      2,00,000.00
  cost of what was sold      1,52,000.00
  profit                       48,000.00

A main product and a side product

  value of the side product   500 x 24 - 2,000          = 10,000.00
  cost of the main product    2,00,000 - 10,000         = 1,90,000.00
  cost of one                 1,90,000 / 10,000         = 19
  sales                       8,000 x 25                = 2,00,000.00
  cost of what was sold       1,90,000 x 8,000 / 10,000 = 1,52,000.00
  profit                      2,00,000 - 1,52,000       = 48,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#by_product?cost=200000&quantity=10000&by_quantity=500&by_price=24&by=cost&by_costs=2000&sold=8000&price=25)

## service_cost

**What does one unit of a service cost, such as a tonne carried for one kilometre?** It gives the cost of one unit of service, not rounded (15 decimals, or 16 digits that count below 1): all costs / units of service. absolute: units = load x distance x times of every row, added. commercial: units = average load x all distance, where the average load = all (load x times) / all times, and all distance = all (distance x times). Steps: "fixed costs", "upkeep", "running costs" (the sums of their lines), "all costs", "units of service", "profit" = all costs x profit / 100 when it is on cost, or all costs x profit / (100 - profit) when it is on price, rounded; "to charge" = all costs + profit; "price of one" = to charge / units, not rounded; "cost of one" comes last. The table "Service" has the columns line, amount and for one (not rounded): all lines, the three sums, all costs, and with a profit also profit and to charge.

| Input | |
|---|---|
| `costs` | The costs of the period; 1000 at most |
| in each row: `name` | What it is |
| in each row: `group` | What kind it is. `fixed` (it comes in any case, such as tax, insurance and the pay of a driver by the month), `upkeep` (repairs, tyres, service), `running` (it follows the use, such as fuel) |
| in each row: `amount` | The amount, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `trips` | The service of the period; 1000 at most. Empty trips have the load 0. For a hospital: beds in use and days; for a canteen: meals and 1 |
| in each row: `load` | How much or how many, such as tonnes or passengers, 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `distance` | How far or how long, such as kilometres or days, 0 or more, with 10 decimals at most and not above 10000000000 |
| in each row: `times` | How often, above 0, with 10 decimals at most and not above 10000000000. Left out: `1` |
| `units` | How the units are counted. `absolute` (load x distance for every trip by itself), `commercial` (the average load x the whole distance) |
| `profit` | The profit in percent, from 0 to 10000, and below 100 when it is on the price. Left out: `0` |
| `profit_on` | What the profit in percent is counted on. `cost` (on the whole cost), `price` (on the price, so that the cost is the rest); left out: `cost` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance service_cost --costs 'Driver=fixed=30000;Insurance=fixed=6000;Repairs=upkeep=9000;Diesel=running=45000' --trips '8=120=25;6=120=25' --units absolute --profit 25 --profit_on price
```

```
Cost of a service

Service

  line                amount  for one
  Driver           30,000.00   0.7143
  Insurance         6,000.00   0.1429
  Repairs           9,000.00   0.2143
  Diesel           45,000.00   1.0714
  fixed costs      36,000.00   0.8571
  upkeep            9,000.00   0.2143
  running costs    45,000.00   1.0714
  all costs        90,000.00   2.1429
  profit           30,000.00   0.7143
  to charge      1,20,000.00   2.8571

Cost of a service

  fixed costs        30,000 + 6,000              = 36,000
  upkeep             9,000                       = 9,000
  running costs      45,000                      = 45,000
  all costs          36,000 + 9,000 + 45,000     = 90,000
  units of service   8 x 120 x 25 + 6 x 120 x 25 = 42,000
  profit             90,000 x 25 / (100 - 25)    = 30,000.00
                     25% of the price is 25 for every 75 of cost
  to charge          90,000 + 30,000             = 1,20,000
  price of one       1,20,000 / 42,000           = 2.857142857143
  cost of one        90,000 / 42,000             = 2.142857142857
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#service_cost?costs=Driver%3Dfixed%3D30000%3BInsurance%3Dfixed%3D6000%3BRepairs%3Dupkeep%3D9000%3BDiesel%3Drunning%3D45000&trips=8%3D120%3D25%3B6%3D120%3D25&units=absolute&profit=25&profit_on=price)

## cost_reconciliation

**Why do my cost books and my financial books show different profits?** It gives the profit by the other books. From the cost books to the financial books, each line changes the profit by: cost_books - financial_books for an expense and for opening stock; financial_books - cost_books for income and for closing stock. From the financial books to the cost books the signs are the other way round. The table "Reconciliation" has the columns line, in the cost books, in the financial books and change: the first row is the profit that is given, then all lines, and the last row is the other profit, both in the column change. Steps: "what makes it higher", "what makes it lower" (below 0), "profit by the financial books" or "profit by the cost books". With other there is also "not explained" = other - the profit that was found; the value stays the profit that was found. Nothing is rounded.

| Input | |
|---|---|
| `profit` | The profit that you start from; below 0 for a loss |
| `from` | Whose profit it is. `cost` (of the cost books), `financial` (of the financial books) |
| `lines` | Everything that the two books show differently; what stands only in one of them has 0 in the other. 1000 at most |
| in each row: `name` | What it is, such as depreciation |
| in each row: `kind` | What it is for the profit. `expense` (a cost, a loss or an overhead), `income` (income such as interest or dividends), `opening` (stock at the start), `closing` (stock at the end) |
| in each row: `cost_books` | The amount in the cost books. Left out: `0` |
| in each row: `financial_books` | The amount in the financial books. Left out: `0` |
| `other` | The profit by the other books, when you know it. May be left out |

```sh
blood-finance cost_reconciliation --profit 172400 --from cost --lines 'Works overhead=expense=31200=28080;Loss on a sale=expense=0=5700;Dividends=income=0=3200;Closing stock=closing=14000=12500'
```

```
From the profit of the cost books to that of the financial books

Reconciliation

  line                           in the cost books  in the financial books    change
  profit by the cost books                                                  1,72,400
  Works overhead                            31,200                  28,080     3,120
  Loss on a sale                                 0                   5,700    -5,700
  Dividends                                      0                   3,200     3,200
  Closing stock                             14,000                  12,500    -1,500

  profit by the financial books                                             1,71,520

From the profit of the cost books to that of the financial books

  what makes it higher            3,120 + 3,200            = 6,320
  what makes it lower             -5,700 - 1,500           = -7,200
  profit by the financial books   1,72,400 + 6,320 - 7,200 = 1,71,520
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cost_reconciliation?profit=172400&from=cost&lines=Works%20overhead%3Dexpense%3D31200%3D28080%3BLoss%20on%20a%20sale%3Dexpense%3D0%3D5700%3BDividends%3Dincome%3D0%3D3200%3BClosing%20stock%3Dclosing%3D14000%3D12500)

## backflush

**How do I find costs backwards from what was finished (backflush costing)?** It gives the cost of sales at standard cost, rounded: sold x (material_one + conversion_one). The table "Balances" has the columns line and amount with the rows material and work in progress, finished goods, cost of sales, and conversion not charged (real conversion costs - those that were charged; below 0 when too much was charged). The table "Entries" has the columns when, debit, credit and amount. bought-finished-sold: material and work in progress = bought - finished x material_one; finished goods = (finished - sold) x (material_one + conversion_one); charged conversion = finished x conversion_one. bought-sold: everything that is not sold stays in material and work in progress at its material cost, bought - sold x material_one; finished goods = 0; charged conversion = sold x conversion_one. finished-sold: material is only written down when goods are finished, so material and work in progress = 0; the rest as with bought-finished-sold. All amounts are rounded each by itself. There is no stock at the start.

| Input | |
|---|---|
| `bought` | The material that was bought, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `conversion` | The real wages and overheads, 0 or more, with 10 decimals at most and not above 1000000000000000 |
| `finished` | The units that were finished, 0 or more, with 10 decimals at most and not above 10000000000 |
| `sold` | The units that were sold, from 0 to finished |
| `material_one` | The standard cost of the material in one unit, 0 or more, with 10 decimals at most and not above 10000000000 |
| `conversion_one` | The standard cost of wages and overheads for one unit, 0 or more, with 10 decimals at most and not above 10000000000 |
| `points` | When something is written in the books. `bought-finished-sold` (at all three moments), `bought-sold` (when material is bought and when goods are sold), `finished-sold` (when goods are finished and when they are sold) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance backflush --bought 520000 --conversion 310000 --finished 10000 --sold 9500 --material_one 50 --conversion_one 30 --points bought-finished-sold
```

```
Costs found backwards

Balances

  line                                amount
  material and work in progress    20,000.00
  finished goods                   40,000.00
  cost of sales                  7,60,000.00
  conversion not charged           10,000.00

Entries

  when      debit                          credit                              amount
  bought    material and work in progress  suppliers                      5,20,000.00
  worked    conversion costs               wages and suppliers            3,10,000.00
  finished  finished goods                 material and work in progress  5,00,000.00
  finished  finished goods                 conversion charged             3,00,000.00
  sold      cost of sales                  finished goods                 7,60,000.00

Costs found backwards

  material and work in progress   5,20,000 - 10,000 x 50 = 20,000.00
  finished goods                  (10,000 - 9,500) x 80  = 40,000.00
  conversion not charged          3,10,000 - 10,000 x 30 = 10,000.00
                                  it usually goes to the cost of sales at the end of the year
  cost of sales                   9,500 x 80             = 7,60,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#backflush?bought=520000&conversion=310000&finished=10000&sold=9500&material_one=50&conversion_one=30&points=bought-finished-sold)
