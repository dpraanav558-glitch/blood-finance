# Made by generate.py from the catalogue of the core. Do not edit.
import datetime
from decimal import Decimal
from typing import Any, Dict, List, Literal, Mapping, Optional, Sequence, Tuple, Union

Number = Union[str, int, float, Decimal]
Date = Union[str, datetime.date]
Numbers = Union[str, Sequence[Number]]
Dated = Union[str, Sequence[Union[str, Tuple[Date, Number], List[Any], Mapping[str, Any]]]]
Rows = Union[str, Sequence[Union[Sequence[Any], Mapping[str, Any]]]]
Style = Literal["indian", "international"]

__version__: str

class FinanceError(ValueError):
    input: Optional[str]
    function: Optional[str]
    def __init__(self, message: str, input: Optional[str] = ..., function: Optional[str] = ...) -> None: ...

class Result:
    function: str
    value: Optional[Decimal]
    text: str
    steps: Optional[str]
    answer: Any
    def _repr_html_(self) -> str: ...

class TextResult:
    function: str
    value: Optional[str]
    text: str
    steps: Optional[str]
    answer: Any
    def _repr_html_(self) -> str: ...

def calculate(
    name: str,
    inputs: Union[Mapping[str, Any], Sequence[Any], None] = ...,
    *,
    style: Style = ...,
) -> Result: ...
def catalog() -> List[Dict[str, Any]]: ...

class _Finance:
    def emi(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What do I pay every month?

        Gives the payment each month.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        months: the number of monthly payments
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def payment(
        self,
        loan: Number,
        percent: Number,
        count: Union[int, str],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        last: Optional[Number] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What do I pay every week, quarter or half-year, also with a sum left for the end?

        Gives the payment each time.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        count: the number of payments
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        last: a sum that is paid at the end, often called a balloon (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def plan(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        payment: Number,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How much of each payment is interest, month by month?

        Gives all interest of the loan together.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        months: the number of monthly payments
        payment: what is paid each time, such as the EMI
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def plan_until_paid(
        self,
        loan: Number,
        percent: Number,
        payment: Number,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How long does it take when I keep paying this much, and what is the plan?

        Gives all interest of the loan together.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        payment: what is paid each time, such as the EMI
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def explain(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        payment: Number,
        number: Union[int, str],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How is one payment of a monthly plan worked out?

        Gives what is still owed after that payment.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        months: the number of monthly payments
        payment: what is paid each time, such as the EMI
        number: which payment of the plan, from 1 on
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def prepay(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        payment: Number,
        extra: Number,
        after: Union[int, str],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What do I save when I pay something early: fewer months, or a smaller payment?

        Gives no single value; the text has both ways.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        months: the number of monthly payments
        payment: what is paid each time, such as the EMI
        extra: the money that is paid early
        after: the number of the payment that it comes with
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def apr(
        self,
        received: Number,
        payments: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """What does a loan really cost a year, with all its fees?

        Gives the yearly cost in percent (APR), as the Reserve Bank of India works it out.

        received: the money that was really paid out: the loan less the fees that were kept back
        payments: all monthly payments, in order
        """

    def due_dates(
        self,
        first: Date,
        count: Union[int, str],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        style: Style = ...,
    ) -> Result:
        """On which days are the payments due?

        Gives no single value; the dates.

        first: the day of the first payment
        count: how many dates
        every: how often a payment is made (default month)
        day: what every month means when the first date is at the end of its month (default same)
        """

    def broken_interest(
        self,
        loan: Number,
        percent: Number,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is the interest for the days before the first normal period?

        Gives the interest for those days.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        from_: the day of the payout
        to: the day on which the first normal period begins
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def plan_dates(
        self,
        loan: Number,
        percent: Number,
        payment: Number,
        paid_out: Date,
        first_due: Date,
        interest: Literal["period", "days"],
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        extra_days: Literal["apart", "first", "loan"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        count: Optional[Union[int, str]] = ...,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is the payment plan with real due dates?

        Gives all interest of the loan together.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        payment: what is paid each time, such as the EMI
        paid_out: the day on which the loan is paid out
        first_due: the day of the first payment; the same day as paid_out means payments at the start of each period
        interest: how the interest of a whole period is worked out
        rule: how days are counted; the contract says it
        extra_days: what happens to the interest for extra days before the first normal period
        every: how often a payment is made (default month)
        day: what every month means when the first date is at the end of its month (default same)
        count: the number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def plan_dates_early(
        self,
        loan: Number,
        percent: Number,
        payment: Number,
        paid_out: Date,
        first_due: Date,
        interest: Literal["period", "days"],
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        extra_days: Literal["apart", "first", "loan"],
        early: Dated,
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        count: Optional[Union[int, str]] = ...,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is the dated plan when I pay something early between two due dates?

        Gives all interest of the loan together.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        payment: what is paid each time, such as the EMI
        paid_out: the day on which the loan is paid out
        first_due: the day of the first payment; the same day as paid_out means payments at the start of each period
        interest: how the interest of a whole period is worked out
        rule: how days are counted; the contract says it
        extra_days: what happens to the interest for extra days before the first normal period
        early: one early payment as date=amount, such as 2026-05-15=100000
        every: how often a payment is made (default month)
        day: what every month means when the first date is at the end of its month (default same)
        count: the number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def plan_dates_explain(
        self,
        loan: Number,
        percent: Number,
        payment: Number,
        paid_out: Date,
        first_due: Date,
        interest: Literal["period", "days"],
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        extra_days: Literal["apart", "first", "loan"],
        number: Union[int, str],
        *,
        early: Optional[Dated] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        count: Optional[Union[int, str]] = ...,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How is one payment of a plan with due dates worked out?

        Gives what is still owed after that payment.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        payment: what is paid each time, such as the EMI
        paid_out: the day on which the loan is paid out
        first_due: the day of the first payment; the same day as paid_out means payments at the start of each period
        interest: how the interest of a whole period is worked out
        rule: how days are counted; the contract says it
        extra_days: what happens to the interest for extra days before the first normal period
        number: which payment of the plan, from 1 on
        early: one early payment as date=amount, such as 2026-05-15=100000
        every: how often a payment is made (default month)
        day: what every month means when the first date is at the end of its month (default same)
        count: the number of payments; the last one takes all that is owed. Left out, the payments go on until nothing is owed
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def prepay_between(
        self,
        owed: Number,
        percent: Number,
        last_due: Date,
        on: Date,
        next_due: Date,
        extra: Number,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is the interest at the next due date when I pay something between two due dates?

        Gives the interest at the next due date.

        owed: what is owed after the last due date
        percent: the interest rate in percent a year, such as 9
        last_due: the last due date
        on: the day of the early payment
        next_due: the next due date
        extra: the money that is paid early
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def close_on(
        self,
        owed: Number,
        percent: Number,
        last_due: Date,
        on: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What do I pay to close the loan on this day?

        Gives everything that is owed, with the interest since the last due date.

        owed: what is owed after the last due date
        percent: the interest rate in percent a year, such as 9
        last_due: the last due date
        on: the day on which the loan is closed
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def late_charge(
        self,
        overdue: Number,
        loan_percent: Number,
        from_: Date,
        to: Date,
        percent: Number,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        least: Optional[Number] = ...,
        most: Optional[Number] = ...,
        tax_percent: Optional[Number] = ...,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What does a late payment cost?

        Gives interest, penal charge and tax together.

        overdue: the amount that was not paid on time
        loan_percent: the normal interest rate of the loan in percent a year
        from_: the day on which it was due
        to: the day on which it is paid
        percent: the penal charge in percent a year of the overdue amount
        rule: how days are counted; the contract says it
        least: the charge is never less than this
        most: the charge is never more than this
        tax_percent: tax on the charge in percent (default 0)
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def simple_interest(
        self,
        amount: Number,
        percent: Number,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How much simple interest is there between two dates?

        Gives the interest.

        amount: the amount that earns interest
        percent: the interest rate in percent a year, such as 9
        from_: the first day; it counts
        to: the last day; it does not count
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def compound_interest(
        self,
        amount: Number,
        percent: Number,
        times_a_year: Union[int, str],
        periods: Union[int, str],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What does an amount grow to with interest on interest?

        Gives the amount at the end.

        amount: the amount at the start
        percent: the interest rate in percent a year, such as 9
        times_a_year: how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly
        periods: for how many of these periods
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def effective(
        self,
        percent: Number,
        times_a_year: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """What is the real yearly rate behind a stated rate?

        Gives the effective yearly rate in percent.

        percent: the interest rate in percent a year, such as 9
        times_a_year: how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly
        """

    def nominal(
        self,
        percent: Number,
        times_a_year: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """Which stated yearly rate gives this real yearly rate?

        Gives the nominal yearly rate in percent.

        percent: the effective yearly rate in percent
        times_a_year: how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly
        """

    def days(
        self,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        style: Style = ...,
    ) -> Result:
        """How many days lie between two dates, by a day rule?

        Gives the number of days.

        from_: the first day; it counts
        to: the last day; it does not count
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        """

    def year_fraction(
        self,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        style: Style = ...,
    ) -> Result:
        """Which part of a year lies between two dates?

        Gives the part of a year, such as 0.5.

        from_: the first day; it counts
        to: the last day; it does not count
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        """

    def npv(
        self,
        percent: Number,
        flows: Numbers,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What are future amounts worth today, when the first amount is today?

        Gives the net present value.

        percent: the discount rate in percent for one period: what money must earn
        flows: the amounts in order, one period apart; money you pay out is below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def npv_excel(
        self,
        percent: Number,
        flows: Numbers,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What does NPV in a spreadsheet give, where the first amount is one period away?

        Gives the present value as a spreadsheet works it out.

        percent: the discount rate in percent for one period: what money must earn
        flows: the amounts in order; the first one is one period from today
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def xnpv(
        self,
        percent: Number,
        flows: Dated,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What are amounts on dates worth on the day of the first one?

        Gives the present value.

        percent: the discount rate in percent a year
        flows: each date with its amount; money you pay out is below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def irr(
        self,
        flows: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the rate of return of these amounts, one period apart?

        Gives the rate in percent for one period; no value when there are several rates or none.

        flows: the amounts in order, one period apart; money you pay out is below 0
        """

    def xirr(
        self,
        flows: Dated,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the yearly rate of return of amounts on dates?

        Gives the rate in percent a year; no value when there are several rates or none.

        flows: each date with its amount; money you pay out is below 0
        """

    def cagr(
        self,
        begin: Number,
        end: Number,
        years: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """By how much did it grow a year, over whole years (CAGR)?

        Gives the growth in percent a year.

        begin: the value at the start
        end: the value at the end
        years: the number of whole years
        """

    def cagr_dates(
        self,
        begin: Number,
        end: Number,
        from_: Date,
        to: Date,
        *,
        style: Style = ...,
    ) -> Result:
        """By how much did it grow a year, between two dates?

        Gives the growth in percent a year.

        begin: the value at the start
        end: the value at the end
        from_: the day of the start value
        to: the day of the end value
        """

    def payback(
        self,
        flows: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """When do I have my money back?

        Gives the years until it is paid back, with money coming in evenly; no value when never.

        flows: the amounts, one a year; the first one is today and what you pay out is below 0
        """

    def payback_discounted(
        self,
        percent: Number,
        flows: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """When do I have my money back, if later money counts for less?

        Gives the years until it is paid back; no value when never.

        percent: the discount rate in percent for one period: what money must earn
        flows: the amounts, one a year; the first one is today and what you pay out is below 0
        """

    def savings_plan(
        self,
        payment: Number,
        percent: Number,
        count: Union[int, str],
        split: Literal["divided", "root"],
        *,
        start_amount: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What do my regular savings (such as a SIP) grow to?

        Gives the value at the end.

        payment: what is paid in every period
        percent: the return in percent a year
        count: the number of payments, such as 120 months
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        start_amount: what is there at the start (default 0)
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def rising_savings(
        self,
        payment: Number,
        rise_percent: Number,
        percent: Number,
        years: Union[int, str],
        split: Literal["divided", "root"],
        *,
        start_amount: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What do my savings grow to when the payment rises every year?

        Gives the value at the end.

        payment: what is paid in every period of the first year
        rise_percent: by how much the payment rises once a year, in percent
        percent: the return in percent a year
        years: the number of years
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        start_amount: what is there at the start (default 0)
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def savings_needed(
        self,
        goal: Number,
        percent: Number,
        count: Union[int, str],
        split: Literal["divided", "root"],
        *,
        start_amount: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How much must I save each time to reach a goal?

        Gives the payment in every period.

        goal: the amount that you want to have
        percent: the return in percent a year
        count: the number of payments, such as 120 months
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        start_amount: what is there at the start (default 0)
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def payments_to_goal(
        self,
        goal: Number,
        payment: Number,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        start_amount: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        style: Style = ...,
    ) -> Result:
        """How long does it take to reach a goal?

        Gives the number of payments.

        goal: the amount that you want to have
        payment: what is paid in every period
        percent: the return in percent a year
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        start_amount: what is there at the start (default 0)
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        """

    def withdrawal(
        self,
        amount: Number,
        percent: Number,
        count: Union[int, str],
        split: Literal["divided", "root"],
        *,
        left: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How much can I take out each time so that the money lasts?

        Gives the amount of each withdrawal.

        amount: the money at the start
        percent: the return in percent a year
        count: how many times money is taken out
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        left: what should be left at the end (default 0)
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def how_long(
        self,
        amount: Number,
        takes: Number,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How long does my money last?

        Gives how many full withdrawals there are; 0 when it lasts for ever.

        amount: the money at the start
        takes: what is taken out each time
        percent: the return in percent a year
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def real_return(
        self,
        percent: Number,
        inflation: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is left of a return after inflation?

        Gives the return after inflation in percent.

        percent: the return in percent a year
        inflation: how much prices rise, in percent a year
        """

    def future_cost(
        self,
        amount: Number,
        inflation: Number,
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What will something cost after some years of inflation?

        Gives the price after those years.

        amount: what it costs today
        inflation: how much prices rise, in percent a year
        years: the number of years
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def todays_money(
        self,
        amount: Number,
        inflation: Number,
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What can money that comes later buy, in the money of today?

        Gives the value in money of today.

        amount: the amount that comes later
        inflation: how much prices rise, in percent a year
        years: after how many years it comes
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def accrued_interest(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        style: Style = ...,
    ) -> Result:
        """How much interest has built up since the last coupon?

        Gives the accrued interest for a face value of 100.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """

    def bond_price(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        percent: Number,
        *,
        round: Optional[str] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        style: Style = ...,
    ) -> Result:
        """What is a bond worth at this yield?

        Gives the quoted price for a face value of 100, without accrued interest.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        percent: the yield in percent a year
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """

    def bond_yield(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        clean: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        style: Style = ...,
    ) -> Result:
        """What does a bond yield at this price?

        Gives the yield in percent a year, compounded as often as the coupon is paid.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        clean: the quoted price for a face value of 100, without accrued interest
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """

    def bond_risk(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        percent: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        style: Style = ...,
    ) -> Result:
        """How much does a bond price move when the yield moves (duration)?

        Gives the modified duration.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        percent: the yield in percent a year
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """

    def current_yield(
        self,
        coupon: Number,
        clean: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the coupon as a part of the price?

        Gives the current yield in percent.

        coupon: the coupon in percent a year
        clean: the quoted price for a face value of 100
        """

    def bill_yield(
        self,
        price: Number,
        days_left: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """What does an Indian treasury bill yield at this price?

        Gives the yield in percent a year.

        price: the price for a face value of 100
        days_left: the days until the bill is paid back
        """

    def bill_price(
        self,
        percent: Number,
        days_left: Union[int, str],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is the price of an Indian treasury bill at this yield?

        Gives the price for a face value of 100.

        percent: the yield in percent a year
        days_left: the days until the bill is paid back
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def bill_discount(
        self,
        price: Number,
        days_left: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """What is the discount rate of a United States treasury bill at this price?

        Gives the discount rate in percent.

        price: the price for a face value of 100
        days_left: the days until the bill is paid back
        """

    def bill_price_from_discount(
        self,
        percent: Number,
        days_left: Union[int, str],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is the price of a United States treasury bill at this discount rate?

        Gives the price for a face value of 100.

        percent: the discount rate in percent
        days_left: the days until the bill is paid back
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def lease(
        self,
        payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        asset_periods: Union[int, str],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        paid_before: Optional[Number] = ...,
        incentives: Optional[Number] = ...,
        costs: Optional[Number] = ...,
        restoring: Optional[Number] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How does a lease stand in the books (IFRS 16)?

        Gives the lease liability on the first day.

        payments: one amount for each period of the lease, from the first one to the last one
        percent: the rate of the lease in percent a year, or your own borrowing rate
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        asset_periods: over how many periods the asset is written off, most of the time the length of the lease
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        paid_before: paid to the lessor before the lease begins (default 0)
        incentives: received from the lessor (default 0)
        costs: direct costs of the lessee, such as a commission (default 0)
        restoring: what it will cost to bring the thing back into its old state (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def lease_change(
        self,
        payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        asset_periods: Union[int, str],
        after: Union[int, str],
        new_payments: Numbers,
        change: Literal["longer", "index", "payment", "less"],
        new_asset_periods: Union[int, str],
        *,
        new_percent: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        paid_before: Optional[Number] = ...,
        incentives: Optional[Number] = ...,
        costs: Optional[Number] = ...,
        restoring: Optional[Number] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What happens to a lease when its length or its payments change?

        Gives the lease liability after the change.

        payments: one amount for each period of the lease, from the first one to the last one
        percent: the rate of the lease in percent a year, or your own borrowing rate
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        asset_periods: over how many periods the asset is written off, most of the time the length of the lease
        after: the change is at the end of this period
        new_payments: all payments from then on
        change: what changes; it decides which rate is right
        new_asset_periods: over how many periods the asset is still written off
        new_percent: the new rate in percent a year, for longer and payment
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        paid_before: paid to the lessor before the lease begins (default 0)
        incentives: received from the lessor (default 0)
        costs: direct costs of the lessee, such as a commission (default 0)
        restoring: what it will cost to bring the thing back into its old state (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def straight_line(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        *,
        days: Optional[Union[int, str]] = ...,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How much value does an asset lose each year, in equal parts?

        Gives no single value; the table of the years.

        cost: what the asset cost
        residual: what it is still worth at the end of its life
        life: its life in years
        days: in a short first year, the days for which the asset was there
        year_days: the days of that year (default 365)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def written_down(
        self,
        cost: Number,
        residual: Number,
        percent: Number,
        life: Union[int, str],
        *,
        days: Optional[Union[int, str]] = ...,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How much value does an asset lose each year, as a percentage of what is left?

        Gives no single value; the table of the years.

        cost: what the asset cost
        residual: what it is still worth at the end of its life
        percent: the percentage of the value that is left, taken off each year; rate_from_life gives it
        life: its life in years
        days: in a short first year, the days for which the asset was there
        year_days: the days of that year (default 365)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def rate_from_life(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """Which yearly percentage writes an asset down to its residual value?

        Gives the percentage for written_down.

        cost: what the asset cost
        residual: what it is still worth at the end of its life
        life: its life in years
        """

    def read_company(
        self,
        revenue: Numbers,
        operating_profit: Numbers,
        profit: Numbers,
        assets: Numbers,
        equity: Numbers,
        days: Union[int, str],
        *,
        name: Optional[str] = ...,
        cost_of_sales: Optional[Numbers] = ...,
        depreciation: Optional[Numbers] = ...,
        interest: Optional[Numbers] = ...,
        current_assets: Optional[Numbers] = ...,
        inventory: Optional[Numbers] = ...,
        receivables: Optional[Numbers] = ...,
        cash: Optional[Numbers] = ...,
        current_liabilities: Optional[Numbers] = ...,
        payables: Optional[Numbers] = ...,
        debt: Optional[Numbers] = ...,
        style: Style = ...,
    ) -> Result:
        """How is a company doing? All its ratios for two years.

        Gives no single value; the table of ratios.

        revenue: sales: two numbers, the year before and this year
        operating_profit: profit before interest and tax: two numbers, the year before and this year
        profit: profit after everything: two numbers, the year before and this year
        assets: everything that the company has: two numbers, the year before and this year
        equity: what belongs to the owners: two numbers, the year before and this year
        days: the length of the year that you count with, such as 365
        name: the name of the company (default The company)
        cost_of_sales: cost of the goods sold: two numbers, the year before and this year (default 0 0)
        depreciation: depreciation: two numbers, the year before and this year (default 0 0)
        interest: interest paid: two numbers, the year before and this year (default 0 0)
        current_assets: what becomes money within a year: two numbers, the year before and this year (default 0 0)
        inventory: goods in store: two numbers, the year before and this year (default 0 0)
        receivables: what customers owe: two numbers, the year before and this year (default 0 0)
        cash: cash: two numbers, the year before and this year (default 0 0)
        current_liabilities: what is due within a year: two numbers, the year before and this year (default 0 0)
        payables: what is owed to suppliers: two numbers, the year before and this year (default 0 0)
        debt: borrowed money: two numbers, the year before and this year (default 0 0)
        """

    def explain_company(
        self,
        revenue: Numbers,
        operating_profit: Numbers,
        profit: Numbers,
        assets: Numbers,
        equity: Numbers,
        days: Union[int, str],
        ratio: str,
        *,
        name: Optional[str] = ...,
        cost_of_sales: Optional[Numbers] = ...,
        depreciation: Optional[Numbers] = ...,
        interest: Optional[Numbers] = ...,
        current_assets: Optional[Numbers] = ...,
        inventory: Optional[Numbers] = ...,
        receivables: Optional[Numbers] = ...,
        cash: Optional[Numbers] = ...,
        current_liabilities: Optional[Numbers] = ...,
        payables: Optional[Numbers] = ...,
        debt: Optional[Numbers] = ...,
        style: Style = ...,
    ) -> Result:
        """How is one ratio of read_company worked out for this year?

        Gives that ratio.

        revenue: sales: two numbers, the year before and this year
        operating_profit: profit before interest and tax: two numbers, the year before and this year
        profit: profit after everything: two numbers, the year before and this year
        assets: everything that the company has: two numbers, the year before and this year
        equity: what belongs to the owners: two numbers, the year before and this year
        days: the length of the year that you count with, such as 365
        ratio: the name of the ratio as read_company shows it, such as net margin
        name: the name of the company (default The company)
        cost_of_sales: cost of the goods sold: two numbers, the year before and this year (default 0 0)
        depreciation: depreciation: two numbers, the year before and this year (default 0 0)
        interest: interest paid: two numbers, the year before and this year (default 0 0)
        current_assets: what becomes money within a year: two numbers, the year before and this year (default 0 0)
        inventory: goods in store: two numbers, the year before and this year (default 0 0)
        receivables: what customers owe: two numbers, the year before and this year (default 0 0)
        cash: cash: two numbers, the year before and this year (default 0 0)
        current_liabilities: what is due within a year: two numbers, the year before and this year (default 0 0)
        payables: what is owed to suppliers: two numbers, the year before and this year (default 0 0)
        debt: borrowed money: two numbers, the year before and this year (default 0 0)
        """

    def gross_margin(
        self,
        revenue: Number,
        cost_of_sales: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is left of sales after the cost of the goods?

        Gives the gross margin in percent.

        revenue: the sales of the year
        cost_of_sales: what the goods that were sold cost
        """

    def ebitda_margin(
        self,
        revenue: Number,
        operating_profit: Number,
        depreciation: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the EBITDA margin?

        Gives operating profit before depreciation, in percent of sales.

        revenue: the sales of the year
        operating_profit: the profit of the business before interest and tax
        depreciation: the depreciation of the year
        """

    def operating_margin(
        self,
        revenue: Number,
        operating_profit: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the operating margin?

        Gives operating profit in percent of sales.

        revenue: the sales of the year
        operating_profit: the profit of the business before interest and tax
        """

    def net_margin(
        self,
        revenue: Number,
        profit: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How much of each sale is profit?

        Gives profit in percent of sales.

        revenue: the sales of the year
        profit: the profit after everything
        """

    def return_on_equity(
        self,
        profit: Number,
        equity: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """What does the company earn on the owners' money (ROE)?

        Gives the return on equity in percent.

        profit: the profit after everything
        equity: what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """

    def return_on_assets(
        self,
        profit: Number,
        assets: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """What does the company earn on everything it has (ROA)?

        Gives the return on assets in percent.

        profit: the profit after everything
        assets: everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """

    def return_on_capital(
        self,
        operating_profit: Number,
        capital: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """What does the business earn on the capital at work (ROCE)?

        Gives the return on capital employed in percent, before tax.

        operating_profit: the profit of the business before interest and tax
        capital: the capital at work: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """

    def return_on_invested_capital(
        self,
        operating_profit: Number,
        tax_percent: Number,
        invested: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """What does the business earn on the money put into it, after tax (ROIC)?

        Gives the return on invested capital in percent.

        operating_profit: the profit of the business before interest and tax
        tax_percent: the tax rate on profit in percent
        invested: the capital that was put into the business: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """

    def debt_to_equity(
        self,
        debt: Number,
        equity: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How large is the debt next to the owners' money?

        Gives debt divided by equity.

        debt: all borrowed money that costs interest
        equity: what belongs to the owners
        """

    def debt_to_assets(
        self,
        debt: Number,
        assets: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """Which part of the assets is paid for with debt?

        Gives debt in percent of the assets.

        debt: all borrowed money that costs interest
        assets: everything that the company has
        """

    def net_debt(
        self,
        debt: Number,
        cash: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What debt is left after paying with all the cash?

        Gives the net debt.

        debt: all borrowed money that costs interest
        cash: cash and what is as good as cash
        """

    def net_debt_to_ebitda(
        self,
        debt: Number,
        cash: Number,
        ebitda: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How many years of EBITDA would pay the net debt?

        Gives the number of years.

        debt: all borrowed money that costs interest
        cash: cash and what is as good as cash
        ebitda: operating profit before depreciation
        """

    def interest_cover(
        self,
        operating_profit: Number,
        interest: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How many times does the profit pay the interest?

        Gives the interest cover, in times.

        operating_profit: the profit of the business before interest and tax
        interest: the interest of the year
        """

    def debt_service_cover(
        self,
        available: Number,
        interest: Number,
        principal: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How many times is a year of interest and repayments covered (DSCR)?

        Gives the debt service cover, in times.

        available: the money that is there to pay with in the year
        interest: the interest of the year
        principal: the repayments of the year
        """

    def current_ratio(
        self,
        current_assets: Number,
        current_liabilities: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """Can the company pay what is due within a year?

        Gives the current ratio, in times.

        current_assets: what becomes money within a year
        current_liabilities: what is due within a year
        """

    def quick_ratio(
        self,
        current_assets: Number,
        inventory: Number,
        current_liabilities: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """Can it pay without selling its goods first?

        Gives the quick ratio, in times.

        current_assets: what becomes money within a year
        inventory: the goods in store
        current_liabilities: what is due within a year
        """

    def cash_ratio(
        self,
        cash: Number,
        current_liabilities: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """Can it pay with its cash alone?

        Gives the cash ratio, in times.

        cash: cash and what is as good as cash
        current_liabilities: what is due within a year
        """

    def working_capital(
        self,
        current_assets: Number,
        current_liabilities: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the working capital?

        Gives current assets less current liabilities.

        current_assets: what becomes money within a year
        current_liabilities: what is due within a year
        """

    def turnover(
        self,
        revenue: Number,
        held: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """How many times a year do the sales turn over what is held, such as the assets?

        Gives the turnover, in times.

        revenue: the sales of the year
        held: what is held, such as all assets: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """

    def inventory_days(
        self,
        inventory: Numbers,
        cost_of_sales: Number,
        days: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """How many days do the goods lie in store?

        Gives the days.

        inventory: the goods in store: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        cost_of_sales: what the goods that were sold cost
        days: the length of the year that you count with, such as 365 or 360
        """

    def receivable_days(
        self,
        receivables: Numbers,
        revenue: Number,
        days: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """How many days do customers take to pay?

        Gives the days.

        receivables: what customers owe: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        revenue: the sales of the year
        days: the length of the year that you count with, such as 365 or 360
        """

    def payable_days(
        self,
        payables: Numbers,
        purchases: Number,
        days: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """How many days does the company take to pay its suppliers?

        Gives the days.

        payables: what is owed to suppliers: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        purchases: what was bought from them in the year
        days: the length of the year that you count with, such as 365 or 360
        """

    def cash_cycle(
        self,
        inventory_days: Number,
        receivable_days: Number,
        payable_days: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How many days pass from paying a supplier to being paid by a customer?

        Gives the days of the cash cycle.

        inventory_days: the days that goods lie in store
        receivable_days: the days that customers take
        payable_days: the days that you take to pay
        """

    def growth(
        self,
        before: Number,
        now: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """By how many percent did a number grow?

        Gives the growth in percent.

        before: the number before
        now: the number now
        """

    def earnings_per_share(
        self,
        profit: Number,
        shares: Number,
        *,
        preferred_dividend: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """What profit belongs to one share (EPS)?

        Gives the earnings per share.

        profit: the profit after everything
        shares: the number of shares
        preferred_dividend: the dividend of preferred shares, which comes first (default 0)
        """

    def diluted_earnings_per_share(
        self,
        profit: Number,
        shares: Number,
        added_shares: Number,
        *,
        added_profit: Optional[Number] = ...,
        preferred_dividend: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """What is the profit for one share if more shares existed already?

        Gives the diluted earnings per share.

        profit: the profit after everything
        shares: the number of shares
        added_shares: the shares that could come on top
        added_profit: what the company would save then, such as interest after tax (default 0)
        preferred_dividend: the dividend of preferred shares (default 0)
        """

    def weighted_shares(
        self,
        at_start: Number,
        from_: Date,
        to: Date,
        *,
        changes: Optional[Dated] = ...,
        style: Style = ...,
    ) -> Result:
        """How many shares earned the profit, when shares were issued or bought back in the year?

        Gives the weighted number of shares.

        at_start: the shares on the first day of the year
        from_: the first day of the year
        to: the last day of the year
        changes: shares issued (above 0) or bought back (below 0) with their days
        """

    def book_value_per_share(
        self,
        equity: Number,
        shares: Number,
        *,
        preferred: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """What equity belongs to one share?

        Gives the book value of one share.

        equity: what belongs to the owners
        shares: the number of shares
        preferred: the part of the equity that belongs to preferred shares (default 0)
        """

    def payout(
        self,
        dividends: Number,
        profit: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """Which part of the profit was paid out as dividends?

        Gives the payout in percent.

        dividends: the dividends of the year
        profit: the profit after everything
        """

    def price_to_earnings(
        self,
        price: Number,
        earnings_per_share: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How many years of earnings does a share cost (P/E)?

        Gives the price to earnings ratio.

        price: the price of one share
        earnings_per_share: the profit for one share
        """

    def price_to_book(
        self,
        price: Number,
        book_value_per_share: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How many times the book value does a share cost?

        Gives the price to book ratio.

        price: the price of one share
        book_value_per_share: the equity for one share
        """

    def price_to_sales(
        self,
        market_value: Number,
        revenue: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How many years of sales do all shares cost?

        Gives the price to sales ratio.

        market_value: the price of all shares together
        revenue: the sales of the year
        """

    def dividend_yield(
        self,
        dividend: Number,
        price: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What does the dividend bring on the price?

        Gives the dividend yield in percent.

        dividend: the dividend of a year for one share
        price: the price of one share
        """

    def peg(
        self,
        price_to_earnings: Number,
        growth_percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """Is the price high for the growth (PEG)?

        Gives the P/E divided by the growth.

        price_to_earnings: the price to earnings ratio
        growth_percent: the yearly growth of the earnings in percent
        """

    def enterprise_value(
        self,
        market_value: Number,
        debt: Number,
        cash: Number,
        *,
        minority: Optional[Number] = ...,
        preferred: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """What does the whole business cost?

        Gives the enterprise value.

        market_value: the price of all shares together
        debt: all borrowed money that costs interest
        cash: cash and what is as good as cash
        minority: what belongs to minority owners of subsidiaries (default 0)
        preferred: preferred shares (default 0)
        """

    def ev_to_ebitda(
        self,
        enterprise_value: Number,
        ebitda: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How many years of EBITDA does the whole business cost?

        Gives EV / EBITDA.

        enterprise_value: what the whole business costs, see enterprise_value
        ebitda: operating profit before depreciation
        """

    def ev_to_sales(
        self,
        enterprise_value: Number,
        revenue: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How many years of sales does the whole business cost?

        Gives EV / sales.

        enterprise_value: what the whole business costs, see enterprise_value
        revenue: the sales of the year
        """

    def dupont(
        self,
        profit: Number,
        revenue: Number,
        assets: Numbers,
        equity: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """Where does the return on equity come from (DuPont)?

        Gives the return on equity in percent.

        profit: the profit after everything
        revenue: the sales of the year
        assets: everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        equity: what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """

    def dupont_five(
        self,
        profit: Number,
        before_tax: Number,
        operating_profit: Number,
        revenue: Number,
        assets: Numbers,
        equity: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """Where does the return on equity come from, in five parts?

        Gives the return on equity in percent.

        profit: the profit after everything
        before_tax: the profit before tax
        operating_profit: the profit of the business before interest and tax
        revenue: the sales of the year
        assets: everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        equity: what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """

    def cost_of_equity(
        self,
        risk_free: Number,
        beta: Number,
        premium: Number,
        *,
        extra: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """What return do owners expect (CAPM)?

        Gives the cost of equity in percent a year.

        risk_free: the return without risk in percent a year
        beta: how much the share moves with the market; 1 is like the market
        premium: what the market pays for its risk, in percent a year
        extra: anything extra, such as for a small company (default 0)
        """

    def unlevered_beta(
        self,
        beta: Number,
        debt: Number,
        equity: Number,
        tax_percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What would the beta be without debt?

        Gives the beta without debt.

        beta: how much the share moves with the market; 1 is like the market
        debt: the debt
        equity: the value of the shares, or the equity
        tax_percent: the tax rate on profit in percent
        """

    def relevered_beta(
        self,
        unlevered: Number,
        debt: Number,
        equity: Number,
        tax_percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the beta with this much debt?

        Gives the beta with the debt.

        unlevered: the beta without debt
        debt: the debt
        equity: the value of the shares, or the equity
        tax_percent: the tax rate on profit in percent
        """

    def cost_of_capital(
        self,
        equity: Number,
        cost_of_equity: Number,
        debt: Number,
        cost_of_debt: Number,
        tax_percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What does the money of a company cost (WACC)?

        Gives the weighted average cost of capital in percent a year.

        equity: the value of the shares, or the equity
        cost_of_equity: what owners expect, in percent a year
        debt: the debt
        cost_of_debt: what lenders ask, in percent a year
        tax_percent: the tax rate on profit in percent
        """

    def free_cash_flow(
        self,
        operating_profit: Number,
        tax_percent: Number,
        depreciation: Number,
        capital_spending: Number,
        *,
        more_working_capital: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """What cash does a year of business leave for owners and lenders?

        Gives the free cash flow.

        operating_profit: the profit before interest and tax
        tax_percent: the tax rate on profit in percent
        depreciation: the depreciation of the year
        capital_spending: what was spent on new things that last
        more_working_capital: what more is tied up in working capital; below 0 when less (default 0)
        """

    def dcf(
        self,
        flows: Numbers,
        percent: Number,
        ending: Literal["growth", "multiple", "nothing"],
        shares: Number,
        *,
        debt: Optional[Number] = ...,
        cash: Optional[Number] = ...,
        others: Optional[Number] = ...,
        growth: Optional[Number] = ...,
        times: Optional[Number] = ...,
        of: Optional[Number] = ...,
        timing: Optional[Literal["year_end", "mid_year"]] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is a company and one share worth (discounted cash flow)?

        Gives the worth of one share.

        flows: the free cash flows of the coming years, one a year
        percent: the discount rate a year in percent, such as the cost of capital
        ending: what comes after the last year
        shares: the number of shares
        debt: debt that comes before the shareholders (default 0)
        cash: cash that comes with the company (default 0)
        others: other claims before the shareholders, such as minority owners (default 0)
        growth: for ending=growth: the growth a year in percent, for ever
        times: for ending=multiple: how many times the amount
        of: for ending=multiple: the amount, such as the EBITDA of the last year
        timing: when the cash of a year comes in (default year_end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def implied_growth(
        self,
        flows: Numbers,
        percent: Number,
        enterprise: Number,
        *,
        timing: Optional[Literal["year_end", "mid_year"]] = ...,
        style: Style = ...,
    ) -> Result:
        """What growth does a price expect?

        Gives the growth after the last year in percent, for ever.

        flows: the free cash flows of the coming years, one a year
        percent: the discount rate a year in percent, such as the cost of capital
        enterprise: the enterprise value that is asked
        timing: when the cash of a year comes in (default year_end)
        """

    def dividend_value(
        self,
        next_dividend: Number,
        cost_percent: Number,
        growth_percent: Number,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is a share worth from its growing dividend (Gordon)?

        Gives the worth of one share.

        next_dividend: the dividend that comes a year from now
        cost_percent: the return that an owner expects, in percent a year
        growth_percent: the growth of the dividend in percent a year, for ever
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def dividend_stages(
        self,
        dividends: Numbers,
        cost_percent: Number,
        growth_percent: Number,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is a share worth from the dividends of coming years and a steady growth after?

        Gives the worth of one share.

        dividends: the dividends of the coming years, one a year
        cost_percent: the return that an owner expects, in percent a year
        growth_percent: the growth of the dividend in percent a year, for ever
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def return_in_price(
        self,
        price: Number,
        next_dividend: Number,
        growth_percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What yearly return can a buyer expect at this share price?

        Gives the return in percent a year.

        price: the price of one share
        next_dividend: the dividend that comes a year from now
        growth_percent: the growth of the dividend in percent a year, for ever
        """

    def sensitivity(
        self,
        flows: Numbers,
        rates: Numbers,
        endings: Numbers,
        ending: Literal["growth", "multiple", "nothing"],
        shares: Number,
        *,
        debt: Optional[Number] = ...,
        cash: Optional[Number] = ...,
        others: Optional[Number] = ...,
        of: Optional[Number] = ...,
        timing: Optional[Literal["year_end", "mid_year"]] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How does the worth of a share move with the rate and the ending?

        Gives no single value; a table.

        flows: the free cash flows of the coming years, one a year
        rates: the discount rates to try, in percent
        endings: the endings to try: growth percentages, or times for a sale
        ending: what comes after the last year
        shares: the number of shares
        debt: debt that comes before the shareholders (default 0)
        cash: cash that comes with the company (default 0)
        others: other claims before the shareholders, such as minority owners (default 0)
        of: for ending=multiple: the amount, such as the EBITDA of the last year
        timing: when the cash of a year comes in (default year_end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def peers(
        self,
        what: str,
        peers: Rows,
        metric: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is a company worth next to others like it?

        Gives the worth at the median multiple.

        what: the number that is compared, such as EBITDA
        peers: the other companies
        metric: that number of your own company
        """

    def break_even(
        self,
        fixed: Number,
        price: Number,
        variable: Number,
        *,
        profit: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """How much must I sell to lose nothing?

        Gives the number of whole units.

        fixed: the costs that stay the same however much is sold
        price: what one unit brings
        variable: what one unit costs
        profit: a profit to earn on top (default 0)
        """

    def safety_margin(
        self,
        sales: Number,
        break_even_sales: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How far can sales fall before there is a loss?

        Gives the fall in percent.

        sales: the sales
        break_even_sales: the sales that cover all costs
        """

    def operating_leverage(
        self,
        units: Number,
        price: Number,
        variable: Number,
        fixed: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """By how much does profit move when sales move by 1%?

        Gives the operating leverage.

        units: the units that are sold
        price: what one unit brings
        variable: what one unit costs
        fixed: the fixed costs
        """

    def returns_of(
        self,
        prices: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """What are the returns behind a list of prices?

        Gives no single value; the returns in percent.

        prices: the prices in the order of time
        """

    def average_return(
        self,
        returns: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the plain average of the returns?

        Gives the average in percent.

        returns: the returns in percent, one for each period, in order
        """

    def yearly_return(
        self,
        returns: Numbers,
        a_year: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """Which return a year gives the same growth as all periods together?

        Gives the return in percent a year.

        returns: the returns in percent, one for each period, in order
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        """

    def volatility(
        self,
        returns: Numbers,
        a_year: Union[int, str],
        spread: Literal["sample", "population"],
        *,
        style: Style = ...,
    ) -> Result:
        """How much do the returns jump around?

        Gives the volatility in percent a year.

        returns: the returns in percent, one for each period, in order
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        spread: are the returns a part of more returns, or all there are?
        """

    def tracking_error(
        self,
        returns: Numbers,
        benchmark: Numbers,
        a_year: Union[int, str],
        spread: Literal["sample", "population"],
        *,
        style: Style = ...,
    ) -> Result:
        """How far do the returns move away from a benchmark?

        Gives the tracking error in percent a year.

        returns: the returns in percent, one for each period, in order
        benchmark: the returns of the benchmark for the same periods
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        spread: are the returns a part of more returns, or all there are?
        """

    def downside_risk(
        self,
        returns: Numbers,
        a_year: Union[int, str],
        *,
        target: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """How large is the risk of falling below a target?

        Gives the downside risk in percent a year.

        returns: the returns in percent, one for each period, in order
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        target: returns below this count, in percent a period (default 0)
        """

    def sharpe(
        self,
        returns: Numbers,
        risk_free: Number,
        a_year: Union[int, str],
        split: Literal["divided", "root"],
        spread: Literal["sample", "population"],
        *,
        style: Style = ...,
    ) -> Result:
        """Was the return worth the risk (Sharpe ratio)?

        Gives the Sharpe ratio.

        returns: the returns in percent, one for each period, in order
        risk_free: the return without risk in percent a year
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        spread: are the returns a part of more returns, or all there are?
        """

    def sortino(
        self,
        returns: Numbers,
        risk_free: Number,
        a_year: Union[int, str],
        split: Literal["divided", "root"],
        *,
        style: Style = ...,
    ) -> Result:
        """Was the return worth the risk of losses (Sortino ratio)?

        Gives the Sortino ratio.

        returns: the returns in percent, one for each period, in order
        risk_free: the return without risk in percent a year
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        """

    def correlation(
        self,
        a: Numbers,
        b: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """Do two lists of returns move together?

        Gives the correlation, from -1 to 1.

        a: the first returns
        b: the second returns, for the same periods
        """

    def market_risk(
        self,
        returns: Numbers,
        market: Numbers,
        risk_free: Number,
        a_year: Union[int, str],
        split: Literal["divided", "root"],
        *,
        style: Style = ...,
    ) -> Result:
        """How did the returns move with the market (beta and alpha)?

        Gives the beta.

        returns: the returns in percent, one for each period, in order
        market: the returns of the market in percent, for the same periods
        risk_free: the return without risk in percent a year
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        """

    def time_weighted(
        self,
        stretches: Rows,
        *,
        style: Style = ...,
    ) -> Result:
        """What did the money grow by, whatever was paid in or taken out?

        Gives the time-weighted return in percent.

        stretches: the stretches between two payments in or out
        """

    def drawdown(
        self,
        values: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """How deep did it fall from a high to a later low?

        Gives the deepest fall in percent.

        values: the values in the order of time
        """

    def portfolio(
        self,
        holdings: Rows,
        correlations: str,
        *,
        style: Style = ...,
    ) -> Result:
        """What do my holdings bring together, and how much do they move?

        Gives the volatility of the whole in percent a year.

        holdings: what is held
        correlations: how each holding moves with each other one: a row for each holding with blanks between the numbers, and ; between the rows, such as 1 0.2;0.2 1
        """

    def least_risk(
        self,
        volatility_a: Number,
        volatility_b: Number,
        correlation: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """Which mix of two holdings moves least?

        Gives the share of the first holding in percent.

        volatility_a: the volatility of the first in percent
        volatility_b: the volatility of the second in percent
        correlation: how they move together, from -1 to 1
        """

    def concentration(
        self,
        amounts: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """To how many holdings of equal size does my portfolio compare?

        Gives that number of holdings.

        amounts: what each holding is worth
        """

    def rebalance(
        self,
        holdings: Rows,
        *,
        new_money: Optional[Number] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What must I buy or sell to get back to my plan?

        Gives no single value; the trades.

        holdings: what is held
        new_money: money paid in, or below 0 taken out (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def cap_table(
        self,
        holders: Rows,
        *,
        style: Style = ...,
    ) -> Result:
        """Who owns how much of the company?

        Gives all shares together.

        holders: each owner with their shares
        """

    def funding_round(
        self,
        holders: Rows,
        pre_money: Number,
        investment: Number,
        *,
        convertibles: Optional[Rows] = ...,
        pool: Optional[Number] = ...,
        pool_name: Optional[str] = ...,
        investor: Optional[str] = ...,
        round_shares: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What does each owner have after a funding round, with SAFEs, notes and an option pool?

        Gives the price of one new share.

        holders: the owners before the round, with their shares
        pre_money: what the company is worth before the new money
        investment: the new money of the round
        convertibles: SAFEs and convertible notes that turn into shares now
        pool: the option pool as a percentage of all shares after the round
        pool_name: the name of the pool as it stands among the owners (default Pool)
        investor: the name of the new investor (default New investor)
        round_shares: how a number of shares is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 0 down)
        """

    def diluted_share(
        self,
        percent: Number,
        sold: Numbers,
        *,
        style: Style = ...,
    ) -> Result:
        """What is left of my share after more funding rounds?

        Gives the share in percent.

        percent: your share now in percent
        sold: the percentage of the company that each later round sells
        """

    def exit_payout(
        self,
        amount: Number,
        common: Rows,
        preferred: Rows,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """Who gets what when the company is sold?

        Gives what one common share gets.

        amount: what the company is sold for
        common: the owners of common shares
        preferred: the classes of preferred shares
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def runway(
        self,
        cash: Number,
        income: Number,
        costs: Number,
        *,
        income_growth: Optional[Number] = ...,
        cost_growth: Optional[Number] = ...,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How long does the cash last?

        Gives the full months before the cash is gone; no value when it never runs out.

        cash: the cash now
        income: the money that comes in each month
        costs: the money that goes out each month
        income_growth: by how much income changes every month, in percent (default 0)
        cost_growth: by how much costs change every month, in percent (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def burn_multiple(
        self,
        burned: Number,
        new_yearly_revenue: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How much money is burned for each 1 of new yearly revenue?

        Gives the burn multiple.

        burned: what went out and did not come back
        new_yearly_revenue: the new revenue a year
        """

    def acquisition_cost(
        self,
        spent: Number,
        customers: Number,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What does it cost to win one customer (CAC)?

        Gives the cost for one customer.

        spent: what was spent on winning customers
        customers: the customers that were won
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def lifetime_value(
        self,
        revenue: Number,
        margin_percent: Number,
        churn_percent: Number,
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What does one customer bring while they stay (LTV)?

        Gives the lifetime value.

        revenue: what a customer pays in one period
        margin_percent: the part of it that is left after serving them, in percent
        churn_percent: the part of the customers that leaves in one period, in percent
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def value_to_cost(
        self,
        lifetime_value: Number,
        acquisition_cost: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What does a customer bring for each 1 that it costs to win them?

        Gives lifetime value divided by acquisition cost.

        lifetime_value: see lifetime_value
        acquisition_cost: see acquisition_cost
        """

    def cost_back(
        self,
        acquisition_cost: Number,
        revenue: Number,
        margin_percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """After how many months has a customer earned back what they cost?

        Gives the months.

        acquisition_cost: what it costs to win a customer
        revenue: what a customer pays in a month
        margin_percent: the part of it that is left, in percent
        """

    def revenue_kept(
        self,
        start_revenue: Number,
        more: Number,
        less: Number,
        lost: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """How much of the revenue from the same customers is still there (net revenue retention)?

        Gives the revenue kept in percent.

        start_revenue: the revenue of these customers at the start
        more: what they added
        less: what they cut
        lost: what left with customers who went
        """

    def monthly_growth(
        self,
        before: Number,
        now: Number,
        months: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """What growth a month leads from one number to another?

        Gives the growth a month in percent.

        before: the number before
        now: the number now
        months: the months between them
        """

    def rule_of_40(
        self,
        growth_percent: Number,
        margin_percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What do growth and margin add up to (rule of 40)?

        Gives growth plus margin, in percent.

        growth_percent: the yearly growth in percent
        margin_percent: the profit margin in percent
        """

    def option_price(
        self,
        kind: Literal["call", "put"],
        spot: Number,
        strike: Number,
        years: Number,
        percent: Number,
        volatility: Number,
        *,
        round: Optional[str] = ...,
        dividend: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """What is an option worth (Black-Scholes-Merton)?

        Gives the price of an option that can be used on the last day only.

        kind: what the option is
        spot: the price of the share today
        strike: the price at which the option lets you buy or sell
        years: the years until the last day, such as 0.5
        percent: the interest rate in percent a year
        volatility: the volatility of the share in percent a year
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        dividend: the dividend yield of the share in percent a year (default 0)
        """

    def option_risks(
        self,
        kind: Literal["call", "put"],
        spot: Number,
        strike: Number,
        years: Number,
        percent: Number,
        volatility: Number,
        *,
        dividend: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """How does an option price move (delta, gamma, vega, theta, rho)?

        Gives the delta; the text has all five.

        kind: what the option is
        spot: the price of the share today
        strike: the price at which the option lets you buy or sell
        years: the years until the last day, such as 0.5
        percent: the interest rate in percent a year
        volatility: the volatility of the share in percent a year
        dividend: the dividend yield of the share in percent a year (default 0)
        """

    def option_tree(
        self,
        kind: Literal["call", "put"],
        spot: Number,
        strike: Number,
        years: Number,
        percent: Number,
        volatility: Number,
        early: Union[bool, str],
        count: Union[int, str],
        *,
        round: Optional[str] = ...,
        dividend: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """What is an option worth by a tree, also when it can be used early?

        Gives the price of the option.

        kind: what the option is
        spot: the price of the share today
        strike: the price at which the option lets you buy or sell
        years: the years until the last day, such as 0.5
        percent: the interest rate in percent a year
        volatility: the volatility of the share in percent a year
        early: can it be used on any day before the last one (often called American)?
        count: the number of steps of the tree
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        dividend: the dividend yield of the share in percent a year (default 0)
        """

    def implied_volatility(
        self,
        kind: Literal["call", "put"],
        spot: Number,
        strike: Number,
        years: Number,
        price: Number,
        percent: Number,
        *,
        dividend: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """Which volatility does an option price stand for?

        Gives the volatility in percent a year.

        kind: what the option is
        spot: the price of the share today
        strike: the price at which the option lets you buy or sell
        years: the years until the last day, such as 0.5
        price: the price of the option
        percent: the interest rate in percent a year
        dividend: the dividend yield of the share in percent a year (default 0)
        """

    def parity(
        self,
        call: Number,
        put_price: Number,
        spot: Number,
        strike: Number,
        years: Number,
        percent: Number,
        *,
        dividend: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """Do a call price and a put price fit each other (put-call parity)?

        Gives the gap; above 0 the call is too dear next to the put.

        call: the price of the call
        put_price: the price of the put with the same strike and last day
        spot: the price of the share today
        strike: the price at which the option lets you buy or sell
        years: the years until the last day, such as 0.5
        percent: the interest rate in percent a year
        dividend: the dividend yield of the share in percent a year (default 0)
        """

    def at_the_end(
        self,
        kind: Literal["call", "put"],
        strike: Number,
        paid: Number,
        later: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the profit of a bought option when the share ends at this price?

        Gives the profit for one share.

        kind: what the option is
        strike: the price at which the option lets you buy or sell
        paid: what the option cost
        later: the price of the share at the end
        """

    def continuous_rate(
        self,
        percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """Which continuous rate gives the same growth as a yearly rate?

        Gives the continuous rate in percent a year.

        percent: the yearly rate in percent
        """

    def gst(
        self,
        value: Number,
        percent: Number,
        place: Literal["same", "other"],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What is the GST on an amount without tax?

        Gives the total with tax.

        value: the amount without tax
        percent: the GST rate
        place: where the buyer is, as the law counts it
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def gst_inside(
        self,
        total: Number,
        percent: Number,
        place: Literal["same", "other"],
        *,
        round: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """How much GST is inside a price that already has it?

        Gives the tax that is inside.

        total: the price with the tax in it
        percent: the GST rate
        place: where the buyer is, as the law counts it
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """

    def gst_bill(
        self,
        lines: Rows,
        place: Literal["same", "other"],
        *,
        round: Optional[str] = ...,
        last: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """What does a bill come to with GST?

        Gives the grand total of the bill.

        lines: the lines of the bill, without tax
        place: where the buyer is, as the law counts it
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        last: how the grand total is rounded, usually to whole rupees: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 0)
        """

    def income_tax(
        self,
        year: Union[int, str],
        normal: Number,
        regime: Literal["new", "old"],
        *,
        age: Optional[Literal["under60", "from60", "from80"]] = ...,
        resident: Optional[Union[bool, str]] = ...,
        dividends: Optional[Number] = ...,
        short_gains: Optional[Number] = ...,
        long_gains: Optional[Number] = ...,
        other_gains: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """How much income tax do I pay in India?

        Gives the tax to pay.

        year: the tax year by its first year: 2026 means 2026-27
        normal: salary, rent, interest, business and all else at normal rates, without dividends, after all deductions
        regime: the way of taxing
        age: the age on any day of the tax year (default under60)
        resident: does the person live in India as the tax law counts it? (default yes)
        dividends: dividends (default 0)
        short_gains: gains from shares and equity funds held 12 months or less (default 0)
        long_gains: gains from shares and equity funds held more than 12 months (default 0)
        other_gains: all other long-term gains, such as on land or gold (default 0)
        """

    def both_regimes(
        self,
        year: Union[int, str],
        normal: Number,
        old_normal: Number,
        *,
        age: Optional[Literal["under60", "from60", "from80"]] = ...,
        resident: Optional[Union[bool, str]] = ...,
        dividends: Optional[Number] = ...,
        short_gains: Optional[Number] = ...,
        long_gains: Optional[Number] = ...,
        other_gains: Optional[Number] = ...,
        old_dividends: Optional[Number] = ...,
        old_short_gains: Optional[Number] = ...,
        old_long_gains: Optional[Number] = ...,
        old_other_gains: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """Which is cheaper for me, the new or the old tax regime?

        Gives what is saved with the cheaper one.

        year: the tax year by its first year: 2026 means 2026-27
        normal: in the new regime: salary, rent, interest, business and all else at normal rates, without dividends, after all deductions
        old_normal: in the old regime: salary, rent, interest, business and all else at normal rates, without dividends, after all deductions
        age: the age on any day of the tax year (default under60)
        resident: does the person live in India as the tax law counts it? (default yes)
        dividends: dividends, in the new regime (default 0)
        short_gains: gains from shares and equity funds held 12 months or less, in the new regime (default 0)
        long_gains: gains from shares and equity funds held more than 12 months, in the new regime (default 0)
        other_gains: all other long-term gains, such as on land or gold, in the new regime (default 0)
        old_dividends: dividends, in the old regime (default 0)
        old_short_gains: gains from shares and equity funds held 12 months or less, in the old regime (default 0)
        old_long_gains: gains from shares and equity funds held more than 12 months, in the old regime (default 0)
        old_other_gains: all other long-term gains, such as on land or gold, in the old regime (default 0)
        """

    def salary_after_standard(
        self,
        year: Union[int, str],
        salary: Number,
        regime: Literal["new", "old"],
        *,
        style: Style = ...,
    ) -> Result:
        """What is left of a salary after the standard deduction?

        Gives the salary after the deduction.

        year: the tax year by its first year: 2026 means 2026-27
        salary: the salary or pension of the year
        regime: the way of taxing
        """

    def slab_tax(
        self,
        income: Number,
        slabs: Rows,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the tax by slabs, for slabs that I give?

        Gives the tax.

        income: the income
        slabs: the slabs from the lowest up; the first one starts at 0
        """

    def land_tax(
        self,
        sold_for: Number,
        cost_of_sale: Number,
        bought_for: Number,
        index_then: Number,
        index_now: Number,
        *,
        improvements: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """What is the tax on selling land or a house bought before 23 July 2024?

        Gives the smaller tax of the two ways, without surcharge and cess.

        sold_for: what it was sold for
        cost_of_sale: what the sale cost
        bought_for: what it was bought for
        index_then: the cost inflation index of the year of purchase
        index_now: the cost inflation index of the year of sale
        improvements: what was spent on improvements (default 0)
        """

    def share_cost_2018(
        self,
        bought_for: Number,
        price_2018: Number,
        sold_for: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the cost of a share bought before 1 February 2018, for the tax on its sale?

        Gives the cost that counts.

        bought_for: what was paid
        price_2018: the highest price of 31 January 2018
        sold_for: what it was sold for
        """

    def epf_limit(
        self,
        on: Date,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the wage limit of the provident fund (EPF) on a day?

        Gives the monthly wage limit.

        on: the day
        """

    def epf_month(
        self,
        wage: Number,
        limit: Number,
        paid_on: Literal["up_to_limit", "full_wage"],
        pension_member: Union[bool, str],
        *,
        style: Style = ...,
    ) -> Result:
        """What goes into my provident fund (EPF) in one month?

        Gives what goes into the member's own account.

        wage: the wage of the month that counts for the fund
        limit: the wage limit of that month, see epf_limit
        paid_on: on which wage both pay when it is above the limit
        pension_member: is the person a member of the pension scheme?
        """

    def epf_year(
        self,
        opening: Number,
        paid: Numbers,
        percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is in my provident fund (EPF) after a year?

        Gives the balance at the end of the year.

        opening: the balance at the start of the year, 1 April
        paid: the 12 amounts that go into the account, April to March
        percent: the interest rate of the fund in percent a year
        """

    def ppf_year(
        self,
        opening: Number,
        first_year: Union[int, str],
        percent: Number,
        *,
        deposits: Optional[Dated] = ...,
        style: Style = ...,
    ) -> Result:
        """What is in my public provident fund (PPF) after a financial year?

        Gives the balance at the end of the year.

        opening: the balance at the start of the year, 1 April
        first_year: the year of the 1 April on which the year begins
        percent: the interest rate of the fund in percent a year
        deposits: the deposits with their days
        """

    def ppf_plan(
        self,
        yearly: Number,
        years: Union[int, str],
        percent: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What does the same PPF deposit every year grow to?

        Gives the balance at the end.

        yearly: the deposit on 1 April of every year
        years: the number of years
        percent: the interest rate of the fund in percent a year
        """

    def adds_up(
        self,
        parts: Numbers,
        total: Number,
        *,
        unit: Optional[Number] = ...,
        style: Style = ...,
    ) -> Result:
        """Do these numbers give this total, or is it more than rounding?

        Gives the total less the sum of the parts.

        parts: the numbers that are added; one that is taken away is below 0
        total: the total as it is stated
        unit: what all of them are rounded to: 1000 for thousands, 1 for whole numbers, 0 when exact (default 0)
        """

    def adds_up_named(
        self,
        parts: Rows,
        total: Number,
        *,
        total_unit: Optional[Number] = ...,
        total_name: Optional[str] = ...,
        style: Style = ...,
    ) -> Result:
        """Do these named parts give this total, or is it more than rounding?

        Gives the total less the sum of the parts.

        parts: the parts of the sum; a part that is taken away is below 0
        total: the total as it is stated
        total_unit: what the total is rounded to, and 0 when it is exact (default 0)
        total_name: what the total is called (default total)
        """

    def check_report(
        self,
        report: str,
        links: str,
        *,
        style: Style = ...,
    ) -> Result:
        """Do the sums of a company report in XBRL add up?

        Gives no single value.

        report: the report: the text of its XML file
        links: its calculation links: the text of that XML file
        """

    def check_report_own(
        self,
        report: str,
        sums: str,
        *,
        style: Style = ...,
    ) -> Result:
        """Do the sums that I write myself hold in a company report in XBRL?

        Gives no single value.

        report: the report: the text of its XML file
        sums: the sums, one a line, such as Assets = Liabilities + Equity - Other; lines that begin with # are left out
        """

    def report_sum(
        self,
        report: str,
        links: str,
        number: Union[int, str],
        *,
        style: Style = ...,
    ) -> Result:
        """How is one sum of a report worked out?

        Gives no single value; the working of that sum.

        report: the report: the text of its XML file
        links: its calculation links: the text of that XML file
        number: which sum of the report, numbered from 1 as check_report lists them
        """

    def number(
        self,
        text: str,
        *,
        style: Style = ...,
    ) -> Result:
        """What number is this text, as people write it?

        Gives the number without separators.

        text: a number such as 10,00,000 or 1,000,000 or -12.5; wrong groups are refused
        """

    def amount(
        self,
        x: Number,
        code: str,
        *,
        style: Style = ...,
    ) -> TextResult:
        """How is an amount of money written in its currency?

        Gives the amount as text.

        x: the amount; it may not have more decimals than the currency
        code: the three letters of the currency, such as INR, USD, JPY or KWD
        """

    def rounded_amount(
        self,
        x: Number,
        code: str,
        *,
        style: Style = ...,
    ) -> TextResult:
        """How is an amount written after rounding it to the decimals of its currency?

        Gives the amount as text.

        x: the amount
        code: the three letters of the currency, such as INR, USD, JPY or KWD
        """

    def exp(
        self,
        x: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is e to this power?

        Gives e to the power of x.

        x: the power
        """

    def ln(
        self,
        x: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """What is the natural logarithm?

        Gives the natural logarithm of x.

        x: a number above 0
        """

    def normal(
        self,
        x: Number,
        *,
        style: Style = ...,
    ) -> Result:
        """Which part of the normal distribution lies below this number?

        Gives a part from 0 to 1.

        x: the number of standard deviations from the average
        """

finance: _Finance
