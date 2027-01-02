# Startups

Part of version 0.6: who owns a young company, what a round of funding does to it, who gets what when it is sold, how long its money lasts, and what a customer brings. Options are in [their own page](options.md). Everything else is in [the guide](guide.md).

These functions follow the rules of the library: rates are in percent, rounding is your choice, a result that would mislead is refused, and every result shows its steps.

The examples below are about an invented company. Asha and Ravi started it with 60 lakh and 40 lakh shares.

## A round of funding

A SAFE (simple agreement for future equity) is money paid in early that turns into shares at the next round. A convertible note is a loan that does the same; add its interest to the amount yourself.

- A **cap** is the highest company value at which that money turns into shares.
- A **discount** is a percentage off the price of the new round.
- The holder gets whichever of the two gives the lower price. If neither beats the price of the round, that price counts.
- A **pool** is a set of shares kept aside for employees.

An angel paid 1 crore on a SAFE with a cap of 10 crore after the money and a discount of 20%. Now a fund puts in 4 crore on a value of 16 crore before its money, and asks for a pool of 10%:

```blood
let round: finance.Round = finance.funding_round(owners, [safe], n("16,00,00,000")?, n("4,00,00,000")?, "Series A fund", .Some(pool), finance.Rounded { places: 0, how: .TowardZero })?
round.text(.Indian)
round.steps_text(.Indian)
```

```
         name       shares  percent
         Asha    60,00,000    37.80
         Ravi    40,00,000    25.20
   Angel SAFE    11,11,111     7.00
         Pool    15,87,301    10.00
Series A fund    31,74,603    20.00

          all  1,58,73,015   100.00
```

```
Funding round: 4,00,00,000 from Series A fund on a value of 16,00,00,000 before the money

  shares before the round          60,00,000 + 40,00,000                                             = 1,00,00,000
  post-money                       16,00,00,000 + 4,00,00,000                                        = 20,00,00,000
                                   what the company is worth with the new money in it
  the investor gets                4,00,00,000 / 20,00,00,000 x 100                                  = 20%
  shares before the new money      found so that every line below fits                               = 1,26,98,412.698412698413
  price per share                  16,00,00,000 / 1,26,98,412.698412698413                           = 12.6
  shares that count for the caps   1,00,00,000 + 11,11,111.111111111111                              = 1,11,11,111.111111111111
                                   the old shares, the pool as it was, and what the SAFEs and notes get
  Angel SAFE, cap price            10,00,00,000 / 1,11,11,111.111111111111                           = 9
  Angel SAFE, discount price       12.6 x (1 - 20 / 100)                                             = 10.08
  Angel SAFE                       1,00,00,000 / 9                                                   = 11,11,111.111111111111
                                   the cap price counts; 11,11,111 shares, to whole numbers, cut off
  Pool                             10 / 100 x 1,26,98,412.698412698413 x 20,00,00,000 / 16,00,00,000 = 15,87,301.587301587302
                                   the whole pool; 15,87,301 new shares, to whole numbers, cut off
  Series A fund                    4,00,00,000 / 12.6                                                = 31,74,603.174603174603
                                   31,74,603 shares, to whole numbers, cut off
  Asha after                       60,00,000 / 1,58,73,015 x 100                                     = 37.800002%
  Ravi after                       40,00,000 / 1,58,73,015 x 100                                     = 25.200001%
  Angel SAFE after                 11,11,111 / 1,58,73,015 x 100                                     = 7%
  Pool after                       15,87,301 / 1,58,73,015 x 100                                     = 9.999997%
  Series A fund after              31,74,603 / 1,58,73,015 x 100                                     = 20%
```

- The cap gives a price of 9 and the discount 10.08, so the cap counts.
- The pool is filled up before the new money. So Asha, Ravi and the angel pay for it, and the fund gets its full 20%.
- Shares are rounded the way you say. Here a part of a share is cut off, so the percentages are a hair off round numbers.
- `.PostMoney` or `.PreMoney` says what the cap is about: the company with the new money in it, or without.

`cap_table` gives the percentages of a list of owners on its own, and `diluted_share` what is left of one share after several rounds.

## How long does the money last?

Runway is the number of months until the cash is gone. The company has 50 lakh, earns 2 lakh and spends 6 lakh a month. The income grows by 8% a month and the costs by 2%:

```blood
let months: finance.Runway = finance.runway(n("50,00,000")?, n("2,00,000")?, n("6,00,000")?, n("8")?, n("2")?, finance.whole())?
months.text(.Indian)
months.table(.Indian, 0)
```

```
Runway of 50,00,000: income 2,00,000 and costs 6,00,000 a month, changing by 8% and 2% a month

  lost in the first month   6,00,000 - 2,00,000                                                = 4,00,000
  full months               month by month, as long as the cash is not below 0                 = 15
                            cash after month 15: 54,373; after month 16: -1,18,715
  pays for itself           the first month in which the income covers the costs               = 21
                            month 21
  lowest cash               the lowest cash at the end of a month, up to where the table stops = -1,18,715
                            at the end of month 16
  missing                   the lowest cash on the whole way, without its minus, rounded up    = 4,26,030
                            this much more cash at the start would just be enough
```

```
month    income     costs       cash
    1  2,00,000  6,00,000  46,00,000
    2  2,16,000  6,12,000  42,04,000
    3  2,33,280  6,24,240  38,13,040
...
   13  5,03,634  7,60,945   4,90,860
   14  5,43,925  7,76,164   2,58,621
   15  5,87,439  7,91,687     54,373
   16  6,34,434  8,07,521  -1,18,715
```

The business would pay for itself in month 21, but the cash is gone after month 15. With 4,26,030 more at the start it would just get there. The table stops where the cash goes below zero.

## Who gets what in a sale

Investors usually hold **preferred shares**. Their **preference** is money that they get back before the common shares get anything. A class can be:

- `.Plain`: it takes its preference, or turns into common shares, whichever is more.
- `.Participating`: it takes its preference and then also shares in the rest.
- `.Capped { times }`: as participating, but not more than so many times what was invested, unless turning into common shares gives more.

Here the fund's shares are a plain class with its 4 crore coming first. To keep it short, the angel's shares count as common shares. The company is sold for 30 crore. The pool's shares were never given to anyone, so they are left out:

```blood
let sale: finance.Exit = finance.exit_payout(n("30,00,00,000")?, common, [series], finance.whole())?
sale.text(.Indian)
sale.steps_text(.Indian)
```

```
      name          gets  percent
      Asha  12,60,00,003    42.00
      Ravi   8,40,00,002    28.00
Angel SAFE   2,33,33,331     7.78
  Series A   6,66,66,664    22.22

       all  30,00,00,000   100.00
```

```
Sale of the company for 30,00,00,000

  preferences together   4,00,00,000                                   = 4,00,00,000
                         what the preferred classes take before the common shares
  fixed amounts          0                                             = 0
                         what does not depend on the amount for one share
  shares that share      60,00,000 + 40,00,000 + 11,11,111 + 31,74,603 = 1,42,85,714
  for each share         (30,00,00,000 - 0) / 1,42,85,714              = 21.0000004200000084000002
                         what one common share gets
  Asha                   60,00,000 x 21.0000004200000084000002         = 12,60,00,003
                         common shares; to whole numbers, half up
  Ravi                   40,00,000 x 21.0000004200000084000002         = 8,40,00,002
                         common shares; to whole numbers, half up
  Angel SAFE             11,11,111 x 21.0000004200000084000002         = 2,33,33,331
                         common shares; to whole numbers, half up
  Series A               31,74,603 x 21.0000004200000084000002         = 6,66,66,664
                         turned into common shares, which gives more; to whole numbers, half up
```

The sale is large, so the fund does better with common shares than with its money back. What rounding leaves goes to the largest payout.

## What a customer is worth

Lifetime value is what one customer brings over the whole time that they stay. Churn is the part of the customers that leaves each month. The margin is the part of the revenue that is left after the cost of serving them.

A customer pays 2,000 a month at a margin of 70%, and 4% leave each month:

```blood
finance.lifetime_value(n("2,000")?, n("70")?, n("4")?, finance.whole())?.text(.Indian)
finance.acquisition_cost(n("6,00,000")?, n("50")?, finance.whole())?.text(.Indian)
```

```
Lifetime value of a customer who brings 2,000 a month at a margin of 70%, with 4% churn a month

  earned a month            2,000 x 70 / 100          = 1,400
  months a customer stays   100 / 4                   = 25
  lifetime value            1,400 x 25                = 35,000
  rounded                   to whole numbers, half up = 35,000

Cost of a customer: 6,00,000 spent for 50 customers

  cost of a customer   6,00,000 / 50             = 12,000
  rounded              to whole numbers, half up = 12,000
```

The company spent 6 lakh to win 50 customers. So each one brings back almost three times what they cost:

```
Value to cost: 35,000 for 12,000

  value to cost   35,000 / 12,000 = 2.916667
                  what a customer brings for every 1 spent to win them
```

## All functions

| Function | What it answers |
|---|---|
| `cap_table` | Who owns how much? |
| `funding_round` | What do a new investor, SAFEs, notes and a pool do to the owners? |
| `diluted_share` | What is left of a share after several rounds? |
| `exit_payout` | Who gets what when the company is sold? |
| `runway` | How long does the cash last, and does the business pay for itself first? |
| `burn_multiple` | How much money was burned for each 1 of new yearly revenue? |
| `acquisition_cost` | What does it cost to win a customer? (CAC) |
| `lifetime_value` | What does a customer bring over their whole stay? (LTV) |
| `value_to_cost` | What does a customer bring for each 1 spent to win them? |
| `cost_back` | After how many months is that cost earned back? |
| `revenue_kept` | How much of last period's revenue is still there? (net revenue retention) |
| `monthly_growth` | Which growth a month leads from one number to another? |
| `rule_of_40` | Do growth and margin together reach 40? |

## What it does not do

- It is not legal or financial advice. The signed papers decide, so read them and ask a lawyer.
- All preferred classes rank equally in a sale. It does not pay one class before another.
- It knows the SAFE with a value cap and a discount, counted as written above. Older forms of SAFE, and other papers, count the shares differently.
- It does not add interest to a note, and it does not know what happens when a note falls due.
- It knows nothing about taxes, fees, debts or money held back in a sale. Give it the amount that is left for the shareholders.
- It does not handle anti-dilution rights, options that are not used, vesting or warrants.
- Runway assumes that income and costs change by the same percentage every month. Real ones jump.
- Lifetime value assumes that the same part of the customers leaves every month, and it does not count what later money is worth today.
