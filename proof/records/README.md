# What the runs found

Every change and every day, GitHub runs the [proofs](../README.md). It deletes its logs after some time, so the results are written down here, good or bad. [`record.mjs`](../record.mjs) makes this page, and nobody writes it by hand.

**46 runs, 52,574,178 cases, 4 wrong.** The fixed cases are the same in every run and count each time. 15 runs failed. In 3 of them a proof found something wrong; in the others something else stopped, and the table says which part.

| File | What is in it |
|---|---|
| [`runs.csv`](runs.csv) | One line for each run: the commit, why it ran, the result, all cases, and the SHA-256 of its logs |
| [`2027-01.csv`](2027-01.csv) | One line for each proof in each run of that month: the seeds, the cases, and the SHA-256 of its output |
| [`2026-12.csv`](2026-12.csv) | One line for each proof in each run of that month: the seeds, the cases, and the SHA-256 of its output |

## Do it again

A seed is the number that decides the random cases. So anybody can repeat a run, also when its logs are gone:

```sh
git checkout COMMIT
blood build proof.run --target wasm32-unknown-unknown --emit cdylib --release -o proof/library.wasm
node proof/again.mjs tax 1000 1019
```

The last line runs one proof with the seeds 1000 to 1019. It prints the cases, and the same SHA-256 as the record. Runs before number 43 have the seeds and the number of cases, but no SHA-256 of the output.

## The runs

| Run | Day (UTC) | Version | Commit | Why | Result | Parts | Cases | Wrong |
|---|---|---|---|---|---|---|---|---|
| [51](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53296170955) | 2027-01-02 12:17 | 1.1.0 | [`c85b89d`](https://github.com/dpraanav558-glitch/blood-finance/commit/c85b89d) | every day | failure: more | 21 of 22 | 0 | 0 |
| [45](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53291666531) | 2027-01-02 11:34 | 1.1.0 | [`4b980eb`](https://github.com/dpraanav558-glitch/blood-finance/commit/4b980eb) | a change | failure: javascript (macos-latest, lts/*) | 17 of 18 | 0 | 0 |
| [44](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53291665240) | 2027-01-02 11:34 | 1.1.0 | [`4b980eb`](https://github.com/dpraanav558-glitch/blood-finance/commit/4b980eb) | by hand | good | 22 of 22 | 0 | 0 |
| [43](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53290452606) | 2027-01-02 11:23 | 1.1.0 | [`e11cbcd`](https://github.com/dpraanav558-glitch/blood-finance/commit/e11cbcd) | a change | failure: javascript (macos-latest, 18) | 17 of 18 | 0 | 0 |
| [42](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53283244445) | 2027-01-02 10:14 | 1.1.0 | [`8b50ae0`](https://github.com/dpraanav558-glitch/blood-finance/commit/8b50ae0) | a change | good | 18 of 18 | 363,152 | 0 |
| [41](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53282033347) | 2027-01-02 10:03 | 1.1.0 | [`0dcdcac`](https://github.com/dpraanav558-glitch/blood-finance/commit/0dcdcac) | by hand | good | 22 of 22 | 7,441,315 | 0 |
| [40](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53281874065) | 2027-01-02 10:01 | 1.1.0 | [`0dcdcac`](https://github.com/dpraanav558-glitch/blood-finance/commit/0dcdcac) | a change | good | 18 of 18 | 363,152 | 0 |
| [39](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53281870666) | 2027-01-02 10:01 | 1.1.0 | [`a0ce5a3`](https://github.com/dpraanav558-glitch/blood-finance/commit/a0ce5a3) | a change | failure: javascript (macos-latest, 18); javascript (macos-latest, lts/*); python (macos-latest, 3.14) | 15 of 18 | 363,152 | 0 |
| [38](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53281344872) | 2027-01-02 09:56 | 1.1.0 | [`030b96e`](https://github.com/dpraanav558-glitch/blood-finance/commit/030b96e) | a change | failure: javascript (macos-latest, latest); javascript (ubuntu-24.04, latest); javascript (windows-latest, latest) | 12 of 15 | 363,152 | 0 |
| [37](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53280046378) | 2027-01-02 09:43 | 1.0.0 | [`983931f`](https://github.com/dpraanav558-glitch/blood-finance/commit/983931f) | a change | good | 2 of 2 | 363,152 | 0 |
| [36](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53278575924) | 2027-01-02 09:29 | 1.0.0 | [`51d4a3a`](https://github.com/dpraanav558-glitch/blood-finance/commit/51d4a3a) | by hand | good | 5 of 5 | 7,441,546 | 0 |
| [35](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53278570764) | 2027-01-02 09:29 | 1.0.0 | [`51d4a3a`](https://github.com/dpraanav558-glitch/blood-finance/commit/51d4a3a) | a change | good | 2 of 2 | 363,152 | 0 |
| [34](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53278570248) | 2027-01-02 09:29 | 1.0.0 | [`735fa97`](https://github.com/dpraanav558-glitch/blood-finance/commit/735fa97) | a change | good | 2 of 2 | 363,152 | 0 |
| [33](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53270083385) | 2027-01-02 08:06 | 0.5.0 | [`718219c`](https://github.com/dpraanav558-glitch/blood-finance/commit/718219c) | a change | good | 2 of 2 | 343,493 | 0 |
| [32](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53270081536) | 2027-01-02 08:06 | 0.5.0 | [`718219c`](https://github.com/dpraanav558-glitch/blood-finance/commit/718219c) | by hand | good | 4 of 4 | 7,023,662 | 0 |
| [31](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53268369222) | 2027-01-02 07:49 | 0.5.0 | [`fe88358`](https://github.com/dpraanav558-glitch/blood-finance/commit/fe88358) | by hand | failure: more | 3 of 4 | 7,024,279 | 1 |
| [30](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53268358358) | 2027-01-02 07:49 | 0.5.0 | [`fe88358`](https://github.com/dpraanav558-glitch/blood-finance/commit/fe88358) | a change | good | 2 of 2 | 343,493 | 0 |
| [29](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53268357130) | 2027-01-02 07:49 | 0.5.0 | [`ac55cb2`](https://github.com/dpraanav558-glitch/blood-finance/commit/ac55cb2) | a change | good | 2 of 2 | 343,493 | 0 |
| [28](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53261122622) | 2027-01-02 06:37 | 0.4.0 | [`4809e6f`](https://github.com/dpraanav558-glitch/blood-finance/commit/4809e6f) | a change | good | 2 of 2 | 334,531 | 0 |
| [27](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53261121378) | 2027-01-02 06:37 | 0.4.0 | [`4809e6f`](https://github.com/dpraanav558-glitch/blood-finance/commit/4809e6f) | by hand | failure: more | 3 of 4 | 6,836,898 | 2 |
| [26](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53259522894) | 2027-01-02 06:21 | 0.4.0 | [`c2d86a7`](https://github.com/dpraanav558-glitch/blood-finance/commit/c2d86a7) | a change | good | 2 of 2 | 334,531 | 0 |
| [25](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53259521863) | 2027-01-02 06:21 | 0.4.0 | [`c2d86a7`](https://github.com/dpraanav558-glitch/blood-finance/commit/c2d86a7) | by hand | failure: more | 3 of 4 | 6,836,948 | 1 |
| [24](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53259498536) | 2027-01-02 06:21 | 0.4.0 | [`e32bad8`](https://github.com/dpraanav558-glitch/blood-finance/commit/e32bad8) | a change | good | 2 of 2 | 334,531 | 0 |
| [23](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53255939648) | 2027-01-02 05:45 | 0.2.1 | [`5690444`](https://github.com/dpraanav558-glitch/blood-finance/commit/5690444) | a change | good | 2 of 2 | 319,810 | 0 |
| [22](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53255632544) | 2027-01-02 05:42 | 0.2.1 | [`52fd92d`](https://github.com/dpraanav558-glitch/blood-finance/commit/52fd92d) | a change | good | 2 of 2 | 319,810 | 0 |
| [21](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53254820423) | 2027-01-02 05:34 | 0.2.1 | [`2ea6f92`](https://github.com/dpraanav558-glitch/blood-finance/commit/2ea6f92) | a change | good | 2 of 2 | 319,810 | 0 |
| [20](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53254360948) | 2027-01-02 05:29 | 0.2.1 | [`0d74f4a`](https://github.com/dpraanav558-glitch/blood-finance/commit/0d74f4a) | a change | good | 2 of 2 | 319,810 | 0 |
| [19](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53254065921) | 2027-01-02 05:26 | 0.2.1 | [`dedb580`](https://github.com/dpraanav558-glitch/blood-finance/commit/dedb580) | by hand | good | 3 of 3 | 328,810 | 0 |
| [18](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53254049493) | 2027-01-02 05:26 | 0.2.1 | [`dedb580`](https://github.com/dpraanav558-glitch/blood-finance/commit/dedb580) | a change | good | 2 of 2 | 319,810 | 0 |
| [17](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/53146647222) | 2027-01-01 13:42 | 0.2.0 | [`a8aabfc`](https://github.com/dpraanav558-glitch/blood-finance/commit/a8aabfc) | every day | failure: newest | 2 of 3 | 319,810 | 0 |
| [16](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52970416485) | 2026-12-31 13:09 | 0.2.0 | [`a8aabfc`](https://github.com/dpraanav558-glitch/blood-finance/commit/a8aabfc) | every day | failure: newest | 2 of 3 | 319,810 | 0 |
| [15](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52753879980) | 2026-12-30 12:52 | 0.2.0 | [`a8aabfc`](https://github.com/dpraanav558-glitch/blood-finance/commit/a8aabfc) | every day | failure: newest | 2 of 3 | 319,810 | 0 |
| [14](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52531849572) | 2026-12-29 13:34 | 0.2.0 | [`a8aabfc`](https://github.com/dpraanav558-glitch/blood-finance/commit/a8aabfc) | every day | failure: newest | 2 of 3 | 319,810 | 0 |
| [13](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52314204451) | 2026-12-28 14:21 | 0.2.0 | [`a8aabfc`](https://github.com/dpraanav558-glitch/blood-finance/commit/a8aabfc) | every day | good | 3 of 3 | 328,810 | 0 |
| [12](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52156489731) | 2026-12-27 19:01 | 0.2.0 | [`a8aabfc`](https://github.com/dpraanav558-glitch/blood-finance/commit/a8aabfc) | a change | good | 2 of 2 | 319,810 | 0 |
| [11](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52148482235) | 2026-12-27 17:56 | 0.1.0 | [`9045bb6`](https://github.com/dpraanav558-glitch/blood-finance/commit/9045bb6) | a change | good | 2 of 2 | 248,779 | 0 |
| [10](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52148118697) | 2026-12-27 17:53 | 0.1.0 | [`ce49855`](https://github.com/dpraanav558-glitch/blood-finance/commit/ce49855) | a change | good | 2 of 2 | 248,779 | 0 |
| [9](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52147768739) | 2026-12-27 17:50 | 0.1.0 | [`9bdba74`](https://github.com/dpraanav558-glitch/blood-finance/commit/9bdba74) | a change | good | 2 of 2 | 248,779 | 0 |
| [8](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52147439815) | 2026-12-27 17:47 | 0.1.0 | [`afd11d9`](https://github.com/dpraanav558-glitch/blood-finance/commit/afd11d9) | a change | good | 2 of 2 | 248,779 | 0 |
| [7](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52147013250) | 2026-12-27 17:43 | 0.1.0 | [`0e45950`](https://github.com/dpraanav558-glitch/blood-finance/commit/0e45950) | a change | good | 2 of 2 | 248,779 | 0 |
| [6](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52146710090) | 2026-12-27 17:41 | 0.1.0 | [`53539e5`](https://github.com/dpraanav558-glitch/blood-finance/commit/53539e5) | a change | failure: check | 1 of 2 | 248,779 | 0 |
| [5](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52146221464) | 2026-12-27 17:37 | 0.1.0 | [`d6f460f`](https://github.com/dpraanav558-glitch/blood-finance/commit/d6f460f) | a change | failure: check | 1 of 2 | 9,000 | 0 |
| [4](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52144312269) | 2026-12-27 17:21 |  | [`7e87159`](https://github.com/dpraanav558-glitch/blood-finance/commit/7e87159) | a change | good | 2 of 2 | 9,000 | 0 |
| [3](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52143565363) | 2026-12-27 17:15 |  | [`40c24fb`](https://github.com/dpraanav558-glitch/blood-finance/commit/40c24fb) | by hand | good | 3 of 3 | 18,000 | 0 |
| [2](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52143378003) | 2026-12-27 17:14 |  | [`40c24fb`](https://github.com/dpraanav558-glitch/blood-finance/commit/40c24fb) | a change | good | 2 of 2 | 9,000 | 0 |
| [1](https://github.com/dpraanav558-glitch/blood-finance/actions/runs/52142835847) | 2026-12-27 17:09 |  | [`ac5dd84`](https://github.com/dpraanav558-glitch/blood-finance/commit/ac5dd84) | a change | failure: check | 1 of 2 | 0 | 0 |

## All runs together, by proof

| Proof | Runs | Cases | Wrong |
|---|---|---|---|
| days | 37 | 15,938,640 | 0 |
| broken | 37 | 9,611,373 | 0 |
| sums | 37 | 8,164,000 | 0 |
| late | 31 | 4,090,892 | 0 |
| plans | 31 | 3,984,914 | 0 |
| bonds | 31 | 1,983,083 | 0 |
| steps | 37 | 1,726,856 | 1 |
| loans | 37 | 1,473,244 | 0 |
| company | 19 | 1,393,336 | 0 |
| leases | 31 | 671,061 | 0 |
| rates | 37 | 643,486 | 2 |
| worth | 19 | 639,678 | 1 |
| risk | 14 | 441,344 | 0 |
| second calculation | 41 | 369,000 | 0 |
| saving | 14 | 357,484 | 0 |
| startups | 9 | 257,054 | 0 |
| tax | 9 | 226,535 | 0 |
| options | 9 | 191,502 | 0 |
| india | 9 | 147,588 | 0 |
| report | 9 | 134,539 | 0 |
| second calculation, newest Blood | 9 | 81,000 | 0 |
| published | 37 | 33,273 | 0 |
| real filings against Arelle | 2 | 14,296 | 0 |
