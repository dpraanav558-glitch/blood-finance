# GST and provident funds

Part of version 0.7, India. Income tax has [its own page](income-tax.md). Everything else is in [the guide](guide.md).

What is here:

- **GST**, the goods and services tax: the tax on a price, the tax inside a price, and a bill with several lines.
- **EPF**, the employees' provident fund: savings that an employee and an employer pay into every month. Here: the wage limit, one month, and one year with interest.
- **PPF**, the public provident fund: a savings account that anybody can open at a bank or post office. Here: one year with its deposits, and many years.

Rates and amounts of money follow the rules of the library: rates are in percent, you choose the rounding where the law leaves a choice, a result that would mislead is refused, and every result shows its steps.

## A bill with GST

A sale within one state pays half of the rate to the centre (CGST) and half to the state (SGST). A sale to another state pays one integrated tax (IGST). `.SameState` or `.OtherState` says which. The rate of each line is yours: the library does not know which goods have which rate.

```blood
let lines: Vec<finance.GstLine> = [
    finance.GstLine { name: "goods A", value: n("2,345.50")?, percent: n("18")? },
    finance.GstLine { name: "goods B", value: n("640")?, percent: n("5")? },
    finance.GstLine { name: "goods C", value: n("120")?, percent: n("0")? },
]
let bill: finance.GstBill = finance.gst_bill(lines, .SameState, finance.paise(), finance.whole())?
bill.text(.Indian)
bill.steps_text(.Indian)
```

```
   name     value  rate    CGST    SGST  with tax
goods A  2,345.50   18%  211.10  211.10  2,767.70
goods B    640.00    5%   16.00   16.00    672.00
goods C    120.00    0%    0.00    0.00    120.00

    all  3,105.50        227.10  227.10  3,560.00
```

```
GST bill of 3 lines, sold within the state

  goods A CGST      2,345.5 x 18 / 200    = 211.095
  rounded           to 2 places, half up  = 211.10
                    a rate since 2025-09-22, CBIC rate notification of 2025-09-17
  goods A SGST      2,345.5 x 18 / 200    = 211.095
  rounded           to 2 places, half up  = 211.10
  goods B CGST      640 x 5 / 200         = 16.00
                    nothing to round; a rate since 2025-09-22, CBIC rate notification of 2025-09-17
  goods B SGST      640 x 5 / 200         = 16.00
                    nothing to round
  goods C CGST      120 x 0 / 200         = 0.00
                    nothing to round; no tax at this rate
  goods C SGST      120 x 0 / 200         = 0.00
                    nothing to round
  value             2,345.5 + 640 + 120   = 3,105.5
  CGST              211.10 + 16.00 + 0.00 = 227.10
  SGST              211.10 + 16.00 + 0.00 = 227.10
  tax               227.10 + 227.10       = 454.20
  before rounding   3,105.5 + 454.20      = 3,559.70
  rounding          3,560 - 3,559.70      = 0.30
                    the grand total is rounded to whole numbers, half up
  total             3,559.70 + 0.30       = 3,560
```

Each tax of each line is rounded first, here to paise. Then the grand total is rounded, here to whole rupees, and the line `rounding` shows the difference. The law rounds the tax that is payable to the nearest rupee, 50 paise up ([section 170](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/section170_v1.00.html)). How you round the lines of a bill is your choice here.

For a price that has the tax in it already, such as a price on a shelf, use `gst_inside`. The value is what is left after the rounded taxes, so value and tax are exactly the price.

## One month of provident fund

Employee and employer each pay 12% of the wage. Mandatory payments stop at the wage limit, which is Rs. 25,000 a month since 17 September 2026 (before: Rs. 15,000). Of the employer's part, 8.33% of the wage goes to the pension fund. The rest goes into the member's own account.

```blood
let limit: decimal.Decimal = finance.epf_limit(std.time.date(2027, 1, 1)?)?
finance.epf_month(n("40,000")?, limit, .UpToLimit, true)?.text(.Indian)
```

```
One month of provident fund on a wage of 40,000, wage limit 25,000

  counted wage                 the smaller of 40,000 and 25,000 = 25,000
                               the wage limit since 2026-09-17
  employee                     25,000 x 12 / 100                = 3,000
                               paragraph 18 of the new provident fund scheme
  whole part of the employer   25,000 x 12 / 100                = 3,000
  pension                      25,000 x 8.33 / 100              = 2,082.5
  rounded                      to whole numbers, half up        = 2,083
                               paragraph 4 of the new pension scheme; on the wage up to the limit only
  employer to the fund         3,000 - 2,083                    = 917
  into the account             3,000 + 917                      = 3,917
```

`.UpToLimit` means that both pay on the wage up to the limit only, as the law requires; with `.FullWage` both pay on all of it. `true` means that the person is a member of the pension scheme. Each contribution is rounded to the nearest rupee, 50 paise up. The employer's part to the fund is the rounded 12% less the rounded pension part.

`epf_year` adds up a year from April to March. Each month earns on the balance at its start. The interest is added once, at the end of the year, to the nearest rupee.

## A public provident fund over 15 years

Here Rs. 1,50,000 is paid in on 1 April of every year, at 7.1% a year:

```blood
let plan: finance.FundPlan = finance.ppf_plan(n("1,50,000")?, 15, n("7.1")?)?
plan.text(.Indian)
plan.steps_text(.Indian)
```

```
 year          paid      interest       balance
    1   1,50,000.00     10,650.00   1,60,650.00
    2   1,50,000.00     22,056.00   3,32,706.00
    3   1,50,000.00     34,272.00   5,16,978.00
    4   1,50,000.00     47,355.00   7,14,333.00
    5   1,50,000.00     61,368.00   9,25,701.00
    6   1,50,000.00     76,375.00  11,52,076.00
    7   1,50,000.00     92,447.00  13,94,523.00
    8   1,50,000.00   1,09,661.00  16,54,184.00
    9   1,50,000.00   1,28,097.00  19,32,281.00
   10   1,50,000.00   1,47,842.00  22,30,123.00
   11   1,50,000.00   1,68,989.00  25,49,112.00
   12   1,50,000.00   1,91,637.00  28,90,749.00
   13   1,50,000.00   2,15,893.00  32,56,642.00
   14   1,50,000.00   2,41,872.00  36,48,514.00
   15   1,50,000.00   2,69,694.00  40,68,208.00

total  22,50,000.00  18,18,208.00  40,68,208.00
```

```
Public provident fund: 1,50,000 on 1 April of every year for 15 years at 7.1% a year

  year 1 interest    (0 + 1,50,000) x 7.1 / 100         = 10,650
                     a year of interest on a deposit of 1 April; paragraph 7 of the Public Provident Fund Scheme
  year 1             0 + 1,50,000 + 10,650              = 1,60,650
  year 2 interest    (1,60,650 + 1,50,000) x 7.1 / 100  = 22,056.15
  rounded            to whole numbers, half up          = 22,056
  year 2             1,60,650 + 1,50,000 + 22,056       = 3,32,706
  year 3 interest    (3,32,706 + 1,50,000) x 7.1 / 100  = 34,272.13
...
  year 15 interest   (36,48,514 + 1,50,000) x 7.1 / 100 = 2,69,694.49
  rounded            to whole numbers, half up          = 2,69,694
  year 15            36,48,514 + 1,50,000 + 2,69,694    = 40,68,208
  paid in            1,50,000 x 15                      = 22,50,000
  gain               40,68,208 - 22,50,000              = 18,18,208
                     an account can be closed freely only 15 years after the end of the year in which it was opened, so not before year 16 of this plan has ended; closing early has rules of its own
```

The rate is held the same for all 15 years. That is an assumption: the government can change it.

An account runs 15 full years counted from the end of the year in which it was opened. So after 15 yearly deposits it still cannot be closed freely on the last 31 March of the plan. That is possible once one more year, the 16th, has ended.

`ppf_year` works out one year with deposits on real dates. A month earns on the lowest balance between the close of the 5th and the end of the month. So a deposit on or before the 5th counts for that month, and one on the 6th does not.

## The rates and limits

All pages were looked up on 2 January 2027.

| What | Number | Official page |
|---|---|---|
| GST rates since 22 September 2025 | 5, 18, 40, 3, 0.25 and 1.5% (and 0% for goods without tax) | [notification 9/2025](https://courier.cbic.gov.in/ECCS/advisory/2025/NOTIFICATION%20NO.%209_2025-INTEGRATED%20TAX%20(RATE)%20-1759486719.pdf) |
| 28% on tobacco goods | ended on 1 February 2026 | [notification 19/2025](https://egazette.gov.in/WriteReadData/2025/268978.pdf) |
| Rounding of GST that is payable | nearest rupee, 50 paise up | [CGST Act, section 170](https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter21/section170_v1.00.html) |
| EPF wage limit | Rs. 25,000 a month from 17 September 2026 | [press release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2311548&reg=48&lang=2) |
| EPF wage limit before | Rs. 15,000 a month, here from 1 September 2014 | [the same release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2311548&reg=48&lang=2): the limit held for nearly 12 years. It does not name the first day |
| EPF contributions | 12% and 12%, each to the nearest rupee | [provident fund scheme of 2026, paragraph 18](https://egazette.gov.in/WriteReadData/2026/273957.pdf) |
| Pension part | 8.33% of the wage up to the limit, to the nearest rupee | [pension scheme of 2026, paragraph 4](https://egazette.gov.in/WriteReadData/2026/273951.pdf) |
| EPF interest | 8.25% for 2025-26 (you give the rate) | [press release](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2357709&reg=48&lang=2) |
| PPF deposits | Rs. 500 to Rs. 1,50,000 a year, in steps of Rs. 50 | [PPF scheme of 2019, paragraph 4](https://www.nsiindia.gov.in/writereaddata/SchemeRules/PublicProvidentFundSchemeRule.pdf) |
| PPF interest | lowest balance from the close of the 5th to the month's end, added at the end of the year | [the same, paragraph 7](https://www.nsiindia.gov.in/writereaddata/SchemeRules/PublicProvidentFundSchemeRule.pdf) |
| PPF closing | 15 years after the end of the year of opening; earlier only under rules of its own | [the same, paragraphs 11 and 13](https://www.nsiindia.gov.in/writereaddata/SchemeRules/PublicProvidentFundSchemeRule.pdf) |
| PPF rate | 7.1% a year (you give the rate) | [India Post](https://www.indiapost.gov.in/banking-services/savings) |
| Rounding of PPF interest | nearest rupee, 50 paise up | [page about the earlier scheme of 1968](https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=79). The scheme of 2019, as read, does not say it |

## All functions

| Function | What it gives |
|---|---|
| `gst(value, percent, place, round)` | the taxes on a price without tax, and the total |
| `gst_inside(total, percent, place, round)` | the taxes inside a price, and the value without them |
| `gst_bill(lines, place, round, last)` | a bill of 1 to 200 lines, with the grand total rounded by `last` |
| `epf_limit(on)` | the wage limit on a day |
| `epf_month(wage, limit, paid_on, pension_member)` | employee, employer, pension and what goes into the account |
| `epf_year(opening, paid, percent)` | a year of the fund from 12 amounts, April to March |
| `ppf_year(opening, deposits, first_year, percent)` | a financial year of a public provident fund, 2020-21 or later |
| `ppf_plan(yearly, years, percent)` | the same deposit on 1 April of every year, 1 to 50 years |

Every result has `.text(style)` and `.json()`. The bill, the years and the plan are tables, and also have `.steps_text(style)`.

## What it does not do

- **It has no list of which goods or services have which GST rate.** You give the rate. A rate that is not on the list above is still worked out, with a remark.
- No input tax credit (the tax you paid on purchases and may take off), no cess, no reverse charge (where the buyer pays the tax), no composition scheme for small businesses, no exports and no returns to file. It does not decide where a sale counts as made.
- `gst_inside` refuses totals whose digits before the point and places of rounding are more than 20 together. There are only 28 digits in a number.
- **Provident funds:** no withdrawals or loans, and no higher pension on the full wage. The lower rate of 10% for some establishments is not here. Admin charges and insurance that the employer pays are not here. The government's own part of the pension is not here.
- September 2026 has two wage limits. The library does not share out that month: `epf_month` takes the limit you give.
- **Tax on interest:** interest on large contributions (above Rs. 2,50,000 a year) can be taxed. This is not worked out.
- `epf_year` and `ppf_plan` use one rate for the whole time. `ppf_plan` assumes a deposit on 1 April every year. It does not check the rules for going on after an account has matured.
- The limits of the public fund are those of the scheme of 2019, so earlier years are refused.
- **Laws change.** These rates and limits are as looked up on 2 January 2027. Check the official page before you rely on a number. This is a calculator and not advice.
