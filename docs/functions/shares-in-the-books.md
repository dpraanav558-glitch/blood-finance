# Shares in the books

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## restated_earnings_per_share

**What were the earnings per share of earlier years, when shares are counted as after a bonus issue, a split or a rights issue (IAS 33)?** It gives the earnings per share of the last year in the list, restated and rounded: profit / (shares x factor). The factor is for bonus (held + new) / held; for split new / held; for rights market / price after the issue, where that price is (held x market + new x price) / (held + new). The table has each year before and after. All years in the list must lie before the event; factors are not rounded.

| Input | |
|---|---|
| `years` | The earlier years; 50 at most |
| in each row: `name` | The year |
| in each row: `profit` | The profit for the shareholders, after preferred dividends; below 0 for a loss |
| in each row: `shares` | The average number of shares as it was counted then, above 0 |
| `event` | What happened. `bonus` (new shares for nothing for the held ones), `split` (new shares in place of the held ones), `rights` (new shares for the held ones at a price below the market) |
| `new` | The new shares in the ratio, above 0: for a split the number that takes the place of held |
| `held` | The held shares in the ratio, above 0 |
| `price` | Only for rights: the price of a new share, not below 0. May be left out |
| `market` | Only for rights: the market price just before the rights were given, above price. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance restated_earnings_per_share --years 2024=1100=500 --event rights --new 1 --held 5 --price 5 --market 11
```

```
Earnings per share of earlier years after a rights issue of 1 for 5

Years

  year  profit  shares before  earnings per share before  shares restated  earnings per share restated
  2024   1,100            500                       2.20              550                         2.00

Earnings per share of earlier years after a rights issue of 1 for 5

  price after the issue   (5 x 11 + 1 x 5) / (5 + 1) = 10
  factor                  11 / 10                    = 1.1
                          so many shares stand for one share of before
  2024                    1,100 / (500 x 1.1)        = 2.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#restated_earnings_per_share?years=2024%3D1100%3D500&event=rights&new=1&held=5&price=5&market=11)

## share_issue

**What goes into share capital and what into the premium when shares are issued, also when they are paid in steps?** It gives the cash that came in, less the costs of the issue. Without steps the whole price is paid at once. With steps each one asks for an amount per share; the part named premium goes into the share premium, and the rest into the share capital. Shares that did not pay a step leave arrears. The costs are taken off the share premium (IAS 32). The working has capital, premium, arrears and equity; the table has each step. Nothing is rounded.

| Input | |
|---|---|
| `shares` | How many shares are issued, above 0 |
| `face` | The face value of one share, above 0 |
| `price` | The issue price of one share, at least the face value |
| `steps` | How the price is paid; 20 at most. All steps together must not be more than the price, and the capital in them not more than the face value. May be left out |
| in each row: `name` | The step, such as Application, Allotment or First call |
| in each row: `amount` | What is asked for one share, above 0 |
| in each row: `premium` | How much of it is premium; left out, it is 0. May be left out |
| in each row: `unpaid` | How many shares did not pay this step; left out, it is 0. May be left out |
| `costs` | The costs of the issue, not below 0. Left out: `0` |

```sh
blood-finance share_issue --shares 10000 --face 10 --price 15 --steps 'Application=5;Allotment=7=5;Call=3==200'
```

```
10000 shares of 10 issued at 15

Steps

  step         asked for a share     asked  not paid  received  share capital  share premium
  Application                  5    50,000         0    50,000         50,000              0
  Allotment                    7    70,000         0    70,000         20,000         50,000
  Call                         3    30,000       600    29,400         30,000              0

  total                       15  1,50,000       600  1,49,400       1,00,000         50,000

10,000 shares of 10 issued at 15

  Application     (10,000 - 0) x 5             = 50,000
  Allotment       (10,000 - 0) x 7             = 70,000
  Call            (10,000 - 200) x 3           = 29,400
  share capital   10,000 x 10                  = 1,00,000
  share premium   10,000 x 5 - 0               = 50,000
  arrears         what was asked and not paid  = 600
                  they are taken off the capital in the balance sheet
  equity          1,00,000 + 50,000 - 600 - 0  = 1,49,400
  cash            50,000 + 70,000 + 29,400 - 0 = 1,49,400
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#share_issue?shares=10000&face=10&price=15&steps=Application%3D5%3BAllotment%3D7%3D5%3BCall%3D3%3D%3D200)

## share_buyback_books

**What changes in equity when a company buys back its own shares?** It gives the cash that goes out, and by which equity falls: shares x price + costs. way=kept: all of it stands as one amount taken off equity (IAS 32), and no account changes. way=cancelled: the capital falls by shares x face; what was paid above it, with the costs, is taken from the share premium as far as it lasts, and then from the other reserves. When price and costs together are less than the face value, nothing is taken from them: the difference is a capital reserve of its own, and the line from other reserves is below 0. With reserve=yes the law asks for a redemption reserve: an amount like the capital that fell moves into it from the other reserves. Nothing is rounded; it is refused when the reserves are not enough.

| Input | |
|---|---|
| `shares` | How many shares are bought back, above 0 |
| `price` | What is paid for one share, above 0 |
| `face` | The face value of one share, above 0 |
| `way` | What happens to the shares. `cancelled` (they are gone), `kept` (the company keeps them as treasury shares) |
| `costs` | The costs and taxes of the buyback. Left out: `0` |
| `premium` | The share premium the company has. Left out: `0` |
| `reserves` | The other reserves that may be used for it. Left out: `0` |
| `reserve` | For way=cancelled: does the law ask for a redemption reserve?. Left out: `no` |

```sh
blood-finance share_buyback_books --shares 1000 --price 150 --face 10 --way cancelled --premium 100000 --reserves 500000 --reserve yes
```

```
1,000 shares bought back at 150

  capital falls by              1,000 x 10                                                = 10,000
  paid above the face value     1,50,000 - 10,000                                         = 1,40,000
  from the share premium        the smaller one of 1,00,000 and 1,40,000, and not below 0 = 1,00,000
  from other reserves           1,40,000 - 1,00,000                                       = 40,000
  into the redemption reserve   10,000                                                    = 10,000
                                it moves from the other reserves, so that the protected capital stays as large as it was
  other reserves left           5,00,000 - 50,000                                         = 4,50,000
  cash paid                     1,000 x 150                                               = 1,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#share_buyback_books?shares=1000&price=150&face=10&way=cancelled&premium=100000&reserves=500000&reserve=yes)

## bonus_issue

**How many shares are given out in a bonus issue, and which reserves become capital?** It gives the amount that moves from reserves into share capital: new shares x face. New shares: shares x new / held, cut to whole shares. The reserves are used in the order of the list. With market the working also has the price after the issue, market x shares / all shares after it, rounded. Equity as a whole stays the same. It is refused when the reserves are not enough.

| Input | |
|---|---|
| `shares` | How many shares there are, above 0 |
| `new` | How many new shares are given for the held ones, above 0 |
| `held` | For how many held shares, above 0 |
| `face` | The face value of one share, above 0 |
| `reserves` | The reserves that may be used, in the order in which they are used; 20 at most |
| in each row: `name` | The reserve |
| in each row: `amount` | How much is in it, not below 0 |
| `market` | The market price of a share before it. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance bonus_issue --shares 100000 --new 1 --held 4 --face 10 --reserves 'Redemption reserve=100000;Share premium=80000;Free reserves=900000' --market 250
```

```
Bonus issue of 1 for 4 on 100000 shares

Reserves

  reserve                before      used     after
  Redemption reserve   1,00,000  1,00,000         0
  Share premium          80,000    80,000         0
  Free reserves        9,00,000    70,000  8,30,000

  total               10,80,000  2,50,000  8,30,000

Bonus issue of 1 for 4 on 1,00,000 shares

  new shares                1,00,000 x 1 / 4                                     = 25,000
  from Redemption reserve   the smaller one of 1,00,000 and what is still needed = 1,00,000
  from Share premium        the smaller one of 80,000 and what is still needed   = 80,000
  from Free reserves        the smaller one of 9,00,000 and what is still needed = 70,000
  price after the issue     250 x 1,00,000 / (1,00,000 + 25,000)                 = 200.00
                            in theory, because nobody brought any money
  new share capital         25,000 x 10                                          = 2,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#bonus_issue?shares=100000&new=1&held=4&face=10&reserves=Redemption%20reserve%3D100000%3BShare%20premium%3D80000%3BFree%20reserves%3D900000&market=250)

## rights_issue

**What is a share worth after a rights issue, and what is a right worth?** It gives the price of a share after the issue, in theory (the theoretical ex-rights price): (held x market + new x price) / (held + new), rounded. The working also has the value of the right that belongs to one held share, market - that price, and the gain on one new share, that price - price; both are worked out exactly and then rounded. With shares it has what the holder can buy (cut to whole shares), what that costs, and what all rights are worth when they are sold. Also known as `terp`.

| Input | |
|---|---|
| `held` | The held shares in the ratio: for 1 new share for 5 held ones, 5; above 0 |
| `new` | The new shares in the ratio, above 0 |
| `price` | The price of a new share, not below 0 |
| `market` | The market price of a share with its right, above 0 |
| `shares` | How many shares a holder has. May be left out |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance rights_issue --held 5 --new 1 --price 5 --market 11
```

```
Rights issue of 1 for 5 at 5, with a market price of 11

  worth of all              5 x 11 + 1 x 5   = 60
  right of one held share   1 x (11 - 5) / 6 = 1.00
                            the market price less the price after the issue
  gain on one new share     5 x (11 - 5) / 6 = 5.00
  price after the issue     60 / 6           = 10.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#rights_issue?held=5&new=1&price=5&market=11)

## preference_redemption

**What happens in the books when preference shares are paid back?** It gives the cash that is paid: amount + premium. With reserve=yes the law protects the capital: what is not replaced by the face value of new shares, amount - new_shares and never below 0, moves from the profits into a redemption reserve; with reserve=no nothing moves. The premium is taken from the share premium as far as it lasts, and then from the profits. The working has the reserve, the profits left and the share premium left. Nothing is rounded; it is refused when the profits are not enough.

| Input | |
|---|---|
| `amount` | The face value of the shares that are paid back, above 0 |
| `profits` | The profits that may be used, not below 0 |
| `reserve` | Does the law ask for a redemption reserve? |
| `premium` | What is paid on top of the face value, for all of them. Left out: `0` |
| `new_shares` | The face value of new shares issued to pay for it. Left out: `0` |
| `share_premium` | The share premium that may be used. Left out: `0` |

```sh
blood-finance preference_redemption --amount 500000 --profits 600000 --reserve yes --premium 50000 --new_shares 200000 --share_premium 30000
```

```
Preference shares of 5,00,000 paid back

  into the redemption reserve      5,00,000 - 2,00,000                  = 3,00,000
  premium from the share premium   the smaller one of 30,000 and 50,000 = 30,000
  premium from the profits         50,000 - 30,000                      = 20,000
  share premium left               30,000 - 30,000                      = 0
                                   without the premium of the new shares
  profits left                     6,00,000 - 3,00,000 - 20,000         = 2,80,000
  cash paid                        5,00,000 + 50,000                    = 5,50,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#preference_redemption?amount=500000&profits=600000&reserve=yes&premium=50000&new_shares=200000&share_premium=30000)

## debenture_redemption

**What happens in the books when debentures are paid back?** It gives the gain, or the loss below 0: book_value - paid. When a law asks for a reserve, the working also has the reserve needed, face x reserve_percent / 100, rounded, what must still be moved into it from the profits (never below 0), the profits left, and that the whole reserve goes back when all is paid. It is refused when the profits are not enough.

| Input | |
|---|---|
| `face` | The face value of the debentures, above 0 |
| `paid` | What is paid for them, with any premium and costs; not below 0 |
| `book_value` | What they stand for in the books on that day; left out, it is the face value. May be left out |
| `reserve_percent` | How much of the face value the law wants in a reserve before they are paid back, in percent, from 0 to 100. Left out: `0` |
| `reserve_there` | What is in that reserve already. Left out: `0` |
| `profits` | The profits that may be moved into it. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance debenture_redemption --face 1000000 --paid 1050000 --book_value 1020000 --reserve_percent 10 --reserve_there 60000 --profits 400000
```

```
Debentures of 10,00,000 paid back with 10,50,000

  reserve needed                    10,00,000 x 10 / 100  = 1,00,000.00
  still to be moved into it         1,00,000 - 60,000     = 40,000
  profits left                      4,00,000 - 40,000     = 3,60,000
  reserve that goes back after it   60,000 + 40,000       = 1,00,000
                                    once all debentures are paid back
  gain                              10,20,000 - 10,50,000 = -30,000
                                    below 0, so it is a loss
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#debenture_redemption?face=1000000&paid=1050000&book_value=1020000&reserve_percent=10&reserve_there=60000&profits=400000)

## share_forfeiture

**What happens in the books when shares are taken back because a call was not paid, and then sold again?** It gives what goes into the capital reserve: reissued x (paid - discount), where discount = credited - reissue_price, and 0 when the new price is not lower. On the day they are taken back, the capital falls by shares x called, the arrears of shares x (called - paid) are gone, and shares x paid stands as forfeited shares. The discount must not be more than paid. What is paid above credited is share premium. The working has each of these, and what is left in forfeited shares for those not sold again. All amounts per share are without premium. Nothing is rounded.

| Input | |
|---|---|
| `shares` | How many shares are taken back, above 0 |
| `called` | How much of the face value was asked for until then, for one share; above 0 |
| `paid` | How much of that the holder had paid, for one share; from 0 to below called |
| `reissued` | How many of them are sold again, from 0 to shares. Left out: `0` |
| `reissue_price` | The price of one of them when sold again. Left out: `0` |
| `credited` | How much counts as paid on one of them after that, such as the whole face value; left out, it is called. May be left out |

```sh
blood-finance share_forfeiture --shares 200 --called 10 --paid 6 --reissued 150 --reissue_price 8 --credited 10
```

```
200 shares taken back, 150 sold again

  capital falls by         200 x 10       = 2,000
  arrears gone             200 x (10 - 6) = 800
  forfeited shares         200 x 6        = 1,200
                           what the holders had paid stays in the company
  cash from the new sale   150 x 8        = 1,200
  capital rises by         150 x 10       = 1,500
  discount of a share      10 - 8         = 2
  share premium            0              = 0
  forfeited shares left    50 x 6         = 300
  capital reserve          150 x (6 - 2)  = 600
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#share_forfeiture?shares=200&called=10&paid=6&reissued=150&reissue_price=8&credited=10)

## underwriting

**How many shares must each underwriter take when an issue is not fully taken up, and what does each one get?** It gives the number of shares that all underwriters must take, without the firm ones. Each one starts with the shares underwritten. Applications without a mark (applied less all marked ones) are shared among all in the ratio of the shares underwritten; then each one's marked applications come off. When somebody is then below 0, that surplus is shared among the others in the same ratio, again and again until nobody is below 0. Each time the shares of the applications are cut to whole numbers, and the last one in the list among those who share gets what is left over. firm=marked: each one's firm shares come off like marked ones; firm=unmarked: all firm shares are added to the applications without a mark. The table has each step, the shares with the firm ones, and the commission: shares underwritten x price x commission_percent / 100, rounded.

| Input | |
|---|---|
| `shares` | How many shares are offered, above 0 |
| `underwriters` | The underwriters; 50 at most. Together they must underwrite exactly all shares; what nobody underwrites is a row for the company itself |
| in each row: `name` | Who it is |
| in each row: `shares` | The shares underwritten, above 0 |
| in each row: `marked` | Applications that carry this one's mark, without firm ones; left out, it is 0. May be left out |
| in each row: `firm` | Shares this one takes in any case; left out, it is 0. May be left out |
| `applied` | All applications of the public, with the marked ones and without the firm ones |
| `firm` | How the firm shares count. `marked` (for the one who takes them), `unmarked` (for all); left out: `marked` |
| `price` | The issue price of one share, for the commission. Left out: `0` |
| `commission_percent` | The commission in percent, from 0 to 100. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance underwriting --shares 100000 --underwriters 'A=60000=20000;B=25000=14000;C=15000=6000' --applied 80000 --price 10 --commission_percent 2
```

```
Underwriting of 100000 shares with 80000 applications

Underwriters

  underwriter  underwritten  without a mark  marked  firm    left  from the surplus of others  to take  with firm shares  commission
  A                  60,000          24,000  20,000     0  16,000                           0   16,000            16,000   12,000.00
  B                  25,000          10,000  14,000     0   1,000                           0    1,000             1,000    5,000.00
  C                  15,000           6,000   6,000     0   3,000                           0    3,000             3,000    3,000.00

  total            1,00,000          40,000  40,000     0  20,000                           0   20,000            20,000   20,000.00

Underwriting of 1,00,000 shares with 80,000 applications

  applications without a mark   80,000 - 40,000              = 40,000
  A                             60,000 - 24,000 - 20,000 - 0 = 16,000
  B                             25,000 - 10,000 - 14,000 - 0 = 1,000
  C                             15,000 - 6,000 - 6,000 - 0   = 3,000
  commission of all             12,000 + 5,000 + 3,000       = 20,000.00
                                each one is shares underwritten x 10 x 2 / 100, rounded
  with firm shares              20,000 + 0                   = 20,000
  shares to take                of all underwriters          = 20,000
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#underwriting?shares=100000&underwriters=A%3D60000%3D20000%3BB%3D25000%3D14000%3BC%3D15000%3D6000&applied=80000&price=10&commission_percent=2)

## sweat_equity

**What do shares cost that are given for work or know-how instead of money (IFRS 2)?** It gives the whole cost: shares that are expected to stay x (value - price), rounded. Those are shares x (100 - leave_percent) / 100, not rounded. The cost is spread over the years in equal parts: all cost until a year = whole cost x year / years, rounded, and the year's cost is the difference. For know-how the same amount is an asset and not a cost. The working has the cash, and when the shares are issued the share capital (x face) and the premium (x (value - face)). A face value above value is worked out too: the premium is then below 0, and a note says that this is strange. The value of one share is that of the day on which they are promised, and it is not changed later.

| Input | |
|---|---|
| `shares` | How many shares are given, above 0 |
| `value` | What one share is worth on the day they are promised, above 0 |
| `face` | The face value of one share, above 0 |
| `price` | What the person pays for one share, from 0 to value. Left out: `0` |
| `years` | For how many years the person must stay; 0 when the work is done already; 50 at most. Left out: `0` |
| `leave_percent` | How many of the shares are expected to be lost because people leave, in percent, from 0 to below 100. Left out: `0` |
| `round` | How money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none. Left out: `2` |

```sh
blood-finance sweat_equity --shares 10000 --value 120 --face 10 --price 20 --years 4 --leave_percent 10
```

```
10000 shares for work, each worth 120 and paid with 20

Years

   year  cost of the year  all cost until then
      1       2,25,000.00          2,25,000.00
      2       2,25,000.00          4,50,000.00
      3       2,25,000.00          6,75,000.00
      4       2,25,000.00          9,00,000.00

  total       9,00,000.00

10,000 shares for work, each worth 120 and paid with 20

  shares that stay   10,000 x (100 - 10) / 100 = 9,000
  cash               9,000 x 20                = 1,80,000
  share capital      9,000 x 10                = 90,000
  share premium      9,000 x (120 - 10)        = 9,90,000
  whole cost         9,000 x (120 - 20)        = 9,00,000.00
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#sweat_equity?shares=10000&value=120&face=10&price=20&years=4&leave_percent=10)
