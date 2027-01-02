# All functions

<!-- Made by docs/make/functions.mjs. -->

669 functions in 60 groups. Each one answers a question, shows its working, and has the same name in every way in. How to call them: [all ways in](../connect.md).

## [Loans](loans.md)

| | |
|---|---|
| [`emi`](loans.md#emi) | What do I pay every month? |
| [`payment`](loans.md#payment) (pmt) | What do I pay every week, quarter or half-year, also with a sum left for the end? |
| [`plan`](loans.md#plan) | How much of each payment is interest, month by month? |
| [`plan_until_paid`](loans.md#plan_until_paid) | How long does it take when I keep paying this much, and what is the plan? |
| [`explain`](loans.md#explain) | How is one payment of a monthly plan worked out? |
| [`prepay`](loans.md#prepay) | What do I save when I pay something early: fewer months, or a smaller payment? |
| [`apr`](loans.md#apr) | What does a loan really cost a year, with all its fees? |

## [Loans with real dates](loans-with-real-dates.md)

| | |
|---|---|
| [`due_dates`](loans-with-real-dates.md#due_dates) | On which days are the payments due? |
| [`broken_interest`](loans-with-real-dates.md#broken_interest) | What is the interest for the days before the first normal period? |
| [`plan_dates`](loans-with-real-dates.md#plan_dates) | What is the payment plan with real due dates? |
| [`plan_dates_early`](loans-with-real-dates.md#plan_dates_early) | What is the dated plan when I pay something early between two due dates? |
| [`plan_dates_explain`](loans-with-real-dates.md#plan_dates_explain) | How is one payment of a plan with due dates worked out? |
| [`prepay_between`](loans-with-real-dates.md#prepay_between) | What is the interest at the next due date when I pay something between two due dates? |
| [`close_on`](loans-with-real-dates.md#close_on) | What do I pay to close the loan on this day? |
| [`late_charge`](loans-with-real-dates.md#late_charge) | What does a late payment cost? |

## [Interest and days](interest-and-days.md)

| | |
|---|---|
| [`simple_interest`](interest-and-days.md#simple_interest) | How much simple interest is there between two dates? |
| [`compound_interest`](interest-and-days.md#compound_interest) | What does an amount grow to with interest on interest? |
| [`effective`](interest-and-days.md#effective) (effect) | What is the real yearly rate behind a stated rate? |
| [`nominal`](interest-and-days.md#nominal) | Which stated yearly rate gives this real yearly rate? |
| [`days`](interest-and-days.md#days) | How many days lie between two dates, by a day rule? |
| [`year_fraction`](interest-and-days.md#year_fraction) (yearfrac) | Which part of a year lies between two dates? |

## [Returns](returns.md)

| | |
|---|---|
| [`npv`](returns.md#npv) | What are future amounts worth today, when the first amount is today? |
| [`npv_excel`](returns.md#npv_excel) | What does NPV in a spreadsheet give, where the first amount is one period away? |
| [`xnpv`](returns.md#xnpv) | What are amounts on dates worth on the day of the first one? |
| [`irr`](returns.md#irr) | What is the rate of return of these amounts, one period apart? |
| [`xirr`](returns.md#xirr) | What is the yearly rate of return of amounts on dates? |
| [`cagr`](returns.md#cagr) | By how much did it grow a year, over whole years (CAGR)? |
| [`cagr_dates`](returns.md#cagr_dates) | By how much did it grow a year, between two dates? |
| [`payback`](returns.md#payback) | When do I have my money back? |
| [`payback_discounted`](returns.md#payback_discounted) | When do I have my money back, if later money counts for less? |
| [`future_value_of_flows`](returns.md#future_value_of_flows) (nfv) | What do amounts come to at the end, when each one earns interest until then? |
| [`future_value_on_dates`](returns.md#future_value_on_dates) | What do amounts on dates come to on the last of these dates? |
| [`holding_return`](returns.md#holding_return) (hpr) | What did it bring in all while I held it, with price and income? |
| [`return_on_investment`](returns.md#return_on_investment) (roi) | How much did an investment bring for the money that went in (ROI)? |
| [`yearly_from_short`](returns.md#yearly_from_short) | What is a return of some days as a return of a year? |
| [`log_returns`](returns.md#log_returns) | What are the continuous (log) returns behind a list of prices? |
| [`dietz_return`](returns.md#dietz_return) | What was the return between two valuations when money went in and out (Dietz)? |
| [`return_after_fees`](returns.md#return_after_fees) | What is left of a yearly return after fees? |
| [`return_after_tax`](returns.md#return_after_tax) | What is left of a yearly return after tax? |

## [Saving and inflation](saving-and-inflation.md)

| | |
|---|---|
| [`savings_plan`](saving-and-inflation.md#savings_plan) (fv, sip) | What do my regular savings (such as a SIP) grow to? |
| [`rising_savings`](saving-and-inflation.md#rising_savings) | What do my savings grow to when the payment rises every year? |
| [`savings_needed`](saving-and-inflation.md#savings_needed) | How much must I save each time to reach a goal? |
| [`payments_to_goal`](saving-and-inflation.md#payments_to_goal) | How long does it take to reach a goal? |
| [`withdrawal`](saving-and-inflation.md#withdrawal) (swp) | How much can I take out each time so that the money lasts? |
| [`how_long`](saving-and-inflation.md#how_long) | How long does my money last? |
| [`real_return`](saving-and-inflation.md#real_return) | What is left of a return after inflation? |
| [`future_cost`](saving-and-inflation.md#future_cost) | What will something cost after some years of inflation? |
| [`todays_money`](saving-and-inflation.md#todays_money) | What can money that comes later buy, in the money of today? |

## [Time value of money](time-value-of-money.md)

| | |
|---|---|
| [`time_value`](time-value-of-money.md#time_value) (tvm, pv, nper) | Which one of payment, value now, value later, rate and number of periods belongs to the other four? |
| [`rate_of_payments`](time-value-of-money.md#rate_of_payments) (rate) | Which rate is behind the payments of a loan or of a saving plan? |
| [`time_to_reach`](time-value-of-money.md#time_to_reach) (pduration) | How long does it take until an amount has grown to a goal? |
| [`growth_by_rates`](time-value-of-money.md#growth_by_rates) (fvschedule) | What does an amount grow to when every year has its own rate? |
| [`discount_rate_of`](time-value-of-money.md#discount_rate_of) | What is a rate worth when the interest is taken off in advance, and the other way round? |
| [`interest_by_rates`](time-value-of-money.md#interest_by_rates) | How much simple interest is there when the rate changes on the way? |
| [`annuity`](time-value-of-money.md#annuity) | What are equal payments in every period worth today? |
| [`perpetuity`](time-value-of-money.md#perpetuity) | What are payments that never end worth today? |
| [`growing_annuity`](time-value-of-money.md#growing_annuity) | What are payments worth today when each one is larger by a percentage? |
| [`stepped_annuity`](time-value-of-money.md#stepped_annuity) | What are payments worth today when each one is larger or smaller by a fixed amount? |
| [`continuous_annuity`](time-value-of-money.md#continuous_annuity) | What is money worth today that comes in evenly all the time? |
| [`annuity_often`](time-value-of-money.md#annuity_often) | What are payments worth when they are made more often than interest is added, such as every month with interest every quarter? |
| [`equation_of_value`](time-value-of-money.md#equation_of_value) | Which one payment settles several debts that are due at different times? |
| [`value_at`](time-value-of-money.md#value_at) | What are amounts on different dates worth on any day that I choose? |

## [Prices over time](prices-over-time.md)

| | |
|---|---|
| [`price_index`](prices-over-time.md#price_index) | How do prices become an index with a base year? |
| [`rebase_index`](prices-over-time.md#rebase_index) | How do index numbers look with another base year? |
| [`basket_index`](prices-over-time.md#basket_index) | By how much did the price of a whole basket of goods change? |
| [`inflation_rate`](prices-over-time.md#inflation_rate) | What was the inflation a year between two dates? |
| [`price_from_fraction`](prices-over-time.md#price_from_fraction) (dollarde) | What is a price such as 101.16, where 16 means 16 parts of 32, as a decimal number? |
| [`price_to_fraction`](prices-over-time.md#price_to_fraction) (dollarfr) | How is a decimal price written with a fraction, such as 101.5 as 101.16 with 32 parts? |

## [Working days and coupon dates](working-days-and-coupon-dates.md)

| | |
|---|---|
| [`working_days`](working-days-and-coupon-dates.md#working_days) (networkdays) | How many working days lie between two dates? |
| [`add_working_days`](working-days-and-coupon-dates.md#add_working_days) (workday) | Which day is so many working days later, or earlier? |
| [`business_day`](working-days-and-coupon-dates.md#business_day) | On which working day is something due when its date is a holiday? |
| [`date_after`](working-days-and-coupon-dates.md#date_after) | Which date is so many days, weeks, months or years later, or earlier? |
| [`day_of_week`](working-days-and-coupon-dates.md#day_of_week) | Which day of the week is a date? |
| [`financial_year`](working-days-and-coupon-dates.md#financial_year) | In which financial year, quarter and month does a day lie? |
| [`periods_of_year`](working-days-and-coupon-dates.md#periods_of_year) | On which days do the months or quarters of a financial year begin and end? |
| [`coupon_dates`](working-days-and-coupon-dates.md#coupon_dates) (coupncd) | When was the last coupon of a bond, and when is the next one? |
| [`coupon_days`](working-days-and-coupon-dates.md#coupon_days) (coupdaybs) | How many days of this coupon period are over, and how many are left? |
| [`coupon_count`](working-days-and-coupon-dates.md#coupon_count) (coupnum) | How many coupons are still to come until a bond is paid back? |

## [Taxes without any country](taxes-without-any-country.md)

| | |
|---|---|
| [`marginal_relief`](taxes-without-any-country.md#marginal_relief) | How much tax is taken off when an income is only just above a limit? |
| [`surcharge`](taxes-without-any-country.md#surcharge) | What does a tax come to with a surcharge for high incomes and a cess on top? |
| [`tax_credit`](taxes-without-any-country.md#tax_credit) | What tax is left after credits that are used in an order? |
| [`losses_carried`](taxes-without-any-country.md#losses_carried) | How much of this year's income do losses of earlier years take away, and what is left of them? |
| [`stepped_fee`](taxes-without-any-country.md#stepped_fee) | What is a fee that grows in steps with the amount? |
| [`interest_by_months`](taxes-without-any-country.md#interest_by_months) | What is the interest when every part of a month counts as a whole month? |
| [`late_fee`](taxes-without-any-country.md#late_fee) | What does it cost when something is handed in or paid so many days late? |
| [`minimum_tax`](taxes-without-any-country.md#minimum_tax) | What is the tax when it must be a part of the profit at least? |
| [`advance_tax_plan`](taxes-without-any-country.md#advance_tax_plan) | How much tax must be paid on each date of the year? |
| [`tax_withheld`](taxes-without-any-country.md#tax_withheld) | How much tax is held back from a payment? |
| [`foreign_tax_credit`](taxes-without-any-country.md#foreign_tax_credit) | How much of the tax paid abroad counts against the tax at home? |
| [`tax_rates_of`](taxes-without-any-country.md#tax_rates_of) | Which part of my income is tax, and what is the tax on the next amount that I earn? |
| [`depreciation_by_table`](taxes-without-any-country.md#depreciation_by_table) | How much value does an asset lose each year by a table of percentages? |

## [Bonds and bills](bonds-and-bills.md)

| | |
|---|---|
| [`accrued_interest`](bonds-and-bills.md#accrued_interest) | How much interest has built up since the last coupon? |
| [`bond_price`](bonds-and-bills.md#bond_price) | What is a bond worth at this yield? |
| [`bond_yield`](bonds-and-bills.md#bond_yield) | What does a bond yield at this price? |
| [`bond_risk`](bonds-and-bills.md#bond_risk) | How much does a bond price move when the yield moves (duration)? |
| [`current_yield`](bonds-and-bills.md#current_yield) | What is the coupon as a part of the price? |
| [`bill_yield`](bonds-and-bills.md#bill_yield) | What does an Indian treasury bill yield at this price? |
| [`bill_price`](bonds-and-bills.md#bill_price) | What is the price of an Indian treasury bill at this yield? |
| [`bill_discount`](bonds-and-bills.md#bill_discount) | What is the discount rate of a United States treasury bill at this price? |
| [`bill_price_from_discount`](bonds-and-bills.md#bill_price_from_discount) | What is the price of a United States treasury bill at this discount rate? |

## [More about bonds](more-about-bonds.md)

| | |
|---|---|
| [`interest_at_maturity`](more-about-bonds.md#interest_at_maturity) (accrintm) | How much interest is paid when all of it comes at the end? |
| [`price_at_maturity`](more-about-bonds.md#price_at_maturity) (pricemat) | What is a paper worth that pays all its interest at the end? |
| [`yield_at_maturity`](more-about-bonds.md#yield_at_maturity) (yieldmat) | What does a paper yield that pays all its interest at the end? |
| [`odd_first_price`](more-about-bonds.md#odd_first_price) (oddfprice) | What is a bond worth whose first coupon period is shorter or longer than the others? |
| [`odd_first_yield`](more-about-bonds.md#odd_first_yield) (oddfyield) | What does a bond yield whose first coupon period is shorter or longer than the others? |
| [`odd_last_price`](more-about-bonds.md#odd_last_price) (oddlprice) | What is a bond worth whose last coupon period is shorter or longer than the others? |
| [`odd_last_yield`](more-about-bonds.md#odd_last_yield) (oddlyield) | What does a bond yield whose last coupon period is shorter or longer than the others? |
| [`bill_bond_yield`](more-about-bonds.md#bill_bond_yield) (tbilleq) | What does a United States treasury bill yield when it is compared with a bond? |
| [`received_at_maturity`](more-about-bonds.md#received_at_maturity) (received) | How much do I get at the end for money put into a paper that is sold at a discount? |
| [`invested_rate`](more-about-bonds.md#invested_rate) (intrate) | Which rate did I earn on a paper that was bought and held to the end? |
| [`bond_price_change`](more-about-bonds.md#bond_price_change) | By how much does a bond price move when the yield moves, from duration and convexity? |
| [`duration_of_flows`](more-about-bonds.md#duration_of_flows) | After how many years does money come back on average (duration of any payments)? |
| [`basis_point_value`](more-about-bonds.md#basis_point_value) (dv01, pvbp) | How much money do I lose when the yield rises by one basis point (0.01 points)? |
| [`portfolio_duration`](more-about-bonds.md#portfolio_duration) | What is the duration of several bonds together? |
| [`yield_to_call`](more-about-bonds.md#yield_to_call) (ytc) | What does a bond yield when the company pays it back early (yield to call)? |
| [`yield_to_worst`](more-about-bonds.md#yield_to_worst) (ytw) | What is the least that a bond can yield when the company may pay it back early (yield to worst)? |
| [`callable_price`](more-about-bonds.md#callable_price) | What may I pay for a bond that can be paid back early, when I want this yield at least? |
| [`zero_coupon`](more-about-bonds.md#zero_coupon) | What is a bond worth that pays no coupon (zero-coupon bond)? |
| [`amortising_bond`](more-about-bonds.md#amortising_bond) | What is a bond worth that is paid back in parts? |
| [`floating_note`](more-about-bonds.md#floating_note) | What is a floating-rate note worth? |
| [`inflation_bond`](more-about-bonds.md#inflation_bond) | What do I pay for a bond that is linked to prices (inflation-linked bond)? |
| [`perpetual_bond`](more-about-bonds.md#perpetual_bond) | What is a bond worth that is never paid back (perpetual bond)? |
| [`preference_share`](more-about-bonds.md#preference_share) | What is a preference share worth? |
| [`bond_book_value`](more-about-bonds.md#bond_book_value) | At what value does a bond stand in the books over time? |
| [`bond_return_sources`](more-about-bonds.md#bond_return_sources) | Where does the return of a bond come from: coupons, interest on them, or its price? |
| [`bond_holding_return`](more-about-bonds.md#bond_holding_return) | What did I earn on a bond that I held for a while? |
| [`bond_total_return`](more-about-bonds.md#bond_total_return) | What does a bond earn a year when the coupons are put away at another rate (total return)? |
| [`convertible_bond`](more-about-bonds.md#convertible_bond) | What is a bond worth at least that can be changed into shares (convertible bond)? |
| [`refunding`](more-about-bonds.md#refunding) | Is it worth it to call back our bond and to borrow again at a lower rate (refunding)? |
| [`effective_duration`](more-about-bonds.md#effective_duration) | How strongly does a price move when the payments themselves can change (effective duration)? |
| [`key_rate_duration`](more-about-bonds.md#key_rate_duration) | How strongly does a price move when only one point of the rate curve moves (key rates)? |

## [Rates over time](rates-over-time.md)

| | |
|---|---|
| [`rate_curve`](rates-over-time.md#rate_curve) (zero_curve) | Which rates for every length of time are hidden in market prices (spot rates, bootstrapping)? |
| [`forward_rate`](rates-over-time.md#forward_rate) | Which rate for a later time is hidden in the rates of today (forward rate)? |
| [`par_rate`](rates-over-time.md#par_rate) | Which coupon must a new bond pay so that it costs exactly 100 (par rate)? |
| [`price_on_curve`](rates-over-time.md#price_on_curve) | What are payments worth today when each time has its own rate? |
| [`curve_rate`](rates-over-time.md#curve_rate) | What is the rate between two points of a rate curve? |
| [`curve_spread`](rates-over-time.md#curve_spread) (z_spread) | By how much does a bond yield more than a curve of safe rates (spread over the curve)? |
| [`interest_swap`](rates-over-time.md#interest_swap) | What is an interest rate swap worth, and which fixed rate would be fair? |
| [`forward_rate_agreement`](rates-over-time.md#forward_rate_agreement) (fra) | What is paid for a forward rate agreement (FRA) when its day comes? |
| [`rate_cap`](rates-over-time.md#rate_cap) | What does it cost to make sure that the rate of a loan never goes above a limit (cap)? |
| [`rate_floor`](rates-over-time.md#rate_floor) | What does it cost to make sure that a rate never goes below a limit (floor)? |
| [`rate_futures_hedge`](rates-over-time.md#rate_futures_hedge) | How many interest rate futures protect a loan, and which rate do I end up with? |

## [Matching money and debts](matching-money-and-debts.md)

| | |
|---|---|
| [`cash_matching`](matching-money-and-debts.md#cash_matching) | Which bonds do I buy so that they pay exactly what I owe, year after year (cash matching)? |
| [`immunise`](matching-money-and-debts.md#immunise) | Is my money protected when rates move (immunisation)? |
| [`maturity_gap`](matching-money-and-debts.md#maturity_gap) | How much more money than debts gets a new rate or comes due in each stretch of time (gap)? |
| [`rate_shock`](matching-money-and-debts.md#rate_shock) | What does a sudden move of rates do to my yearly income and to what I own? |

## [Leases and depreciation](leases-and-depreciation.md)

| | |
|---|---|
| [`lease`](leases-and-depreciation.md#lease) | How does a lease stand in the books (IFRS 16)? |
| [`lease_change`](leases-and-depreciation.md#lease_change) | What happens to a lease when its length or its payments change? |
| [`straight_line`](leases-and-depreciation.md#straight_line) (sln) | How much value does an asset lose each year, in equal parts? |
| [`written_down`](leases-and-depreciation.md#written_down) (wdv) | How much value does an asset lose each year, as a percentage of what is left? |
| [`rate_from_life`](leases-and-depreciation.md#rate_from_life) | Which yearly percentage writes an asset down to its residual value? |

## [Books](books.md)

| | |
|---|---|
| [`account_list`](books.md#account_list) | Which accounts do I have, and on which side does each of them grow? |
| [`journal_entry`](books.md#journal_entry) (journal) | Does my journal entry balance, and if not, by how much? |
| [`ledger`](books.md#ledger) | What is on each account after all entries, and do the books balance? |
| [`trial_balance`](books.md#trial_balance) | Do the balances of all my accounts agree? |
| [`day_book`](books.md#day_book) | What goes into the sales book, the purchase book and the other registers, and what is posted from them? |
| [`running_balance`](books.md#running_balance) | What was the balance of an account after each entry? |
| [`average_balance`](books.md#average_balance) | What was the average balance of an account? |
| [`opening_balance`](books.md#opening_balance) | Which opening balances do I book, and which amount makes them balance? |
| [`petty_cash`](books.md#petty_cash) (imprest) | How much does the petty cash need to be full again, and what was it spent on? |

## [The end of a year in the books](the-end-of-a-year-in-the-books.md)

| | |
|---|---|
| [`adjusting_entries`](the-end-of-a-year-in-the-books.md#adjusting_entries) | Which entries bring my accounts up to date at the end of the year, and what is the profit then? |
| [`closing_entries`](the-end-of-a-year-in-the-books.md#closing_entries) | Which entries close the income and the expenses at the end of the year? |
| [`correct_errors`](the-end-of-a-year-in-the-books.md#correct_errors) | Which entries correct errors in the books, and what was on the suspense account? |
| [`bank_reconciliation`](the-end-of-a-year-in-the-books.md#bank_reconciliation) (brs) | Why does my bank show another balance than my cash book, and is everything explained? |
| [`incomplete_records`](the-end-of-a-year-in-the-books.md#incomplete_records) | What was the profit when there are no full books? |
| [`non_profit_accounts`](the-end-of-a-year-in-the-books.md#non_profit_accounts) | What is the surplus of a club, a trust or a society, and how does its balance sheet look? |
| [`income_from_receipts`](the-end-of-a-year-in-the-books.md#income_from_receipts) | How do money received and paid become the income and the expenses of the year? |
| [`accrual_from_cash`](the-end-of-a-year-in-the-books.md#accrual_from_cash) | What is my profit when it is counted by what was earned, and not by when money moved? |
| [`roll_forward`](the-end-of-a-year-in-the-books.md#roll_forward) | How does an opening balance become the closing balance, and which number is missing? |
| [`doubtful_debts`](the-end-of-a-year-in-the-books.md#doubtful_debts) | What do bad and doubtful customers cost this year, and what goes into the balance sheet? |
| [`spread_over_months`](the-end-of-a-year-in-the-books.md#spread_over_months) | How much of a payment for a longer time belongs to each month, and how much until today? |
| [`recurring_bill`](the-end-of-a-year-in-the-books.md#recurring_bill) | What does a bill that comes every month or quarter add up to, with a first and a last part? |
| [`currency_gain`](the-end-of-a-year-in-the-books.md#currency_gain) | What did I gain or lose because the rate of another currency changed, on bills that are paid and on open ones? |

## [Customers, suppliers and bills](customers-suppliers-and-bills.md)

| | |
|---|---|
| [`party_balances`](customers-suppliers-and-bills.md#party_balances) | How much does each customer owe me, and how much do I owe each supplier? |
| [`match_payments`](customers-suppliers-and-bills.md#match_payments) (fifo_match) | Which bills does a payment pay, and what is still open? |
| [`days_to_pay`](customers-suppliers-and-bills.md#days_to_pay) | How many days does a customer take to pay, bill by bill? |
| [`apply_advance`](customers-suppliers-and-bills.md#apply_advance) | How much of an advance is used for each bill, and what is left of it? |
| [`bill_of_exchange`](customers-suppliers-and-bills.md#bill_of_exchange) | When is a bill of exchange due, what does the bank pay for it, and how is it booked? |
| [`average_due_date`](customers-suppliers-and-bills.md#average_due_date) | On which one day can I pay several bills, so that nobody loses interest? |
| [`account_current`](customers-suppliers-and-bills.md#account_current) | What is the balance of a running account between two people, with interest? |

## [Partners, branches and special sales](partners-branches-and-special-sales.md)

| | |
|---|---|
| [`partnership`](partners-branches-and-special-sales.md#partnership) | What does each partner get when the profit is shared, when one joins or leaves, or when the firm is closed? |
| [`partner_death`](partners-branches-and-special-sales.md#partner_death) | What does a firm owe to the family of a partner who died? |
| [`piecemeal_payments`](partners-branches-and-special-sales.md#piecemeal_payments) | When a firm is closed bit by bit, who gets the money each time some comes in? |
| [`firm_to_company`](partners-branches-and-special-sales.md#firm_to_company) | What does a company pay for a firm, and what does each partner get? |
| [`branch_accounts`](partners-branches-and-special-sales.md#branch_accounts) | What did a branch earn when the head office keeps its books? |
| [`department_accounts`](partners-branches-and-special-sales.md#department_accounts) | What does each department of a shop earn? |
| [`foreign_branch`](partners-branches-and-special-sales.md#foreign_branch) | How do the books of a branch in another currency look in the currency of the head office? |
| [`consignment`](partners-branches-and-special-sales.md#consignment) | What do I earn on goods that an agent sells for me, and what does the agent owe me? |
| [`venture_account`](partners-branches-and-special-sales.md#venture_account) | What did a deal that we did together bring, and who pays whom? |
| [`goods_on_approval`](partners-branches-and-special-sales.md#goods_on_approval) | Goods are with customers who may still give them back: what is sold, and what is my stock? |
| [`hire_purchase`](partners-branches-and-special-sales.md#hire_purchase) | How much interest is in each instalment when I buy something on hire purchase? |
| [`split_cost_centres`](partners-branches-and-special-sales.md#split_cost_centres) | How do I split a cost over cost centres, when some pay a fixed amount and the rest is shared? |

## [Fixed assets](fixed-assets.md)

| | |
|---|---|
| [`fixed_declining`](fixed-assets.md#fixed_declining) (db) | How much does an asset lose in a year with one fixed percentage that is worked out from its life? |
| [`double_declining`](fixed-assets.md#double_declining) (ddb) | How much does an asset lose in a period with the double declining method? |
| [`variable_declining`](fixed-assets.md#variable_declining) (vdb) | How much does an asset lose between two times, when the declining method changes to equal parts as soon as that is more? |
| [`sum_of_years`](fixed-assets.md#sum_of_years) (syd) | How much does an asset lose in a year by the sum of the years' digits? |
| [`units_of_production`](fixed-assets.md#units_of_production) | How much does a machine lose in value by what it makes? |
| [`french_linear`](fixed-assets.md#french_linear) (amorlinc) | How much does an asset lose in a year by the French straight-line method (AMORLINC)? |
| [`french_declining`](fixed-assets.md#french_declining) (amordegrc) | How much does an asset lose in a year by the French declining method (AMORDEGRC)? |
| [`part_year_depreciation`](fixed-assets.md#part_year_depreciation) | How much depreciation belongs to a year in which the asset was there only for a part? |
| [`asset_components`](fixed-assets.md#asset_components) | How is an asset written off when its parts have different lives (IAS 16)? |
| [`capitalised_interest`](fixed-assets.md#capitalised_interest) | How much interest belongs to the cost of something that is being built (IAS 23)? |
| [`changed_estimate`](fixed-assets.md#changed_estimate) | What is the depreciation after the life or the residual value of an asset was estimated anew? |
| [`asset_improvement`](fixed-assets.md#asset_improvement) | Does money spent on an asset count as a cost of the year, or does it add to the asset? |
| [`asset_sale`](fixed-assets.md#asset_sale) | What is the gain or the loss when an asset is sold? |
| [`government_grant`](fixed-assets.md#government_grant) | How does a grant from the state for an asset stand in the books (IAS 20)? |
| [`two_books`](fixed-assets.md#two_books) | How far apart are the company's books and the tax books for one asset, and what deferred tax comes from it? |
| [`revaluation`](fixed-assets.md#revaluation) | What happens when an asset is put in the books at a new value (IAS 16)? |
| [`impairment`](fixed-assets.md#impairment) | How much must be written off when an asset is worth less than it stands for in the books (IAS 36)? |
| [`impairment_of_unit`](fixed-assets.md#impairment_of_unit) | How is a loss shared among assets that earn money only together (IAS 36)? |
| [`investment_property`](fixed-assets.md#investment_property) | What does a property that is let bring to the profit of a year (IAS 40)? |
| [`held_for_sale`](fixed-assets.md#held_for_sale) | At what value does an asset stand that is to be sold soon (IFRS 5)? |
| [`living_assets`](fixed-assets.md#living_assets) | What did animals and plants gain in value in a year (IAS 41)? |
| [`asset_pool`](fixed-assets.md#asset_pool) | How much is written off when assets of one kind are written down together in one pool or block? |
| [`first_adoption`](fixed-assets.md#first_adoption) | What changes in equity when a company uses new accounting standards for the first time (IFRS 1)? |
| [`asset_register`](fixed-assets.md#asset_register) | How do all assets of a company develop in a year: cost, additions, depreciation, sales and value at the end? |

## [Intangible assets](intangible-assets.md)

| | |
|---|---|
| [`amortisation`](intangible-assets.md#amortisation) | How much is written off each year from a patent, a licence or another intangible asset (IAS 38)? |
| [`development_costs`](intangible-assets.md#development_costs) | Which costs of research and development become an asset, and which are a cost of the year (IAS 38)? |
| [`goodwill_impairment`](intangible-assets.md#goodwill_impairment) | Is the goodwill of a part of a company still worth what it stands for, and if not, how much is written off (IAS 36)? |
| [`exploration_cost`](intangible-assets.md#exploration_cost) | Which costs of searching for oil, gas or minerals become an asset (IFRS 6)? |
| [`software_cost`](intangible-assets.md#software_cost) | Which costs of software or of a cloud service become an asset? |

## [Revenue from contracts](revenue-from-contracts.md)

| | |
|---|---|
| [`contract_revenue`](revenue-from-contracts.md#contract_revenue) | How does a contract with several promises become revenue, period by period (IFRS 15)? |
| [`allocate_price`](revenue-from-contracts.md#allocate_price) | How is one price split among several things that are sold together (IFRS 15)? |
| [`variable_price`](revenue-from-contracts.md#variable_price) | How much of a price with a bonus, a penalty or returns counts as revenue (IFRS 15)? |
| [`revenue_over_time`](revenue-from-contracts.md#revenue_over_time) | How much revenue belongs to this period when the work goes on over several periods (IFRS 15)? |
| [`construction_contract`](revenue-from-contracts.md#construction_contract) | How does a building contract over several years stand in the books: revenue, profit, a loss to come, and what was billed? |
| [`financing_in_price`](revenue-from-contracts.md#financing_in_price) | How much of a price is really interest, because it is paid much later or much earlier (IFRS 15)? |
| [`loyalty_points`](revenue-from-contracts.md#loyalty_points) | How much of the sales belongs to points that customers will use later (IFRS 15)? |
| [`warranty_provision`](revenue-from-contracts.md#warranty_provision) | How much must be set aside for repairs under warranty (IAS 37)? |
| [`contract_cost`](revenue-from-contracts.md#contract_cost) | Is the cost of winning a contract, such as a commission, an asset or a cost of the year (IFRS 15)? |
| [`principal_or_agent`](revenue-from-contracts.md#principal_or_agent) | Is the whole price my revenue, or only my commission (IFRS 15)? |
| [`regulatory_balance`](revenue-from-contracts.md#regulatory_balance) | What may a company with prices set by the state still charge, or what must it give back (IFRS 14)? |

## [Tax in the books](tax-in-the-books.md)

| | |
|---|---|
| [`current_tax`](tax-in-the-books.md#current_tax) | How much tax belongs to the year, and how much of it is still to be paid (IAS 12)? |
| [`deferred_tax`](tax-in-the-books.md#deferred_tax) | What deferred tax comes from values that differ between the books and the tax law (IAS 12)? |
| [`loss_tax_asset`](tax-in-the-books.md#loss_tax_asset) | How much of old losses may stand in the books as a tax asset (IAS 12)? |
| [`tax_reconciliation`](tax-in-the-books.md#tax_reconciliation) | Why is the tax in the books not the rate of the law times the profit (IAS 12)? |
| [`effective_tax_rate`](tax-in-the-books.md#effective_tax_rate) | Which part of its profit does a company really pay as tax, in the books and in cash? |

## [Provisions](provisions.md)

| | |
|---|---|
| [`best_estimate`](provisions.md#best_estimate) | How high is a provision when the amount is not certain (IAS 37)? |
| [`discounted_provision`](provisions.md#discounted_provision) | What is a provision worth today when it must be paid only in some years (IAS 37)? |
| [`onerous_contract`](provisions.md#onerous_contract) | How much must be set aside for a contract that will lose money (IAS 37)? |
| [`site_restoration`](provisions.md#site_restoration) | How does the later cost of clearing a site stand in the books (IAS 16, IAS 37, IFRIC 1)? |
| [`events_after`](provisions.md#events_after) | What happens after the end of the year: which events change the accounts, and which are only told (IAS 10)? |

## [Shares in the books](shares-in-the-books.md)

| | |
|---|---|
| [`restated_earnings_per_share`](shares-in-the-books.md#restated_earnings_per_share) | What were the earnings per share of earlier years, when shares are counted as after a bonus issue, a split or a rights issue (IAS 33)? |
| [`share_issue`](shares-in-the-books.md#share_issue) | What goes into share capital and what into the premium when shares are issued, also when they are paid in steps? |
| [`share_buyback_books`](shares-in-the-books.md#share_buyback_books) | What changes in equity when a company buys back its own shares? |
| [`bonus_issue`](shares-in-the-books.md#bonus_issue) | How many shares are given out in a bonus issue, and which reserves become capital? |
| [`rights_issue`](shares-in-the-books.md#rights_issue) (terp) | What is a share worth after a rights issue, and what is a right worth? |
| [`preference_redemption`](shares-in-the-books.md#preference_redemption) | What happens in the books when preference shares are paid back? |
| [`debenture_redemption`](shares-in-the-books.md#debenture_redemption) | What happens in the books when debentures are paid back? |
| [`share_forfeiture`](shares-in-the-books.md#share_forfeiture) | What happens in the books when shares are taken back because a call was not paid, and then sold again? |
| [`underwriting`](shares-in-the-books.md#underwriting) | How many shares must each underwriter take when an issue is not fully taken up, and what does each one get? |
| [`sweat_equity`](shares-in-the-books.md#sweat_equity) | What do shares cost that are given for work or know-how instead of money (IFRS 2)? |

## [Groups of companies](groups-of-companies.md)

| | |
|---|---|
| [`purchase_price`](groups-of-companies.md#purchase_price) | What does a buyer pay for a company, in the sense of the books (IFRS 3)? |
| [`fair_value_allocation`](groups-of-companies.md#fair_value_allocation) (ppa) | What was found in a company that was bought, at which values, and how much goodwill is left (purchase price allocation, IFRS 3)? |
| [`goodwill`](groups-of-companies.md#goodwill) | How much goodwill comes from buying a company? |
| [`bargain_purchase`](groups-of-companies.md#bargain_purchase) | How large is the gain when a company is bought for less than it is worth? |
| [`minority_interest`](groups-of-companies.md#minority_interest) (nci) | What belongs to the outside owners of a company in the group? |
| [`intragroup_removal`](groups-of-companies.md#intragroup_removal) | What is left of sales, costs and debts when deals inside the group are taken out? |
| [`unrealised_profit`](groups-of-companies.md#unrealised_profit) | How much profit is still in goods that one company of a group sold to another one? |
| [`step_acquisition`](groups-of-companies.md#step_acquisition) | What happens when a buyer who has some shares buys more and gets control (IFRS 3)? |
| [`part_disposal`](groups-of-companies.md#part_disposal) | What is the gain when so much of a company is sold that control is lost (IFRS 10)? |
| [`ownership_change`](groups-of-companies.md#ownership_change) | What changes when the parent buys or sells a part of a company and keeps control (IFRS 10, paragraph 23)? |
| [`reverse_acquisition`](groups-of-companies.md#reverse_acquisition) (reverse_merger) | What was paid, and how much goodwill is there, when the company that gives out the shares is really the one that was taken over (IFRS 3, B19 to B27)? |
| [`equity_method`](groups-of-companies.md#equity_method) | What does a share in an associate stand for in the books, year by year (IAS 28)? |
| [`joint_venture`](groups-of-companies.md#joint_venture) | What does a share in a joint venture stand for in the books, when a part of it was paid with an asset (IFRS 11, IAS 28)? |
| [`joint_operation`](groups-of-companies.md#joint_operation) | How does a part of a joint operation stand in the own books, line by line (IFRS 11, paragraph 20)? |
| [`common_control_merger`](groups-of-companies.md#common_control_merger) | How do the books look after two companies of the same owner are merged (pooling of interests)? |
| [`amalgamation`](groups-of-companies.md#amalgamation) | How many shares of the new company do the owners of each old company get, and how much goodwill arises? |
| [`capital_reduction`](groups-of-companies.md#capital_reduction) | Is it enough when a company cuts its share capital to get rid of old losses, and what is left (internal reconstruction)? |
| [`chain_holding`](groups-of-companies.md#chain_holding) | How much of a company belongs to the top of a chain, when one company owns the next one? |
| [`cross_holding`](groups-of-companies.md#cross_holding) | Who earns what when companies own parts of each other? |
| [`group_accounts`](groups-of-companies.md#group_accounts) (consolidation) | How do the accounts of a whole group look: a parent and its subsidiaries, line by line, with everything inside the group taken out (IFRS 10)? |

## [Foreign money in the books](foreign-money-in-the-books.md)

| | |
|---|---|
| [`foreign_deal`](foreign-money-in-the-books.md#foreign_deal) | What does a deal in another currency gain or lose until it is paid (IAS 21)? |
| [`restate_balances`](foreign-money-in-the-books.md#restate_balances) | How do balances in other currencies stand at the end of a year, and what goes into the profit (IAS 21, paragraph 23)? |
| [`translate_statements`](foreign-money-in-the-books.md#translate_statements) | How do the accounts of a foreign company look in the currency of the group (closing rate method, IAS 21, paragraph 39)? |
| [`translate_temporal`](foreign-money-in-the-books.md#translate_temporal) | How do the accounts of a foreign company look when it is treated like a part of the parent (temporal method)? |
| [`hyperinflation`](foreign-money-in-the-books.md#hyperinflation) (ias29) | How do accounts look in money of the last day when prices rise very fast (IAS 29)? |

## [Leases: owners, changes and special cases](leases-owners-changes-and-special-cases.md)

| | |
|---|---|
| [`lease_reduction`](leases-owners-changes-and-special-cases.md#lease_reduction) | What happens in the books of the tenant when a lease gets less space or a shorter time (IFRS 16, paragraph 45)? |
| [`lessor_finance_lease`](leases-owners-changes-and-special-cases.md#lessor_finance_lease) | How does a lease stand in the books of the owner when the tenant gets almost all risks and rewards (finance lease, IFRS 16)? |
| [`lessor_lease`](leases-owners-changes-and-special-cases.md#lessor_lease) | What does the owner of a thing earn on a lease that is only a rental (operating lease, IFRS 16, paragraph 81)? |
| [`sale_leaseback`](leases-owners-changes-and-special-cases.md#sale_leaseback) | What does somebody gain who sells a thing and rents it back (IFRS 16, paragraphs 98 to 103)? |
| [`indexed_lease`](leases-owners-changes-and-special-cases.md#indexed_lease) | How does a lease stand in the books when the rent follows a price index (IFRS 16, paragraphs 28 and 42)? |
| [`short_lease`](leases-owners-changes-and-special-cases.md#short_lease) | May a short or a small lease stay out of the balance sheet, and what does it cost in each period (IFRS 16, paragraphs 5 to 8)? |
| [`lease_kind`](leases-owners-changes-and-special-cases.md#lease_kind) | Is a lease a finance lease or an operating lease for the owner (IFRS 16, paragraphs 61 to 65)? |

## [Financial instruments](financial-instruments.md)

| | |
|---|---|
| [`effective_interest`](financial-instruments.md#effective_interest) (amortised_cost) | What is the real interest rate of a loan or a bond with all its fees, and what does it stand for after each period (effective interest method, IFRS 9)? |
| [`spread_fees`](financial-instruments.md#spread_fees) | How are fees and a premium or discount spread over the life of a loan or a bond? |
| [`fair_value_changes`](financial-instruments.md#fair_value_changes) | Where do the changes go when shares or bonds stand in the books at fair value (IFRS 9)? |
| [`credit_loss_table`](financial-instruments.md#credit_loss_table) | How much is set aside for customers who may not pay, by the age of their bills (expected credit losses, IFRS 9)? |
| [`credit_loss_stages`](financial-instruments.md#credit_loss_stages) (ecl) | How much is set aside for loans in the three stages (expected credit losses, IFRS 9)? |
| [`split_convertible`](financial-instruments.md#split_convertible) | How much of a convertible bond is debt, and how much is equity, for the company that issued it (IAS 32)? |
| [`hedge_effect`](financial-instruments.md#hedge_effect) | Does a hedge work: do its gains make up for the losses of what it protects? |
| [`hedge_entries`](financial-instruments.md#hedge_entries) | How are the gains and losses of a hedge booked (IFRS 9, part 6.5)? |
| [`loan_modification`](financial-instruments.md#loan_modification) | What is gained or lost when the terms of a loan are changed, or when it is paid back early (IFRS 9)? |
| [`financial_guarantee`](financial-instruments.md#financial_guarantee) | What does a guarantee for the loan of somebody else stand for in the books of the one who gives it (IFRS 9)? |
| [`investment_accounts`](financial-instruments.md#investment_accounts) | What do shares or bonds stand for after buying, selling, bonus shares and dividends, and what was gained? |
| [`fair_value_level`](financial-instruments.md#fair_value_level) | Which price is the fair value when there are several sources (IFRS 13)? |

## [Company numbers](company-numbers.md)

| | |
|---|---|
| [`read_company`](company-numbers.md#read_company) | How is a company doing? All its ratios for two years. |
| [`explain_company`](company-numbers.md#explain_company) | How is one ratio of read_company worked out for this year? |

## [Statements](statements.md)

| | |
|---|---|
| [`income_statement`](statements.md#income_statement) (profit_and_loss) | What did a company earn in the year (profit and loss)? |
| [`balance_sheet`](statements.md#balance_sheet) | What does a company own, what does it owe, and does the balance sheet balance? |
| [`cash_flow_indirect`](statements.md#cash_flow_indirect) | How did the profit become cash (cash flow statement, indirect method)? |
| [`cash_flow_direct`](statements.md#cash_flow_direct) | Where did cash come from and where did it go (cash flow statement, direct method)? |
| [`cash_flow_convert`](statements.md#cash_flow_convert) | How do the lines of the profit and loss become cash received and paid (indirect turned into direct)? |
| [`equity_changes`](statements.md#equity_changes) | How did the owners' equity change in the year, part by part? |
| [`statements`](statements.md#statements) | How do all statements of a company come out of its trial balance, and do they fit together? |
| [`common_size`](statements.md#common_size) | What is every line in percent of sales or of all assets (common size)? |
| [`trend_table`](statements.md#trend_table) | How did the lines of a statement develop over several years, side by side? |
| [`restate_earlier`](statements.md#restate_earlier) | How do earlier years look after a mistake is put right or a method is changed? |
| [`segment_report`](statements.md#segment_report) | Which parts of a company must be reported by themselves (segments)? |
| [`interim_report`](statements.md#interim_report) | What is the profit of a quarter or a half-year, with the tax rate of the whole year? |
| [`discontinued_part`](statements.md#discontinued_part) | How is a stopped business shown apart from the rest (discontinued operations)? |
| [`fund_flow`](statements.md#fund_flow) | Where did working capital come from and what was it used for (fund flow statement)? |
| [`value_added_statement`](statements.md#value_added_statement) | How much value did a company add, and who got it (value added statement)? |
| [`trader_accounts`](statements.md#trader_accounts) | What did a trader earn, and what do the trader's books look like at the end of the year (final accounts)? |
| [`profit_by_part`](statements.md#profit_by_part) | What does each branch, project, customer or product earn? |
| [`compare_periods`](statements.md#compare_periods) | How does this month, quarter and year so far compare with the one before and with last year? |
| [`income_statement_groups`](statements.md#income_statement_groups) | How does the profit and loss look in the new groups of IFRS 18? |
| [`government_funds`](statements.md#government_funds) | What did each fund of a town or a state receive and spend, and what is left in it? |

## [Stock of goods](stock-of-goods.md)

| | |
|---|---|
| [`stock_fifo`](stock-of-goods.md#stock_fifo) (fifo) | What is my stock worth when the oldest goods go out first (FIFO)? |
| [`stock_average`](stock-of-goods.md#stock_average) | What is my stock worth at its weighted average cost? |
| [`stock_lifo`](stock-of-goods.md#stock_lifo) (lifo) | What is my stock worth when the newest goods go out first (LIFO)? |
| [`lifo_reserve`](stock-of-goods.md#lifo_reserve) | How do LIFO numbers become FIFO numbers (LIFO reserve)? |
| [`stock_by_item`](stock-of-goods.md#stock_by_item) | What is my stock worth when each thing has its own cost (cars, jewels, houses)? |
| [`stock_retail`](stock-of-goods.md#stock_retail) | What did the stock of a shop cost, when only its sale prices are known (retail method)? |
| [`stock_lower_value`](stock-of-goods.md#stock_lower_value) | Must my stock be written down, because it will bring less than it cost (lower of cost and net realisable value)? |
| [`stock_method_effect`](stock-of-goods.md#stock_method_effect) | How do profit and ratios change with the method for stock: FIFO, average or LIFO? |
| [`stock_count`](stock-of-goods.md#stock_count) | How far is the stock that was counted from the stock in the books? |
| [`stock_summary`](stock-of-goods.md#stock_summary) | What was there at the start, what came in, what went out and what is left, for each product? |
| [`landed_cost`](stock-of-goods.md#landed_cost) | What do goods really cost when freight, duty and insurance are shared out (landed cost)? |
| [`stock_ledger`](stock-of-goods.md#stock_ledger) | How much of each product is in which place and in which batch, and what is it worth? |
| [`stock_short`](stock-of-goods.md#stock_short) | What happens when more goods go out than are there (negative stock)? |
| [`stock_age`](stock-of-goods.md#stock_age) | How old is my stock? |
| [`average_prices`](stock-of-goods.md#average_prices) | At what price did I buy and sell on average? |
| [`gross_profit_by_sale`](stock-of-goods.md#gross_profit_by_sale) | What did I earn on each sale? |
| [`actual_costing`](stock-of-goods.md#actual_costing) | What did goods really cost, when the differences from the standard price are known after the month? |
| [`cost_split`](stock-of-goods.md#cost_split) | How much material, wages and other costs are in the cost of what was sold? |

## [Cost of a product](cost-of-a-product.md)

| | |
|---|---|
| [`cost_sheet`](cost-of-a-product.md#cost_sheet) | What did my goods cost, step by step (cost sheet)? |
| [`material_loss`](cost-of-a-product.md#material_loss) | What does usable material cost when some of it is lost? |
| [`wage_cost`](cost-of-a-product.md#wage_cost) | What do wages cost with overtime and idle time, and who bears it? |
| [`halsey_bonus`](cost-of-a-product.md#halsey_bonus) | What bonus does a worker get for saved time (Halsey)? |
| [`rowan_bonus`](cost-of-a-product.md#rowan_bonus) | What bonus does a worker get for saved time (Rowan)? |
| [`staff_turnover`](cost-of-a-product.md#staff_turnover) | How many of my people leave (staff turnover)? |
| [`overhead_shares`](cost-of-a-product.md#overhead_shares) | How are common costs shared out over departments? |
| [`service_departments`](cost-of-a-product.md#service_departments) | How does the cost of departments that serve each other reach the production departments? |
| [`overhead_rate`](cost-of-a-product.md#overhead_rate) | At what rate are overheads charged to the work? |
| [`overhead_difference`](cost-of-a-product.md#overhead_difference) | Were too many or too few overheads charged? |
| [`activity_costing`](cost-of-a-product.md#activity_costing) (activity_based_costing) | What does each product cost when overheads follow the work that it causes (activity based costing, ABC)? |
| [`job_cost`](cost-of-a-product.md#job_cost) | What does a job cost, and what should it be sold for? |
| [`batch_size`](cost-of-a-product.md#batch_size) (ebq, economic_batch_quantity) | How many should I make in one batch? |
| [`contract_cost_account`](cost-of-a-product.md#contract_cost_account) | What did I earn so far on a contract that is not finished? |
| [`process_cost`](cost-of-a-product.md#process_cost) | What do goods cost that go through several processes, with losses and half-finished units? |
| [`equivalent_units`](cost-of-a-product.md#equivalent_units) | How many whole units are half-finished units worth? |
| [`joint_products`](cost-of-a-product.md#joint_products) | How is one cost shared out over several products of the same process? |
| [`by_product`](cost-of-a-product.md#by_product) | What does my main product cost when a side product brings in some money? |
| [`service_cost`](cost-of-a-product.md#service_cost) | What does one unit of a service cost, such as a tonne carried for one kilometre? |
| [`cost_reconciliation`](cost-of-a-product.md#cost_reconciliation) | Why do my cost books and my financial books show different profits? |
| [`backflush`](cost-of-a-product.md#backflush) | How do I find costs backwards from what was finished (backflush costing)? |

## [Costs and profit](costs-and-profit.md)

| | |
|---|---|
| [`break_even_mix`](costs-and-profit.md#break_even_mix) | How much must I sell to lose nothing when I sell several products? |
| [`financial_leverage`](costs-and-profit.md#financial_leverage) (dfl, degree_of_financial_leverage) | By how much does the profit of the owners move when the operating profit moves by 1%? |
| [`total_leverage`](costs-and-profit.md#total_leverage) (dtl, dcl, degree_of_total_leverage) | By how much does the profit of the owners move when the sales move by 1%? |
| [`contribution`](costs-and-profit.md#contribution) | What does each sale leave for the fixed costs and the profit (contribution)? |
| [`target_profit`](costs-and-profit.md#target_profit) | How much must I sell to earn a certain profit? |
| [`absorption_profit`](costs-and-profit.md#absorption_profit) | What is my profit when fixed costs are a part of the stock (absorption costing)? |
| [`marginal_profit`](costs-and-profit.md#marginal_profit) | What is my profit when fixed costs are never a part of the stock (marginal or variable costing)? |
| [`cost_behaviour`](costs-and-profit.md#cost_behaviour) | Which part of a cost is fixed, and which part moves with the units? |
| [`scale_economies`](costs-and-profit.md#scale_economies) | Does one unit get cheaper when I make more (economies of scale)? |
| [`shutdown_point`](costs-and-profit.md#shutdown_point) | From which sales on is it better to keep a factory running than to close it for some time? |
| [`margin_levels`](costs-and-profit.md#margin_levels) | What does each product and each group leave, level by level (contribution in several steps)? |

## [Decisions](decisions.md)

| | |
|---|---|
| [`make_or_buy`](decisions.md#make_or_buy) | Should I make a part myself or buy it? |
| [`special_order`](decisions.md#special_order) | Should I take an order at a lower price? |
| [`drop_product`](decisions.md#drop_product) | Should I drop a product or close a branch? |
| [`scarce_resource`](decisions.md#scarce_resource) | What should I make when there is not enough of something, such as machine hours? |
| [`process_further`](decisions.md#process_further) | Should I sell a product now, or work on it and sell it for more? |
| [`replace_or_keep`](decisions.md#replace_or_keep) | Should I replace a machine now or keep it? |
| [`cost_plus_price`](decisions.md#cost_plus_price) | What price covers my cost and a profit? |
| [`target_cost`](decisions.md#target_cost) | What may a product cost, when the market sets the price? |
| [`best_price`](decisions.md#best_price) | Which price brings the most profit? |
| [`transfer_price`](decisions.md#transfer_price) | At what price should one division sell to another division of the same company? |
| [`life_cycle_cost`](decisions.md#life_cycle_cost) | What does something cost over its whole life? |
| [`quality_cost`](decisions.md#quality_cost) | What does good and bad quality cost me? |
| [`throughput`](decisions.md#throughput) | Which product earns most at the machine that limits everything (throughput accounting)? |
| [`just_in_time`](decisions.md#just_in_time) | What do I save a year when goods come just in time? |
| [`learning_curve`](decisions.md#learning_curve) | How much time does work take when people get faster with practice (learning curve)? |

## [Market and industry](market-and-industry.md)

| | |
|---|---|
| [`market_share`](market-and-industry.md#market_share) | How large is the market, and which part of it do I have? |
| [`market_concentration`](market-and-industry.md#market_concentration) (hhi, herfindahl) | Is a market in the hands of a few (HHI)? |
| [`price_elasticity`](market-and-industry.md#price_elasticity) | How strongly do my customers react to a price (price elasticity of demand)? |
| [`income_elasticity`](market-and-industry.md#income_elasticity) | How does demand change with the income of the buyers? |
| [`cross_elasticity`](market-and-industry.md#cross_elasticity) | Does the price of another product change my sales? |
| [`supply_elasticity`](market-and-industry.md#supply_elasticity) | How much more is offered when the price rises? |
| [`price_change_break_even`](market-and-industry.md#price_change_break_even) | How much more must I sell after a lower price, or how much may I lose after a higher one? |
| [`market_price`](market-and-industry.md#market_price) | At which price do buyers and sellers meet (equilibrium)? |
| [`marginal_cost`](market-and-industry.md#marginal_cost) | What does one more unit cost, and from where on does it get dearer? |
| [`market_output`](market-and-industry.md#market_output) (monopoly_price) | What price comes out when I sell alone, and when many sell (monopoly and competition)? |
| [`customer_profit`](market-and-industry.md#customer_profit) | Which customers earn me money, and which ones cost me money? |

## [Making and service](making-and-service.md)

| | |
|---|---|
| [`capacity`](making-and-service.md#capacity) | How much can I make (capacity)? |
| [`production_plan`](making-and-service.md#production_plan) (aggregate_plan) | How many people do I need in each month, and what does the plan cost (aggregate planning)? |
| [`material_plan`](making-and-service.md#material_plan) (mrp) | Which parts must I order or make, how many, and when (MRP)? |
| [`line_balance`](making-and-service.md#line_balance) | How do I share out the work of a line over its stations? |
| [`productivity`](making-and-service.md#productivity) | How much do I get out of what I put in: people, material, all together? |
| [`control_chart`](making-and-service.md#control_chart) | Is my process steady, or did something change (control chart)? |
| [`maintenance_plan`](making-and-service.md#maintenance_plan) | How often should I service machines before they fail? |
| [`spare_parts`](making-and-service.md#spare_parts) | How many spare parts must I keep? |
| [`best_location`](making-and-service.md#best_location) | Where should a warehouse stand? |
| [`efficiency_frontier`](making-and-service.md#efficiency_frontier) | Which of my shops get the most out of what they use, compared with each other (DEA)? |
| [`work_together`](making-and-service.md#work_together) | How long does a job take when several work on it together? |
| [`parts_list_cost`](making-and-service.md#parts_list_cost) (bom_cost) | What does a product cost that is made of parts, in several levels (bill of materials)? |
| [`work_order_cost`](making-and-service.md#work_order_cost) | What did an order cost, against its plan (work order)? |
| [`downtime_cost`](making-and-service.md#downtime_cost) | What do stoppages cost me, and which cause costs most? |

## [Selling and buying](selling-and-buying.md)

| | |
|---|---|
| [`price_rule`](selling-and-buying.md#price_rule) | What do I pay for a quantity, with the price list and all discounts? |
| [`free_goods`](selling-and-buying.md#free_goods) | What does one piece really cost when some are free (buy some, get some)? |
| [`compare_offers`](selling-and-buying.md#compare_offers) | Which supplier is really the cheapest? |
| [`payment_terms`](selling-and-buying.md#payment_terms) | When must a bill be paid, and how much each time? |
| [`credit_limit`](selling-and-buying.md#credit_limit) | How much may a customer owe me (credit limit)? |
| [`sales_target`](selling-and-buying.md#sales_target) | How much commission do I get when I am above or below my target? |
| [`freight_charge`](selling-and-buying.md#freight_charge) | What does it cost to send goods, by weight or by value? |
| [`progress_bill`](selling-and-buying.md#progress_bill) | What can I bill for a project now, and which work is not billed yet? |
| [`time_bill`](selling-and-buying.md#time_bill) | What do I bill for a time sheet? |
| [`loyalty_value`](selling-and-buying.md#loyalty_value) | What are my points and my coupon worth? |

## [Ratios](ratios.md)

| | |
|---|---|
| [`gross_margin`](ratios.md#gross_margin) | What is left of sales after the cost of the goods? |
| [`ebitda_margin`](ratios.md#ebitda_margin) | What is the EBITDA margin? |
| [`operating_margin`](ratios.md#operating_margin) | What is the operating margin? |
| [`net_margin`](ratios.md#net_margin) | How much of each sale is profit? |
| [`return_on_equity`](ratios.md#return_on_equity) (roe) | What does the company earn on the owners' money (ROE)? |
| [`return_on_assets`](ratios.md#return_on_assets) (roa) | What does the company earn on everything it has (ROA)? |
| [`return_on_capital`](ratios.md#return_on_capital) (roce) | What does the business earn on the capital at work (ROCE)? |
| [`return_on_invested_capital`](ratios.md#return_on_invested_capital) (roic) | What does the business earn on the money put into it, after tax (ROIC)? |
| [`debt_to_equity`](ratios.md#debt_to_equity) | How large is the debt next to the owners' money? |
| [`debt_to_assets`](ratios.md#debt_to_assets) | Which part of the assets is paid for with debt? |
| [`net_debt`](ratios.md#net_debt) | What debt is left after paying with all the cash? |
| [`net_debt_to_ebitda`](ratios.md#net_debt_to_ebitda) | How many years of EBITDA would pay the net debt? |
| [`interest_cover`](ratios.md#interest_cover) (icr) | How many times does the profit pay the interest? |
| [`debt_service_cover`](ratios.md#debt_service_cover) (dscr) | How many times is a year of interest and repayments covered (DSCR)? |
| [`current_ratio`](ratios.md#current_ratio) | Can the company pay what is due within a year? |
| [`quick_ratio`](ratios.md#quick_ratio) | Can it pay without selling its goods first? |
| [`cash_ratio`](ratios.md#cash_ratio) | Can it pay with its cash alone? |
| [`working_capital`](ratios.md#working_capital) | What is the working capital? |
| [`turnover`](ratios.md#turnover) | How many times a year do the sales turn over what is held, such as the assets? |
| [`inventory_days`](ratios.md#inventory_days) | How many days do the goods lie in store? |
| [`receivable_days`](ratios.md#receivable_days) | How many days do customers take to pay? |
| [`payable_days`](ratios.md#payable_days) | How many days does the company take to pay its suppliers? |
| [`cash_cycle`](ratios.md#cash_cycle) | How many days pass from paying a supplier to being paid by a customer? |
| [`growth`](ratios.md#growth) | By how many percent did a number grow? |
| [`earnings_per_share`](ratios.md#earnings_per_share) (eps) | What profit belongs to one share (EPS)? |
| [`diluted_earnings_per_share`](ratios.md#diluted_earnings_per_share) | What is the profit for one share if more shares existed already? |
| [`weighted_shares`](ratios.md#weighted_shares) | How many shares earned the profit, when shares were issued or bought back in the year? |
| [`book_value_per_share`](ratios.md#book_value_per_share) (bvps) | What equity belongs to one share? |
| [`payout`](ratios.md#payout) | Which part of the profit was paid out as dividends? |
| [`price_to_earnings`](ratios.md#price_to_earnings) (pe) | How many years of earnings does a share cost (P/E)? |
| [`price_to_book`](ratios.md#price_to_book) (pb) | How many times the book value does a share cost? |
| [`price_to_sales`](ratios.md#price_to_sales) (ps) | How many years of sales do all shares cost? |
| [`dividend_yield`](ratios.md#dividend_yield) | What does the dividend bring on the price? |
| [`peg`](ratios.md#peg) | Is the price high for the growth (PEG)? |
| [`enterprise_value`](ratios.md#enterprise_value) (ev) | What does the whole business cost? |
| [`ev_to_ebitda`](ratios.md#ev_to_ebitda) | How many years of EBITDA does the whole business cost? |
| [`ev_to_sales`](ratios.md#ev_to_sales) | How many years of sales does the whole business cost? |
| [`dupont`](ratios.md#dupont) | Where does the return on equity come from (DuPont)? |
| [`dupont_five`](ratios.md#dupont_five) | Where does the return on equity come from, in five parts? |

## [Standards against results](standards-against-results.md)

| | |
|---|---|
| [`material_variance`](standards-against-results.md#material_variance) | Why did the material cost more or less than planned: the price, the use, the mixture or the yield? |
| [`labour_variance`](standards-against-results.md#labour_variance) | Why did the wages cost more or less than planned: the rate, idle time, the speed or the mixture of workers? |
| [`variable_overhead_variance`](standards-against-results.md#variable_overhead_variance) | Why did the variable overhead cost more or less than planned? |
| [`fixed_overhead_variance`](standards-against-results.md#fixed_overhead_variance) | Why was too much or too little fixed overhead charged to the products? |
| [`sales_variance`](standards-against-results.md#sales_variance) | Why did sales or their profit differ from the plan: prices, quantities, or the mixture of products? |
| [`planning_variance`](standards-against-results.md#planning_variance) | How much of a cost variance comes from a wrong plan, and how much from the work itself? |
| [`profit_bridge`](standards-against-results.md#profit_bridge) | How do I get from the planned profit to the real profit, step by step? |
| [`variance_control`](standards-against-results.md#variance_control) | Which variances are worth a closer look? |

## [Budgets](budgets.md)

| | |
|---|---|
| [`flexible_budget`](budgets.md#flexible_budget) | What should costs and profit be at another level of activity, and how far is the real result from that? |
| [`functional_budgets`](budgets.md#functional_budgets) | What must I make, buy and pay in wages for the sales that I plan? |
| [`cash_budget`](budgets.md#cash_budget) | How much cash will I have at the end of each period, and when must I borrow? |
| [`master_budget`](budgets.md#master_budget) | What will a whole business look like: sales, making, buying, wages, cash, profit and balance sheet in one plan? |
| [`rolling_budget`](budgets.md#rolling_budget) | How do I move a budget on by some periods, and build the new periods from the old ones or from zero? |
| [`activity_ratios`](budgets.md#activity_ratios) | How busy, how fast and how full was the work, against the plan? |
| [`spread_budget`](budgets.md#spread_budget) | How do I spread the budget of a year over its months, when some months are stronger? |
| [`cash_projection`](budgets.md#cash_projection) | How much cash will I have in the next weeks or months, from the bills and orders that are open today? |

## [Divisions and value added](divisions-and-value-added.md)

| | |
|---|---|
| [`division_return`](divisions-and-value-added.md#division_return) | What return does each division make on the money that it works with (ROI)? |
| [`residual_income_division`](divisions-and-value-added.md#residual_income_division) | What does each division earn above the cost of the money that it works with (residual income)? |
| [`economic_value_added`](divisions-and-value-added.md#economic_value_added) (eva) | Did the company earn more than its capital costs (economic value added)? |
| [`market_value_added`](divisions-and-value-added.md#market_value_added) (mva) | How much more is the company worth on the market than was put into it (market value added)? |
| [`scorecard`](divisions-and-value-added.md#scorecard) | How well did we do over all, when many measures count with different weights? |
| [`responsibility_report`](divisions-and-value-added.md#responsibility_report) | How far was each manager from the budget, for what that manager can change? |

## [Orders and stock levels](orders-and-stock-levels.md)

| | |
|---|---|
| [`order_quantity`](orders-and-stock-levels.md#order_quantity) (eoq) | How much should I order each time, so that ordering and keeping stock cost least (economic order quantity)? |
| [`order_quantity_discount`](orders-and-stock-levels.md#order_quantity_discount) | Should I order more to get a lower price? |
| [`order_quantity_shortage`](orders-and-stock-levels.md#order_quantity_shortage) | How much should I order, when customers wait for goods that are out of stock? |
| [`production_quantity`](orders-and-stock-levels.md#production_quantity) (epq) | How many should I make in one run, when stock grows while I make them (economic production quantity)? |
| [`reorder_level`](orders-and-stock-levels.md#reorder_level) | At which stock must I order again? |
| [`safety_stock`](orders-and-stock-levels.md#safety_stock) | How much stock do I keep for bad days, and what are the lowest and the highest stock? |
| [`abc_classes`](orders-and-stock-levels.md#abc_classes) | Which goods matter most, so that I watch them more closely (ABC analysis)? |
| [`stock_ratios`](orders-and-stock-levels.md#stock_ratios) | Does my stock move fast enough, and do customers get what they order? |

## [Working capital](working-capital.md)

| | |
|---|---|
| [`working_capital_need`](working-capital.md#working_capital_need) | How much money does my business tie up, from paying for material to being paid by customers? |
| [`drawing_power`](working-capital.md#drawing_power) | How much may I draw from the bank against my stock and the bills of my customers? |
| [`bank_finance_limit`](working-capital.md#bank_finance_limit) (mpbf) | How much will a bank lend for working capital, by the usual methods? |
| [`receivables_age`](working-capital.md#receivables_age) | Who owes me money for how long, and how much of it may never come? |
| [`credit_policy`](working-capital.md#credit_policy) | Is it worth giving customers more time to pay, or a discount for paying early? |
| [`cash_discount_cost`](working-capital.md#cash_discount_cost) | What does it cost a year not to take a cash discount, such as 2% in 10 days or all in 30 days? |

## [Money before it is due](money-before-it-is-due.md)

| | |
|---|---|
| [`bill_discounting`](money-before-it-is-due.md#bill_discounting) | How much do I get now, when a bank buys a bill or an invoice that is paid later? |
| [`factoring`](money-before-it-is-due.md#factoring) | Is it cheaper to sell my bills to a factor, or to wait for my customers? |
| [`forfaiting`](money-before-it-is-due.md#forfaiting) | How much do I get now for bills of an export that are paid in the years to come? |
| [`cash_balance_baumol`](money-before-it-is-due.md#cash_balance_baumol) | How much money should I take out of my investments each time, when I spend evenly (Baumol)? |
| [`cash_balance_miller_orr`](money-before-it-is-due.md#cash_balance_miller_orr) | Between which limits should my cash move, when payments come and go by chance (Miller-Orr)? |
| [`commercial_paper`](money-before-it-is-due.md#commercial_paper) | What does a commercial paper bring me now, and what does it cost a year with all fees? |
| [`credit_letter_cost`](money-before-it-is-due.md#credit_letter_cost) | What does a letter of credit or a bank guarantee cost me? |
| [`supply_chain_finance`](money-before-it-is-due.md#supply_chain_finance) | What does a supplier gain, when a bank pays early at the good rate of the customer (supply chain finance)? |

## [Pay](pay.md)

| | |
|---|---|
| [`salary_slip`](pay.md#salary_slip) (payslip) | What is the salary slip of a month, by the rules that I give: earnings, deductions, net pay and the part of the employer? |
| [`salary_breakup`](pay.md#salary_breakup) | What does a yearly offer mean in a month, when it is split into its parts? |
| [`employee_cost`](pay.md#employee_cost) | What does an employee really cost in a year and for each hour of work? |
| [`hiring_plan`](pay.md#hiring_plan) | What will new people cost, month by month? |
| [`commission`](pay.md#commission) | How much commission do I get for my sales, when the rate rises in steps? |
| [`piece_rate`](pay.md#piece_rate) | How much do I earn, when I am paid for each piece? |
| [`pay_by_hours`](pay.md#pay_by_hours) | What is my pay from a time sheet, with overtime and holidays? |
| [`pay_deductions`](pay.md#pay_deductions) | How are loans and advances taken from my pay, and what is left of both? |
| [`pay_arrears`](pay.md#pay_arrears) | How much pay do I still get, when a rise holds from a day in the past? |
| [`retention_bonus`](pay.md#retention_bonus) | How much of a bonus for staying have I earned, when I leave early? |
| [`expense_claim`](pay.md#expense_claim) | How much do I get back for my expenses, or must I give back of an advance? |

## [Leave and the last pay](leave-and-the-last-pay.md)

| | |
|---|---|
| [`leave_balance`](leave-and-the-last-pay.md#leave_balance) | How many days of leave do I have left? |
| [`leave_encashment`](leave-and-the-last-pay.md#leave_encashment) | How much money do I get for leave that I did not take? |
| [`final_settlement`](leave-and-the-last-pay.md#final_settlement) | What do I get on my last day: pay, leave, notice and gratuity? |

## [Worth of a company](worth-of-a-company.md)

| | |
|---|---|
| [`cost_of_equity`](worth-of-a-company.md#cost_of_equity) (capm) | What return do owners expect (CAPM)? |
| [`unlevered_beta`](worth-of-a-company.md#unlevered_beta) | What would the beta be without debt? |
| [`relevered_beta`](worth-of-a-company.md#relevered_beta) | What is the beta with this much debt? |
| [`cost_of_capital`](worth-of-a-company.md#cost_of_capital) (wacc) | What does the money of a company cost (WACC)? |
| [`free_cash_flow`](worth-of-a-company.md#free_cash_flow) (fcf) | What cash does a year of business leave for owners and lenders? |
| [`dcf`](worth-of-a-company.md#dcf) | What is a company and one share worth (discounted cash flow)? |
| [`implied_growth`](worth-of-a-company.md#implied_growth) | What growth does a price expect? |
| [`dividend_value`](worth-of-a-company.md#dividend_value) (ddm) | What is a share worth from its growing dividend (Gordon)? |
| [`dividend_stages`](worth-of-a-company.md#dividend_stages) | What is a share worth from the dividends of coming years and a steady growth after? |
| [`return_in_price`](worth-of-a-company.md#return_in_price) | What yearly return can a buyer expect at this share price? |
| [`sensitivity`](worth-of-a-company.md#sensitivity) | How does the worth of a share move with the rate and the ending? |
| [`peers`](worth-of-a-company.md#peers) | What is a company worth next to others like it? |
| [`break_even`](worth-of-a-company.md#break_even) | How much must I sell to lose nothing? |
| [`safety_margin`](worth-of-a-company.md#safety_margin) | How far can sales fall before there is a loss? |
| [`operating_leverage`](worth-of-a-company.md#operating_leverage) | By how much does profit move when sales move by 1%? |

## [Risk and portfolios](risk-and-portfolios.md)

| | |
|---|---|
| [`returns_of`](risk-and-portfolios.md#returns_of) | What are the returns behind a list of prices? |
| [`average_return`](risk-and-portfolios.md#average_return) | What is the plain average of the returns? |
| [`yearly_return`](risk-and-portfolios.md#yearly_return) | Which return a year gives the same growth as all periods together? |
| [`volatility`](risk-and-portfolios.md#volatility) (stdev) | How much do the returns jump around? |
| [`tracking_error`](risk-and-portfolios.md#tracking_error) | How far do the returns move away from a benchmark? |
| [`downside_risk`](risk-and-portfolios.md#downside_risk) | How large is the risk of falling below a target? |
| [`sharpe`](risk-and-portfolios.md#sharpe) | Was the return worth the risk (Sharpe ratio)? |
| [`sortino`](risk-and-portfolios.md#sortino) | Was the return worth the risk of losses (Sortino ratio)? |
| [`correlation`](risk-and-portfolios.md#correlation) (correl) | Do two lists of returns move together? |
| [`market_risk`](risk-and-portfolios.md#market_risk) (beta) | How did the returns move with the market (beta and alpha)? |
| [`time_weighted`](risk-and-portfolios.md#time_weighted) (twr) | What did the money grow by, whatever was paid in or taken out? |
| [`drawdown`](risk-and-portfolios.md#drawdown) (mdd) | How deep did it fall from a high to a later low? |
| [`portfolio`](risk-and-portfolios.md#portfolio) | What do my holdings bring together, and how much do they move? |
| [`least_risk`](risk-and-portfolios.md#least_risk) | Which mix of two holdings moves least? |
| [`concentration`](risk-and-portfolios.md#concentration) | To how many holdings of equal size does my portfolio compare? |
| [`rebalance`](risk-and-portfolios.md#rebalance) | What must I buy or sell to get back to my plan? |

## [Chance](chance.md)

| | |
|---|---|
| [`normal_inverse`](chance.md#normal_inverse) (normsinv) | Below which number does this part of the normal distribution lie? |
| [`lognormal`](chance.md#lognormal) | How likely is a number whose logarithm is normal, such as a price? |
| [`student_t`](chance.md#student_t) | How likely is a number of the Student t distribution? |
| [`chi_square`](chance.md#chi_square) | How likely is a number of the chi-square distribution? |
| [`f_distribution`](chance.md#f_distribution) | How likely is a number of the F distribution? |
| [`binomial`](chance.md#binomial) | How likely are so many successes in a number of trials? |
| [`poisson`](chance.md#poisson) | How likely are so many events, when only their average number is known? |
| [`negative_binomial`](chance.md#negative_binomial) | How long does it take until there are so many successes? |
| [`geometric`](chance.md#geometric) | How long does it take until the first success? |
| [`exponential`](chance.md#exponential) | How likely is such a wait until the next event? |
| [`gamma_distribution`](chance.md#gamma_distribution) | How likely is a number of the gamma distribution, such as the wait for several events? |
| [`pareto`](chance.md#pareto) | How likely is a very large number, such as a large loss or income (Pareto)? |
| [`weibull`](chance.md#weibull) | How likely does something last for less than this time (Weibull)? |
| [`expected_value`](chance.md#expected_value) | What do I get on average, and how far can it be off? |
| [`bayes`](chance.md#bayes) | How likely is it now, after this news? |
| [`chance_tree`](chance.md#chance_tree) | How likely is each end of a chain of chances? |
| [`permutations`](chance.md#permutations) (npr) | In how many orders can things be taken? |
| [`combinations`](chance.md#combinations) (ncr) | In how many ways can things be chosen, whatever the order? |
| [`sample_size`](chance.md#sample_size) | How many must I ask or measure? |

## [Tests](tests.md)

| | |
|---|---|
| [`confidence_interval`](tests.md#confidence_interval) | In which range does the true average lie? |
| [`test_mean`](tests.md#test_mean) (t_test) | Is the true average different from this number, or could that be chance? |
| [`test_two_means`](tests.md#test_two_means) | Do two separate groups have different averages, or could that be chance? |
| [`test_variance`](tests.md#test_variance) | Is the spread different from this one, or could that be chance? |
| [`test_two_variances`](tests.md#test_two_variances) (f_test) | Are two groups spread differently, or could that be chance? |
| [`test_correlation`](tests.md#test_correlation) | Do two things really move together, or could that be chance? |
| [`test_independence`](tests.md#test_independence) (chi_square_test) | Do two ways to sort people or things have to do with each other, or could that be chance? |
| [`test_ranks`](tests.md#test_ranks) (mann_whitney, wilcoxon) | Is one group higher than the other, when only the order of the values counts? |
| [`test_signs`](tests.md#test_signs) (sign_test) | Are more values above this number than below it, or could that be chance? |
| [`test_power`](tests.md#test_power) | How many do I need to see a difference, and how likely does a test see it? |

## [Startups](startups.md)

| | |
|---|---|
| [`cap_table`](startups.md#cap_table) | Who owns how much of the company? |
| [`funding_round`](startups.md#funding_round) | What does each owner have after a funding round, with SAFEs, notes and an option pool? |
| [`diluted_share`](startups.md#diluted_share) | What is left of my share after more funding rounds? |
| [`exit_payout`](startups.md#exit_payout) | Who gets what when the company is sold? |
| [`runway`](startups.md#runway) | How long does the cash last? |
| [`burn_multiple`](startups.md#burn_multiple) | How much money is burned for each 1 of new yearly revenue? |
| [`acquisition_cost`](startups.md#acquisition_cost) (cac) | What does it cost to win one customer (CAC)? |
| [`lifetime_value`](startups.md#lifetime_value) (ltv) | What does one customer bring while they stay (LTV)? |
| [`value_to_cost`](startups.md#value_to_cost) | What does a customer bring for each 1 that it costs to win them? |
| [`cost_back`](startups.md#cost_back) | After how many months has a customer earned back what they cost? |
| [`revenue_kept`](startups.md#revenue_kept) | How much of the revenue from the same customers is still there (net revenue retention)? |
| [`monthly_growth`](startups.md#monthly_growth) | What growth a month leads from one number to another? |
| [`rule_of_40`](startups.md#rule_of_40) | What do growth and margin add up to (rule of 40)? |

## [Options](options.md)

| | |
|---|---|
| [`option_price`](options.md#option_price) | What is an option worth (Black-Scholes-Merton)? |
| [`option_risks`](options.md#option_risks) | How does an option price move (delta, gamma, vega, theta, rho)? |
| [`option_tree`](options.md#option_tree) | What is an option worth by a tree, also when it can be used early? |
| [`implied_volatility`](options.md#implied_volatility) | Which volatility does an option price stand for? |
| [`parity`](options.md#parity) | Do a call price and a put price fit each other (put-call parity)? |
| [`at_the_end`](options.md#at_the_end) | What is the profit of a bought option when the share ends at this price? |
| [`continuous_rate`](options.md#continuous_rate) | Which continuous rate gives the same growth as a yearly rate? |
| [`currency_option`](options.md#currency_option) (garman_kohlhagen) | What is an option on a foreign currency worth? |
| [`forward_price`](options.md#forward_price) | At which price is a later sale fair today (forward and futures price)? |
| [`protective_put`](options.md#protective_put) | What do I win or lose with a share that is protected by a put? |
| [`collar`](options.md#collar) | What do I win or lose with a share, a bought put and a sold call (collar)? |

## [GST](gst.md)

| | |
|---|---|
| [`gst`](gst.md#gst) | What is the GST on an amount without tax? |
| [`gst_inside`](gst.md#gst_inside) | How much GST is inside a price that already has it? |
| [`gst_bill`](gst.md#gst_bill) | What does a bill come to with GST? |

## [Income tax of India](income-tax-of-india.md)

| | |
|---|---|
| [`income_tax`](income-tax-of-india.md#income_tax) | How much income tax do I pay in India? |
| [`both_regimes`](income-tax-of-india.md#both_regimes) | Which is cheaper for me, the new or the old tax regime? |
| [`salary_after_standard`](income-tax-of-india.md#salary_after_standard) | What is left of a salary after the standard deduction? |
| [`slab_tax`](income-tax-of-india.md#slab_tax) | What is the tax by slabs, for slabs that I give? |
| [`land_tax`](income-tax-of-india.md#land_tax) | What is the tax on selling land or a house bought before 23 July 2024? |
| [`share_cost_2018`](income-tax-of-india.md#share_cost_2018) | What is the cost of a share bought before 1 February 2018, for the tax on its sale? |

## [Provident funds of India](provident-funds-of-india.md)

| | |
|---|---|
| [`epf_limit`](provident-funds-of-india.md#epf_limit) | What is the wage limit of the provident fund (EPF) on a day? |
| [`epf_month`](provident-funds-of-india.md#epf_month) (epf) | What goes into my provident fund (EPF) in one month? |
| [`epf_year`](provident-funds-of-india.md#epf_year) | What is in my provident fund (EPF) after a year? |
| [`ppf_year`](provident-funds-of-india.md#ppf_year) | What is in my public provident fund (PPF) after a financial year? |
| [`ppf_plan`](provident-funds-of-india.md#ppf_plan) (ppf) | What does the same PPF deposit every year grow to? |

## [Sums and reports](sums-and-reports.md)

| | |
|---|---|
| [`adds_up`](sums-and-reports.md#adds_up) | Do these numbers give this total, or is it more than rounding? |
| [`adds_up_named`](sums-and-reports.md#adds_up_named) | Do these named parts give this total, or is it more than rounding? |
| [`check_report`](sums-and-reports.md#check_report) | Do the sums of a company report in XBRL add up? |
| [`check_report_own`](sums-and-reports.md#check_report_own) | Do the sums that I write myself hold in a company report in XBRL? |
| [`report_sum`](sums-and-reports.md#report_sum) | How is one sum of a report worked out? |

## [Statistics](statistics.md)

| | |
|---|---|
| [`harmonic_mean`](statistics.md#harmonic_mean) (harmean) | What is the average of prices, speeds or ratios when the same amount goes into each (harmonic mean)? |
| [`weighted_mean`](statistics.md#weighted_mean) | What is the average when some numbers count more than others? |
| [`median`](statistics.md#median) | Which number lies in the middle? |
| [`mode`](statistics.md#mode) | Which number is there most often? |
| [`trimmed_mean`](statistics.md#trimmed_mean) (trimmean) | What is the average without the extreme numbers? |
| [`percentile`](statistics.md#percentile) | Below which number lies this part of all numbers (percentile, quartile)? |
| [`variance`](statistics.md#variance) (var) | How far do the numbers spread, in squares (variance)? |
| [`mean_deviation`](statistics.md#mean_deviation) (avedev) | How far are the numbers from their middle on average (mean deviation)? |
| [`variation`](statistics.md#variation) (cv) | How large is the spread against the average (coefficient of variation)? |
| [`quartile_deviation`](statistics.md#quartile_deviation) | How wide is half of the middle half of the numbers (quartile deviation)? |
| [`skewness`](statistics.md#skewness) (skew) | Do the numbers lean to one side (skewness)? |
| [`quartile_skewness`](statistics.md#quartile_skewness) | Do the numbers lean to one side, judged by their quartiles (Bowley)? |
| [`kurtosis`](statistics.md#kurtosis) (kurt) | Are there more extreme numbers than in a normal distribution (kurtosis)? |
| [`covariance`](statistics.md#covariance) | Do two lists of numbers move together, in their own units (covariance)? |
| [`rank_correlation`](statistics.md#rank_correlation) | Do two lists put things into the same order (rank correlation)? |
| [`z_score`](statistics.md#z_score) (standardize) | How many standard deviations is a number away from the average (z-score)? |
| [`outliers`](statistics.md#outliers) | Which numbers do not fit in with the others? |
| [`frequency_table`](statistics.md#frequency_table) | How many numbers are in each group? |

## [Lines and forecasts](lines-and-forecasts.md)

| | |
|---|---|
| [`regression`](lines-and-forecasts.md#regression) (slope, linest) | Which straight line lies closest to the points (linear regression)? |
| [`multiple_regression`](lines-and-forecasts.md#multiple_regression) | How do several causes together explain a number (multiple regression)? |
| [`anova`](lines-and-forecasts.md#anova) | Do groups really differ, or how good is the fit of a line (analysis of variance)? |
| [`prediction_range`](lines-and-forecasts.md#prediction_range) | In which range will y lie for a new x? |
| [`curve_fit`](lines-and-forecasts.md#curve_fit) | Which curved line lies closest to the points? |
| [`trend`](lines-and-forecasts.md#trend) | How do numbers go on that rise or fall by about the same amount each time (straight trend)? |
| [`growth_trend`](lines-and-forecasts.md#growth_trend) | How do numbers go on that grow by about the same percentage each time (growing trend)? |
| [`moving_average`](lines-and-forecasts.md#moving_average) | What is the average of the last few periods (moving average)? |
| [`smoothing`](lines-and-forecasts.md#smoothing) | What comes next when new numbers count more than old ones (exponential smoothing)? |
| [`seasonal_index`](lines-and-forecasts.md#seasonal_index) | How strong is each season against the average (seasonal index)? |
| [`seasonal_forecast`](lines-and-forecasts.md#seasonal_forecast) | How do numbers with seasons go on? |
| [`autoregression`](lines-and-forecasts.md#autoregression) | What comes next when each number depends on the ones before it (autoregression, AR)? |
| [`forecast_errors`](lines-and-forecasts.md#forecast_errors) (rmse) | How wrong were my forecasts (RMSE, MAE, MAPE)? |

## [Tools underneath](tools-underneath.md)

| | |
|---|---|
| [`random_numbers`](tools-underneath.md#random_numbers) | Can I have random numbers that come out the same every time? |
| [`simulate`](tools-underneath.md#simulate) | What can come out when several things are uncertain (Monte Carlo)? |
| [`bootstrap`](tools-underneath.md#bootstrap) | How sure is my average or my median (bootstrap)? |
| [`goal_seek`](tools-underneath.md#goal_seek) | Which input makes the result what I want (goal seek)? |
| [`interpolate`](tools-underneath.md#interpolate) | What is the value between two known points (interpolation)? |
| [`series_sum`](tools-underneath.md#series_sum) | What do numbers add up to that follow a rule (arithmetic or geometric series)? |
| [`solve_equations`](tools-underneath.md#solve_equations) | Which numbers fit several equations at once? |
| [`matrix_product`](tools-underneath.md#matrix_product) (mmult) | What is the product of two matrices? |
| [`matrix_inverse`](tools-underneath.md#matrix_inverse) (minverse) | What is the inverse of a matrix? |
| [`split_rounded`](tools-underneath.md#split_rounded) | How do I split an amount so that the rounded parts add up to it? |
| [`share_in_ratio`](tools-underneath.md#share_in_ratio) | How do I share out an amount in a ratio such as 3:2:1? |
| [`amount_in_words`](tools-underneath.md#amount_in_words) (spell_number) | How is this amount written in words? |

## [Numbers and currencies](numbers-and-currencies.md)

| | |
|---|---|
| [`number`](numbers-and-currencies.md#number) | What number is this text, as people write it? |
| [`amount`](numbers-and-currencies.md#amount) | How is an amount of money written in its currency? |
| [`rounded_amount`](numbers-and-currencies.md#rounded_amount) | How is an amount written after rounding it to the decimals of its currency? |
| [`exp`](numbers-and-currencies.md#exp) | What is e to this power? |
| [`ln`](numbers-and-currencies.md#ln) | What is the natural logarithm? |
| [`normal`](numbers-and-currencies.md#normal) | Which part of the normal distribution lies below this number? |
| [`percent_of_total`](numbers-and-currencies.md#percent_of_total) | Which part of a total is an amount, in percent? |
| [`margin_markup`](numbers-and-currencies.md#margin_markup) | What are the price, the cost, the margin and the markup, when two of them are known? |
