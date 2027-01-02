# All functions

<!-- Made by docs/make/functions.mjs. -->

296 functions in 27 groups. Each one answers a question, shows its working, and has the same name in every way in. How to call them: [all ways in](../connect.md).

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

## [Leases and depreciation](leases-and-depreciation.md)

| | |
|---|---|
| [`lease`](leases-and-depreciation.md#lease) | How does a lease stand in the books (IFRS 16)? |
| [`lease_change`](leases-and-depreciation.md#lease_change) | What happens to a lease when its length or its payments change? |
| [`straight_line`](leases-and-depreciation.md#straight_line) (sln) | How much value does an asset lose each year, in equal parts? |
| [`written_down`](leases-and-depreciation.md#written_down) (wdv) | How much value does an asset lose each year, as a percentage of what is left? |
| [`rate_from_life`](leases-and-depreciation.md#rate_from_life) | Which yearly percentage writes an asset down to its residual value? |

## [Company numbers](company-numbers.md)

| | |
|---|---|
| [`read_company`](company-numbers.md#read_company) | How is a company doing? All its ratios for two years. |
| [`explain_company`](company-numbers.md#explain_company) | How is one ratio of read_company worked out for this year? |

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
| [`growth_trend`](lines-and-forecasts.md#growth_trend) (logest) | How do numbers go on that grow by about the same percentage each time (growing trend)? |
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
