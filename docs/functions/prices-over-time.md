# Prices over time

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## price_index

**How do prices become an index with a base year?** It gives the index number of the last period: price / price of the base period x base_value. The table has all periods, each one with its change against the one before in percent, worked out from the prices.

| Input | |
|---|---|
| `prices` | The prices in the order of time |
| in each row: `period` | The name of the period, such as 2024; each name once |
| in each row: `amount` | The price, above 0 |
| `base` | The period that gets the base value, written as in the list |
| `base_value` | The index number of the base period, above 0. Left out: `100` |
| `round` | How the index numbers are rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |

```sh
blood-finance price_index --prices '2022=50;2023=52;2024=56' --base 2022
```

```
Price index, with 100 for the base period

index

  period  price  index  change in percent
  2022       50    100
  2023       52    104             4.0000
  2024       56    112             7.6923

Price index, with 100 for the base period

  2022   50 / 50 x 100 = 100
  2023   52 / 50 x 100 = 104
  2024   56 / 50 x 100 = 112
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_index?prices=2022%3D50%3B2023%3D52%3B2024%3D56&base=2022)

## rebase_index

**How do index numbers look with another base year?** It gives the index number of the last period on the new base: number x base_value / number of the new base period. The table has all periods, each one with its change against the one before in percent, which stays as it was.

| Input | |
|---|---|
| `numbers` | The index numbers on the old base, in the order of time |
| in each row: `period` | The name of the period, such as 2024; each name once |
| in each row: `amount` | The index number, above 0 |
| `base` | The new base period, written as in the list |
| `base_value` | The index number of the base period, above 0. Left out: `100` |
| `round` | How the index numbers are rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `none` |

```sh
blood-finance rebase_index --numbers '2022=110;2023=121;2024=132' --base 2023
```

```
Index on a new base, with 100 for the new base period

index

  period  old index       index  change in percent
  2022          110   90.909091
  2023          121         100            10.0000
  2024          132  109.090909             9.0909

Index on a new base, with 100 for the new base period

  2022   110 / 121 x 100 = 90.909090909090909
  2023   121 / 121 x 100 = 100
  2024   132 / 121 x 100 = 109.090909090909091
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rebase_index?numbers=2022%3D110%3B2023%3D121%3B2024%3D132&base=2023)

## basket_index

**By how much did the price of a whole basket of goods change?** It gives the index, where 100 means no change. laspeyres: all prices now x quantities before / all prices before x quantities before x 100. paasche: the same with the quantities now. fisher: the root of the two multiplied.

| Input | |
|---|---|
| `goods` | The goods in the basket; 200 at most |
| in each row: `name` | What it is |
| in each row: `price_before` | Its price in the base period, above 0 |
| in each row: `price_now` | Its price now, above 0 |
| in each row: `quantity_before` | How much of it was bought in the base period; for laspeyres and fisher. May be left out |
| in each row: `quantity_now` | How much of it is bought now; for paasche and fisher. May be left out |
| `by` | Whose quantities count. `laspeyres` (those of the base period, as in most consumer price indexes), `paasche` (those of today), `fisher` (both) |

```sh
blood-finance basket_index --goods 'Rice=40=50=10=8;Milk=50=55=20=22' --by laspeyres
```

```
Price of a basket of 2 goods, in percent of the base period

  quantities before at prices before   40 x 10 + 50 x 20   = 1,400
  quantities before at prices now      50 x 10 + 55 x 20   = 1,600
  Laspeyres                            1,600 / 1,400 x 100 = 114.285714285714
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#basket_index?goods=Rice%3D40%3D50%3D10%3D8%3BMilk%3D50%3D55%3D20%3D22&by=laspeyres)

## inflation_rate

**What was the inflation a year between two dates?** It gives the inflation in percent a year, with interest on interest: ((end / begin)^(12 / months) - 1) x 100. The months are counted from the month of the first date to the month of the last one, because price indexes come out by the month; the days play no part. The working also has the inflation of the whole time.

| Input | |
|---|---|
| `begin` | The price index, or the price of the same thing, in the first month; above 0 |
| `end` | The same index in the last month; above 0 |
| `from` | Any day in the first month |
| `to` | Any day in the last month, which must be a later one |

```sh
blood-finance inflation_rate --begin 150 --end 180 --from 2021-06-01 --to 2025-06-01
```

```
Inflation from 150 to 180 in 48 months

  months              from the month of 2021-06-01 to that of 2025-06-01 = 48
  in the whole time   (180 / 150 - 1) x 100                              = 20%
  inflation a year    ((180 / 150)^(12/48) - 1) x 100                    = 4.663514%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#inflation_rate?begin=150&end=180&from=2021-06-01&to=2025-06-01)

## price_from_fraction

**What is a price such as 101.16, where 16 means 16 parts of 32, as a decimal number?** It gives the price as a decimal number: the digits after the point are divided by parts. They are read with as many digits as parts - 1 has, so with 32 parts 1.02 is 1 and 2/32, 1.1 is 1 and 10/32, and 1.025 is 1 and 2.5/32. Also known as `dollarde`.

| Input | |
|---|---|
| `price` | The price with its fraction behind the point |
| `parts` | How many parts a whole has, such as 8, 16, 32 or 64; from 2 to 1000000 |

```sh
blood-finance price_from_fraction --price 101.16 --parts 32
```

```
101.16 with parts of 32 as a decimal number

  parts   (101.16 - 101) x 100 = 16
  price   101 + 16 / 32        = 101.5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_from_fraction?price=101.16&parts=32)

## price_to_fraction

**How is a decimal price written with a fraction, such as 101.5 as 101.16 with 32 parts?** It gives the price with the number of parts behind the point, written with as many digits as parts - 1 has: with 32 parts 1.0625 is 1.02. It is not rounded to whole parts, so 1.01 is 1.0032, which means 0.32 of 32 parts. Also known as `dollarfr`.

| Input | |
|---|---|
| `price` | The price as a decimal number |
| `parts` | How many parts a whole has, such as 8, 16, 32 or 64; from 2 to 1000000 |

```sh
blood-finance price_to_fraction --price 101.5 --parts 32
```

```
101.5 with parts of 32 behind the point

  parts   (101.5 - 101) x 32 = 16
  price   101 + 16 / 100     = 101.16
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#price_to_fraction?price=101.5&parts=32)
