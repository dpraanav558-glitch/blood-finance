# Loans and bonds

What came with version 0.2: other periods, real dates, late fees, bonds, treasury bills, leases and other currencies. Everything else is in [the guide](guide.md).

Everything here follows the four rules of the library. What a contract decides is an argument, and most results have a line `check`, where the library works out the same number in a second way. When the two do not agree, there is no result.

## Loans that are not paid every month

A loan of 10,00,000 at 9%, paid every quarter, at the beginning of it, with 2,00,000 left for the end:

```blood
finance.payment(loan, nine, .Quarter, 8, .Beginning, finance.number("2,00,000")?, finance.paise())?.text(.Indian)
```

```
Payment for a loan of 10,00,000 at 9% a year, 8 payments, one at the beginning of each quarter, and 2,00,000 at the end

  rate per quarter   9 / 400                                                               = 0.0225
  growth             (1 + 0.0225)^8                                                        = 1.1948311418
  payment            (10,00,000 - 2,00,000) x 0.0225 x 1.1948311418 / (1.1948311418 - 1)   = 1,10,387.6945
  with interest      1,10,387.6945 + 2,00,000 x 0.0225                                     = 1,14,887.6945
  ...
  at the beginning   1,14,887.6945 / (1 + 0.0225)                                          = 1,12,359.6034
                     the first payment is made on the day of the payout and carries no interest
  rounded            to 2 places, half up                                                  = 1,12,359.60
  check              all payments, taken back to the first day one quarter after the other = 10,00,000
                     a second way to work it out: both agree to 14 decimals
```

## A plan with real dates

`plan_dates` counts each due date from the first one, so 28 February is followed by 31 March when the contract means the last day. Here the loan is paid out 19 days before its first normal month, and 1,00,000 comes back on 15 April, between two due dates:

```
payment         due  days   owed before   interest     principal          paid    owed after
  extra                                   4,684.93                    4,684.93  10,00,000.00
      1  2026-02-28    28  10,00,000.00   6,904.11   1,64,164.80   1,71,068.91   8,35,835.20
      2  2026-03-31    31   8,35,835.20   6,388.99   1,64,679.92   1,71,068.91   6,71,155.28
  early  2026-04-15         6,71,155.28              1,00,000.00   1,00,000.00   5,71,155.28
      3  2026-04-30    30   5,71,155.28   4,594.85   1,66,474.06   1,71,068.91   4,04,681.22
      4  2026-05-31    31   4,04,681.22   3,093.32   1,67,975.59   1,71,068.91   2,36,705.63
      5  2026-06-30    30   2,36,705.63   1,750.97   1,69,317.94   1,71,068.91     67,387.69
      6  2026-07-31    31     67,387.69     515.10     67,387.69     67,902.79          0.00

  total                                  27,932.27  10,00,000.00  10,27,932.27
```

`Terms` says what the contract says: the dates, a twelfth of a year or real days, what happens with extra days at the start, and how the plan ends. `plan.explain(3)` shows how one line was worked out. `prepay_between` and `close_on` do the same for a single day.

## Late fees

After the rules of the Reserve Bank of India a penal charge stands on the overdue amount and not on the loan. It is a charge and not interest, and it is never added to the loan. Tax is an argument, because the tax board says that no GST is payable here. This is the example of [Axis Bank](https://www.axis.bank.in/docs/default-source/default-document-library/loans/personal-loan/penal-charge.pdf):

```
Late payment of 10,000, due on 2026-06-01 and paid on 2026-07-01

  ...
  normal interest    10,000 x 20 / 100 x 30 / 365                                 = 164.3836
                     the rate of the loan goes on, on the overdue amount
  ...
  penal charge       10,000 x 8 / 100 x 30 / 365                                  = 65.7534
                     a charge and not interest (Reserve Bank of India, circular of 2023-08-18), on the overdue amount and not on the loan (its questions and answers); for loans of lenders that it regulates
  ...
  tax                65.75 x 0 / 100                                              = 0.00
                     no GST is payable on penal charges of regulated lenders (CBIC circular 245 of 2025-01-28)
  together           164.38 + 65.75 + 0.00                                        = 230.13
                     besides the overdue amount; the charge is not added to the loan, and no interest runs on it
  check              30 / 365 of a year first, then the rate, and the amount last = 65.753425
                     a second way to work it out: both agree to 20 decimals
```

## Bonds

The Reserve Bank auctioned the 6.33% bond of 2035 at 100.19 and [printed a yield of 6.3024%](https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=60719).

```blood
let bond: finance.Bond = finance.indian_government_bond(maturity, finance.number("6.33")?, .SameDay, finance.unrounded())
finance.bond_yield(bond, settle, finance.number("100.19")?)?.text(.Indian)
```

```
Yield of a 6.33% bond until 2035-05-05, a coupon every half-year, at a price of 100.19 on 2025-06-30

  days               2025-05-05 to 2025-06-30                                               = 55
                     30E/360: 55 of 180 days since the last coupon; the next one of 20 coupons comes on 2025-11-05
  accrued interest   6.33 / 2 x 55 / 180                                                    = 0.967083333333
  with interest      100.19 + 0.9670833333                                                  = 101.1570833333
  yield              the payments that are left are worth 101.1570833333 together           = 6.3023763785%
                     compounded 2 times a year; interest on interest in the broken period
  answers            a higher yield makes every payment worth less, so the price only falls = 1
                     proved: there is exactly one yield; 0.000000001 points lower the price is already too high, and 0.000000001 points higher it is too low
  check              the price at this yield, worked out from the start                     = 100.19
                     a second way to work it out: both agree to 14 decimals
  once a year        the same yield, compounded once a year                                 = 6.4016762486%
                     for comparing with a yield that is said this way
```

And how far does the price fall when yields rise by one point? Modified duration says 7.18%, and the price really falls by 6.87%.

```
Duration of a 6.33% bond until 2035-05-05, a coupon every half-year, at a yield of 6.3024% on 2025-06-30

  ...
  duration            years until each of 20 payments, weighted with its worth in 101.1569117175 = 7.4084771954 years
                      Macaulay's duration, measured with the price including accrued interest
  modified duration   7.4084771954 / 1.031512                                                    = 7.1821531842
  for 0.01 points     7.1821531842 x 101.1569117175 / 10,000                                     = 0.0726524436
                      what the price of 100 loses when the yield rises by 0.01 points
  convexity           how fast the duration changes, in years x years                            = 65.0883990951
                      in half-years x half-years it would be 260.353596
  check               from the prices 0.0001 points lower and higher                             = 7.18215318 and 65.088399
                      a second way for modified duration and convexity: both agree in their first 5 digits or more
```

## Leases

Example 13 of IFRS 16, with the liability of 355,391 and the asset of 420,391 that the standard prints:

```blood
let first: finance.FirstDay = finance.FirstDay { costs: finance.number("20,000")?, incentives: finance.number("5,000")?, ..finance.only_payments() }
let lease: finance.Lease = finance.lease(rent, finance.number("5")?, .Year, .Beginning, .Divided, first, 10, finance.paise())?
lease.table(.Western, 0)?
```

```
 year  liability     paid  interest  at the end  written off  asset at the end
    1    355,391        0    17,770     373,161       42,039           378,352
    2    373,161   50,000    16,158     339,319       42,039           336,313
    3    339,319   50,000    14,466     303,785       42,039           294,274
    4    303,785   50,000    12,689     266,474       42,039           252,235
    5    266,474   50,000    10,824     227,298       42,039           210,196
    6    227,298   50,000     8,865     186,162       42,039           168,156
    7    186,162   50,000     6,808     142,971       42,039           126,117
    8    142,971   50,000     4,649      97,619       42,039            84,078
    9     97,619   50,000     2,381      50,000       42,039            42,039
   10     50,000   50,000         0           0       42,039                 0

total             450,000    94,609                  420,391

  the first payment of 50,000 was made on the first day, so it is not in this table
```

Three cells are 1 higher or lower than in the standard. It works in whole numbers, and the library keeps the paise until it prints.

`lease_change` works the lease out again when it gets longer, when an index changes the rent, or when the rent changes by agreement. You say which of these it is, and that decides between the old and the new rate.

## Amounts in other currencies

```blood
finance.rounded_amount(x, "KWD", .Indian)?
```

```
₹12,34,567.89
JPY 12,34,568
KWD 12,34,567.892
```

`rounded_for("JPY")` is a rounding for every other function. A currency that is not in the short list is an error, and so is `amount` with more decimals than the currency has.

## The functions

| | |
|---|---|
| **Loans** | `payment`, `due_dates`, `broken_interest`, `plan_dates`, `plan_dates_early`, `prepay_between`, `close_on` |
| **Late fees** | `late_charge` |
| **Bonds** | `indian_government_bond`, `us_treasury`, `accrued_interest`, `bond_price`, `bond_yield`, `bond_risk`, `current_yield` |
| **Bills** | `bill_yield`, `bill_price` for India; `bill_discount`, `bill_price_from_discount` for the United States |
| **Leases** | `lease`, `lease_change`, `lease.years()`, `lease.table()` |
| **Currencies** | `rounded_for`, `amount`, `rounded_amount` |

## How it was checked

- **Published numbers are tests:** auctions and the primer of the Reserve Bank, Axis Bank's charges, examples A and D of the United States Treasury, IFRS 16 examples 13, 14A, 16 and 19, the British tax office's lease, and the help pages of Microsoft and MathWorks.
- **A second calculation:** four testers wrote their own models from the rules and compared more than a million requests. They found one wrong number, for an early payment under a day rule with months of 30 days, and about fifteen unclear lines. All of it is repaired and has a test. Their models are now [the proofs](../proof/README.md) `plans`, `bonds`, `leases` and `late`.

## What it does not do, and what was not checked

- **No bank's example was found** for a broken first period, for closing a loan between two due dates, or for paying a part back there. The library uses the daily balance. Your bank may do it in another way.
- **Bonds:** no short or long first coupon, no corporate bonds after SEBI's rule, no holidays, no floating rates. For the last half-year of an Indian government bond the library uses simple interest as spreadsheets do. No Indian source was found for that.
- **Leases:** less space or a shorter time is refused, because it needs a split into asset and profit. The Indian standard was read as a copy.
- **Late fees:** the rules were read in the circular of 2023 and in the directions for finance companies. The tax board's circular was read as a copy. This is no legal advice.
- **Currencies:** a short list and not all of ISO 4217.
- **Similar projects:** [BloodFin](https://github.com/hass-nation/BloodFin) is a Blood library for quantitative research, with options, risk and portfolios. It counts with floating point and has no loans, leases or late fees. [finmath](https://github.com/ZhijieGears/finmath) for Rust covers more ground. The organisation [blood-finance](https://github.com/blood-finance) makes ledgers and exchanges, and has nothing to do with this library.
