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
node proof/broken.mjs
```

Each one takes less than half a minute.

A number behind a command, such as `node proof/rates.mjs 7`, gives you other random cases.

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
- Nobody outside has read the code yet. If you do and find something, please [open an issue](https://github.com/dpraanav558-glitch/blood-finance/issues).

## The requests

The scripts call the library with one line of text: `STYLE|kind|arguments`. The style is `P` for 1000000, `I` for 10,00,000 and `W` for 1,000,000. Rounding is a word such as `2h`: the places, and a letter (`e` half to even, `h` half away from 0, `z` half to 0, `t` cut off, `a` away from 0, `c` up, `f` down).

```sh
node proof/lab.mjs "I|emi|1000000|9|12|2h"
node proof/lab.mjs "P|irr|-5 10.5 1 -8 1"
node proof/lab.mjs "P|xirr|-10000@2024-01-01 9000@2025-01-01"
```

All kinds are in [`library/proof.blood`](library/proof.blood).
