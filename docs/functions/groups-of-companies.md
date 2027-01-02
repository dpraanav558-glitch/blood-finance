# Groups of companies

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## purchase_price

**What does a buyer pay for a company, in the sense of the books (IFRS 3)?** It gives the price (consideration transferred): cash + shares x share_price + what is paid later, at today's value + earn_out + other. What is paid later: later / (1 + later_percent / 100)^later_years. The shares and the later payment are each rounded, and then all is added. The costs of the deal are not a part of the price: they go into the profit, and the working shows them only.

| Input | |
|---|---|
| `cash` | The money that is paid at once, not below 0 |
| `shares` | How many own shares are given, not below 0. Left out: `0` |
| `share_price` | What one of them is worth on the day control begins, not below 0. Left out: `0` |
| `later` | Money that is paid later for certain, not below 0. Left out: `0` |
| `later_percent` | The yearly rate that brings it to today's value, from 0 to 1000. Left out: `0` |
| `later_years` | In how many years it is paid, at most 200. Left out: `0` |
| `earn_out` | What may have to be paid when goals are met, at its fair value today and not at its most; not below 0. Left out: `0` |
| `other` | The fair value of anything else that is given; not below 0. Left out: `0` |
| `costs` | Fees of lawyers, banks and auditors; not below 0. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance purchase_price --cash 5000000 --shares 100000 --share_price 42 --later 1100000 --later_percent 10 --later_years 1 --earn_out 300000 --costs 150000
```

```
Price of a company

  own shares            1,00,000 x 42                                = 42,00,000.00
  later payment today   11,00,000 / (1 + 10 / 100)^1                 = 10,00,000.00
  costs of the deal     1,50,000                                     = 1,50,000
                        they are not a part of the price and go into the profit
  price                 50,00,000 + 42,00,000 + 10,00,000 + 3,00,000 = 1,05,00,000
                        the earn-out counts at its fair value today; what it turns out to be later does not change the price
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#purchase_price?cash=5000000&shares=100000&share_price=42&later=1100000&later_percent=10&later_years=1&earn_out=300000&costs=150000)

## fair_value_allocation

**What was found in a company that was bought, at which values, and how much goodwill is left (purchase price allocation, IFRS 3)?** It gives the goodwill: price + others_value - the fair values of all items + deferred tax. Below 0 it is a gain from a cheap purchase. Each item that the company has is above 0, and each one that it owes is below 0. Deferred tax is (all fair values - all book values) x tax_percent / 100, rounded: a liability when above 0, an asset when below 0; for that the book values count as the values for the tax law, and goodwill gets no deferred tax. The table has each item with its book value, its fair value and the difference, then deferred tax, and the net assets as the total. Also known as `ppa`.

| Input | |
|---|---|
| `price` | What was paid, not below 0 |
| `items` | What the company has and owes; also what was not in its own books, such as a brand, with a book value of 0. 200 at most |
| in each row: `name` | What it is; each name once |
| in each row: `book` | Its value in the books of the company; a debt is below 0 |
| in each row: `fair` | Its fair value; a debt is below 0 |
| `others_value` | The share of outside owners in the company, as it is put into the books; 0 when all of it is bought. Left out: `0` |
| `tax_percent` | The tax rate for deferred tax, from 0 to 100. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance fair_value_allocation --price 900000 --items 'Land=200000=350000;Machines=300000=280000;Brand=0=170000;Loan=-250000=-250000' --tax_percent 25
```

```
What was found in a company bought for 900000

Values

  item          in its books  fair value  difference
  Land              2,00,000    3,50,000    1,50,000
  Machines          3,00,000    2,80,000     -20,000
  Brand                    0    1,70,000    1,70,000
  Loan             -2,50,000   -2,50,000           0
  deferred tax             0  -75,000.00  -75,000.00

  net assets        2,50,000    4,75,000    2,25,000

What was found in a company bought for 9,00,000

  in its books   2,00,000 + 3,00,000 - 2,50,000            = 2,50,000
  fair values    3,50,000 + 2,80,000 + 1,70,000 - 2,50,000 = 5,50,000
  deferred tax   3,00,000 x 25 / 100                       = 75,000.00
                 a liability, because the values for the tax law stay lower
  net assets     5,50,000 - 75,000                         = 4,75,000
  goodwill       9,00,000 - 4,75,000                       = 4,25,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#fair_value_allocation?price=900000&items=Land%3D200000%3D350000%3BMachines%3D300000%3D280000%3BBrand%3D0%3D170000%3BLoan%3D-250000%3D-250000&tax_percent=25)

## goodwill

**How much goodwill comes from buying a company?** It gives the goodwill: price + the share of the outside owners + old_share - net_assets (IFRS 3, paragraph 32). Below 0 it is a gain from a cheap purchase. The share of the outside owners is others_value, or net_assets x (100 - owned_percent) / 100, rounded; with others_value and owned_percent=100 it is refused.

| Input | |
|---|---|
| `price` | What was paid for the shares bought now, not below 0 |
| `net_assets` | The fair value of what the company owns less what it owes on that day, without goodwill, all of it and not only the part that is bought; it can be below 0 |
| `owned_percent` | How much of the company the buyer owns after the purchase, with old shares, above 0 and at most 100. Left out: `100` |
| `others_value` | What the share of the outside owners is worth on that day, not below 0 (full goodwill). Left out, they get their part of net_assets (partial goodwill). May be left out |
| `old_share` | The fair value of shares that the buyer had before, not below 0. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance goodwill --price 800000 --net_assets 900000 --owned_percent 80
```

```
Goodwill of a company, 80% owned

  share of the outside owners   9,00,000 x 20 / 100            = 1,80,000.00
                                their part of the net assets, so the goodwill is only that of the buyer (partial goodwill)
  goodwill                      8,00,000 + 1,80,000 - 9,00,000 = 80,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#goodwill?price=800000&net_assets=900000&owned_percent=80)

## bargain_purchase

**How large is the gain when a company is bought for less than it is worth?** It gives the gain: net_assets + corrections - price - others - old_share, and 0 when that is not above 0, because then the rest is goodwill and the working shows it. IFRS 3 (paragraph 36) wants everything looked at again first; corrections has what that changed. Under IFRS the gain goes into the profit; some laws put it into equity. Nothing is rounded.

| Input | |
|---|---|
| `price` | What was paid, not below 0 |
| `net_assets` | The fair value of what the company owns less what it owes on that day, without goodwill, all of it and not only the part that is bought; it can be below 0 |
| `others` | The share of outside owners, as it is put into the books; not below 0. Left out: `0` |
| `old_share` | The fair value of shares that the buyer had before, not below 0. Left out: `0` |
| `corrections` | What the second look changed; 100 at most. May be left out |
| in each row: `name` | What was corrected |
| in each row: `amount` | What it adds to the net assets, below 0 when it makes them smaller |

```sh
blood-finance bargain_purchase --price 600000 --net_assets 900000 --others 180000 --corrections 'Claim of a customer=-20000'
```

```
Gain of a cheap purchase

  net assets looked at again       9,00,000 - 20,000              = 8,80,000
  worth more than what was given   8,80,000 - 6,00,000 - 1,80,000 = 1,00,000
  gain                             1,00,000                       = 1,00,000
                                   into the profit under IFRS 3; some laws put it into equity as a capital reserve
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bargain_purchase?price=600000&net_assets=900000&others=180000&corrections=Claim%20of%20a%20customer%3D-20000)

## minority_interest

**What belongs to the outside owners of a company in the group?** It gives the share of the outside owners (non-controlling interest) at the end of the year: opening + their part of the profit + their part of other_income - their part of the dividends. Their part is (100 - owned_percent) / 100, each one rounded. The profit for it is profit + corrections. It may fall below 0, because outside owners bear losses too (IFRS 10, B94). Also known as `nci`.

| Input | |
|---|---|
| `owned_percent` | How much of the company the group owns, from 0 to 100 |
| `opening` | The share of the outside owners at the start of the year, or on the day of the purchase |
| `profit` | The profit of the company for the year, below 0 for a loss |
| `corrections` | What the group changes in that profit: below 0 for extra depreciation on fair values and for profit in goods that this company sold inside the group and that are still in stock. Left out: `0` |
| `other_income` | Its other comprehensive income. Left out: `0` |
| `dividends` | All dividends that the company paid, not below 0. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance minority_interest --owned_percent 80 --opening 180000 --profit 150000 --corrections -10000 --dividends 50000
```

```
Outside owners of a company, 80% owned by the group

  outside owners             100 - 80                   = 20%
  profit for the group       1,50,000 - 10,000          = 1,40,000
  their part of the profit   1,40,000 x 20 / 100        = 28,000.00
  their dividends            50,000 x 20 / 100          = 10,000.00
  share at the end           1,80,000 + 28,000 - 10,000 = 1,98,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#minority_interest?owned_percent=80&opening=180000&profit=150000&corrections=-10000&dividends=50000)

## intragroup_removal

**What is left of sales, costs and debts when deals inside the group are taken out?** It gives the sales of the group: all sales less the sales inside. The table has sales, costs, gross profit, receivables and payables, for each company, what is taken out, and the group. Costs of the group: all costs - sales inside + in_stock of all deals - in_opening of all deals. Receivables and payables both fall by unpaid. Nothing is rounded. It is refused when a company's sales, receivables or payables are smaller than what is taken out of them.

| Input | |
|---|---|
| `companies` | The companies of the group; 50 at most |
| in each row: `name` | The company; each name once |
| in each row: `sales` | Its sales, not below 0 |
| in each row: `costs` | The cost of its sales, not below 0 |
| in each row: `receivables` | What customers owe it, not below 0. Left out: `0` |
| in each row: `payables` | What it owes suppliers, not below 0. Left out: `0` |
| `inside` | The deals inside the group; 200 at most |
| in each row: `from` | The company that sold |
| in each row: `to` | The company that bought |
| in each row: `sales` | What was sold in the year, not below 0 |
| in each row: `unpaid` | What is not paid yet at the end, not below 0. Left out: `0` |
| in each row: `in_stock` | The profit of the seller in goods that the buyer still has at the end; unrealised_profit gives it. Left out: `0` |
| in each row: `in_opening` | The same at the start of the year. Left out: `0` |

```sh
blood-finance intragroup_removal --companies 'Parent=1000000=700000=150000=90000;Daughter=600000=450000=80000=70000' --inside Parent=Daughter=200000=30000=10000
```

```
2 companies of a group without the deals between them

Group

  what             Parent  Daughter  taken out      group
  sales         10,00,000  6,00,000  -2,00,000  14,00,000
  costs          7,00,000  4,50,000  -1,90,000   9,60,000
  gross profit   3,00,000  1,50,000    -10,000   4,40,000
  receivables    1,50,000    80,000    -30,000   2,00,000
  payables         90,000    70,000    -30,000   1,30,000

2 companies of a group without the deals between them

  sales          10,00,000 + 6,00,000 - 2,00,000 = 14,00,000
  costs          7,00,000 + 4,50,000 - 1,90,000  = 9,60,000
                 what was bought inside comes off; profit still in stock at the end is added, and that at the start taken off
  gross profit   14,00,000 - 9,60,000            = 4,40,000
  receivables    1,50,000 + 80,000 - 30,000      = 2,00,000
  payables       90,000 + 70,000 - 30,000        = 1,30,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#intragroup_removal?companies=Parent%3D1000000%3D700000%3D150000%3D90000%3BDaughter%3D600000%3D450000%3D80000%3D70000&inside=Parent%3DDaughter%3D200000%3D30000%3D10000)

## unrealised_profit

**How much profit is still in goods that one company of a group sold to another one?** It gives the profit in the goods that are still in stock at the end, rounded: in_stock x percent / 100 when percent is a part of the price, and in_stock x percent / (100 + percent) when it was put on the cost. The working also has the same for opening_stock, the change of the year (end - start, by which the profit of the group is smaller), who bears the change, and the deferred tax on the profit at the end. seller=parent: the owners of the parent bear all of it. seller=subsidiary: outside owners bear the change x (100 - owned_percent) / 100, rounded.

| Input | |
|---|---|
| `in_stock` | The goods still there at the end, at the price inside the group; not below 0 |
| `percent` | The profit of the seller, from 0; at most 100 with of=price and at most 1000 with of=cost |
| `of` | What the percentage is taken of. `price` (of the selling price (margin)), `cost` (of the cost (markup)) |
| `seller` | Who sold. `parent` (the parent company), `subsidiary` (the company that is owned); left out: `parent` |
| `owned_percent` | How much of the subsidiary the group owns, from 0 to 100. Left out: `100` |
| `opening_stock` | The goods that were there at the start, at the price inside the group; not below 0. Left out: `0` |
| `tax_percent` | The tax rate of the buyer, for deferred tax; from 0 to 100. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance unrealised_profit --in_stock 120000 --percent 25 --of cost --seller subsidiary --owned_percent 80 --opening_stock 50000
```

```
Profit in goods sold inside a group

  profit at the end                       1,20,000 x 25 / (100 + 25) = 24,000.00
                                          it comes off the stock of the group
  profit at the start                     50,000 x 25 / (100 + 25)   = 10,000.00
                                          earned this year, because these goods were sold on
  the profit of the group is smaller by   24,000 - 10,000            = 14,000
  outside owners bear                     14,000 x (100 - 80) / 100  = 2,800.00
  owners of the parent bear               14,000 - 2,800             = 11,200
  deferred tax at the end                 24,000 x 0 / 100           = 0.00
                                          an asset
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#unrealised_profit?in_stock=120000&percent=25&of=cost&seller=subsidiary&owned_percent=80&opening_stock=50000)

## step_acquisition

**What happens when a buyer who has some shares buys more and gets control (IFRS 3)?** It gives the goodwill: price + old_fair + the share of the outside owners - net_assets; below 0 it is a gain from a cheap purchase. The outside owners have 100 - old_percent - new_percent; their share is others_value, or that part of net_assets, rounded. The working also has the gain or loss on the old shares, old_fair - old_book + recycled, which goes into the profit.

| Input | |
|---|---|
| `old_percent` | How much the buyer had before, above 0 |
| `old_book` | What these shares stand for in the books, not below 0 |
| `old_fair` | Their fair value on the day control begins, not below 0 |
| `new_percent` | How much is bought now, above 0; together at most 100 |
| `price` | What is paid for it, not below 0 |
| `net_assets` | The fair value of what the company owns less what it owes on that day, without goodwill, all of it and not only the part that is bought; it can be below 0 |
| `others_value` | What the share of the outside owners is worth on that day, not below 0 (full goodwill). Left out, they get their part of net_assets (partial goodwill). May be left out |
| `recycled` | Earlier gains in equity (other comprehensive income) that now go to the profit, below 0 for losses; for shares kept at fair value through equity it is 0, because they never go there. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance step_acquisition --old_percent 30 --old_book 300000 --old_fair 360000 --new_percent 40 --price 520000 --net_assets 1000000
```

```
40% bought on top of 30%

  gain on the old shares        3,60,000 - 3,00,000                        = 60,000
                                into the profit
  owned now                     30 + 40                                    = 70%
  share of the outside owners   10,00,000 x 30 / 100                       = 3,00,000.00
                                their part of the net assets, so the goodwill is only that of the buyer (partial goodwill)
  goodwill                      5,20,000 + 3,60,000 + 3,00,000 - 10,00,000 = 1,80,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#step_acquisition?old_percent=30&old_book=300000&old_fair=360000&new_percent=40&price=520000&net_assets=1000000)

## part_disposal

**What is the gain when so much of a company is sold that control is lost (IFRS 10)?** It gives the gain for the owners of the parent, below 0 for a loss: price + kept_value + others - net_assets - goodwill + recycled. The part that is kept starts again at its fair value. Nothing is rounded. When control stays, there is no gain in the profit; ownership_change does that.

| Input | |
|---|---|
| `price` | What is received for the part sold, less the costs of the sale; not below 0 |
| `net_assets` | All net assets of the company in the accounts of the group on that day, without goodwill, 100% of them; can be below 0 |
| `goodwill` | The goodwill of the company that is still in the accounts of the group, not below 0. Left out: `0` |
| `others` | The share of the outside owners on that day; it goes away; can be below 0. Left out: `0` |
| `kept_value` | The fair value of the shares that are kept; 0 when everything is sold. Left out: `0` |
| `recycled` | Gains in equity (other comprehensive income) of this company that now go to the profit, such as the currency translation reserve; below 0 for losses. Left out: `0` |

```sh
blood-finance part_disposal --price 900000 --net_assets 1000000 --goodwill 150000 --others 200000 --kept_value 300000 --recycled 20000
```

```
A company is sold and control is lost

  what comes in    9,00,000 + 3,00,000 + 2,00,000 = 14,00,000
                   the price, the kept shares at their fair value, and the share of the outside owners, which goes away
  what goes away   10,00,000 + 1,50,000           = 11,50,000
  gain             14,00,000 - 11,50,000 + 20,000 = 2,70,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#part_disposal?price=900000&net_assets=1000000&goodwill=150000&others=200000&kept_value=300000&recycled=20000)

## ownership_change

**What changes when the parent buys or sells a part of a company and keeps control (IFRS 10, paragraph 23)?** It gives what is added to the equity of the parent's owners, below 0 when it falls. Nothing goes into the profit. When more is bought: others x (after_percent - before_percent) / (100 - before_percent) - price. When a part is sold: price - net_assets x (before_percent - after_percent) / 100. The amount that moves between the owners and the outside owners is rounded. The working also has the share of the outside owners afterwards.

| Input | |
|---|---|
| `before_percent` | How much the parent owned before, above 0 and at most 100 |
| `after_percent` | How much it owns afterwards, above 0 and at most 100; not the same as before |
| `price` | What is paid or received, not below 0 |
| `others` | The share of the outside owners before, as it stands in the accounts; 0 when before_percent is 100. Left out: `0` |
| `net_assets` | Needed when a part is sold: all net assets of the company in the accounts of the group, with the goodwill when the outside owners get a part of it. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance ownership_change --before_percent 80 --after_percent 90 --price 150000 --others 240000
```

```
The share of the parent goes from 80% to 90%

  leaves the outside owners                2,40,000 x (90 - 80) / (100 - 80) = 1,20,000.00
  share of the outside owners afterwards   2,40,000 - 1,20,000               = 1,20,000
  equity of the parent's owners            1,20,000 - 1,50,000               = -30,000
                                           straight into equity; nothing of it is profit
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#ownership_change?before_percent=80&after_percent=90&price=150000&others=240000)

## reverse_acquisition

**What was paid, and how much goodwill is there, when the company that gives out the shares is really the one that was taken over (IFRS 3, B19 to B27)?** It gives the goodwill: price - net_assets, below 0 for a gain. The company that gives out shares (the legal parent) counts as bought, and the other one as the buyer. The price is what the real buyer would have had to give for the same result: target_shares x parent_shares / new_shares of its own shares, times target_price; rounded once. All owners of the target must have exchanged their shares. The working also has the part of all shares that the owners of the target hold afterwards. Also known as `reverse_merger`.

| Input | |
|---|---|
| `parent_shares` | The shares of the legal parent before the deal, above 0 |
| `new_shares` | The shares that it gives to the owners of the other company, above 0 |
| `target_shares` | The shares of the other company, the real buyer, above 0 |
| `target_price` | What one share of the other company is worth, above 0 |
| `net_assets` | The fair value of what the legal parent owns less what it owes, without goodwill; can be below 0 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance reverse_acquisition --parent_shares 100 --new_shares 150 --target_shares 60 --target_price 40 --net_assets 1300
```

```
A company takes over the one that gives out the shares

  owners of the target hold    150 / (100 + 150) x 100 = 60%
  shares it would have given   60 x 100 / 150          = 40
                               with so many own shares the owners would have got the same parts
  price                        60 x 100 / 150 x 40     = 1,600.00
  goodwill                     1,600 - 1,300           = 300
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#reverse_acquisition?parent_shares=100&new_shares=150&target_shares=60&target_price=40&net_assets=1300)

## equity_method

**What does a share in an associate stand for in the books, year by year (IAS 28)?** It gives the value in the books at the end of the last year. First day: the cost, or percent of net_assets (rounded) when that is more; the difference is then a gain of the first year. Each year, in this order: + percent of the profit, + percent of other_income (each rounded), - percent of the dividends (rounded), - impairment. The value never falls below 0. A loss that is too much for it is only noted, and later gains first make up for what was noted before they count again. Where the dividends are more than what is left, the rest is income. An impairment may not be more than the value. The table has each year, and a goodwill inside the cost is in the working; it is not written off by itself.

| Input | |
|---|---|
| `cost` | What the shares cost, not below 0 |
| `percent` | How much of the associate is owned, above 0 and at most 100; most of the time from 20 to 50 |
| `net_assets` | The fair value of all net assets of the associate on the day of the purchase; can be below 0 |
| `years` | The years in order; 100 at most |
| in each row: `name` | The year |
| in each row: `profit` | The whole profit of the associate, below 0 for a loss; already less extra depreciation on fair values and profit in goods not sold on yet |
| in each row: `other_income` | Its other comprehensive income. Left out: `0` |
| in each row: `dividends` | All dividends that it paid, not below 0. Left out: `0` |
| in each row: `impairment` | A write-down of the shares in your own books at the end of the year, not below 0. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance equity_method --cost 500000 --percent 30 --net_assets 1500000 --years '2025=200000==50000;2026=-100000=20000'
```

```
30% of an associate, bought for 500000

Years

  year  at the start      profit  other income  not counted  dividends  dividends as income  impairment   at the end  losses noted
  2025   5,00,000.00   60,000.00          0.00         0.00  15,000.00                 0.00        0.00  5,45,000.00          0.00
  2026   5,45,000.00  -30,000.00      6,000.00         0.00       0.00                 0.00        0.00  5,21,000.00          0.00

30% of an associate, bought for 5,00,000

  share of the net assets    15,00,000 x 30 / 100       = 4,50,000.00
  goodwill inside the cost   5,00,000 - 4,50,000        = 50,000
                             it stays in the value and is not written off by itself
  2025                       5,00,000 + 60,000 - 15,000 = 5,45,000
  2026                       5,45,000 - 30,000 + 6,000  = 5,21,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#equity_method?cost=500000&percent=30&net_assets=1500000&years=2025%3D200000%3D%3D50000%3B2026%3D-100000%3D20000)

## joint_venture

**What does a share in a joint venture stand for in the books, when a part of it was paid with an asset (IFRS 11, IAS 28)?** It gives the value in the books at the end of the first year, by the equity method: cash + asset_fair - own part of the gain + percent of the profit + the own part that counts this year - percent of the dividends. The gain on the asset is asset_fair - asset_book; the own part of it, gain x percent / 100, has not been earned yet, and it counts over the life of the asset in equal parts, one of them each year (own part / life). A loss counts at once and in full. The working has the gain that counts on the first day. The own part, each part of a year, of the profit and of the dividends is rounded. The value does not fall below 0, and a note says what is left out.

| Input | |
|---|---|
| `percent` | The share in the joint venture, above 0 and below 100 |
| `cash` | The money that was paid in, not below 0 |
| `profit` | The whole profit of the joint venture in the year, below 0 for a loss |
| `dividends` | All dividends that it paid, not below 0. Left out: `0` |
| `asset_book` | What the asset that was brought in stood for in your books, not below 0. Left out: `0` |
| `asset_fair` | Its fair value, not below 0. Left out: `0` |
| `life` | Over how many years the joint venture uses the asset, at most 200; 0 when nothing counts this year, as for land. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance joint_venture --percent 50 --cash 200000 --profit 120000 --dividends 40000 --asset_book 300000 --asset_fair 500000 --life 10
```

```
50% of a joint venture

  gain on the asset                   5,00,000 - 3,00,000                 = 2,00,000
  own part of the gain                2,00,000 x 50 / 100                 = 1,00,000.00
                                      not earned yet, because the asset is still partly your own
  gain that counts on the first day   2,00,000 - 1,00,000                 = 1,00,000
  own part that counts this year      1,00,000 / 10                       = 10,000.00
  on the first day                    2,00,000 + 5,00,000 - 1,00,000      = 6,00,000
  share of the profit                 1,20,000 x 50 / 100                 = 60,000.00
  share of the dividends              40,000 x 50 / 100                   = 20,000.00
  at the end of the year              6,00,000 + 60,000 + 10,000 - 20,000 = 6,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#joint_venture?percent=50&cash=200000&profit=120000&dividends=40000&asset_book=300000&asset_fair=500000&life=10)

## joint_operation

**How does a part of a joint operation stand in the own books, line by line (IFRS 11, paragraph 20)?** It gives the profit with the part of the joint operation: all income less all expenses. Each line is the own amount + joint x its percentage / 100, the part rounded. The table has each line, and the working has assets, liabilities, equity, income and expenses. A line whose share is another one in the contract has its own percentage.

| Input | |
|---|---|
| `percent` | The share in the joint operation, from 0 to 100 |
| `lines` | The lines; 500 at most |
| in each row: `name` | The line; each name once |
| in each row: `kind` | What it is. `asset` (what the business has), `liability` (what it owes), `equity` (what belongs to the owner), `income` (what it earned), `expense` (what it cost) |
| in each row: `own` | The amount in the own books, without the joint operation; not turned around: an expense is above 0. Left out: `0` |
| in each row: `joint` | The whole amount in the books of the joint operation. Left out: `0` |
| in each row: `percent` | The share in this line, from 0 to 100, when it is another one. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance joint_operation --percent 40 --lines 'Plant=asset=500000=1000000;Loan=liability=100000=300000;Sales=income=800000=600000;Costs=expense=600000=450000'
```

```
Own books with 40% of a joint operation

Lines

  line   kind            own  joint operation  share in percent         part   together
  Plant  asset      5,00,000        10,00,000                40  4,00,000.00   9,00,000
  Loan   liability  1,00,000         3,00,000                40  1,20,000.00   2,20,000
  Sales  income     8,00,000         6,00,000                40  2,40,000.00  10,40,000
  Costs  expense    6,00,000         4,50,000                40  1,80,000.00   7,80,000

Own books with 40% of a joint operation

  part of Plant   10,00,000 x 40 / 100 = 4,00,000.00
  Plant           5,00,000 + 4,00,000  = 9,00,000
  part of Loan    3,00,000 x 40 / 100  = 1,20,000.00
  Loan            1,00,000 + 1,20,000  = 2,20,000
  part of Sales   6,00,000 x 40 / 100  = 2,40,000.00
  Sales           8,00,000 + 2,40,000  = 10,40,000
  part of Costs   4,50,000 x 40 / 100  = 1,80,000.00
  Costs           6,00,000 + 1,80,000  = 7,80,000
  assets          9,00,000             = 9,00,000
  liabilities     2,20,000             = 2,20,000
  equity          0                    = 0
  income          10,40,000            = 10,40,000
  expenses        7,80,000             = 7,80,000
  profit          10,40,000 - 7,80,000 = 2,60,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#joint_operation?percent=40&lines=Plant%3Dasset%3D500000%3D1000000%3BLoan%3Dliability%3D100000%3D300000%3BSales%3Dincome%3D800000%3D600000%3BCosts%3Dexpense%3D600000%3D450000)

## common_control_merger

**How do the books look after two companies of the same owner are merged (pooling of interests)?** It gives what the merger adds to the reserves, below 0 when it takes from them: the share capital of the merged company - what is given for it (new_capital + cash). Everything is added at its book value; there is no goodwill, and the reserves stay what they were. The table has each line for the buyer, the merged company, what changes, and together. The capital of the merged company goes away, new_capital joins as the line "new shares", what the merger adds to the reserves is the line "reserve from the merger", cash comes off the line cash_line, and debts between the two come off both sides. Nothing is rounded. It is refused when one of the two balance sheets does not balance: assets = liabilities + capital + reserves.

| Input | |
|---|---|
| `lines` | Both balance sheets; 500 lines at most |
| in each row: `name` | The line; each name once |
| in each row: `kind` | What it is. `asset` (what a company has), `liability` (what it owes), `capital` (its share capital), `reserve` (its reserves and profits; a loss is below 0) |
| in each row: `buyer` | The amount of the company that goes on. Left out: `0` |
| in each row: `merged` | The amount of the company that is merged into it. Left out: `0` |
| `new_capital` | The face value of the new shares given to the owners of the merged company, not below 0. Left out: `0` |
| `cash` | Money given to them, not below 0. Left out: `0` |
| `cash_line` | The asset line that it is paid from; needed with cash. May be left out |
| `between` | What one of the two owes the other, not below 0. Left out: `0` |
| `receivable_line` | The asset line in which that stands; needed with between. May be left out |
| `payable_line` | The liability line in which it stands; needed with between. May be left out |

```sh
blood-finance common_control_merger --lines 'Plant=asset=500000=300000;Debtors=asset=200000=100000;Creditors=liability=150000=80000;Capital=capital=400000=200000;Reserves=reserve=150000=120000' --new_capital 250000
```

```
Merger of two companies with one owner

Balance sheet

  line                     kind          buyer  merged company     change  together
  Plant                    asset      5,00,000        3,00,000          0  8,00,000
  Debtors                  asset      2,00,000        1,00,000          0  3,00,000
  Creditors                liability  1,50,000          80,000          0  2,30,000
  Capital                  capital    4,00,000        2,00,000  -2,00,000  4,00,000
  new shares               capital           0               0   2,50,000  2,50,000
  Reserves                 reserve    1,50,000        1,20,000          0  2,70,000
  reserve from the merger  reserve           0               0    -50,000   -50,000

Merger of two companies with one owner

  given for the merged company   2,50,000                                   = 2,50,000
  assets                         both companies together, after the changes = 11,00,000
  liabilities                    the same                                   = 2,30,000
  share capital                  4,00,000 + 2,50,000                        = 6,50,000
  reserves                       1,50,000 + 1,20,000 + (-50,000)            = 2,20,000
                                 the balance sheet balances
  reserve from the merger        2,00,000 - 2,50,000                        = -50,000
                                 more was given than the capital of the merged company, so it takes from the reserves
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#common_control_merger?lines=Plant%3Dasset%3D500000%3D300000%3BDebtors%3Dasset%3D200000%3D100000%3BCreditors%3Dliability%3D150000%3D80000%3BCapital%3Dcapital%3D400000%3D200000%3BReserves%3Dreserve%3D150000%3D120000&new_capital=250000)

## amalgamation

**How many shares of the new company do the owners of each old company get, and how much goodwill arises?** It gives the new shares given for all companies together. For each company: new shares = (value - cash) / share_price, cut to whole shares; what that leaves over, less than the price of one share, is paid in money too. Goodwill = value - net_assets; below 0 it is a capital reserve. The table has for each company the new shares, how many new shares there are for one old share, the cash with what was left over, the face value of the new shares, the premium on them, the net assets and the goodwill. Exact; cash is not rounded.

| Input | |
|---|---|
| `companies` | The companies that are merged; 50 at most |
| in each row: `name` | The company; each name once |
| in each row: `value` | The value that was agreed for it, above 0 |
| in each row: `net_assets` | What it has less what it owes, at the values that the new company takes over |
| in each row: `shares` | Its old shares, above 0 |
| in each row: `cash` | The part of the value that is paid in money, from 0 to value. Left out: `0` |
| `share_price` | What one new share is worth, above 0 |
| `face` | The face value of a new share, above 0 and not above share_price |

```sh
blood-finance amalgamation --companies 'North=1200000=1000000=50000;South=800000=850000=40000=50000' --share_price 20 --face 10
```

```
2 companies merged into a new one

Companies

  company      value  new shares  new shares for one old share    cash  share capital  share premium  net assets  goodwill
  North    12,00,000      60,000                           1.2       0       6,00,000       6,00,000   10,00,000  2,00,000
  South     8,00,000      37,500                        0.9375  50,000       3,75,000       3,75,000    8,50,000   -50,000

  total    20,00,000      97,500                                50,000       9,75,000       9,75,000   18,50,000  1,50,000

2 companies merged into a new one

  new shares for North         (12,00,000 - 0) / 20, cut to whole shares     = 60,000
  for one old share of North   60,000 / 50,000                               = 1.2
  goodwill of North            12,00,000 - 10,00,000                         = 2,00,000
  new shares for South         (8,00,000 - 50,000) / 20, cut to whole shares = 37,500
  for one old share of South   37,500 / 40,000                               = 0.9375
  goodwill of South            8,00,000 - 8,50,000                           = -50,000
                               below 0: a capital reserve
  cash                         of all companies                              = 50,000
  share capital                all new shares x 10                           = 9,75,000
  share premium                all new shares x (20 - 10)                    = 9,75,000
  new shares                   60,000 + 37,500                               = 97,500
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#amalgamation?companies=North%3D1200000%3D1000000%3D50000%3BSouth%3D800000%3D850000%3D40000%3D50000&share_price=20&face=10)

## capital_reduction

**Is it enough when a company cuts its share capital to get rid of old losses, and what is left (internal reconstruction)?** It gives what is left for the capital reserve: what the cut of the capital and the other sources bring, less everything that is written off. Below 0 that much is still not covered. Each class of shares brings shares x (face - new_face). The table "Shares" has the capital of each class before and after, and the table "Use" has where the amount comes from and what it is used for. Nothing is rounded.

| Input | |
|---|---|
| `classes` | The classes of shares; 20 at most |
| in each row: `name` | The class; each name once |
| in each row: `shares` | How many shares, above 0 |
| in each row: `face` | The amount paid up for one share before, above 0 |
| in each row: `new_face` | The same afterwards, from 0 to face |
| `writeoffs` | What is written off: old losses, goodwill, assets that are worth less, costs; 100 at most |
| in each row: `name` | What it is |
| in each row: `amount` | How much, not below 0 |
| `sources` | What else helps: creditors who give up a part, reserves, assets that are worth more; 100 at most. May be left out |
| in each row: `name` | What it is |
| in each row: `amount` | How much, not below 0 |

```sh
blood-finance capital_reduction --classes 'Equity=100000=10=4;Preference=5000=100=80' --writeoffs 'Old losses=450000;Goodwill=150000;Plant=120000' --sources Creditors=50000
```

```
Share capital is cut to get rid of losses

Shares

  class         shares  face value before  face value after  capital before       cut  capital after
  Equity      1,00,000                 10                 4       10,00,000  6,00,000       4,00,000
  Preference     5,000                100                80        5,00,000  1,00,000       4,00,000

  total                                                           15,00,000  7,00,000       8,00,000

Use

  what                  amount
  cut of Equity       6,00,000
  cut of Preference   1,00,000
  Creditors             50,000
  Old losses         -4,50,000
  Goodwill           -1,50,000
  Plant              -1,20,000

  capital reserve       30,000

Share capital is cut to get rid of losses

  cut of Equity              1,00,000 x (10 - 4)            = 6,00,000
  cut of Preference          5,000 x (100 - 80)             = 1,00,000
  there to be used           6,00,000 + 1,00,000 + 50,000   = 7,50,000
  written off                4,50,000 + 1,50,000 + 1,20,000 = 7,20,000
  share capital afterwards   15,00,000 - 7,00,000           = 8,00,000
  capital reserve            7,50,000 - 7,20,000            = 30,000
                             what is left
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#capital_reduction?classes=Equity%3D100000%3D10%3D4%3BPreference%3D5000%3D100%3D80&writeoffs=Old%20losses%3D450000%3BGoodwill%3D150000%3BPlant%3D120000&sources=Creditors%3D50000)

## chain_holding

**How much of a company belongs to the top of a chain, when one company owns the next one?** It gives the percentage of the last company that belongs to the owners of the parent, 15 places. The first row is a company right under the parent, and each later row is a company under the one before it. Share of a row: direct + percent x share of the row before / 100; for the first row the share before is 100. The table has each share, the part of the outside owners, and what each of them gets of the profit: the outside part is rounded, and the owners get the rest. Control is another question: the parent controls a company when it controls each link, even where its share is below half.

| Input | |
|---|---|
| `companies` | The chain from the top down; 20 at most |
| in each row: `name` | The company; each name once |
| in each row: `percent` | How much of it the company before it owns, from 0 to 100 |
| in each row: `direct` | How much of it the parent also owns directly; together at most 100; 0 in the first row. Left out: `0` |
| in each row: `profit` | Its own profit, without dividends from the others; below 0 for a loss. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance chain_holding --companies 'Daughter=80==200000;Granddaughter=60=10=100000'
```

```
Chain of 2 companies

Chain

  company        owned by the one before in percent  owned directly in percent  share of the parent in percent  outside owners in percent    profit  profit for the parent  profit for outside owners
  Daughter                                       80                          0                              80                         20  2,00,000            1,60,000.00                  40,000.00
  Granddaughter                                  60                         10                              58                         42  1,00,000              58,000.00                  42,000.00

  total                                                                                                                                    3,00,000            2,18,000.00                  82,000.00

Chain of 2 companies

  Daughter                    80 x 100 / 100                     = 80%
  Granddaughter               10 + 60 x 80 / 100                 = 58%
  profit for outside owners   of all companies, each one rounded = 82,000.00
  profit for the parent       3,00,000 - 82,000                  = 2,18,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#chain_holding?companies=Daughter%3D80%3D%3D200000%3BGranddaughter%3D60%3D10%3D100000)

## cross_holding

**Who earns what when companies own parts of each other?** It gives the whole profit of the first company with its part of the others, rounded. The whole profit of each one is its own profit + for each company that it owns a part of: percent x the whole profit of that one / 100. All of these hold at once and are solved as equations, not step by step. The table has for each company the own profit, the whole profit, the percentage of its outside owners (100 less what the others in the list own), and what these outside owners get: whole profit x that percentage / 100, rounded, where the last company that has outside owners takes what rounding leaves. All outside owners together get exactly the sum of all own profits. It is refused when nobody outside owns anything of a ring of companies.

| Input | |
|---|---|
| `companies` | The companies; from 2 to 10 |
| in each row: `name` | The company; each name once |
| in each row: `profit` | Its own profit, without any income from the others; below 0 for a loss |
| `holdings` | Who owns what; 90 at most, each pair once |
| in each row: `owner` | The company that owns |
| in each row: `owned` | The company that is owned, another one |
| in each row: `percent` | How much of it, above 0 and at most 100; all parts of a company that are owned by others in the list together at most 100 |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance cross_holding --companies 'A=100000;B=60000' --holdings 'A=B=80;B=A=10'
```

```
2 companies that own parts of each other

Companies

  company  own profit  whole profit  outside owners in percent  profit for outside owners
  A          1,00,000   1,60,869.57                         90                1,44,782.61
  B            60,000     76,086.96                         20                  15,217.39

  total      1,60,000                                                         1,60,000.00

2 companies that own parts of each other

  whole profit of A         1,00,000 + 80 x 76,086.95652173913 / 100  = 1,60,869.57
  whole profit of B         60,000 + 10 x 1,60,869.565217391304 / 100 = 76,086.96
  for outside owners of A   1,60,869.565217391304 x 90 / 100          = 1,44,782.61
  for outside owners of B   76,086.95652173913 x 20 / 100             = 15,217.39
  for all outside owners    1,44,782.61 + 15,217.39                   = 1,60,000
                            the same as all own profits together: nothing is counted twice
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#cross_holding?companies=A%3D100000%3BB%3D60000&holdings=A%3DB%3D80%3BB%3DA%3D10)

## group_accounts

**How do the accounts of a whole group look: a parent and its subsidiaries, line by line, with everything inside the group taken out (IFRS 10)?** It gives the profit of the group that belongs to the owners of the parent. Lines with the same name and kind are added. The tables "Profit and loss" and "Balance sheet" have a column for each company, then what is taken out or added: purchase, inside deals, profit in stock, written off, outside owners; and last the group. The table "Subsidiaries" has the goodwill and the share of the outside owners of each one. GOODWILL of a subsidiary: cost + first share of the outside owners - equity_then - difference. That first share is others_value, or (100 - percent)% of (equity_then + difference), rounded. A goodwill below 0 was a gain of an earlier time and stands in the line "earned by subsidiaries before this year"; that line also bears in_opening of all deals and impaired_before. It stands in the balance sheet less impaired_before and impaired_now. DIFFERENCE: a row "fair value differences" in the assets, less written_before and written_now. The expense row "written off on purchases" has written_now + impaired_now. PROFIT of a subsidiary for its outside owners: its profit - written_now - in_stock + in_opening of goods that it sold (and with others_value also - impaired_now) x (100 - percent) / 100, rounded. OUTSIDE OWNERS at the end: first share + that part of (equity of the subsidiary without this year's profit and dividends - equity_then - written_before - in_opening of goods it sold, and with others_value - impaired_before), rounded + their profit - their dividends. Dividends of a subsidiary: percent of them, rounded, come off the parent's line dividend_line, and the rest is that of the outside owners. INSIDE DEALS: sales come off sales_line and cost_line, unpaid off receivable_line and payable_line; in_stock comes off stock_line, and cost_line rises by in_stock - in_opening. Deferred tax is not worked out. The subsidiaries are owned for the whole year and by the parent itself. It is refused when a company does not balance; when sales, unpaid or in_stock inside the group are more than the line of the company that they come out of; and when the parent's part of the dividends is more than its dividend_line. When an equity line "Dividends paid" of a subsidiary is not the dividends with a minus, or is not there, a note says so. The group always balances. Also known as `consolidation`.

| Input | |
|---|---|
| `parent` | The name of the parent company |
| `lines` | The closing accounts of all companies before the profit is moved into equity; 1000 at most. For each company: assets = liabilities + equity + income - expenses |
| in each row: `company` | The company |
| in each row: `line` | The name of the line; once for each company |
| in each row: `kind` | What it is. `asset` (what it has), `liability` (what it owes), `equity` (capital and reserves at the start of the year and changes of them; dividends paid are an own line below 0), `income` (income of the year), `expense` (expenses of the year, above 0) |
| in each row: `amount` | The amount; only what stands on the wrong side is below 0 |
| `subsidiaries` | The companies that the parent owns; 20 at most |
| in each row: `name` | The company, as in lines |
| in each row: `percent` | How much the parent owns, above 0 and at most 100 |
| in each row: `cost` | What the parent paid, as it stands in its investment_line; not below 0 |
| in each row: `equity_then` | The equity of the company in its own books on the day of the purchase |
| in each row: `difference` | How much more its net assets were worth on that day than in its books. Left out: `0` |
| in each row: `others_value` | What the share of the outside owners was worth on that day, for full goodwill. May be left out |
| in each row: `written_before` | How much of difference was written off before this year, from 0. Left out: `0` |
| in each row: `written_now` | How much of it is written off this year. Left out: `0` |
| in each row: `impaired_before` | How much of the goodwill was written off before this year, not below 0. Left out: `0` |
| in each row: `impaired_now` | How much of it is written off this year, not below 0. Left out: `0` |
| in each row: `dividends` | All dividends that it paid this year, not below 0. Left out: `0` |
| `inside` | Deals inside the group; 200 at most. May be left out |
| in each row: `from` | The company that sold |
| in each row: `to` | The company that bought |
| in each row: `sales` | What was sold in the year, not below 0 |
| in each row: `unpaid` | What is not paid yet at the end, not below 0. Left out: `0` |
| in each row: `in_stock` | The profit of the seller in goods that the buyer still has at the end. Left out: `0` |
| in each row: `in_opening` | The same at the start of the year. Left out: `0` |
| `investment_line` | The asset line of the parent with the shares in the subsidiaries. Left out: `Investments` |
| `sales_line` | The income line with sales inside the group. Left out: `Sales` |
| `cost_line` | The expense line with the cost of goods. Left out: `Cost of sales` |
| `receivable_line` | The asset line with debts inside the group. Left out: `Receivables` |
| `payable_line` | The liability line with them. Left out: `Payables` |
| `stock_line` | The asset line with the goods. Left out: `Stock` |
| `dividend_line` | The income line of the parent with dividends from subsidiaries. Left out: `Dividends` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```
Accounts of the group of P with 1 subsidiary

Profit and loss

  line                              P      S  purchase  inside deals  profit in stock  written off  outside owners  group
  Sales                         2,000  1,000         0          -300                0            0               0  2,700
  Dividends                        40      0       -40             0                0            0               0      0
  Cost of sales                 1,400    700         0          -300               15            0               0  1,815
  Other costs                     340    150         0             0                0            0               0    490
  written off on purchases          0      0         0             0                0           10               0     10
  profit                          300    150       -40             0              -15          -10               0    385
  for outside owners                0      0         0             0                0            0              28     28

  for the owners of the parent    300    150       -40             0              -15          -10             -28    357

Balance sheet

  line                                                 P      S  purchase  inside deals  profit in stock  written off  outside owners  group
  Investments                                        800      0      -800             0                0            0               0      0
  Plant                                            1,000    700         0             0                0            0               0  1,700
  Stock                                              200    150         0             0              -15            0               0    335
  Receivables                                        300    250         0           -60                0            0               0    490
  goodwill                                             0      0       160             0                0            0               0    160
  fair value differences                               0      0       100             0                0          -20               0     80
  all assets                                       2,300  1,100      -540           -60              -15          -20               0  2,765
  Payables                                           250    200         0           -60                0            0               0    390
  all liabilities                                    250    200         0           -60                0            0               0    390
  Capital                                          1,000    500      -500             0                0            0               0  1,000
  Reserves                                           750    300      -300             0                0            0               0    750
  Dividends paid                                       0    -50        50             0                0            0               0      0
  earned by subsidiaries before this year              0      0       100             0                0          -10             -18     72
  outside owners                                       0      0       150             0                0            0              46    196
  profit of the year for the owners of the parent    300    150       -40             0              -15          -10             -28    357

  all liabilities and equity                       2,300  1,100      -540           -60              -15          -20               0  2,765

Subsidiaries

  subsidiary  owned in percent  goodwill at the purchase  goodwill now  outside owners at the purchase  their part since then  their profit  their dividends  outside owners now
  S                         80                       160           160                             160                     18            28               10                 196

Accounts of the group of P with 1 subsidiary

  net assets of S at the purchase       700 + 100                     = 800
  outside owners of S at the purchase   800 x 20 / 100                = 160.00
  goodwill of S                         800 + 160 - 800               = 160
  earned by S before this year          750 + 50 - 700 - 10           = 90
                                        equity without this year's profit and dividends, less the equity at the purchase and what was written off until then
  of it for its outside owners          90 x 20 / 100                 = 18.00
  profit of S for the group             150 - 10                      = 140
  of it for its outside owners          140 x 20 / 100                = 28.00
  outside owners of S                   160 + 18 + 28 - 10            = 196
  assets of the group                   all companies and all changes = 2,765
  liabilities of the group              the same                      = 390
  equity of the group                   2,765 - 390                   = 2,375
                                        with the outside owners; worked out from the lines of equity it is the same, so the group balances
  profit of the group                   2,700 - 2,315                 = 385
  profit for outside owners             28                            = 28
  profit for the owners of P            385 - 28                      = 357
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#group_accounts?parent=P&lines=P%3DInvestments%3Dasset%3D800%3BP%3DPlant%3Dasset%3D1000%3BP%3DStock%3Dasset%3D200%3BP%3DReceivables%3Dasset%3D300%3BP%3DPayables%3Dliability%3D250%3BP%3DCapital%3Dequity%3D1000%3BP%3DReserves%3Dequity%3D750%3BP%3DSales%3Dincome%3D2000%3BP%3DDividends%3Dincome%3D40%3BP%3DCost%20of%20sales%3Dexpense%3D1400%3BP%3DOther%20costs%3Dexpense%3D340%3BS%3DPlant%3Dasset%3D700%3BS%3DStock%3Dasset%3D150%3BS%3DReceivables%3Dasset%3D250%3BS%3DPayables%3Dliability%3D200%3BS%3DCapital%3Dequity%3D500%3BS%3DReserves%3Dequity%3D300%3BS%3DDividends%20paid%3Dequity%3D-50%3BS%3DSales%3Dincome%3D1000%3BS%3DCost%20of%20sales%3Dexpense%3D700%3BS%3DOther%20costs%3Dexpense%3D150&subsidiaries=S%3D80%3D800%3D700%3D100%3D%3D10%3D10%3D%3D%3D50&inside=P%3DS%3D300%3D60%3D15)
