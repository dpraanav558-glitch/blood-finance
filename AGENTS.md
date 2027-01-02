# For whoever writes code here

Read these first, in this order:

1. [docs/make/README.md](docs/make/README.md): the goal, what is settled, where it stands, and all commands.
2. [docs/make/working.md](docs/make/working.md): how a part is built and tested. The one who tests never reads the code.
3. [docs/make/style.md](docs/make/style.md): names, inputs, results, rounding, errors.
4. [docs/make/next-parts.md](docs/make/next-parts.md): the next work, cut into batches.

In short:

- Work on the branch `next`. `main` is the live website and stays at 1.1 until 2.0.
- `blood check`, `blood lint` with 0 findings, `blood test finance` and `blood test tool` before every commit.
- After a change in `tool/functions/`: `sh connect/make.sh`, and commit what it makes.
- Every new function needs a description, a test, a proof by a second calculation, and its row in `docs/make/list.csv`.
- No tool is named as an author, in commits, in code or in texts.
