# The proofs

A claim without a proof doesn't count. This page says for every claim how it is proven, and how you can repeat it on your own computer.

## The claims

| Claim | Proof | Last result |
|---|---|---|
| The numbers agree with published ones | [`published.mjs`](published.mjs) compares with [`published.csv`](published.csv): each line has its source | 796 numbers, 267 of them from documents, 0 wrong |
| Each printed step gives what stands behind it | [`steps.mjs`](steps.mjs) types the printed formulas into a calculator of its own, with the printed digits only | 10,999 results with 45,487 lines, 0 wrong |
| The list of rates of return is right and complete, or the answer is "not certain" | [`rates.mjs`](rates.mjs) counts the rates with Sturm's theorem on whole numbers | 3,852 lists of amounts, 0 wrong; 548 more, most of them absurd on purpose, were "not certain" |
| Payments are rounded right, plans end at 0, an early payment never costs more | [`loans.mjs`](loans.mjs) works with exact fractions and whole paise | 9,394 loans and plans, 0 wrong |
| Days are counted by the rule that you name | [`days.mjs`](days.mjs) has the seven rules written a second time | 101,520 cases, 0 wrong |
| Depreciation ends at the residual value, and a sum is judged as XBRL Calculations 1.1 does | [`sums.mjs`](sums.mjs) | 52,000 schedules and sums, 0 wrong |
| Payments for every period, plans with dates and early payments between due dates are right | [`plans.mjs`](plans.mjs) works with exact fractions, and with the days of the seven rules | 26,375 cases, 0 wrong |
| Prices, yields and the risk of bonds and bills are right, and agree with published auctions | [`bonds.mjs`](bonds.mjs) discounts every payment on its own with 50 decimals | 13,133 cases, 32 of them published, 0 wrong |
| Leases and their changes follow IFRS 16, and both tables end at 0 | [`leases.mjs`](leases.mjs) works with exact fractions, and starts with the examples of the standard | 4,431 cases, 0 wrong |
| Late fees are right, and amounts have the decimals of their currency | [`late.mjs`](late.mjs) works with exact fractions and the list of ISO 4217 | 27,092 cases, 0 wrong |
| Broken input gives a reason and never a crash | [`broken.mjs`](broken.mjs) | 61,218 requests, 0 crashes |
| Everyday functions agree with a second calculation in another language | [`../check/compare.mjs`](../check/compare.mjs), run with every change | 9,000 cases, 0 different |
| The README shows what the library really prints | [`../check/readme.mjs`](../check/readme.mjs), run with every change | 0 wrong lines |

The [runs on GitHub](https://github.com/dpraanav558-glitch/blood-finance/actions) repeat all of this with every change.

**Can these tests see a fault at all?** Add `--spoil`, and a script changes every 50th reply of the library a little before it compares. It must then find all of these, and it does. GitHub checks that too.

## Repeat it

You need [Blood](https://github.com/anomalyco/blood) 0.0.24, clang with `wasm-ld`, and Node 20 or newer.

```sh
blood build proof.run --target wasm32-unknown-unknown --emit cdylib --release -o proof/library.wasm
node proof/published.mjs
node proof/steps.mjs
node proof/rates.mjs
node proof/loans.mjs
node proof/days.mjs
node proof/sums.mjs
node proof/plans.mjs
node proof/bonds.mjs
node proof/leases.mjs
node proof/late.mjs
node proof/broken.mjs
```

Each one takes less than half a minute.

A number behind a command, such as `node proof/rates.mjs 7`, gives you other random cases.

## How the proofs of version 0.2 work

**Plans** ([`plans.mjs`](plans.mjs)). A payment is one exact fraction, for every period from a week to a year, at the end or at the beginning, with or without a last large part. Due dates are always counted from the first one. A plan is worked out row by row, and every row and all sums are compared. An early payment cuts a period in two, and both parts together always have the days of the whole period.

**Bonds** ([`bonds.mjs`](bonds.mjs)). First come the published numbers: auctions of the Reserve Bank of India and of the US Treasury, and examples of Microsoft and MathWorks. Then random bonds follow. The price only falls when the yield rises. So a yield is right when the price a hair below it is too high and the price a hair above it is too low. Duration and convexity come from the derivatives of the price.

**Leases** ([`leases.mjs`](leases.mjs)). Examples 13, 14A, 16 and 19 of IFRS 16 come first. The standard takes some differences between numbers that are rounded already, so one unit is allowed in those cells, and the script names them. Then random leases follow, with changes, and with changes of changed leases. All rows, the years and the printed table are compared.

**Late fees and currencies** ([`late.mjs`](late.mjs)). Interest, charge and tax are three fractions, each rounded once, and the least charge does not count when no day is late. The numbers that Axis Bank prints come first. For amounts, the script has its own list of decimals for 67 currencies and groups the digits itself.

## Why "exactly one rate" is a proof and not a guess

Trying rates until one fits finds some rate, or none. The search in [`rates.blood`](../finance/rates.blood) works in another way:

1. **Discounting** turns the amounts into a sum of powers. A rate of return is a place where this sum is 0.
2. **Between two turning points** the sum only rises or only falls, so there is one rate at most. The signs at both ends say whether there is one.
3. **The turning points** are again places where a sum of powers is 0, but one with fewer changes of sign. So the search calls itself, and it ends when no change of sign is left. This is the proof of Descartes' rule of signs, used as a recipe.
4. **A shorter way** settles most real cases: when money is out before every single amount at the rate that was found, a higher rate makes each balance worse and a lower one makes it better. So the end can be 0 only once.
5. **28 digits are not all digits.** A rate counts only when the sign is certain a hair below it and a hair above it. A double rate counts only when it uses up all changes of sign, because there can never be more rates than those. In every other case the answer is "not certain".

## What the attacks before the first release found

Testers sent more than 700,000 requests to break the library. Normal loans, interest and day counts were right from the start. These were the worst faults, and each has a test now:

| Fault | Example | Test |
|---|---|---|
| "Never paid back" when the money was back exactly at the end of a year | 200 out, 212 back after a year, at 6% | `returns_tests.blood` |
| A loss that was called "saved" | An early payment on a loan where more than the EMI is paid | `loans_tests.blood` |
| The program stopped | An early payment when the last payment was the largest; a plan for four billion months | `loans_tests.blood` |
| "Exactly one rate" where there were two | 10% and 10.0000000001% | `returns_tests.blood` |
| 12,080 "always up" became 12,081 | A payment that is exact, but arrived with noise in its 28th digit | `loans_tests.blood` |
| A line that seemed to contradict the next one | 7,713.615, and below it "half up: 7,713.61" | `loans_tests.blood` |
| Wrong digits for deep losses | A million after 40 years at -50% a year | `returns_tests.blood` |

## What is not proven

- Excel itself was not run. Its published examples are in the list, no more.
- The text of the 2006 ISDA definitions was not available. The day rules follow the tables of other libraries, which name it as their source.
- No bank has compared its own plans with these.
- For amounts on dates the number of rates is not counted with Sturm's theorem, because the powers go into the thousands. There the rates themselves are checked, and the count by walking along the line in small steps (`../check/compare.mjs`).
- For an early payment between two due dates no published example with numbers was found. The proof follows the rule that the library names: the whole debt for the days before, and what is left for the days after.
- Two of the five Indian auctions were seen only as an extract of a search, and the page of the five US notes and nine US bills of December 2026 is not linked. The numbers fit to the last printed digit; one note needs its accrued interest rounded to six places first.
- For leases, less space or a shorter time (examples 17 and 18) is refused and not worked out.
- Nobody outside has read the code yet. If you do and find something, please [open an issue](https://github.com/dpraanav558-glitch/blood-finance/issues).

## The requests

The scripts call the library with one line of text: `STYLE|kind|arguments`. The style is `P` for 1000000, `I` for 10,00,000 and `W` for 1,000,000. Rounding is a word such as `2h`: the places, and a letter (`e` half to even, `h` half away from 0, `z` half to 0, `t` cut off, `a` away from 0, `c` up, `f` down).

```sh
node proof/lab.mjs "I|emi|1000000|9|12|2h"
node proof/lab.mjs "P|irr|-5 10.5 1 -8 1"
node proof/lab.mjs "P|xirr|-10000@2024-01-01 9000@2025-01-01"
```

These came with version 0.2:

| Request | What it gives |
|---|---|
| `every\|every` | how many of these periods a year has |
| `payment\|loan\|percent\|every\|count\|when\|last\|rounding` | a payment for any period; `last` is a large last part, or 0 |
| `due_dates\|first\|every\|count\|day` | the due dates |
| `broken_interest\|loan\|percent\|from\|to\|rule\|rounding\|maturity` | interest for the days before the first normal period |
| `plan_dates\|loan\|percent\|payment\|TERMS\|rounding\|places\|most rows` | a plan with dates |
| `plan_dates_early\|loan\|percent\|payment\|TERMS\|amount@date\|rounding\|places\|most rows` | the same with one early payment |
| `plan_dates_explain\|loan\|percent\|payment\|TERMS\|rounding\|number\|amount@date` | one payment of the plan, with its steps |
| `prepay_between\|owed\|percent\|last due\|on\|next due\|extra\|rule\|rounding\|maturity` | the interest at the next due date after an early payment |
| `close_on\|owed\|percent\|last due\|on\|rule\|rounding\|maturity` | what closes the loan |
| `late_charge\|overdue\|loan percent\|from\|to\|penal percent\|least\|most\|tax percent\|rule\|rounding\|maturity` | interest, charge and tax |
| `accrued_interest\|BOND\|settle` | accrued interest for a face value of 100, like everything about bonds |
| `bond_price\|BOND\|settle\|yield\|rounding` `bond_yield\|BOND\|settle\|price` | price and yield |
| `bond_risk\|BOND\|settle\|yield` | duration, modified duration, convexity, and the price of 0.01 points |
| `current_yield\|coupon\|price` | coupon by price |
| `bill_yield\|price\|days` `bill_price\|yield\|days\|rounding` | bills in India |
| `bill_discount\|price\|days` `bill_price_from_discount\|discount\|days\|rounding` | bills in the United States |
| `lease\|LEASE\|places` | a lease with its tables |
| `lease_change\|LEASE\|after\|payments\|change\|asset periods\|places` | the same after a change; four more arguments before `places` change it again |
| `rounded_for\|code` | the decimals of a currency |
| `amount\|number\|code` `rounded_amount\|number\|code` | an amount with its currency |

The words in capitals stand for several values:

- **TERMS**, with blanks between them: day of the payout, first due date, `week` to `year`, `same` or `last` day, interest by `period` or `days`, day rule, extra days `apart`, `first` or `loan`, number of payments or `paid`, and the maturity for the rule `isda`.
- **BOND**: `indian maturity coupon day accrued`, `treasury maturity coupon day part accrued`, or `own maturity coupon every day days part accrued`. `days` is `euro`, `bond` or `actual`, `part` is `compound`, `end` or `simple`, and `accrued` is a rounding or `unrounded`.
- **LEASE**, eight arguments: `payments|percent|every|when|split|first day|asset periods|rounding`. `when` is `end` or `beginning`, `split` is `divided` or `root`, and the first day has four amounts: paid before, incentives, costs, restoring.
- **change** is `longer 6`, `payment 7` (the number is the new rate) or `index`.

```sh
node proof/lab.mjs "I|payment|1000000|9|quarter|8|beginning|200000|2h"
node proof/lab.mjs "I|bond_yield|indian 2035-05-05 6.33 same unrounded|2025-06-30|100.19"
```

All kinds are in [`library/proof.blood`](library/proof.blood).
