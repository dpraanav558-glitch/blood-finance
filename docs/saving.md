# Saving and inflation

What came with version 0.5: saving plans, goals, inflation and taking money out. Everything else is in [the guide](guide.md).

You put money aside every month. It earns something, and what it earns then earns too. Here you can see what that comes to, and each line of the way there. Everything follows the four rules of the library: rates are in percent, rounding is your choice, a result that would mislead is refused, and every result shows its steps.

## The same amount every month

A SIP of 5,000 a month for 10 years, at 12% a year, paid at the start of each month:

```blood
finance.savings_plan(n("0")?, n("5,000")?, n("12")?, .Month, 120, .Beginning, .Divided, finance.paise())?.text(.Indian)
```

```
Saving 5,000 every month at 12% a year, 120 payments at the beginning of each month

  rate per month      12 / 1,200                                         = 0.01
  growth              (1 + 0.01)^120                                     = 3.30038689457367
  from the payments   5,000 x (3.30038689457367 - 1) / 0.01 x (1 + 0.01) = 11,61,695.3818
  rounded             to 2 places, half up                               = 11,61,695.38
  paid in             5,000 x 120                                        = 6,00,000
  gain                11,61,695.38 - 6,00,000                            = 5,61,695.38
```

Three choices change the result, so you make them:

- `.Beginning` or `.End`: do you pay at the start of each month, or at the end of it?
- `.Divided` or `.Root`: is 12% a year 1% a month, or the rate that gives exactly 12% after a year, about 0.95%?
- The first number is what you have already. It can be 0.

## A payment that rises every year

The same plan, with 10% more every year. This is often called a step-up SIP.

```blood
finance.rising_savings(n("0")?, n("5,000")?, n("10")?, n("12")?, .Month, 10, .Beginning, .Divided, finance.paise())?.text(.Indian, 0)
```

```
 year  payment  paid in the year      value
    1    5,000            60,000     64,047
    2    5,500            66,000   1,42,621
    3    6,050            72,600   2,38,205
...
   10   11,790          1,41,477  16,87,163

total                   9,56,246  16,87,163
```

The table shows whole numbers here. `steps_text` gives the formula of each year, and `json` the same numbers for a program.

## What money will buy

Prices rise, so 1 crore in 20 years buys less than 1 crore today. With 6% inflation:

```blood
finance.todays_money(n("1,00,00,000")?, n("6")?, 20, finance.paise())?.text(.Indian)
```

```
Worth today of 1,00,00,000 in 20 years, with 6% inflation a year

  growth of prices   (1 + 6 / 100)^20                = 3.207135472212845
  worth today        1,00,00,000 / 3.207135472212845 = 31,18,047.2689
  rounded            to 2 places, half up            = 31,18,047.27
```

`future_cost` is the other way round: what will something cost later? `real_return` says what a return is worth after inflation. With 12% and 6% it is 5.66%, not 6%.

## How long money lasts

You have 10 lakh, it earns 7% a year, and you take 10,000 every month:

```blood
finance.how_long(n("10,00,000")?, n("10,000")?, n("7")?, .Month, .End, .Divided, finance.paise())?.text(.Indian)
```

```
Taking 10,000 every month out of 10,00,000 at 7% a year, at the end of each month

  rate per month                7 / 1,200                                    = 0.0058333333
  interest of the first month   10,00,000 x 7/1,200                          = 5,833.333333333333
  full withdrawals              period by period, as long as 10,000 is there = 150
  last withdrawal               what is left then, to 2 places, half up      = 5,183.91
```

So you get 10,000 for 150 months, and 5,183.91 once more. When the interest pays for the whole withdrawal, the money never runs out, and the answer says that.

## All functions

| Function | What it answers |
|---|---|
| `savings_plan` | What do regular payments grow to? (SIP) |
| `rising_savings` | And when the payment rises every year? (step-up SIP) |
| `savings_needed` | How much must I pay each time to reach a goal? |
| `payments_to_goal` | How many payments does a goal take? |
| `real_return` | What is my return after inflation? |
| `future_cost` | What will this cost in some years? |
| `todays_money` | What is a later amount worth in the money of today? |
| `withdrawal` | How much can I take out each time, so that the money lasts as long as I want? |
| `how_long` | How long does the money last when I take this much? |

A rounded payment from `savings_needed` can miss the goal by a few paise. The line `check` shows what it reaches. Round with `whole_up` to be sure to reach it.

## What it does not do

- No fund pays the same every month. The same rate holds here for all months, so the result is a picture and not a promise.
- Costs and taxes are not taken off.
- Calculators on the web divide the yearly rate by 12 or take the root, and that is why their results differ. Here you say which of the two.
- Payments are made once in each period, on time, for the whole time.
- It is not advice to buy or to sell anything.
