# Carrying on with this library

Everything that somebody needs who takes over the work, on any computer. Read this page first, then [style.md](style.md) and [working.md](working.md). The next work is cut into batches in [next-parts.md](next-parts.md).

## What it will be

The most complete open library for finance **outside the stock market**, in which every result shows its working and every function is proven by a second calculation. It is for programs in any language, for spreadsheets, for assistants, and for people on the website.

- **The core** ([`finance/`](../../finance)) knows no country. It is finished with version 2.0, at about 1,170 functions.
- **Country packs** ([`packs/`](../../packs)) come on top. India is the only one for now. Its full list (income tax step by step, GST, company law, labour law, land, and so on) comes after 2.0.
- **Not in it:** live prices, trading tools, exotic options, models that fit prices on an options market.

## Where it stands

[`list.csv`](list.csv) has every item with its part, its area, its function names and its status. This counts it and checks that it is true:

```sh
node docs/make/list.mjs
```

| Part | What |
|---|---|
| 1.2 | Base maths: time value, returns, statistics, chance, forecasts, dates, taxes without a country |
| 1.3 | The accounts of one company |
| 1.4 | Groups, bonds and interest rates |
| 1.5 | Running a business |
| 1.6 | Projects, loans and everyday money |
| 1.7 | The value of a company, and startups |
| 1.8 | Deals, going public, project finance, funds, property, one report for a company |
| 1.9 | Insurance, pensions and banks |
| 2.0 | Finishing: see below |

1.2 to 1.6 are built and proven. **1.7 is next.**

The work happens on the branch `next`. The branch `main` is what the website and the packages show, so it stays at 1.1 until 2.0. All of 1.2 to 2.0 is published together.

## What was decided

These are settled. Don't change them without the owner.

| Question | Decision |
|---|---|
| Who builds | Three pairs at once: one builds, one tests without reading the code. One manager puts it together |
| Names | Plain words, and the well-known short names open the same function |
| Rules of a country | In data files, one for each law and year, each rule with its official page ([country-rules.md](country-rules.md)) |
| Licence | Apache 2.0 |
| How much comes back | `show`: `answer` for programs, `steps` for people, `full` for apps. With a link to the page, which can be switched off |
| Wrong input | A failure that says what is wrong and what would be right. Never a guess |
| Rounding | Exact inside, rounded once at the end. The user picks the rule, and a country pack brings the usual one |
| How numbers look | All usual styles. The country sets the usual one, and the user can change it |
| Counting days | All standards. The country sets the usual one |
| Publishing | Once, at 2.0 |
| Languages | English and Hindi, for the guide and for the working. The Hindi text stands in files of its own |
| What may be claimed | At 2.0 "the most complete open finance library outside the stock market that we could find", after looking again at other libraries. Never "the biggest" |

## What 2.0 still needs, besides the functions

- **The website**, in four parts: *Tools* (the finished result first, the working behind a button), *India*, *Try it* (every function) and *Get it*. A page for each function, made from the descriptions, and a search in normal words.
- **Hindi**: a table from each English sentence, with its numbers taken out, to the Hindi one. The translation comes last, when the English text is final.
- **A guide for assistants** that says which function answers which question.
- **The guide** made again from the descriptions, and the README with the new numbers.
- **Size**: the core as WebAssembly grows with each part. Where a service has a limit, such as 3 MB packed for a small Cloudflare Worker, it must be cut into several files by area. Measure it with each part.
- Packages on npm and PyPI, a release on GitHub, and a last look at other libraries before any claim.

## On your computer

You need [Blood](https://github.com/anomalyco/blood) 0.0.30, clang with `wasm-ld`, Node 20 or newer and Python 3.9 or newer.

```sh
git clone https://github.com/dpraanav558-glitch/blood-finance
cd blood-finance
git switch next
blood pkg fetch
blood check && blood lint && blood test                   # a few minutes; with --release much longer
sh connect/make.sh                                        # the core and everything that is made from it
blood build tool.exports --target wasm32-unknown-unknown --emit cdylib --dev -o tool/finance.wasm   # only the core, in seconds
blood build proof.run --target wasm32-unknown-unknown --emit cdylib --release -o proof/library.wasm
for p in $(cat proof/names.txt); do node proof/$p.mjs | tail -1; done
node docs/make/list.mjs
```

What each part of the connectors needs is in [connect.md](../connect.md). GitHub runs all of it after each push to `next`, and `proof/records/` keeps what every run found.

## House rules

- The one who commits is the owner of the repository, with the identity that is set. No tool is named as an author, in commits, in code or in texts.
- Short, plain English for a reader who is no expert.
- A number in a guide is one that a program printed. The checks compare them.
- Say what was not tested.
