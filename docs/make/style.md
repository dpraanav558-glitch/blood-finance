# How this library is made

For everybody who adds something. How the work goes: [working.md](working.md). These choices were made before the large part of the library was built, because changing them later would break every program that uses it.

## Where things are

| Folder | What is in it |
|---|---|
| [`finance/`](../../finance) | The library. One folder for each area, all in the namespace `finance`. It knows no country and is not made for the stock market. |
| [`packs/`](../../packs) | What belongs to one country, each with its own version. `packs/india` is the first. How its rules are written: [country-rules.md](country-rules.md) |
| [`tool/`](../../tool) | The core of every way in. `tool/functions/` says for each function what it asks, what it needs and what it gives. |
| [`connect/`](../../connect) | The ways in: JavaScript, Python, Excel, Google Sheets, the web, C. None of them calculates anything. |
| [`proof/`](../../proof) | Every claim worked out a second time, and [what every run found](../../proof/records/README.md). |
| [`docs/`](..) | The guide. |
| [`page/`](../../page) | The website. |
| [`docs/make/list.csv`](list.csv) | Everything that is built and that is still to be built. |

## One function

- It answers **one question** that a person could ask, and the question stands above it in plain words.
- An **engine** is different: it takes a whole set of records or a whole model, such as a ledger, and gives several results that belong together.
- It calculates with exact decimals only. There is no floating point, no clock, no file and no network in it.
- It has no hidden choice. Anything that people do differently is an input.

## Names

- The main name is plain words in small letters: `savings_needed`, `price_index`. It says what comes out.
- A short name that everybody in finance uses may be the main name: `emi`, `npv`, `irr`.
- **Well-known short names work too.** `pmt` finds `payment`, and `sip` finds `savings_plan`. They stand in `known_as` in `tool/functions/`. A short name has the inputs of the main name, in the same order and the same units. Where Excel has another order, the help says so.
- A name is never used for two things, and a name that was published is never given a new meaning.
- A helper that only its own file needs starts with the word of that file: `tax_to_ten`, `bond_coupons`. All files of `finance/` share one namespace, so a plain name such as `total` would be taken.

## Inputs

- Rates are in percent: `9` is 9%. This holds everywhere, in and out.
- The same thing has the same name everywhere:

| Name | Meaning |
|---|---|
| `amount`, `loan`, `price` | money |
| `percent` | a rate for a year, in percent. For another time the name says it: `percent_month` |
| `years`, `months`, `count` | a length of time, or a number of payments |
| `from`, `to`, `on` | dates |
| `every` | how often: month, quarter, half-year, year |
| `amounts` | a list of money, in order |
| `round` | how the result is rounded |

- No input is called `show`, `as`, `link` or `style`: the ways in need these words.
- The order is: the money, the rate, the time, everything else, the rounding.

## Results

The library gives a `Worked`: the value, and every step with its formula. The ways in let the caller choose how much of it comes back, with one switch called `show`:

| `show` | What comes back | Who it is for |
|---|---|---|
| `answer` | the number, and nothing else | programs. It is what a program gets when it says nothing |
| `steps` | the working as text | people. The command, the page and assistants show this |
| `full` | every step as data: name, formula, value, note, source | apps that draw the working themselves |

With `steps` and `full` comes a **link** that opens the same working on the website. It stands in a field of its own, never inside the text or the number. The inputs stand behind a `#` in it, and a browser does not send that part to any server. `link: no` leaves it out, for one call or for all of them, and `link: "https://..."` puts another address in its place.

## The working

- A reader with a pocket calculator gets the printed result from the printed formula. Enough digits are printed for that.
- Each line has a name that does not change between versions, so that a program can look for it.
- A note says what a reader would ask: why this rule, which other way there is, what was left out.

## Rounding

Everything inside is exact. Money is rounded once, at the end, and the caller says how: to how many places, and half up, half even, always up or always down. A country pack knows what is usual in its country and offers that.

## Numbers and days

- All usual ways of writing numbers are there: 10,00,000.50, 1,000,000.50, 1.000.000,50, 1 000 000,50 and 1'000'000.50. A country pack sets the usual one, and the caller can choose another one. Data for programs is always plain: `1000000.50`.
- All usual ways of counting days are there. Wherever it changes the result, the caller names one. A country pack offers the usual one.

## When something is wrong

There is no guess, no 0, no infinity and no "not a number". There is a failure, and its text says **what is wrong, and what would be right**: `the rate must not be below 0; 8.5 means 8.5%`. When something is only strange and not wrong, it is calculated, and a note says what is strange.

## Languages

English and Hindi. The code has the English text only. The Hindi text stands in files of its own, where a sentence is found by its English form with the numbers taken out. A sentence without a translation stays English, and a test lists all of those.

## What belongs to a new function

1. The function in `finance/AREA/`, with its question, its rules and where they come from.
2. Its tests beside it, in `NAME_tests.blood`.
3. What it asks, needs and gives in `tool/functions/`, with an example. The guide, the website and all ways in are made from this.
4. Its proof in `proof/`: the same answer worked out in another way, in another language, by somebody who has not read the code. It asks `tool/`, so it proves the ways in as well.
5. Numbers from an official or published page in `proof/published.csv`, where there are some.
6. Its line in [`list.csv`](list.csv).
