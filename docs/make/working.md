# How a part is built

Two people build each part, and a third one puts the parts together. They can be three people, or one person on three days. What matters is that the one who tests **has not read the code**.

- **The builder** writes the functions, their tests and their description.
- **The tester** works the same answers out from the textbook, the standard or the law, in another language, and compares.
- **The manager** chooses what is built, reads everything, puts it together, runs all proofs and looks for what is odd.

Each pair takes some areas of [`list.csv`](list.csv), on a branch of its own. First read [`style.md`](style.md).

## The builder

For each function of your areas:

1. **The code** in `finance/AREA/NAME.blood`, several functions of one topic in one file. Above each public function stands its question, the rule it follows, where that rule comes from, and what it does not do.
2. **The tests** beside it in `NAME_tests.blood`: at least one example with numbers from a textbook, a standard or an official page (say which one), the edges, and the refusals. Few and good ones.
3. **The description** in `tool/functions/NAME.blood`, one entry each, and the group in `tool/catalog.blood`. The tester has only this. So it must say, in the inputs and in what it gives, everything that changes the number: what is rounded and when, which convention, what happens at the edges. Add `.known_as("pmt")` for short names that people know. The example must work, with its value.
4. **The list**: set its rows in `list.csv` to `done`.

Use what is there:

| For | Use |
|---|---|
| Exact sums that can't fail silently | `add`, `sub`, `mul`, `div`, `power`, `root`, `sum_of`, `exp`, `ln`, `normal`, `int`, `number` |
| A working | `start`, `put`, `remark`, `put_rounded`, `telling_places`, `w.cite` |
| A number in a formula that a later line uses again | `carried` |
| A ratio or a percentage as a value | `kept`; printed with `show` or `never_0` |
| Money | `settle(x, round)` rounds at the end and takes the noise of divisions away first; `tidy` only takes the noise away; `money` prints it |
| An engine | `Statement` with `new_table`, `words_cell`, `money_cell`, `number_cell` in `finance/base/statements.blood`; in `tool/` the helper `stated` |
| Inputs of a description | `tool/inputs.blood` and `tool/args.blood`: numbers, percents, dates, choices, lists, dated amounts, and rows with columns |

A good file to learn from is `finance/money/saving.blood` with `tool/functions/saving.blood`.

Rules that are easy to forget:

- All of `finance/` is one namespace. A helper that is not for everybody starts with a word of its own file (`trend_`, `stock_`). Look with `grep` whether a public name is taken.
- Every printed formula must give its printed result when somebody types it in, with the printed digits. The proofs do exactly that.
- Money is rounded once, at the end. Where a law or a schedule rounds every line, each line is rounded and the last one takes the rest.
- Every refusal says what is wrong and what would be right. There are limits for very large inputs, so that nothing runs for ever.
- No country in `finance/`. Where a method belongs to a standard, name it (IAS 2, IFRS 15). Where laws differ, it is an input.
- Results that only differ by the noise of the last digits must not look different: 0 is 0.
- Before you hand over: `blood check`, `blood lint` with 0 findings, `blood test finance`, `blood test tool`.

### What the testers found again and again

- **Noise.** A division leaves a rest near the 25th digit. Take it away (`tidy`, `settle`) before every rounding of a value, a line and a table cell, and before every comparison: equal costs, a cash flow of 0, a limit that is just reached. 850 "always up" is not 851.
- **All digits go on.** What is cut or rounded for the page is never the input of the next step.
- **The value is the last line** of the working, and a line has at least as many digits in its value as it prints.
- **Typed amounts** are rounded like all others when they have more decimals than `round`, in tables too. One that becomes 0 is refused where the text says "above 0".
- **A limit is never passed:** round first, then apply it.
- **Inputs that do nothing are refused.** Who types one believes that it counts.
- **Say it in the description:** every refusal and limit, exact borders and ties, when a line or a cell is left out, and the exact names of lines and tables.

## The tester

1. Read the descriptions, never the code and never the tests of the builder:
   `node tool/host.mjs tool/finance.wasm '{"catalog":true}'`
   Build it first with `blood build tool.exports --target wasm32-unknown-unknown --emit cdylib --dev -o tool/finance.wasm`. With `--dev` that takes seconds, with `--release` minutes.
2. Work out how each answer is found, from what you know of the textbook, the standard or the law. When the description does not say enough to know the right answer, that is a fault of the description.
3. Write `proof/NAME.mjs` with [`proof/kit.mjs`](../../proof/kit.mjs). At its top stands what it claims and how the right values are worked out. Use another way than the obvious one where there is one: count day by day, add up row by row, solve by halving.
4. For each function: at least 100 random cases over the whole range that makes sense, among them small, large, equal and zero values; the edges; the refusals; and something that must hold between two results (what goes in comes out, parts add up to the whole, a special case is another function).
5. Numbers printed in a book, a standard or an official page, as cases of their own, with the source in a comment. Only those that you are sure of.
6. It must find faults: `node proof/NAME.mjs --spoil` changes some replies on purpose. And try other seeds: `node proof/again.mjs NAME 2 4` while you work, and up to 20 before a release.
7. Add its name to `proof/names.txt`.
8. For each difference find out who is right, from the source and not from the code. Report the faults of the library with an example, what comes out, what is right and why. Don't change the library.

## The manager

1. Merges the branches, and reads what was built: is the question the one that people ask, is the convention the usual one, does a message help, does the text read well?
2. Runs everything together: `blood check`, `blood lint`, `blood test --release`, all proofs, the same with `--spoil`, and `node docs/make/list.mjs`.
3. Looks for what is odd: a function that is never refused, a proof with few cases, the same thing under two names, results that look right only because builder and tester made the same assumption.
4. Pushes, and waits for the run on GitHub.
