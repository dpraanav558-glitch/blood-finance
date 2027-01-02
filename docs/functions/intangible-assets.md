# Intangible assets

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## amortisation

**How much is written off each year from a patent, a licence or another intangible asset (IAS 38)?** It gives the charge of that year; the table has all years. Equal parts over the life, or over legal_life when that is shorter or when it is given alone: (cost - residual) / life, rounded. When the first year has less than 12 months, it takes (cost - residual) / life x months / 12, rounded only at the end, and one more year follows at the end. The last year takes what is left. Without life and without legal_life nothing is written off, because its end cannot be seen; then the value is 0, and it must be tested for impairment every year.

| Input | |
|---|---|
| `cost` | What the asset cost, above 0 |
| `life` | How many years it will be used, from 1 to 200; leave it out when no end can be seen, or when only legal_life counts. May be left out |
| `legal_life` | How many years the contract or the law protects it. May be left out |
| `residual` | What it is still worth at the end, 0 most of the time. Left out: `0` |
| `months` | The months of the first year in which it was there, from 1 to 12. Left out: `12` |
| `year` | For which year; 1 is the first one, and after the last one it is 0. Left out: `1` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance amortisation --cost 1000000 --life 10 --legal_life 8 --months 6 --year 2
```

```
Amortisation of 1000000 over 8 years

Years

   year  value at the start  amortisation  value at the end
      1        10,00,000.00     62,500.00       9,37,500.00
      2         9,37,500.00   1,25,000.00       8,12,500.00
      3         8,12,500.00   1,25,000.00       6,87,500.00
      4         6,87,500.00   1,25,000.00       5,62,500.00
      5         5,62,500.00   1,25,000.00       4,37,500.00
      6         4,37,500.00   1,25,000.00       3,12,500.00
      7         3,12,500.00   1,25,000.00       1,87,500.00
      8         1,87,500.00   1,25,000.00         62,500.00
      9           62,500.00     62,500.00              0.00

  total                      10,00,000.00

Amortisation of 10,00,000 over 8 years

  life           the shorter one of 10 and 8 = 8
  amortisation   (10,00,000 - 0) / 8         = 1,25,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#amortisation?cost=1000000&life=10&legal_life=8&months=6&year=2)

## development_costs

**Which costs of research and development become an asset, and which are a cost of the year (IAS 38)?** It gives the asset: all costs of the kind development on the day ready or later. Development before that day, all research and all other costs are costs of the year, and they never become an asset later. Without ready nothing becomes an asset. Nothing is rounded.

| Input | |
|---|---|
| `costs` | What was spent; 1000 at most |
| in each row: `name` | What it was for |
| in each row: `date` | When |
| in each row: `amount` | How much, not below 0 |
| in each row: `kind` | What it was. `research` (looking for new knowledge), `development` (making a product or a process from it), `other` (training, advertising, general administration, mistakes at the start) |
| `ready` | The first day on which all six conditions held: it can be finished, you mean to finish it, you can use or sell it, it will bring money, you have the means to finish it, and its costs can be measured. May be left out |

```sh
blood-finance development_costs --costs 'Study=2026-04-10=400000=research;Design=2026-06-01=300000=development;Prototype=2026-09-15=700000=development;Training=2026-10-01=50000=other' --ready 2026-08-01
```

```
Costs of research and development

Costs

  cost       date           amount     asset  cost of the year
  Study      2026-04-10   4,00,000         0          4,00,000
  Design     2026-06-01   3,00,000         0          3,00,000
  Prototype  2026-09-15   7,00,000  7,00,000                 0
  Training   2026-10-01     50,000         0            50,000

  total                  14,50,000  7,00,000          7,50,000

Costs of research and development

  cost of the year   4,00,000 + 3,00,000 + 50,000 = 7,50,000
  asset              7,00,000                     = 7,00,000
                     development from 2026-08-01 on
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#development_costs?costs=Study%3D2026-04-10%3D400000%3Dresearch%3BDesign%3D2026-06-01%3D300000%3Ddevelopment%3BPrototype%3D2026-09-15%3D700000%3Ddevelopment%3BTraining%3D2026-10-01%3D50000%3Dother&ready=2026-08-01)

## goodwill_impairment

**Is the goodwill of a part of a company still worth what it stands for, and if not, how much is written off (IAS 36)?** It gives the goodwill that is written off in the books, rounded. Loss of the unit: goodwill / owned_percent x 100 + net_assets - recoverable, and 0 when that is not above 0. The goodwill takes as much of it as it can, and owned_percent of that is the loss in the books. What goes beyond the goodwill falls on the other assets; impairment_of_unit shares it out. A loss of goodwill never comes back.

| Input | |
|---|---|
| `goodwill` | The goodwill in the books, not below 0 |
| `net_assets` | The book value of all other assets of the unit, less its debts when recoverable is less them too |
| `recoverable` | What the whole unit can bring: the higher one of a sale less its costs and its use; not below 0 |
| `owned_percent` | Below 100 when the books hold only the goodwill of the part that you own: then it is first made up to the whole; above 0. Left out: `100` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance goodwill_impairment --goodwill 400000 --net_assets 1500000 --recoverable 1700000 --owned_percent 80
```

```
Goodwill test: goodwill 4,00,000, other assets 15,00,000, the unit can bring 17,00,000

  whole goodwill            4,00,000 / 80 x 100                      = 5,00,000
                            with the part of the other owners
  loss of the unit          5,00,000 + 15,00,000 - 17,00,000         = 3,00,000
  from the whole goodwill   the smaller one of 5,00,000 and 3,00,000 = 3,00,000
  for the other assets      3,00,000 - 3,00,000                      = 0
  goodwill left             4,00,000 - 2,40,000.00                   = 1,60,000
  goodwill written off      3,00,000 x 80 / 100                      = 2,40,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#goodwill_impairment?goodwill=400000&net_assets=1500000&recoverable=1700000&owned_percent=80)

## exploration_cost

**Which costs of searching for oil, gas or minerals become an asset (IFRS 6)?** It gives the asset at the end of the year. method=successful: places where something was found, and places not decided yet, are an asset; dry ones and general surveys are a cost of the year. method=full: all of them are an asset. When reserves and produced are given, the asset without the places not decided yet is written off by what was taken out: x produced / reserves, rounded.

| Input | |
|---|---|
| `places` | What was spent, by place; 1000 at most |
| in each row: `name` | The place or the work |
| in each row: `cost` | What was spent, not below 0 |
| in each row: `result` | What came out. `found` (enough to take it out), `dry` (nothing that pays), `open` (not known yet), `survey` (a general search that belongs to no place) |
| `method` | Which costs count; the law or the company's own rule says it. `successful` (only those that led to something (successful efforts)), `full` (all costs of the search (full cost)) |
| `reserves` | How much was in the ground at the start of the year, above 0. May be left out |
| `produced` | How much was taken out in the year, from 0 to reserves. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance exploration_cost --places 'North=5000000=found;East=2000000=dry;West=1000000=open;Maps=500000=survey' --method successful --reserves 1000000 --produced 100000
```

```
Cost of a search, successful efforts

Places

  place          cost         asset  cost of the year
  North  50,00,000.00  50,00,000.00              0.00
  East   20,00,000.00          0.00      20,00,000.00
  West   10,00,000.00  10,00,000.00              0.00
  Maps    5,00,000.00          0.00       5,00,000.00

  total  85,00,000.00  60,00,000.00      25,00,000.00

Cost of a search, successful efforts

  cost of the year                    20,00,000 + 5,00,000                           = 25,00,000
  asset before                        50,00,000 + 10,00,000                          = 60,00,000
  written off by what was taken out   (60,00,000 - 10,00,000) x 1,00,000 / 10,00,000 = 5,00,000.00
                                      without the places that are not decided yet
  asset                               60,00,000 - 5,00,000                           = 55,00,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#exploration_cost?places=North%3D5000000%3Dfound%3BEast%3D2000000%3Ddry%3BWest%3D1000000%3Dopen%3BMaps%3D500000%3Dsurvey&method=successful&reserves=1000000&produced=100000)

## software_cost

**Which costs of software or of a cloud service become an asset?** It gives the asset before any charge. Own software (control=yes): building, setting up and tailoring are an asset (IAS 38). A cloud service that you only use (control=no): only building of your own code is an asset; setting up is a cost of the year; tailoring by the supplier that cannot be had without the service is paid ahead and spread over the years. Planning, training and running are always a cost of the year. The table also has the cost of the first year, with asset / years and paid ahead / years, each rounded.

| Input | |
|---|---|
| `costs` | What was spent; 1000 at most |
| in each row: `name` | What it was for |
| in each row: `amount` | How much, not below 0 |
| in each row: `kind` | What it was. `planning` (choosing and planning), `building` (writing code that belongs to you, or buying the software), `setup` (setting up and testing), `tailoring` (changes made by the supplier inside the service), `training` (teaching people, and moving data), `running` (fees, help and upkeep of the year) |
| `control` | Do you own the software, or can you take it and run it yourself? |
| `years` | Over how many years it is written off, or the time of the contract; from 1 to 200 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance software_cost --costs 'Choice=50000=planning;Links to our systems=300000=building;Setup=200000=setup;Changes=100000=tailoring;Course=40000=training;Fee=600000=running' --control no --years 5
```

```
Costs of a cloud service

Costs

  cost                        amount        asset   paid ahead  cost of the year
  Choice                   50,000.00         0.00         0.00         50,000.00
  Links to our systems   3,00,000.00  3,00,000.00         0.00              0.00
  Setup                  2,00,000.00         0.00         0.00       2,00,000.00
  Changes                1,00,000.00         0.00  1,00,000.00              0.00
  Course                   40,000.00         0.00         0.00         40,000.00
  Fee                    6,00,000.00         0.00         0.00       6,00,000.00

  total                 12,90,000.00  3,00,000.00  1,00,000.00       8,90,000.00

Costs of a cloud service

  cost at once                  of 12,90,000 in all                        = 8,90,000
  paid ahead                    changes by the supplier inside its service = 1,00,000
  asset written off in a year   3,00,000 / 5                               = 60,000.00
  paid ahead used in a year     1,00,000 / 5                               = 20,000.00
  cost of the first year        8,90,000 + 60,000 + 20,000                 = 9,70,000
  asset                         building of own code                       = 3,00,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#software_cost?costs=Choice%3D50000%3Dplanning%3BLinks%20to%20our%20systems%3D300000%3Dbuilding%3BSetup%3D200000%3Dsetup%3BChanges%3D100000%3Dtailoring%3BCourse%3D40000%3Dtraining%3BFee%3D600000%3Drunning&control=no&years=5)
