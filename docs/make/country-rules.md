# The rules of a country

Tax rates and limits change every year. So they do not stand in the code. They stand in files that anybody can read and correct, one file for one law and one year, and every rule has its official page.

```
packs/india/
  rules/
    index.csv                  which files there are, and for which days
    income-tax/2026-27.csv     one law, one year
  income_tax.blood             how the tax is worked out. There is no rate in it
```

After a change of a file, `node packs/india/make.mjs` puts the files into the pack, because a library reads no files while it runs.

## The index

| Column | Meaning |
|---|---|
| `file` | where the rules stand |
| `law` | the short name that the code asks for |
| `title` | the name of the law |
| `place` | the country, or a state |
| `from`, `to` | the first and the last day. `to` stays empty as long as no end is known |
| `read_on` | when the official pages were last read |

Two files for the same law and the same place can't hold for the same day. For a day without a file there is no answer, and the message says for which days there is one.

## The rules

| Column | Meaning | Example |
|---|---|---|
| `rule` | the name that the code asks for | `standard deduction` |
| `who` | for whom it holds, with `;` between the conditions. Empty: for everybody | `old regime; age from 60` |
| `value` | a number without separators, or slabs | `75000`, or `0:0 400000:5 800000:10` |
| `unit` | `percent`, `INR`, `slabs`, `years`, `text` | `INR` |
| `law` | the law, when it is another one than that of the file | `Finance Act 2026` |
| `section` | the section in the law of today | `section 19` |
| `old_section` | the section in the law before, for people who know that one | `section 16` |
| `page` | the official page | `https://www.incometaxindia.gov.in/...` |
| `note` | what else a reader must know | `salary and pension` |

**Who a rule is for.** The code says what is true for a person, such as `old regime`, `resident`, `age from 60`. A rule fits when each of its conditions is among these. When several rules fit, the one with the most conditions wins. When two have equally many, the file is not clear, and there is a failure instead of a guess.

**Slabs.** `0:0 400000:5` means nothing up to 4,00,000, and 5% above it.

## Every year

1. Copy the file of last year under the name of the new year, and add it to the index.
2. Go through it rule by rule with the new law. Change the value, the section and the page.
3. `node packs/india/make.mjs`, then run the tests and the proofs. The years before must give what they gave.

The reader of these files is [`finance/rules/`](../../finance/rules/rules.blood). It knows no country, so a pack for another country needs no change of the library.
