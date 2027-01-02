# Stock of goods

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## stock_fifo

**What is my stock worth when the oldest goods go out first (FIFO)?** It gives the value of the goods that are left. The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out), quantity left and value left. The table "Totals" has the rows came in, went out and left, with the columns quantity and cost. The table "Left" has the goods that are left by the day on which they came, with the columns date, quantity, price and value. The working has "came in", "left" and "cost of sales". Inside nothing is rounded. What came in and what is left are rounded at the end, and the cost of what went out is the one less the other, so that they add up; the cells of the table Moves are rounded each by itself. When more goes out than is there, it is refused; stock_short shows such days. Also known as `fifo`.

| Input | |
|---|---|
| `moves` | What came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `date` | The day; never before the day of the row above it |
| in each row: `kind` | What happens. `in` (goods come in), `out` (goods go out) |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | For in: what one of them cost, 0 or more. For out it is not needed and not used. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_fifo --moves '2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=150;2026-04-20=in=100=13;2026-04-28=out=120'
```

```
Stock, first in, first out

Moves

  date        kind  quantity  price      cost  quantity left  value left
  2026-04-01  in         100     10  1,000.00            100    1,000.00
  2026-04-10  in         200     12  2,400.00            300    3,400.00
  2026-04-15  out        150         1,600.00            150    1,800.00
  2026-04-20  in         100     13  1,300.00            250    3,100.00
  2026-04-28  out        120         1,440.00            130    1,660.00

Left

  date        quantity  price     value
  2026-04-10        30     12    360.00
  2026-04-20       100     13  1,300.00

Totals

  what      quantity      cost
  came in        400  4,700.00
  went out       270  3,040.00
  left           130  1,660.00

Stock, first in, first out

  came in         100 x 10 + 200 x 12 + 100 x 13 = 4,700.00
  left            30 x 12 + 100 x 13             = 1,660.00
  cost of sales   4,700.00 - 1,660.00            = 3,040.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_fifo?moves=2026-04-01%3Din%3D100%3D10%3B2026-04-10%3Din%3D200%3D12%3B2026-04-15%3Dout%3D150%3B2026-04-20%3Din%3D100%3D13%3B2026-04-28%3Dout%3D120)

## stock_average

**What is my stock worth at its weighted average cost?** It gives the value of the goods that are left: quantity left x average cost. With moving, the average is worked out again whenever goods come in: (value left + cost of the new ones) / (quantity left + new quantity). With period there is one average: the cost of all that came in / its quantity, and it is used for everything that went out, also before the last goods came; value left in the table Moves is then the quantity left x this average of the whole period, in every row. The average itself is not rounded. The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out), quantity left and value left. The table "Totals" has the rows came in, went out and left, with the columns quantity and cost. The working has "came in", "average cost" (of the goods left; the last one when nothing is left), "left" and "cost of sales". Inside nothing is rounded. What came in and what is left are rounded at the end, and the cost of what went out is the one less the other, so that they add up; the cells of the table Moves are rounded each by itself. When more goes out than is there, it is refused; stock_short shows such days, with period too.

| Input | |
|---|---|
| `moves` | What came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `date` | The day; never before the day of the row above it |
| in each row: `kind` | What happens. `in` (goods come in), `out` (goods go out) |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | For in: what one of them cost, 0 or more. For out it is not needed and not used. May be left out |
| `when` | How often the cost is worked out. `moving` (at every move (perpetual)), `period` (once for the whole time, as if everything that came in had been there before anything went out (periodic)) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_average --moves '2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=150;2026-04-20=in=100=13;2026-04-28=out=120' --when moving
```

```
Stock at its moving average cost

Moves

  date        kind  quantity  price      cost  quantity left  value left
  2026-04-01  in         100     10  1,000.00            100    1,000.00
  2026-04-10  in         200     12  2,400.00            300    3,400.00
  2026-04-15  out        150         1,700.00            150    1,700.00
  2026-04-20  in         100     13  1,300.00            250    3,000.00
  2026-04-28  out        120         1,440.00            130    1,560.00

Totals

  what      quantity      cost
  came in        400  4,700.00
  went out       270  3,140.00
  left           130  1,560.00

Stock at its moving average cost

  came in         100 x 10 + 200 x 12 + 100 x 13 = 4,700.00
  average cost    3,000 / 250                    = 12
  left            130 x 12                       = 1,560.00
  cost of sales   4,700.00 - 1,560.00            = 3,140.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_average?moves=2026-04-01%3Din%3D100%3D10%3B2026-04-10%3Din%3D200%3D12%3B2026-04-15%3Dout%3D150%3B2026-04-20%3Din%3D100%3D13%3B2026-04-28%3Dout%3D120&when=moving)

## stock_lifo

**What is my stock worth when the newest goods go out first (LIFO)?** It gives the value of the goods that are left. With moving, each sale takes the newest goods that are there on its day. With period, the goods left are the oldest ones of all that came in, whenever they were sold; then a single sale has no cost of its own, and the cells cost of goods that went out and value left are empty in the table Moves. The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out), quantity left and value left. The table "Totals" has the rows came in, went out and left, with the columns quantity and cost. The table "Left" has the goods that are left, with the columns date, quantity, price and value. The working has "came in", "left" and "cost of sales". Inside nothing is rounded. What came in and what is left are rounded at the end, and the cost of what went out is the one less the other, so that they add up; the cells of the table Moves are rounded each by itself. When more goes out than is there, it is refused; stock_short shows such days, with period too. IAS 2 does not allow LIFO; the United States do. Also known as `lifo`.

| Input | |
|---|---|
| `moves` | What came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `date` | The day; never before the day of the row above it |
| in each row: `kind` | What happens. `in` (goods come in), `out` (goods go out) |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | For in: what one of them cost, 0 or more. For out it is not needed and not used. May be left out |
| `when` | How often the cost is worked out. `moving` (at every move (perpetual)), `period` (once for the whole time, as if everything that came in had been there before anything went out (periodic)) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_lifo --moves '2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=150;2026-04-20=in=100=13;2026-04-28=out=120' --when moving
```

```
Stock, last in, first out

Moves

  date        kind  quantity  price      cost  quantity left  value left
  2026-04-01  in         100     10  1,000.00            100    1,000.00
  2026-04-10  in         200     12  2,400.00            300    3,400.00
  2026-04-15  out        150         1,800.00            150    1,600.00
  2026-04-20  in         100     13  1,300.00            250    2,900.00
  2026-04-28  out        120         1,540.00            130    1,360.00

Left

  date        quantity  price     value
  2026-04-01       100     10  1,000.00
  2026-04-10        30     12    360.00

Totals

  what      quantity      cost
  came in        400  4,700.00
  went out       270  3,340.00
  left           130  1,360.00

Stock, last in, first out

  came in         100 x 10 + 200 x 12 + 100 x 13 = 4,700.00
  left            100 x 10 + 30 x 12             = 1,360.00
  cost of sales   4,700.00 - 1,360.00            = 3,340.00
                  IAS 2 does not allow this method
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_lifo?moves=2026-04-01%3Din%3D100%3D10%3B2026-04-10%3Din%3D200%3D12%3B2026-04-15%3Dout%3D150%3B2026-04-20%3Din%3D100%3D13%3B2026-04-28%3Dout%3D120&when=moving)

## lifo_reserve

**How do LIFO numbers become FIFO numbers (LIFO reserve)?** It gives the LIFO reserve at the end: stock by FIFO less stock by LIFO. The working also has "change of the reserve" (reserve - before), "cost of sales by FIFO" (cost - change of the reserve), "tax on the reserve" (reserve x percent / 100, rounded) and "equity by FIFO is higher by" (reserve - that tax). The table "LIFO and FIFO" has the rows stock and cost of sales, with the columns LIFO, FIFO and difference. Only the tax is rounded.

| Input | |
|---|---|
| `lifo` | The stock at the end by LIFO, 0 or more; all amounts have 10 decimals at most and are not above 1000000000000000 |
| `fifo` | The same stock by FIFO, or at today's cost, 0 or more |
| `before` | The LIFO reserve at the start of the year. Left out: `0` |
| `cost` | The cost of sales of the year by LIFO. Left out: `0` |
| `percent` | The income tax in percent, from 0 to 100. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance lifo_reserve --lifo 80000 --fifo 95000 --before 11000 --cost 400000 --percent 25
```

```
LIFO reserve

LIFO and FIFO

  what               LIFO      FIFO  difference
  stock            80,000    95,000      15,000
  cost of sales  4,00,000  3,96,000      -4,000

LIFO reserve

  reserve                       95,000 - 80,000   = 15,000
  change of the reserve         15,000 - 11,000   = 4,000
  cost of sales by FIFO         4,00,000 - 4,000  = 3,96,000
  tax on the reserve            15,000 x 25 / 100 = 3,750.00
                                rounded to 2 places, half up
  equity by FIFO is higher by   15,000 - 3,750    = 11,250
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#lifo_reserve?lifo=80000&fifo=95000&before=11000&cost=400000&percent=25)

## stock_by_item

**What is my stock worth when each thing has its own cost (cars, jewels, houses)?** It gives the cost of the things that are not sold. The table "Items" has the columns item, cost, sold for, profit and left (the cost of a thing that is not sold; the other cells are empty then), and a last row total. The working has "left", "cost of sales", "sales" and "profit". These are sums only, and nothing is rounded.

| Input | |
|---|---|
| `items` | The things; 1000 at most, and amounts have 10 decimals at most and are not above 1000000000000000 |
| in each row: `name` | What it is, such as the number of a car; each name once |
| in each row: `cost` | What it cost, 0 or more |
| in each row: `sold_for` | What it was sold for, 0 or more; leave it out when it is not sold. May be left out |

```sh
blood-finance stock_by_item --items 'Ring A=12000=15000;Ring B=18000;Ring C=9000=10500;Ring D=25000'
```

```
Stock, each thing by itself

Items

  item      cost  sold for  profit    left
  Ring A  12,000    15,000   3,000
  Ring B  18,000                    18,000
  Ring C   9,000    10,500   1,500
  Ring D  25,000                    25,000

  total   64,000    25,500   4,500  43,000

Stock, each thing by itself

  sales           15,000 + 10,500 = 25,500
  cost of sales   12,000 + 9,000  = 21,000
  profit          25,500 - 21,000 = 4,500
  left            18,000 + 25,000 = 43,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_by_item?items=Ring%20A%3D12000%3D15000%3BRing%20B%3D18000%3BRing%20C%3D9000%3D10500%3BRing%20D%3D25000)

## stock_retail

**What did the stock of a shop cost, when only its sale prices are known (retail method)?** It gives the stock at the end at cost, rounded. First at sale prices: opening_retail + retail + markups - markdowns - sales, which must not be below 0. Then times the share of cost, which is not rounded. average: (opening_cost + cost) / (opening_retail + retail + markups - markdowns). conventional: the same without taking off the markdowns, which comes near to the lower of cost and sale value. fifo: cost / (retail + markups - markdowns), so that the stock at the end is from this year; what is more than that at sale prices is from the opening stock, at opening_cost / opening_retail. When nothing was bought (cost and retail are 0), all goods are from the opening stock, and fifo gives the same as average. The table "Stock" has the columns what and amount, and the rows stock at sale prices, stock at cost and cost of sales. The working has "stock at sale prices", "share of cost" in percent, "stock at cost" and "cost of sales" (opening_cost + cost - the rounded stock).

| Input | |
|---|---|
| `cost` | What the goods bought cost, with freight and without returns, 0 or more |
| `retail` | The same goods at their first sale prices, 0 or more |
| `sales` | The sales, without returns, and with goods stolen or broken at sale prices; 0 or more |
| `by` | Which share of cost counts. `average` (all goods, after markdowns), `conventional` (all goods, before markdowns), `fifo` (only the goods bought this year) |
| `opening_cost` | The stock at the start, at cost. Left out: `0` |
| `opening_retail` | The stock at the start, at sale prices. Left out: `0` |
| `markups` | By how much sale prices were raised later, less raises that were taken back; 0 or more. Left out: `0` |
| `markdowns` | By how much sale prices were lowered, less what was taken back; 0 or more. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_retail --cost 64000 --retail 100000 --sales 92000 --opening_cost 14000 --opening_retail 20000 --markups 5000 --markdowns 3000 --by conventional
```

```
Stock by the retail method

Stock

  what                     amount
  stock at sale prices     30,000
  stock at cost         18,720.00
  cost of sales            59,280

Stock by the retail method

  stock at sale prices   20,000 + 1,00,000 + 5,000 - 3,000 - 92,000 = 30,000
  share of cost          78,000 / 1,25,000 x 100                    = 62.4%
                         all goods, without taking off the markdowns; so lowered prices make the stock worth less
  stock at cost          30,000 x 78,000 / 1,25,000                 = 18,720.00
  cost of sales          78,000 - 18,720.00                         = 59,280
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_retail?cost=64000&retail=100000&sales=92000&opening_cost=14000&opening_retail=20000&markups=5000&markdowns=3000&by=conventional)

## stock_lower_value

**Must my stock be written down, because it will bring less than it cost (lower of cost and net realisable value)?** It gives the value of the stock after the write-down (IAS 2). What one piece will bring is price - selling; when that is below 0 it counts as 0. For each item, quantity x cost and quantity x what one piece will bring are rounded. Then the smaller one of the two counts: for each item, or for the sums of each group, or for the sums of all. The table "Stock" has the columns item (or the name of the group, or all stock), cost, will bring, value and write-down, and a last row total. The working has "cost", "write-down" and "value".

| Input | |
|---|---|
| `items` | The goods; 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `name` | What it is |
| in each row: `quantity` | How many, 0 or more |
| in each row: `cost` | What one piece cost, 0 or more |
| in each row: `price` | The usual sale price of one piece, 0 or more |
| in each row: `selling` | What it costs to finish and to sell one piece, 0 or more. Left out: `0` |
| in each row: `group` | The group of goods, needed with by=group; groups come in the order in which they first appear. May be left out |
| `by` | What is compared. `item` (every item by itself, the rule of IAS 2), `group` (groups of goods of the same kind, which IAS 2 allows when items cannot be looked at one by one), `all` (everything together, which IAS 2 does not allow); left out: `item` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_lower_value --items 'Lamps=100=50=60=5;Chairs=40=120=110=10;Tables=10=300=290=0'
```

```
Stock at cost or at what it will bring, whichever is lower

Stock

  item         cost  will bring      value  write-down
  Lamps    5,000.00    5,500.00   5,000.00        0.00
  Chairs   4,800.00    4,000.00   4,000.00      800.00
  Tables   3,000.00    2,900.00   2,900.00      100.00

  total   12,800.00   12,400.00  11,900.00      900.00

Stock at cost or at what it will bring, whichever is lower

  Lamps        the smaller one of 5,000.00 and 5,500.00 = 5,000.00
  Chairs       the smaller one of 4,800.00 and 4,000.00 = 4,000.00
  Tables       the smaller one of 3,000.00 and 2,900.00 = 2,900.00
  cost         5,000 + 4,800 + 3,000                    = 12,800.00
  write-down   12,800.00 - 11,900.00                    = 900.00
  value        12,800.00 - 900.00                       = 11,900.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_lower_value?items=Lamps%3D100%3D50%3D60%3D5%3BChairs%3D40%3D120%3D110%3D10%3BTables%3D10%3D300%3D290%3D0)

## stock_method_effect

**How do profit and ratios change with the method for stock: FIFO, average or LIFO?** It gives the profit after tax by FIFO less the profit after tax by LIFO. The table "Methods" has the rows FIFO, average and LIFO, and the columns stock left, cost of sales, gross profit (sales - cost of sales), gross margin in percent, tax, profit after tax, stock turned over (cost of sales / stock left) and current ratio ((other_assets + stock left) / liabilities). Stock left and cost of sales are as in stock_fifo, stock_average and stock_lifo with the same when. Tax is percent of gross profit - expenses, rounded, and 0 for a loss. Margin and ratios have 15 decimals in the data; a cell is empty when it would be a division by 0 or when its inputs are not given. When more goes out than is there, it is refused; stock_short shows such days.

| Input | |
|---|---|
| `moves` | What came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `date` | The day; never before the day of the row above it |
| in each row: `kind` | What happens. `in` (goods come in), `out` (goods go out) |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | For in: what one of them cost, 0 or more. For out it is not needed and not used. May be left out |
| `sales` | What all goods that went out were sold for, 0 or more |
| `when` | How often the cost is worked out. `moving` (at every move (perpetual)), `period` (once for the whole time, as if everything that came in had been there before anything went out (periodic)) |
| `expenses` | All other expenses. Left out: `0` |
| `percent` | The income tax in percent, from 0 to 100. Left out: `0` |
| `other_assets` | Current assets without the stock, for the current ratio. May be left out |
| `liabilities` | Current liabilities above 0, for the current ratio. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_method_effect --moves '2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=150;2026-04-20=in=100=13;2026-04-28=out=120' --sales 5400 --when moving --expenses 800 --percent 25 --other_assets 2000 --liabilities 1500
```

```
The method for stock and the profit

Methods

  method   stock left  cost of sales  gross profit  gross margin in percent     tax  profit after tax  stock turned over  current ratio
  FIFO       1,660.00       3,040.00      2,360.00                    43.70  390.00          1,170.00             1.8313         2.4400
  average    1,560.00       3,140.00      2,260.00                    41.85  365.00          1,095.00             2.0128         2.3733
  LIFO       1,360.00       3,340.00      2,060.00                    38.15  315.00            945.00             2.4559         2.2400

The method for stock and the profit

  cost of sales, FIFO          4,700.00 - 1,660.00 = 3,040.00
  profit before tax, FIFO      5,400 - 3,040 - 800 = 1,560
  tax, FIFO                    1,560 x 25 / 100    = 390.00
                               rounded to 2 places, half up
  profit after tax, FIFO       1,560 - 390         = 1,170
  cost of sales, average       4,700.00 - 1,560.00 = 3,140.00
  profit before tax, average   5,400 - 3,140 - 800 = 1,460
  tax, average                 1,460 x 25 / 100    = 365.00
                               rounded to 2 places, half up
  profit after tax, average    1,460 - 365         = 1,095
  cost of sales, LIFO          4,700.00 - 1,360.00 = 3,340.00
  profit before tax, LIFO      5,400 - 3,340 - 800 = 1,260
  tax, LIFO                    1,260 x 25 / 100    = 315.00
                               rounded to 2 places, half up
  profit after tax, LIFO       1,260 - 315         = 945
  FIFO less LIFO               1,170 - 945         = 225
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_method_effect?moves=2026-04-01%3Din%3D100%3D10%3B2026-04-10%3Din%3D200%3D12%3B2026-04-15%3Dout%3D150%3B2026-04-20%3Din%3D100%3D13%3B2026-04-28%3Dout%3D120&sales=5400&when=moving&expenses=800&percent=25&other_assets=2000&liabilities=1500)

## stock_count

**How far is the stock that was counted from the stock in the books?** It gives the value of the differences, where less than in the books is below 0. For each item it is (counted - books) x cost, rounded. The table "Count" has the columns item, books, counted, difference, cost and value, and a last row total with the value. The working has "too much" (the values above 0 added), "missing" (those below 0 added), "difference" (both together), "books" (books x cost, rounded for each item and added) and "items that fit", the percentage of items without a difference, with 15 decimals.

| Input | |
|---|---|
| `items` | The goods; 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `name` | What it is |
| in each row: `books` | The quantity in the books, 0 or more |
| in each row: `counted` | The quantity counted, 0 or more |
| in each row: `cost` | The cost of one piece, 0 or more |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_count --items 'Nails=1200=1150=0.5;Hammers=40=40=250;Saws=25=27=400'
```

```
Count of the stock against the books

Count

  item     books  counted  difference  cost   value
  Nails    1,200    1,150         -50   0.5  -25.00
  Hammers     40       40           0   250    0.00
  Saws        25       27           2   400  800.00

  total                                      775.00

Count of the stock against the books

  books            600 + 10,000 + 10,000 = 20,600.00
                   the quantity in the books x cost, rounded for each item
  items that fit   1 / 3 x 100           = 33.333333%
  too much         800                   = 800
  missing          -25                   = -25
  difference       800 + (-25)           = 775.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_count?items=Nails%3D1200%3D1150%3D0.5%3BHammers%3D40%3D40%3D250%3BSaws%3D25%3D27%3D400)

## stock_summary

**What was there at the start, what came in, what went out and what is left, for each product?** It gives the value of everything that is left at the end of the last day. The table "Summary" has one row for each product, in the order in which they first appear, and a last row total with the values. Its columns are item, opening quantity, opening value, in quantity, in value, out quantity, out value, closing quantity and closing value. Moves before from make the opening stock, moves from from to to (both days count) are in and out, and later moves are left out. Opening, in and closing values are rounded for each product, and out value is opening + in - closing. When more goes out than is there, it is refused; stock_short shows such days.

| Input | |
|---|---|
| `moves` | What came in and went out; for each product in the order of time. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `item` | The product |
| in each row: `date` | The day; never before the last day of the same product |
| in each row: `kind` | What happens. `in` (goods come in), `out` (goods go out) |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | For in: what one of them cost, 0 or more. For out it is not needed and not used. May be left out |
| `from` | The first day |
| `to` | The last day |
| `by` | Which goods go out first. `fifo` (the oldest ones), `average` (all at their average cost, worked out again whenever goods come in), `lifo` (the newest ones; IAS 2 does not allow it, the United States do) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_summary --moves 'Pens=2026-03-20=in=100=5;Pens=2026-04-05=in=200=6;Pens=2026-04-20=out=150;Books=2026-04-02=in=40=80;Books=2026-04-25=out=15' --from 2026-04-01 --to 2026-04-30 --by fifo
```

```
Stock from 2026-04-01 to 2026-04-30

Summary

  item   opening quantity  opening value  in quantity  in value  out quantity  out value  closing quantity  closing value
  Pens                100         500.00          200  1,200.00           150     800.00               150         900.00
  Books                 0           0.00           40  3,200.00            15   1,200.00                25       2,000.00

  total                           500.00               4,400.00                 2,000.00                         2,900.00

Stock from 2026-04-01 to 2026-04-30

  Pens    500.00 + 1,200.00 - 800.00 = 900.00
          at the start, in, and out at cost
  Books   0.00 + 3,200.00 - 1,200.00 = 2,000.00
          at the start, in, and out at cost
  left    900 + 2,000                = 2,900.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_summary?moves=Pens%3D2026-03-20%3Din%3D100%3D5%3BPens%3D2026-04-05%3Din%3D200%3D6%3BPens%3D2026-04-20%3Dout%3D150%3BBooks%3D2026-04-02%3Din%3D40%3D80%3BBooks%3D2026-04-25%3Dout%3D15&from=2026-04-01&to=2026-04-30&by=fifo)

## landed_cost

**What do goods really cost when freight, duty and insurance are shared out (landed cost)?** It gives the cost of all goods with everything: all amounts + all costs. Each cost is shared out by itself, in the ratio of value, weight or quantity, so that its rounded shares add up to it exactly: each share is cut off at places, and the units left over go to the items that lost most by the cut, the first one in the list when they are equal. The table "Landed cost" has the columns item, quantity, amount, one column for each cost with its name, landed cost, and for one (landed cost / quantity, not rounded, with 15 decimals in the data), and a last row total.

| Input | |
|---|---|
| `items` | The goods of the delivery; 500 at most. Quantities and weights have 10 decimals at most and are not above 10000000000, and amounts are not above 1000000000000000 |
| in each row: `name` | What it is |
| in each row: `quantity` | How many, above 0 |
| in each row: `amount` | What all of them cost on the bill, 0 or more, with no more decimals than places |
| in each row: `weight` | The weight of all of them together, 0 or more; needed when a cost goes by weight. May be left out |
| `costs` | The costs of the whole delivery; 20 at most |
| in each row: `name` | What it is, such as freight; each name once |
| in each row: `amount` | The amount, 0 or more, with no more decimals than places |
| in each row: `by` | How it is shared out. `value` (in the ratio of the amounts, as duty and insurance often are), `weight` (in the ratio of the weights, as freight often is), `quantity` (in the ratio of the quantities) |
| `places` | The decimals of money, from 0 to 10. Left out: `2` |

```sh
blood-finance landed_cost --items 'Lamps=100=50000=200;Chairs=50=30000=600' --costs 'Freight=8000=weight;Duty=8800=value;Handling=1000=quantity'
```

```
Landed cost

Landed cost

  item    quantity     amount   Freight      Duty  Handling  landed cost   for one
  Lamps        100  50,000.00  2,000.00  5,500.00    666.67    58,166.67  581.6667
  Chairs        50  30,000.00  6,000.00  3,300.00    333.33    39,633.33  792.6666

  total             80,000.00  8,000.00  8,800.00  1,000.00    97,800.00

Landed cost

  Lamps         50,000 + 2,000 + 5,500 + 666.67 = 58,166.67
                581.6667 for one
  Chairs        30,000 + 6,000 + 3,300 + 333.33 = 39,633.33
                792.6666 for one
  goods         50,000 + 30,000                 = 80,000
  landed cost   80,000 + 8,000 + 8,800 + 1,000  = 97,800
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#landed_cost?items=Lamps%3D100%3D50000%3D200%3BChairs%3D50%3D30000%3D600&costs=Freight%3D8000%3Dweight%3BDuty%3D8800%3Dvalue%3BHandling%3D1000%3Dquantity)

## stock_ledger

**How much of each product is in which place and in which batch, and what is it worth?** It gives the value of everything that is left. Goods that go out or are moved are the oldest ones of the product in that place, by the day on which they first came in (the row that stands first when the days are equal); with a batch, the oldest ones of that batch. fifo: each piece keeps the price that it came in with. average: all pieces of a product in a place have one average cost, without regard to batches, and it is worked out again whenever goods come in there, also from another place; it is not rounded. Moved goods take their cost and their first day with them. Four tables. "Moves" has the columns date, kind, item, place, to, batch, quantity, cost and left in place (the quantity of the product in the place, after the move; its cells are rounded each by itself). "Places" has item, place, quantity and value. "Batches" has item, place, batch, quantity and value; the value of each row is rounded, and goods without a batch have an empty cell. The values of "Places" are sums of those. "Products" has item, came in, went out, quantity left and value left: came in is rounded, value left is the sum of the batches, and went out is the one less the other. Places and batches with nothing in them are left out of the tables. More goods than are in the place, or in its batch, are refused, and so is a move from a place to the same place.

| Input | |
|---|---|
| `moves` | What happened, in the order of time. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `date` | The day; never before the day of the row above it |
| in each row: `kind` | What happens. `in` (goods come in), `out` (goods go out), `move` (goods go from one place to another) |
| in each row: `item` | The product |
| in each row: `place` | The store or the shelf; for move, the one that they leave |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | For in: what one of them cost, 0 or more. For out and move it is not needed and not used. May be left out |
| in each row: `to` | Only for move: the place where they go. May be left out |
| in each row: `batch` | The batch; for out and move it can be left out, and then the oldest goods go. May be left out |
| `by` | How goods get their cost. `fifo` (the cost that they came in with, the oldest ones first), `average` (the average cost of the product in the place) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_ledger --moves '2026-04-01=in=Milk=Pune=100=40==B1;2026-04-03=in=Milk=Pune=50=44==B2;2026-04-05=move=Milk=Pune=60==Mumbai;2026-04-08=out=Milk=Pune=20===B2;2026-04-09=out=Milk=Mumbai=25' --by fifo
```

```
Stock by place and by batch

Moves

  date        kind  item  place   to      batch  quantity      cost  left in place
  2026-04-01  in    Milk  Pune            B1          100  4,000.00            100
  2026-04-03  in    Milk  Pune            B2           50  2,200.00            150
  2026-04-05  move  Milk  Pune    Mumbai               60  2,400.00             90
  2026-04-08  out   Milk  Pune            B2           20    880.00             70
  2026-04-09  out   Milk  Mumbai                       25  1,000.00             35

Places

  item  place   quantity     value
  Milk  Pune          70  2,920.00
  Milk  Mumbai        35  1,400.00

Batches

  item  place   batch  quantity     value
  Milk  Pune    B1           40  1,600.00
  Milk  Pune    B2           30  1,320.00
  Milk  Mumbai  B1           35  1,400.00

Products

  item   came in  went out  quantity left  value left
  Milk  6,200.00  1,880.00            105    4,320.00

Stock by place and by batch

  Milk   6,200.00 - 1,880.00 = 4,320.00
         what came in, less what went out at cost
  left   4,320               = 4,320.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_ledger?moves=2026-04-01%3Din%3DMilk%3DPune%3D100%3D40%3D%3DB1%3B2026-04-03%3Din%3DMilk%3DPune%3D50%3D44%3D%3DB2%3B2026-04-05%3Dmove%3DMilk%3DPune%3D60%3D%3DMumbai%3B2026-04-08%3Dout%3DMilk%3DPune%3D20%3D%3D%3DB2%3B2026-04-09%3Dout%3DMilk%3DMumbai%3D25&by=fifo)

## stock_short

**What happens when more goods go out than are there (negative stock)?** It gives the largest quantity that was missing at any time; 0 when there was always enough. The goods go out first in, first out. Goods that are not there get for the time being the price of the goods that came in last before that, or 0 when none came yet. When goods come in, they fill the gap first, the oldest gap first, and the cost is put right: quantity x (real price - price for the time being). The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out, with the price for the time being), correction (of the cost of what went out earlier) and quantity left, which is below 0 when goods are missing; its money is rounded for each cell by itself. The working has "largest gap", "quantity left", "cost of sales" (with all corrections, rounded at the end) and "value left" (rounded at the end; goods that are still missing count below 0, at their price for the time being).

| Input | |
|---|---|
| `moves` | What came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `date` | The day; never before the day of the row above it |
| in each row: `kind` | What happens. `in` (goods come in), `out` (goods go out) |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | For in: what one of them cost, 0 or more. For out it is not needed and not used. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_short --moves '2026-04-01=in=50=10;2026-04-05=out=80;2026-04-09=in=100=12;2026-04-12=out=40'
```

```
Stock with goods that are missing

Moves

  date        kind  quantity  price      cost  correction  quantity left
  2026-04-01  in          50     10    500.00                         50
  2026-04-05  out         80           800.00                        -30
  2026-04-09  in         100     12  1,200.00       60.00             70
  2026-04-12  out         40           480.00                         30

Stock with goods that are missing

  quantity left   all that came in less all that went out             = 30
  cost of sales   the cost of all that went out, with all corrections = 1,340.00
  value left      quantity left at its cost                           = 360.00
  largest gap     0 - (-30)                                           = 30
                  on 2026-04-05 the stock was -30
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_short?moves=2026-04-01%3Din%3D50%3D10%3B2026-04-05%3Dout%3D80%3B2026-04-09%3Din%3D100%3D12%3B2026-04-12%3Dout%3D40)

## stock_age

**How old is my stock?** It gives the average age of the goods left in days, weighted by quantity, with 15 decimals. The goods left are found first in, first out. The age is the number of days from the day on which they came in until on, so goods that came in on that day have age 0. The table "Age" has the columns days, quantity, value and percent (of the quantity, with 15 decimals in the data), and a last row total. With the bands 30 60 90 its rows are 0 to 30, 31 to 60, 61 to 90 and over 90. The value of each row is rounded, and the total is their sum. Moves after on are left out. When more goes out than is there, it is refused; stock_short shows such days. When nothing is left, it is refused.

| Input | |
|---|---|
| `moves` | What came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `date` | The day; never before the day of the row above it |
| in each row: `kind` | What happens. `in` (goods come in), `out` (goods go out) |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | For in: what one of them cost, 0 or more. For out it is not needed and not used. May be left out |
| `on` | The day for which the age is asked |
| `bands` | The last day of each band: whole numbers, 0 or more, each one larger than the one before; 20 at most. Left out: `30 60 90` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance stock_age --moves '2026-01-10=in=100=10;2026-02-20=in=80=11;2026-03-25=in=60=12;2026-03-28=out=70' --on 2026-04-30
```

```
Age of the stock on 2026-04-30

Age

  days      quantity     value  percent
  0 to 30          0      0.00     0.00
  31 to 60        60    720.00    35.29
  61 to 90        80    880.00    47.06
  over 90         30    300.00    17.65

  total          170  1,900.00   100.00

Age of the stock on 2026-04-30

  average age in days   (30 x 110 + 80 x 69 + 60 x 36) / 170 = 64.588235
                        each quantity times its days, divided by the whole quantity
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#stock_age?moves=2026-01-10%3Din%3D100%3D10%3B2026-02-20%3Din%3D80%3D11%3B2026-03-25%3Din%3D60%3D12%3B2026-03-28%3Dout%3D70&on=2026-04-30)

## average_prices

**At what price did I buy and sell on average?** It gives the average buying price: quantity x price of everything bought, added, / the quantity bought. The working also has "average selling price", worked out the same way, and "difference" (selling less buying), when something was sold. The table "Average prices" has the rows bought and sold, with the columns quantity, amount and average price. At least one row must be bought. The prices have 15 decimals.

| Input | |
|---|---|
| `trades` | What was bought and sold, in any order; 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `kind` | What it was. `bought` (you paid), `sold` (you were paid) |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | The price of one, 0 or more |

```sh
blood-finance average_prices --trades 'bought=100=20;bought=300=24;sold=250=30'
```

```
Average prices

Average prices

  what    quantity  amount  average price
  bought       400   9,200        23.0000
  sold         250   7,500        30.0000

Average prices

  amount bought           100 x 20 + 300 x 24 = 9,200
  average buying price    9,200 / 400         = 23
  amount sold             250 x 30            = 7,500
  average selling price   7,500 / 250         = 30
  difference              30 - 23             = 7
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#average_prices?trades=bought%3D100%3D20%3Bbought%3D300%3D24%3Bsold%3D250%3D30)

## gross_profit_by_sale

**What did I earn on each sale?** It gives the gross profit of all sales together. For each sale, quantity x price and the cost of the goods are rounded, and the profit is the one less the other; the total adds these rows up. The cost is worked out at every move. The table "Sales" has the columns date, quantity, price, sales, cost, profit and margin in percent (profit / sales x 100, with 15 decimals in the data; empty when the sales are 0), and a last row total. When more goes out than is there, it is refused; stock_short shows such days.

| Input | |
|---|---|
| `moves` | What came in and was sold, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000 |
| in each row: `date` | The day; never before the day of the row above it |
| in each row: `kind` | What happens. `in` (goods come in), `out` (goods go out) |
| in each row: `quantity` | How many, above 0 |
| in each row: `price` | For in: what one of them cost; for out: what one was sold for; 0 or more |
| `by` | Which goods go out first. `fifo` (the oldest ones), `average` (all at their average cost, worked out again whenever goods come in), `lifo` (the newest ones; IAS 2 does not allow it, the United States do) |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance gross_profit_by_sale --moves '2026-04-01=in=100=10;2026-04-10=in=200=12;2026-04-15=out=150=18;2026-04-28=out=100=19' --by fifo
```

```
Gross profit of each sale

Sales

  date        quantity  price     sales      cost    profit  margin in percent
  2026-04-15       150     18  2,700.00  1,600.00  1,100.00              40.74
  2026-04-28       100     19  1,900.00  1,200.00    700.00              36.84

  total                        4,600.00  2,800.00  1,800.00              39.13

Gross profit of each sale

  sale of 2026-04-15   2,700.00 - 1,600.00 = 1,100.00
  sale of 2026-04-28   1,900.00 - 1,200.00 = 700.00
  gross profit         4,600.00 - 2,800.00 = 1,800.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#gross_profit_by_sale?moves=2026-04-01%3Din%3D100%3D10%3B2026-04-10%3Din%3D200%3D12%3B2026-04-15%3Dout%3D150%3D18%3B2026-04-28%3Dout%3D100%3D19&by=fifo)

## actual_costing

**What did goods really cost, when the differences from the standard price are known after the month?** It gives the real cost of one piece: standard + all differences / (opening + received), with 15 decimals. All differences are opening_difference + the rows of differences. The working has "differences", "difference for one", "real cost of one", "difference for sales" (all differences x sold / (opening + received), rounded), "difference for stock" (the rest of all differences), "cost of sales" (sold x standard, rounded, + difference for sales) and "stock left" ((opening + received - sold) x standard, rounded, + difference for stock). The table "Real cost" has the rows sold, left and total, with the columns quantity, at the standard price, difference and at real cost. All goods of the month have the same real cost.

| Input | |
|---|---|
| `standard` | The standard price of one, at which the goods were booked in the month; 0 or more |
| `opening` | The quantity at the start of the month, 0 or more |
| `received` | The quantity that was bought or made, 0 or more |
| `sold` | The quantity that went out, 0 or more and not more than was there |
| `opening_difference` | The difference that the goods at the start brought with them: their real cost less their cost at the standard price. Left out: `0` |
| `differences` | What the goods of the month cost more than the standard price, in total; less is below 0. 200 at most. May be left out |
| in each row: `name` | What it is, such as price of material or wages |
| in each row: `amount` | The amount |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance actual_costing --standard 50 --opening 200 --received 800 --sold 700 --opening_difference 300 --differences 'Material=2500;Wages=-800'
```

```
Real cost after the month

Real cost

  what   quantity  at the standard price  difference  at real cost
  sold        700                 35,000       1,400        36,400
  left        300                 15,000         600        15,600

  total     1,000                 50,000       2,000        52,000

Real cost after the month

  differences                  300 + 2,500 - 800   = 2,000
  difference for one           2,000 / (200 + 800) = 2
  real cost of one             50 + 2              = 52
  difference for sales         2,000 x 700 / 1,000 = 1,400.00
  difference for stock         2,000 - 1,400       = 600
  sold at the standard price   700 x 50            = 35,000.00
  left at the standard price   300 x 50            = 15,000.00
  cost of sales                35,000 + 1,400      = 36,400
  stock left                   15,000 + 600        = 15,600
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#actual_costing?standard=50&opening=200&received=800&sold=700&opening_difference=300&differences=Material%3D2500%3BWages%3D-800)

## cost_split

**How much material, wages and other costs are in the cost of what was sold?** It gives the cost of sales: all costs x sold / (opening_quantity + added_quantity), rounded half up to places; when all costs are 0 it is 0. Goods from the start and new goods are mixed, as with a weighted average. The cost of sales is shared out to the parts in the ratio of opening + added, so that the rounded shares add up to it exactly: each share is cut off at places, and the units left over go to the parts that lost most by the cut, the first one in the list when they are equal. The table "Parts" has the columns part, opening, added, cost of sales, left (opening + added - cost of sales) and percent (of all costs, with 15 decimals in the data), and a last row total.

| Input | |
|---|---|
| `parts` | The parts of the cost; 200 at most, each name once. Amounts are not above 1000000000000000 |
| in each row: `name` | The part, such as material |
| in each row: `opening` | How much of it is in the stock at the start, 0 or more, with no more decimals than places |
| in each row: `added` | How much came in with the new goods, in the same way |
| `opening_quantity` | The quantity at the start, 0 or more; quantities have 10 decimals at most and are not above 10000000000 |
| `added_quantity` | The quantity that came in, 0 or more |
| `sold` | The quantity sold, 0 or more and not more than both together |
| `places` | The decimals of money, from 0 to 10. Left out: `2` |

```sh
blood-finance cost_split --parts 'Material=6000=30000;Wages=3000=14000;Other costs=1000=6000' --opening_quantity 200 --added_quantity 1000 --sold 900
```

```
Cost of sales, split into its parts

Parts

  part           opening      added  cost of sales       left  percent
  Material      6,000.00  30,000.00      27,000.00   9,000.00    60.00
  Wages         3,000.00  14,000.00      12,750.00   4,250.00    28.33
  Other costs   1,000.00   6,000.00       5,250.00   1,750.00    11.67

  total        10,000.00  50,000.00      45,000.00  15,000.00   100.00

Cost of sales, split into its parts

  all costs       36,000 + 17,000 + 7,000     = 60,000
  cost of sales   60,000 x 900 / 1,200        = 45,000.00
  Material        45,000.00 x 36,000 / 60,000 = 27,000.00
                  cut off or one smallest unit more, so that the parts add up
  Wages           45,000.00 x 17,000 / 60,000 = 12,750.00
                  cut off or one smallest unit more, so that the parts add up
  Other costs     45,000.00 x 7,000 / 60,000  = 5,250.00
                  cut off or one smallest unit more, so that the parts add up
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cost_split?parts=Material%3D6000%3D30000%3BWages%3D3000%3D14000%3BOther%20costs%3D1000%3D6000&opening_quantity=200&added_quantity=1000&sold=900)
