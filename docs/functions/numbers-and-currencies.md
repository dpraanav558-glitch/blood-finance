# Numbers and currencies

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## number

**What number is this text, as people write it?** It gives the number without separators.

| Input | |
|---|---|
| `text` | A number such as 10,00,000 or 1,000,000 or -12.5; wrong groups are refused |

```sh
blood-finance number --text 10,00,000
```

```
1000000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#number?text=10%2C00%2C000)

## amount

**How is an amount of money written in its currency?** It gives the amount as text.

| Input | |
|---|---|
| `x` | The amount; it may not have more decimals than the currency |
| `code` | The three letters of the currency, such as INR, USD, JPY or KWD |

```sh
blood-finance amount --x 1234567.89 --code INR
```

```
₹12,34,567.89
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#amount?x=1234567.89&code=INR)

## rounded_amount

**How is an amount written after rounding it to the decimals of its currency?** It gives the amount as text.

| Input | |
|---|---|
| `x` | The amount |
| `code` | The three letters of the currency, such as INR, USD, JPY or KWD |

```sh
blood-finance rounded_amount --x 1234.5675 --code KWD
```

```
KWD 1,234.568
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rounded_amount?x=1234.5675&code=KWD)

## exp

**What is e to this power?** It gives e to the power of x.

| Input | |
|---|---|
| `x` | The power |

```sh
blood-finance exp --x 1
```

```
e^1 = 2.718281828459045235360287471
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#exp?x=1)

## ln

**What is the natural logarithm?** It gives the natural logarithm of x.

| Input | |
|---|---|
| `x` | A number above 0 |

```sh
blood-finance ln --x 10
```

```
ln(10) = 2.3025850929940456840179914545
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#ln?x=10)

## normal

**Which part of the normal distribution lies below this number?** It gives a part from 0 to 1.

| Input | |
|---|---|
| `x` | The number of standard deviations from the average |

```sh
blood-finance normal --x 1.96
```

```
N(1.96) = 0.9750021048517795658634157309
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#normal?x=1.96)

## percent_of_total

**Which part of a total is an amount, in percent?** It gives the part in percent: amount / total x 100, up to 15 decimals.

| Input | |
|---|---|
| `amount` | The part; it can be larger than the total |
| `total` | The whole, not 0 |

```sh
blood-finance percent_of_total --amount 45 --total 180
```

```
45 in percent of 180

  percent of the total   45 / 180 x 100 = 25%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#percent_of_total?amount=45&total=180)

## margin_markup

**What are the price, the cost, the margin and the markup, when two of them are known?** It gives the price when it is not given, otherwise the cost when it is not given, otherwise the margin in percent. The working has all four. margin = (price - cost) / price x 100, and markup = (price - cost) / cost x 100. A price or a cost that is worked out is rounded, and the percentages are not: they come from the numbers before the rounding.

| Input | |
|---|---|
| `price` | What it is sold for, above 0. May be left out |
| `cost` | What it costs, above 0. May be left out |
| `margin_percent` | The profit in percent of the price, below 100. May be left out |
| `markup_percent` | The profit in percent of the cost, above -100. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance margin_markup --cost 800 --margin_percent 20
```

```
Price, cost, margin and markup

  price     800 / (1 - 20 / 100) = 1,000
  rounded   to 2 places, half up = 1,000.00
  profit    1,000 - 800          = 200
  margin    20                   = 20%
  markup    20 / (1 - 20 / 100)  = 25%
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#margin_markup?cost=800&margin_percent=20)
