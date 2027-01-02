# All functions

<!-- Made by docs/make/functions.mjs. -->

170 functions in 18 groups. Each one answers a question, shows its working, and has the same name in every way in. How to call them: [all ways in](../connect.md).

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

## [Numbers and currencies](numbers-and-currencies.md)

| | |
|---|---|
| [`number`](numbers-and-currencies.md#number) | What number is this text, as people write it? |
| [`amount`](numbers-and-currencies.md#amount) | How is an amount of money written in its currency? |
| [`rounded_amount`](numbers-and-currencies.md#rounded_amount) | How is an amount written after rounding it to the decimals of its currency? |
| [`exp`](numbers-and-currencies.md#exp) | What is e to this power? |
| [`ln`](numbers-and-currencies.md#ln) | What is the natural logarithm? |
| [`normal`](numbers-and-currencies.md#normal) | Which part of the normal distribution lies below this number? |
