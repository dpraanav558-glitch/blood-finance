# Made by generate.py from the catalogue of the core. Do not edit.
import datetime
from decimal import Decimal
from typing import Any, Dict, List, Literal, Mapping, Optional, Sequence, Tuple, Union, overload

Number = Union[str, int, float, Decimal]
Date = Union[str, datetime.date]
Numbers = Union[str, Sequence[Number]]
Dated = Union[str, Sequence[Union[str, Tuple[Date, Number], List[Any], Mapping[str, Any]]]]
Rows = Union[str, Sequence[Union[Sequence[Any], Mapping[str, Any]]]]
Style = Literal["indian", "international", "european", "spaced", "swiss", "plain"]
Show = Literal["answer", "steps", "full"]
Link = Union[bool, str, None]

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
    link: Optional[str]
    def _repr_html_(self) -> str: ...

class TextResult:
    function: str
    value: Optional[str]
    text: str
    steps: Optional[str]
    answer: Any
    link: Optional[str]
    def _repr_html_(self) -> str: ...

def calculate(
    name: str,
    inputs: Union[Mapping[str, Any], Sequence[Any], None] = ...,
    *,
    show: Optional[Show] = ...,
    style: Optional[Style] = ...,
    link: Link = ...,
) -> Any: ...
def configure(
    *, show: Optional[Show] = ..., style: Optional[Style] = ..., link: Link = ...
) -> None: ...
def catalog() -> List[Dict[str, Any]]: ...

class _Finance:
    @overload
    def emi(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do I pay every month?

        Gives the payment each month.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        months: the number of monthly payments
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def emi(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def plan(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        payment: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of each payment is interest, month by month?

        Gives all interest of the loan together.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        months: the number of monthly payments
        payment: what is paid each time, such as the EMI
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def plan(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        payment: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def plan_until_paid(
        self,
        loan: Number,
        percent: Number,
        payment: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How long does it take when I keep paying this much, and what is the plan?

        Gives all interest of the loan together.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        payment: what is paid each time, such as the EMI
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def plan_until_paid(
        self,
        loan: Number,
        percent: Number,
        payment: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def explain(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        payment: Number,
        number: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How is one payment of a monthly plan worked out?

        Gives what is still owed after that payment.

        loan: the amount borrowed
        percent: the interest rate in percent a year, such as 9
        months: the number of monthly payments
        payment: what is paid each time, such as the EMI
        number: which payment of the plan, from 1 on
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def explain(
        self,
        loan: Number,
        percent: Number,
        months: Union[int, str],
        payment: Number,
        number: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def apr(
        self,
        received: Number,
        payments: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a loan really cost a year, with all its fees?

        Gives the yearly cost in percent (APR), as the Reserve Bank of India works it out.

        received: the money that was really paid out: the loan less the fees that were kept back
        payments: all monthly payments, in order
        """
    @overload
    def apr(
        self,
        received: Number,
        payments: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def due_dates(
        self,
        first: Date,
        count: Union[int, str],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """On which days are the payments due?

        Gives no single value; the dates.

        first: the day of the first payment
        count: how many dates
        every: how often a payment is made (default month)
        day: what every month means when the first date is at the end of its month (default same)
        """
    @overload
    def due_dates(
        self,
        first: Date,
        count: Union[int, str],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def compound_interest(
        self,
        amount: Number,
        percent: Number,
        times_a_year: Union[int, str],
        periods: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does an amount grow to with interest on interest?

        Gives the amount at the end.

        amount: the amount at the start
        percent: the interest rate in percent a year, such as 9
        times_a_year: how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly
        periods: for how many of these periods
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def compound_interest(
        self,
        amount: Number,
        percent: Number,
        times_a_year: Union[int, str],
        periods: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def effective(
        self,
        percent: Number,
        times_a_year: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the real yearly rate behind a stated rate?

        Gives the effective yearly rate in percent.

        percent: the interest rate in percent a year, such as 9
        times_a_year: how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly
        """
    @overload
    def effective(
        self,
        percent: Number,
        times_a_year: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def nominal(
        self,
        percent: Number,
        times_a_year: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which stated yearly rate gives this real yearly rate?

        Gives the nominal yearly rate in percent.

        percent: the effective yearly rate in percent
        times_a_year: how many times a year interest is added: 12 for monthly, 4 for quarterly, 1 for yearly
        """
    @overload
    def nominal(
        self,
        percent: Number,
        times_a_year: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def days(
        self,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many days lie between two dates, by a day rule?

        Gives the number of days.

        from_: the first day; it counts
        to: the last day; it does not count
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        """
    @overload
    def days(
        self,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def year_fraction(
        self,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which part of a year lies between two dates?

        Gives the part of a year, such as 0.5.

        from_: the first day; it counts
        to: the last day; it does not count
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        """
    @overload
    def year_fraction(
        self,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def npv(
        self,
        percent: Number,
        flows: Numbers,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are future amounts worth today, when the first amount is today?

        Gives the net present value.

        percent: the discount rate in percent for one period: what money must earn
        flows: the amounts in order, one period apart; money you pay out is below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def npv(
        self,
        percent: Number,
        flows: Numbers,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def npv_excel(
        self,
        percent: Number,
        flows: Numbers,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does NPV in a spreadsheet give, where the first amount is one period away?

        Gives the present value as a spreadsheet works it out.

        percent: the discount rate in percent for one period: what money must earn
        flows: the amounts in order; the first one is one period from today
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def npv_excel(
        self,
        percent: Number,
        flows: Numbers,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def xnpv(
        self,
        percent: Number,
        flows: Dated,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are amounts on dates worth on the day of the first one?

        Gives the present value.

        percent: the discount rate in percent a year
        flows: each date with its amount; money you pay out is below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def xnpv(
        self,
        percent: Number,
        flows: Dated,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def irr(
        self,
        flows: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the rate of return of these amounts, one period apart?

        Gives the rate in percent for one period; no value when there are several rates or none.

        flows: the amounts in order, one period apart; money you pay out is below 0
        """
    @overload
    def irr(
        self,
        flows: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def xirr(
        self,
        flows: Dated,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the yearly rate of return of amounts on dates?

        Gives the rate in percent a year; no value when there are several rates or none.

        flows: each date with its amount; money you pay out is below 0
        """
    @overload
    def xirr(
        self,
        flows: Dated,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cagr(
        self,
        begin: Number,
        end: Number,
        years: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """By how much did it grow a year, over whole years (CAGR)?

        Gives the growth in percent a year.

        begin: the value at the start
        end: the value at the end
        years: the number of whole years
        """
    @overload
    def cagr(
        self,
        begin: Number,
        end: Number,
        years: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cagr_dates(
        self,
        begin: Number,
        end: Number,
        from_: Date,
        to: Date,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """By how much did it grow a year, between two dates?

        Gives the growth in percent a year.

        begin: the value at the start
        end: the value at the end
        from_: the day of the start value
        to: the day of the end value
        """
    @overload
    def cagr_dates(
        self,
        begin: Number,
        end: Number,
        from_: Date,
        to: Date,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def payback(
        self,
        flows: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """When do I have my money back?

        Gives the years until it is paid back, with money coming in evenly; no value when never.

        flows: the amounts, one a year; the first one is today and what you pay out is below 0
        """
    @overload
    def payback(
        self,
        flows: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def payback_discounted(
        self,
        percent: Number,
        flows: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """When do I have my money back, if later money counts for less?

        Gives the years until it is paid back; no value when never.

        percent: the discount rate in percent for one period: what money must earn
        flows: the amounts, one a year; the first one is today and what you pay out is below 0
        """
    @overload
    def payback_discounted(
        self,
        percent: Number,
        flows: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def future_value_of_flows(
        self,
        percent: Number,
        flows: Numbers,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do amounts come to at the end, when each one earns interest until then?

        Gives the net future value on the day of the last amount, rounded once: each amount x (1 + percent / 100)^(periods until the last amount).

        percent: the rate in percent for one period, above -100
        flows: the amounts in order, one period apart; money you pay out is below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def future_value_of_flows(
        self,
        percent: Number,
        flows: Numbers,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def future_value_on_dates(
        self,
        percent: Number,
        flows: Dated,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do amounts on dates come to on the last of these dates?

        Gives the net future value on the latest date in the list, rounded once: each amount x (1 + percent / 100)^(days until then / 365). value_at takes any other day.

        percent: the rate in percent a year, above -100
        flows: each date with its amount, in any order; money you pay out is below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def future_value_on_dates(
        self,
        percent: Number,
        flows: Dated,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def holding_return(
        self,
        begin: Number,
        end: Number,
        *,
        income: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did it bring in all while I held it, with price and income?

        Gives the return of the whole time in percent: (end - begin + income) / begin x 100. It is not a rate for a year.

        begin: what was paid for it, above 0
        end: what it is worth or was sold for, not below 0
        income: what it paid out in the time, such as dividends, interest or rent (default 0)
        """
    @overload
    def holding_return(
        self,
        begin: Number,
        end: Number,
        *,
        income: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def return_on_investment(
        self,
        cost: Number,
        returned: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much did an investment bring for the money that went in (ROI)?

        Gives the gain in percent of the cost: (returned - cost) / cost x 100. The time plays no part.

        cost: all that was spent on it, above 0
        returned: all that came back from it, with what it is still worth
        """
    @overload
    def return_on_investment(
        self,
        cost: Number,
        returned: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def yearly_from_short(
        self,
        percent: Number,
        count: Union[int, str],
        by: Literal["compound", "simple"],
        *,
        year_days: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a return of some days as a return of a year?

        Gives the return in percent a year, up to 15 decimals. compound: ((1 + percent / 100)^(year_days / count) - 1) x 100. simple: percent x year_days / count.

        percent: the return of the whole time, in percent, above -100
        count: how many days the time has, 36600 at most; or months, with year_days=12
        by: how the short time is repeated
        year_days: how many of these days a year has: 365, 360, or 252 trading days; 366 at most (default 365)
        """
    @overload
    def yearly_from_short(
        self,
        percent: Number,
        count: Union[int, str],
        by: Literal["compound", "simple"],
        *,
        year_days: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def log_returns(
        self,
        prices: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are the continuous (log) returns behind a list of prices?

        Gives the log return from the first price to the last one in percent, which is the sum of all of them. The working has each one: ln(price / price before) x 100.

        prices: the prices in the order of time, each one above 0; from 2 to 5000 of them
        """
    @overload
    def log_returns(
        self,
        prices: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def dietz_return(
        self,
        begin: Number,
        end: Number,
        from_: Date,
        to: Date,
        way: Literal["modified", "simple"],
        *,
        deposits: Optional[Dated] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What was the return between two valuations when money went in and out (Dietz)?

        Gives the return of the whole time in percent, not of a year: (end - begin - F) / (begin + D) x 100, where F is the sum of the deposits. modified: D is the sum of each deposit x (days from its date to the last day) / (days from the first day to the last day). simple: D is F / 2.

        begin: the value at the end of the first day, not below 0
        end: the value at the end of the last day, with all deposits
        from_: the day of the first valuation
        to: the day of the last valuation
        way: how deposits are weighted
        deposits: what was put in on each date; what was taken out is below 0. The dates are from the first day to the last day
        """
    @overload
    def dietz_return(
        self,
        begin: Number,
        end: Number,
        from_: Date,
        to: Date,
        way: Literal["modified", "simple"],
        *,
        deposits: Optional[Dated] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def return_after_fees(
        self,
        percent: Number,
        fee_percent: Number,
        years: Union[int, str],
        *,
        entry_percent: Optional[Number] = ...,
        exit_percent: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is left of a yearly return after fees?

        Gives the return in percent a year after all fees, up to 15 decimals: what gives the same end with interest on interest. In all: (1 - entry) x ((1 + return) x (1 - fee))^years x (1 - exit).

        percent: the return before fees in percent a year, above -100
        fee_percent: the fee of each year in percent, taken at the end of the year from the value that is there then; from 0 to below 100
        years: for how many years the money stays; from 1 to 200
        entry_percent: taken off once at the start, in percent of what is paid in; from 0 to below 100 (default 0)
        exit_percent: taken off once at the end, in percent of the value; from 0 to below 100 (default 0)
        """
    @overload
    def return_after_fees(
        self,
        percent: Number,
        fee_percent: Number,
        years: Union[int, str],
        *,
        entry_percent: Optional[Number] = ...,
        exit_percent: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def return_after_tax(
        self,
        percent: Number,
        tax_percent: Number,
        years: Union[int, str],
        taxed: Literal["yearly", "end"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is left of a yearly return after tax?

        Gives the return in percent a year after tax, up to 15 decimals. yearly: return x (1 - tax). end: the whole gain is taxed once, so it is (G - (G - 1) x tax)^(1 / years) - 1 with G = (1 + return)^years. A loss is not taxed, and no tax comes back for it.

        percent: the return before tax in percent a year, above -100
        tax_percent: the tax on the gain in percent, from 0 to 100
        years: for how many years the money stays; from 1 to 200. It changes nothing when the tax is paid every year
        taxed: when the gain is taxed
        """
    @overload
    def return_after_tax(
        self,
        percent: Number,
        tax_percent: Number,
        years: Union[int, str],
        taxed: Literal["yearly", "end"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def real_return(
        self,
        percent: Number,
        inflation: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is left of a return after inflation?

        Gives the return after inflation in percent.

        percent: the return in percent a year
        inflation: how much prices rise, in percent a year
        """
    @overload
    def real_return(
        self,
        percent: Number,
        inflation: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def future_cost(
        self,
        amount: Number,
        inflation: Number,
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What will something cost after some years of inflation?

        Gives the price after those years.

        amount: what it costs today
        inflation: how much prices rise, in percent a year
        years: the number of years
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def future_cost(
        self,
        amount: Number,
        inflation: Number,
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def todays_money(
        self,
        amount: Number,
        inflation: Number,
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What can money that comes later buy, in the money of today?

        Gives the value in money of today.

        amount: the amount that comes later
        inflation: how much prices rise, in percent a year
        years: after how many years it comes
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def todays_money(
        self,
        amount: Number,
        inflation: Number,
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def time_value(
        self,
        *,
        payment: Optional[Number] = ...,
        value_now: Optional[Number] = ...,
        value_later: Optional[Number] = ...,
        percent_period: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which one of payment, value now, value later, rate and number of periods belongs to the other four?

        Gives the one that is left out. Money that you get is above 0 and money that you pay is below 0, so with g = 1 + percent_period / 100 this is 0: value_now x g^count + payment x (g^count - 1) / (g - 1) + value_later; with when=beginning the part with the payment is multiplied by g once more, and at a rate of 0 it is payment x count. A rate is in percent for one period, and there is no value when several rates fit or none does; when every rate fits, because the amounts cancel each other, it is refused. A number of periods can have a part, such as 22.57. Rates and numbers of periods have up to 15 decimals and are not rounded with round.

        payment: the same amount in every period; 0 when there is none
        value_now: the amount on the first day; 0 when there is none
        value_later: the amount at the end of the last period; 0 when there is none
        percent_period: the rate in percent for one period and not for a year: 1 for a loan at 12% a year that is paid every month
        count: the number of periods, a whole number, 5200 at most
        when: where in its period a payment is made; the first day is the start of the first period (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def time_value(
        self,
        *,
        payment: Optional[Number] = ...,
        value_now: Optional[Number] = ...,
        value_later: Optional[Number] = ...,
        percent_period: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rate_of_payments(
        self,
        amount: Number,
        payment: Number,
        count: Union[int, str],
        what: Literal["loan", "saving"],
        *,
        last: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which rate is behind the payments of a loan or of a saving plan?

        Gives the rate in percent for one period, up to 15 decimals; no value when several rates fit or none does, and a refusal when every rate fits, because the amounts cancel each other. The working also has the rate for a year in two ways: the rate of a period times the number of periods in a year, and with interest on interest.

        amount: for a loan: what is paid out on the first day. For saving: what is put in on the first day, or 0
        payment: what is paid in every period. An amount below 0 goes the other way: for saving it is taken out
        count: the number of payments, 5200 at most
        what: which way the money goes
        last: for a loan: a sum that is still to be paid at the end of the last period. For saving: what is there at the end of the last period (default 0)
        every: how often a payment is made (default month)
        when: where in its period a payment is made; the first day is the start of the first period (default end)
        """
    @overload
    def rate_of_payments(
        self,
        amount: Number,
        payment: Number,
        count: Union[int, str],
        what: Literal["loan", "saving"],
        *,
        last: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def time_to_reach(
        self,
        amount: Number,
        goal: Number,
        percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How long does it take until an amount has grown to a goal?

        Gives the number of years with a part of a year: ln(goal / amount) / ln(1 + percent / 100), up to 15 decimals. The working also has the first whole year in which the goal is reached.

        amount: the amount today, above 0
        goal: the amount that it should become, above 0; below the amount when the rate is below 0
        percent: the growth in percent a year, with interest on interest once a year. Give the rate of another period, and the answer counts those periods
        """
    @overload
    def time_to_reach(
        self,
        amount: Number,
        goal: Number,
        percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def growth_by_rates(
        self,
        amount: Number,
        rates: Numbers,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does an amount grow to when every year has its own rate?

        Gives the amount at the end, rounded once. The working also has the one rate that would give the same in every year.

        amount: the amount at the start
        rates: the rate of each year in percent, in order, each one above -100; 5200 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def growth_by_rates(
        self,
        amount: Number,
        rates: Numbers,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def discount_rate_of(
        self,
        percent: Number,
        known: Literal["interest", "discount"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a rate worth when the interest is taken off in advance, and the other way round?

        Gives the other rate in percent for the same time, up to 15 decimals. Interest i is paid at the end on what was received, and a discount d is taken off at the start from what is paid back: d = i / (1 + i) and i = d / (1 - d).

        percent: the rate that is known, in percent, for the whole time of the loan
        known: what this rate is
        """
    @overload
    def discount_rate_of(
        self,
        percent: Number,
        known: Literal["interest", "discount"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def interest_by_rates(
        self,
        amount: Number,
        rates: Dated,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much simple interest is there when the rate changes on the way?

        Gives the interest of all parts together, rounded once at the end. It is simple interest: no interest on interest. Each part has amount x rate / 100 x its part of a year by the day rule, counted for itself.

        amount: the amount that earns interest
        rates: each rate in percent a year with the day from which it holds, such as 2026-01-01=8 2026-07-01=8.5; the first one must hold on the first day or before it. The day of a change has the new rate
        from_: the first day; it counts
        to: the last day; it does not count
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def interest_by_rates(
        self,
        amount: Number,
        rates: Dated,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def annuity(
        self,
        payment: Number,
        percent: Number,
        count: Union[int, str],
        split: Literal["divided", "root"],
        *,
        wait: Optional[Union[int, str]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are equal payments in every period worth today?

        Gives the value on the first day, rounded once; the working also says what the payments are worth at the end of the last period, unless that has more than 19 digits before the point.

        payment: what is paid in every period, above 0
        percent: the rate in percent a year
        count: the number of payments, 5200 at most
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        wait: how many whole periods pass before the first period of the payments begins; 0 for none (default 0)
        every: how often a payment is made (default month)
        when: where in its period a payment is made; the first day is the start of the first period (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def annuity(
        self,
        payment: Number,
        percent: Number,
        count: Union[int, str],
        split: Literal["divided", "root"],
        *,
        wait: Optional[Union[int, str]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def perpetuity(
        self,
        payment: Number,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        rise_percent: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are payments that never end worth today?

        Gives the value on the first day, rounded once: payment / (i - r) with the rate i and the rise r for one period, and with when=beginning that times 1 + i. The rate must be above the rise.

        payment: the first payment, above 0
        percent: the rate in percent a year
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        rise_percent: by how much each payment is larger than the one before it, in percent for one period; 0 when all are equal (default 0)
        every: how often a payment is made (default month)
        when: where in its period a payment is made; the first day is the start of the first period (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def perpetuity(
        self,
        payment: Number,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        rise_percent: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def growing_annuity(
        self,
        payment: Number,
        percent: Number,
        rise_percent: Number,
        count: Union[int, str],
        split: Literal["divided", "root"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are payments worth today when each one is larger by a percentage?

        Gives the value on the first day, rounded once; the working also says what the payments are worth at the end of the last period, unless that has more than 19 digits before the point. Each payment is the one before it x (1 + rise_percent / 100), and none of them is rounded. rising_savings has payments that rise once a year.

        payment: the first payment, above 0
        percent: the rate in percent a year
        rise_percent: by how much each payment is larger than the one before it, in percent; below 0 when they get smaller
        count: the number of payments, 5200 at most
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        every: how often a payment is made (default month)
        when: where in its period a payment is made; the first day is the start of the first period (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def growing_annuity(
        self,
        payment: Number,
        percent: Number,
        rise_percent: Number,
        count: Union[int, str],
        split: Literal["divided", "root"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stepped_annuity(
        self,
        payment: Number,
        percent: Number,
        step: Number,
        count: Union[int, str],
        split: Literal["divided", "root"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are payments worth today when each one is larger or smaller by a fixed amount?

        Gives the value on the first day, rounded once; the working also says what the payments are worth at the end of the last period, unless that has more than 19 digits before the point. No payment may fall below 0.

        payment: the first payment, not below 0
        percent: the rate in percent a year
        step: what each payment has more than the one before it; below 0 when they get smaller
        count: the number of payments, 5200 at most
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        every: how often a payment is made (default month)
        when: where in its period a payment is made; the first day is the start of the first period (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stepped_annuity(
        self,
        payment: Number,
        percent: Number,
        step: Number,
        count: Union[int, str],
        split: Literal["divided", "root"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def continuous_annuity(
        self,
        payment: Number,
        percent: Number,
        years: Number,
        rate: Literal["yearly", "continuous"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is money worth today that comes in evenly all the time?

        Gives the value on the first day, rounded once: payment x (1 - e^(-c x years)) / c with the continuous rate c, and payment x years at a rate of 0; the working also says what the money is worth at the end.

        payment: how much comes in during a whole year, above 0
        percent: the rate in percent a year
        years: the number of years, also with a part such as 2.5; 200 at most
        rate: what the rate is; the two give different results
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def continuous_annuity(
        self,
        payment: Number,
        percent: Number,
        years: Number,
        rate: Literal["yearly", "continuous"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def annuity_often(
        self,
        payment: Number,
        percent: Number,
        count: Union[int, str],
        added: Literal["week", "fortnight", "month", "quarter", "half-year", "year"],
        between: Literal["compound", "simple"],
        at: Literal["start", "end"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are payments worth when they are made more often than interest is added, such as every month with interest every quarter?

        Gives the value on the day that at asks for, rounded once.

        payment: what is paid in every period, above 0
        percent: the stated rate in percent a year; divided by the number of times that interest is added in a year it is the rate j of one interest period
        count: the number of payments, 5200 at most
        added: how often interest is added
        between: what a payment earns until interest is added the next time
        at: on which day the payments are valued
        every: how often a payment is made (default month)
        when: where in its period a payment is made; the first day is the start of the first period (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def annuity_often(
        self,
        payment: Number,
        percent: Number,
        count: Union[int, str],
        added: Literal["week", "fortnight", "month", "quarter", "half-year", "year"],
        between: Literal["compound", "simple"],
        at: Literal["start", "end"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def equation_of_value(
        self,
        owed: Rows,
        percent_period: Number,
        settle_at: Union[int, str],
        *,
        paid: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which one payment settles several debts that are due at different times?

        Gives the missing payment, rounded once: all that is owed less all that is paid, each amount brought to the period settle_at with interest on interest, forward or back. Below 0 more is paid than owed, and that much comes back.

        owed: what is owed, each amount with its time
        percent_period: the rate in percent for one period
        settle_at: after how many whole periods the missing payment is made; 0 for today, 5200 at most
        paid: other payments that are agreed already, each with its time
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def equation_of_value(
        self,
        owed: Rows,
        percent_period: Number,
        settle_at: Union[int, str],
        *,
        paid: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def value_at(
        self,
        percent: Number,
        flows: Dated,
        on: Date,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are amounts on different dates worth on any day that I choose?

        Gives the value on that day, rounded once: each amount x (1 + percent / 100)^(days / 365), with the days from its own date to that day, which are below 0 for amounts that come later. All amounts count, those before the day and those after it.

        percent: the rate in percent a year, above -100
        flows: each date with its amount; money that goes the other way is below 0
        on: the day on which everything is valued
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def value_at(
        self,
        percent: Number,
        flows: Dated,
        on: Date,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def price_index(
        self,
        prices: Rows,
        base: str,
        *,
        base_value: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do prices become an index with a base year?

        Gives the index number of the last period: price / price of the base period x base_value. The table has all periods, each one with its change against the one before in percent, worked out from the prices.

        prices: the prices in the order of time
        base: the period that gets the base value, written as in the list
        base_value: the index number of the base period, above 0 (default 100)
        round: how the index numbers are rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        """
    @overload
    def price_index(
        self,
        prices: Rows,
        base: str,
        *,
        base_value: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rebase_index(
        self,
        numbers: Rows,
        base: str,
        *,
        base_value: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do index numbers look with another base year?

        Gives the index number of the last period on the new base: number x base_value / number of the new base period. The table has all periods, each one with its change against the one before in percent, which stays as it was.

        numbers: the index numbers on the old base, in the order of time
        base: the new base period, written as in the list
        base_value: the index number of the base period, above 0 (default 100)
        round: how the index numbers are rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        """
    @overload
    def rebase_index(
        self,
        numbers: Rows,
        base: str,
        *,
        base_value: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def basket_index(
        self,
        goods: Rows,
        by: Literal["laspeyres", "paasche", "fisher"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """By how much did the price of a whole basket of goods change?

        Gives the index, where 100 means no change. laspeyres: all prices now x quantities before / all prices before x quantities before x 100. paasche: the same with the quantities now. fisher: the root of the two multiplied.

        goods: the goods in the basket; 200 at most
        by: whose quantities count
        """
    @overload
    def basket_index(
        self,
        goods: Rows,
        by: Literal["laspeyres", "paasche", "fisher"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def inflation_rate(
        self,
        begin: Number,
        end: Number,
        from_: Date,
        to: Date,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What was the inflation a year between two dates?

        Gives the inflation in percent a year, with interest on interest: ((end / begin)^(12 / months) - 1) x 100. The months are counted from the month of the first date to the month of the last one, because price indexes come out by the month; the days play no part. The working also has the inflation of the whole time.

        begin: the price index, or the price of the same thing, in the first month; above 0
        end: the same index in the last month; above 0
        from_: any day in the first month
        to: any day in the last month, which must be a later one
        """
    @overload
    def inflation_rate(
        self,
        begin: Number,
        end: Number,
        from_: Date,
        to: Date,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def price_from_fraction(
        self,
        price: Number,
        parts: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a price such as 101.16, where 16 means 16 parts of 32, as a decimal number?

        Gives the price as a decimal number: the digits after the point are divided by parts. They are read with as many digits as parts - 1 has, so with 32 parts 1.02 is 1 and 2/32, 1.1 is 1 and 10/32, and 1.025 is 1 and 2.5/32.

        price: the price with its fraction behind the point
        parts: how many parts a whole has, such as 8, 16, 32 or 64; from 2 to 1000000
        """
    @overload
    def price_from_fraction(
        self,
        price: Number,
        parts: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def price_to_fraction(
        self,
        price: Number,
        parts: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How is a decimal price written with a fraction, such as 101.5 as 101.16 with 32 parts?

        Gives the price with the number of parts behind the point, written with as many digits as parts - 1 has: with 32 parts 1.0625 is 1.02. It is not rounded to whole parts, so 1.01 is 1.0032, which means 0.32 of 32 parts.

        price: the price as a decimal number
        parts: how many parts a whole has, such as 8, 16, 32 or 64; from 2 to 1000000
        """
    @overload
    def price_to_fraction(
        self,
        price: Number,
        parts: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def working_days(
        self,
        from_: Date,
        to: Date,
        weekend: str,
        *,
        holidays: Optional[str] = ...,
        last_counts: Optional[Union[bool, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many working days lie between two dates?

        Gives the number of days that are no weekend and no holiday. The first day counts, and the last one too unless last_counts is no.

        from_: the first day; it counts
        to: the last day, not before the first one
        weekend: the days of the week on which nobody works, such as saturday sunday, or friday saturday, or none
        holidays: the holidays, with blanks between the dates, such as 2026-01-26 2026-08-15. One on a weekend, or one that stands there twice, takes nothing away a second time
        last_counts: does the last day count? Spreadsheets say yes (default yes)
        """
    @overload
    def working_days(
        self,
        from_: Date,
        to: Date,
        weekend: str,
        *,
        holidays: Optional[str] = ...,
        last_counts: Optional[Union[bool, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def add_working_days(
        self,
        from_: Date,
        count: Number,
        weekend: str,
        *,
        holidays: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> str:
        """Which day is so many working days later, or earlier?

        Gives the date. The first day itself never counts, so 1 is the next working day after it. With 0 it is the first day itself, whatever day that is. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.

        from_: the day from which the count starts
        count: how many working days later, a whole number; below 0 for earlier; 100000 at most
        weekend: the days of the week on which nobody works, such as saturday sunday, or friday saturday, or none
        holidays: the holidays, with blanks between the dates, such as 2026-01-26 2026-08-15. One on a weekend, or one that stands there twice, takes nothing away a second time
        """
    @overload
    def add_working_days(
        self,
        from_: Date,
        count: Number,
        weekend: str,
        *,
        holidays: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> TextResult: ...

    @overload
    def business_day(
        self,
        on: Date,
        roll: Literal["following", "modified-following", "preceding", "modified-preceding"],
        weekend: str,
        *,
        holidays: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> str:
        """On which working day is something due when its date is a holiday?

        Gives the date. A date that is a working day stays as it is. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.

        on: the date in the contract
        roll: where a date goes that is no working day
        weekend: the days of the week on which nobody works, such as saturday sunday, or friday saturday, or none
        holidays: the holidays, with blanks between the dates, such as 2026-01-26 2026-08-15. One on a weekend, or one that stands there twice, takes nothing away a second time
        """
    @overload
    def business_day(
        self,
        on: Date,
        roll: Literal["following", "modified-following", "preceding", "modified-preceding"],
        weekend: str,
        *,
        holidays: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> TextResult: ...

    @overload
    def date_after(
        self,
        from_: Date,
        count: Number,
        *,
        unit: Optional[Literal["day", "week", "month", "year"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> str:
        """Which date is so many days, weeks, months or years later, or earlier?

        Gives the date. The first day does not count, so 1 day after 31 January is 1 February. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.

        from_: the day from which the count starts
        count: how many, a whole number; below 0 for earlier; 1000000 at most
        unit: what is counted (default day)
        day: for months and years: where in its month the new date is (default same)
        """
    @overload
    def date_after(
        self,
        from_: Date,
        count: Number,
        *,
        unit: Optional[Literal["day", "week", "month", "year"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> TextResult: ...

    @overload
    def day_of_week(
        self,
        on: Date,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which day of the week is a date?

        Gives a number from 1 for Monday to 7 for Sunday, as WEEKDAY(date, 2) in a spreadsheet; the working has the name.

        on: the date
        """
    @overload
    def day_of_week(
        self,
        on: Date,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def financial_year(
        self,
        on: Date,
        start_month: Union[int, str],
        *,
        start_day: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> str:
        """In which financial year, quarter and month does a day lie?

        Gives the first day of the financial year, as a date. The working has its last day, its number of days, and which quarter, month and day of the year it is. A month of the year begins on the day of the month on which the year begins. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.

        on: the day
        start_month: the month in which a financial year begins, from 1 to 12
        start_day: the day of that month on which it begins, from 1 to 28 (default 1)
        """
    @overload
    def financial_year(
        self,
        on: Date,
        start_month: Union[int, str],
        *,
        start_day: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> TextResult: ...

    @overload
    def periods_of_year(
        self,
        first: Date,
        every: Literal["month", "quarter", "half-year", "year"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """On which days do the months or quarters of a financial year begin and end?

        Gives the number of days of the year. The table has each period with its first day, its last day and its number of days.

        first: the first day of the financial year; its day of the month is 28 at most
        every: which periods
        """
    @overload
    def periods_of_year(
        self,
        first: Date,
        every: Literal["month", "quarter", "half-year", "year"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def coupon_dates(
        self,
        settle: Date,
        maturity: Date,
        every: Literal["month", "quarter", "half-year", "year"],
        *,
        day: Optional[Literal["same", "last"]] = ...,
        which: Optional[Literal["next", "last"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> str:
        """When was the last coupon of a bond, and when is the next one?

        Gives the date of the next coupon after the day settle (COUPNCD), or with which=last the one on or before it (COUPPCD). The text has both, and all that are still to come. In the JSON the value of each line with a date, and of the whole working, is the number of days since 1970-01-01, and shown has the date; counts of days stay counts.

        settle: the day on which the bond is bought; it must be before the maturity
        maturity: the day on which the bond is paid back; all coupon dates are counted back from it. It is 100 years after settle at most
        every: how often a coupon is paid
        day: what every month means when the maturity is at the end of its month (default same)
        which: which date is the value (default next)
        """
    @overload
    def coupon_dates(
        self,
        settle: Date,
        maturity: Date,
        every: Literal["month", "quarter", "half-year", "year"],
        *,
        day: Optional[Literal["same", "last"]] = ...,
        which: Optional[Literal["next", "last"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> TextResult: ...

    @overload
    def coupon_days(
        self,
        settle: Date,
        maturity: Date,
        every: Literal["month", "quarter", "half-year", "year"],
        count_by: Literal["actual", "act360", "act365", "us", "euro", "bond"],
        *,
        which: Optional[Literal["gone", "whole", "left"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many days of this coupon period are over, and how many are left?

        Gives the number of days that which asks for. gone: from the last coupon to the day settle (COUPDAYBS). whole: the whole coupon period (COUPDAYS), which is 360 / coupons a year with the three rules of 30-day months. left: from the day settle to the next coupon (COUPDAYSNC). With the three rules of 30-day months left is never below 0. The working has all three.

        settle: the day on which the bond is bought; it must be before the maturity
        maturity: the day on which the bond is paid back; all coupon dates are counted back from it. It is 100 years after settle at most
        every: how often a coupon is paid
        count_by: how days are counted; the number in brackets is the basis of a spreadsheet
        which: which number is the value (default gone)
        day: what every month means when the maturity is at the end of its month (default same)
        """
    @overload
    def coupon_days(
        self,
        settle: Date,
        maturity: Date,
        every: Literal["month", "quarter", "half-year", "year"],
        count_by: Literal["actual", "act360", "act365", "us", "euro", "bond"],
        *,
        which: Optional[Literal["gone", "whole", "left"]] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def coupon_count(
        self,
        settle: Date,
        maturity: Date,
        every: Literal["month", "quarter", "half-year", "year"],
        *,
        day: Optional[Literal["same", "last"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many coupons are still to come until a bond is paid back?

        Gives the number of coupons after the day settle, with the last one at the maturity.

        settle: the day on which the bond is bought; it must be before the maturity
        maturity: the day on which the bond is paid back; all coupon dates are counted back from it. It is 100 years after settle at most
        every: how often a coupon is paid
        day: what every month means when the maturity is at the end of its month (default same)
        """
    @overload
    def coupon_count(
        self,
        settle: Date,
        maturity: Date,
        every: Literal["month", "quarter", "half-year", "year"],
        *,
        day: Optional[Literal["same", "last"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def marginal_relief(
        self,
        income: Number,
        tax: Number,
        limit: Number,
        tax_at_limit: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much tax is taken off when an income is only just above a limit?

        Gives the relief, rounded: what the tax is more than tax_at_limit + (income - limit), and 0 when it is not more or when the income is not above the limit. The working also has the tax that is left to pay. So nobody pays more tax for the part above the limit than that part itself.

        income: the whole income of the year, not below 0
        tax: the tax on this income without the relief, with any surcharge that the limit brings
        limit: the limit above which the tax jumps
        tax_at_limit: the tax on an income of exactly the limit
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def marginal_relief(
        self,
        income: Number,
        tax: Number,
        limit: Number,
        tax_at_limit: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def surcharge(
        self,
        tax: Number,
        income: Number,
        limits: Rows,
        *,
        cess_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a tax come to with a surcharge for high incomes and a cess on top?

        Gives the tax with the surcharge and the cess, rounded once at the end. The surcharge is one percentage of the whole tax: that of the highest limit which the income is above. At exactly a limit, the one before it still holds. The cess is a percentage of tax and surcharge together. marginal_relief is not in it.

        tax: the tax before the surcharge
        income: the whole income of the year, not below 0
        limits: the surcharge by income, from the lowest limit up; below the first limit there is none
        cess_percent: one more tax, in percent of tax and surcharge together (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def surcharge(
        self,
        tax: Number,
        income: Number,
        limits: Rows,
        *,
        cess_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def tax_credit(
        self,
        tax: Number,
        credits: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What tax is left after credits that are used in an order?

        Gives the tax that is still to be paid. The credits are used in the order of the list, each one until nothing of the tax or of the credit is left. The table has what is used of each one and what is left of it. A rest that is paid back does not make the value go below 0; it is a line of its own in the working.

        tax: the tax before the credits, not below 0
        credits: the credits in the order in which they are used; 50 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def tax_credit(
        self,
        tax: Number,
        credits: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def losses_carried(
        self,
        income: Number,
        year: Union[int, str],
        losses: Rows,
        *,
        most_percent: Optional[Number] = ...,
        order: Optional[Literal["oldest", "given"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of this year's income do losses of earlier years take away, and what is left of them?

        Gives the income of the year after the losses. Together the losses take away most_percent of the income at most. Below 100 that limit is rounded, and at 100 it is the income itself. A loss counts up to and including its last year: one whose last year is before this year is lost and not used. What is left is carried to the next year, unless this year is the last one; then it is lost too. The table has each loss.

        income: the income of this year before these losses, not below 0
        year: this year, such as 2026
        losses: the losses of earlier years; 50 at most
        most_percent: how much of the income the losses may take away, in percent, from 0 to 100 (default 100)
        order: which loss is used first (default oldest)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def losses_carried(
        self,
        income: Number,
        year: Union[int, str],
        losses: Rows,
        *,
        most_percent: Optional[Number] = ...,
        order: Optional[Literal["oldest", "given"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stepped_fee(
        self,
        amount: Number,
        steps: Rows,
        *,
        on: Optional[Literal["part", "whole"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a fee that grows in steps with the amount?

        Gives the fee, rounded: the fixed amount of the step in which the amount lies, and its percentage. A step holds for amounts above its start, up to and including the start of the next one. An amount of 0 is in the first step.

        amount: the amount on which the fee depends, not below 0
        steps: the steps from the lowest up; the first one starts at 0; 50 at most
        on: on what the percentage counts (default part)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stepped_fee(
        self,
        amount: Number,
        steps: Rows,
        *,
        on: Optional[Literal["part", "whole"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def interest_by_months(
        self,
        amount: Number,
        percent_month: Number,
        from_: Date,
        to: Date,
        month: Literal["dates", "calendar"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the interest when every part of a month counts as a whole month?

        Gives the interest, rounded: amount x percent_month / 100 x months. It is simple interest. dates: the smallest number of months with which the date from, moved on by so many months, is not before the date to; a day that a month does not have becomes its last day, and from 15 January to 15 February is 1 month and to 16 February 2. calendar: the months from that of from to that of to, both counted. When from and to are the same day, it is 0 in both ways.

        amount: the amount that is paid late, not below 0
        percent_month: the interest in percent for one month
        from_: the day from which interest runs
        to: the day on which it is paid, not before the first one
        month: what a month is
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def interest_by_months(
        self,
        amount: Number,
        percent_month: Number,
        from_: Date,
        to: Date,
        month: Literal["dates", "calendar"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def late_fee(
        self,
        a_day: Number,
        due: Date,
        done: Date,
        *,
        most: Optional[Number] = ...,
        free_days: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does it cost when something is handed in or paid so many days late?

        Gives the fee: a_day x days late, and not more than most. The day on which it was due is not late, and the day on which it is done is. The first free_days days late cost nothing. When it is done in time, the fee is 0. It is not rounded.

        a_day: the fee for each day, not below 0
        due: the last day in time
        done: the day on which it is done
        most: the fee is never more than this
        free_days: how many days late cost nothing (default 0)
        """
    @overload
    def late_fee(
        self,
        a_day: Number,
        due: Date,
        done: Date,
        *,
        most: Optional[Number] = ...,
        free_days: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def minimum_tax(
        self,
        tax: Number,
        profit: Number,
        percent: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the tax when it must be a part of the profit at least?

        Gives the tax to pay: the larger one of the normal tax and profit x percent / 100; the second one is rounded before the two are compared, and the normal tax is never rounded. The working also says how much more than the normal tax it is, which many laws give back as a credit in later years.

        tax: the normal tax, not below 0
        profit: the profit on which the smallest tax is worked out; below 0 it brings no smallest tax
        percent: the smallest tax in percent of that profit, from 0 to 100
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def minimum_tax(
        self,
        tax: Number,
        profit: Number,
        percent: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def advance_tax_plan(
        self,
        tax: Number,
        parts: Dated,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much tax must be paid on each date of the year?

        Gives all parts together. The table has each date with the percentage that must be paid by then, the amount in all until then, which is rounded, and the amount to pay on that date, which is that less what was due before.

        tax: the tax of the whole year that is to be paid in parts, not below 0
        parts: each date with the percentage of the tax that must be paid in all by then, such as 2026-06-15=15 2026-09-15=45; each date is later than the one before it, and the percentages do not fall and are 100 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def advance_tax_plan(
        self,
        tax: Number,
        parts: Dated,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def tax_withheld(
        self,
        amount: Number,
        percent: Number,
        *,
        limit: Optional[Number] = ...,
        by: Optional[Literal["payment", "year"]] = ...,
        on: Optional[Literal["all", "this", "above"]] = ...,
        paid_before: Optional[Number] = ...,
        held_before: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much tax is held back from a payment?

        Gives the tax that is held back, rounded, and never more than the payment, also when rounding would make it more. Nothing is held back as long as the sum is not above the limit; at exactly the limit nothing is held back either. The sum is the payment, or with by=year the payments of the year so far and this one. Above the limit: on=all takes the percentage of the whole sum less held_before, on=this that of this payment only, and on=above that of the part of the sum above the limit less held_before. Never below 0. The working also has what is paid out.

        amount: the payment before tax, above 0
        percent: the rate in percent, from 0 to 100
        limit: up to this amount nothing is held back (default 0)
        by: what is compared with the limit (default payment)
        on: what the percentage is taken of once the sum is above the limit (default all)
        paid_before: only for by=year: what was paid in this year before this payment (default 0)
        held_before: only for by=year: the tax that was held back in this year before (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def tax_withheld(
        self,
        amount: Number,
        percent: Number,
        *,
        limit: Optional[Number] = ...,
        by: Optional[Literal["payment", "year"]] = ...,
        on: Optional[Literal["all", "this", "above"]] = ...,
        paid_before: Optional[Number] = ...,
        held_before: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def foreign_tax_credit(
        self,
        foreign_income: Number,
        foreign_tax: Number,
        income: Number,
        tax: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of the tax paid abroad counts against the tax at home?

        Gives the credit, rounded: the smaller one of the tax paid abroad and the tax at home on that income, which is tax x foreign_income / income. Rounding never makes it more than the tax paid abroad. The working also has the tax that is left to pay at home and the foreign tax that gives no credit.

        foreign_income: the income from abroad, not below 0 and not above the whole income
        foreign_tax: the tax that was paid abroad on it, not below 0
        income: the whole income, with that from abroad; above 0
        tax: the tax at home on the whole income, before the credit; not below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def foreign_tax_credit(
        self,
        foreign_income: Number,
        foreign_tax: Number,
        income: Number,
        tax: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def tax_rates_of(
        self,
        income: Number,
        slabs: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which part of my income is tax, and what is the tax on the next amount that I earn?

        Gives the average rate in percent: tax / income x 100, and 0 for an income of 0. The working also has the rate on the next amount, which is that of the slab that begins at or below the income: at exactly the start of a slab it is the rate of that slab.

        income: the income, not below 0
        slabs: the slabs from the lowest up; the first one starts at 0
        """
    @overload
    def tax_rates_of(
        self,
        income: Number,
        slabs: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def depreciation_by_table(
        self,
        cost: Number,
        percents: Numbers,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """How much value does an asset lose each year by a table of percentages?

        Gives no single value; the table of the years. Each year is cost x percentage / 100, rounded. When the percentages add up to 100, the last year takes what is left, so that nothing of the cost stays. No year ever takes more than what is left.

        cost: what the asset cost, above 0
        percents: the percentage of the cost for each year, in order; none below 0, and not more than 100 together; 100 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def depreciation_by_table(
        self,
        cost: Number,
        percents: Numbers,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def current_yield(
        self,
        coupon: Number,
        clean: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the coupon as a part of the price?

        Gives the current yield in percent.

        coupon: the coupon in percent a year
        clean: the quoted price for a face value of 100
        """
    @overload
    def current_yield(
        self,
        coupon: Number,
        clean: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bill_yield(
        self,
        price: Number,
        days_left: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does an Indian treasury bill yield at this price?

        Gives the yield in percent a year.

        price: the price for a face value of 100
        days_left: the days until the bill is paid back
        """
    @overload
    def bill_yield(
        self,
        price: Number,
        days_left: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bill_price(
        self,
        percent: Number,
        days_left: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the price of an Indian treasury bill at this yield?

        Gives the price for a face value of 100.

        percent: the yield in percent a year
        days_left: the days until the bill is paid back
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def bill_price(
        self,
        percent: Number,
        days_left: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bill_discount(
        self,
        price: Number,
        days_left: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the discount rate of a United States treasury bill at this price?

        Gives the discount rate in percent.

        price: the price for a face value of 100
        days_left: the days until the bill is paid back
        """
    @overload
    def bill_discount(
        self,
        price: Number,
        days_left: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bill_price_from_discount(
        self,
        percent: Number,
        days_left: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the price of a United States treasury bill at this discount rate?

        Gives the price for a face value of 100.

        percent: the discount rate in percent
        days_left: the days until the bill is paid back
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def bill_price_from_discount(
        self,
        percent: Number,
        days_left: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def interest_at_maturity(
        self,
        amount: Number,
        percent: Number,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much interest is paid when all of it comes at the end?

        Gives the interest: amount x percent / 100 x the part of a year, rounded. Simple interest. In Excel (ACCRINTM) the rules us, act360, act365 and euro are the bases 0, 2, 3 and 4. Basis 1 is near to actact, and the two can differ when the time touches a leap year.

        amount: the face value, above 0
        percent: the interest in percent a year, 0 or more
        from_: the day of issue
        to: the day on which the interest is counted up to, after from
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def interest_at_maturity(
        self,
        amount: Number,
        percent: Number,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def price_at_maturity(
        self,
        coupon: Number,
        percent: Number,
        issued: Date,
        settle: Date,
        maturity: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a paper worth that pays all its interest at the end?

        Gives the quoted price for a face value of 100, without accrued interest, rounded: (100 + coupon x T) / (1 + percent / 100 x L) - coupon x G. T, L and G are parts of a year by the rule, each one counted by itself: T from issued to maturity, L from settle to maturity, G from issued to settle. Simple interest, as PRICEMAT in Excel. The working has "accrued interest" (coupon x G), "with interest" and "price".

        coupon: the interest of the bond in percent a year of the face value, 0 or more
        percent: the yield in percent a year, with simple interest
        issued: the day of issue, from which interest is counted
        settle: the day on which it is paid for, on or after issued
        maturity: the day on which everything is paid back, after settle
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def price_at_maturity(
        self,
        coupon: Number,
        percent: Number,
        issued: Date,
        settle: Date,
        maturity: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def yield_at_maturity(
        self,
        coupon: Number,
        clean: Number,
        issued: Date,
        settle: Date,
        maturity: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a paper yield that pays all its interest at the end?

        Gives the yield in percent a year with simple interest: ((100 + coupon x T) / (clean + coupon x G) - 1) / L x 100. T, L and G are parts of a year by the rule, each one counted by itself: T from issued to maturity, L from settle to maturity, G from issued to settle. As YIELDMAT in Excel.

        coupon: the interest of the bond in percent a year of the face value, 0 or more
        clean: the quoted price for a face value of 100, without accrued interest
        issued: the day of issue, from which interest is counted
        settle: the day on which it is paid for, on or after issued
        maturity: the day on which everything is paid back, after settle
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        """
    @overload
    def yield_at_maturity(
        self,
        coupon: Number,
        clean: Number,
        issued: Date,
        settle: Date,
        maturity: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def odd_first_price(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        issued: Date,
        first_coupon: Date,
        percent: Number,
        *,
        round: Optional[str] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a bond worth whose first coupon period is shorter or longer than the others?

        Gives the quoted price for a face value of 100, without accrued interest. The dates of normal coupon periods are counted back from the maturity, also before first_coupon. Inside each normal period, days are counted from its first day by the day rule of the bond (30E/360, 30/360 or real days), and divided by the whole period (180 for a half-year, or its real days). A longer first period is cut into normal periods, and the parts are added. So the first coupon is coupon / coupons a year x (the periods from issued to first_coupon), and the accrued interest the same from issued to settle. All payments are discounted to settle: with g = 1 + percent / 100 / coupons a year, a payment that comes n whole periods and a part p of a period later is divided by g^(n + p), or with part_period=simple by g^n x (1 + (g - 1) x p). The bond kind indian and part_period=end give interest on interest here, because more than one payment is left. As ODDFPRICE in Excel. The working has "first coupon", "accrued interest" and "with interest".

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        issued: the day of issue, from which interest is counted; on or before settle
        first_coupon: the day of the first coupon, after settle and before the maturity; it must be a day on which a coupon is paid, counted back from the maturity
        percent: the yield in percent a year
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """
    @overload
    def odd_first_price(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        issued: Date,
        first_coupon: Date,
        percent: Number,
        *,
        round: Optional[str] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def odd_first_yield(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        issued: Date,
        first_coupon: Date,
        clean: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a bond yield whose first coupon period is shorter or longer than the others?

        Gives the yield in percent a year, compounded as often as the coupon is paid: the one at which odd_first_price, before rounding, gives this price. As ODDFYIELD in Excel.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        issued: the day of issue, from which interest is counted; on or before settle
        first_coupon: the day of the first coupon, after settle and before the maturity; it must be a day on which a coupon is paid, counted back from the maturity
        clean: the quoted price for a face value of 100, without accrued interest
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """
    @overload
    def odd_first_yield(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        issued: Date,
        first_coupon: Date,
        clean: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def odd_last_price(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        last_coupon: Date,
        percent: Number,
        *,
        round: Optional[str] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a bond worth whose last coupon period is shorter or longer than the others?

        Gives the quoted price for a face value of 100, without accrued interest. Normal coupon periods are counted on from last_coupon. Inside each of them, days are counted from its first day by the day rule of the bond, and divided by the whole period (180 for a half-year, or its real days). The parts are added. So the last payment is 100 + coupon / coupons a year x (the periods from last_coupon to maturity), and the accrued interest is the same from last_coupon to settle. With p = the periods from settle to maturity, which are the periods from last_coupon to maturity less those from last_coupon to settle, and i = percent / 100 / coupons a year, the last payment is divided by 1 + i x p, because only one payment is left. Spreadsheets do it like this (ODDLPRICE). Only with part_period=compound it is divided by (1 + i)^p. The working has "last payment", "accrued interest" and "with interest".

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        last_coupon: the day of the last normal coupon, on or before settle
        percent: the yield in percent a year
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """
    @overload
    def odd_last_price(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        last_coupon: Date,
        percent: Number,
        *,
        round: Optional[str] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def odd_last_yield(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        last_coupon: Date,
        clean: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a bond yield whose last coupon period is shorter or longer than the others?

        Gives the yield in percent a year: the one at which odd_last_price, before rounding, gives this price. With simple interest: (last payment / (clean + accrued interest) - 1) / p x coupons a year x 100, where p is the number of periods from settle to maturity. As ODDLYIELD in Excel.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        last_coupon: the day of the last normal coupon, on or before settle
        clean: the quoted price for a face value of 100, without accrued interest
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """
    @overload
    def odd_last_yield(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        last_coupon: Date,
        clean: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bill_bond_yield(
        self,
        percent: Number,
        days_left: Union[int, str],
        *,
        year_days: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a United States treasury bill yield when it is compared with a bond?

        Gives the bond-equivalent yield in percent a year. The price is P = 100 - percent x days_left / 360. Up to half a year (days_left x 2 is not more than year_days) it is (100 - P) / P x year_days / days_left x 100. For more days a bond would pay a coupon in between, so it is the i with P x (1 + i / 2) x (1 + i x (days_left / year_days - 1/2)) = 100, in percent. As TBILLEQ in Excel and as the US Treasury works it out.

        percent: the discount rate of the bill in percent, over 360 days of the face value
        days_left: the days until the bill is paid back, from 1 to year_days
        year_days: the days of the year that begins now: 365, or 366 when it has a 29 February (default 365)
        """
    @overload
    def bill_bond_yield(
        self,
        percent: Number,
        days_left: Union[int, str],
        *,
        year_days: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def received_at_maturity(
        self,
        amount: Number,
        percent: Number,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much do I get at the end for money put into a paper that is sold at a discount?

        Gives the amount at the end, rounded: amount / (1 - percent / 100 x the part of a year). The discount is a part of the amount at the end, and not of what is paid in. As RECEIVED in Excel.

        amount: what is paid for it, above 0
        percent: the discount rate in percent a year, 0 or more
        from_: the day on which it is paid for
        to: the day on which it is paid back, after from
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def received_at_maturity(
        self,
        amount: Number,
        percent: Number,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def invested_rate(
        self,
        amount: Number,
        received: Number,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which rate did I earn on a paper that was bought and held to the end?

        Gives the rate in percent a year with simple interest: (received / amount - 1) / the part of a year x 100. As INTRATE in Excel.

        amount: what was paid for it, above 0
        received: what was paid back, above 0
        from_: the day on which it was paid for
        to: the day on which it was paid back, after from
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        """
    @overload
    def invested_rate(
        self,
        amount: Number,
        received: Number,
        from_: Date,
        to: Date,
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bond_price_change(
        self,
        duration: Number,
        convexity: Number,
        points: Number,
        *,
        price: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """By how much does a bond price move when the yield moves, from duration and convexity?

        Gives the change of the price in percent: -duration x points + convexity x points x points / 200. This is near the truth for small moves only. The working has "from duration", "from convexity" (both in percent), "change" (the value), and "new price" (price x (1 + change / 100), not rounded).

        duration: the modified duration, as bond_risk gives it
        convexity: the convexity in years x years, as bond_risk gives it; 0 leaves it out
        points: by how many percentage points the yield moves: 0.5 is from 7% to 7.5%; below 0 it falls
        price: the price now, with accrued interest, above 0 (default 100)
        """
    @overload
    def bond_price_change(
        self,
        duration: Number,
        convexity: Number,
        points: Number,
        *,
        price: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def duration_of_flows(
        self,
        flows: Rows,
        percent: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """After how many years does money come back on average (duration of any payments)?

        Gives Macaulay's duration in years: the years of each payment, weighted with its worth today, which is amount / (1 + percent / 100 / m)^(m x years), where m is how often interest is added in a year, or amount x e^(-percent / 100 x years) with continuous. The table "Payments" has the columns years, amount, worth today and share in percent, and a last row total. The working has "worth today", "duration", "modified duration" (duration / (1 + percent / 100 / m), or the duration itself with continuous) and "convexity" (the average of years x (years + 1 / m), weighted in the same way, / (1 + percent / 100 / m)^2, or of years x years with continuous).

        flows: the payments; 1200 at most
        percent: the yield in percent a year
        compounding: how often interest is added in a year (default year)
        """
    @overload
    def duration_of_flows(
        self,
        flows: Rows,
        percent: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def basis_point_value(
        self,
        amount: Number,
        duration: Number,
        *,
        points: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much money do I lose when the yield rises by one basis point (0.01 points)?

        Gives the money that is lost when the yield rises by points, and won when it falls by as much: amount x duration x points / 100, rounded. The working also has "money duration" (amount x duration), which is 100 times what one percentage point costs.

        amount: what the bond or the whole holding is worth now, with accrued interest; above 0
        duration: its modified duration
        points: the move in percentage points; one basis point is 0.01 (default 0.01)
        round: how the result is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        """
    @overload
    def basis_point_value(
        self,
        amount: Number,
        duration: Number,
        *,
        points: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def portfolio_duration(
        self,
        bonds: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the duration of several bonds together?

        Gives the average of the durations, weighted with what each bond is worth. It fits when all yields move by the same points. The table "Bonds" has the columns name, amount, share (in percent), duration and part (share / 100 x duration), and a last row total. The working has "amount" (the total) and "duration"; when every bond has a convexity, also "convexity", weighted in the same way.

        bonds: the bonds; 1000 at most
        """
    @overload
    def portfolio_duration(
        self,
        bonds: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def yield_to_call(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        clean: Number,
        called: Date,
        call_price: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a bond yield when the company pays it back early (yield to call)?

        Gives the yield in percent a year, compounded as often as the coupon is paid: as bond_yield, but the bond ends on called, and then call_price is paid with the coupon of that day. part_period=end and the kind indian use simple interest when called is the next coupon day.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        clean: the quoted price for a face value of 100, without accrued interest
        called: the day on which it is paid back: a day on which a coupon is paid, counted back from the maturity, after settle; it can be the maturity
        call_price: what is paid back then for a face value of 100, without the coupon, above 0
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """
    @overload
    def yield_to_call(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        clean: Number,
        called: Date,
        call_price: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def yield_to_worst(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        clean: Number,
        calls: Rows,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the least that a bond can yield when the company may pay it back early (yield to worst)?

        Gives the lowest of all yields in percent a year: to each call, as yield_to_call, and to the maturity at 100, as bond_yield. The table "Yields" has the columns date, paid back and yield, in the order of time; the last row is the maturity.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        clean: the quoted price for a face value of 100, without accrued interest
        calls: the days on which the company may pay back early; from 1 to 200
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """
    @overload
    def yield_to_worst(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        clean: Number,
        calls: Rows,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def callable_price(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        percent: Number,
        calls: Rows,
        *,
        round: Optional[str] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What may I pay for a bond that can be paid back early, when I want this yield at least?

        Gives the highest quoted price for a face value of 100, without accrued interest, at which every ending still yields percent or more. It is the lowest of all prices at that yield: for each call, and for the maturity at 100. The table "Prices" has the columns date, paid back and price, in the order of time; the last row is the maturity. Every price is rounded.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        percent: the lowest yield that is wanted, in percent a year, compounded as often as the coupon is paid
        calls: the days on which the company may pay back early; from 1 to 200
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """
    @overload
    def callable_price(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        percent: Number,
        calls: Rows,
        *,
        round: Optional[str] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def zero_coupon(
        self,
        amount: Number,
        percent: Number,
        years: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a bond worth that pays no coupon (zero-coupon bond)?

        Gives the price, rounded: amount / (1 + percent / 100 / m)^(m x years), where m is how often interest is added in a year; amount x e^(-percent / 100 x years) with continuous. The working also has "gain until the end" (amount - price) and "modified duration" (years / (1 + percent / 100 / m), or the years with continuous).

        amount: the face value, which is paid back at the end; above 0
        percent: the yield in percent a year
        years: the years until it is paid back, such as 7.5; above 0 and 100 at most
        compounding: how often interest is added in a year (default half-year)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def zero_coupon(
        self,
        amount: Number,
        percent: Number,
        years: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def amortising_bond(
        self,
        parts: Numbers,
        coupon: Number,
        percent: Number,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a bond worth that is paid back in parts?

        Gives the price of the whole bond on a coupon day, rounded. The face value is the sum of parts. Each payment is the part and the interest on what was still owed: owed x coupon / 100 / m, where m is how many coupons a year has. It is divided by (1 + percent / 100 / m)^number. Only the price is rounded. The table "Payments" has the columns number, owed (before the payment), interest, part, payment and worth today. The working has "price" and "average life" in years: each part weighted with its years, number / m.

        parts: the part of the face value that is paid back with each coupon, in order, 0 or more, such as 0 0 50 50; from 1 to 600 of them, and the last one above 0
        coupon: the interest of the bond in percent a year of the face value, 0 or more
        percent: the yield in percent a year, compounded as often as the coupon is paid
        every: how often the coupon is paid; the yield is compounded as often (default half-year)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def amortising_bond(
        self,
        parts: Numbers,
        coupon: Number,
        percent: Number,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def floating_note(
        self,
        reference: Number,
        margin: Number,
        wanted_margin: Number,
        count: Union[int, str],
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        next_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a floating-rate note worth?

        Gives the price for a face value of 100 on a coupon day, rounded. The reference rate is taken to stay as it is: every coupon is (reference + margin) / m and every payment is divided by (1 + (reference + wanted_margin) / 100 / m)^number, where m is how many coupons a year has. When next_percent is given, the next coupon is next_percent / m instead. So at margin = wanted_margin the price is 100. The working has "coupon", "rate per period" and "price".

        reference: the reference rate now in percent a year, such as a three-month rate
        margin: what the note pays on top of it, in percentage points
        wanted_margin: what the market wants on top of it for such a borrower, in percentage points
        count: how many coupons are still to come, from 1 to 1200; today is a coupon day, and its coupon is paid already
        every: how often the coupon is paid; the yield is compounded as often (default half-year)
        next_percent: the rate of the next coupon in percent a year, when it was fixed already
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def floating_note(
        self,
        reference: Number,
        margin: Number,
        wanted_margin: Number,
        count: Union[int, str],
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        next_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def inflation_bond(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        percent: Number,
        index_begin: Number,
        index_now: Number,
        *,
        round: Optional[str] = ...,
        ratio_round: Optional[str] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do I pay for a bond that is linked to prices (inflation-linked bond)?

        Gives what the buyer pays for a first face value of 100, with accrued interest, rounded: (real price + accrued interest) x index ratio. The real price is that of bond_price at the real yield, without rounding. The index ratio is index_now / index_begin, rounded by ratio_round. The working has "index ratio", "real price", "accrued interest" (real), "quoted price with inflation" (real price x index ratio), "face value now" (100 x index ratio) and "next coupon now" (coupon / coupons a year x index ratio, at the index of today). Many of these bonds pay back at least 100 when prices have fallen; that right is not in the price.

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        percent: the real yield in percent a year, before inflation
        index_begin: the price index of the bond at its start, above 0
        index_now: the same index on the day settle, above 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        ratio_round: how the index ratio is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none; the US Treasury rounds to 5 (default none)
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """
    @overload
    def inflation_bond(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        percent: Number,
        index_begin: Number,
        index_now: Number,
        *,
        round: Optional[str] = ...,
        ratio_round: Optional[str] = ...,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def perpetual_bond(
        self,
        amount: Number,
        coupon: Number,
        percent: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a bond worth that is never paid back (perpetual bond)?

        Gives the price on a coupon day, rounded: amount x coupon / percent. The coupon and the yield are for the same periods, so how often it pays does not change the price. The working also has "interest a year" (amount x coupon / 100) and "modified duration" (100 / percent).

        amount: the face value, which is paid back at the end; above 0
        coupon: the interest of the bond in percent a year of the face value, 0 or more
        percent: the yield in percent a year, compounded as often as the coupon is paid; above 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def perpetual_bond(
        self,
        amount: Number,
        coupon: Number,
        percent: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def preference_share(
        self,
        amount: Number,
        dividend_percent: Number,
        percent: Number,
        *,
        years: Optional[Union[int, str]] = ...,
        paid_back: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a preference share worth?

        Gives the worth today of its dividends, and of what is paid back, rounded. With D = amount x dividend_percent / 100, paid at the end of every year, and i = percent / 100: without years it is D / i. With years it is D x (1 - (1 + i)^-years) / i + paid_back / (1 + i)^years. The next dividend comes in a year.

        amount: the face value of one share, above 0
        dividend_percent: the dividend in percent a year of the face value, 0 or more
        percent: the return that is wanted, in percent a year; above 0
        years: after how many years it is paid back, from 1 to 200; leave it out when it never is
        paid_back: what is paid back then; without it the face value. Only with years
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def preference_share(
        self,
        amount: Number,
        dividend_percent: Number,
        percent: Number,
        *,
        years: Optional[Union[int, str]] = ...,
        paid_back: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bond_book_value(
        self,
        amount: Number,
        coupon: Number,
        percent: Number,
        count: Union[int, str],
        after: Union[int, str],
        *,
        way: Optional[Literal["effective", "straight"]] = ...,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """At what value does a bond stand in the books over time?

        Gives the book value after the coupon number after. The first book value is the price at percent, rounded: the coupons and amount, each divided by (1 + percent / 100 / m)^number, where m is how many coupons a year has. The coupon amount x coupon / 100 / m is rounded too. effective: the interest of each period is the book value x percent / 100 / m, rounded, and the book value changes by interest - coupon. straight: the book value changes by the same sum each time, (amount - first book value) / count, rounded, and the interest is the coupon + that sum. In the last period the book value becomes amount exactly, and the interest takes the rest. The table "Book value" has the columns number, before, interest, coupon, change and after. The working has "first book value", "coupon" and "book value".

        amount: the face value, which is paid back at the end; above 0
        coupon: the interest of the bond in percent a year of the face value, 0 or more
        percent: the yield at which it was sold or bought, in percent a year, compounded as often as the coupon is paid
        count: how many coupons it pays, from 1 to 600
        after: after how many coupons the value is asked for; 0 is the start
        way: how the difference to the face value is spread (default effective)
        every: how often the coupon is paid; the yield is compounded as often (default half-year)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def bond_book_value(
        self,
        amount: Number,
        coupon: Number,
        percent: Number,
        count: Union[int, str],
        after: Union[int, str],
        *,
        way: Optional[Literal["effective", "straight"]] = ...,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bond_return_sources(
        self,
        price: Number,
        coupon: Number,
        reinvest_percent: Number,
        sold: Number,
        count: Union[int, str],
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Where does the return of a bond come from: coupons, interest on them, or its price?

        Gives the whole gain in money for a face value of 100, rounded. Bought and sold on coupon days. coupons: count x coupon / m, where m is how many coupons a year has. interest on coupons: what the coupons have grown to on the last day, each one put away at reinvest_percent / 100 / m a period, less the coupons. price: sold - price. Each one is rounded, and the gain is their sum. The table "Sources" has the rows coupons, interest on coupons, price and total, with the columns source, money and share (in percent of the gain; empty when the gain is not above 0).

        price: what was paid for a face value of 100, above 0
        coupon: the interest of the bond in percent a year of the face value, 0 or more
        reinvest_percent: the rate at which the coupons are put away, in percent a year, with interest added as often as the coupon is paid
        sold: the price at the end, or 100 when it is held until it is paid back
        count: how many coupons are received, from 1 to 1200; the last one on the day of the sale
        every: how often the coupon is paid; the yield is compounded as often (default half-year)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def bond_return_sources(
        self,
        price: Number,
        coupon: Number,
        reinvest_percent: Number,
        sold: Number,
        count: Union[int, str],
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bond_holding_return(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        clean: Number,
        sold_on: Date,
        sold_clean: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did I earn on a bond that I held for a while?

        Gives the return for the whole time in percent: (sold_clean + accrued interest then + coupons in between) / (clean + accrued interest at the start) x 100 - 100. settle is the day of the purchase. The coupons after settle up to sold_on count, that of sold_on too, and no interest on them. Accrued interest is counted as accrued_interest does it, and it is 0 on a coupon day. When sold_on is the maturity, sold_clean is what is paid back for 100. The working has "paid", "coupons", "received", "return" and "return a year" (return x 365 / real days, without interest on interest).

        bond: which kind of bond
        maturity: the day on which the bond is paid back
        coupon: the interest of the bond in percent a year of a face value of 100
        settle: the day on which the bond is paid for and changes hands
        clean: the quoted price for a face value of 100, without accrued interest
        sold_on: the day on which it was sold, after settle and not after the maturity
        sold_clean: the quoted price then, without accrued interest
        day: what every month means when the first date is at the end of its month (default same)
        accrued: how the accrued interest is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default none)
        part_period: only for treasury and own: how a part of a coupon period is discounted
        every: only for own: how often the coupon is paid
        days: only for own: how days in a coupon period are counted
        """
    @overload
    def bond_holding_return(
        self,
        bond: Literal["indian", "treasury", "own"],
        maturity: Date,
        coupon: Number,
        settle: Date,
        clean: Number,
        sold_on: Date,
        sold_clean: Number,
        *,
        day: Optional[Literal["same", "last"]] = ...,
        accrued: Optional[str] = ...,
        part_period: Optional[Literal["compound", "end", "simple"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        days: Optional[Literal["euro", "bond", "actual"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bond_total_return(
        self,
        price: Number,
        coupon: Number,
        reinvest_percent: Number,
        sold: Number,
        count: Union[int, str],
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a bond earn a year when the coupons are put away at another rate (total return)?

        Gives the return in percent a year, compounded as often as the coupon is paid: ((money at the end / price)^(1 / count) - 1) x m x 100, where m is how many coupons a year has. The money at the end is sold and all coupons, each one grown at reinvest_percent / 100 / m a period from its day to the last day. Bought and sold on coupon days. The working has "coupons at the end", "money at the end", "return" and "once a year" (the same return compounded once a year).

        price: what was paid for a face value of 100, above 0
        coupon: the interest of the bond in percent a year of the face value, 0 or more
        reinvest_percent: the rate at which the coupons are put away, in percent a year, with interest added as often as the coupon is paid
        sold: the price at the end, or 100 when it is held until it is paid back; 0 or more
        count: how many coupons are received, from 1 to 1200; the last one on the day of the sale
        every: how often the coupon is paid; the yield is compounded as often (default half-year)
        """
    @overload
    def bond_total_return(
        self,
        price: Number,
        coupon: Number,
        reinvest_percent: Number,
        sold: Number,
        count: Union[int, str],
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def convertible_bond(
        self,
        amount: Number,
        coupon: Number,
        percent: Number,
        count: Union[int, str],
        shares: Number,
        share_price: Number,
        price: Number,
        *,
        dividend: Optional[Number] = ...,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a bond worth at least that can be changed into shares (convertible bond)?

        Gives the larger one of two values, on a coupon day: the bond value (coupons and amount, discounted with (1 + percent / 100 / m)^number, where m is how many coupons a year has) and the conversion value (shares x share_price). Both are rounded. The right to wait and choose later is worth more on top; no option model is in this number. The working has "bond value", "conversion value", "least value", "conversion price" (amount / shares), "price paid for a share" (price / shares), "premium over conversion value" and "premium over bond value" (both (price - value) / value, in percent). With a dividend, and when it is less than the coupon, also "years to earn the premium back": (price - conversion value) / (amount x coupon / 100 - shares x dividend).

        amount: the face value, which is paid back at the end; above 0
        coupon: the interest of the bond in percent a year of the face value, 0 or more
        percent: the yield of a bond of the same kind that cannot be changed into shares, in percent a year, compounded as often as the coupon is paid
        count: how many coupons are still to come, from 1 to 1200; today is a coupon day, and its coupon is paid already
        shares: how many shares one bond becomes, above 0
        share_price: the price of one share now, above 0
        price: the price of the convertible bond now, for its face value amount, above 0
        dividend: the dividend of one share in a year, 0 or more
        every: how often the coupon is paid; the yield is compounded as often (default half-year)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def convertible_bond(
        self,
        amount: Number,
        coupon: Number,
        percent: Number,
        count: Union[int, str],
        shares: Number,
        share_price: Number,
        price: Number,
        *,
        dividend: Optional[Number] = ...,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def refunding(
        self,
        amount: Number,
        old_percent: Number,
        new_percent: Number,
        years: Union[int, str],
        *,
        premium_percent: Optional[Number] = ...,
        new_costs: Optional[Number] = ...,
        old_costs: Optional[Number] = ...,
        tax_percent: Optional[Number] = ...,
        overlap_months: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is it worth it to call back our bond and to borrow again at a lower rate (refunding)?

        Gives what the company gains today, rounded; above 0 it is worth it. With t = tax_percent / 100. Paid now: amount x premium_percent / 100 x (1 - t), new_costs, and the interest of both bonds for the months in which both run, amount x old_percent / 1200 x overlap_months x (1 - t); less the tax saved on old costs, old_costs x t, which can be taken off at once. Saved each year for years: amount x (old_percent - new_percent) / 100 x (1 - t), and the tax on new_costs / years, less the tax on old_costs / years, which is lost. The yearly saving comes at the end of each year and is discounted with new_percent x (1 - t), the cost of the new bond after tax. Both bonds have the same amount and end on the same day. The working has "paid now", "saved each year", "worth of the savings" and "gain". Nothing but the gain is rounded.

        amount: the face value of the old bond, and of the new one; above 0
        old_percent: the coupon of the old bond in percent a year
        new_percent: the coupon of the new bond in percent a year, above 0
        years: the years that are left, from 1 to 100
        premium_percent: what is paid on top when the old bond is called, in percent of amount (default 0)
        new_costs: what the new bond costs to sell, 0 or more; the tax takes it off in equal parts over the years (default 0)
        old_costs: the costs of the old bond that the tax has not taken off yet, 0 or more (default 0)
        tax_percent: the income tax of the company in percent, from 0 to below 100 (default 0)
        overlap_months: for how many months both bonds run, 0 or more (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def refunding(
        self,
        amount: Number,
        old_percent: Number,
        new_percent: Number,
        years: Union[int, str],
        *,
        premium_percent: Optional[Number] = ...,
        new_costs: Optional[Number] = ...,
        old_costs: Optional[Number] = ...,
        tax_percent: Optional[Number] = ...,
        overlap_months: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def effective_duration(
        self,
        price: Number,
        price_down: Number,
        price_up: Number,
        points: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How strongly does a price move when the payments themselves can change (effective duration)?

        Gives the effective duration: (price_down - price_up) / (2 x price x points / 100). The three prices come from a model that knows how the payments change, such as calls. The working also has "effective convexity": (price_down + price_up - 2 x price) / (price x (points / 100)^2).

        price: the price now, with accrued interest, above 0
        price_down: the price when all rates are lower by points, above 0
        price_up: the price when all rates are higher by points, above 0
        points: the move in percentage points, above 0, such as 0.5
        """
    @overload
    def effective_duration(
        self,
        price: Number,
        price_down: Number,
        price_up: Number,
        points: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def key_rate_duration(
        self,
        flows: Rows,
        curve: Rows,
        *,
        points: Optional[Number] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How strongly does a price move when only one point of the rate curve moves (key rates)?

        Gives the sum of all key rate durations, which is close to the effective duration for a move of the whole curve. For each point of the curve its rate alone is moved down and up by points, all payments are valued again as price_on_curve does it, and its key rate duration is (price when down - price when up) / (2 x price x points / 100). Rates between the points move with their neighbours, as the input between says. The table "Key rates" has the columns years, percent, price when down, price when up and duration, and a last row total. Prices are not rounded.

        flows: the payments; 1200 at most
        curve: the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
        points: the move in percentage points, above 0 (default 0.01)
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        """
    @overload
    def key_rate_duration(
        self,
        flows: Rows,
        curve: Rows,
        *,
        points: Optional[Number] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rate_curve(
        self,
        quotes: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which rates for every length of time are hidden in market prices (spot rates, bootstrapping)?

        Gives the spot rate of the last quote in percent. The quotes are worked through in the order of their years, and each one gives the spot rate at its years that makes its price right with the rates before it. deposit: simple interest, factor = price / (100 x (1 + percent / 100 x years)). spot: a rate that is known already, in the same compounding. bond: pays percent / m with every coupon and 100 at the end, where m is how many coupons a year has, and its price is the sum of all payments x their factors; coupons between the last known point and the end of the bond use the curve that goes to the new point. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Curve" has the columns years, factor, spot, forward and par. forward is the rate from the point before (or from today) to this one, in the same compounding: with n = how often interest is added, ((factor before / factor)^(1 / (n x years between)) - 1) x n x 100. par is the coupon at which a bond of these years costs 100, as par_rate gives it; it is empty when the years are no whole number of coupons. Nothing is rounded.

        quotes: the market, from 1 to 100 quotes, each with other years
        every: how often interest is paid (default half-year)
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        """
    @overload
    def rate_curve(
        self,
        quotes: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def forward_rate(
        self,
        curve: Rows,
        years_from: Number,
        years_to: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which rate for a later time is hidden in the rates of today (forward rate)?

        Gives the forward rate in percent a year from after years_from to after years_to, in the same compounding as the curve: with n = how often interest is added, ((factor at years_from / factor at years_to)^(1 / (n x (years_to - years_from))) - 1) x n x 100, or ln(factor at years_from / factor at years_to) / (years_to - years_from) x 100 with continuous. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The working also has the two spot rates and the two factors.

        curve: the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
        years_from: when the later loan starts, 0 or more
        years_to: when it ends, after years_from and 100 at most
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        """
    @overload
    def forward_rate(
        self,
        curve: Rows,
        years_from: Number,
        years_to: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def par_rate(
        self,
        curve: Rows,
        years: Number,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which coupon must a new bond pay so that it costs exactly 100 (par rate)?

        Gives the coupon in percent a year: m x (1 - last factor) / (the sum of the factors at all coupons) x 100, where m is how many coupons a year has. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous.

        curve: the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
        years: the years of the bond; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years
        every: how often interest is paid (default half-year)
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        """
    @overload
    def par_rate(
        self,
        curve: Rows,
        years: Number,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def price_on_curve(
        self,
        flows: Rows,
        curve: Rows,
        *,
        spread: Optional[Number] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are payments worth today when each time has its own rate?

        Gives the worth today, rounded: the sum of amount x factor. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous; the rate is that of the curve at t, with spread added. The table "Payments" has the columns years, amount, rate (with the spread), factor and worth today.

        flows: the payments; 1200 at most
        curve: the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
        spread: percentage points on top of every rate, for the risk of the borrower (default 0)
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def price_on_curve(
        self,
        flows: Rows,
        curve: Rows,
        *,
        spread: Optional[Number] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def curve_rate(
        self,
        curve: Rows,
        years: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the rate between two points of a rate curve?

        Gives the spot rate at years in percent a year. With between=rates it lies on a straight line between the two points next to it. With between=factors the logarithm of the discount factor lies on a straight line, and the rate follows from it. Before the first point and after the last one the rate is that of the nearest point. The working also has "factor", the discount factor. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous.

        curve: the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
        years: the time that is asked for, above 0 and 100 at most
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        """
    @overload
    def curve_rate(
        self,
        curve: Rows,
        years: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def curve_spread(
        self,
        flows: Rows,
        price: Number,
        curve: Rows,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """By how much does a bond yield more than a curve of safe rates (spread over the curve)?

        Gives the spread in percentage points that must be added to every rate of the curve so that the payments are worth price: the one at which price_on_curve, before rounding, gives this price. No payment may be below 0, so there is only one. It is searched between -50 and 1000 points.

        flows: the payments, none below 0, and one after today; 1200 at most
        price: what the payments cost today, with accrued interest; above 0
        curve: the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        """
    @overload
    def curve_spread(
        self,
        flows: Rows,
        price: Number,
        curve: Rows,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def interest_swap(
        self,
        amount: Number,
        percent: Number,
        side: Literal["pays_fixed", "gets_fixed"],
        years: Number,
        curve: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        float_percent: Optional[Number] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is an interest rate swap worth, and which fixed rate would be fair?

        Gives what the swap is worth today for the one who asks, rounded, on a day of payment: the fixed side less the floating side for side=gets_fixed, and the other way round for pays_fixed. Both sides pay on the same days. Fixed: amount x percent / 100 / m; floating: amount x the forward rate / 100 / m, or float_percent for the next payment when it is given. The forward rate of a period is (factor at its start / factor at its end - 1) x m x 100, where m is how many payments a year has. The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Payments" has the columns years, factor, fixed, forward (in percent), floating and worth (the worth today of this payment to the one who asks). The working has "fixed side", "floating side", "worth" and "fair rate": the fixed rate in percent at which the swap is worth 0. Only the worth is rounded.

        amount: the loan that the swap is for; it is never paid itself, above 0
        percent: the fixed rate in percent a year
        side: what the one who asks does
        years: the years that are left; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years
        curve: the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
        every: how often interest is paid (default half-year)
        float_percent: the floating rate of the next payment in percent a year, when it was fixed already
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def interest_swap(
        self,
        amount: Number,
        percent: Number,
        side: Literal["pays_fixed", "gets_fixed"],
        years: Number,
        curve: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        float_percent: Optional[Number] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def forward_rate_agreement(
        self,
        amount: Number,
        percent: Number,
        market_percent: Number,
        days: Union[int, str],
        side: Literal["buyer", "seller"],
        *,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is paid for a forward rate agreement (FRA) when its day comes?

        Gives what the one who asks gets, rounded; below 0 it is paid. It is paid at the start of the time, so it is discounted: amount x (market_percent - percent) / 100 x days / year_days / (1 + market_percent / 100 x days / year_days) for side=buyer, and the same with the other sign for seller. The working also has "difference at the end", the same before it is discounted.

        amount: the loan that it is for, above 0
        percent: the agreed rate in percent a year
        market_percent: the reference rate on the day on which it is fixed, in percent a year
        days: the days of the loan, from 1 to 3660
        side: what the one who asks is
        year_days: the days of a year: 360 or 365 (default 360)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def forward_rate_agreement(
        self,
        amount: Number,
        percent: Number,
        market_percent: Number,
        days: Union[int, str],
        side: Literal["buyer", "seller"],
        *,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rate_cap(
        self,
        amount: Number,
        strike: Number,
        volatility: Number,
        years: Number,
        curve: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does it cost to make sure that the rate of a loan never goes above a limit (cap)?

        Gives the price of the cap today. Every period but the first one has an option of its own; the rate of the first period is known today, so nothing is paid for it. The forward rate of a period is (factor at its start / factor at its end - 1) x m x 100, where m is how many payments a year has. With F the forward rate and K the strike as parts of 1, s = volatility / 100 and T the years until the period starts: d1 = (ln(F / K) + s^2 x T / 2) / (s x T^(1/2)) and d2 = d1 - s x T^(1/2). It is paid at the end of the period. This is Black's model, and every forward rate must be above 0. Each option is rounded, and the value is their sum. One option (caplet) is worth amount / m x factor at the end of the period x (F x N(d1) - K x N(d2)). The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Periods" has the columns from (years), to, forward (in percent), factor and price.

        amount: the loan, above 0
        strike: the agreed rate in percent a year, above 0
        volatility: how strongly the forward rates move, in percent a year, above 0; the same one for all periods
        years: how long it lasts; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years
        curve: the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
        every: how often interest is paid (default half-year)
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def rate_cap(
        self,
        amount: Number,
        strike: Number,
        volatility: Number,
        years: Number,
        curve: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rate_floor(
        self,
        amount: Number,
        strike: Number,
        volatility: Number,
        years: Number,
        curve: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does it cost to make sure that a rate never goes below a limit (floor)?

        Gives the price of the floor today. Every period but the first one has an option of its own; the rate of the first period is known today, so nothing is paid for it. The forward rate of a period is (factor at its start / factor at its end - 1) x m x 100, where m is how many payments a year has. With F the forward rate and K the strike as parts of 1, s = volatility / 100 and T the years until the period starts: d1 = (ln(F / K) + s^2 x T / 2) / (s x T^(1/2)) and d2 = d1 - s x T^(1/2). It is paid at the end of the period. This is Black's model, and every forward rate must be above 0. Each option is rounded, and the value is their sum. One option (floorlet) is worth amount / m x factor at the end of the period x (K x N(-d2) - F x N(-d1)). The discount factor after t years is 1 / (1 + rate / 100 / n)^(n x t), where n is how often interest is added in a year, or e^(-rate / 100 x t) with continuous. The table "Periods" has the columns from (years), to, forward (in percent), factor and price.

        amount: the loan, above 0
        strike: the agreed rate in percent a year, above 0
        volatility: how strongly the forward rates move, in percent a year, above 0; the same one for all periods
        years: how long it lasts; above 0, 100 at most, and a whole number of payments, such as 2.5 with half-years
        curve: the spot rates: what money earns that is lent today and paid back once, at the end; from 1 to 200 points. Before the first point and after the last one the rate is that of the nearest point
        every: how often interest is paid (default half-year)
        compounding: how often interest is added in a year (default year)
        between: how the curve goes between two points (default rates)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def rate_floor(
        self,
        amount: Number,
        strike: Number,
        volatility: Number,
        years: Number,
        curve: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        between: Optional[Literal["rates", "factors"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rate_futures_hedge(
        self,
        amount: Number,
        months: Number,
        side: Literal["borrow", "lend"],
        *,
        contract_amount: Optional[Number] = ...,
        contract_months: Optional[Number] = ...,
        price_now: Optional[Number] = ...,
        price_then: Optional[Number] = ...,
        percent_then: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many interest rate futures protect a loan, and which rate do I end up with?

        Gives the number of contracts: amount / contract_amount x months / contract_months, rounded by round. A borrower sells them, a lender buys them. When price_then and percent_then are given, the working also has "interest" (amount x percent_then / 100 x months / 12), "gain on futures" (contracts x contract_amount x (price_now - price_then) / 100 x contract_months / 12 for a borrower; for a lender price_then - price_now) and "rate in the end": for a borrower (interest - gain) and for a lender (interest + gain), divided by amount x months / 12, in percent a year. Prices are 100 less the rate.

        amount: the loan, or the money to be lent, above 0
        months: for how many months, above 0
        side: what the one who asks does
        contract_amount: the amount of one contract, above 0 (default 1000000)
        contract_months: the months of one contract, above 0 (default 3)
        price_now: the price of the futures now, such as 93.5; needed with price_then
        price_then: their price when the loan starts and the futures are closed
        percent_then: the rate in percent a year at which the loan is really made then
        round: how the number of contracts is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 0)
        """
    @overload
    def rate_futures_hedge(
        self,
        amount: Number,
        months: Number,
        side: Literal["borrow", "lend"],
        *,
        contract_amount: Optional[Number] = ...,
        contract_months: Optional[Number] = ...,
        price_now: Optional[Number] = ...,
        price_then: Optional[Number] = ...,
        percent_then: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cash_matching(
        self,
        debts: Numbers,
        bonds: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which bonds do I buy so that they pay exactly what I owe, year after year (cash matching)?

        Gives what the bonds cost together, rounded. It is worked out from the last debt back to the first one: in each period, what is owed less the coupons of the later bonds is paid by the bond that ends then, and its face value is that need / (1 + coupon / 100 / m), where m is how many periods a year has. Any face value can be bought. A bond whose end nobody needs is not bought. When the coupons of later bonds are more than what is owed, the rest is left over; it is shown, and not used for later debts. It is refused when a period needs money and no bond ends then. The table "Bonds" has the columns name, ends after, face value and cost, in the order of bonds, and a last row total. The table "Periods" has the columns period, owed, paid by bonds and left over. Only the cost of each bond is rounded, and the total is their sum.

        debts: what must be paid at the end of each period, in order, 0 or more; from 1 to 200, and the last one above 0
        bonds: the bonds that can be bought; not two that end in the same period
        every: how long a period is; the coupons are paid at the end of each (default year)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def cash_matching(
        self,
        debts: Numbers,
        bonds: Rows,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def immunise(
        self,
        assets: Rows,
        debts: Rows,
        percent: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is my money protected when rates move (immunisation)?

        Gives what the assets are worth today, not rounded. Every amount is divided by (1 + percent / 100 / n)^(n x years), where n is how often interest is added in a year, or multiplied with e^(-percent / 100 x years) with continuous. When no asset has an amount, there must be exactly two of them, and then both amounts are worked out so that worth and duration fit those of the debts; an amount below 0 is refused. The table "Sides" has the rows assets and debts, with the columns side, worth today, duration (Macaulay's, in years) and convexity (the average of years x years, weighted with the worth). The table "Assets" has the columns years, amount and worth today. The table "Tests" has the columns test and answer (yes or no), with the rows: "worth fits", "duration fits" (worth x duration of both sides), both yes when they differ by less than a millionth of the debts' number; "convexity is larger" (that of the assets, by more than a millionth); "Redington" (all three: protected against small moves); "full" (protected against a move of any size that is the same for all years: worth and duration fit, and all debts come on one day).

        assets: the money that comes in; 1200 at most
        debts: what must be paid; 1200 at most
        percent: the rate in percent a year, the same for all years
        compounding: how often interest is added in a year (default year)
        """
    @overload
    def immunise(
        self,
        assets: Rows,
        debts: Rows,
        percent: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def maturity_gap(
        self,
        times: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much more money than debts gets a new rate or comes due in each stretch of time (gap)?

        Gives the gap of all stretches together: all assets less all debts. The table "Gaps" has the columns time, assets, debts, gap (assets - debts), gap so far (this gap and all before it), and ratio (assets / debts, empty when there are no debts), and a last row total, where gap so far is empty. The working has "assets", "debts", "gap", and "lowest gap so far" and "highest gap so far". These are sums only, and nothing is rounded.

        times: the stretches of time in order, from 1 to 200
        """
    @overload
    def maturity_gap(
        self,
        times: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rate_shock(
        self,
        lines: Rows,
        points: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a sudden move of rates do to my yearly income and to what I own?

        Gives the change of what is owned (assets less debts), rounded. Each line changes its worth by -amount x duration x points / 100 + amount x convexity x points x points / 20000, and the income of the next 12 months by amount x points / 100 x (12 - reset_months) / 12 when it gets a new rate after reset_months, and by 0 when that is 12 or more or is left out. Debts count with the other sign. The table "Lines" has the columns name, kind, amount, change of income and change of worth, and a last row total, where the amount is assets less debts. Each cell is rounded, and the totals are their sums. The working has "change of income" and "change of worth", and when assets less debts is above 0 also "change of worth in percent" of it.

        lines: the assets and debts, from 1 to 1000
        points: the move of all rates in percentage points, such as 2 or -2
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def rate_shock(
        self,
        lines: Rows,
        points: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def straight_line(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        *,
        days: Optional[Union[int, str]] = ...,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """How much value does an asset lose each year, in equal parts?

        Gives no single value; the table of the years.

        cost: what the asset cost
        residual: what it is still worth at the end of its life
        life: its life in years
        days: in a short first year, the days for which the asset was there
        year_days: the days of that year (default 365)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def straight_line(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        *,
        days: Optional[Union[int, str]] = ...,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rate_from_life(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which yearly percentage writes an asset down to its residual value?

        Gives the percentage for written_down.

        cost: what the asset cost
        residual: what it is still worth at the end of its life
        life: its life in years
        """
    @overload
    def rate_from_life(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def account_list(
        self,
        accounts: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which accounts do I have, and on which side does each of them grow?

        Gives the number of accounts. The table "chart of accounts" has them in the order assets, liabilities, equity, income, expenses, and inside a kind as they were given. Each one has a number (assets from 1001, liabilities from 2001, equity from 3001, income from 4001, expenses from 5001), its kind, the side on which it grows (debit for assets and expenses, credit for the others), and the statement in which it ends (balance sheet, or profit and loss).

        accounts: the accounts, 900 of a kind at most
        """
    @overload
    def account_list(
        self,
        accounts: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def journal_entry(
        self,
        entries: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Does my journal entry balance, and if not, by how much?

        Gives how far the entries are from balancing: for each entry the debits less the credits, without its sign, and all of these together. It is 0 when every entry balances. The table "entries" has one row for each entry with the columns entry, debit, credit and difference, which is debit less credit. For an entry that does not balance the working says what could be the reason: a row that is missing, a row on the wrong side (the difference is twice its amount), or two digits that changed places (the difference can be divided by 9).

        entries: the rows of one entry or of several ones; 5000 at most
        """
    @overload
    def journal_entry(
        self,
        entries: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def ledger(
        self,
        accounts: Rows,
        entries: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is on each account after all entries, and do the books balance?

        Gives the total of the debits in the trial balance at the end, which is the same as the total of its credits. There is one table for each account, called "account NAME", with its opening balance, its entries in the order of their dates, and the running balance; the balance is counted on the side on which the account grows, so a balance below 0 stands on the unusual side. The table "trial balance" has all accounts in the order in which they were given, each with its balance in the column debit or credit, and a row total. The working has the profit so far (income less expenses), and checks that assets = liabilities + equity + profit. An entry that does not balance is refused, and so are opening balances that do not.

        accounts: the accounts with their opening balances; 500 at most
        entries: the entries, in any order; 5000 rows at most. Each account must be in the list of accounts
        """
    @overload
    def ledger(
        self,
        accounts: Rows,
        entries: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def trial_balance(
        self,
        accounts: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do the balances of all my accounts agree?

        Gives the total of the debits less the total of the credits. 0 means that they agree. An account with both a debit and a credit is netted first, so totals can be given as well as balances. The table "trial balance" has each account with its balance in the column debit or credit, and a row total. When they do not agree, the working has the numbers to look for: the difference itself (an amount booked on one side only), half of it (an amount booked on the wrong side), and whether it can be divided by 9 (two digits that changed places).

        accounts: the accounts with their balances; 500 at most
        """
    @overload
    def trial_balance(
        self,
        accounts: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def day_book(
        self,
        documents: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What goes into the sales book, the purchase book and the other registers, and what is posted from them?

        Gives all money that is posted, which is the total of the debits and the same as the total of the credits. There is a table for each register that has rows: "sales", "purchases", "sales returns", "purchase returns", "receipts" and "payments", with the columns date, party, amount, tax and total, in the order of the dates, and a row total. The table "posting" has the totals with the accounts they go to: sales: debit Customers, credit Sales and Tax on sales. Purchases: debit Purchases and Tax on purchases, credit Suppliers. Returns are the other way round, on Sales returns and Purchase returns, with their tax. Receipts: debit Bank, credit Customers. Payments: debit Suppliers, credit Bank.

        documents: the documents, in any order; 5000 at most
        """
    @overload
    def day_book(
        self,
        documents: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def running_balance(
        self,
        opening: Number,
        lines: Rows,
        *,
        side: Optional[Literal["debit", "credit"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What was the balance of an account after each entry?

        Gives the balance at the end. The table "balance" has each row in the order of the dates (rows of one date stay in the order in which they were given) with the balance after it. The working also has the highest and the lowest balance, with the opening one among them.

        opening: the balance at the start; below 0 when it is on the other side
        lines: the entries of this account, in any order; 5000 at most
        side: what makes the balance larger (default debit)
        """
    @overload
    def running_balance(
        self,
        opening: Number,
        lines: Rows,
        *,
        side: Optional[Literal["debit", "credit"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def average_balance(
        self,
        opening: Number,
        changes: Dated,
        from_: Date,
        to: Date,
        *,
        by: Optional[Literal["days", "month_ends", "ends"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What was the average balance of an account?

        Gives the average balance, rounded. days: the balance at the end of each day from the first to the last day, both counted, added up and divided by the number of days. month_ends: the average of the balances at the end of each month of the calendar that ends in this time, and of the last day when no month ends on it. ends: (the balance before the first day + the balance at the end of the last day) / 2. A change counts from the end of its own day on. The time can be 100 years at most. The table "balances" has each balance with the days that it lasted.

        opening: the balance before the first day
        changes: what came in, and what went out with a minus, with the date; in any order, each date from the first to the last day; 5000 at most
        from_: the first day
        to: the last day; it counts
        by: which balances are averaged (default days)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def average_balance(
        self,
        opening: Number,
        changes: Dated,
        from_: Date,
        to: Date,
        *,
        by: Optional[Literal["days", "month_ends", "ends"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def opening_balance(
        self,
        accounts: Rows,
        *,
        into: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which opening balances do I book, and which amount makes them balance?

        Gives what the account into gets so that debits and credits agree: debits less credits of everything else. Above 0 it is a credit, such as the owner's capital; below 0 it is a debit. Rows with the same account are parts of one balance and are added up, such as the open bills of one customer. Accounts of 0 are left out of the table. The table "opening entry" has each account with its balance on one side, then the account into, and a row total.

        accounts: the assets, liabilities and equity on the first day, in one or more parts; 5000 rows at most. Income and expenses start at 0 and are refused
        into: the account that takes the difference; refused when it is in the list of accounts (default Capital)
        """
    @overload
    def opening_balance(
        self,
        accounts: Rows,
        *,
        into: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def petty_cash(
        self,
        float: Number,
        payments: Rows,
        *,
        counted: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much does the petty cash need to be full again, and what was it spent on?

        Gives the money that fills it up to its fixed amount (imprest): float less what is in the box. What is in the box is counted, or without counted it is float less all payments. The table "petty cash book" has each payment in the order of the dates. The table "entry" has the debit for each kind of cost and the credit of the petty cash; when the count shows less or more than there should be, the difference goes to "Cash short or over".

        float: the fixed amount with which the petty cash starts, above 0
        payments: what was paid out of it; 2000 at most
        counted: the money that was counted in the box, not below 0
        """
    @overload
    def petty_cash(
        self,
        float: Number,
        payments: Rows,
        *,
        counted: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def adjusting_entries(
        self,
        accounts: Rows,
        adjustments: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which entries bring my accounts up to date at the end of the year, and what is the profit then?

        Gives the profit after the adjustments: all income less all expenses. The table "adjusting entries" has two rows for each adjustment, the debit and the credit. The table "adjusted trial balance" has all accounts after them, the new ones at the end, and a row total. accrued_expense: debit the account, credit Accrued expenses. prepaid_expense: debit Prepaid expenses, credit the account. accrued_income: debit Accrued income, credit the account. income_in_advance: debit the account, credit Income in advance. depreciation: debit Depreciation, credit the account. bad_debt: debit Bad debts, credit the account. stock_left: debit Stock at the end, credit the account. goods_taken: debit Drawings, credit the account. An account with such a name that is in the list already is used. The accounts must balance before, and then they balance after.

        accounts: the trial balance before the adjustments; 500 accounts at most
        adjustments: what is still missing; 200 at most
        """
    @overload
    def adjusting_entries(
        self,
        accounts: Rows,
        adjustments: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def closing_entries(
        self,
        accounts: Rows,
        capital: str,
        *,
        drawings: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which entries close the income and the expenses at the end of the year?

        Gives the profit of the year, below 0 for a loss. The table "closing entries" has the rows that take every income and expense to 0 against "Profit and loss", then the profit from there to the account capital, and then the drawings to it. The table "trial balance after closing" has the accounts that are left: assets, liabilities and equity, and a row total.

        accounts: the trial balance at the end of the year; it must balance; 500 accounts at most
        capital: the equity account that gets the profit
        drawings: the equity account with what the owner took out, when there is one; it is closed too
        """
    @overload
    def closing_entries(
        self,
        accounts: Rows,
        capital: str,
        *,
        drawings: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def correct_errors(
        self,
        rows: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which entries correct errors in the books, and what was on the suspense account?

        Gives the balance of the suspense account before the corrections: the credits less the debits of all that was booked wrongly, above 0 for a debit balance. It is 0 when each wrong entry balanced in itself. The table "correcting entries" has for each error and account what is right less what was booked, on the side where it is missing; what does not balance then goes to Suspense. The table "suspense account" shows that the corrections close it. When the accounts have a kind, the working says by how much the profit changes.

        rows: for each error the rows as they were booked and the rows as they are right; 1000 at most. Rows that are missing in the books have only the word right
        """
    @overload
    def correct_errors(
        self,
        rows: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bank_reconciliation(
        self,
        book_balance: Number,
        bank_balance: Number,
        items: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Why does my bank show another balance than my cash book, and is everything explained?

        Gives what is not explained: the bank's balance less the balance that it should show. 0 means that everything fits. It should show book_balance + cheques not paid yet - deposits not seen yet + what the bank added - what the bank took + errors in the cash book - errors of the bank. The table "from the cash book to the bank" goes this way line by line. The table "right balance" has both balances after their own corrections: the cash book with what the bank added and took and with its errors, and the bank with the cheques, the deposits and its errors.

        book_balance: the balance of the bank account in the own books; below 0 for an overdraft
        bank_balance: the balance on the bank's statement; below 0 for an overdraft
        items: what is in one of the two and not in the other; 1000 at most
        """
    @overload
    def bank_reconciliation(
        self,
        book_balance: Number,
        bank_balance: Number,
        items: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def incomplete_records(
        self,
        items: Rows,
        *,
        drawings: Optional[Number] = ...,
        added: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What was the profit when there are no full books?

        Gives the profit, below 0 for a loss: capital at the end + drawings - new capital - capital at the start, where capital is assets less liabilities. This is the way by two statements of affairs. A single amount that is missing, such as the sales on credit, comes from roll_forward. The table "statement of affairs" has everything at the start and at the end.

        items: what the business had and owed on both days; 500 at most
        drawings: what the owner took out in between, in money and in goods, not below 0 (default 0)
        added: new capital that the owner paid in, not below 0 (default 0)
        """
    @overload
    def incomplete_records(
        self,
        items: Rows,
        *,
        drawings: Optional[Number] = ...,
        added: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def non_profit_accounts(
        self,
        items: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the surplus of a club, a trust or a society, and how does its balance sheet look?

        Gives the surplus: income less expenses, below 0 when there is a deficit. The table "income and expenditure" has them. The table "funds" has each fund for a purpose: what was there + its own income - its own expenses; these do not touch the surplus, but where a fund falls below 0, what is missing is charged to the surplus. The table "balance sheet" has assets, liabilities, the funds, and the general fund: at the start + to_general_fund + surplus. Without a row general_fund, the one at the start is the amount that makes the balance sheet balance. With one, the working says by how much it does not balance.

        items: everything for the year, already without what belongs to other years (see income_from_receipts); 1000 at most
        """
    @overload
    def non_profit_accounts(
        self,
        items: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def income_from_receipts(
        self,
        heads: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do money received and paid become the income and the expenses of the year?

        Gives the surplus: all income less all expenses of the year, below 0 for a deficit. For each head: the money of the year - what was due at the start + what is due at the end + what was paid in advance at the start - what is paid in advance at the end. The same rule holds for income and for expenses. The table "income and expenditure" has each head with these numbers and the result. The working also has what goes into the balance sheet at the end: assets (income due, expenses in advance) and liabilities (expenses due, income in advance). Receipts that are capital, and the buying of assets, do not belong here.

        heads: each kind of income and of cost; 500 at most
        """
    @overload
    def income_from_receipts(
        self,
        heads: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def accrual_from_cash(
        self,
        received: Number,
        paid: Number,
        balances: Rows,
        *,
        depreciation: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is my profit when it is counted by what was earned, and not by when money moved?

        Gives the profit on the accrual basis: money received - money paid + the growth of each asset - the growth of each liability - depreciation. Assets here are open bills of customers, stock and costs paid in advance; liabilities are open bills of suppliers, costs not paid yet and income received in advance. The table "from cash to accrual" has each of them with its change and its effect on the profit.

        received: money from customers and other income, not below 0
        paid: money paid for goods and costs, not below 0; without loans, drawings and the buying of machines
        balances: what was open at the start and at the end; 500 at most
        depreciation: the wear of the machines and other assets in this time, not below 0 (default 0)
        """
    @overload
    def accrual_from_cash(
        self,
        received: Number,
        paid: Number,
        balances: Rows,
        *,
        depreciation: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def roll_forward(
        self,
        movements: Rows,
        *,
        opening: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does an opening balance become the closing balance, and which number is missing?

        Gives the one number that was left out: the opening balance, the closing balance, or the amount of one movement. opening + all movements = closing. When nothing is left out, it is what does not fit: closing less (opening + all movements), and 0 when all is well. So the sales on credit come out as the missing movement on the account of the customers. The table "roll forward" has every line with the balance after it.

        movements: what changed the balance, in order; 1000 at most
        opening: the balance at the start
        closing: the balance at the end
        """
    @overload
    def roll_forward(
        self,
        movements: Rows,
        *,
        opening: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def doubtful_debts(
        self,
        debtors: Number,
        doubtful_percent: Number,
        *,
        write_off: Optional[Number] = ...,
        discount_percent: Optional[Number] = ...,
        written_off: Optional[Number] = ...,
        old_doubtful: Optional[Number] = ...,
        old_discount: Optional[Number] = ...,
        recovered: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do bad and doubtful customers cost this year, and what goes into the balance sheet?

        Gives the charge to the profit: written_off + write_off + the new provision for doubtful debts - the old one + the new provision for discounts - the old one - recovered. Below 0 it is a gain. New provision for doubtful debts: (debtors - write_off) x doubtful_percent / 100. New provision for discounts: (debtors - write_off - that provision) x discount_percent / 100. Both are rounded. The table "charge" has each part, and the table "balance sheet" has the debtors less the three.

        debtors: what customers owe according to the books, before write_off; not below 0
        doubtful_percent: the part of the good debts that will probably not be paid, from 0 to 100
        write_off: debts that are written off now and are still in debtors (default 0)
        discount_percent: the discount that customers will take, from 0 to 100 (default 0)
        written_off: bad debts that were written off in the year already and are no more in debtors (default 0)
        old_doubtful: the provision for doubtful debts from last year (default 0)
        old_discount: the provision for discounts from last year (default 0)
        recovered: money that came in for debts written off in earlier years (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def doubtful_debts(
        self,
        debtors: Number,
        doubtful_percent: Number,
        *,
        write_off: Optional[Number] = ...,
        discount_percent: Optional[Number] = ...,
        written_off: Optional[Number] = ...,
        old_doubtful: Optional[Number] = ...,
        old_discount: Optional[Number] = ...,
        recovered: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def spread_over_months(
        self,
        amount: Number,
        from_: Date,
        to: Date,
        on: Date,
        *,
        by: Optional[Literal["days", "months"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of a payment for a longer time belongs to each month, and how much until today?

        Gives the part that belongs to the time until the end of the day on. The rest is paid or received in advance. The table "months" has each month of the calendar with its days, its part, and what is left after it; the row total is the amount. Each part is the rounded sum until then less the rounded sum before, so the parts add up exactly.

        amount: the amount for the whole time; below 0 is allowed
        from_: the first day for which it is paid
        to: the last day for which it is paid; it counts; 1200 months at most
        on: the day until whose end is asked, such as the last day of the year. Before the first day nothing belongs to it, and after the last day all does
        by: what each month counts (default days)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def spread_over_months(
        self,
        amount: Number,
        from_: Date,
        to: Date,
        on: Date,
        *,
        by: Optional[Literal["days", "months"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def recurring_bill(
        self,
        amount: Number,
        from_: Date,
        to: Date,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        periods: Optional[Literal["calendar", "first_day"]] = ...,
        part: Optional[Literal["days", "full", "free"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a bill that comes every month or quarter add up to, with a first and a last part?

        Gives the total of all bills. The table "bills" has each one with its first day, its last day, its days, and its amount. A period that is not whole costs, by the input part, amount x its days / the days of the whole period, or the full amount, or nothing. Each bill is rounded for itself.

        amount: the amount for one whole period, not below 0
        from_: the first day; it counts
        to: the last day; it counts
        every: how long a period is (default month)
        periods: where the periods begin (default calendar)
        part: what a period costs that is not whole (default days)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def recurring_bill(
        self,
        amount: Number,
        from_: Date,
        to: Date,
        *,
        every: Optional[Literal["month", "quarter", "half-year", "year"]] = ...,
        periods: Optional[Literal["calendar", "first_day"]] = ...,
        part: Optional[Literal["days", "full", "free"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def currency_gain(
        self,
        bills: Rows,
        closing_rate: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did I gain or lose because the rate of another currency changed, on bills that are paid and on open ones?

        Gives the gain of all bills together, below 0 for a loss, in the own currency. Settled: the part that was paid x (settled_rate - rate). Not settled: the open part x (closing_rate - rate). For a payable the signs are turned round, because a higher rate costs more. Each of the two is rounded for each bill. The table "currency gains" has both for each bill, and a row total.

        bills: the bills in the other currency; 1000 at most
        closing_rate: the rate on the closing day, above 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def currency_gain(
        self,
        bills: Rows,
        closing_rate: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def party_balances(
        self,
        entries: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much does each customer owe me, and how much do I owe each supplier?

        Gives what all of them owe less what they are owed: all debits less all credits. The table "parties" has each party in the order in which it comes first, with its debits, its credits, and in the column owes_me or i_owe the difference; the row total adds up each column. A party that is both customer and supplier under one name is netted.

        entries: the entries with each party; an opening balance is a row as well; 5000 at most
        """
    @overload
    def party_balances(
        self,
        entries: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def match_payments(
        self,
        bills: Rows,
        payments: Rows,
        *,
        rest: Optional[Literal["oldest", "keep"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which bills does a payment pay, and what is still open?

        Gives what is still open on all bills together. First each payment with a named bill goes to this bill. Then, in the order of their dates, all payments and rests go to the oldest bill that is open, and bills of one date are taken in the order of the list. A bill that is younger than the payment is paid too. The table "matches" has each payment with its bill, the amount, and chosen or oldest; the table "bills" has each bill with its amount, what was paid and what is open, and a row total; the table "payments" has what each payment has left, which is an advance.

        bills: the bills; 1000 at most
        payments: the payments; 1000 at most
        rest: what happens with the rest of a payment for a named bill, when it is more than what is open on the bill (default oldest)
        """
    @overload
    def match_payments(
        self,
        bills: Rows,
        payments: Rows,
        *,
        rest: Optional[Literal["oldest", "keep"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def days_to_pay(
        self,
        bills: Rows,
        *,
        on: Optional[Date] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many days does a customer take to pay, bill by bill?

        Gives the average number of days from a bill to its payment over all paid bills, each one weighted by its amount: sum of amount x days / sum of amounts. The day of the bill does not count, and the day of the payment does. The working also has the plain average, and with due dates the days late on average, weighted in the same way, over the paid bills that have a due date: days from due to paid, and a payment before the due date counts as 0 days late. The table "bills" has each bill with its days and its days late. A bill without a payment does not count; with the input on, the table says how old it is.

        bills: the bills; 5000 at most, and one of them must be paid
        on: the day on which the age of the open bills is counted
        """
    @overload
    def days_to_pay(
        self,
        bills: Rows,
        *,
        on: Optional[Date] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def apply_advance(
        self,
        advance: Number,
        bills: Rows,
        *,
        percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of an advance is used for each bill, and what is left of it?

        Gives what is left of the advance after all bills. The bills take from it in the order of the list. Each bill takes percent of its amount, rounded, but never more than what is left; with 100 percent it takes its whole amount, which is not rounded. The table "bills" has each bill with its amount, what it takes from the advance, what is still to be paid, and the advance that is left after it.

        advance: the money that was paid in advance, above 0
        bills: the bills in the order in which they come; 1000 at most
        percent: the part of each bill that is taken from the advance, above 0 and up to 100. Contracts for buildings often have a rate such as 10 (default 100)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def apply_advance(
        self,
        advance: Number,
        bills: Rows,
        *,
        percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bill_of_exchange(
        self,
        amount: Number,
        drawn: Date,
        count: Union[int, str],
        *,
        unit: Optional[Literal["month", "day"]] = ...,
        grace: Optional[Union[int, str]] = ...,
        discount_percent: Optional[Number] = ...,
        discount_on: Optional[Date] = ...,
        rule: Optional[Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"]] = ...,
        matures: Optional[Date] = ...,
        dishonoured: Optional[Union[bool, str]] = ...,
        noting: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """When is a bill of exchange due, what does the bank pay for it, and how is it booked?

        Gives the money that the one who drew the bill gets: amount less the discount when a bank buys it, and the amount when it is kept until it is due. When it is dishonoured, it is what the one who accepted it then owes: amount + noting. Due date: drawn and count days or months later (the same day of the month, or the last day of a shorter month), and then the days of grace; holidays are not looked at. Discount: amount x discount_percent / 100 x the time from discount_on to the due date, counted by rule; it is rounded, and refused when it is more than the bill. The table "dates" has the days; the tables "books of the drawer" and "books of the acceptor" have the entries of both, from the acceptance to the end.

        amount: the amount of the bill, above 0
        drawn: the day from which the time runs
        count: after how many months or days it is due; 1200 at most
        unit: what count counts (default month)
        grace: days of grace; 3 in the law of India, and 0 in most other countries; 30 at most (default 0)
        discount_percent: the bank's rate in percent a year, when the bill is sold to a bank; not below 0
        discount_on: the day on which it is sold; when it is left out, the day drawn
        rule: how the time of the discount is counted (default act365)
        matures: only for the rule isda: the day on which the contract ends
        dishonoured: the one who accepted it does not pay on the due date: yes or no (default no)
        noting: what it costs to have this noted; only with dishonoured=yes (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def bill_of_exchange(
        self,
        amount: Number,
        drawn: Date,
        count: Union[int, str],
        *,
        unit: Optional[Literal["month", "day"]] = ...,
        grace: Optional[Union[int, str]] = ...,
        discount_percent: Optional[Number] = ...,
        discount_on: Optional[Date] = ...,
        rule: Optional[Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"]] = ...,
        matures: Optional[Date] = ...,
        dishonoured: Optional[Union[bool, str]] = ...,
        noting: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def average_due_date(
        self,
        amounts: Dated,
        *,
        base: Optional[Date] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> str:
        """On which one day can I pay several bills, so that nobody loses interest?

        Gives the date: the base day + the sum of amount x days from the base day, divided by the sum of the amounts. The days are rounded to a whole day, half a day up. The base day does not change the result. Bills that go the other way have a minus, and the sum must not be 0. Then the day can lie outside of the due dates, which the working notes; when it lies further outside than the whole time from the first to the last due date, it is refused, because the two sides cancel each other for the most part. The table "products" has each bill with its days and its product.

        amounts: the amounts with the days on which they are due; 1000 at most
        base: the day from which the days are counted; when it is left out, the first of the due dates
        """
    @overload
    def average_due_date(
        self,
        amounts: Dated,
        *,
        base: Optional[Date] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> TextResult: ...

    @overload
    def account_current(
        self,
        lines: Rows,
        to: Date,
        percent: Number,
        *,
        rule: Optional[Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"]] = ...,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the balance of a running account between two people, with interest?

        Gives the balance at the end of the day to, with the interest: above 0 the other one owes it to me (a debit), below 0 I owe it. Interest of each row: amount x percent / 100 x the time from its date to the day to, counted by rule; the first day does not count. Debits bring interest to me, credits take it away, and it is simple interest. A row after the day to counts in the balance and its interest is taken back (red ink). Only the sum of the interest is rounded. The table "account" has each row with its days and its product, amount x days.

        lines: the rows, with an opening balance as a row on its day; 1000 at most
        to: the day to which the account is made up
        percent: the rate in percent a year for both sides, not below 0
        rule: how the time is counted (default act365)
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def account_current(
        self,
        lines: Rows,
        to: Date,
        percent: Number,
        *,
        rule: Optional[Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"]] = ...,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def partnership(
        self,
        event: Literal["share", "join", "leave", "change", "close"],
        partners: Rows,
        *,
        profit: Optional[Number] = ...,
        capital_percent: Optional[Number] = ...,
        drawings_percent: Optional[Number] = ...,
        drawings_months: Optional[Number] = ...,
        short: Optional[Literal["reduce", "full"]] = ...,
        goodwill: Optional[Number] = ...,
        revaluation: Optional[Number] = ...,
        reserves: Optional[Number] = ...,
        cash: Optional[Number] = ...,
        assets: Optional[Number] = ...,
        realised: Optional[Number] = ...,
        liabilities: Optional[Number] = ...,
        expenses: Optional[Number] = ...,
        shortfall: Optional[Literal["ratio", "garner_murray"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does each partner get when the profit is shared, when one joins or leaves, or when the firm is closed?

        Gives depends on event. share: the profit that is left for the ratio after interest and salaries. join, change: the goodwill that moves between the partners. leave: what the firm owes to those who leave. close: the gain on the assets that are sold, realised - assets - expenses, below 0 for a loss. The table "capital accounts" has one row for each partner, with the capital before, each change, and the capital after, and a row total. Rules. share: interest on capital = capital x capital_percent / 100, and none on a capital below 0; interest on drawings = drawings x drawings_percent / 100 x drawings_months / 12, which the partner pays to the firm; the profit + interest on drawings - interest on capital - salaries is shared by share. When the profit together with the interest on drawings does not reach for interest on capital and salaries, the input short decides. The table "appropriation account" shows all this with debits and credits. join, leave, change: revaluation and reserves go to the old partners by share; goodwill x (old part - new part) goes to those whose part gets smaller, and is taken from those whose part grows; the old and the new parts are in the table "ratios", above 0 for a sacrifice and below 0 for a gain. brings is added to the capital. Goodwill itself does not stay in the books. close: the gain and the reserves are shared by share; a partner with a number in can_pay, also 0, counts as insolvent: this one pays can_pay at most and bears nothing for others, and the others bear what is missing, by the input shortfall; the last column is the money that each one gets, or pays in when it is below 0, and all of it together is the cash that is left after the liabilities. The tables "realisation account" and "cash account" show the sale and the money. Each share is rounded, and the last one that is not 0 takes what is left.

        event: what happens
        partners: the partners; 50 at most
        profit: for share: the profit of the year before all this; below 0 for a loss (default 0)
        capital_percent: for share: interest on capital, in percent a year (default 0)
        drawings_percent: for share: interest on drawings, in percent a year (default 0)
        drawings_months: for share: how many months the drawings were out on average, from 0 to 12. With the same sum each month it is 6.5 at the start, 6 in the middle and 5.5 at the end of a month (default 6)
        short: for share: what happens when the profit does not reach for interest on capital and salaries (default reduce)
        goodwill: for join, leave and change: what the goodwill of the whole firm is worth (default 0)
        revaluation: for join, leave and change: the gain on assets and liabilities at their new values, below 0 for a loss (default 0)
        reserves: reserves and old profits that are shared now; below 0 for old losses (default 0)
        cash: for close: the cash in the books (default 0)
        assets: for close: what all other assets are worth in the books (default 0)
        realised: for close: what they brought (default 0)
        liabilities: for close: what is owed to others than the partners (default 0)
        expenses: for close: what the closing cost (default 0)
        shortfall: for close: how the others bear what an insolvent partner can't pay (default ratio)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def partnership(
        self,
        event: Literal["share", "join", "leave", "change", "close"],
        partners: Rows,
        *,
        profit: Optional[Number] = ...,
        capital_percent: Optional[Number] = ...,
        drawings_percent: Optional[Number] = ...,
        drawings_months: Optional[Number] = ...,
        short: Optional[Literal["reduce", "full"]] = ...,
        goodwill: Optional[Number] = ...,
        revaluation: Optional[Number] = ...,
        reserves: Optional[Number] = ...,
        cash: Optional[Number] = ...,
        assets: Optional[Number] = ...,
        realised: Optional[Number] = ...,
        liabilities: Optional[Number] = ...,
        expenses: Optional[Number] = ...,
        shortfall: Optional[Literal["ratio", "garner_murray"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def partner_death(
        self,
        partners: Rows,
        who: str,
        months: Number,
        *,
        profit_year: Optional[Number] = ...,
        sales_year: Optional[Number] = ...,
        sales_until: Optional[Number] = ...,
        capital_percent: Optional[Number] = ...,
        goodwill: Optional[Number] = ...,
        revaluation: Optional[Number] = ...,
        reserves: Optional[Number] = ...,
        policy: Optional[Number] = ...,
        policy_in_books: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a firm owe to the family of a partner who died?

        Gives what the executors get: the capital - drawings + interest on the capital for the months + the part of reserves, revaluation and the insurance policy + the part of the goodwill + the part of the profit since the last balance sheet. Profit until then: profit_year x months / 12, or with sales_year and sales_until profit_year / sales_year x sales_until; only the part of it is rounded. The policy (joint life policy) brings policy - policy_in_books to all partners by share. The goodwill x share is taken from the others in the ratio in which they gain: new part less old part, where without new_share they keep their ratio. The table "capital accounts" has all partners: reserves, revaluation and the policy change all of them, goodwill too; the interest and the profit until the death are only those of the partner who died, and are booked against "Profit and loss suspense". The table "ratios" has the old and the new part of each partner. Each share is rounded, and the last one that is not 0 takes what is left.

        partners: all partners, with the one who died; 50 at most
        who: the partner who died, written as in the list
        months: the months since the last balance sheet, from 0 to 12, such as 3 or 2.5
        profit_year: the profit of a whole year on which the estimate stands: that of the last year, or an average; below 0 for a loss (default 0)
        sales_year: the sales of that year, to estimate by sales and not by time
        sales_until: the sales from the last balance sheet to the death; with sales_year
        capital_percent: interest on the capital in percent a year (default 0)
        goodwill: what the goodwill of the whole firm is worth, not below 0 (default 0)
        revaluation: the gain on assets at their new values, below 0 for a loss (default 0)
        reserves: reserves and old profits (default 0)
        policy: what the insurance pays on the joint life policy, not below 0 (default 0)
        policy_in_books: what the policy is worth in the books, not below 0 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def partner_death(
        self,
        partners: Rows,
        who: str,
        months: Number,
        *,
        profit_year: Optional[Number] = ...,
        sales_year: Optional[Number] = ...,
        sales_until: Optional[Number] = ...,
        capital_percent: Optional[Number] = ...,
        goodwill: Optional[Number] = ...,
        revaluation: Optional[Number] = ...,
        reserves: Optional[Number] = ...,
        policy: Optional[Number] = ...,
        policy_in_books: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def piecemeal_payments(
        self,
        partners: Rows,
        liabilities: Number,
        receipts: Numbers,
        *,
        by: Optional[Literal["surplus", "maximum_loss"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """When a firm is closed bit by bit, who gets the money each time some comes in?

        Gives what the partners lose in the end: all capitals less all that they got. Each time the liabilities are paid first, and the rest goes to the partners. surplus: those whose capital is highest for their share are paid first, until all capitals stand in the ratio of the shares (surplus capital method, also called highest relative capital). maximum_loss: each time it is assumed that no more money comes: the whole loss is shared by share, a partner whose capital would fall below 0 gets nothing, and the others bear this by their capitals at the start, as in Garner v Murray; the rest of each capital is paid out. The table "payments" has for each receipt the amount, what the liabilities get, and what each partner gets, and a row total. The table "partners" has the capital, what was paid, and the loss. Each share is rounded, and the last one that is not 0 takes what is left.

        partners: the partners; 50 at most
        liabilities: what is owed to others, with the costs of the closing; not below 0
        receipts: the money that comes in, in order, with the cash at the start as the first one; none below 0; 200 at most. All together must not be more than the liabilities and the capitals
        by: how the partners are paid (default surplus)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def piecemeal_payments(
        self,
        partners: Rows,
        liabilities: Number,
        receipts: Numbers,
        *,
        by: Optional[Literal["surplus", "maximum_loss"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def firm_to_company(
        self,
        items: Rows,
        partners: Rows,
        *,
        price: Optional[Number] = ...,
        in_shares: Optional[Number] = ...,
        expenses: Optional[Number] = ...,
        shares_by: Optional[Literal["ratio", "capital"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a company pay for a firm, and what does each partner get?

        Gives the price (purchase consideration): price when it is given, and else the assets at their agreed values less the liabilities at theirs. The table "realisation" closes the books of the firm: the assets against the liabilities and the price, and the gain or the loss with the expenses. The table "partners" has each capital, its part of the gain by share, its shares in the company, and the cash; below 0 a partner pays in. The table "books of the company" has what the company takes over, with goodwill when the price is above the net assets ("Goodwill", or "Goodwill from the price" when the firm has an account with that name already), or a capital reserve when it is below. The shares go to the partners by share, or by their capital after the gain. Each share is rounded, and the last one that is not 0 takes what is left.

        items: all assets and liabilities in the books of the firm; 200 at most. Everything goes to the company, cash too when it is in the list
        partners: the partners; their capitals together must be the assets less the liabilities in the books; 50 at most
        price: the price, when it was agreed as one sum
        in_shares: how much of the price is paid in shares of the company, from 0 to the price; the rest is cash. Left out, all of it
        expenses: what the firm paid for the sale, out of the cash from the company or of the partners; not below 0 (default 0)
        shares_by: how the shares go to the partners (default ratio)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def firm_to_company(
        self,
        items: Rows,
        partners: Rows,
        *,
        price: Optional[Number] = ...,
        in_shares: Optional[Number] = ...,
        expenses: Optional[Number] = ...,
        shares_by: Optional[Literal["ratio", "capital"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def branch_accounts(
        self,
        items: Rows,
        *,
        markup_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did a branch earn when the head office keeps its books?

        Gives the profit of the branch, below 0 for a loss, by one branch account in the books of the head office (debtors system): goods_back + received + what the branch has at the end - what it had at the start - goods_sent - money_sent; liabilities count the other way round. When goods are sent at a price above cost, markup_percent takes the loading out of the two stocks, the goods sent and the goods back: amount x markup_percent / (100 + markup_percent), each rounded. The table "branch account" has every line with its debit or credit, the loadings, the profit, and a row total.

        items: the lines of the branch; 500 at most
        markup_percent: how much the price for the branch is above cost, in percent of cost; 0 for goods at cost. A third of cost is 33.3333333333 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def branch_accounts(
        self,
        items: Rows,
        *,
        markup_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def department_accounts(
        self,
        departments: Rows,
        *,
        shared: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does each department of a shop earn?

        Gives the profit of all departments together. For each one: sales + stock_end - stock_start - purchases = gross profit, less its own expenses and its parts of the shared costs = profit. The table "departments" has one column for each number, a row for each department, and a row total. Goods that one department gives to another one at a price above cost are not looked at. Each share is rounded, and the last one that is not 0 takes what is left.

        departments: the departments; 50 at most
        shared: costs that the departments share; 100 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def department_accounts(
        self,
        departments: Rows,
        *,
        shared: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def foreign_branch(
        self,
        accounts: Rows,
        closing_rate: Number,
        average_rate: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do the books of a branch in another currency look in the currency of the head office?

        Gives the exchange difference that makes the trial balance agree in the own currency: debits less credits, above 0 for a gain, which is a credit. Assets and liabilities are turned at closing_rate, income and expenses at average_rate, each account rounded. An account with its own rate uses that one, such as a machine at the rate of the day on which it was bought. An account of the kind equity, such as the account of the head office, needs its own rate, or in home the amount that stands in the books of the head office; with a balance of 0 it needs neither. Accounts of 0 are left out of the table. The table "trial balance" has each account with its rate, its debit and its credit, the exchange difference, and a row total. The working also has the profit of the branch before this difference.

        accounts: the trial balance of the branch in its own currency; it must balance; 500 accounts at most
        closing_rate: what one unit of the branch's currency costs in the own currency on the last day, above 0
        average_rate: the same as an average of the year, above 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def foreign_branch(
        self,
        accounts: Rows,
        closing_rate: Number,
        average_rate: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def consignment(
        self,
        quantity: Number,
        cost: Number,
        sold: Number,
        sales: Number,
        *,
        sent_costs: Optional[Number] = ...,
        agent_costs: Optional[Number] = ...,
        selling_costs: Optional[Number] = ...,
        commission_percent: Optional[Number] = ...,
        del_credere_percent: Optional[Number] = ...,
        lost: Optional[Number] = ...,
        normal_loss: Optional[Number] = ...,
        insurance: Optional[Number] = ...,
        bad_debts: Optional[Number] = ...,
        advance: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do I earn on goods that an agent sells for me, and what does the agent owe me?

        Gives the profit on the consignment, below 0 for a loss: sales + goods left + goods lost - cost of the goods - sent_costs - agent_costs - selling_costs - commission - bad debts. Goods lost by accident: lost x (quantity x cost + sent_costs) / quantity; this happens on the way, before agent_costs, and what the insurance does not pay is a loss of its own and not of the consignment. Goods left: (quantity x cost + sent_costs - goods lost + agent_costs) x left / (quantity - lost - normal_loss), where left = quantity - lost - normal_loss - sold; so the goods that are good bear the normal loss. Commission: sales x (commission_percent + del_credere_percent) / 100, each rounded. Bad debts are mine when del_credere_percent is 0, and the agent's otherwise. The table "consignment account" has all lines and a row total. The table "agent's account" has what the agent owes: sales - agent_costs - selling_costs - commission - bad debts that are mine - advance.

        quantity: how many pieces were sent, above 0
        cost: what one piece cost me, not below 0
        sold: how many pieces were sold, not below 0
        sales: what they were sold for, all together
        sent_costs: my costs of sending them, such as freight (default 0)
        agent_costs: costs of the agent until the goods are in the store, such as duty and carriage; they are a part of the cost of the goods (default 0)
        selling_costs: costs of the agent after that, such as storage and advertising (default 0)
        commission_percent: the commission of the agent, in percent of the sales (default 0)
        del_credere_percent: the extra commission for which the agent bears bad debts (default 0)
        lost: pieces that were lost by accident on the way (default 0)
        normal_loss: pieces that are always lost, such as by drying (default 0)
        insurance: what the insurance pays for the lost pieces (default 0)
        bad_debts: what customers of the agent did not pay (default 0)
        advance: what the agent has paid already (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def consignment(
        self,
        quantity: Number,
        cost: Number,
        sold: Number,
        sales: Number,
        *,
        sent_costs: Optional[Number] = ...,
        agent_costs: Optional[Number] = ...,
        selling_costs: Optional[Number] = ...,
        commission_percent: Optional[Number] = ...,
        del_credere_percent: Optional[Number] = ...,
        lost: Optional[Number] = ...,
        normal_loss: Optional[Number] = ...,
        insurance: Optional[Number] = ...,
        bad_debts: Optional[Number] = ...,
        advance: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def venture_account(
        self,
        people: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did a deal that we did together bring, and who pays whom?

        Gives the profit of the deal, below 0 for a loss: all that was received + the goods that somebody kept - all that was paid - the commissions. The table "settlement" has for each one: paid + earned + the part of the profit - received - taken. Above 0 the others owe this, below 0 it is to be paid, and all of it together is 0. Each share is rounded, and the last one that is not 0 takes what is left.

        people: those who do the deal together; 50 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def venture_account(
        self,
        people: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def goods_on_approval(
        self,
        items: Rows,
        markup_percent: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Goods are with customers who may still give them back: what is sold, and what is my stock?

        Gives the sales that count: the prices of the goods that customers kept. Goods that are still open were booked as sales when they were sent; the table "entries" takes them back: debit Sales, credit Customers at their price; and debit Stock with customers, credit Profit and loss (trading account) at their cost. Goods that came back: debit Sales, credit Customers. Cost of an item: price x 100 / (100 + markup_percent), rounded. The table "goods" has each item with its price, its state, and its cost when it is still open.

        items: the goods that were sent; 1000 at most
        markup_percent: the profit in percent of the cost that is in the prices, not below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def goods_on_approval(
        self,
        items: Rows,
        markup_percent: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def hire_purchase(
        self,
        down: Number,
        instalments: Numbers,
        *,
        cash_price: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much interest is in each instalment when I buy something on hire purchase?

        Gives all interest together: down + all instalments - cash price. With a rate, the interest of each period is what is still owed x percent / 100 / the periods in a year, rounded, and the last instalment takes what is left. Without a rate, the interest is shared by what is still to be paid in instalments before each one, as textbooks do it (equal instalments: the sum of the digits), and the last one takes the rest. Without a cash price, it is worked out from the rate: down + each instalment / (1 + rate of a period)^number, rounded. The table "instalments" has for each one what was owed, the interest, what it pays back, and what is left, and a row total.

        down: what is paid on the first day, not below 0
        instalments: the instalments in order, the first one after one period; each one above 0; 600 at most
        cash_price: the price for somebody who pays at once; this or percent, or both
        percent: the interest rate in percent a year, not below 0; this or cash_price, or both
        every: how often a payment is made (default month)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def hire_purchase(
        self,
        down: Number,
        instalments: Numbers,
        *,
        cash_price: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def split_cost_centres(
        self,
        amount: Number,
        centres: Rows,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do I split a cost over cost centres, when some pay a fixed amount and the rest is shared?

        Gives the amount that is shared by the shares: amount less all fixed amounts. Each centre gets its fixed amount and its part of the rest. The parts are cut off to their places, and the smallest units that are left go to the parts that lost most by the cut, as in split_rounded. The table "cost centres" has the fixed amount, the shared one and the sum for each centre, and the row total is the amount exactly.

        amount: the cost, not below 0, with no more decimals than places
        centres: the cost centres; 1000 at most
        places: how many decimals a part has, 10 at most (default 2)
        """
    @overload
    def split_cost_centres(
        self,
        amount: Number,
        centres: Rows,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def fixed_declining(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        period: Union[int, str],
        *,
        months: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much does an asset lose in a year with one fixed percentage that is worked out from its life?

        Gives the depreciation of that period, rounded once at the end, as DB of Excel works it out. The rate is 1 - (residual / cost)^(1 / life), rounded to three decimals, half up. Period 1: cost x rate x months / 12. Each later period: (cost - all depreciation before) x rate. When months is below 12 there is a period life + 1, with the rate x (12 - months) / 12; with 12 months it is refused. The residual value is not met exactly, because the rate is rounded. Excel's order is cost, residual, life, period, months.

        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, from 0 to the cost
        life: its life in years, from 1 to 200
        period: for which period; 1 is the first one
        months: how many months of the first year the asset was there, from 1 to 12 (default 12)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def fixed_declining(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        period: Union[int, str],
        *,
        months: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def double_declining(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        period: Union[int, str],
        *,
        factor: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much does an asset lose in a period with the double declining method?

        Gives the depreciation of that period, rounded once at the end, as DDB of Excel works it out: the smaller one of (cost - all depreciation before) x factor / life and what is still left above the residual value. A rate of factor / life above 1 counts as 1. It never changes to equal parts; variable_declining does.

        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, from 0 to the cost
        life: its life in periods, most of the time years; from 1 to 10000
        period: for which period; 1 is the first one
        factor: how fast it goes, above 0: 2 is double declining, 1.5 is 150% declining (default 2)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def double_declining(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        period: Union[int, str],
        *,
        factor: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def variable_declining(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        start: Number,
        end: Number,
        *,
        factor: Optional[Number] = ...,
        switch: Optional[Union[bool, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much does an asset lose between two times, when the declining method changes to equal parts as soon as that is more?

        Gives the depreciation between start and end, rounded once at the end, as VDB of Excel works it out. Each whole period takes the larger one of: value x factor / life (never more than what is left above the residual value), and what is left above the residual value / periods left. Once equal parts are larger, they stay to the end. A part of a period takes the same part of that period's depreciation. With switch=no it stays with the declining method.

        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, from 0 to the cost
        life: its life in periods, most of the time years; from 1 to 10000
        start: from when, in periods after the purchase: 0 is the purchase, 1 the end of the first period; parts such as 0.5 are fine
        end: until when, in periods after the purchase; from start to life
        factor: how fast it goes, above 0: 2 is double declining (default 2)
        switch: change to equal parts when they are more; Excel asks the other way round, with no_switch (default yes)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def variable_declining(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        start: Number,
        end: Number,
        *,
        factor: Optional[Number] = ...,
        switch: Optional[Union[bool, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def sum_of_years(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        period: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much does an asset lose in a year by the sum of the years' digits?

        Gives the depreciation of that period, rounded once at the end: (cost - residual) x (life - period + 1) / (1 + 2 + ... + life), as SYD of Excel.

        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, from 0 to the cost
        life: its life in periods, most of the time years; from 1 to 10000
        period: for which period; 1 is the first one
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def sum_of_years(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        period: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def units_of_production(
        self,
        cost: Number,
        residual: Number,
        total_units: Number,
        units: Numbers,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much does a machine lose in value by what it makes?

        Gives the depreciation of the last period in the list; the table has all periods. Each period: units x (cost - residual) / total_units, rounded, and never more than what is left above the residual value. In the period in which all units together reach total_units, the charge is all that is left; units above that cost nothing more.

        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, from 0 to the cost
        total_units: how many units, hours or kilometres it can make in its whole life, above 0
        units: what it made in each period, in order; none below 0; 1000 periods at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def units_of_production(
        self,
        cost: Number,
        residual: Number,
        total_units: Number,
        units: Numbers,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def french_linear(
        self,
        cost: Number,
        residual: Number,
        percent: Number,
        bought: Date,
        first_end: Date,
        period: Union[int, str],
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much does an asset lose in a year by the French straight-line method (AMORLINC)?

        Gives the depreciation of that period, rounded once at the end. Period 0 is the one in which the asset was bought: cost x percent / 100 x the part of a year from bought to first_end. Each later period: cost x percent / 100, as long as all charges together are not more than cost - residual; the last one takes the rest, and after it there is 0. If period 0 alone is more than cost - residual, it is not cut, as in Excel. The rule actact is that of ISDA: days of a leap year over 366 and all others over 365. Basis 1 of Excel can count differently when the first period crosses a new year. Excel's order is cost, bought, first_end, residual, period, rate, basis.

        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, from 0 to the cost
        percent: the depreciation in percent of the cost a year, above 0 and at most 100
        bought: the day on which it was bought
        first_end: the last day of the first accounting period, on or after bought and at most a year after it
        period: for which period: 0 is the one in which it was bought, 1 the next one
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def french_linear(
        self,
        cost: Number,
        residual: Number,
        percent: Number,
        bought: Date,
        first_end: Date,
        period: Union[int, str],
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def french_declining(
        self,
        cost: Number,
        residual: Number,
        percent: Number,
        bought: Date,
        first_end: Date,
        period: Union[int, str],
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much does an asset lose in a year by the French declining method (AMORDEGRC)?

        Gives the depreciation of that period in whole units. The life is 100 / percent years, and it decides how much faster it goes: 3 to 4 years 1.5 times, 5 to 6 years 2 times, more than 6 years 2.5 times. Other lives (below 3, or between 4 and 5) are refused, as Microsoft describes it. The rate is percent x that coefficient. Period 0: cost x rate x the part of a year from bought to first_end. Each later period: what is left x rate. Every charge is rounded half up to a whole unit before the next one. The first period after period 0 whose charge would bring the value below the residual value takes half of what is left instead, and after it there is 0. That end follows OpenOffice and LibreOffice; Excel may end in another way. The rule actact is that of ISDA: days of a leap year over 366 and all others over 365. Basis 1 of Excel can count differently when the first period crosses a new year. Excel's order is cost, bought, first_end, residual, period, rate, basis.

        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, from 0 to the cost
        percent: the straight depreciation in percent of the cost a year, such as 15; it gives the life
        bought: the day on which it was bought
        first_end: the last day of the first accounting period, on or after bought and at most a year after it
        period: for which period: 0 is the one in which it was bought, 1 the next one; 1000 at most
        rule: how days are counted; the contract says it
        matures: only for the rule isda: the day on which the contract ends
        """
    @overload
    def french_declining(
        self,
        cost: Number,
        residual: Number,
        percent: Number,
        bought: Date,
        first_end: Date,
        period: Union[int, str],
        rule: Literal["act365", "act360", "actact", "bond", "us", "euro", "isda"],
        *,
        matures: Optional[Date] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def part_year_depreciation(
        self,
        yearly: Number,
        from_: Date,
        to: Date,
        by: Literal["days", "months", "nearest", "half-year", "whole-year"],
        *,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much depreciation belongs to a year in which the asset was there only for a part?

        Gives the part of the yearly charge, rounded once at the end, and never more than the whole charge. What counts as the part is chosen with by.

        yearly: the depreciation for a whole year, not below 0
        from_: the first day in this year on which the asset was there
        to: the last day in this year on which it was there; this day counts too. At most a year after from
        by: how a part of a year is counted
        year_days: for by=days: the days of a year, from 360 to 366 (default 365)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def part_year_depreciation(
        self,
        yearly: Number,
        from_: Date,
        to: Date,
        by: Literal["days", "months", "nearest", "half-year", "whole-year"],
        *,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def asset_components(
        self,
        parts: Rows,
        *,
        year: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How is an asset written off when its parts have different lives (IAS 16)?

        Gives the depreciation of all parts together in that year. Each part is written off in equal yearly parts over its own life: (cost - residual) / life, rounded. The last year of a part takes what is left, and after it there is nothing more. The table has each part with its value at the end of the year.

        parts: the parts of the asset; 200 at most
        year: for which year; 1 is the first one (default 1)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def asset_components(
        self,
        parts: Rows,
        *,
        year: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def capitalised_interest(
        self,
        spending: Dated,
        percent: Number,
        to: Date,
        *,
        special_loan: Optional[Number] = ...,
        special_interest: Optional[Number] = ...,
        most: Optional[Number] = ...,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much interest belongs to the cost of something that is being built (IAS 23)?

        Gives the interest that becomes a part of the cost. A loan taken only for this pays for the first spending, up to special_loan; its real interest counts in full (special_interest). What is spent above that is paid from general loans: each such amount x percent / 100 x days from its date to to / year_days. The general part is rounded once, after adding, and it is never more than most. Days are real days, and the last one does not count. Spending on to or later is refused.

        spending: what was paid for the building, with dates; each above 0; 1000 at most. They are taken in the order of their dates
        percent: the average rate of the general loans in percent a year, not below 0
        to: the day on which it is ready, or the last day of the year
        special_loan: the amount of a loan taken only for this (default 0)
        special_interest: the interest of that loan for the time, less what was earned on the part not spent yet (default 0)
        most: the interest really paid on the general loans in this time
        year_days: the days of a year, from 360 to 366 (default 365)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def capitalised_interest(
        self,
        spending: Dated,
        percent: Number,
        to: Date,
        *,
        special_loan: Optional[Number] = ...,
        special_interest: Optional[Number] = ...,
        most: Optional[Number] = ...,
        year_days: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def changed_estimate(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        after: Union[int, str],
        years_left: Union[int, str],
        *,
        new_residual: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the depreciation after the life or the residual value of an asset was estimated anew?

        Gives the new depreciation a year in equal parts: (book value - new residual value) / years left, rounded. The book value is the cost less the old yearly charge, (cost - residual) / life rounded, for each year that has passed. The years before are not changed (IAS 8). If the new residual value is not below the book value, the charge is 0.

        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, from 0 to the cost
        life: the life in years that was used until now, from 1 to 200
        after: how many whole years have passed; less than life
        years_left: how many years are left from now, by the new estimate; from 1 to 200
        new_residual: the new residual value; left out, it stays as it was
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def changed_estimate(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        after: Union[int, str],
        years_left: Union[int, str],
        *,
        new_residual: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def asset_improvement(
        self,
        book_value: Number,
        spent: Number,
        adds: Union[bool, str],
        years_left: Union[int, str],
        *,
        replaced: Optional[Number] = ...,
        residual: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Does money spent on an asset count as a cost of the year, or does it add to the asset?

        Gives the value of the asset in the books after it. With adds=yes: book value + spent - the book value of a part that was replaced; that part is a loss of the year. With adds=no: the book value stays, and the money is a cost of the year. The working also has the cost of the year and the new depreciation a year: (new value - residual) / years_left, rounded, and 0 when nothing is left above the residual value.

        book_value: what the asset stands for in the books before it, not below 0
        spent: the money spent, above 0
        adds: yes: it is a new part, or it brings more use than before (IAS 16). no: it only keeps the asset running
        years_left: how many years it will still be used after this, from 1 to 200
        replaced: only with adds=yes: the book value of the old part that was taken out, at most book_value (default 0)
        residual: what it is still worth at the end (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def asset_improvement(
        self,
        book_value: Number,
        spent: Number,
        adds: Union[bool, str],
        years_left: Union[int, str],
        *,
        replaced: Optional[Number] = ...,
        residual: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def asset_sale(
        self,
        cost: Number,
        depreciation: Number,
        price: Number,
        *,
        costs: Optional[Number] = ...,
        surplus: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the gain or the loss when an asset is sold?

        Gives the gain, or a loss below 0: price - costs - (cost - depreciation). Nothing is rounded. A surplus from an earlier revaluation does not pass through the profit; it moves to retained earnings (IAS 16), and it is a line of its own.

        cost: what the asset cost, above 0
        depreciation: all depreciation and impairment until the day of the sale, from 0 to the cost
        price: what the buyer pays, not below 0; 0 when it is thrown away
        costs: the costs of selling (default 0)
        surplus: the revaluation surplus of this asset in equity (default 0)
        """
    @overload
    def asset_sale(
        self,
        cost: Number,
        depreciation: Number,
        price: Number,
        *,
        costs: Optional[Number] = ...,
        surplus: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def government_grant(
        self,
        grant: Number,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        way: Literal["income", "cost"],
        *,
        year: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does a grant from the state for an asset stand in the books (IAS 20)?

        Gives what the asset costs the profit of that year: depreciation less grant income. Equal yearly parts over the life; each of the two is rounded, and the last year takes what is left. With way=income the asset is written off from its whole cost, and the grant is income in equal parts; with way=cost the grant is taken off the cost first. Both give the same, apart from rounding. The working also has the asset and the grant not yet used at the end of the year.

        grant: the grant, above 0 and at most cost - residual
        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, from 0 to the cost
        life: its life in years, from 1 to 200
        way: where the grant stands
        year: for which year, from 1 to life (default 1)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def government_grant(
        self,
        grant: Number,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        way: Literal["income", "cost"],
        *,
        year: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def two_books(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        tax_percent: Number,
        tax_by: Literal["left", "cost"],
        tax_rate: Number,
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How far apart are the company's books and the tax books for one asset, and what deferred tax comes from it?

        Gives the deferred tax at the end of the last year shown: a debt above 0 when the books have the higher value, an asset below 0. Books: equal yearly parts, (cost - residual) / life rounded, the last year takes the rest. Tax: tax_percent of the value left, or of the cost, rounded, never below 0. Deferred tax: (value in the books - value for tax) x tax_rate / 100, rounded. The table has each year with the change of the deferred tax.

        cost: what the asset cost, above 0
        residual: what it is still worth at the end of its life, in the company's books
        life: its life in years in the company's books, from 1 to 200
        tax_percent: the depreciation for tax in percent a year, above 0 and at most 100
        tax_by: of what the tax percentage is taken
        tax_rate: the tax rate in percent, from 0 to 100
        years: how many years are shown, from 1 to 200
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def two_books(
        self,
        cost: Number,
        residual: Number,
        life: Union[int, str],
        tax_percent: Number,
        tax_by: Literal["left", "cost"],
        tax_rate: Number,
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def revaluation(
        self,
        cost: Number,
        depreciation: Number,
        new_value: Number,
        *,
        surplus_before: Optional[Number] = ...,
        loss_before: Optional[Number] = ...,
        way: Optional[Literal["net", "gross"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What happens when an asset is put in the books at a new value (IAS 16)?

        Gives what goes into the revaluation surplus in equity; below 0 it is taken out of it. A rise is first income, as far as it makes good an earlier loss of this asset in the profit, and the rest is surplus. A fall first uses up the surplus of this asset, and the rest is a loss of the year. The working has the part in the profit, the new surplus, and the new cost and depreciation in the books. Without any tax. Only the new cost of way=gross is rounded.

        cost: what the asset cost, above 0
        depreciation: all depreciation until now, from 0 to below the cost
        new_value: the new value, not below 0
        surplus_before: the surplus of this asset in equity before (default 0)
        loss_before: earlier losses of value of this asset that went into the profit and were not made good yet (default 0)
        way: how cost and depreciation are written after it (default net)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def revaluation(
        self,
        cost: Number,
        depreciation: Number,
        new_value: Number,
        *,
        surplus_before: Optional[Number] = ...,
        loss_before: Optional[Number] = ...,
        way: Optional[Literal["net", "gross"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def impairment(
        self,
        book_value: Number,
        *,
        fair_value: Optional[Number] = ...,
        value_in_use: Optional[Number] = ...,
        surplus: Optional[Number] = ...,
        without_loss: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much must be written off when an asset is worth less than it stands for in the books (IAS 36)?

        Gives the loss, above 0. What can be got back is the higher one of fair_value and value_in_use, or the only one given. The loss is book_value less that, and 0 when the book value is not higher. It first uses up a revaluation surplus of this asset; the rest goes into the profit. When more can be got back than stands in the books and without_loss is given, an earlier loss is made good: then the value is below 0, and the asset rises at most to without_loss. That is not for goodwill. Nothing is rounded.

        book_value: what the asset stands for in the books, not below 0
        fair_value: what a sale would bring, less the costs of selling
        value_in_use: what its use will bring, discounted to today; npv works it out
        surplus: the revaluation surplus of this asset in equity (default 0)
        without_loss: only after an earlier loss: what it would stand for today if that loss had never been booked
        """
    @overload
    def impairment(
        self,
        book_value: Number,
        *,
        fair_value: Optional[Number] = ...,
        value_in_use: Optional[Number] = ...,
        surplus: Optional[Number] = ...,
        without_loss: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def impairment_of_unit(
        self,
        goodwill: Number,
        assets: Rows,
        recoverable: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How is a loss shared among assets that earn money only together (IAS 36)?

        Gives the loss that is written off. The loss of the unit is goodwill + all book values - recoverable, and 0 when that is not above 0. It takes the goodwill first. The rest is shared in the ratio of the book values, but no asset goes below its least value; what one cannot take is shared again among the others. Each share is rounded, and the last asset that has room takes the difference. When all assets are at their least value, the rest is not written off; the working says how much that is.

        goodwill: the goodwill of the unit, not below 0
        assets: the other assets of the unit; 200 at most
        recoverable: what the whole unit can bring: the higher one of a sale less its costs and its use; not below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def impairment_of_unit(
        self,
        goodwill: Number,
        assets: Rows,
        recoverable: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def investment_property(
        self,
        model: Literal["fair", "cost"],
        opening: Number,
        rent: Number,
        *,
        costs: Optional[Number] = ...,
        added: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        years_left: Optional[Union[int, str]] = ...,
        residual: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a property that is let bring to the profit of a year (IAS 40)?

        Gives the part of the profit: rent - running costs, and then with model=fair + (closing - opening - added), and with model=cost - depreciation. The depreciation is (opening + added - residual) / years_left, rounded, and never below 0.

        model: how the property stands in the books
        opening: its value in the books at the start of the year, not below 0
        rent: the rent of the year
        costs: the running costs of the year (default 0)
        added: what was spent on it in the year and added to it (default 0)
        closing: only for model=fair: the fair value at the end of the year
        years_left: only for model=cost: the years left at the start of the year, this one included; from 1 to 200
        residual: only for model=cost: what it is still worth at the end, with the land (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def investment_property(
        self,
        model: Literal["fair", "cost"],
        opening: Number,
        rent: Number,
        *,
        costs: Optional[Number] = ...,
        added: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        years_left: Optional[Union[int, str]] = ...,
        residual: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def held_for_sale(
        self,
        book_value: Number,
        fair_value: Number,
        *,
        selling_costs: Optional[Number] = ...,
        earlier_loss: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """At what value does an asset stand that is to be sold soon (IFRS 5)?

        Gives its new value in the books: the lower one of book_value and fair_value - selling_costs. When the sale would bring more than the book value, an earlier loss can come back, at most earlier_loss. The working has the loss, or the gain below 0. From this day there is no depreciation. Nothing is rounded.

        book_value: what it stands for in the books now, not below 0
        fair_value: the price that can be got for it, not below 0
        selling_costs: the costs of selling, at most fair_value (default 0)
        earlier_loss: losses of value booked before that may come back; on the day when it is first held for sale, 0 (default 0)
        """
    @overload
    def held_for_sale(
        self,
        book_value: Number,
        fair_value: Number,
        *,
        selling_costs: Optional[Number] = ...,
        earlier_loss: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def living_assets(
        self,
        groups: Rows,
        *,
        taken: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did animals and plants gain in value in a year (IAS 41)?

        Gives the gain in the profit, rounded once: value now - value at the start + taken. For each group the value at the start is count_before x price_before, and the value now is count_now x price_now. The gain from prices is count_before x (price_same - price_before); all the rest of it is from growth, births, deaths and what was taken. So animals born in the year, with a count_before of 0, get no gain from prices: all they are worth counts as growth. All prices are less the costs of selling.

        groups: the animals or plants in groups of the same age or kind; 200 at most
        taken: the value of what was sold, milked or harvested in the year, on the day it was taken (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def living_assets(
        self,
        groups: Rows,
        *,
        taken: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def asset_pool(
        self,
        opening: Number,
        percent: Number,
        *,
        added: Optional[Number] = ...,
        added_part: Optional[Number] = ...,
        part_percent: Optional[Number] = ...,
        sold: Optional[Number] = ...,
        empty: Optional[Union[bool, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much is written off when assets of one kind are written down together in one pool or block?

        Gives the allowance of the year, rounded. The pool is opening + added + added_part - sold. Assets in added_part get only part_percent of the rate, and only as far as the pool is not smaller than added_part: allowance = (pool - low) x percent / 100 + low x percent / 100 x part_percent / 100, where low is the smaller one of added_part and pool. When sold is more than all the rest, the pool is 0 and the difference is a gain. When the pool is empty of assets, there is no allowance, and what is left of it is a loss. The working has the value carried to the next year, the gain and the loss.

        opening: the value of the pool at the start of the year, not below 0
        percent: the rate of the pool in percent a year, from 0 to 100
        added: the cost of assets added in the year that get the whole rate (default 0)
        added_part: the cost of assets added so late that they get only a part of the rate (default 0)
        part_percent: which part of the rate those get, in percent (default 50)
        sold: what the sale of assets of the pool brought in the year (default 0)
        empty: is no asset left in the pool at the end of the year? (default no)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def asset_pool(
        self,
        opening: Number,
        percent: Number,
        *,
        added: Optional[Number] = ...,
        added_part: Optional[Number] = ...,
        part_percent: Optional[Number] = ...,
        sold: Optional[Number] = ...,
        empty: Optional[Union[bool, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def first_adoption(
        self,
        items: Rows,
        *,
        tax_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What changes in equity when a company uses new accounting standards for the first time (IFRS 1)?

        Gives the change of the equity on the first day, after tax. For each item: new value - old value, and the other way round for a debt. The deferred tax is the sum of these x tax_percent / 100, rounded once, and it is taken off. For an asset the new value may be its fair value on that day, its old book value, or the value as if the new standards had always been used; that is your choice here.

        items: every item whose value changes; 200 at most
        tax_percent: the tax rate for the deferred tax on the changes, from 0 to 100 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def first_adoption(
        self,
        items: Rows,
        *,
        tax_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def asset_register(
        self,
        assets: Rows,
        from_: Date,
        *,
        by: Optional[Literal["days", "months"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do all assets of a company develop in a year: cost, additions, depreciation, sales and value at the end?

        Gives the value of all assets at the end of the year. One table has the assets by group and one has each asset, with cost and depreciation at the start, added, taken out, and at the end; a third one has the gain or loss of each sale. The day of buying counts, and the day of the sale does not. method=line: all depreciation until a day is (cost - residual) x time since buying / whole life, rounded, and the charge of the year is the difference of two such numbers; the life ends on the same day of the calendar after that many years, and nothing is written off after it. method=declining: each year of accounts takes the value at its start x percent / 100, for the part of the year in which the asset was there, rounded, and never below the residual value; the years before are worked out in the same way. method=none: no depreciation, as for land.

        assets: the assets; 1000 at most. An asset that was sold before the year is left out, one bought after the year is refused
        from_: the first day of the year of accounts; the year has 12 months, and all earlier years began on the same day
        by: how the time is counted (default days)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def asset_register(
        self,
        assets: Rows,
        from_: Date,
        *,
        by: Optional[Literal["days", "months"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def amortisation(
        self,
        cost: Number,
        *,
        life: Optional[Union[int, str]] = ...,
        legal_life: Optional[Union[int, str]] = ...,
        residual: Optional[Number] = ...,
        months: Optional[Union[int, str]] = ...,
        year: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much is written off each year from a patent, a licence or another intangible asset (IAS 38)?

        Gives the charge of that year; the table has all years. Equal parts over the life, or over legal_life when that is shorter or when it is given alone: (cost - residual) / life, rounded. When the first year has less than 12 months, it takes (cost - residual) / life x months / 12, rounded only at the end, and one more year follows at the end. The last year takes what is left. Without life and without legal_life nothing is written off, because its end cannot be seen; then the value is 0, and it must be tested for impairment every year.

        cost: what the asset cost, above 0
        life: how many years it will be used, from 1 to 200; leave it out when no end can be seen, or when only legal_life counts
        legal_life: how many years the contract or the law protects it
        residual: what it is still worth at the end, 0 most of the time (default 0)
        months: the months of the first year in which it was there, from 1 to 12 (default 12)
        year: for which year; 1 is the first one, and after the last one it is 0 (default 1)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def amortisation(
        self,
        cost: Number,
        *,
        life: Optional[Union[int, str]] = ...,
        legal_life: Optional[Union[int, str]] = ...,
        residual: Optional[Number] = ...,
        months: Optional[Union[int, str]] = ...,
        year: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def development_costs(
        self,
        costs: Rows,
        *,
        ready: Optional[Date] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which costs of research and development become an asset, and which are a cost of the year (IAS 38)?

        Gives the asset: all costs of the kind development on the day ready or later. Development before that day, all research and all other costs are costs of the year, and they never become an asset later. Without ready nothing becomes an asset. Nothing is rounded.

        costs: what was spent; 1000 at most
        ready: the first day on which all six conditions held: it can be finished, you mean to finish it, you can use or sell it, it will bring money, you have the means to finish it, and its costs can be measured
        """
    @overload
    def development_costs(
        self,
        costs: Rows,
        *,
        ready: Optional[Date] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def goodwill_impairment(
        self,
        goodwill: Number,
        net_assets: Number,
        recoverable: Number,
        *,
        owned_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is the goodwill of a part of a company still worth what it stands for, and if not, how much is written off (IAS 36)?

        Gives the goodwill that is written off in the books, rounded. Loss of the unit: goodwill / owned_percent x 100 + net_assets - recoverable, and 0 when that is not above 0. The goodwill takes as much of it as it can, and owned_percent of that is the loss in the books. What goes beyond the goodwill falls on the other assets; impairment_of_unit shares it out. A loss of goodwill never comes back.

        goodwill: the goodwill in the books, not below 0
        net_assets: the book value of all other assets of the unit, less its debts when recoverable is less them too
        recoverable: what the whole unit can bring: the higher one of a sale less its costs and its use; not below 0
        owned_percent: below 100 when the books hold only the goodwill of the part that you own: then it is first made up to the whole; above 0 (default 100)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def goodwill_impairment(
        self,
        goodwill: Number,
        net_assets: Number,
        recoverable: Number,
        *,
        owned_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def exploration_cost(
        self,
        places: Rows,
        method: Literal["successful", "full"],
        *,
        reserves: Optional[Number] = ...,
        produced: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which costs of searching for oil, gas or minerals become an asset (IFRS 6)?

        Gives the asset at the end of the year. method=successful: places where something was found, and places not decided yet, are an asset; dry ones and general surveys are a cost of the year. method=full: all of them are an asset. When reserves and produced are given, the asset without the places not decided yet is written off by what was taken out: x produced / reserves, rounded.

        places: what was spent, by place; 1000 at most
        method: which costs count; the law or the company's own rule says it
        reserves: how much was in the ground at the start of the year, above 0
        produced: how much was taken out in the year, from 0 to reserves
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def exploration_cost(
        self,
        places: Rows,
        method: Literal["successful", "full"],
        *,
        reserves: Optional[Number] = ...,
        produced: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def software_cost(
        self,
        costs: Rows,
        control: Union[bool, str],
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which costs of software or of a cloud service become an asset?

        Gives the asset before any charge. Own software (control=yes): building, setting up and tailoring are an asset (IAS 38). A cloud service that you only use (control=no): only building of your own code is an asset; setting up is a cost of the year; tailoring by the supplier that cannot be had without the service is paid ahead and spread over the years. Planning, training and running are always a cost of the year. The table also has the cost of the first year, with asset / years and paid ahead / years, each rounded.

        costs: what was spent; 1000 at most
        control: do you own the software, or can you take it and run it yourself?
        years: over how many years it is written off, or the time of the contract; from 1 to 200
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def software_cost(
        self,
        costs: Rows,
        control: Union[bool, str],
        years: Union[int, str],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def contract_revenue(
        self,
        promises: Rows,
        price: Number,
        *,
        billed: Optional[Numbers] = ...,
        changes: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does a contract with several promises become revenue, period by period (IFRS 15)?

        Gives the revenue of all periods together, which is the price with all its changes. The price is shared among the promises in the ratio of their own prices, as allocate_price does it: rounded shares, and the last one takes the difference. A promise is revenue in equal parts of the periods from its first to its last one; with from = until it is revenue in one go. A change of the price is shared in the same way, and what belongs to the work done before is made up for in the period of the change. For each promise and period: share of the price as it is then x periods done / all periods, rounded, less what was revenue before. The tables have the shares, the revenue of each period by promise, and each period's contract balance: all revenue until then less all that was billed until then. Above 0 it is a contract asset, below 0 a contract liability.

        promises: what the customer gets; 50 at most
        price: the price of the whole contract as it is expected at the start, with the part of a bonus or a penalty that counts; not below 0; variable_price works it out
        billed: what is billed in each period, in order; periods left out have 0
        changes: later changes of the expected price; 100 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def contract_revenue(
        self,
        promises: Rows,
        price: Number,
        *,
        billed: Optional[Numbers] = ...,
        changes: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def allocate_price(
        self,
        price: Number,
        promises: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How is one price split among several things that are sold together (IFRS 15)?

        Gives the discount: all own prices together less the price; below 0 when the whole costs more. The table has each share: price x own price / all own prices, rounded; the last one takes the difference that rounding leaves. At most one promise may come without an own price, when nobody knows it: it gets what is left of the price after the own prices of all others, and the discount is then 0; it is refused when nothing is left for it.

        price: the price of everything together, not below 0
        promises: what is sold; 200 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def allocate_price(
        self,
        price: Number,
        promises: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def variable_price(
        self,
        fixed: Number,
        cases: Rows,
        way: Literal["expected", "likely"],
        *,
        sure_percent: Optional[Number] = ...,
        returned_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of a price with a bonus, a penalty or returns counts as revenue (IFRS 15)?

        Gives the price that counts, rounded once at the end. The variable part is estimated from the cases: expected = every amount x its chance, added; likely = the amount with the highest chance (of two that are equal, the smaller amount). With sure_percent the estimate is cut to the largest amount of the cases that will be reached or passed with at least that chance, when the estimate is above it. Then returned_percent of fixed + variable part is taken off as a debt for returns. The working has each part.

        fixed: the part of the price that is certain, not below 0
        cases: the possible amounts of the variable part; 100 at most
        way: how the variable part is estimated
        sure_percent: how certain it must be that the amount is not taken back later, above 0 and at most 100; the standard says highly probable and gives no number
        returned_percent: how much of the price will be paid back for returned goods, in percent (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def variable_price(
        self,
        fixed: Number,
        cases: Rows,
        way: Literal["expected", "likely"],
        *,
        sure_percent: Optional[Number] = ...,
        returned_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def revenue_over_time(
        self,
        price: Number,
        done: Number,
        total: Number,
        *,
        before: Optional[Number] = ...,
        at_cost: Optional[Number] = ...,
        measurable: Optional[Union[bool, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much revenue belongs to this period when the work goes on over several periods (IFRS 15)?

        Gives the revenue of this period, rounded: all revenue until now less before. All revenue until now: at_cost + (price - at_cost) x (done - at_cost) / (total - at_cost), rounded. With measurable=no nobody can say how far the work is, but the costs will be paid: then all revenue until now is done, which is the cost until now, at most the price.

        price: the whole price, not below 0
        done: what was done until now, from the start: costs, hours or units; 30 for 30%
        total: all that will be done in the end, in the same unit; 100 for a percentage; above 0
        before: the revenue of all earlier periods (default 0)
        at_cost: costs in done and total for something big that was only bought and delivered, such as lifts; they bring revenue without any profit (default 0)
        measurable: can you say how far the work is? (default yes)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def revenue_over_time(
        self,
        price: Number,
        done: Number,
        total: Number,
        *,
        before: Optional[Number] = ...,
        at_cost: Optional[Number] = ...,
        measurable: Optional[Union[bool, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def construction_contract(
        self,
        price: Number,
        years: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does a building contract over several years stand in the books: revenue, profit, a loss to come, and what was billed?

        Gives the profit of the last year in the list. For each year: part done = all costs until then / (all costs until then + costs still to come); revenue until then = price x part done, rounded; the year's revenue is the difference. When all costs are higher than the price, the loss of the work still to do is booked at once as a provision: (all costs - price) less the loss until then. Profit = revenue - cost - change of that provision. The contract balance is all revenue less all that was billed: an asset above 0, a debt below 0.

        price: the price of the contract, above 0
        years: the years in order; 100 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def construction_contract(
        self,
        price: Number,
        years: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def financing_in_price(
        self,
        amount: Number,
        percent: Number,
        years: Union[int, str],
        paid: Literal["later", "earlier"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of a price is really interest, because it is paid much later or much earlier (IFRS 15)?

        Gives the revenue, rounded. paid=later: amount / (1 + percent / 100)^years, and the rest is interest income. paid=earlier: amount x (1 + percent / 100)^years, and the rest is an interest cost. The table has each year: the amount at its start, the interest of the year, rounded, and the amount at its end; the last year takes the difference. For a year or less the standard lets you leave it out.

        amount: what the customer really pays, above 0
        percent: the rate the two would agree on for a loan, in percent a year, from 0 to 1000
        years: how many whole years lie between the payment and the delivery, from 1 to 100
        paid: when the customer pays
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def financing_in_price(
        self,
        amount: Number,
        percent: Number,
        years: Union[int, str],
        paid: Literal["later", "earlier"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def loyalty_points(
        self,
        sales: Number,
        point_value: Number,
        expected: Number,
        *,
        used: Optional[Number] = ...,
        expected_now: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of the sales belongs to points that customers will use later (IFRS 15)?

        Gives what is still a debt for points: their share of the sales less the part already used. Their share: sales x points worth / (sales + points worth), rounded, where points worth = point_value x expected. Revenue from points until now: share x used / expected_now, rounded.

        sales: what the customers paid; also taken as the price of the goods alone; above 0
        point_value: what one point is worth to a customer, above 0
        expected: how many of the points will be used in the end, as it was thought when they were given; above 0
        used: how many of them were used until now, from 0 to expected_now (default 0)
        expected_now: how many will be used in the end, as it is thought now; left out, it is expected
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def loyalty_points(
        self,
        sales: Number,
        point_value: Number,
        expected: Number,
        *,
        used: Optional[Number] = ...,
        expected_now: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def warranty_provision(
        self,
        sold: Number,
        faults: Rows,
        *,
        opening: Optional[Number] = ...,
        spent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much must be set aside for repairs under warranty (IAS 37)?

        Gives the provision at the end: sold x the chance of each fault x its cost, added, and rounded once. The working also has the cost of the year: provision at the end - (opening - spent). This is for a warranty that the thing works as agreed; a warranty that is sold as a service of its own is a promise with its own price (IFRS 15).

        sold: how many pieces are still under warranty; 1 when the costs are for all of them together; not below 0
        faults: what can be wrong; 100 at most. Pieces without a fault need no row
        opening: the provision at the start of the year (default 0)
        spent: what the repairs of the year cost (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def warranty_provision(
        self,
        sold: Number,
        faults: Rows,
        *,
        opening: Optional[Number] = ...,
        spent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def contract_cost(
        self,
        amount: Number,
        periods: Union[int, str],
        done: Union[int, str],
        *,
        only_if_won: Optional[Union[bool, str]] = ...,
        still_expected: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is the cost of winning a contract, such as a commission, an asset or a cost of the year (IFRS 15)?

        Gives the asset that is left after done periods: amount - amount x done / periods, rounded. When still_expected is given and lower, the asset falls to it, and the difference is a loss. With only_if_won=no it was a cost at once, and the value is 0. The working has what was written off. For a year or less the standard lets you take it as a cost at once.

        amount: the cost, above 0
        periods: over how many periods the contract brings something, with renewals that are expected; from 1 to 10000
        done: how many of them have passed, from 0 to periods
        only_if_won: would this cost not be there if the contract had not been won? (default yes)
        still_expected: what the customer will still pay, less the costs still to come for it; not below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def contract_cost(
        self,
        amount: Number,
        periods: Union[int, str],
        done: Union[int, str],
        *,
        only_if_won: Optional[Union[bool, str]] = ...,
        still_expected: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def principal_or_agent(
        self,
        price: Number,
        supplier: Number,
        controls: Union[bool, str],
        responsible: Union[bool, str],
        stock_risk: Union[bool, str],
        sets_price: Union[bool, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is the whole price my revenue, or only my commission (IFRS 15)?

        Gives the revenue: the whole price when you control the goods or the service before the customer gets them (principal), and price - supplier when you do not (agent). Only controls decides. The three other answers are signs of control; the working says how many of them fit to your answer, and warns when most of them speak against it. The profit is the same both ways. Nothing is rounded.

        price: what the customer pays, not below 0
        supplier: what the other company gets of it, not below 0
        controls: do you control the goods or the service before the customer gets them?
        responsible: are you the one who must make it good when something is wrong?
        stock_risk: do you carry the loss when the goods are not sold or come back?
        sets_price: can you set the price yourself?
        """
    @overload
    def principal_or_agent(
        self,
        price: Number,
        supplier: Number,
        controls: Union[bool, str],
        responsible: Union[bool, str],
        stock_risk: Union[bool, str],
        sets_price: Union[bool, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def regulatory_balance(
        self,
        years: Rows,
        *,
        opening: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What may a company with prices set by the state still charge, or what must it give back (IFRS 14)?

        Gives the balance at the end of the last year: above 0 it may be charged later (an asset), below 0 it must be given back (a debt). Each year: balance at the start + interest on it (x percent / 100, rounded) + allowed - billed.

        years: the years in order; 200 at most
        opening: the balance before the first year; below 0 for a debt (default 0)
        percent: the interest that the state allows on the balance, in percent a year, not below 0 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def regulatory_balance(
        self,
        years: Rows,
        *,
        opening: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def current_tax(
        self,
        profit: Number,
        percent: Number,
        *,
        changes: Optional[Rows] = ...,
        losses: Optional[Number] = ...,
        credits: Optional[Number] = ...,
        earlier: Optional[Number] = ...,
        paid: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much tax belongs to the year, and how much of it is still to be paid (IAS 12)?

        Gives the current tax of the year in the profit: tax on the taxable income - credits + earlier. Taxable income: profit + all changes - losses; the losses take away at most the income, and below 0 it counts as 0. The tax is the taxable income x percent / 100, rounded, and the credits take away at most that tax. The working also has the loss left for later years, and what is still to be paid (above 0) or comes back (below 0) after paid.

        profit: the profit before tax in the books; below 0 for a loss
        percent: the tax rate in percent, from 0 to 100
        changes: what makes the taxable income different; 200 at most
        losses: losses of earlier years that may be used now, not below 0 (default 0)
        credits: what is taken off the tax itself, not below 0 (default 0)
        earlier: tax of earlier years that was booked too low; below 0 when it was too high (default 0)
        paid: what was paid for this year already (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def current_tax(
        self,
        profit: Number,
        percent: Number,
        *,
        changes: Optional[Rows] = ...,
        losses: Optional[Number] = ...,
        credits: Optional[Number] = ...,
        earlier: Optional[Number] = ...,
        paid: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def deferred_tax(
        self,
        items: Rows,
        percent: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What deferred tax comes from values that differ between the books and the tax law (IAS 12)?

        Gives the deferred tax of all items together: a debt above 0, an asset below 0. For something owned: (book value - tax value) x rate / 100; for something owed: (tax value - book value) x rate / 100; each item is rounded. The tables have each item, and then the debt, the asset, and the change since the year before in the profit and in equity. IAS 12 has exceptions that you must leave out of the list yourself: goodwill, most things whose first booking changed neither profit nor taxable income, and shares in companies of the group whose profits will not be paid out soon. Assets are counted in full; whether there will be enough income to use them is for you to judge, and loss_tax_asset helps with losses.

        items: everything with two different values; 500 at most
        percent: the tax rate that will hold when the difference ends, from 0 to 100
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def deferred_tax(
        self,
        items: Rows,
        percent: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def loss_tax_asset(
        self,
        losses: Rows,
        incomes: Rows,
        percent: Number,
        *,
        most_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of old losses may stand in the books as a tax asset (IAS 12)?

        Gives the tax asset: the losses that will be used x percent / 100, rounded once. Year by year, in the order of the years, the expected income takes losses, at most most_percent of it. A loss counts only in years after its own, up to and including its last year, and in each year the loss that ends first is used first (one without an end comes last, and of two that are equal the one that stands first). The table has each loss with what is used and what is not.

        losses: the losses that are left; 50 at most
        incomes: the taxable income expected in the coming years, with differences that turn round; 50 at most
        percent: the tax rate in percent, from 0 to 100
        most_percent: how much of an income the losses may take away, in percent, from 0 to 100 (default 100)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def loss_tax_asset(
        self,
        losses: Rows,
        incomes: Rows,
        percent: Number,
        *,
        most_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def tax_reconciliation(
        self,
        profit: Number,
        percent: Number,
        tax: Number,
        reasons: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Why is the tax in the books not the rate of the law times the profit (IAS 12)?

        Gives the real rate in percent: tax / profit x 100, with up to 15 decimals. The table begins with profit x percent / 100, then has each reason in money and in percent of the profit, then what none of them explains, and ends with the tax. A reason of the kind income counts with amount x percent / 100, one of the kind tax counts as it is. Each amount of money is rounded.

        profit: the profit before tax; not 0, and below 0 for a loss
        percent: the tax rate of the law in percent, from 0 to 100
        tax: the whole tax in the books, current and deferred; below 0 when it is an income
        reasons: what makes the difference; 200 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def tax_reconciliation(
        self,
        profit: Number,
        percent: Number,
        tax: Number,
        reasons: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def effective_tax_rate(
        self,
        profit: Number,
        tax: Number,
        *,
        paid: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which part of its profit does a company really pay as tax, in the books and in cash?

        Gives the rate in the books: tax / profit x 100, with up to 15 decimals. With paid the working also has the rate in cash, paid / profit x 100, and the difference of the two rates. A loss as profit is worked out too, with a note, because such a rate says little.

        profit: the profit before tax; not 0
        tax: the whole tax in the books, current and deferred; below 0 when it is an income
        paid: the tax really paid in the year, from the cash flow statement; below 0 when more came back
        """
    @overload
    def effective_tax_rate(
        self,
        profit: Number,
        tax: Number,
        *,
        paid: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def best_estimate(
        self,
        cases: Rows,
        way: Literal["expected", "likely"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How high is a provision when the amount is not certain (IAS 37)?

        Gives the provision, rounded once. way=expected, for many cases of one kind: every amount x its chance, added. way=likely, for one single case: when the chance of having to pay anything is not above 50%, the value is 0, and it is only told in the notes; otherwise it is the amount above 0 with the highest chance (of two that are equal, the larger one). The working has the chance of having to pay, and for likely also the expected value to compare with.

        cases: what can happen; 100 at most
        way: what kind of thing it is
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def best_estimate(
        self,
        cases: Rows,
        way: Literal["expected", "likely"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def discounted_provision(
        self,
        amount: Number,
        percent: Number,
        years: Union[int, str],
        *,
        price_rise: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a provision worth today when it must be paid only in some years (IAS 37)?

        Gives the provision today, rounded: amount x (1 + price_rise / 100)^years / (1 + percent / 100)^years. When price_rise is given, the amount that will be paid is rounded first; without it, amount is taken as it is. The table has each year: the provision at its start, the interest of the year, rounded, which is a finance cost, and the provision at its end; the last year takes the difference, so it ends exactly at the amount to be paid.

        amount: what must be paid, above 0: at the prices of that day, or at today's prices when you give price_rise
        percent: the rate before tax in percent a year, from 0 to 1000
        years: in how many whole years it is paid, from 1 to 200
        price_rise: by how many percent a year the cost will rise, from 0 to 1000; only when amount is at today's prices (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def discounted_provision(
        self,
        amount: Number,
        percent: Number,
        years: Union[int, str],
        *,
        price_rise: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def onerous_contract(
        self,
        income: Number,
        cost: Number,
        *,
        exit: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much must be set aside for a contract that will lose money (IAS 37)?

        Gives the provision: the smaller one of the loss when the contract is carried out, cost - income, and the price for getting out of it, exit. It is 0 when the income covers the cost. Nothing is rounded and nothing is discounted; give amounts of today when the contract is long.

        income: what the contract will still bring, not below 0
        cost: what it will still cost to carry it out, with the costs that belong straight to it; not below 0
        exit: what it costs to get out of it; left out, there is no way out
        """
    @overload
    def onerous_contract(
        self,
        income: Number,
        cost: Number,
        *,
        exit: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def site_restoration(
        self,
        amount: Number,
        percent: Number,
        years: Union[int, str],
        *,
        asset: Optional[Number] = ...,
        after: Optional[Union[int, str]] = ...,
        new_amount: Optional[Number] = ...,
        new_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does the later cost of clearing a site stand in the books (IAS 16, IAS 37, IFRIC 1)?

        Gives the provision: today's value of the cost, amount / (1 + percent / 100)^years, rounded; with a change, the new provision on the day of the change, new_amount / (1 + new_percent / 100)^(years - after), rounded. On the first day the provision is added to the cost of the asset. The table has each year: the interest on the provision (the last year takes the difference), the depreciation of the asset in equal parts over the years, rounded, and both values at the end. On the day of a change, at the end of the year after, the difference of the two provisions goes to the asset, and the depreciation is worked out anew over the years left. When the provision falls by more than the asset stands for, the asset becomes 0, and the rest is income.

        amount: what the clearing will cost when it is done, above 0
        percent: the rate before tax in percent a year, from 0 to 1000
        years: in how many whole years it is done; also the life of the asset; from 1 to 200
        asset: what the asset itself cost, without the clearing (default 0)
        after: only for a change: at the end of which year it comes, from 1 to years - 1
        new_amount: only for a change: what the clearing will cost, as it is thought now; not below 0. Left out, it stays
        new_percent: only for a change: the new rate. Left out, it stays
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def site_restoration(
        self,
        amount: Number,
        percent: Number,
        years: Union[int, str],
        *,
        asset: Optional[Number] = ...,
        after: Optional[Union[int, str]] = ...,
        new_amount: Optional[Number] = ...,
        new_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def events_after(
        self,
        profit: Number,
        year_end: Date,
        approved: Date,
        events: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What happens after the end of the year: which events change the accounts, and which are only told (IAS 10)?

        Gives the profit with all events that change the accounts. An event counts from the day after year_end until and including approved. It changes the accounts when what it shows was there at the end of the year already (existed=yes), such as a customer who was broke; otherwise it is only told in the notes, such as a fire or a dividend. An event after approved belongs to the next accounts. One on or before year_end is refused, because it belongs in the accounts anyway. Nothing is rounded and no tax is worked out. The table says for each event what to do.

        profit: the profit before these events; below 0 for a loss
        year_end: the last day of the year
        approved: the day on which the accounts are approved, after year_end
        events: what happened; 200 at most
        """
    @overload
    def events_after(
        self,
        profit: Number,
        year_end: Date,
        approved: Date,
        events: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def restated_earnings_per_share(
        self,
        years: Rows,
        event: Literal["bonus", "split", "rights"],
        new: Number,
        held: Number,
        *,
        price: Optional[Number] = ...,
        market: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What were the earnings per share of earlier years, when shares are counted as after a bonus issue, a split or a rights issue (IAS 33)?

        Gives the earnings per share of the last year in the list, restated and rounded: profit / (shares x factor). The factor is for bonus (held + new) / held; for split new / held; for rights market / price after the issue, where that price is (held x market + new x price) / (held + new). The table has each year before and after. All years in the list must lie before the event; factors are not rounded.

        years: the earlier years; 50 at most
        event: what happened
        new: the new shares in the ratio, above 0: for a split the number that takes the place of held
        held: the held shares in the ratio, above 0
        price: only for rights: the price of a new share, not below 0
        market: only for rights: the market price just before the rights were given, above price
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def restated_earnings_per_share(
        self,
        years: Rows,
        event: Literal["bonus", "split", "rights"],
        new: Number,
        held: Number,
        *,
        price: Optional[Number] = ...,
        market: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def share_issue(
        self,
        shares: Union[int, str],
        face: Number,
        price: Number,
        *,
        steps: Optional[Rows] = ...,
        costs: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What goes into share capital and what into the premium when shares are issued, also when they are paid in steps?

        Gives the cash that came in, less the costs of the issue. Without steps the whole price is paid at once. With steps each one asks for an amount per share; the part named premium goes into the share premium, and the rest into the share capital. Shares that did not pay a step leave arrears. The costs are taken off the share premium (IAS 32). The working has capital, premium, arrears and equity; the table has each step. Nothing is rounded.

        shares: how many shares are issued, above 0
        face: the face value of one share, above 0
        price: the issue price of one share, at least the face value
        steps: how the price is paid; 20 at most. All steps together must not be more than the price, and the capital in them not more than the face value
        costs: the costs of the issue, not below 0 (default 0)
        """
    @overload
    def share_issue(
        self,
        shares: Union[int, str],
        face: Number,
        price: Number,
        *,
        steps: Optional[Rows] = ...,
        costs: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def share_buyback_books(
        self,
        shares: Union[int, str],
        price: Number,
        face: Number,
        way: Literal["cancelled", "kept"],
        *,
        costs: Optional[Number] = ...,
        premium: Optional[Number] = ...,
        reserves: Optional[Number] = ...,
        reserve: Optional[Union[bool, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What changes in equity when a company buys back its own shares?

        Gives the cash that goes out, and by which equity falls: shares x price + costs. way=kept: all of it stands as one amount taken off equity (IAS 32), and no account changes. way=cancelled: the capital falls by shares x face; what was paid above it, with the costs, is taken from the share premium as far as it lasts, and then from the other reserves. When price and costs together are less than the face value, nothing is taken from them: the difference is a capital reserve of its own, and the line from other reserves is below 0. With reserve=yes the law asks for a redemption reserve: an amount like the capital that fell moves into it from the other reserves. Nothing is rounded; it is refused when the reserves are not enough.

        shares: how many shares are bought back, above 0
        price: what is paid for one share, above 0
        face: the face value of one share, above 0
        way: what happens to the shares
        costs: the costs and taxes of the buyback (default 0)
        premium: the share premium the company has (default 0)
        reserves: the other reserves that may be used for it (default 0)
        reserve: for way=cancelled: does the law ask for a redemption reserve? (default no)
        """
    @overload
    def share_buyback_books(
        self,
        shares: Union[int, str],
        price: Number,
        face: Number,
        way: Literal["cancelled", "kept"],
        *,
        costs: Optional[Number] = ...,
        premium: Optional[Number] = ...,
        reserves: Optional[Number] = ...,
        reserve: Optional[Union[bool, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bonus_issue(
        self,
        shares: Union[int, str],
        new: Union[int, str],
        held: Union[int, str],
        face: Number,
        reserves: Rows,
        *,
        market: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many shares are given out in a bonus issue, and which reserves become capital?

        Gives the amount that moves from reserves into share capital: new shares x face. New shares: shares x new / held, cut to whole shares. The reserves are used in the order of the list. With market the working also has the price after the issue, market x shares / all shares after it, rounded. Equity as a whole stays the same. It is refused when the reserves are not enough.

        shares: how many shares there are, above 0
        new: how many new shares are given for the held ones, above 0
        held: for how many held shares, above 0
        face: the face value of one share, above 0
        reserves: the reserves that may be used, in the order in which they are used; 20 at most
        market: the market price of a share before it
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def bonus_issue(
        self,
        shares: Union[int, str],
        new: Union[int, str],
        held: Union[int, str],
        face: Number,
        reserves: Rows,
        *,
        market: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rights_issue(
        self,
        held: Number,
        new: Number,
        price: Number,
        market: Number,
        *,
        shares: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a share worth after a rights issue, and what is a right worth?

        Gives the price of a share after the issue, in theory (the theoretical ex-rights price): (held x market + new x price) / (held + new), rounded. The working also has the value of the right that belongs to one held share, market - that price, and the gain on one new share, that price - price; both are worked out exactly and then rounded. With shares it has what the holder can buy (cut to whole shares), what that costs, and what all rights are worth when they are sold.

        held: the held shares in the ratio: for 1 new share for 5 held ones, 5; above 0
        new: the new shares in the ratio, above 0
        price: the price of a new share, not below 0
        market: the market price of a share with its right, above 0
        shares: how many shares a holder has
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def rights_issue(
        self,
        held: Number,
        new: Number,
        price: Number,
        market: Number,
        *,
        shares: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def preference_redemption(
        self,
        amount: Number,
        profits: Number,
        reserve: Union[bool, str],
        *,
        premium: Optional[Number] = ...,
        new_shares: Optional[Number] = ...,
        share_premium: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What happens in the books when preference shares are paid back?

        Gives the cash that is paid: amount + premium. With reserve=yes the law protects the capital: what is not replaced by the face value of new shares, amount - new_shares and never below 0, moves from the profits into a redemption reserve; with reserve=no nothing moves. The premium is taken from the share premium as far as it lasts, and then from the profits. The working has the reserve, the profits left and the share premium left. Nothing is rounded; it is refused when the profits are not enough.

        amount: the face value of the shares that are paid back, above 0
        profits: the profits that may be used, not below 0
        reserve: does the law ask for a redemption reserve?
        premium: what is paid on top of the face value, for all of them (default 0)
        new_shares: the face value of new shares issued to pay for it (default 0)
        share_premium: the share premium that may be used (default 0)
        """
    @overload
    def preference_redemption(
        self,
        amount: Number,
        profits: Number,
        reserve: Union[bool, str],
        *,
        premium: Optional[Number] = ...,
        new_shares: Optional[Number] = ...,
        share_premium: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def debenture_redemption(
        self,
        face: Number,
        paid: Number,
        *,
        book_value: Optional[Number] = ...,
        reserve_percent: Optional[Number] = ...,
        reserve_there: Optional[Number] = ...,
        profits: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What happens in the books when debentures are paid back?

        Gives the gain, or the loss below 0: book_value - paid. When a law asks for a reserve, the working also has the reserve needed, face x reserve_percent / 100, rounded, what must still be moved into it from the profits (never below 0), the profits left, and that the whole reserve goes back when all is paid. It is refused when the profits are not enough.

        face: the face value of the debentures, above 0
        paid: what is paid for them, with any premium and costs; not below 0
        book_value: what they stand for in the books on that day; left out, it is the face value
        reserve_percent: how much of the face value the law wants in a reserve before they are paid back, in percent, from 0 to 100 (default 0)
        reserve_there: what is in that reserve already (default 0)
        profits: the profits that may be moved into it (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def debenture_redemption(
        self,
        face: Number,
        paid: Number,
        *,
        book_value: Optional[Number] = ...,
        reserve_percent: Optional[Number] = ...,
        reserve_there: Optional[Number] = ...,
        profits: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def share_forfeiture(
        self,
        shares: Union[int, str],
        called: Number,
        paid: Number,
        *,
        reissued: Optional[Union[int, str]] = ...,
        reissue_price: Optional[Number] = ...,
        credited: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What happens in the books when shares are taken back because a call was not paid, and then sold again?

        Gives what goes into the capital reserve: reissued x (paid - discount), where discount = credited - reissue_price, and 0 when the new price is not lower. On the day they are taken back, the capital falls by shares x called, the arrears of shares x (called - paid) are gone, and shares x paid stands as forfeited shares. The discount must not be more than paid. What is paid above credited is share premium. The working has each of these, and what is left in forfeited shares for those not sold again. All amounts per share are without premium. Nothing is rounded.

        shares: how many shares are taken back, above 0
        called: how much of the face value was asked for until then, for one share; above 0
        paid: how much of that the holder had paid, for one share; from 0 to below called
        reissued: how many of them are sold again, from 0 to shares (default 0)
        reissue_price: the price of one of them when sold again (default 0)
        credited: how much counts as paid on one of them after that, such as the whole face value; left out, it is called
        """
    @overload
    def share_forfeiture(
        self,
        shares: Union[int, str],
        called: Number,
        paid: Number,
        *,
        reissued: Optional[Union[int, str]] = ...,
        reissue_price: Optional[Number] = ...,
        credited: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def underwriting(
        self,
        shares: Union[int, str],
        underwriters: Rows,
        applied: Union[int, str],
        *,
        firm: Optional[Literal["marked", "unmarked"]] = ...,
        price: Optional[Number] = ...,
        commission_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many shares must each underwriter take when an issue is not fully taken up, and what does each one get?

        Gives the number of shares that all underwriters must take, without the firm ones. Each one starts with the shares underwritten. Applications without a mark (applied less all marked ones) are shared among all in the ratio of the shares underwritten; then each one's marked applications come off. When somebody is then below 0, that surplus is shared among the others in the same ratio, again and again until nobody is below 0. Each time the shares of the applications are cut to whole numbers, and the last one in the list among those who share gets what is left over. firm=marked: each one's firm shares come off like marked ones; firm=unmarked: all firm shares are added to the applications without a mark. The table has each step, the shares with the firm ones, and the commission: shares underwritten x price x commission_percent / 100, rounded.

        shares: how many shares are offered, above 0
        underwriters: the underwriters; 50 at most. Together they must underwrite exactly all shares; what nobody underwrites is a row for the company itself
        applied: all applications of the public, with the marked ones and without the firm ones
        firm: how the firm shares count (default marked)
        price: the issue price of one share, for the commission (default 0)
        commission_percent: the commission in percent, from 0 to 100 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def underwriting(
        self,
        shares: Union[int, str],
        underwriters: Rows,
        applied: Union[int, str],
        *,
        firm: Optional[Literal["marked", "unmarked"]] = ...,
        price: Optional[Number] = ...,
        commission_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def sweat_equity(
        self,
        shares: Union[int, str],
        value: Number,
        face: Number,
        *,
        price: Optional[Number] = ...,
        years: Optional[Union[int, str]] = ...,
        leave_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do shares cost that are given for work or know-how instead of money (IFRS 2)?

        Gives the whole cost: shares that are expected to stay x (value - price), rounded. Those are shares x (100 - leave_percent) / 100, not rounded. The cost is spread over the years in equal parts: all cost until a year = whole cost x year / years, rounded, and the year's cost is the difference. For know-how the same amount is an asset and not a cost. The working has the cash, and when the shares are issued the share capital (x face) and the premium (x (value - face)). A face value above value is worked out too: the premium is then below 0, and a note says that this is strange. The value of one share is that of the day on which they are promised, and it is not changed later.

        shares: how many shares are given, above 0
        value: what one share is worth on the day they are promised, above 0
        face: the face value of one share, above 0
        price: what the person pays for one share, from 0 to value (default 0)
        years: for how many years the person must stay; 0 when the work is done already; 50 at most (default 0)
        leave_percent: how many of the shares are expected to be lost because people leave, in percent, from 0 to below 100 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def sweat_equity(
        self,
        shares: Union[int, str],
        value: Number,
        face: Number,
        *,
        price: Optional[Number] = ...,
        years: Optional[Union[int, str]] = ...,
        leave_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def purchase_price(
        self,
        cash: Number,
        *,
        shares: Optional[Number] = ...,
        share_price: Optional[Number] = ...,
        later: Optional[Number] = ...,
        later_percent: Optional[Number] = ...,
        later_years: Optional[Union[int, str]] = ...,
        earn_out: Optional[Number] = ...,
        other: Optional[Number] = ...,
        costs: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a buyer pay for a company, in the sense of the books (IFRS 3)?

        Gives the price (consideration transferred): cash + shares x share_price + what is paid later, at today's value + earn_out + other. What is paid later: later / (1 + later_percent / 100)^later_years. The shares and the later payment are each rounded, and then all is added. The costs of the deal are not a part of the price: they go into the profit, and the working shows them only.

        cash: the money that is paid at once, not below 0
        shares: how many own shares are given, not below 0 (default 0)
        share_price: what one of them is worth on the day control begins, not below 0 (default 0)
        later: money that is paid later for certain, not below 0 (default 0)
        later_percent: the yearly rate that brings it to today's value, from 0 to 1000 (default 0)
        later_years: in how many years it is paid, at most 200 (default 0)
        earn_out: what may have to be paid when goals are met, at its fair value today and not at its most; not below 0 (default 0)
        other: the fair value of anything else that is given; not below 0 (default 0)
        costs: fees of lawyers, banks and auditors; not below 0 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def purchase_price(
        self,
        cash: Number,
        *,
        shares: Optional[Number] = ...,
        share_price: Optional[Number] = ...,
        later: Optional[Number] = ...,
        later_percent: Optional[Number] = ...,
        later_years: Optional[Union[int, str]] = ...,
        earn_out: Optional[Number] = ...,
        other: Optional[Number] = ...,
        costs: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def fair_value_allocation(
        self,
        price: Number,
        items: Rows,
        *,
        others_value: Optional[Number] = ...,
        tax_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What was found in a company that was bought, at which values, and how much goodwill is left (purchase price allocation, IFRS 3)?

        Gives the goodwill: price + others_value - the fair values of all items + deferred tax. Below 0 it is a gain from a cheap purchase. Each item that the company has is above 0, and each one that it owes is below 0. Deferred tax is (all fair values - all book values) x tax_percent / 100, rounded: a liability when above 0, an asset when below 0; for that the book values count as the values for the tax law, and goodwill gets no deferred tax. The table has each item with its book value, its fair value and the difference, then deferred tax, and the net assets as the total.

        price: what was paid, not below 0
        items: what the company has and owes; also what was not in its own books, such as a brand, with a book value of 0. 200 at most
        others_value: the share of outside owners in the company, as it is put into the books; 0 when all of it is bought (default 0)
        tax_percent: the tax rate for deferred tax, from 0 to 100 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def fair_value_allocation(
        self,
        price: Number,
        items: Rows,
        *,
        others_value: Optional[Number] = ...,
        tax_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def goodwill(
        self,
        price: Number,
        net_assets: Number,
        *,
        owned_percent: Optional[Number] = ...,
        others_value: Optional[Number] = ...,
        old_share: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much goodwill comes from buying a company?

        Gives the goodwill: price + the share of the outside owners + old_share - net_assets (IFRS 3, paragraph 32). Below 0 it is a gain from a cheap purchase. The share of the outside owners is others_value, or net_assets x (100 - owned_percent) / 100, rounded; with others_value and owned_percent=100 it is refused.

        price: what was paid for the shares bought now, not below 0
        net_assets: the fair value of what the company owns less what it owes on that day, without goodwill, all of it and not only the part that is bought; it can be below 0
        owned_percent: how much of the company the buyer owns after the purchase, with old shares, above 0 and at most 100 (default 100)
        others_value: what the share of the outside owners is worth on that day, not below 0 (full goodwill). Left out, they get their part of net_assets (partial goodwill)
        old_share: the fair value of shares that the buyer had before, not below 0 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def goodwill(
        self,
        price: Number,
        net_assets: Number,
        *,
        owned_percent: Optional[Number] = ...,
        others_value: Optional[Number] = ...,
        old_share: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bargain_purchase(
        self,
        price: Number,
        net_assets: Number,
        *,
        others: Optional[Number] = ...,
        old_share: Optional[Number] = ...,
        corrections: Optional[Rows] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How large is the gain when a company is bought for less than it is worth?

        Gives the gain: net_assets + corrections - price - others - old_share, and 0 when that is not above 0, because then the rest is goodwill and the working shows it. IFRS 3 (paragraph 36) wants everything looked at again first; corrections has what that changed. Under IFRS the gain goes into the profit; some laws put it into equity. Nothing is rounded.

        price: what was paid, not below 0
        net_assets: the fair value of what the company owns less what it owes on that day, without goodwill, all of it and not only the part that is bought; it can be below 0
        others: the share of outside owners, as it is put into the books; not below 0 (default 0)
        old_share: the fair value of shares that the buyer had before, not below 0 (default 0)
        corrections: what the second look changed; 100 at most
        """
    @overload
    def bargain_purchase(
        self,
        price: Number,
        net_assets: Number,
        *,
        others: Optional[Number] = ...,
        old_share: Optional[Number] = ...,
        corrections: Optional[Rows] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def minority_interest(
        self,
        owned_percent: Number,
        opening: Number,
        profit: Number,
        *,
        corrections: Optional[Number] = ...,
        other_income: Optional[Number] = ...,
        dividends: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What belongs to the outside owners of a company in the group?

        Gives the share of the outside owners (non-controlling interest) at the end of the year: opening + their part of the profit + their part of other_income - their part of the dividends. Their part is (100 - owned_percent) / 100, each one rounded. The profit for it is profit + corrections. It may fall below 0, because outside owners bear losses too (IFRS 10, B94).

        owned_percent: how much of the company the group owns, from 0 to 100
        opening: the share of the outside owners at the start of the year, or on the day of the purchase
        profit: the profit of the company for the year, below 0 for a loss
        corrections: what the group changes in that profit: below 0 for extra depreciation on fair values and for profit in goods that this company sold inside the group and that are still in stock (default 0)
        other_income: its other comprehensive income (default 0)
        dividends: all dividends that the company paid, not below 0 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def minority_interest(
        self,
        owned_percent: Number,
        opening: Number,
        profit: Number,
        *,
        corrections: Optional[Number] = ...,
        other_income: Optional[Number] = ...,
        dividends: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def intragroup_removal(
        self,
        companies: Rows,
        inside: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is left of sales, costs and debts when deals inside the group are taken out?

        Gives the sales of the group: all sales less the sales inside. The table has sales, costs, gross profit, receivables and payables, for each company, what is taken out, and the group. Costs of the group: all costs - sales inside + in_stock of all deals - in_opening of all deals. Receivables and payables both fall by unpaid. Nothing is rounded. It is refused when a company's sales, receivables or payables are smaller than what is taken out of them.

        companies: the companies of the group; 50 at most
        inside: the deals inside the group; 200 at most
        """
    @overload
    def intragroup_removal(
        self,
        companies: Rows,
        inside: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def unrealised_profit(
        self,
        in_stock: Number,
        percent: Number,
        of: Literal["price", "cost"],
        *,
        seller: Optional[Literal["parent", "subsidiary"]] = ...,
        owned_percent: Optional[Number] = ...,
        opening_stock: Optional[Number] = ...,
        tax_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much profit is still in goods that one company of a group sold to another one?

        Gives the profit in the goods that are still in stock at the end, rounded: in_stock x percent / 100 when percent is a part of the price, and in_stock x percent / (100 + percent) when it was put on the cost. The working also has the same for opening_stock, the change of the year (end - start, by which the profit of the group is smaller), who bears the change, and the deferred tax on the profit at the end. seller=parent: the owners of the parent bear all of it. seller=subsidiary: outside owners bear the change x (100 - owned_percent) / 100, rounded.

        in_stock: the goods still there at the end, at the price inside the group; not below 0
        percent: the profit of the seller, from 0; at most 100 with of=price and at most 1000 with of=cost
        of: what the percentage is taken of
        seller: who sold (default parent)
        owned_percent: how much of the subsidiary the group owns, from 0 to 100 (default 100)
        opening_stock: the goods that were there at the start, at the price inside the group; not below 0 (default 0)
        tax_percent: the tax rate of the buyer, for deferred tax; from 0 to 100 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def unrealised_profit(
        self,
        in_stock: Number,
        percent: Number,
        of: Literal["price", "cost"],
        *,
        seller: Optional[Literal["parent", "subsidiary"]] = ...,
        owned_percent: Optional[Number] = ...,
        opening_stock: Optional[Number] = ...,
        tax_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def step_acquisition(
        self,
        old_percent: Number,
        old_book: Number,
        old_fair: Number,
        new_percent: Number,
        price: Number,
        net_assets: Number,
        *,
        others_value: Optional[Number] = ...,
        recycled: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What happens when a buyer who has some shares buys more and gets control (IFRS 3)?

        Gives the goodwill: price + old_fair + the share of the outside owners - net_assets; below 0 it is a gain from a cheap purchase. The outside owners have 100 - old_percent - new_percent; their share is others_value, or that part of net_assets, rounded. The working also has the gain or loss on the old shares, old_fair - old_book + recycled, which goes into the profit.

        old_percent: how much the buyer had before, above 0
        old_book: what these shares stand for in the books, not below 0
        old_fair: their fair value on the day control begins, not below 0
        new_percent: how much is bought now, above 0; together at most 100
        price: what is paid for it, not below 0
        net_assets: the fair value of what the company owns less what it owes on that day, without goodwill, all of it and not only the part that is bought; it can be below 0
        others_value: what the share of the outside owners is worth on that day, not below 0 (full goodwill). Left out, they get their part of net_assets (partial goodwill)
        recycled: earlier gains in equity (other comprehensive income) that now go to the profit, below 0 for losses; for shares kept at fair value through equity it is 0, because they never go there (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def step_acquisition(
        self,
        old_percent: Number,
        old_book: Number,
        old_fair: Number,
        new_percent: Number,
        price: Number,
        net_assets: Number,
        *,
        others_value: Optional[Number] = ...,
        recycled: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def part_disposal(
        self,
        price: Number,
        net_assets: Number,
        *,
        goodwill: Optional[Number] = ...,
        others: Optional[Number] = ...,
        kept_value: Optional[Number] = ...,
        recycled: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the gain when so much of a company is sold that control is lost (IFRS 10)?

        Gives the gain for the owners of the parent, below 0 for a loss: price + kept_value + others - net_assets - goodwill + recycled. The part that is kept starts again at its fair value. Nothing is rounded. When control stays, there is no gain in the profit; ownership_change does that.

        price: what is received for the part sold, less the costs of the sale; not below 0
        net_assets: all net assets of the company in the accounts of the group on that day, without goodwill, 100% of them; can be below 0
        goodwill: the goodwill of the company that is still in the accounts of the group, not below 0 (default 0)
        others: the share of the outside owners on that day; it goes away; can be below 0 (default 0)
        kept_value: the fair value of the shares that are kept; 0 when everything is sold (default 0)
        recycled: gains in equity (other comprehensive income) of this company that now go to the profit, such as the currency translation reserve; below 0 for losses (default 0)
        """
    @overload
    def part_disposal(
        self,
        price: Number,
        net_assets: Number,
        *,
        goodwill: Optional[Number] = ...,
        others: Optional[Number] = ...,
        kept_value: Optional[Number] = ...,
        recycled: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def ownership_change(
        self,
        before_percent: Number,
        after_percent: Number,
        price: Number,
        *,
        others: Optional[Number] = ...,
        net_assets: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What changes when the parent buys or sells a part of a company and keeps control (IFRS 10, paragraph 23)?

        Gives what is added to the equity of the parent's owners, below 0 when it falls. Nothing goes into the profit. When more is bought: others x (after_percent - before_percent) / (100 - before_percent) - price. When a part is sold: price - net_assets x (before_percent - after_percent) / 100. The amount that moves between the owners and the outside owners is rounded. The working also has the share of the outside owners afterwards.

        before_percent: how much the parent owned before, above 0 and at most 100
        after_percent: how much it owns afterwards, above 0 and at most 100; not the same as before
        price: what is paid or received, not below 0
        others: the share of the outside owners before, as it stands in the accounts; 0 when before_percent is 100 (default 0)
        net_assets: needed when a part is sold: all net assets of the company in the accounts of the group, with the goodwill when the outside owners get a part of it
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def ownership_change(
        self,
        before_percent: Number,
        after_percent: Number,
        price: Number,
        *,
        others: Optional[Number] = ...,
        net_assets: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def reverse_acquisition(
        self,
        parent_shares: Number,
        new_shares: Number,
        target_shares: Number,
        target_price: Number,
        net_assets: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What was paid, and how much goodwill is there, when the company that gives out the shares is really the one that was taken over (IFRS 3, B19 to B27)?

        Gives the goodwill: price - net_assets, below 0 for a gain. The company that gives out shares (the legal parent) counts as bought, and the other one as the buyer. The price is what the real buyer would have had to give for the same result: target_shares x parent_shares / new_shares of its own shares, times target_price; rounded once. All owners of the target must have exchanged their shares. The working also has the part of all shares that the owners of the target hold afterwards.

        parent_shares: the shares of the legal parent before the deal, above 0
        new_shares: the shares that it gives to the owners of the other company, above 0
        target_shares: the shares of the other company, the real buyer, above 0
        target_price: what one share of the other company is worth, above 0
        net_assets: the fair value of what the legal parent owns less what it owes, without goodwill; can be below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def reverse_acquisition(
        self,
        parent_shares: Number,
        new_shares: Number,
        target_shares: Number,
        target_price: Number,
        net_assets: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def equity_method(
        self,
        cost: Number,
        percent: Number,
        net_assets: Number,
        years: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a share in an associate stand for in the books, year by year (IAS 28)?

        Gives the value in the books at the end of the last year. First day: the cost, or percent of net_assets (rounded) when that is more; the difference is then a gain of the first year. Each year, in this order: + percent of the profit, + percent of other_income (each rounded), - percent of the dividends (rounded), - impairment. The value never falls below 0. A loss that is too much for it is only noted, and later gains first make up for what was noted before they count again. Where the dividends are more than what is left, the rest is income. An impairment may not be more than the value. The table has each year, and a goodwill inside the cost is in the working; it is not written off by itself.

        cost: what the shares cost, not below 0
        percent: how much of the associate is owned, above 0 and at most 100; most of the time from 20 to 50
        net_assets: the fair value of all net assets of the associate on the day of the purchase; can be below 0
        years: the years in order; 100 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def equity_method(
        self,
        cost: Number,
        percent: Number,
        net_assets: Number,
        years: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def joint_venture(
        self,
        percent: Number,
        cash: Number,
        profit: Number,
        *,
        dividends: Optional[Number] = ...,
        asset_book: Optional[Number] = ...,
        asset_fair: Optional[Number] = ...,
        life: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a share in a joint venture stand for in the books, when a part of it was paid with an asset (IFRS 11, IAS 28)?

        Gives the value in the books at the end of the first year, by the equity method: cash + asset_fair - own part of the gain + percent of the profit + the own part that counts this year - percent of the dividends. The gain on the asset is asset_fair - asset_book; the own part of it, gain x percent / 100, has not been earned yet, and it counts over the life of the asset in equal parts, one of them each year (own part / life). A loss counts at once and in full. The working has the gain that counts on the first day. The own part, each part of a year, of the profit and of the dividends is rounded. The value does not fall below 0, and a note says what is left out.

        percent: the share in the joint venture, above 0 and below 100
        cash: the money that was paid in, not below 0
        profit: the whole profit of the joint venture in the year, below 0 for a loss
        dividends: all dividends that it paid, not below 0 (default 0)
        asset_book: what the asset that was brought in stood for in your books, not below 0 (default 0)
        asset_fair: its fair value, not below 0 (default 0)
        life: over how many years the joint venture uses the asset, at most 200; 0 when nothing counts this year, as for land (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def joint_venture(
        self,
        percent: Number,
        cash: Number,
        profit: Number,
        *,
        dividends: Optional[Number] = ...,
        asset_book: Optional[Number] = ...,
        asset_fair: Optional[Number] = ...,
        life: Optional[Union[int, str]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def joint_operation(
        self,
        percent: Number,
        lines: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does a part of a joint operation stand in the own books, line by line (IFRS 11, paragraph 20)?

        Gives the profit with the part of the joint operation: all income less all expenses. Each line is the own amount + joint x its percentage / 100, the part rounded. The table has each line, and the working has assets, liabilities, equity, income and expenses. A line whose share is another one in the contract has its own percentage.

        percent: the share in the joint operation, from 0 to 100
        lines: the lines; 500 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def joint_operation(
        self,
        percent: Number,
        lines: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def common_control_merger(
        self,
        lines: Rows,
        *,
        new_capital: Optional[Number] = ...,
        cash: Optional[Number] = ...,
        cash_line: Optional[str] = ...,
        between: Optional[Number] = ...,
        receivable_line: Optional[str] = ...,
        payable_line: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do the books look after two companies of the same owner are merged (pooling of interests)?

        Gives what the merger adds to the reserves, below 0 when it takes from them: the share capital of the merged company - what is given for it (new_capital + cash). Everything is added at its book value; there is no goodwill, and the reserves stay what they were. The table has each line for the buyer, the merged company, what changes, and together. The capital of the merged company goes away, new_capital joins as the line "new shares", what the merger adds to the reserves is the line "reserve from the merger", cash comes off the line cash_line, and debts between the two come off both sides. Nothing is rounded. It is refused when one of the two balance sheets does not balance: assets = liabilities + capital + reserves.

        lines: both balance sheets; 500 lines at most
        new_capital: the face value of the new shares given to the owners of the merged company, not below 0 (default 0)
        cash: money given to them, not below 0 (default 0)
        cash_line: the asset line that it is paid from; needed with cash
        between: what one of the two owes the other, not below 0 (default 0)
        receivable_line: the asset line in which that stands; needed with between
        payable_line: the liability line in which it stands; needed with between
        """
    @overload
    def common_control_merger(
        self,
        lines: Rows,
        *,
        new_capital: Optional[Number] = ...,
        cash: Optional[Number] = ...,
        cash_line: Optional[str] = ...,
        between: Optional[Number] = ...,
        receivable_line: Optional[str] = ...,
        payable_line: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def amalgamation(
        self,
        companies: Rows,
        share_price: Number,
        face: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many shares of the new company do the owners of each old company get, and how much goodwill arises?

        Gives the new shares given for all companies together. For each company: new shares = (value - cash) / share_price, cut to whole shares; what that leaves over, less than the price of one share, is paid in money too. Goodwill = value - net_assets; below 0 it is a capital reserve. The table has for each company the new shares, how many new shares there are for one old share, the cash with what was left over, the face value of the new shares, the premium on them, the net assets and the goodwill. Exact; cash is not rounded.

        companies: the companies that are merged; 50 at most
        share_price: what one new share is worth, above 0
        face: the face value of a new share, above 0 and not above share_price
        """
    @overload
    def amalgamation(
        self,
        companies: Rows,
        share_price: Number,
        face: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def capital_reduction(
        self,
        classes: Rows,
        writeoffs: Rows,
        *,
        sources: Optional[Rows] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is it enough when a company cuts its share capital to get rid of old losses, and what is left (internal reconstruction)?

        Gives what is left for the capital reserve: what the cut of the capital and the other sources bring, less everything that is written off. Below 0 that much is still not covered. Each class of shares brings shares x (face - new_face). The table "shares" has the capital of each class before and after, and the table "use" has where the amount comes from and what it is used for. Nothing is rounded.

        classes: the classes of shares; 20 at most
        writeoffs: what is written off: old losses, goodwill, assets that are worth less, costs; 100 at most
        sources: what else helps: creditors who give up a part, reserves, assets that are worth more; 100 at most
        """
    @overload
    def capital_reduction(
        self,
        classes: Rows,
        writeoffs: Rows,
        *,
        sources: Optional[Rows] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def chain_holding(
        self,
        companies: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of a company belongs to the top of a chain, when one company owns the next one?

        Gives the percentage of the last company that belongs to the owners of the parent, 15 places. The first row is a company right under the parent, and each later row is a company under the one before it. Share of a row: direct + percent x share of the row before / 100; for the first row the share before is 100. The table has each share, the part of the outside owners, and what each of them gets of the profit: the outside part is rounded, and the owners get the rest. Control is another question: the parent controls a company when it controls each link, even where its share is below half.

        companies: the chain from the top down; 20 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def chain_holding(
        self,
        companies: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cross_holding(
        self,
        companies: Rows,
        holdings: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Who earns what when companies own parts of each other?

        Gives the whole profit of the first company with its part of the others, rounded. The whole profit of each one is its own profit + for each company that it owns a part of: percent x the whole profit of that one / 100. All of these hold at once and are solved as equations, not step by step. The table has for each company the own profit, the whole profit, the percentage of its outside owners (100 less what the others in the list own), and what these outside owners get: whole profit x that percentage / 100, rounded, where the last company takes what rounding leaves. All outside owners together get exactly the sum of all own profits. It is refused when nobody outside owns anything of a ring of companies.

        companies: the companies; from 2 to 10
        holdings: who owns what; 90 at most, each pair once
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def cross_holding(
        self,
        companies: Rows,
        holdings: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def group_accounts(
        self,
        parent: str,
        lines: Rows,
        subsidiaries: Rows,
        *,
        inside: Optional[Rows] = ...,
        investment_line: Optional[str] = ...,
        sales_line: Optional[str] = ...,
        cost_line: Optional[str] = ...,
        receivable_line: Optional[str] = ...,
        payable_line: Optional[str] = ...,
        stock_line: Optional[str] = ...,
        dividend_line: Optional[str] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do the accounts of a whole group look: a parent and its subsidiaries, line by line, with everything inside the group taken out (IFRS 10)?

        Gives the profit of the group that belongs to the owners of the parent. Lines with the same name and kind are added. The tables "profit and loss" and "balance sheet" have a column for each company, then what is taken out or added: purchase, inside deals, profit in stock, written off, outside owners; and last the group. The table "subsidiaries" has the goodwill and the share of the outside owners of each one. GOODWILL of a subsidiary: cost + first share of the outside owners - equity_then - difference. That first share is others_value, or (100 - percent)% of (equity_then + difference), rounded. A goodwill below 0 was a gain of an earlier time and stands in the line "earned by subsidiaries before this year"; that line also bears in_opening of all deals and impaired_before. It stands in the balance sheet less impaired_before and impaired_now. DIFFERENCE: a row "fair value differences" in the assets, less written_before and written_now. The expense row "written off on purchases" has written_now + impaired_now. PROFIT of a subsidiary for its outside owners: its profit - written_now - in_stock + in_opening of goods that it sold (and with others_value also - impaired_now) x (100 - percent) / 100, rounded. OUTSIDE OWNERS at the end: first share + that part of (equity of the subsidiary without this year's profit and dividends - equity_then - written_before - in_opening of goods it sold, and with others_value - impaired_before), rounded + their profit - their dividends. Dividends of a subsidiary: percent of them, rounded, come off the parent's line dividend_line, and the rest is that of the outside owners. INSIDE DEALS: sales come off sales_line and cost_line, unpaid off receivable_line and payable_line; in_stock comes off stock_line, and cost_line rises by in_stock - in_opening. Deferred tax is not worked out. The subsidiaries are owned for the whole year and by the parent itself. It is refused when a company does not balance, and the group always balances.

        parent: the name of the parent company
        lines: the closing accounts of all companies before the profit is moved into equity; 1000 at most. For each company: assets = liabilities + equity + income - expenses
        subsidiaries: the companies that the parent owns; 20 at most
        inside: deals inside the group; 200 at most
        investment_line: the asset line of the parent with the shares in the subsidiaries (default Investments)
        sales_line: the income line with sales inside the group (default Sales)
        cost_line: the expense line with the cost of goods (default Cost of sales)
        receivable_line: the asset line with debts inside the group (default Receivables)
        payable_line: the liability line with them (default Payables)
        stock_line: the asset line with the goods (default Stock)
        dividend_line: the income line of the parent with dividends from subsidiaries (default Dividends)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def group_accounts(
        self,
        parent: str,
        lines: Rows,
        subsidiaries: Rows,
        *,
        inside: Optional[Rows] = ...,
        investment_line: Optional[str] = ...,
        sales_line: Optional[str] = ...,
        cost_line: Optional[str] = ...,
        receivable_line: Optional[str] = ...,
        payable_line: Optional[str] = ...,
        stock_line: Optional[str] = ...,
        dividend_line: Optional[str] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def foreign_deal(
        self,
        amount: Number,
        rates: Numbers,
        side: Literal["receive", "pay"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a deal in another currency gain or lose until it is paid (IAS 21)?

        Gives the exchange gain from the first day to the last one, below 0 for a loss. At each rate the amount is worth amount x rate, rounded; the gain of a step is the new value less the one before, and the other way round when you owe the money. The goods, the sale or the service keep the value of the first day; only the debt changes. The table has each step, so that each year gets its own gain.

        amount: the amount in the other currency, above 0
        rates: what one unit of the other currency costs: on the day of the deal, at each end of a year in between, and on the day of payment; from 2 to 100 numbers above 0
        side: who pays
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def foreign_deal(
        self,
        amount: Number,
        rates: Numbers,
        side: Literal["receive", "pay"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def restate_balances(
        self,
        items: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do balances in other currencies stand at the end of a year, and what goes into the profit (IAS 21, paragraph 23)?

        Gives the exchange gain that goes into the profit, below 0 for a loss: the sum of the differences of all rows of the kind money. Each new value is amount x rate, rounded, and the difference is the new value less book. kind=cost: the value stays as it is in the books, and its rate is not used. kind=fair: amount is the new fair value in the other currency and is turned at the rate of its day; the difference goes where the change of that fair value goes, so it is shown apart. Debts are below 0 in amount and in book.

        items: the balances; 500 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def restate_balances(
        self,
        items: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def translate_statements(
        self,
        lines: Rows,
        closing_rate: Number,
        average_rate: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do the accounts of a foreign company look in the currency of the group (closing rate method, IAS 21, paragraph 39)?

        Gives the currency translation reserve that makes the balance sheet fit, a part of equity, below 0 for a loss: assets - liabilities - equity - profit, all in the currency of the group. Assets and liabilities are turned at closing_rate; income and expenses at average_rate, or at their own rate; each line of equity at its own rate, or it has its amount in home, such as profits kept from earlier years. Each line is rounded. The reserve is that of all years until now. The table has each line with its rate, the profit, the reserve, and the working shows the reserve a second time from equity and profit, without rounding, when no line has home. It is refused when the accounts do not balance in their own currency.

        lines: the accounts of the foreign company; 500 lines at most; assets = liabilities + equity + income - expenses
        closing_rate: what one unit of the company's currency costs in the currency of the group on the last day, above 0
        average_rate: the same as an average of the year, above 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def translate_statements(
        self,
        lines: Rows,
        closing_rate: Number,
        average_rate: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def translate_temporal(
        self,
        lines: Rows,
        closing_rate: Number,
        average_rate: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do the accounts of a foreign company look when it is treated like a part of the parent (temporal method)?

        Gives the exchange gain that goes into the profit, below 0 for a loss: assets - liabilities - equity - profit before it, all in the currency of the parent. Money items are turned at closing_rate. All other assets and debts need their own rate, that of the day they arose; so does equity, or it has its amount in home. Income and expenses are turned at average_rate, or at their own rate: depreciation and goods used take the rate of the asset. Each line is rounded. The working has the profit before and after the gain. It is refused when the accounts do not balance in their own currency.

        lines: the accounts of the foreign company; 500 lines at most; assets = liabilities + equity + income - expenses
        closing_rate: what one unit of the company's currency costs in the currency of the parent on the last day, above 0
        average_rate: the same as an average of the year, above 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def translate_temporal(
        self,
        lines: Rows,
        closing_rate: Number,
        average_rate: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def hyperinflation(
        self,
        lines: Rows,
        closing_index: Number,
        average_index: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do accounts look in money of the last day when prices rise very fast (IAS 29)?

        Gives the gain on the money items, below 0 for a loss: assets - liabilities - equity - profit before it, all in money of the last day. It goes into the profit. Money items stay as they are. Every other asset and debt, and each line of equity, is amount x closing_index / its index, where its index is that of the day it was bought or paid in; what stands at its value of the last day already has closing_index as its index. Income and expenses are amount x closing_index / average_index, or their own index, such as that of the asset for depreciation. Each line is rounded. Who owes more money than he has gains. A line of equity may have its amount in money of the last day in home. It is refused when the accounts do not balance before.

        lines: the accounts at their old values; 500 lines at most; assets = liabilities + equity + income - expenses
        closing_index: the price index on the last day, above 0
        average_index: the price index as an average of the year, above 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def hyperinflation(
        self,
        lines: Rows,
        closing_index: Number,
        average_index: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def lease_reduction(
        self,
        liability: Number,
        asset: Number,
        less: Literal["space", "time"],
        kept_percent: Number,
        new_payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        old_payments: Optional[Numbers] = ...,
        old_percent: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What happens in the books of the tenant when a lease gets less space or a shorter time (IFRS 16, paragraph 45)?

        Gives the gain for the profit, below 0 for a loss: what comes off the liability - what comes off the asset. less=space: both fall by (100 - kept_percent)%. less=time: the asset falls by (100 - kept_percent)%, and the liability falls to the value of old_payments at old_percent. Then the liability is worked out again from new_payments at percent, and the difference to what was left changes the asset and not the profit; where the asset would fall below 0, the rest is added to the gain. Every amount is rounded where it is worked out. The working has the new liability and the new asset.

        liability: the lease liability just before the change, above 0
        asset: the right-of-use asset just before the change, not below 0
        less: what gets less
        kept_percent: how much is kept, above 0 and below 100: of the space, or of the time that was left
        new_payments: all payments after the change, one for each period; 2000 at most, none below 0
        percent: the rate on the day of the change, in percent a year, from 0 to 1000
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        old_payments: for less=time: the payments for the time that is kept, as they were agreed before the change
        old_percent: for less=time: the rate of the lease before the change, in percent a year
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def lease_reduction(
        self,
        liability: Number,
        asset: Number,
        less: Literal["space", "time"],
        kept_percent: Number,
        new_payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        old_payments: Optional[Numbers] = ...,
        old_percent: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def lessor_finance_lease(
        self,
        payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        residual: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does a lease stand in the books of the owner when the tenant gets almost all risks and rewards (finance lease, IFRS 16)?

        Gives the net investment in the lease on the first day, which is a receivable: all payments and the residual value at today's value, rounded once. With when=beginning the first payment falls on the first day; it is in this amount and is taken off at once. The table has each period: at the start, interest (rounded, the last one takes the difference), received, at the end; the last row ends at exactly the residual value. With cost the working has the gain of the first day, net investment - cost, as a maker or dealer has it; with the implicit rate and the fair value as cost it is 0.

        payments: one payment for each period; 2000 at most, none below 0
        percent: the rate of the lease for the owner, in percent a year, from 0 to 1000
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        residual: what the thing is still worth at the end of the lease, guaranteed or not; not below 0 (default 0)
        cost: what the thing stands for in the books of the owner, with the costs of the deal; not below 0
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def lessor_finance_lease(
        self,
        payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        residual: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def lessor_lease(
        self,
        payments: Numbers,
        *,
        received_first: Optional[Number] = ...,
        incentives: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        residual: Optional[Number] = ...,
        life: Optional[Union[int, str]] = ...,
        deal_costs: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does the owner of a thing earn on a lease that is only a rental (operating lease, IFRS 16, paragraph 81)?

        Gives the income of one period: all payments + what was received on the first day - what was given to the tenant, in equal parts, rounded; the last period takes the difference. The table has each period: received, income, the difference that stands in the balance sheet at the end (above 0 the tenant still owes it, below 0 it was received early), depreciation of the thing, and its value at the end. Depreciation of a period: (cost - residual) / life, rounded, and for the periods of the lease also deal_costs / the number of periods, rounded, where the last period of the lease takes the difference.

        payments: what is received in each period; from 1 to 2000, none below 0
        received_first: received on the first day on top, not below 0 (default 0)
        incentives: given to the tenant to sign, not below 0 (default 0)
        cost: what the thing cost, not below 0 (default 0)
        residual: what it is still worth at the end of its life, from 0 to cost (default 0)
        life: its life in periods of the lease, at most 10000; not less than the lease; needed with cost
        deal_costs: direct costs of getting the lease, not below 0 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def lessor_lease(
        self,
        payments: Numbers,
        *,
        received_first: Optional[Number] = ...,
        incentives: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        residual: Optional[Number] = ...,
        life: Optional[Union[int, str]] = ...,
        deal_costs: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def sale_leaseback(
        self,
        price: Number,
        fair: Number,
        book: Number,
        payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        sale: Optional[Union[bool, str]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does somebody gain who sells a thing and rents it back (IFRS 16, paragraphs 98 to 103)?

        Gives the gain that counts, below 0 for a loss: (fair - book) x (fair - kept right) / fair, rounded. The kept right is the value of the lease payments today (rounded) - (price - fair): what the buyer paid above the fair value is a loan, and what the buyer paid too little is a prepaid rent. The right-of-use asset is book x kept right / fair, rounded. The working has the lease liability, the loan or the prepaid rent, the asset and the gain. With sale=no nothing was sold (IFRS 15): the thing stays in the books, the price is a loan, and the gain is 0. It is refused when the kept right is below 0 or more than fair.

        price: what the buyer pays, above 0
        fair: the fair value of the thing on that day, above 0
        book: what it stood for in the books, not below 0
        payments: the payments of the lease, one for each period; 2000 at most, none below 0
        percent: the rate of the lease, in percent a year, from 0 to 1000
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        sale: is it a sale: does the buyer get control of the thing (IFRS 15)? (default yes)
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def sale_leaseback(
        self,
        price: Number,
        fair: Number,
        book: Number,
        payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        sale: Optional[Union[bool, str]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def indexed_lease(
        self,
        payment: Number,
        count: Union[int, str],
        indexes: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does a lease stand in the books when the rent follows a price index (IFRS 16, paragraphs 28 and 42)?

        Gives the lease liability just after the last change of the rent that is known. The rent of a period is payment x its index / the first index, rounded. On the first day the lease is worked out as if the rent never changed. Each time the index at the start of a period gives another rent, the liability is worked out again with that rent for all periods left, at the old rate, and the asset changes by the same amount; where the asset would fall below 0, the rest goes to the profit. Periods after the last index keep its rent. The table has each period: rent, liability at the start, change, interest, liability at the end, asset at the end. With when=beginning the first rent is paid on the first day: it goes into the asset and never into the liability, and a changed rent that falls due at once is in the liability just after the change. The asset is written off in equal parts over the periods left, each rounded. Interest is rounded, and the last one takes the difference.

        payment: the rent for one period at the start, above 0
        count: how many periods the lease has, from 1 to 1200
        indexes: the price index on the first day, and then at the start of each later period as far as it is known; from 1 to count numbers above 0. Repeat the old one where the contract does not look at the index
        percent: the rate of the lease, in percent a year, from 0 to 1000
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        every: how often a payment is made (default month)
        when: where in its period a payment is made (default end)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def indexed_lease(
        self,
        payment: Number,
        count: Union[int, str],
        indexes: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        when: Optional[Literal["end", "beginning"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def short_lease(
        self,
        payments: Numbers,
        months: Number,
        *,
        buy_option: Optional[Union[bool, str]] = ...,
        worth_new: Optional[Number] = ...,
        limit: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """May a short or a small lease stay out of the balance sheet, and what does it cost in each period (IFRS 16, paragraphs 5 to 8)?

        Gives the cost of one period: all payments / the number of payments, rounded; the last period takes the difference. It is refused when neither rule holds: a lease is short with 12 months or less and without an option to buy; it is small when the thing, when new, is worth no more than limit. The table has each period with what is paid, the cost, and what stands in the balance sheet at the end (above 0 paid early, below 0 still owed).

        payments: what is paid in each period; from 1 to 2000, none below 0
        months: how long the lease is, in months, with options to go on that will likely be used; above 0
        buy_option: may the tenant buy the thing? (default no)
        worth_new: what the thing is worth when new, not below 0
        limit: up to which worth your books call it small; the makers of the standard thought of about 5000 US dollars; needed with worth_new
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def short_lease(
        self,
        payments: Numbers,
        months: Number,
        *,
        buy_option: Optional[Union[bool, str]] = ...,
        worth_new: Optional[Number] = ...,
        limit: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def lease_kind(
        self,
        months: Number,
        life: Number,
        payments_today: Number,
        fair: Number,
        *,
        transfers: Optional[Union[bool, str]] = ...,
        sure_option: Optional[Union[bool, str]] = ...,
        special: Optional[Union[bool, str]] = ...,
        major_percent: Optional[Number] = ...,
        nearly_percent: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is a lease a finance lease or an operating lease for the owner (IFRS 16, paragraphs 61 to 65)?

        Gives 1 for a finance lease and 0 for an operating lease. It is a finance lease when at least one sign is there: the thing goes over to the tenant; an option to buy will surely be used; months / life x 100 is at least major_percent; payments_today / fair x 100 is at least nearly_percent; only this tenant can use the thing. IFRS gives no numbers for the two percentages; 75 and 90 are those that many use. The table has each sign with what was found, the limit, and yes or no. Ratios are compared without rounding.

        months: how long the lease is, above 0; in any unit
        life: how long the thing can be used from now on, in the same unit, above 0
        payments_today: all payments at today's value, with a residual value that is guaranteed; not below 0
        fair: the fair value of the thing today, above 0
        transfers: does the thing belong to the tenant at the end? (default no)
        sure_option: will an option to buy it surely be used, because it is so cheap? (default no)
        special: is the thing so special that only this tenant can use it? (default no)
        major_percent: how much of the life is the major part, above 0 (default 75)
        nearly_percent: how much of the fair value is nearly all of it, above 0 (default 90)
        """
    @overload
    def lease_kind(
        self,
        months: Number,
        life: Number,
        payments_today: Number,
        fair: Number,
        *,
        transfers: Optional[Union[bool, str]] = ...,
        sure_option: Optional[Union[bool, str]] = ...,
        special: Optional[Union[bool, str]] = ...,
        major_percent: Optional[Number] = ...,
        nearly_percent: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def effective_interest(
        self,
        amount: Number,
        payments: Numbers,
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the real interest rate of a loan or a bond with all its fees, and what does it stand for after each period (effective interest method, IFRS 9)?

        Gives the real rate in percent a year: (1 + rate of a period)^(periods in a year) - 1, 15 places. The working also has the rate of one period. The real rate of a period is the one at which all payments together are worth the first amount; it is not rounded. Interest of a period: the amount at its start x this rate, rounded; the last one takes the difference, so that the amount ends at exactly 0. The table has each period: at the start, interest, paid, at the end (amortised cost), and a row total.

        amount: what was paid out or received on the first day, after all fees and with any premium; above 0
        payments: what is paid in each period, interest and repayment together, from the first one to the last one; from 1 to 1200, none below 0, the last one above 0
        every: how often a payment is made (default month)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def effective_interest(
        self,
        amount: Number,
        payments: Numbers,
        *,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def spread_fees(
        self,
        face: Number,
        percent: Number,
        count: Union[int, str],
        *,
        premium: Optional[Number] = ...,
        fees: Optional[Number] = ...,
        side: Optional[Literal["lend", "borrow"]] = ...,
        way: Optional[Literal["effective", "equal"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How are fees and a premium or discount spread over the life of a loan or a bond?

        Gives the whole amount that is spread: premium + fees for the one who lends, and premium - fees for the one who borrows. Above 0 it makes the interest of each period smaller than what is paid, below 0 larger. The loan starts at face + this amount and ends at face. way=effective: interest at the real rate; the part of a period is what is paid as interest less that. The real rate of a period is the one at which all payments together are worth the first amount; it is not rounded. Interest of a period: the amount at its start x this rate, rounded; the last one takes the difference, so that the amount ends at exactly 0. way=equal: the same part each period, rounded, and the last one takes the difference. The interest paid in a period is face x percent / 100 / periods in a year, rounded. The table has each period with the interest paid, the part, the interest in the profit, and the loan at the end.

        face: the amount that is paid back at the end, above 0
        percent: the interest that is paid, in percent a year, from 0 to 1000; divided by the periods of a year
        count: how many periods, from 1 to 1200
        premium: what was paid above the face value; below 0 for a discount (default 0)
        fees: fees and costs of your side that belong to the loan; below 0 when you received them (default 0)
        side: who you are (default lend)
        way: how it is spread (default effective)
        every: how often a payment is made (default month)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def spread_fees(
        self,
        face: Number,
        percent: Number,
        count: Union[int, str],
        *,
        premium: Optional[Number] = ...,
        fees: Optional[Number] = ...,
        side: Optional[Literal["lend", "borrow"]] = ...,
        way: Optional[Literal["effective", "equal"]] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def fair_value_changes(
        self,
        values: Numbers,
        kind: Literal["profit", "shares", "debt"],
        *,
        costs: Optional[Number] = ...,
        amortised: Optional[Numbers] = ...,
        sold: Optional[Union[bool, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Where do the changes go when shares or bonds stand in the books at fair value (IFRS 9)?

        Gives all changes that go into the profit, below 0 for a loss. kind=profit: each change goes into the profit, and costs too, on the first day. kind=shares: everything goes into a reserve in equity (other comprehensive income) and never into the profit; when they are sold, the reserve moves to other reserves. kind=debt: a change of the fair value less the change of the amortised cost goes into the reserve (the interest that makes the amortised cost change is not shown here); when it is sold, the reserve goes into the profit. For shares and debt the costs are a part of the first amount. Nothing is rounded. The table has each date with the value, the change, what goes to the profit, what goes to equity, and the reserve.

        values: what was paid on the first day without costs, and then the fair value on each later date, the last one being the price when it is sold; from 2 to 500, none below 0
        kind: how the investment is treated
        costs: the costs of buying, not below 0 (default 0)
        amortised: for kind=debt: the amortised cost on the same dates, as effective_interest gives it; left out, it stays at the first amount
        sold: is the last value the price of a sale? (default no)
        """
    @overload
    def fair_value_changes(
        self,
        values: Numbers,
        kind: Literal["profit", "shares", "debt"],
        *,
        costs: Optional[Number] = ...,
        amortised: Optional[Numbers] = ...,
        sold: Optional[Union[bool, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def credit_loss_table(
        self,
        ages: Rows,
        *,
        opening: Optional[Number] = ...,
        written_off: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much is set aside for customers who may not pay, by the age of their bills (expected credit losses, IFRS 9)?

        Gives the allowance at the end: for each age amount x percent / 100, rounded, all added. With opening and written_off the working has the cost of the year: allowance - (opening - written_off), below 0 for income. The table has each age, and a row total.

        ages: the ages of the bills; 50 at most
        opening: the allowance at the start of the year, not below 0 (default 0)
        written_off: bills written off in the year against the allowance, less what came back later (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def credit_loss_table(
        self,
        ages: Rows,
        *,
        opening: Optional[Number] = ...,
        written_off: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def credit_loss_stages(
        self,
        loans: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much is set aside for loans in the three stages (expected credit losses, IFRS 9)?

        Gives the allowance for all loans, each one rounded. Stage 1: exposure x default_percent x loss_percent / (1 + rate), that is the loss of the next 12 months. Stage 2: the same for every year until the end: in year t the loan fails with the chance (1 - default)^(t - 1) x default, and the loss of that year is divided by (1 + rate)^t. Stage 3: exposure x loss_percent, because the loan has failed already; default_percent and years are not used. A loss counts at the end of its year, and the exposure stays the same. The table also has the interest of the next year: exposure x rate, and for stage 3 (exposure - allowance) x rate, rounded.

        loans: the loans or groups of loans; 500 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def credit_loss_stages(
        self,
        loans: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def split_convertible(
        self,
        amount: Number,
        payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        costs: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of a convertible bond is debt, and how much is equity, for the company that issued it (IAS 32)?

        Gives the debt part: all payments at today's value, at the rate of a bond without the right to convert, rounded once. The equity part is the rest: amount - debt, and it never changes later. It is refused when the debt is more than the amount. Costs of the issue are shared in the ratio of the two parts: the part of the debt is rounded. The table has the debt over time, starting at debt - its costs, at its real rate. The real rate of a period is the one at which all payments together are worth the first amount; it is not rounded. Interest of a period: the amount at its start x this rate, rounded; the last one takes the difference, so that the amount ends at exactly 0.

        amount: what the company received, before costs; above 0
        payments: what is paid in each period when nobody converts, with the repayment in the last one; from 1 to 1200, none below 0, the last one above 0
        percent: the rate of the same bond without the right to convert, in percent a year, from 0 to 1000
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        costs: the costs of the issue, not below 0 (default 0)
        every: how often a payment is made (default month)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def split_convertible(
        self,
        amount: Number,
        payments: Numbers,
        percent: Number,
        split: Literal["divided", "root"],
        *,
        costs: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def hedge_effect(
        self,
        item: Numbers,
        hedge: Numbers,
        *,
        low_percent: Optional[Number] = ...,
        high_percent: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Does a hedge work: do its gains make up for the losses of what it protects?

        Gives the dollar offset in percent: -(all changes of the hedge added) / (all changes of the item added) x 100, 15 places. 100 is a perfect hedge. The working says whether it lies from low_percent to high_percent. With 3 or more periods it also has the regression with the item as x and the hedge as y: the slope (-1 is perfect) and R2. IFRS 9 has no limits in numbers any more; 80 to 125 comes from IAS 39 and is still used by many. The table has each period with its own offset and the one of all periods until then; where the item did not change there is none.

        item: the change of value of what is protected, in each period; from 1 to 1000
        hedge: the change of value of the hedge in the same periods; as many numbers
        low_percent: the lowest offset that is called effective (default 80)
        high_percent: the highest one (default 125)
        """
    @overload
    def hedge_effect(
        self,
        item: Numbers,
        hedge: Numbers,
        *,
        low_percent: Optional[Number] = ...,
        high_percent: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def hedge_entries(
        self,
        kind: Literal["fair", "cash"],
        item: Numbers,
        hedge: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How are the gains and losses of a hedge booked (IFRS 9, part 6.5)?

        Gives what goes into the profit in all periods together, below 0 for a loss. kind=fair (fair value hedge): the changes of the hedge and of the item both go into the profit, so only what does not fit together is left. kind=cash (cash flow hedge, and a hedge of a foreign company): the reserve in equity at the end of each period is the smaller one, without sign, of all changes of the hedge until then and all changes of the item until then, with the sign of the hedge; it is 0 when both have the same sign; the change of the reserve goes to equity, and the rest of the change of the hedge goes into the profit. What was in the reserve goes into the profit or into the cost of the goods when the hedged payment comes; that is not shown here. Nothing is rounded. The table "periods" has all changes, and the table "entries" has what is debited and credited.

        kind: what is hedged
        item: the change of value of what is protected, in each period; for cash the change of today's value of the later payments; from 1 to 1000
        hedge: the change of value of the hedge in the same periods; as many numbers
        """
    @overload
    def hedge_entries(
        self,
        kind: Literal["fair", "cash"],
        item: Numbers,
        hedge: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def loan_modification(
        self,
        book: Number,
        *,
        new_payments: Optional[Numbers] = ...,
        percent: Optional[Number] = ...,
        split: Optional[Literal["divided", "root"]] = ...,
        market_percent: Optional[Number] = ...,
        paid: Optional[Number] = ...,
        fees: Optional[Number] = ...,
        test_percent: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is gained or lost when the terms of a loan are changed, or when it is paid back early (IFRS 9)?

        Gives the gain of the one who borrowed, below 0 for a loss. Test: new_payments at today's value at the old rate (percent) + fees, against book. When the difference is at least test_percent of book, the old loan is gone and a new one starts: gain = book - new_payments at today's value at market_percent - fees. When it is less, the loan goes on: gain = book - new_payments at today's value at the old rate; the fees come off the loan and are spread over its life. Today's values are rounded once. Without new_payments the loan is paid back with paid: gain = book - paid - fees. The working has the difference in percent and the new book value.

        book: what the loan stands for in the books on that day, above 0; for a part that is paid back, this part of it
        new_payments: all payments after the change, one for each period; the first one comes one period later; from 1 to 1200, none below 0. Leave it out when the loan is paid back
        percent: with new_payments: the real rate of the loan from its first day, in percent a year, from 0 to 1000
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        market_percent: the rate that a new loan would have today; needed when the test says that the old loan is gone
        paid: without new_payments: what is paid to end the loan, not below 0
        fees: fees and costs of the change, not below 0 (default 0)
        test_percent: the limit of the test, from 0 to 100; IFRS 9 says 10 (default 10)
        every: how often a payment is made (default month)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def loan_modification(
        self,
        book: Number,
        *,
        new_payments: Optional[Numbers] = ...,
        percent: Optional[Number] = ...,
        split: Optional[Literal["divided", "root"]] = ...,
        market_percent: Optional[Number] = ...,
        paid: Optional[Number] = ...,
        fees: Optional[Number] = ...,
        test_percent: Optional[Number] = ...,
        every: Optional[Literal["week", "fortnight", "month", "quarter", "half-year", "year"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def financial_guarantee(
        self,
        fee: Number,
        periods: Union[int, str],
        done: Union[int, str],
        *,
        expected_loss: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a guarantee for the loan of somebody else stand for in the books of the one who gives it (IFRS 9)?

        Gives the liability at the end of period done: the larger one of the expected loss and what is left of the fee. What is left of the fee is fee - fee x done / periods, where the part that was earned is rounded. The working has the income until then, and what the expected loss adds to the cost.

        fee: the fair value of the guarantee on the first day, which is most of the time the fee; not below 0
        periods: for how many periods it runs, from 1 to 1200
        done: how many of them are over, from 0 to periods
        expected_loss: what will have to be paid, as credit_loss_stages gives it; not below 0 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def financial_guarantee(
        self,
        fee: Number,
        periods: Union[int, str],
        done: Union[int, str],
        *,
        expected_loss: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def investment_accounts(
        self,
        moves: Rows,
        by: Literal["average", "fifo"],
        *,
        worth: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do shares or bonds stand for after buying, selling, bonus shares and dividends, and what was gained?

        Gives the cost of what is left at the end, rounded as below. by=average: a sale takes cost x quantity sold / quantity held, rounded, and everything when nothing is left. by=fifo: the oldest pieces are sold first, each purchase at its own cost; a part of a purchase takes its cost in the ratio of the pieces, rounded. Rows in their order. buy: amount without interest joins the cost. bonus: more pieces for no cost, a purchase of their own with cost 0 for fifo. sell: gain = amount - the cost of what is sold. income: dividends and interest, straight into the profit. back: money that gives back a part of the cost, such as a dividend from profits of the time before the purchase; it comes off the cost in the ratio of the costs of the purchases (rounded, the last one takes the difference) and cannot be more than the cost. interest: what was paid for interest that had run up inside a purchase comes off the income, and what was received for it in a sale adds to it. The table has each row with the pieces, the cost afterwards, the gain and the income, and a row total.

        moves: what happened, in order; 1000 at most
        by: which pieces are sold first
        worth: the market value of what is left, to compare; not below 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def investment_accounts(
        self,
        moves: Rows,
        by: Literal["average", "fifo"],
        *,
        worth: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def fair_value_level(
        self,
        sources: Rows,
        *,
        quantity: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which price is the fair value when there are several sources (IFRS 13)?

        Gives the fair value: quantity x (price - transport) of the source that counts, rounded. First only the sources with the lowest level number that is there. Among them, when each one has a volume, the principal market counts, the one with the largest volume; the first one in the list when two are equal. Otherwise the most advantageous one counts: the largest price - transport - costs. Costs of selling decide which market that is, but they never come off the fair value. The table has each source.

        sources: the prices that are known; 100 at most
        quantity: how many pieces, above 0 (default 1)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def fair_value_level(
        self,
        sources: Rows,
        *,
        quantity: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def income_statement(
        self,
        lines: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did a company earn in the year (profit and loss)?

        Gives the profit for the year, before other comprehensive income. The table "Profit and loss" has the columns line and amount: all lines, with expenses below 0, and the subtotals between them, each one after the lines that it adds up. The working has the subtotals: "gross profit" (revenue - cost), "operating profit" (+ income - expense), "profit before tax" (+ finance-income - finance-cost + associate), "profit from continuing business" (- tax) and "profit for the year" (+ discontinued). When there are lines of other-comprehensive, "total comprehensive income" follows. Groups without lines are 0. These are sums only, and nothing is rounded.

        lines: the lines in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        """
    @overload
    def income_statement(
        self,
        lines: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def balance_sheet(
        self,
        lines: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a company own, what does it owe, and does the balance sheet balance?

        Gives the total of all assets. The table "Balance sheet" has the columns line and amount. The working has "long-term assets", "current assets", "total assets", "equity", "long-term liabilities", "current liabilities", "equity and liabilities", "difference" (total assets less equity and liabilities; a balance sheet with a difference is not refused) and "working capital" (current assets less current liabilities). These are sums only, and nothing is rounded.

        lines: the lines in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        """
    @overload
    def balance_sheet(
        self,
        lines: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cash_flow_indirect(
        self,
        profit: Number,
        lines: Rows,
        *,
        opening: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How did the profit become cash (cash flow statement, indirect method)?

        Gives the change in cash: cash from operations + cash from investing + cash from financing, without the effect of exchange rates. Cash from operations is profit + non-cash - asset-rise + liability-rise + operating. The table "Cash flow" has the columns line and amount, with amounts as they change cash. After the three parts and "change in cash" the table goes on with the rows "cash at the start", "effect of exchange rates" (the lines of exchange added; only when there is one), "cash at the end" and, when closing is given and differs, "difference". The working has "cash from operations", "cash from investing", "cash from financing", "change in cash" (the three added), "effect of exchange rates" when there is such a line, and "cash at the end" (opening + change in cash + effect of exchange rates). With closing it also has "difference" (closing less cash at the end), which should be 0. These are sums only, and nothing is rounded.

        profit: the profit that the statement starts from, after tax or before it; when it is before tax, the tax paid is a line of operating
        lines: what makes cash differ from profit, and the other cash flows, in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        opening: cash at the start (default 0)
        closing: cash at the end as the books have it, to compare with
        """
    @overload
    def cash_flow_indirect(
        self,
        profit: Number,
        lines: Rows,
        *,
        opening: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cash_flow_direct(
        self,
        lines: Rows,
        *,
        opening: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Where did cash come from and where did it go (cash flow statement, direct method)?

        Gives the change in cash: cash from operations + cash from investing + cash from financing, without the effect of exchange rates. The table "Cash flow" has the columns line and amount. After the three parts and "change in cash" the table goes on with the rows "cash at the start", "effect of exchange rates" (the lines of exchange added; only when there is one), "cash at the end" and, when closing is given and differs, "difference". The working has "cash from operations", "cash from investing", "cash from financing", "change in cash" (the three added), "effect of exchange rates" when there is such a line, and "cash at the end" (opening + change in cash + effect of exchange rates). With closing it also has "difference" (closing less cash at the end), which should be 0. These are sums only, and nothing is rounded.

        lines: cash received and paid, in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        opening: cash at the start (default 0)
        closing: cash at the end as the books have it, to compare with
        """
    @overload
    def cash_flow_direct(
        self,
        lines: Rows,
        *,
        opening: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cash_flow_convert(
        self,
        lines: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do the lines of the profit and loss become cash received and paid (indirect turned into direct)?

        Gives cash from operations: the sum of all lines as cash. Each line is amount - non_cash - asset_rise + liability_rise. The table "Cash by line" has the columns line, in the profit, without cash, rise of assets, rise of liabilities and cash, with the signs of the inputs, and a last row total. The working also starts from the profit (all amounts added) and comes to the same number: "profit", "without cash", "rise of assets", "rise of liabilities" and "cash from operations". These are sums only, and nothing is rounded.

        lines: the lines of the profit and loss, each with its own changes; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        """
    @overload
    def cash_flow_convert(
        self,
        lines: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def equity_changes(
        self,
        opening: Rows,
        changes: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How did the owners' equity change in the year, part by part?

        Gives all equity at the end. The table "Changes in equity" has one column for each part of equity, in the order of opening, and a column total. Its rows are at the start, corrections, at the start corrected, profit for the year, other comprehensive income, shares, dividends, transfers, other changes and at the end; a row for which there is no change is left out, and "at the start corrected" is there only with a correction. Transfers between parts must add up to 0. These are sums only, and nothing is rounded.

        opening: the parts of equity at the start of the year, such as capital and retained earnings; 20 at most, each name once
        changes: what changed; 1000 at most
        """
    @overload
    def equity_changes(
        self,
        opening: Rows,
        changes: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def statements(
        self,
        trial: Rows,
        *,
        sold: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do all statements of a company come out of its trial balance, and do they fit together?

        Gives the profit for the year. Five tables, all made from the two trial balances. "Profit and loss", with the columns line, this year and year before: all accounts of profit and loss with expenses below 0, and the rows gross profit, operating profit, profit before tax and profit for the year. "Balance sheet", with the same columns: the accounts, and the rows long-term assets, current assets, total assets, retained earnings (retained + profit for the year - dividends), equity, long-term liabilities, current liabilities and equity and liabilities. "Cash flow" of this year, indirect, with the columns line and amount: it starts from the profit for the year, so interest and tax stay in operations; depreciation is added back, gains on sale are taken off, and the change of every other account since the year before is a cash flow: current-asset and current-liability in operations, fixed-asset and investment in investing, short-loan, long-loan, capital and dividends in financing; what is 0 has no line there. The rows that add up are cash from operations, cash from investing, cash from financing, change in cash, cash at the start and cash at the end. "Changes in equity", with the columns what, capital, retained earnings and total: at the start, profit for the year, shares, dividends, at the end. "Checks", with the columns check, difference and fits (yes or no): assets against equity and liabilities in both years, change in cash against the cash accounts, and retained earnings at the start against the end of the year before. The differences are total assets less equity and liabilities, for "balance sheet, this year" and "balance sheet, year before"; cash at the end less the cash accounts of this year, for "cash flow"; and retained earnings at the start of this year less those at the end of the year before, for "retained earnings". These are sums only, and nothing is rounded.

        trial: the two trial balances, one row for each account. Debit is above 0 and credit below 0, and each of the two columns must add up to 0; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        sold: what fixed assets that were sold in the year brought in cash; then they stand in a line of their own (default 0)
        """
    @overload
    def statements(
        self,
        trial: Rows,
        *,
        sold: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def common_size(
        self,
        lines: Rows,
        base: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is every line in percent of sales or of all assets (common size)?

        Gives the last line in percent of the base line: amount / amount of the base x 100. The table "Common size" has the columns line, amount and percent for every line, with 15 decimals in the data.

        lines: the lines of a profit and loss or of a balance sheet; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        base: the line that is 100, such as sales or total assets, written as in lines (blanks around it do not count); its amount must be above 0
        """
    @overload
    def common_size(
        self,
        lines: Rows,
        base: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def trend_table(
        self,
        amounts: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How did the lines of a statement develop over several years, side by side?

        Gives the first line in the last period, in percent of the first period. Three tables, each with a row for every line and a column for every period, both in the order in which they first appear: "Amounts", "Change in percent" (against the period before, and empty for the first one) and "Trend" (in percent of the first period). A percentage is empty when the amount that it is measured against is 0 or below, and an amount that is not given is empty too, with everything that needs it. There must be from 2 to 100 periods. The first line must have an amount above 0 in the first period, and one in the last. Percentages have 15 decimals in the data.

        amounts: one row for every line and period; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        """
    @overload
    def trend_table(
        self,
        amounts: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def restate_earlier(
        self,
        periods: Rows,
        *,
        before: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do earlier years look after a mistake is put right or a method is changed?

        Gives what is added to the equity at the start of the last period, after tax (IAS 8): the effects of all periods before it. The effect of a period on profit is correction - correction x percent / 100, where the tax is rounded for each period by itself. The table "Restated" has the columns period, profit reported, effect on profit, profit restated, equity reported, effect on equity (all effects up to the end of that period, with before) and equity restated. All periods are corrected as if it had always been done right.

        periods: the periods in the order of time, as they were reported, the last one being the newest; 100 at most
        before: what the correction adds before tax to the time before the first period (default 0)
        percent: the income tax on the correction, in percent from 0 to 100 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def restate_earlier(
        self,
        periods: Rows,
        *,
        before: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def segment_report(
        self,
        segments: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which parts of a company must be reported by themselves (segments)?

        Gives how much of the outside sales the segments to report have, in percent. By IFRS 8 (and ASC 280) a segment is to be reported when it reaches 10% in one of three tests: its sales, outside and inside together, against those of all segments; its profit or loss, without the sign, against the larger one of all profits added and all losses added; its assets against those of all segments. The table "Segments" has the columns segment, sales in percent, profit in percent, assets in percent and report (yes or no); a percentage is empty when all segments together have 0. When the reported segments have less than 75% of the outside sales, a note says that more of them must be reported; which ones is the company's choice, so none is added. Without any outside sales the percentage has no meaning, and it is refused. Percentages have 15 decimals in the data.

        segments: the segments; 200 at most, each name once
        """
    @overload
    def segment_report(
        self,
        segments: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def interim_report(
        self,
        lines: Rows,
        percent: Number,
        *,
        earlier_tax: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the profit of a quarter or a half-year, with the tax rate of the whole year?

        Gives the profit after tax of this part of the year. A line of this part is to_date - earlier. By IAS 34 the tax follows the rate that is expected for the whole year: tax from the start of the year = profit before tax x percent / 100, rounded; the tax of this part is that less earlier_tax, so a new expectation is caught up here. The same holds for a loss, where tax is below 0. The table "Part of the year" has the columns line, this part and year to date, with expenses below 0, and the rows profit before tax, tax and profit after tax.

        lines: the lines without income tax; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        percent: the tax expected for the whole year / the profit before tax expected for the whole year x 100; from 0 to 100
        earlier_tax: the tax in the reports of this year before this one. Without it, the earlier profit x percent / 100, rounded
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def interim_report(
        self,
        lines: Rows,
        percent: Number,
        *,
        earlier_tax: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def discontinued_part(
        self,
        lines: Rows,
        *,
        gain: Optional[Number] = ...,
        gain_tax: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How is a stopped business shown apart from the rest (discontinued operations)?

        Gives the one line for the stopped business after tax (IFRS 5): its income - its expenses - its tax + gain - gain_tax. The table "With and without the stopped business" has the columns line, whole company, stopped and going on, with expenses and tax below 0, and the rows profit before tax, profit after tax, gain of the sale after tax (gain - gain_tax; empty in the column going on), stopped business (in the column going on: the one line) and profit for the year (in the column going on: profit after tax of what goes on + that line). These are sums only, and nothing is rounded.

        lines: the lines of the whole company; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        gain: the gain of selling the stopped business, or the loss below 0; also the write-down of its assets to what they will bring less the costs of the sale. Before tax (default 0)
        gain_tax: the income tax on that gain; below 0 when a loss saves tax (default 0)
        """
    @overload
    def discontinued_part(
        self,
        lines: Rows,
        *,
        gain: Optional[Number] = ...,
        gain_tax: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def fund_flow(
        self,
        profit: Number,
        lines: Rows,
        balances: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Where did working capital come from and what was it used for (fund flow statement)?

        Gives the change in working capital: current assets less current liabilities at the end, less the same at the start. The table "Working capital" has the columns account, before, now and effect (a current asset that rose and a current liability that fell are above 0), and a last row "working capital" with current assets less current liabilities. "Funds from operations" has the columns line and amount: profit + add-back - take-off. "Sources and uses" has the same columns: funds from operations and every source above 0, every use below 0, and a last row "sources less uses". The working has "working capital before", "working capital now", "change in working capital", "funds from operations", "sources less uses" and "difference" (sources less uses, less the change), which should be 0 and is not refused when it is not. These are sums only, and nothing is rounded.

        profit: the profit of the year
        lines: what belongs to the profit and what does not, and the long-term flows; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        balances: the current assets and current liabilities; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        """
    @overload
    def fund_flow(
        self,
        profit: Number,
        lines: Rows,
        balances: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def value_added_statement(
        self,
        lines: Rows,
        by: Literal["gross", "net"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much value did a company add, and who got it (value added statement)?

        Gives the value added: sales + income - bought, and with net also - depreciation. The table "Value added" has the columns line and amount, with what is taken off below 0, then the row "gross value added" and, with net, depreciation and the row "net value added". The table "Who got it" has the columns line, amount and percent (of the value added, with 15 decimals in the data; empty when the value added is not above 0), and a last row total; with gross the depreciation is one of its lines, because it stays in the company. The working has "difference", the value added less all that was shared out; it should be 0 and is not refused when it is not. Apart from the percentages nothing is rounded.

        lines: the lines in any order; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        by: is depreciation taken off first?
        """
    @overload
    def value_added_statement(
        self,
        lines: Rows,
        by: Literal["gross", "net"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def trader_accounts(
        self,
        trial: Rows,
        closing_stock: Number,
        *,
        adjustments: Optional[Rows] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did a trader earn, and what do the trader's books look like at the end of the year (final accounts)?

        Gives the net profit, or the net loss below 0. "Trading account": sales - returns - cost of goods sold, where that is opening stock + purchases - purchase returns + direct expenses - closing stock. "Profit and loss": gross profit + income - expenses, with the adjustments. "Balance sheet": fixed assets, current assets with the closing stock and prepaid expenses, against capital + net profit - drawings, loans and liabilities with unpaid expenses. All three tables have the columns line and amount, with what is taken off below 0; their rows that add up are cost of goods sold (below 0 in the table, above 0 in the working), gross profit, net profit, total assets, capital at the end, and capital and liabilities. The working has the same numbers. These are sums only, and nothing is rounded.

        trial: the trial balance. All debits (opening-stock, purchases, sales-returns, direct, expense, drawings, fixed-asset and current-asset) must be equal to all credits (the rest); 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        closing_stock: the goods at the end of the year, 0 or more; they are not in the trial balance
        adjustments: what is still to be put right at the end of the year; each one changes the profit and the balance sheet; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        """
    @overload
    def trader_accounts(
        self,
        trial: Rows,
        closing_stock: Number,
        *,
        adjustments: Optional[Rows] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def profit_by_part(
        self,
        parts: Rows,
        *,
        shared: Optional[Number] = ...,
        by: Optional[Literal["sales", "key", "equal"]] = ...,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does each branch, project, customer or product earn?

        Gives the profit of all parts together: sales - own costs - shared costs. The table "Profit by part" has the columns part, sales, own costs, before shared costs, shared costs, profit and profit in percent (of its sales, with 15 decimals in the data; empty when the sales are 0 or below), and a last row total. The shared costs are shared out so that the rounded shares add up to them exactly: each share is cut off at places, and the units left over go to the parts that lost most by the cut, the first one in the list when they are equal.

        parts: the branches, projects, customers or products; 1000 at most, and amounts have 10 decimals at most and are not above 1000000000000000
        shared: costs that belong to all parts together, such as the head office; 0 or more, with no more decimals than places (default 0)
        by: how the shared costs are shared out (default sales)
        places: the decimals of a share, from 0 to 10 (default 2)
        """
    @overload
    def profit_by_part(
        self,
        parts: Rows,
        *,
        shared: Optional[Number] = ...,
        by: Optional[Literal["sales", "key", "equal"]] = ...,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def compare_periods(
        self,
        amounts: Dated,
        on: Date,
        *,
        first_month: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does this month, quarter and year so far compare with the one before and with last year?

        Gives the sum of the year so far. The table "Comparison" has the rows month, quarter to date and year to date, and the columns period, now, before, change, change in percent, a year ago, change in a year and change in a year in percent. Only whole months count: everything from the 1st of the first month to the last day of the month of on. "Before" is the month before, and for the quarter the same number of months from the start of the quarter before; it is empty for the year. "A year ago" is the same months of the year before. Quarters count from the first month of the year. Dates without an amount count as 0, and amounts outside these periods are left out. A percentage is the change / the earlier amount x 100, with 15 decimals in the data, and empty when the earlier amount is 0 or below.

        amounts: the amounts with their dates, in any order; 10000 at most
        on: any day in the last month that counts
        first_month: the month in which the year starts: 1 for January, 4 for April (default 1)
        """
    @overload
    def compare_periods(
        self,
        amounts: Dated,
        on: Date,
        *,
        first_month: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def income_statement_groups(
        self,
        lines: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does the profit and loss look in the new groups of IFRS 18?

        Gives the operating profit. The table "Profit and loss" has the columns line and amount, sorted by group. The working has "operating profit" (all lines of operating), "profit before financing and income taxes" (+ investing), "profit before income taxes" (+ financing), "profit from continuing business" (+ tax) and "profit for the year" (+ discontinued). IFRS 18 asks for the first two and the last one, for years that begin in 2027 or later. These are sums only, and nothing is rounded.

        lines: the lines in any order. A bank, an insurer or an investment company has in operating much that others have in investing or financing; the standard says what, and the caller chooses the group; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        """
    @overload
    def income_statement_groups(
        self,
        lines: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def government_funds(
        self,
        opening: Rows,
        lines: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did each fund of a town or a state receive and spend, and what is left in it?

        Gives what is left in all funds together at the end. The table "Funds" has one column for each fund, in the order of opening, and a column total. Its rows are revenue, spending (below 0), revenue less spending, transfers, borrowing, change, at the start and at the end; all rows are always there. Transfers between the funds must add up to 0. The table "Lines" has the columns line, fund and amount as it changes the fund; first all lines of revenue, then spending, transfer and borrowing, each in the order in which they were given. A note names every fund that ends below 0. These are sums only, and nothing is rounded.

        opening: the funds with what was in them at the start; 50 at most, each name once
        lines: what came in and went out; 1000 at most. An amount has 10 decimals at most and is not above 1000000000000000
        """
    @overload
    def government_funds(
        self,
        opening: Rows,
        lines: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_fifo(
        self,
        moves: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is my stock worth when the oldest goods go out first (FIFO)?

        Gives the value of the goods that are left. The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out), quantity left and value left. The table "Totals" has the rows came in, went out and left, with the columns quantity and cost. The table "Left" has the goods that are left by the day on which they came, with the columns date, quantity, price and value. The working has "came in", "left" and "cost of sales". Inside nothing is rounded. What came in and what is left are rounded at the end, and the cost of what went out is the one less the other, so that they add up; the cells of the table Moves are rounded each by itself. When more goes out than is there, it is refused; stock_short shows such days.

        moves: what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_fifo(
        self,
        moves: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_average(
        self,
        moves: Rows,
        when: Literal["moving", "period"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is my stock worth at its weighted average cost?

        Gives the value of the goods that are left: quantity left x average cost. With moving, the average is worked out again whenever goods come in: (value left + cost of the new ones) / (quantity left + new quantity). With period there is one average: the cost of all that came in / its quantity, and it is used for everything that went out, also before the last goods came; value left in the table Moves is then the quantity left x this average of the whole period, in every row. The average itself is not rounded. The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out), quantity left and value left. The table "Totals" has the rows came in, went out and left, with the columns quantity and cost. The working has "came in", "average cost" (of the goods left; the last one when nothing is left), "left" and "cost of sales". Inside nothing is rounded. What came in and what is left are rounded at the end, and the cost of what went out is the one less the other, so that they add up; the cells of the table Moves are rounded each by itself. When more goes out than is there, it is refused; stock_short shows such days, with period too.

        moves: what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        when: how often the cost is worked out
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_average(
        self,
        moves: Rows,
        when: Literal["moving", "period"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_lifo(
        self,
        moves: Rows,
        when: Literal["moving", "period"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is my stock worth when the newest goods go out first (LIFO)?

        Gives the value of the goods that are left. With moving, each sale takes the newest goods that are there on its day. With period, the goods left are the oldest ones of all that came in, whenever they were sold; then a single sale has no cost of its own, and the cells cost of goods that went out and value left are empty in the table Moves. The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out), quantity left and value left. The table "Totals" has the rows came in, went out and left, with the columns quantity and cost. The table "Left" has the goods that are left, with the columns date, quantity, price and value. The working has "came in", "left" and "cost of sales". Inside nothing is rounded. What came in and what is left are rounded at the end, and the cost of what went out is the one less the other, so that they add up; the cells of the table Moves are rounded each by itself. When more goes out than is there, it is refused; stock_short shows such days, with period too. IAS 2 does not allow LIFO; the United States do.

        moves: what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        when: how often the cost is worked out
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_lifo(
        self,
        moves: Rows,
        when: Literal["moving", "period"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def lifo_reserve(
        self,
        lifo: Number,
        fifo: Number,
        *,
        before: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do LIFO numbers become FIFO numbers (LIFO reserve)?

        Gives the LIFO reserve at the end: stock by FIFO less stock by LIFO. The working also has "change of the reserve" (reserve - before), "cost of sales by FIFO" (cost - change of the reserve), "tax on the reserve" (reserve x percent / 100, rounded) and "equity by FIFO is higher by" (reserve - that tax). The table "LIFO and FIFO" has the rows stock and cost of sales, with the columns LIFO, FIFO and difference. Only the tax is rounded.

        lifo: the stock at the end by LIFO, 0 or more; all amounts have 10 decimals at most and are not above 1000000000000000
        fifo: the same stock by FIFO, or at today's cost, 0 or more
        before: the LIFO reserve at the start of the year (default 0)
        cost: the cost of sales of the year by LIFO (default 0)
        percent: the income tax in percent, from 0 to 100 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def lifo_reserve(
        self,
        lifo: Number,
        fifo: Number,
        *,
        before: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_by_item(
        self,
        items: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is my stock worth when each thing has its own cost (cars, jewels, houses)?

        Gives the cost of the things that are not sold. The table "Items" has the columns item, cost, sold for, profit and left (the cost of a thing that is not sold; the other cells are empty then), and a last row total. The working has "left", "cost of sales", "sales" and "profit". These are sums only, and nothing is rounded.

        items: the things; 1000 at most, and amounts have 10 decimals at most and are not above 1000000000000000
        """
    @overload
    def stock_by_item(
        self,
        items: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_retail(
        self,
        cost: Number,
        retail: Number,
        sales: Number,
        by: Literal["average", "conventional", "fifo"],
        *,
        opening_cost: Optional[Number] = ...,
        opening_retail: Optional[Number] = ...,
        markups: Optional[Number] = ...,
        markdowns: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did the stock of a shop cost, when only its sale prices are known (retail method)?

        Gives the stock at the end at cost, rounded. First at sale prices: opening_retail + retail + markups - markdowns - sales, which must not be below 0. Then times the share of cost, which is not rounded. average: (opening_cost + cost) / (opening_retail + retail + markups - markdowns). conventional: the same without taking off the markdowns, which comes near to the lower of cost and sale value. fifo: cost / (retail + markups - markdowns), so that the stock at the end is from this year; what is more than that at sale prices is from the opening stock, at opening_cost / opening_retail. When nothing was bought (cost and retail are 0), all goods are from the opening stock, and fifo gives the same as average. The table "Stock" has the columns what and amount, and the rows stock at sale prices, stock at cost and cost of sales. The working has "stock at sale prices", "share of cost" in percent, "stock at cost" and "cost of sales" (opening_cost + cost - the rounded stock).

        cost: what the goods bought cost, with freight and without returns, 0 or more
        retail: the same goods at their first sale prices, 0 or more
        sales: the sales, without returns, and with goods stolen or broken at sale prices; 0 or more
        by: which share of cost counts
        opening_cost: the stock at the start, at cost (default 0)
        opening_retail: the stock at the start, at sale prices (default 0)
        markups: by how much sale prices were raised later, less raises that were taken back; 0 or more (default 0)
        markdowns: by how much sale prices were lowered, less what was taken back; 0 or more (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_retail(
        self,
        cost: Number,
        retail: Number,
        sales: Number,
        by: Literal["average", "conventional", "fifo"],
        *,
        opening_cost: Optional[Number] = ...,
        opening_retail: Optional[Number] = ...,
        markups: Optional[Number] = ...,
        markdowns: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_lower_value(
        self,
        items: Rows,
        *,
        by: Optional[Literal["item", "group", "all"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Must my stock be written down, because it will bring less than it cost (lower of cost and net realisable value)?

        Gives the value of the stock after the write-down (IAS 2). What one piece will bring is price - selling; when that is below 0 it counts as 0. For each item, quantity x cost and quantity x what one piece will bring are rounded. Then the smaller one of the two counts: for each item, or for the sums of each group, or for the sums of all. The table "Stock" has the columns item (or the name of the group, or all stock), cost, will bring, value and write-down, and a last row total. The working has "cost", "write-down" and "value".

        items: the goods; 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        by: what is compared (default item)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_lower_value(
        self,
        items: Rows,
        *,
        by: Optional[Literal["item", "group", "all"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_method_effect(
        self,
        moves: Rows,
        sales: Number,
        when: Literal["moving", "period"],
        *,
        expenses: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        other_assets: Optional[Number] = ...,
        liabilities: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do profit and ratios change with the method for stock: FIFO, average or LIFO?

        Gives the profit after tax by FIFO less the profit after tax by LIFO. The table "Methods" has the rows FIFO, average and LIFO, and the columns stock left, cost of sales, gross profit (sales - cost of sales), gross margin in percent, tax, profit after tax, stock turned over (cost of sales / stock left) and current ratio ((other_assets + stock left) / liabilities). Stock left and cost of sales are as in stock_fifo, stock_average and stock_lifo with the same when. Tax is percent of gross profit - expenses, rounded, and 0 for a loss. Margin and ratios have 15 decimals in the data; a cell is empty when it would be a division by 0 or when its inputs are not given. When more goes out than is there, it is refused; stock_short shows such days.

        moves: what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        sales: what all goods that went out were sold for, 0 or more
        when: how often the cost is worked out
        expenses: all other expenses (default 0)
        percent: the income tax in percent, from 0 to 100 (default 0)
        other_assets: current assets without the stock, for the current ratio
        liabilities: current liabilities above 0, for the current ratio
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_method_effect(
        self,
        moves: Rows,
        sales: Number,
        when: Literal["moving", "period"],
        *,
        expenses: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        other_assets: Optional[Number] = ...,
        liabilities: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_count(
        self,
        items: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How far is the stock that was counted from the stock in the books?

        Gives the value of the differences, where less than in the books is below 0. For each item it is (counted - books) x cost, rounded. The table "Count" has the columns item, books, counted, difference, cost and value, and a last row total with the value. The working has "too much" (the values above 0 added), "missing" (those below 0 added), "difference" (both together), "books" (books x cost, rounded for each item and added) and "items that fit", the percentage of items without a difference, with 15 decimals.

        items: the goods; 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_count(
        self,
        items: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_summary(
        self,
        moves: Rows,
        from_: Date,
        to: Date,
        by: Literal["fifo", "average", "lifo"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What was there at the start, what came in, what went out and what is left, for each product?

        Gives the value of everything that is left at the end of the last day. The table "Summary" has one row for each product, in the order in which they first appear, and a last row total with the values. Its columns are item, opening quantity, opening value, in quantity, in value, out quantity, out value, closing quantity and closing value. Moves before from make the opening stock, moves from from to to (both days count) are in and out, and later moves are left out. Opening, in and closing values are rounded for each product, and out value is opening + in - closing. When more goes out than is there, it is refused; stock_short shows such days.

        moves: what came in and went out; for each product in the order of time. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        from_: the first day
        to: the last day
        by: which goods go out first
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_summary(
        self,
        moves: Rows,
        from_: Date,
        to: Date,
        by: Literal["fifo", "average", "lifo"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def landed_cost(
        self,
        items: Rows,
        costs: Rows,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do goods really cost when freight, duty and insurance are shared out (landed cost)?

        Gives the cost of all goods with everything: all amounts + all costs. Each cost is shared out by itself, in the ratio of value, weight or quantity, so that its rounded shares add up to it exactly: each share is cut off at places, and the units left over go to the items that lost most by the cut, the first one in the list when they are equal. The table "Landed cost" has the columns item, quantity, amount, one column for each cost with its name, landed cost, and for one (landed cost / quantity, not rounded, with 15 decimals in the data), and a last row total.

        items: the goods of the delivery; 500 at most. Quantities and weights have 10 decimals at most and are not above 10000000000, and amounts are not above 1000000000000000
        costs: the costs of the whole delivery; 20 at most
        places: the decimals of money, from 0 to 10 (default 2)
        """
    @overload
    def landed_cost(
        self,
        items: Rows,
        costs: Rows,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_ledger(
        self,
        moves: Rows,
        by: Literal["fifo", "average"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of each product is in which place and in which batch, and what is it worth?

        Gives the value of everything that is left. Goods that go out or are moved are the oldest ones of the product in that place, by the day on which they first came in (the row that stands first when the days are equal); with a batch, the oldest ones of that batch. fifo: each piece keeps the price that it came in with. average: all pieces of a product in a place have one average cost, without regard to batches, and it is worked out again whenever goods come in there, also from another place; it is not rounded. Moved goods take their cost and their first day with them. Four tables. "Moves" has the columns date, kind, item, place, to, batch, quantity, cost and left in place (the quantity of the product in the place, after the move; its cells are rounded each by itself). "Places" has item, place, quantity and value. "Batches" has item, place, batch, quantity and value; the value of each row is rounded, and goods without a batch have an empty cell. The values of "Places" are sums of those. "Products" has item, came in, went out, quantity left and value left: came in is rounded, value left is the sum of the batches, and went out is the one less the other. Places and batches with nothing in them are left out of the tables. More goods than are in the place, or in its batch, are refused, and so is a move from a place to the same place.

        moves: what happened, in the order of time. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        by: how goods get their cost
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_ledger(
        self,
        moves: Rows,
        by: Literal["fifo", "average"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_short(
        self,
        moves: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What happens when more goods go out than are there (negative stock)?

        Gives the largest quantity that was missing at any time; 0 when there was always enough. The goods go out first in, first out. Goods that are not there get for the time being the price of the goods that came in last before that, or 0 when none came yet. When goods come in, they fill the gap first, the oldest gap first, and the cost is put right: quantity x (real price - price for the time being). The table "Moves" has the columns date, kind, quantity, price, cost (what came in, or the cost of what went out, with the price for the time being), correction (of the cost of what went out earlier) and quantity left, which is below 0 when goods are missing; its money is rounded for each cell by itself. The working has "largest gap", "quantity left", "cost of sales" (with all corrections, rounded at the end) and "value left" (rounded at the end; goods that are still missing count below 0, at their price for the time being).

        moves: what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_short(
        self,
        moves: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def stock_age(
        self,
        moves: Rows,
        on: Date,
        *,
        bands: Optional[Numbers] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How old is my stock?

        Gives the average age of the goods left in days, weighted by quantity, with 15 decimals. The goods left are found first in, first out. The age is the number of days from the day on which they came in until on, so goods that came in on that day have age 0. The table "Age" has the columns days, quantity, value and percent (of the quantity, with 15 decimals in the data), and a last row total. With the bands 30 60 90 its rows are 0 to 30, 31 to 60, 61 to 90 and over 90. The value of each row is rounded, and the total is their sum. Moves after on are left out. When more goes out than is there, it is refused; stock_short shows such days. When nothing is left, it is refused.

        moves: what came in and went out, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        on: the day for which the age is asked
        bands: the last day of each band: whole numbers, 0 or more, each one larger than the one before; 20 at most (default 30 60 90)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def stock_age(
        self,
        moves: Rows,
        on: Date,
        *,
        bands: Optional[Numbers] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def average_prices(
        self,
        trades: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """At what price did I buy and sell on average?

        Gives the average buying price: quantity x price of everything bought, added, / the quantity bought. The working also has "average selling price", worked out the same way, and "difference" (selling less buying), when something was sold. The table "Average prices" has the rows bought and sold, with the columns quantity, amount and average price. At least one row must be bought. The prices have 15 decimals.

        trades: what was bought and sold, in any order; 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        """
    @overload
    def average_prices(
        self,
        trades: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def gross_profit_by_sale(
        self,
        moves: Rows,
        by: Literal["fifo", "average", "lifo"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did I earn on each sale?

        Gives the gross profit of all sales together. For each sale, quantity x price and the cost of the goods are rounded, and the profit is the one less the other; the total adds these rows up. The cost is worked out at every move. The table "Sales" has the columns date, quantity, price, sales, cost, profit and margin in percent (profit / sales x 100, with 15 decimals in the data; empty when the sales are 0), and a last row total. When more goes out than is there, it is refused; stock_short shows such days.

        moves: what came in and was sold, in the order of time; goods that were there at the start are the first row, with in. 1000 at most. Quantities and prices have 10 decimals at most and are not above 10000000000
        by: which goods go out first
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def gross_profit_by_sale(
        self,
        moves: Rows,
        by: Literal["fifo", "average", "lifo"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def actual_costing(
        self,
        standard: Number,
        opening: Number,
        received: Number,
        sold: Number,
        *,
        opening_difference: Optional[Number] = ...,
        differences: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did goods really cost, when the differences from the standard price are known after the month?

        Gives the real cost of one piece: standard + all differences / (opening + received), with 15 decimals. All differences are opening_difference + the rows of differences. The working has "differences", "difference for one", "real cost of one", "difference for sales" (all differences x sold / (opening + received), rounded), "difference for stock" (the rest of all differences), "cost of sales" (sold x standard, rounded, + difference for sales) and "stock left" ((opening + received - sold) x standard, rounded, + difference for stock). The table "Real cost" has the rows sold, left and total, with the columns quantity, at the standard price, difference and at real cost. All goods of the month have the same real cost.

        standard: the standard price of one, at which the goods were booked in the month; 0 or more
        opening: the quantity at the start of the month, 0 or more
        received: the quantity that was bought or made, 0 or more
        sold: the quantity that went out, 0 or more and not more than was there
        opening_difference: the difference that the goods at the start brought with them: their real cost less their cost at the standard price (default 0)
        differences: what the goods of the month cost more than the standard price, in total; less is below 0. 200 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def actual_costing(
        self,
        standard: Number,
        opening: Number,
        received: Number,
        sold: Number,
        *,
        opening_difference: Optional[Number] = ...,
        differences: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cost_split(
        self,
        parts: Rows,
        opening_quantity: Number,
        added_quantity: Number,
        sold: Number,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much material, wages and other costs are in the cost of what was sold?

        Gives the cost of sales: all costs x sold / (opening_quantity + added_quantity), rounded half up to places; when all costs are 0 it is 0. Goods from the start and new goods are mixed, as with a weighted average. The cost of sales is shared out to the parts in the ratio of opening + added, so that the rounded shares add up to it exactly: each share is cut off at places, and the units left over go to the parts that lost most by the cut, the first one in the list when they are equal. The table "Parts" has the columns part, opening, added, cost of sales, left (opening + added - cost of sales) and percent (of all costs, with 15 decimals in the data), and a last row total.

        parts: the parts of the cost; 200 at most, each name once. Amounts are not above 1000000000000000
        opening_quantity: the quantity at the start, 0 or more; quantities have 10 decimals at most and are not above 10000000000
        added_quantity: the quantity that came in, 0 or more
        sold: the quantity sold, 0 or more and not more than both together
        places: the decimals of money, from 0 to 10 (default 2)
        """
    @overload
    def cost_split(
        self,
        parts: Rows,
        opening_quantity: Number,
        added_quantity: Number,
        sold: Number,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cost_sheet(
        self,
        lines: Rows,
        *,
        sales: Optional[Number] = ...,
        units: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did my goods cost, step by step (cost sheet)?

        Gives the cost of sales, rounded. The table "Cost sheet" has the columns line and amount: all lines, and under them these sums, which are also in the working. "material used" = material-start + material - material-end. "prime cost" = material used + wages + direct. "works cost" = prime cost + works + work-start - work-end - scrap. "cost of production" = works cost + admin. "cost of goods sold" = cost of production + finished-start - finished-end. "cost of sales" = cost of goods sold + office + selling. Only with sales: "profit" = sales - cost of sales, and "profit in percent of sales" (15 decimals). Only with units: "cost of one unit made" = cost of production / units, rounded. Nothing else is rounded. What is taken off stands in the table with a minus.

        lines: all costs and stocks; a group can have several lines or none. 1000 at most
        sales: the sales, for the profit
        units: how many were made, above 0, for the cost of one
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def cost_sheet(
        self,
        lines: Rows,
        *,
        sales: Optional[Number] = ...,
        units: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def material_loss(
        self,
        quantity: Number,
        price: Number,
        loss: Number,
        lost: Number,
        *,
        extra: Optional[Number] = ...,
        scrap_price: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does usable material cost when some of it is lost?

        Gives the cost of one good unit, not rounded (15 decimals). Normal loss is what cannot be avoided: its cost is borne by the good units. What is lost beyond it (abnormal loss) is a loss of its own, and less loss than normal is an abnormal gain. Steps: "cost" = quantity x price + extra; "normal loss" = quantity x loss / 100; "normal scrap" = normal loss x scrap_price; "expected units" = quantity - normal loss; "cost of one" = (cost - normal scrap) / expected units; "good units" = quantity - lost; "cost of the good units" = good units x cost of one, rounded; "abnormal loss" = lost - normal loss (units; below 0 it is a gain); "cost of the abnormal loss" = abnormal loss x cost of one, rounded; "into the profit" = abnormal loss x scrap_price - cost of the abnormal loss, the product rounded first (below 0: a loss). The table "Material" has the rows bought, normal loss, abnormal loss (or abnormal gain) and good units with the columns what, units and amount; for a gain the units and the amount are below 0, and normal loss has its scrap value.

        quantity: how much was bought, above 0, with 10 decimals at most and not above 10000000000
        price: what one unit cost, 0 or more, with 10 decimals at most and not above 10000000000
        loss: the normal loss in percent of the quantity, from 0 to below 100
        lost: how much was really lost, from 0 to below the quantity
        extra: freight and other costs of all of it, 0 or more (default 0)
        scrap_price: what one lost unit brings in as scrap, 0 or more (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def material_loss(
        self,
        quantity: Number,
        price: Number,
        loss: Number,
        lost: Number,
        *,
        extra: Optional[Number] = ...,
        scrap_price: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def wage_cost(
        self,
        hours: Number,
        normal_hours: Number,
        rate: Number,
        premium: Number,
        premium_to: Literal["overhead", "job", "loss"],
        idle_to: Literal["overhead", "job"],
        *,
        idle_normal: Optional[Number] = ...,
        idle_abnormal: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do wages cost with overtime and idle time, and who bears it?

        Gives all wages, rounded: hours x rate + overtime hours x rate x premium / 100. Overtime hours are hours - normal_hours, or 0. Three parts add up to it, and the table "Wages" has them as the rows direct wages, factory overhead, loss and total, with the column amount. Hours worked = hours - idle_normal - idle_abnormal; they are direct wages at the plain rate. Abnormal idle time at the plain rate is always a loss. Normal idle time at the plain rate goes where idle_to says, and the extra pay for overtime where premium_to says. Overhead and loss are rounded each, and the direct wages take the rest. Other steps: "overtime" (hours), "extra pay for overtime" (rounded), "hours worked", and "one hour worked" = all wages / hours worked, not rounded.

        hours: all hours that are paid, with idle time and overtime, above 0, with 10 decimals at most and not above 10000000000
        normal_hours: the hours after which overtime begins, 0 or more, with 10 decimals at most and not above 10000000000
        rate: the pay for one hour, 0 or more, with 10 decimals at most and not above 10000000000
        premium: what is paid on top of the rate for an hour of overtime, in percent: 100 means double pay, 50 means one and a half. From 0 to 1000
        premium_to: who bears the extra pay for overtime
        idle_to: who bears the normal idle time
        idle_normal: idle hours that cannot be avoided, such as setting up, 0 or more, with 10 decimals at most and not above 10000000000 (default 0)
        idle_abnormal: idle hours that should not be, such as a strike or a power cut, 0 or more. Together the idle hours must be fewer than hours, with 10 decimals at most and not above 10000000000 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def wage_cost(
        self,
        hours: Number,
        normal_hours: Number,
        rate: Number,
        premium: Number,
        premium_to: Literal["overhead", "job", "loss"],
        idle_to: Literal["overhead", "job"],
        *,
        idle_normal: Optional[Number] = ...,
        idle_abnormal: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def halsey_bonus(
        self,
        allowed: Number,
        taken: Number,
        rate: Number,
        *,
        share: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What bonus does a worker get for saved time (Halsey)?

        Gives the bonus, rounded: (allowed - taken) x rate x share / 100, and 0 when no time was saved. Steps: "time wages" = taken x rate, rounded; "time saved"; "earnings" = time wages + bonus; "earnings of one hour" = earnings / taken, not rounded; "bonus" comes last. Slow workers keep their time wages.

        allowed: the hours that the work should take, above 0, with 10 decimals at most and not above 10000000000
        taken: the hours that it took, above 0, with 10 decimals at most and not above 10000000000
        rate: the pay for one hour, 0 or more, with 10 decimals at most and not above 10000000000
        share: the worker's share of what was saved, in percent, from 0 to 100; Halsey has 50, and Halsey-Weir 33.33 (default 50)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def halsey_bonus(
        self,
        allowed: Number,
        taken: Number,
        rate: Number,
        *,
        share: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rowan_bonus(
        self,
        allowed: Number,
        taken: Number,
        rate: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What bonus does a worker get for saved time (Rowan)?

        Gives the bonus, rounded: (allowed - taken) / allowed x taken x rate, and 0 when no time was saved. So it is never more than the time wages. Steps: "time wages" = taken x rate, rounded; "time saved"; "earnings" = time wages + bonus; "earnings of one hour" = earnings / taken, not rounded; "bonus" comes last.

        allowed: the hours that the work should take, above 0, with 10 decimals at most and not above 10000000000
        taken: the hours that it took, above 0, with 10 decimals at most and not above 10000000000
        rate: the pay for one hour, 0 or more, with 10 decimals at most and not above 10000000000
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def rowan_bonus(
        self,
        allowed: Number,
        taken: Number,
        rate: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def staff_turnover(
        self,
        start: Union[int, str],
        joined: Union[int, str],
        left: Union[int, str],
        by: Literal["separation", "replacement", "joining", "flux", "flux-all"],
        *,
        replaced: Optional[Union[int, str]] = ...,
        months: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many of my people leave (staff turnover)?

        Gives the turnover of the period in percent of the average staff, by the chosen method, with 15 decimals. Average staff = (start + end) / 2, and end = start + joined - left. The table "Turnover" has a row for every method, with the columns method, people, percent (of the period) and percent a year (percent x 12 / months). People: separation = left; replacement = replaced; joining = joined; flux = left + replaced; flux-all = left + joined.

        start: the people at the start
        joined: how many came, in all
        left: how many left, not more than start + joined
        by: the method for the value
        replaced: how many of those who came took the place of somebody who left; not more than joined and not more than left (default 0)
        months: how many months the period has, above 0 and 1200 at most (default 12)
        """
    @overload
    def staff_turnover(
        self,
        start: Union[int, str],
        joined: Union[int, str],
        left: Union[int, str],
        by: Literal["separation", "replacement", "joining", "flux", "flux-all"],
        *,
        replaced: Optional[Union[int, str]] = ...,
        months: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def overhead_shares(
        self,
        departments: Rows,
        costs: Rows,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How are common costs shared out over departments?

        Gives all costs together. Each cost is shared out by itself, in the ratio of its shares: each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. The table "Overheads" has the columns cost, one for each department with its name, and total; a row for each cost, and a last row total.

        departments: the departments, such as Cutting;Sewing;Stores. 50 at most
        costs: the costs; 200 at most
        places: the decimals of money, from 0 to 10 (default 2)
        """
    @overload
    def overhead_shares(
        self,
        departments: Rows,
        costs: Rows,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def service_departments(
        self,
        production: Rows,
        services: Rows,
        method: Literal["direct", "step", "repeated", "equations"],
        *,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How does the cost of departments that serve each other reach the production departments?

        Gives the overheads of all departments together, which is also what the production departments have at the end. Four methods. direct: each service department gives its cost to the production departments only, in the ratio of their shares. step: the service departments are closed one after the other, in the order in which they are given; each one gives its own cost and what it got to the production departments and to the service departments after it. repeated: as step, but to all departments, also to those before it, again and again in the same order, until no service department has more than a hundredth of the smallest unit (by places); more than 2000 turns are refused. equations: the whole cost of each service department is its own cost + its share of the whole cost of the others; these equations are solved exactly, and the whole cost is shared out once. repeated and equations give the same but for rounding. Inside nothing is rounded. The table "Result" has the columns department, own overhead, from service departments and total, a row for each production department, and a last row total: the totals are rounded half up, the last production department takes the rest so that they add up, and from service departments = total - own overhead. The table "Distribution" has the columns step and one for each department: the row own overhead, then a row for each department that was closed (what it gave away stands in its own column with a minus), then the row total; its cells are rounded each by itself. For equations the steps have the whole cost of each service department as "whole cost of NAME".

        production: the production departments; 50 at most
        services: the service departments; 20 at most. Their order counts for step; usually the one that serves most others is first
        method: how the service departments are treated
        places: the decimals of money, from 0 to 10 (default 2)
        """
    @overload
    def service_departments(
        self,
        production: Rows,
        services: Rows,
        method: Literal["direct", "step", "repeated", "equations"],
        *,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def overhead_rate(
        self,
        overhead: Number,
        base: Number,
        as_: Literal["each", "percent"],
        *,
        used: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """At what rate are overheads charged to the work?

        Gives the rate, with 15 decimals and not rounded: overhead / base, or overhead / base x 100 as percent. With used, the step "charged" = overhead x used / base, rounded; the value stays the rate.

        overhead: the overheads, usually those of the plan, 0 or more, with 10 decimals at most and not above 1000000000000000
        base: what they are spread over, above 0: machine hours, labour hours, units, or the amount of wages or of material
        as_: how the rate is written
        used: how much of the base one job took, 0 or more, for what it is charged
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def overhead_rate(
        self,
        overhead: Number,
        base: Number,
        as_: Literal["each", "percent"],
        *,
        used: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def overhead_difference(
        self,
        planned: Number,
        base_planned: Number,
        real: Number,
        base_real: Number,
        *,
        parts: Optional[Rows] = ...,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Were too many or too few overheads charged?

        Gives charged - real: above 0 too much was charged (over-absorbed), below 0 too little. Steps: "rate" = planned / base_planned; "charged" = planned x base_real / base_planned, rounded half up to places; "difference" = charged - real; "because of the costs" = planned - real; "because of the work" = charged - planned, and these two add up to the difference; "correction for one" = -difference / base_real, not rounded, only when base_real is above 0. With parts the difference is shared out in the ratio of their amounts: each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. The table "Parts" then has the columns part, charged on and correction (what is added to its cost: above 0 when too little was charged), and a last row total.

        planned: the overheads of the plan, 0 or more, with no more decimals than places
        base_planned: the hours or units of the plan, above 0, with 10 decimals at most and not above 10000000000
        real: the overheads that came, 0 or more, with no more decimals than places
        base_real: the hours or units that were really worked, 0 or more, with 10 decimals at most and not above 10000000000
        parts: where the work is now, when the difference is to be shared out: goods that were sold, finished goods, half-finished goods. 100 at most
        places: the decimals of money, from 0 to 10 (default 2)
        """
    @overload
    def overhead_difference(
        self,
        planned: Number,
        base_planned: Number,
        real: Number,
        base_real: Number,
        *,
        parts: Optional[Rows] = ...,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def activity_costing(
        self,
        activities: Rows,
        products: Rows,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does each product cost when overheads follow the work that it causes (activity based costing, ABC)?

        Gives the cost of all products together: all direct costs + the cost of all activities. Each activity is shared out by itself, in the ratio of its shares: each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. The table "Activities" has the columns activity, cost, driver (all shares added) and rate (cost / driver, not rounded). The table "Products" has the columns product, units, direct costs, one for each activity with its name, cost, and for one (cost / units, not rounded), and a last row total.

        activities: the activities; 100 at most
        products: the products; 50 at most
        places: the decimals of money, from 0 to 10 (default 2)
        """
    @overload
    def activity_costing(
        self,
        activities: Rows,
        products: Rows,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def job_cost(
        self,
        lines: Rows,
        *,
        wages_percent: Optional[Number] = ...,
        hours: Optional[Number] = ...,
        hour_rate: Optional[Number] = ...,
        office_percent: Optional[Number] = ...,
        profit: Optional[Number] = ...,
        profit_on: Optional[Literal["cost", "price"]] = ...,
        units: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a job cost, and what should it be sold for?

        Gives the whole cost of the job, rounded. The table "Job" has the columns line and amount: all lines, and these sums and additions, which are also in the working. "prime cost" = all lines. "overhead on wages" = all wages x wages_percent / 100. "overhead by the hour" = hours x hour_rate. "works cost" = prime cost + both. "office overhead" = works cost x office_percent / 100. "total cost" = works cost + office overhead. "profit" = total cost x profit / 100 when it is on cost, or total cost x profit / (100 - profit) when it is on price. "price" = total cost + profit. "cost of one" = total cost / units and "price of one" = price / units, not rounded. Each overhead and the profit are rounded when they are found, the others are their sums. An addition that is 0 is left out.

        lines: what the job took directly; 1000 at most
        wages_percent: overhead of the factory in percent of the wages, from 0 to 10000 (default 0)
        hours: hours of machines or people, 0 or more, with 10 decimals at most and not above 10000000000 (default 0)
        hour_rate: overhead of the factory for one hour, 0 or more, with 10 decimals at most and not above 10000000000 (default 0)
        office_percent: overhead of the office and of selling in percent of the works cost, from 0 to 10000 (default 0)
        profit: the profit in percent, from 0 to 10000, and below 100 when it is on the price (default 0)
        profit_on: what the profit in percent is counted on (default cost)
        units: how many pieces the job has, above 0, with 10 decimals at most and not above 10000000000 (default 1)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def job_cost(
        self,
        lines: Rows,
        *,
        wages_percent: Optional[Number] = ...,
        hours: Optional[Number] = ...,
        hour_rate: Optional[Number] = ...,
        office_percent: Optional[Number] = ...,
        profit: Optional[Number] = ...,
        profit_on: Optional[Literal["cost", "price"]] = ...,
        units: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def batch_size(
        self,
        demand: Number,
        setup: Number,
        holding: Number,
        *,
        makes: Optional[Number] = ...,
        size: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many should I make in one batch?

        Gives the batch with the lowest cost, exactly (15 decimals), which can be a part of a unit: the square root of 2 x demand x setup / holding. With makes, holding is first multiplied by (1 - demand / makes), because goods leave while others are made. The step "whole units" has the whole number with the lower cost of the two around it (the lower one when they cost the same, and at least 1). The table "Costs" has the columns batch (the words best, whole units and, with size, yours), units, batches a year (demand / units), setting up (batches x setup), holding (units / 2 x holding, with the factor above) and both. Nothing is rounded.

        demand: how many are needed in a year, above 0, with 10 decimals at most and not above 10000000000
        setup: what it costs to get one batch ready, above 0, with 10 decimals at most and not above 10000000000
        holding: what it costs to keep one unit for a year, above 0, with 10 decimals at most and not above 10000000000
        makes: how many could be made in a year without a break, above the demand; without it a whole batch is there at once
        size: a batch of your own to compare, above 0
        """
    @overload
    def batch_size(
        self,
        demand: Number,
        setup: Number,
        holding: Number,
        *,
        makes: Optional[Number] = ...,
        size: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def contract_cost_account(
        self,
        costs: Rows,
        price: Number,
        certified: Number,
        cash: Number,
        rule: Literal["fractions", "stage"],
        *,
        left: Optional[Number] = ...,
        uncertified: Optional[Number] = ...,
        to_complete: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did I earn so far on a contract that is not finished?

        Gives the profit that is taken now, rounded; below 0 it is a loss. Steps: "cost of the work" = all costs - left; "value of the work" = certified + uncertified; "profit so far" (notional profit) = value of the work - cost of the work; "certified in percent" = certified / price x 100. Only with to_complete: "cost in the end" = cost of the work + to_complete and "profit in the end" = price - cost in the end. Then "profit taken", "kept back" = profit so far - profit taken, "work in progress" = value of the work - kept back, and "still to get" = work in progress - cash (below 0: paid in advance). With fractions, the old cautious rule of textbooks: when the profit so far is a loss, all of it is taken; certified under 25%: nothing; from 25% to under 50%: 1/3 x profit so far x cash / certified; from 50% to under 90%: 2/3 x profit so far x cash / certified; from 90%: profit in the end x certified / price, which needs to_complete. With stage: profit in the end x certified / price, which always needs to_complete. In both, when the profit in the end is known and is a loss, all of that loss is taken now. The table "Contract" has the columns line and amount: all costs, and these amounts.

        costs: what was spent until now: material, wages, plant, overheads. 1000 at most
        price: the price of the whole contract, above 0
        certified: the work that was certified, at its price, from 0 to the price
        cash: the cash received, 0 or more; for fractions not more than certified
        rule: when the profit is taken
        left: the value of material and plant that is still on the site, 0 or more, and not more than the costs (default 0)
        uncertified: work that is done and not certified, at its cost, 0 or more (default 0)
        to_complete: the costs that are still to come until the end, 0 or more
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def contract_cost_account(
        self,
        costs: Rows,
        price: Number,
        certified: Number,
        cash: Number,
        rule: Literal["fractions", "stage"],
        *,
        left: Optional[Number] = ...,
        uncertified: Optional[Number] = ...,
        to_complete: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def process_cost(
        self,
        processes: Rows,
        *,
        opening: Optional[Rows] = ...,
        closing: Optional[Rows] = ...,
        by: Optional[Literal["average", "fifo"]] = ...,
        loss_of: Optional[Literal["input", "throughput"]] = ...,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do goods cost that go through several processes, with losses and half-finished units?

        Gives the cost of the good units of the last process. The good units of a process go to the next one with their rounded cost. Three kinds of cost are kept apart: from before (units of the process before, always fully done), material, and conversion (wages and overheads). For each process: units that came in = units from before + units put in. Normal loss = loss percent of them (or of opening + came in - closing, see loss_of); it bears no cost, and its scrap value (normal loss x scrap) is taken off the cost of this period: off from before when units came from the process before, otherwise off material. Abnormal loss = opening + came in - done - closing - normal loss; below 0 it is an abnormal gain. It counts as fully done in all three kinds. Equivalent units with average: done + closing x its degree + abnormal loss; the cost is that of the opening units + this period. With fifo: done - opening x its degree + closing x its degree + abnormal loss; the cost is that of this period only, and opening units are finished first, so done must not be less than opening. Cost of one = cost / equivalent units, for each kind, not rounded. Closing units, abnormal loss and scrap value are rounded half up to places, and the good units take the rest, so that everything adds up. For each process there is a table "Cost of NAME" with the columns line, units and amount: the rows opening units, from before, units put in (with the material), conversion, abnormal gain, to account for; then normal loss (with its scrap value), abnormal loss, good units, closing units, accounted for. Rows that are 0 in units and amount are left out. A table "Units of NAME" has the columns what, from before, material and conversion, and the rows good units, abnormal loss (below 0 for a gain), closing units, less opening units (only with fifo; below 0), equivalent units, cost, and cost of one; the column from before is empty in the first process. Steps for each process: "NAME: good units" (their cost), "NAME: cost of one good unit" = that / done, not rounded, and when there is one "NAME: abnormal loss" or "NAME: abnormal gain" = what it does to the profit: abnormal units x scrap, rounded, less their cost (above 0 for a gain).

        processes: the processes in their order; 20 at most
        opening: half-finished units at the start, for the processes that have some
        closing: half-finished units at the end, for the processes that have some
        by: what happens with the work of the last period (default average)
        loss_of: what the normal loss is a percentage of (default input)
        places: the decimals of money, from 0 to 10 (default 2)
        """
    @overload
    def process_cost(
        self,
        processes: Rows,
        *,
        opening: Optional[Rows] = ...,
        closing: Optional[Rows] = ...,
        by: Optional[Literal["average", "fifo"]] = ...,
        loss_of: Optional[Literal["input", "throughput"]] = ...,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def equivalent_units(
        self,
        finished: Number,
        by: Literal["average", "fifo"],
        *,
        closing: Optional[Number] = ...,
        closing_done: Optional[Number] = ...,
        opening: Optional[Number] = ...,
        opening_done: Optional[Number] = ...,
        lost: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        opening_cost: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many whole units are half-finished units worth?

        Gives the equivalent units of one period for one kind of cost, such as material or wages. average: finished + lost + closing x closing_done / 100. fifo: that less opening x opening_done / 100. Not rounded. With cost, the step "cost of one" = (opening_cost + cost) / equivalent units with average, and cost / equivalent units with fifo, not rounded; the value stays the units. Units started = finished + lost + closing - opening, which must not be below 0.

        finished: good units that were finished, with those that were half-finished at the start, 0 or more, with 10 decimals at most and not above 10000000000
        by: what happens with the work of the last period
        closing: half-finished units at the end, 0 or more (default 0)
        closing_done: how far they are done for this kind of cost, from 0 to 100 (default 0)
        opening: half-finished units at the start, 0 or more; for fifo not more than finished (default 0)
        opening_done: how far they were done, from 0 to 100 (default 0)
        lost: units lost beyond the normal loss, fully done, 0 or more; a normal loss is left out (default 0)
        cost: the cost of this period, 0 or more, with 10 decimals at most and not above 1000000000000000
        opening_cost: the cost that the half-finished units had at the start, 0 or more (default 0)
        """
    @overload
    def equivalent_units(
        self,
        finished: Number,
        by: Literal["average", "fifo"],
        *,
        closing: Optional[Number] = ...,
        closing_done: Optional[Number] = ...,
        opening: Optional[Number] = ...,
        opening_done: Optional[Number] = ...,
        lost: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        opening_cost: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def joint_products(
        self,
        cost: Number,
        products: Rows,
        by: Literal["units", "sales", "net", "margin"],
        *,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How is one cost shared out over several products of the same process?

        Gives the cost of all products together: the common cost + all further costs. units: in the ratio of the quantities. sales: in the ratio of quantity x split_price. net: in the ratio of quantity x price - further (net realisable value), which must not be below 0 for any of them. For these three, each share is cut off at places, and the units left over go to those that lost most by the cut, the first one when they are equal, so that the shares add up exactly. margin: so that every product has the same gross margin: the margin of all = (all sales - all further costs - cost) / all sales, and the share of a product = its sales x (1 - margin) - its further costs, rounded half up to places, and the last product takes the rest; a share can be below 0, and a note says so. The table "Products" has the columns product, quantity, share of the common cost, further costs, cost, for one (cost / quantity, not rounded), sales (quantity x price, or quantity x split_price when there is no price; empty without both), profit (sales - cost) and margin in percent of sales, and a last row total.

        cost: the common cost, 0 or more, with no more decimals than places
        products: the products; 50 at most
        by: how the common cost is shared out
        places: the decimals of money, from 0 to 10 (default 2)
        """
    @overload
    def joint_products(
        self,
        cost: Number,
        products: Rows,
        by: Literal["units", "sales", "net", "margin"],
        *,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def by_product(
        self,
        cost: Number,
        quantity: Number,
        by_quantity: Number,
        by_price: Number,
        by: Literal["cost", "income"],
        *,
        by_costs: Optional[Number] = ...,
        sold: Optional[Number] = ...,
        price: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does my main product cost when a side product brings in some money?

        Gives the cost of the main product, rounded. Steps: "value of the side product" = by_quantity x by_price - by_costs, rounded; "cost of the main product" = cost - that value with cost, or cost itself with income; "cost of one" = cost of the main product / quantity, not rounded. Only with sold and price: "sales" = sold x price, rounded; "cost of what was sold" = cost of the main product x sold / quantity, rounded; "other income" = the value of the side product, only with income; "profit" = sales - cost of what was sold + other income. The table "Main product" has these lines with the columns line and amount, without cost of one.

        cost: the cost of the whole process, 0 or more, with 10 decimals at most and not above 1000000000000000
        quantity: how much of the main product came out, above 0, with 10 decimals at most and not above 10000000000
        by_quantity: how much of the side product came out, 0 or more, with 10 decimals at most and not above 10000000000
        by_price: what one unit of the side product brings, 0 or more
        by: what happens with its value
        by_costs: the costs of finishing and selling all of the side product, 0 or more (default 0)
        sold: how much of the main product was sold, from 0 to quantity, for the profit; give price with it
        price: what one unit of the main product brings, 0 or more
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def by_product(
        self,
        cost: Number,
        quantity: Number,
        by_quantity: Number,
        by_price: Number,
        by: Literal["cost", "income"],
        *,
        by_costs: Optional[Number] = ...,
        sold: Optional[Number] = ...,
        price: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def service_cost(
        self,
        costs: Rows,
        trips: Rows,
        units: Literal["absolute", "commercial"],
        *,
        profit: Optional[Number] = ...,
        profit_on: Optional[Literal["cost", "price"]] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does one unit of a service cost, such as a tonne carried for one kilometre?

        Gives the cost of one unit of service, not rounded (15 decimals): all costs / units of service. absolute: units = load x distance x times of every row, added. commercial: units = average load x all distance, where the average load = all (load x times) / all times, and all distance = all (distance x times). Steps: "fixed costs", "upkeep", "running costs" (the sums of their lines), "all costs", "units of service", "profit" = all costs x profit / 100 when it is on cost, or all costs x profit / (100 - profit) when it is on price, rounded; "to charge" = all costs + profit; "price of one" = to charge / units, not rounded; "cost of one" comes last. The table "Service" has the columns line, amount and for one (not rounded): all lines, the three sums, all costs, and with a profit also profit and to charge.

        costs: the costs of the period; 1000 at most
        trips: the service of the period; 1000 at most. Empty trips have the load 0. For a hospital: beds in use and days; for a canteen: meals and 1
        units: how the units are counted
        profit: the profit in percent, from 0 to 10000, and below 100 when it is on the price (default 0)
        profit_on: what the profit in percent is counted on (default cost)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def service_cost(
        self,
        costs: Rows,
        trips: Rows,
        units: Literal["absolute", "commercial"],
        *,
        profit: Optional[Number] = ...,
        profit_on: Optional[Literal["cost", "price"]] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cost_reconciliation(
        self,
        profit: Number,
        from_: Literal["cost", "financial"],
        lines: Rows,
        *,
        other: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Why do my cost books and my financial books show different profits?

        Gives the profit by the other books. From the cost books to the financial books, each line changes the profit by: cost_books - financial_books for an expense and for opening stock; financial_books - cost_books for income and for closing stock. From the financial books to the cost books the signs are the other way round. The table "Reconciliation" has the columns line, in the cost books, in the financial books and change: the first row is the profit that is given, then all lines, and the last row is the other profit, both in the column change. Steps: "what makes it higher", "what makes it lower" (below 0), "profit by the financial books" or "profit by the cost books". With other there is also "not explained" = other - the profit that was found; the value stays the profit that was found. Nothing is rounded.

        profit: the profit that you start from; below 0 for a loss
        from_: whose profit it is
        lines: everything that the two books show differently; what stands only in one of them has 0 in the other. 1000 at most
        other: the profit by the other books, when you know it
        """
    @overload
    def cost_reconciliation(
        self,
        profit: Number,
        from_: Literal["cost", "financial"],
        lines: Rows,
        *,
        other: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def backflush(
        self,
        bought: Number,
        conversion: Number,
        finished: Number,
        sold: Number,
        material_one: Number,
        conversion_one: Number,
        points: Literal["bought-finished-sold", "bought-sold", "finished-sold"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do I find costs backwards from what was finished (backflush costing)?

        Gives the cost of sales at standard cost, rounded: sold x (material_one + conversion_one). The table "Balances" has the columns line and amount with the rows material and work in progress, finished goods, cost of sales, and conversion not charged (real conversion costs - those that were charged; below 0 when too much was charged). The table "Entries" has the columns when, debit, credit and amount. bought-finished-sold: material and work in progress = bought - finished x material_one; finished goods = (finished - sold) x (material_one + conversion_one); charged conversion = finished x conversion_one. bought-sold: everything that is not sold stays in material and work in progress at its material cost, bought - sold x material_one; finished goods = 0; charged conversion = sold x conversion_one. finished-sold: material is only written down when goods are finished, so material and work in progress = 0; the rest as with bought-finished-sold. All amounts are rounded each by itself. There is no stock at the start.

        bought: the material that was bought, 0 or more, with 10 decimals at most and not above 1000000000000000
        conversion: the real wages and overheads, 0 or more, with 10 decimals at most and not above 1000000000000000
        finished: the units that were finished, 0 or more, with 10 decimals at most and not above 10000000000
        sold: the units that were sold, from 0 to finished
        material_one: the standard cost of the material in one unit, 0 or more, with 10 decimals at most and not above 10000000000
        conversion_one: the standard cost of wages and overheads for one unit, 0 or more, with 10 decimals at most and not above 10000000000
        points: when something is written in the books
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def backflush(
        self,
        bought: Number,
        conversion: Number,
        finished: Number,
        sold: Number,
        material_one: Number,
        conversion_one: Number,
        points: Literal["bought-finished-sold", "bought-sold", "finished-sold"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def break_even_mix(
        self,
        fixed: Number,
        products: Rows,
        *,
        profit: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much must I sell to lose nothing when I sell several products?

        Gives the sales in money, rounded, at which all products together cover the fixed costs and the wanted profit, when they are always sold in the same mix. Steps: "sales of one mix" = all share x price; "contribution of one mix" = all share x (price - variable), which must be above 0; "mixes" = (fixed + profit) / contribution of one mix, not rounded; "contribution in percent of sales"; "sales" = mixes x sales of one mix. The table "Products" has the columns product, share, contribution of one, units (mixes x share, not rounded), whole units (always up), sales (rounded each by itself) and contribution (units x contribution of one, rounded), and a last row total, where sales and contribution are the rounded sums and not the sums of the cells.

        fixed: the costs that stay the same however much is sold, 0 or more
        products: the products; 100 at most
        profit: a profit to earn on top, 0 or more (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def break_even_mix(
        self,
        fixed: Number,
        products: Rows,
        *,
        profit: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def financial_leverage(
        self,
        ebit: Number,
        interest: Number,
        *,
        preferred: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """By how much does the profit of the owners move when the operating profit moves by 1%?

        Gives the financial leverage, with 15 decimals: ebit / (ebit - interest - preferred / (1 - percent / 100)). The part below the line is the step "left for the owners before tax"; when it is not above 0, it is refused.

        ebit: the operating profit: before interest and tax, above 0
        interest: the interest, 0 or more
        preferred: dividends on preference shares, 0 or more (default 0)
        percent: the tax on the profit in percent, from 0 to below 100 (default 0)
        """
    @overload
    def financial_leverage(
        self,
        ebit: Number,
        interest: Number,
        *,
        preferred: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def total_leverage(
        self,
        contribution: Number,
        fixed: Number,
        *,
        interest: Optional[Number] = ...,
        preferred: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """By how much does the profit of the owners move when the sales move by 1%?

        Gives the total leverage, with 15 decimals: contribution / (contribution - fixed - interest - preferred / (1 - percent / 100)). Steps: "operating profit" = contribution - fixed, "operating leverage" = contribution / operating profit, "left for the owners before tax", "financial leverage" = operating profit / that, and "total leverage", which is the one times the other. When the operating profit or what is left for the owners is not above 0, it is refused.

        contribution: the sales less all variable costs, above 0
        fixed: the costs that stay the same however much is sold, 0 or more
        interest: the interest, 0 or more (default 0)
        preferred: dividends on preference shares, 0 or more (default 0)
        percent: the tax on the profit in percent, from 0 to below 100 (default 0)
        """
    @overload
    def total_leverage(
        self,
        contribution: Number,
        fixed: Number,
        *,
        interest: Optional[Number] = ...,
        preferred: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def contribution(
        self,
        price: Number,
        variable: Number,
        *,
        units: Optional[Number] = ...,
        fixed: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does each sale leave for the fixed costs and the profit (contribution)?

        Gives the contribution of all units, exactly: units x (price - variable); it can be below 0. Steps: "contribution of one" = price - variable; "contribution in percent of sales" (P/V ratio) = contribution of one / price x 100, with 15 decimals; "contribution"; only with fixed: "profit" = contribution - fixed; the value stays the contribution.

        price: what one unit brings, above 0
        variable: the costs that each unit adds (variable costs), 0 or more
        units: how many are sold, 0 or more (default 1)
        fixed: the fixed costs, 0 or more, for the profit
        """
    @overload
    def contribution(
        self,
        price: Number,
        variable: Number,
        *,
        units: Optional[Number] = ...,
        fixed: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def target_profit(
        self,
        fixed: Number,
        price: Number,
        variable: Number,
        *,
        profit: Optional[Number] = ...,
        margin: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much must I sell to earn a certain profit?

        Gives the whole units, always up. Give profit (an amount) or margin (a percentage of the sales), both after the tax in percent. Steps: "from each unit" = price - variable; with profit: "profit before tax" = profit / (1 - percent / 100) and "units" = (fixed + profit before tax) / from each unit; with margin: "profit before tax in each unit" = price x margin / (100 - percent) and "units" = fixed / (from each unit - that), which is refused when nothing is left there. Then "whole units", and "sales" = whole units x price. Units and the profit before tax are not rounded.

        fixed: the costs that stay the same however much is sold, 0 or more
        price: what one unit brings, above 0
        variable: the variable costs of one unit, 0 or more and below the price
        profit: the wanted profit as an amount, 0 or more
        margin: the wanted profit in percent of the sales, from 0 to below 100
        percent: the tax on the profit in percent, from 0 to below 100 (default 0)
        """
    @overload
    def target_profit(
        self,
        fixed: Number,
        price: Number,
        variable: Number,
        *,
        profit: Optional[Number] = ...,
        margin: Optional[Number] = ...,
        percent: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def absorption_profit(
        self,
        made: Number,
        sold: Number,
        price: Number,
        variable: Number,
        fixed: Number,
        *,
        opening: Optional[Number] = ...,
        normal: Optional[Number] = ...,
        selling: Optional[Number] = ...,
        other_fixed: Optional[Number] = ...,
        opening_fixed: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is my profit when fixed costs are a part of the stock (absorption costing)?

        Gives the profit, rounded: sales - cost of what was sold (its variable and its fixed costs of making) - fixed costs that were not charged - selling costs. Opening stock is sold first, and its variable cost is that of this period. Rate = fixed / normal. Stock at the end = opening + made - sold; the fixed costs in it are (the units of this period that are left) x rate + (units of the opening stock that are left) x opening_fixed. The table "Reconciliation" has the columns line and amount with the rows profit with fixed costs in stock (absorption), fixed costs in the stock at the end (taken off), fixed costs in the stock at the start (added), rounding (only when the rounded lines make a difference), and profit without them (marginal). The table "Profit" has the columns line and amount: sales; stock at the start, variable costs of making, fixed costs charged (made x rate), stock at the end (taken off), cost of sales; fixed costs not charged = fixed - made x rate (below 0 when too much was charged); gross profit = sales - cost of sales - fixed costs not charged; variable selling costs; other fixed costs; profit. Every line is rounded, and the sums are made of the rounded lines.

        made: units made, above 0
        sold: units sold, 0 or more, and not more than opening + made
        price: what one unit brings, 0 or more
        variable: the variable costs of making one unit, 0 or more
        fixed: the fixed costs of making, for the period, 0 or more
        opening: units in stock at the start, 0 or more (default 0)
        normal: the units that are usually made, above 0; the fixed costs are spread over them. Without it they are spread over the units made
        selling: the variable costs of selling one unit, 0 or more (default 0)
        other_fixed: the fixed costs of office and selling, 0 or more (default 0)
        opening_fixed: the fixed costs in one unit of the opening stock, 0 or more; without it the rate of this period is used
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def absorption_profit(
        self,
        made: Number,
        sold: Number,
        price: Number,
        variable: Number,
        fixed: Number,
        *,
        opening: Optional[Number] = ...,
        normal: Optional[Number] = ...,
        selling: Optional[Number] = ...,
        other_fixed: Optional[Number] = ...,
        opening_fixed: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def marginal_profit(
        self,
        made: Number,
        sold: Number,
        price: Number,
        variable: Number,
        fixed: Number,
        *,
        opening: Optional[Number] = ...,
        normal: Optional[Number] = ...,
        selling: Optional[Number] = ...,
        other_fixed: Optional[Number] = ...,
        opening_fixed: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is my profit when fixed costs are never a part of the stock (marginal or variable costing)?

        Gives the profit, rounded: sold x (price - variable - selling) - fixed - other_fixed. Opening stock is sold first, and its variable cost is that of this period. Rate = fixed / normal. Stock at the end = opening + made - sold; the fixed costs in it are (the units of this period that are left) x rate + (units of the opening stock that are left) x opening_fixed. The table "Reconciliation" has the columns line and amount with the rows profit with fixed costs in stock (absorption), fixed costs in the stock at the end (taken off), fixed costs in the stock at the start (added), rounding (only when the rounded lines make a difference), and profit without them (marginal). The table "Profit" has the columns line and amount: sales, variable costs of what was sold, variable selling costs, contribution, fixed costs of making, other fixed costs, profit. Every line is rounded, and the sums are made of the rounded lines.

        made: units made, above 0
        sold: units sold, 0 or more, and not more than opening + made
        price: what one unit brings, 0 or more
        variable: the variable costs of making one unit, 0 or more
        fixed: the fixed costs of making, for the period, 0 or more
        opening: units in stock at the start, 0 or more (default 0)
        normal: the units that are usually made, above 0; the fixed costs are spread over them. Without it they are spread over the units made
        selling: the variable costs of selling one unit, 0 or more (default 0)
        other_fixed: the fixed costs of office and selling, 0 or more (default 0)
        opening_fixed: the fixed costs in one unit of the opening stock, 0 or more; without it the rate of this period is used
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def marginal_profit(
        self,
        made: Number,
        sold: Number,
        price: Number,
        variable: Number,
        fixed: Number,
        *,
        opening: Optional[Number] = ...,
        normal: Optional[Number] = ...,
        selling: Optional[Number] = ...,
        other_fixed: Optional[Number] = ...,
        opening_fixed: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cost_behaviour(
        self,
        levels: Rows,
        by: Literal["high-low", "line"],
        *,
        units: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which part of a cost is fixed, and which part moves with the units?

        Gives the variable cost of one unit, with 15 decimals. high-low: (cost at the most units - cost at the fewest units) / (most units - fewest units); when several rows have the same number of units, the first one counts. line: the slope of the straight line through all rows (least squares). Steps: "variable cost of one", "fixed cost" = with high-low, cost at the most units - most units x variable cost of one; with line, average cost - average units x variable cost of one. It can be below 0, and a note says what that means. Only with units: "cost of N units" = fixed cost + units x variable cost of one, with a note when this is outside of the rows. With line also "explained in percent" (R squared x 100). Nothing is rounded but to 15 decimals. The value stays the variable cost of one.

        levels: periods with their units and their whole cost; 2 to 1000, with at least two different numbers of units
        by: how the line is found
        units: a number of units for which you want the cost, 0 or more
        """
    @overload
    def cost_behaviour(
        self,
        levels: Rows,
        by: Literal["high-low", "line"],
        *,
        units: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def scale_economies(
        self,
        levels: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Does one unit get cheaper when I make more (economies of scale)?

        Gives the units with the lowest average cost; the fewest when several are equal. The table "Scale" has the columns units, cost, for one (cost / units), one more (the cost of each further unit since the row before: change of the cost / change of the units; empty in the first row), elasticity (one more / for one of the row before: below 1 the average falls) and effect (cheaper, same or dearer, by comparing the average with the row before; an empty text in the first row). Steps: "lowest average cost" and "units with the lowest average cost". Ratios have 15 decimals.

        levels: numbers of units with their whole cost, each number larger than the one before; 2 to 1000
        """
    @overload
    def scale_economies(
        self,
        levels: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def shutdown_point(
        self,
        fixed: Number,
        stays: Number,
        price: Number,
        variable: Number,
        *,
        closing: Optional[Number] = ...,
        units: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """From which sales on is it better to keep a factory running than to close it for some time?

        Gives the units at which both are equally good, with 15 decimals: (fixed - stays - closing) / (price - variable); 0 when that is below 0, and then running is always better. Steps: "saved by closing" = fixed - stays - closing; "from each unit" = price - variable, which must be above 0; "sales" = units x price; only with units: "result when running" = units x from each unit - fixed, "result when closed" = -(stays + closing), "running is better by" = the one less the other. The value stays the units of the shutdown point.

        fixed: the costs that stay the same however much is sold, 0 or more
        stays: the fixed costs that stay when it is closed, such as rent, from 0 to fixed
        price: what one unit brings, above 0
        variable: the variable costs of one unit, 0 or more and below the price
        closing: the extra costs of closing and opening again, 0 or more (default 0)
        units: the units that you expect to sell, 0 or more
        """
    @overload
    def shutdown_point(
        self,
        fixed: Number,
        stays: Number,
        price: Number,
        variable: Number,
        *,
        closing: Optional[Number] = ...,
        units: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def margin_levels(
        self,
        products: Rows,
        *,
        groups: Optional[Rows] = ...,
        company: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does each product and each group leave, level by level (contribution in several steps)?

        Gives the profit of the company, exactly: all sales - all variable costs - own fixed costs of the products - fixed costs of the groups - fixed costs of the company. The table "Products" has the columns product, group, sales, variable costs, contribution 1 (sales - variable costs), own fixed costs, contribution 2 (contribution 1 - own fixed costs) and percent (contribution 2 / sales x 100), and a last row total. The table "Groups" has the columns group, contribution 2 (of its products), fixed costs of the group and contribution 3 (the difference), in the order in which the groups first come, and a last row total. Steps: "contribution 1", "contribution 2", "contribution 3" and "profit".

        products: the products; 500 at most
        groups: fixed costs of a whole group; a group that is left out has none
        company: the fixed costs of the whole company, 0 or more (default 0)
        """
    @overload
    def margin_levels(
        self,
        products: Rows,
        *,
        groups: Optional[Rows] = ...,
        company: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def make_or_buy(
        self,
        units: Number,
        price: Number,
        variable: Number,
        *,
        fixed_saved: Optional[Number] = ...,
        other_use: Optional[Number] = ...,
        buy_extra: Optional[Number] = ...,
        fixed_stays: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Should I make a part myself or buy it?

        Gives the cost of buying less the cost of making: above 0 making is cheaper by this, below 0 buying is. The cost of making = units x variable + fixed_saved + other_use; the cost of buying = units x price + buy_extra. Only what changes is counted. Nothing is rounded. The table "Make or buy" has the columns line, make and buy, with the rows each unit (the amounts for all units), fixed costs that end, lost by making (other_use), further costs of buying, and total. The table "Not counted" has the row fixed costs that stay. Steps: "cost of making", "cost of buying", "buying less making", and, when price is not variable, "equally good at" = (fixed_saved + other_use - buy_extra) / (price - variable) units, with 15 decimals, only when that is above 0; the value stays buying less making.

        units: how many are needed, above 0
        price: what one costs when it is bought, 0 or more
        variable: what one costs when it is made: material, wages, variable overheads, 0 or more
        fixed_saved: fixed costs that end when it is not made, 0 or more (default 0)
        other_use: what the room or the machine could earn when it is not used for this, 0 or more (default 0)
        buy_extra: further costs of buying, such as freight and checks, for all units, 0 or more (default 0)
        fixed_stays: fixed costs that stay in any case; only shown (default 0)
        """
    @overload
    def make_or_buy(
        self,
        units: Number,
        price: Number,
        variable: Number,
        *,
        fixed_saved: Optional[Number] = ...,
        other_use: Optional[Number] = ...,
        buy_extra: Optional[Number] = ...,
        fixed_stays: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def special_order(
        self,
        units: Number,
        price: Number,
        variable: Number,
        *,
        extra: Optional[Number] = ...,
        free: Optional[Number] = ...,
        normal_price: Optional[Number] = ...,
        normal_variable: Optional[Number] = ...,
        fixed_stays: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Should I take an order at a lower price?

        Gives what the order adds to the profit; below 0 it takes something away. = units x price - units x variable - extra - displaced units x (normal_price - normal_variable). Displaced units = units - free, or 0; without free there is enough room. Only what changes is counted. Nothing is rounded. The table "Order" has the columns line and amount with the rows sales of the order, variable costs, further costs, lost on usual sales, change of the profit (costs with a minus). The table "Not counted" has the row fixed costs that stay. Steps: "displaced units", "lost on usual sales", "lowest price" = variable + (extra + lost on usual sales) / units, with 15 decimals, and "change of the profit" at the end.

        units: how many the customer wants, above 0
        price: the price for one in this order, 0 or more
        variable: what one of this order costs: material, wages, variable overheads, 0 or more
        extra: further costs of the whole order, such as a tool, 0 or more (default 0)
        free: how many could be made with the room that is free, 0 or more
        normal_price: the usual price, needed when units are displaced, 0 or more (default 0)
        normal_variable: the variable costs of one in the usual business, 0 or more (default 0)
        fixed_stays: fixed costs that stay in any case; only shown (default 0)
        """
    @overload
    def special_order(
        self,
        units: Number,
        price: Number,
        variable: Number,
        *,
        extra: Optional[Number] = ...,
        free: Optional[Number] = ...,
        normal_price: Optional[Number] = ...,
        normal_variable: Optional[Number] = ...,
        fixed_stays: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def drop_product(
        self,
        sales: Number,
        variable: Number,
        fixed_saved: Number,
        *,
        fixed_stays: Optional[Number] = ...,
        others_lose: Optional[Number] = ...,
        other_use: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Should I drop a product or close a branch?

        Gives how the profit changes when it is dropped; above 0 dropping is better. = -sales + variable + fixed_saved - others_lose + other_use - closing. Only what changes is counted. Nothing is rounded. The table "Dropped" has the columns line and amount with the rows lost sales, variable costs saved, fixed costs saved, lost on other products, earned with the room, costs of closing, change of the profit. The table "Not counted" has the row fixed costs that stay. Steps: "result as it is shown now" = sales - variable - fixed_saved - fixed_stays; "contribution after its own fixed costs" = sales - variable - fixed_saved; "change of the profit" at the end.

        sales: its sales, 0 or more
        variable: its variable costs, 0 or more
        fixed_saved: fixed costs that end with it, 0 or more
        fixed_stays: fixed costs that it bears now and that stay, 0 or more; only shown (default 0)
        others_lose: the contribution that other products lose; below 0 when they gain (default 0)
        other_use: what the room or the money could earn instead, 0 or more (default 0)
        closing: what the closing costs, once, 0 or more (default 0)
        """
    @overload
    def drop_product(
        self,
        sales: Number,
        variable: Number,
        fixed_saved: Number,
        *,
        fixed_stays: Optional[Number] = ...,
        others_lose: Optional[Number] = ...,
        other_use: Optional[Number] = ...,
        closing: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def scarce_resource(
        self,
        available: Number,
        products: Rows,
        *,
        fixed: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What should I make when there is not enough of something, such as machine hours?

        Gives the highest contribution that is possible, exactly. First the least units of every product are made. Then the products follow by their contribution for each unit of what is short (contribution / need), the highest first, and the order of the list when they are equal; each one is made up to most, or as far as it reaches. The last one can be a part of a unit. Products with a contribution of 0 or below are not made beyond least. Steps: "contribution" and, only when fixed is above 0, "profit" = contribution - fixed; "left over" (what is not used), and "worth of one more" (contribution / need of the product that would be made next; 0 when nothing more can be sold). The value is the contribution. The table "Plan" has the columns rank, product, contribution of one, need, for one unit of what is short (15 decimals), units, used and contribution, in the order of the ranks, and a last row total. Refused when the least units need more than there is.

        available: how much there is of what is short, 0 or more
        products: the products; 200 at most
        fixed: the fixed costs, for the profit, 0 or more (default 0)
        """
    @overload
    def scarce_resource(
        self,
        available: Number,
        products: Rows,
        *,
        fixed: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def process_further(
        self,
        products: Rows,
        *,
        joint_cost: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Should I sell a product now, or work on it and sell it for more?

        Gives what the right choice for every product gains over selling everything now: the sum of all gains above 0. For each product: gain = later_quantity x later_price - quantity x price - further. When the gain is 0 or below, it is sold now. Only what changes is counted. Nothing is rounded. The table "Products" has the columns product, sales now, sales later, further costs, gain and choice (the words sell now or work on), and a last row total of the four amounts. The table "Not counted" has the row common cost. Steps: a line for each product with its name (its gain), and "gain of the right choices".

        products: the products; 200 at most
        joint_cost: the common cost until now; it is spent in any case and only shown (default 0)
        """
    @overload
    def process_further(
        self,
        products: Rows,
        *,
        joint_cost: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def replace_or_keep(
        self,
        price: Number,
        old_costs: Numbers,
        new_costs: Numbers,
        percent: Number,
        *,
        old_value: Optional[Number] = ...,
        old_end: Optional[Number] = ...,
        new_end: Optional[Number] = ...,
        book_value: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Should I replace a machine now or keep it?

        Gives what replacing gains over keeping, in money of today, rounded; above 0 replacing is better. = (all costs of keeping - all costs of replacing) at today's value. Costs of keeping: old_costs of each year less old_end at the end of the last year. Costs of replacing: price - old_value today, new_costs of each year, less new_end at the end of the last year. Yearly costs come at the end of each year and are divided by (1 + percent / 100)^year. The table "Years" has the columns year, keep, replace, saved (keep - replace), factor (15 decimals) and saved today (rounded each by itself); year 0 is today, and a last row total. Steps: "keeping today", "replacing today" and "replacing is better by", each rounded from the exact numbers. The value in the books is not counted, because it is spent. Taxes are not in it.

        price: the price of the new machine, 0 or more
        old_costs: the running costs of the old one in each year, 0 or more: 90000 95000 100000. 1 to 100 years
        new_costs: the running costs of the new one in the same years, as many numbers
        percent: the interest in percent a year, from 0 to 1000; 0 compares without interest
        old_value: what the old one brings when it is sold today, 0 or more (default 0)
        old_end: what the old one brings at the end, 0 or more (default 0)
        new_end: what the new one brings at the end, 0 or more (default 0)
        book_value: the value of the old one in the books; only shown, in the table Not counted (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def replace_or_keep(
        self,
        price: Number,
        old_costs: Numbers,
        new_costs: Numbers,
        percent: Number,
        *,
        old_value: Optional[Number] = ...,
        old_end: Optional[Number] = ...,
        new_end: Optional[Number] = ...,
        book_value: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cost_plus_price(
        self,
        variable: Number,
        percent: Number,
        on: Literal["cost", "price", "capital"],
        *,
        fixed: Optional[Number] = ...,
        units: Optional[Number] = ...,
        capital: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What price covers my cost and a profit?

        Gives the price of one unit, rounded. "cost of one" = variable + fixed / units. cost: price = cost of one x (1 + percent / 100) (markup). price: price = cost of one / (1 - percent / 100) (margin). capital: price = cost of one + capital x percent / 100 / units (return on the money in the business). Steps: "cost of one", "profit in one" (both not rounded), "price", and "rounded".

        variable: the variable costs of one unit, or its whole cost when fixed is 0; 0 or more
        percent: the profit in percent, from 0 to 10000, and below 100 when it is on the price
        on: what the percentage is counted on
        fixed: the fixed costs of all units, 0 or more (default 0)
        units: the units, above 0 (default 1)
        capital: only for capital: the money that is in it, above 0 (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def cost_plus_price(
        self,
        variable: Number,
        percent: Number,
        on: Literal["cost", "price", "capital"],
        *,
        fixed: Optional[Number] = ...,
        units: Optional[Number] = ...,
        capital: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def target_cost(
        self,
        price: Number,
        percent: Number,
        profit_on: Literal["cost", "price"],
        *,
        cost: Optional[Number] = ...,
        parts: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What may a product cost, when the market sets the price?

        Gives the cost that is allowed, rounded: price x (1 - percent / 100) when the profit is on the price, and price / (1 + percent / 100) when it is on the cost. Only when the cost of today is known (cost, or the sum of the parts): "cost today", "to save" = cost today - allowed cost (below 0: it is already cheap enough) and "to save in percent" = to save / cost today x 100. The value stays the allowed cost. With parts, the table "Parts" has the columns part, cost today, allowed cost (the allowed cost x weight / all weights, rounded half up to the same places, and the last part takes the rest), to save (cost today - allowed cost), and value index (share of the weights / share of the cost today: below 1 the part costs more than it matters; 15 decimals; empty when the part costs 0), and a last row total. The table "Target" has these lines with the columns line and amount.

        price: the price that customers pay, above 0
        percent: the wanted profit in percent, 0 or more, and below 100 when it is on the price
        profit_on: what the profit in percent is counted on
        cost: what one costs today, 0 or more; not with parts
        parts: the parts of the product; 100 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def target_cost(
        self,
        price: Number,
        percent: Number,
        profit_on: Literal["cost", "price"],
        *,
        cost: Optional[Number] = ...,
        parts: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def best_price(
        self,
        points: Rows,
        variable: Number,
        by: Literal["line", "points"],
        *,
        fixed: Optional[Number] = ...,
        most: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which price brings the most profit?

        Gives the price with the highest profit, rounded. line: a straight line through the points, quantity = a - b x price (least squares; exact with two points). The best price is (a / b + variable) / 2, and when more than most would be sold at it, the price at which just most is sold, (a - most) / b. Steps: "lost for each step of the price" (b), "sold at a price of 0" (a), "price at which nothing is sold" = a / b, "best price", "rounded", "quantity" = a - b x the rounded price (at most most), "profit" = quantity x (rounded price - variable) - fixed. Refused when more is sold at higher prices, or when nothing is sold at a price above the variable cost. points: the point with the highest profit; the quantity of a point is at most most; the first one when several are equal. Steps: one line for each point, named "profit at a price of P", and then "best price", "rounded". The value is the rounded price.

        points: prices with the quantity that is sold at each; 2 to 200 with different prices (for points, 1 is enough)
        variable: the variable costs of one, 0 or more
        by: where the best price is looked for
        fixed: the fixed costs, 0 or more (default 0)
        most: how many can be made, above 0; without it there is no limit
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def best_price(
        self,
        points: Rows,
        variable: Number,
        by: Literal["line", "points"],
        *,
        fixed: Optional[Number] = ...,
        most: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def transfer_price(
        self,
        units: Number,
        variable: Number,
        *,
        free: Optional[Number] = ...,
        outside_price: Optional[Number] = ...,
        outside_variable: Optional[Number] = ...,
        buy_price: Optional[Number] = ...,
        final_price: Optional[Number] = ...,
        final_costs: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """At what price should one division sell to another division of the same company?

        Gives the lowest price that the selling division can take, with 15 decimals: variable + lost outside / units. Lost outside = displaced units x (outside_price - outside_variable); displaced units = units - free, or 0, when there is an outside price; it is never below 0. The highest price for the buying division is the lower one of buy_price and final_price - final_costs, of those that are given. Steps: "displaced units", "lost outside", "highest price" (only when it is known), "gain of the company" = (highest - lowest) x units (only when it is known; below 0 the divisions should not trade), and "lowest price" at the end. Nothing is rounded but to 15 decimals.

        units: how many go to the other division, above 0
        variable: the variable costs of one for the selling division when it sells inside, 0 or more
        free: how many it could make without losing outside sales, 0 or more (default 0)
        outside_price: the price on the outside market, 0 or more; left out when there is none
        outside_variable: the variable costs of one that is sold outside, with its selling costs, 0 or more; without it, the same as variable
        buy_price: what the buying division would pay to somebody else, 0 or more
        final_price: what the buying division gets for the finished product, 0 or more
        final_costs: its own variable costs for that, 0 or more (default 0)
        """
    @overload
    def transfer_price(
        self,
        units: Number,
        variable: Number,
        *,
        free: Optional[Number] = ...,
        outside_price: Optional[Number] = ...,
        outside_variable: Optional[Number] = ...,
        buy_price: Optional[Number] = ...,
        final_price: Optional[Number] = ...,
        final_costs: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def life_cycle_cost(
        self,
        costs: Rows,
        percent: Number,
        *,
        units: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does something cost over its whole life?

        Gives all costs in money of today, rounded from the exact sum. Each cost comes at the end of every year from `from` to `to`; year 0 is today. In the year y it is amount x (1 + growth / 100)^(y - from), and it is divided by (1 + percent / 100)^y. Steps: "all costs" (without interest, rounded), "cost for a year" = the cost of today spread evenly over the years 1 to the last year with interest (annuity: cost x i / (1 - (1 + i)^-n), or cost / n at 0 percent), rounded, only when the last year is 1 or later; with units "cost of one" = cost of today / units, not rounded; and "cost of today" at the end. The table "Years" has the columns year, cost, factor (15 decimals) and today; the table "Costs" has the columns cost, all years, today and percent (of the cost of today; empty when that is not above 0). Both have a last row total, which is rounded from the exact sum; the cells are rounded each by itself.

        costs: all costs; what it brings in, such as its value at the end, is below 0. 200 at most
        percent: the interest in percent a year, from 0 to 1000
        units: how many units it makes in its whole life, above 0
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def life_cycle_cost(
        self,
        costs: Rows,
        percent: Number,
        *,
        units: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def quality_cost(
        self,
        lines: Rows,
        *,
        sales: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does good and bad quality cost me?

        Gives all costs of quality, exactly. Steps: the sums "prevention", "checking", "faults found inside", "faults found by customers"; "cost of good quality" = the first two; "cost of bad quality" = the last two; only with sales "percent of sales"; "cost of quality" at the end. The table "Quality" has the columns line, amount, percent of all and percent of sales (empty without sales): all lines and these seven sums. Percentages have 15 decimals in the data.

        lines: the costs of the period; 1000 at most
        sales: the sales of the period, above 0
        """
    @overload
    def quality_cost(
        self,
        lines: Rows,
        *,
        sales: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def throughput(
        self,
        products: Rows,
        available: Number,
        costs: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which product earns most at the machine that limits everything (throughput accounting)?

        Gives the throughput accounting ratio of all products together, with 15 decimals: all throughput / costs. Throughput of one = price - material. Throughput of one hour = that / time. "cost of one hour" = costs / available. Ratio of a product = throughput of one hour / cost of one hour; above 1 it earns more than the factory costs in that time. Steps: "cost of one hour", "hours used" = all units x time, "throughput" = all units x throughput of one, "profit" = throughput - costs, "ratio". The table "Products" has the columns rank (by the ratio, the highest first; equal ones in the order of the list), product, throughput of one, throughput of one hour, ratio, units, hours and throughput, in the order of the ranks, and a last row total. Refused when the units need more hours than there are.

        products: the products; 200 at most
        available: the hours that this machine has in the period, above 0
        costs: all other costs of the factory in the period, with wages, above 0
        """
    @overload
    def throughput(
        self,
        products: Rows,
        available: Number,
        costs: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def just_in_time(
        self,
        stock_now: Number,
        stock_later: Number,
        percent: Number,
        *,
        changes: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do I save a year when goods come just in time?

        Gives what is saved in a year, rounded; below 0 it costs more. = (stock_now - stock_later) x percent / 100, rounded, + all changes (now - later). Steps: "money set free" = stock_now - stock_later (once, not in the value), "saved on the stock", "saved on other costs" (below 0 when they rise), "saved in a year". The table "Year" has the columns cost, now, later and saved: a first row cost of the stock (stock x percent / 100, rounded; its saved cell is the step, and the cell later is now less saved), all changes, and a last row total.

        stock_now: the average value of the stock now, 0 or more
        stock_later: its average value with just in time, 0 or more
        percent: what stock costs in percent of its value a year: interest, room, insurance, loss. From 0 to 1000
        changes: other costs of a year that change: orders, freight, higher prices, lost sales when something is missing, fewer faults. 200 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def just_in_time(
        self,
        stock_now: Number,
        stock_later: Number,
        percent: Number,
        *,
        changes: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def learning_curve(
        self,
        first: Number,
        percent: Number,
        units: Union[int, str],
        by: Literal["average", "unit"],
        *,
        before: Optional[Union[int, str]] = ...,
        hour_rate: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much time does work take when people get faster with practice (learning curve)?

        Gives the time for these units together, with 15 decimals. b = ln(percent / 100) / ln 2. average (Wright): the average time of the first x units is first x x^b, so the time for all x is first x x^(b + 1). unit (Crawford): the time of unit number x alone is first x x^b, and the times are added up unit by unit. With before, these units come after those: the time for before + units less the time for before. Steps: "learning index" (b), "time of all units" (before + units), only with before "time of the units before", "time of the last unit" (average: the time for all units less the time for one fewer; unit: first x x^b), "average time" = time / units, only with hour_rate "cost" = time x hour_rate, not rounded; "time" at the end.

        first: the time that the first unit took, or the average of the first batch when a unit is a batch; above 0 and 1000000000 at most
        percent: the learning rate: what the time falls to, in percent, whenever the units double; 80 means 20% less. Above 0 and 100 at most
        units: how many units are to be made, from 1. Together with before 1000000000 at most, and 10000 for unit
        by: which time falls by this percentage
        before: how many were made before them (default 0)
        hour_rate: what one hour costs, 0 or more, for the cost
        """
    @overload
    def learning_curve(
        self,
        first: Number,
        percent: Number,
        units: Union[int, str],
        by: Literal["average", "unit"],
        *,
        before: Optional[Union[int, str]] = ...,
        hour_rate: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def gross_margin(
        self,
        revenue: Number,
        cost_of_sales: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is left of sales after the cost of the goods?

        Gives the gross margin in percent.

        revenue: the sales of the year
        cost_of_sales: what the goods that were sold cost
        """
    @overload
    def gross_margin(
        self,
        revenue: Number,
        cost_of_sales: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def ebitda_margin(
        self,
        revenue: Number,
        operating_profit: Number,
        depreciation: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the EBITDA margin?

        Gives operating profit before depreciation, in percent of sales.

        revenue: the sales of the year
        operating_profit: the profit of the business before interest and tax
        depreciation: the depreciation of the year
        """
    @overload
    def ebitda_margin(
        self,
        revenue: Number,
        operating_profit: Number,
        depreciation: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def operating_margin(
        self,
        revenue: Number,
        operating_profit: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the operating margin?

        Gives operating profit in percent of sales.

        revenue: the sales of the year
        operating_profit: the profit of the business before interest and tax
        """
    @overload
    def operating_margin(
        self,
        revenue: Number,
        operating_profit: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def net_margin(
        self,
        revenue: Number,
        profit: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of each sale is profit?

        Gives profit in percent of sales.

        revenue: the sales of the year
        profit: the profit after everything
        """
    @overload
    def net_margin(
        self,
        revenue: Number,
        profit: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def return_on_equity(
        self,
        profit: Number,
        equity: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does the company earn on the owners' money (ROE)?

        Gives the return on equity in percent.

        profit: the profit after everything
        equity: what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """
    @overload
    def return_on_equity(
        self,
        profit: Number,
        equity: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def return_on_assets(
        self,
        profit: Number,
        assets: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does the company earn on everything it has (ROA)?

        Gives the return on assets in percent.

        profit: the profit after everything
        assets: everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """
    @overload
    def return_on_assets(
        self,
        profit: Number,
        assets: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def return_on_capital(
        self,
        operating_profit: Number,
        capital: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does the business earn on the capital at work (ROCE)?

        Gives the return on capital employed in percent, before tax.

        operating_profit: the profit of the business before interest and tax
        capital: the capital at work: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """
    @overload
    def return_on_capital(
        self,
        operating_profit: Number,
        capital: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def return_on_invested_capital(
        self,
        operating_profit: Number,
        tax_percent: Number,
        invested: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does the business earn on the money put into it, after tax (ROIC)?

        Gives the return on invested capital in percent.

        operating_profit: the profit of the business before interest and tax
        tax_percent: the tax rate on profit in percent
        invested: the capital that was put into the business: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """
    @overload
    def return_on_invested_capital(
        self,
        operating_profit: Number,
        tax_percent: Number,
        invested: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def debt_to_equity(
        self,
        debt: Number,
        equity: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How large is the debt next to the owners' money?

        Gives debt divided by equity.

        debt: all borrowed money that costs interest
        equity: what belongs to the owners
        """
    @overload
    def debt_to_equity(
        self,
        debt: Number,
        equity: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def debt_to_assets(
        self,
        debt: Number,
        assets: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which part of the assets is paid for with debt?

        Gives debt in percent of the assets.

        debt: all borrowed money that costs interest
        assets: everything that the company has
        """
    @overload
    def debt_to_assets(
        self,
        debt: Number,
        assets: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def net_debt(
        self,
        debt: Number,
        cash: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What debt is left after paying with all the cash?

        Gives the net debt.

        debt: all borrowed money that costs interest
        cash: cash and what is as good as cash
        """
    @overload
    def net_debt(
        self,
        debt: Number,
        cash: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def net_debt_to_ebitda(
        self,
        debt: Number,
        cash: Number,
        ebitda: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many years of EBITDA would pay the net debt?

        Gives the number of years.

        debt: all borrowed money that costs interest
        cash: cash and what is as good as cash
        ebitda: operating profit before depreciation
        """
    @overload
    def net_debt_to_ebitda(
        self,
        debt: Number,
        cash: Number,
        ebitda: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def interest_cover(
        self,
        operating_profit: Number,
        interest: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many times does the profit pay the interest?

        Gives the interest cover, in times.

        operating_profit: the profit of the business before interest and tax
        interest: the interest of the year
        """
    @overload
    def interest_cover(
        self,
        operating_profit: Number,
        interest: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def debt_service_cover(
        self,
        available: Number,
        interest: Number,
        principal: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many times is a year of interest and repayments covered (DSCR)?

        Gives the debt service cover, in times.

        available: the money that is there to pay with in the year
        interest: the interest of the year
        principal: the repayments of the year
        """
    @overload
    def debt_service_cover(
        self,
        available: Number,
        interest: Number,
        principal: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def current_ratio(
        self,
        current_assets: Number,
        current_liabilities: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Can the company pay what is due within a year?

        Gives the current ratio, in times.

        current_assets: what becomes money within a year
        current_liabilities: what is due within a year
        """
    @overload
    def current_ratio(
        self,
        current_assets: Number,
        current_liabilities: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def quick_ratio(
        self,
        current_assets: Number,
        inventory: Number,
        current_liabilities: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Can it pay without selling its goods first?

        Gives the quick ratio, in times.

        current_assets: what becomes money within a year
        inventory: the goods in store
        current_liabilities: what is due within a year
        """
    @overload
    def quick_ratio(
        self,
        current_assets: Number,
        inventory: Number,
        current_liabilities: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cash_ratio(
        self,
        cash: Number,
        current_liabilities: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Can it pay with its cash alone?

        Gives the cash ratio, in times.

        cash: cash and what is as good as cash
        current_liabilities: what is due within a year
        """
    @overload
    def cash_ratio(
        self,
        cash: Number,
        current_liabilities: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def working_capital(
        self,
        current_assets: Number,
        current_liabilities: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the working capital?

        Gives current assets less current liabilities.

        current_assets: what becomes money within a year
        current_liabilities: what is due within a year
        """
    @overload
    def working_capital(
        self,
        current_assets: Number,
        current_liabilities: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def turnover(
        self,
        revenue: Number,
        held: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many times a year do the sales turn over what is held, such as the assets?

        Gives the turnover, in times.

        revenue: the sales of the year
        held: what is held, such as all assets: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """
    @overload
    def turnover(
        self,
        revenue: Number,
        held: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def inventory_days(
        self,
        inventory: Numbers,
        cost_of_sales: Number,
        days: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many days do the goods lie in store?

        Gives the days.

        inventory: the goods in store: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        cost_of_sales: what the goods that were sold cost
        days: the length of the year that you count with, such as 365 or 360
        """
    @overload
    def inventory_days(
        self,
        inventory: Numbers,
        cost_of_sales: Number,
        days: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def receivable_days(
        self,
        receivables: Numbers,
        revenue: Number,
        days: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many days do customers take to pay?

        Gives the days.

        receivables: what customers owe: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        revenue: the sales of the year
        days: the length of the year that you count with, such as 365 or 360
        """
    @overload
    def receivable_days(
        self,
        receivables: Numbers,
        revenue: Number,
        days: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def payable_days(
        self,
        payables: Numbers,
        purchases: Number,
        days: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many days does the company take to pay its suppliers?

        Gives the days.

        payables: what is owed to suppliers: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        purchases: what was bought from them in the year
        days: the length of the year that you count with, such as 365 or 360
        """
    @overload
    def payable_days(
        self,
        payables: Numbers,
        purchases: Number,
        days: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cash_cycle(
        self,
        inventory_days: Number,
        receivable_days: Number,
        payable_days: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many days pass from paying a supplier to being paid by a customer?

        Gives the days of the cash cycle.

        inventory_days: the days that goods lie in store
        receivable_days: the days that customers take
        payable_days: the days that you take to pay
        """
    @overload
    def cash_cycle(
        self,
        inventory_days: Number,
        receivable_days: Number,
        payable_days: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def growth(
        self,
        before: Number,
        now: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """By how many percent did a number grow?

        Gives the growth in percent.

        before: the number before
        now: the number now
        """
    @overload
    def growth(
        self,
        before: Number,
        now: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def earnings_per_share(
        self,
        profit: Number,
        shares: Number,
        *,
        preferred_dividend: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What profit belongs to one share (EPS)?

        Gives the earnings per share.

        profit: the profit after everything
        shares: the number of shares
        preferred_dividend: the dividend of preferred shares, which comes first (default 0)
        """
    @overload
    def earnings_per_share(
        self,
        profit: Number,
        shares: Number,
        *,
        preferred_dividend: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def diluted_earnings_per_share(
        self,
        profit: Number,
        shares: Number,
        added_shares: Number,
        *,
        added_profit: Optional[Number] = ...,
        preferred_dividend: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the profit for one share if more shares existed already?

        Gives the diluted earnings per share.

        profit: the profit after everything
        shares: the number of shares
        added_shares: the shares that could come on top
        added_profit: what the company would save then, such as interest after tax (default 0)
        preferred_dividend: the dividend of preferred shares (default 0)
        """
    @overload
    def diluted_earnings_per_share(
        self,
        profit: Number,
        shares: Number,
        added_shares: Number,
        *,
        added_profit: Optional[Number] = ...,
        preferred_dividend: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def weighted_shares(
        self,
        at_start: Number,
        from_: Date,
        to: Date,
        *,
        changes: Optional[Dated] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many shares earned the profit, when shares were issued or bought back in the year?

        Gives the weighted number of shares.

        at_start: the shares on the first day of the year
        from_: the first day of the year
        to: the last day of the year
        changes: shares issued (above 0) or bought back (below 0) with their days
        """
    @overload
    def weighted_shares(
        self,
        at_start: Number,
        from_: Date,
        to: Date,
        *,
        changes: Optional[Dated] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def book_value_per_share(
        self,
        equity: Number,
        shares: Number,
        *,
        preferred: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What equity belongs to one share?

        Gives the book value of one share.

        equity: what belongs to the owners
        shares: the number of shares
        preferred: the part of the equity that belongs to preferred shares (default 0)
        """
    @overload
    def book_value_per_share(
        self,
        equity: Number,
        shares: Number,
        *,
        preferred: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def payout(
        self,
        dividends: Number,
        profit: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which part of the profit was paid out as dividends?

        Gives the payout in percent.

        dividends: the dividends of the year
        profit: the profit after everything
        """
    @overload
    def payout(
        self,
        dividends: Number,
        profit: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def price_to_earnings(
        self,
        price: Number,
        earnings_per_share: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many years of earnings does a share cost (P/E)?

        Gives the price to earnings ratio.

        price: the price of one share
        earnings_per_share: the profit for one share
        """
    @overload
    def price_to_earnings(
        self,
        price: Number,
        earnings_per_share: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def price_to_book(
        self,
        price: Number,
        book_value_per_share: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many times the book value does a share cost?

        Gives the price to book ratio.

        price: the price of one share
        book_value_per_share: the equity for one share
        """
    @overload
    def price_to_book(
        self,
        price: Number,
        book_value_per_share: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def price_to_sales(
        self,
        market_value: Number,
        revenue: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many years of sales do all shares cost?

        Gives the price to sales ratio.

        market_value: the price of all shares together
        revenue: the sales of the year
        """
    @overload
    def price_to_sales(
        self,
        market_value: Number,
        revenue: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def dividend_yield(
        self,
        dividend: Number,
        price: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does the dividend bring on the price?

        Gives the dividend yield in percent.

        dividend: the dividend of a year for one share
        price: the price of one share
        """
    @overload
    def dividend_yield(
        self,
        dividend: Number,
        price: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def peg(
        self,
        price_to_earnings: Number,
        growth_percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is the price high for the growth (PEG)?

        Gives the P/E divided by the growth.

        price_to_earnings: the price to earnings ratio
        growth_percent: the yearly growth of the earnings in percent
        """
    @overload
    def peg(
        self,
        price_to_earnings: Number,
        growth_percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def enterprise_value(
        self,
        market_value: Number,
        debt: Number,
        cash: Number,
        *,
        minority: Optional[Number] = ...,
        preferred: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does the whole business cost?

        Gives the enterprise value.

        market_value: the price of all shares together
        debt: all borrowed money that costs interest
        cash: cash and what is as good as cash
        minority: what belongs to minority owners of subsidiaries (default 0)
        preferred: preferred shares (default 0)
        """
    @overload
    def enterprise_value(
        self,
        market_value: Number,
        debt: Number,
        cash: Number,
        *,
        minority: Optional[Number] = ...,
        preferred: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def ev_to_ebitda(
        self,
        enterprise_value: Number,
        ebitda: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many years of EBITDA does the whole business cost?

        Gives EV / EBITDA.

        enterprise_value: what the whole business costs, see enterprise_value
        ebitda: operating profit before depreciation
        """
    @overload
    def ev_to_ebitda(
        self,
        enterprise_value: Number,
        ebitda: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def ev_to_sales(
        self,
        enterprise_value: Number,
        revenue: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many years of sales does the whole business cost?

        Gives EV / sales.

        enterprise_value: what the whole business costs, see enterprise_value
        revenue: the sales of the year
        """
    @overload
    def ev_to_sales(
        self,
        enterprise_value: Number,
        revenue: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def dupont(
        self,
        profit: Number,
        revenue: Number,
        assets: Numbers,
        equity: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Where does the return on equity come from (DuPont)?

        Gives the return on equity in percent.

        profit: the profit after everything
        revenue: the sales of the year
        assets: everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        equity: what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """
    @overload
    def dupont(
        self,
        profit: Number,
        revenue: Number,
        assets: Numbers,
        equity: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def dupont_five(
        self,
        profit: Number,
        before_tax: Number,
        operating_profit: Number,
        revenue: Number,
        assets: Numbers,
        equity: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Where does the return on equity come from, in five parts?

        Gives the return on equity in percent.

        profit: the profit after everything
        before_tax: the profit before tax
        operating_profit: the profit of the business before interest and tax
        revenue: the sales of the year
        assets: everything that the company has: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        equity: what belongs to the owners: one number as it stands at the end of the year, or two numbers, start and end, for the middle of both
        """
    @overload
    def dupont_five(
        self,
        profit: Number,
        before_tax: Number,
        operating_profit: Number,
        revenue: Number,
        assets: Numbers,
        equity: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cost_of_equity(
        self,
        risk_free: Number,
        beta: Number,
        premium: Number,
        *,
        extra: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What return do owners expect (CAPM)?

        Gives the cost of equity in percent a year.

        risk_free: the return without risk in percent a year
        beta: how much the share moves with the market; 1 is like the market
        premium: what the market pays for its risk, in percent a year
        extra: anything extra, such as for a small company (default 0)
        """
    @overload
    def cost_of_equity(
        self,
        risk_free: Number,
        beta: Number,
        premium: Number,
        *,
        extra: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def unlevered_beta(
        self,
        beta: Number,
        debt: Number,
        equity: Number,
        tax_percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What would the beta be without debt?

        Gives the beta without debt.

        beta: how much the share moves with the market; 1 is like the market
        debt: the debt
        equity: the value of the shares, or the equity
        tax_percent: the tax rate on profit in percent
        """
    @overload
    def unlevered_beta(
        self,
        beta: Number,
        debt: Number,
        equity: Number,
        tax_percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def relevered_beta(
        self,
        unlevered: Number,
        debt: Number,
        equity: Number,
        tax_percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the beta with this much debt?

        Gives the beta with the debt.

        unlevered: the beta without debt
        debt: the debt
        equity: the value of the shares, or the equity
        tax_percent: the tax rate on profit in percent
        """
    @overload
    def relevered_beta(
        self,
        unlevered: Number,
        debt: Number,
        equity: Number,
        tax_percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cost_of_capital(
        self,
        equity: Number,
        cost_of_equity: Number,
        debt: Number,
        cost_of_debt: Number,
        tax_percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does the money of a company cost (WACC)?

        Gives the weighted average cost of capital in percent a year.

        equity: the value of the shares, or the equity
        cost_of_equity: what owners expect, in percent a year
        debt: the debt
        cost_of_debt: what lenders ask, in percent a year
        tax_percent: the tax rate on profit in percent
        """
    @overload
    def cost_of_capital(
        self,
        equity: Number,
        cost_of_equity: Number,
        debt: Number,
        cost_of_debt: Number,
        tax_percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def free_cash_flow(
        self,
        operating_profit: Number,
        tax_percent: Number,
        depreciation: Number,
        capital_spending: Number,
        *,
        more_working_capital: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What cash does a year of business leave for owners and lenders?

        Gives the free cash flow.

        operating_profit: the profit before interest and tax
        tax_percent: the tax rate on profit in percent
        depreciation: the depreciation of the year
        capital_spending: what was spent on new things that last
        more_working_capital: what more is tied up in working capital; below 0 when less (default 0)
        """
    @overload
    def free_cash_flow(
        self,
        operating_profit: Number,
        tax_percent: Number,
        depreciation: Number,
        capital_spending: Number,
        *,
        more_working_capital: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def implied_growth(
        self,
        flows: Numbers,
        percent: Number,
        enterprise: Number,
        *,
        timing: Optional[Literal["year_end", "mid_year"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What growth does a price expect?

        Gives the growth after the last year in percent, for ever.

        flows: the free cash flows of the coming years, one a year
        percent: the discount rate a year in percent, such as the cost of capital
        enterprise: the enterprise value that is asked
        timing: when the cash of a year comes in (default year_end)
        """
    @overload
    def implied_growth(
        self,
        flows: Numbers,
        percent: Number,
        enterprise: Number,
        *,
        timing: Optional[Literal["year_end", "mid_year"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def dividend_value(
        self,
        next_dividend: Number,
        cost_percent: Number,
        growth_percent: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a share worth from its growing dividend (Gordon)?

        Gives the worth of one share.

        next_dividend: the dividend that comes a year from now
        cost_percent: the return that an owner expects, in percent a year
        growth_percent: the growth of the dividend in percent a year, for ever
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def dividend_value(
        self,
        next_dividend: Number,
        cost_percent: Number,
        growth_percent: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def dividend_stages(
        self,
        dividends: Numbers,
        cost_percent: Number,
        growth_percent: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a share worth from the dividends of coming years and a steady growth after?

        Gives the worth of one share.

        dividends: the dividends of the coming years, one a year
        cost_percent: the return that an owner expects, in percent a year
        growth_percent: the growth of the dividend in percent a year, for ever
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def dividend_stages(
        self,
        dividends: Numbers,
        cost_percent: Number,
        growth_percent: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def return_in_price(
        self,
        price: Number,
        next_dividend: Number,
        growth_percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What yearly return can a buyer expect at this share price?

        Gives the return in percent a year.

        price: the price of one share
        next_dividend: the dividend that comes a year from now
        growth_percent: the growth of the dividend in percent a year, for ever
        """
    @overload
    def return_in_price(
        self,
        price: Number,
        next_dividend: Number,
        growth_percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def peers(
        self,
        what: str,
        peers: Rows,
        metric: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is a company worth next to others like it?

        Gives the worth at the median multiple.

        what: the number that is compared, such as EBITDA
        peers: the other companies
        metric: that number of your own company
        """
    @overload
    def peers(
        self,
        what: str,
        peers: Rows,
        metric: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def break_even(
        self,
        fixed: Number,
        price: Number,
        variable: Number,
        *,
        profit: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much must I sell to lose nothing?

        Gives the number of whole units.

        fixed: the costs that stay the same however much is sold
        price: what one unit brings
        variable: what one unit costs
        profit: a profit to earn on top (default 0)
        """
    @overload
    def break_even(
        self,
        fixed: Number,
        price: Number,
        variable: Number,
        *,
        profit: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def safety_margin(
        self,
        sales: Number,
        break_even_sales: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How far can sales fall before there is a loss?

        Gives the fall in percent.

        sales: the sales
        break_even_sales: the sales that cover all costs
        """
    @overload
    def safety_margin(
        self,
        sales: Number,
        break_even_sales: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def operating_leverage(
        self,
        units: Number,
        price: Number,
        variable: Number,
        fixed: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """By how much does profit move when sales move by 1%?

        Gives the operating leverage.

        units: the units that are sold
        price: what one unit brings
        variable: what one unit costs
        fixed: the fixed costs
        """
    @overload
    def operating_leverage(
        self,
        units: Number,
        price: Number,
        variable: Number,
        fixed: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def returns_of(
        self,
        prices: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """What are the returns behind a list of prices?

        Gives no single value; the returns in percent.

        prices: the prices in the order of time
        """
    @overload
    def returns_of(
        self,
        prices: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def average_return(
        self,
        returns: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the plain average of the returns?

        Gives the average in percent.

        returns: the returns in percent, one for each period, in order
        """
    @overload
    def average_return(
        self,
        returns: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def yearly_return(
        self,
        returns: Numbers,
        a_year: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which return a year gives the same growth as all periods together?

        Gives the return in percent a year.

        returns: the returns in percent, one for each period, in order
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        """
    @overload
    def yearly_return(
        self,
        returns: Numbers,
        a_year: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def volatility(
        self,
        returns: Numbers,
        a_year: Union[int, str],
        spread: Literal["sample", "population"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much do the returns jump around?

        Gives the volatility in percent a year.

        returns: the returns in percent, one for each period, in order
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        spread: are the returns a part of more returns, or all there are?
        """
    @overload
    def volatility(
        self,
        returns: Numbers,
        a_year: Union[int, str],
        spread: Literal["sample", "population"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def tracking_error(
        self,
        returns: Numbers,
        benchmark: Numbers,
        a_year: Union[int, str],
        spread: Literal["sample", "population"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How far do the returns move away from a benchmark?

        Gives the tracking error in percent a year.

        returns: the returns in percent, one for each period, in order
        benchmark: the returns of the benchmark for the same periods
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        spread: are the returns a part of more returns, or all there are?
        """
    @overload
    def tracking_error(
        self,
        returns: Numbers,
        benchmark: Numbers,
        a_year: Union[int, str],
        spread: Literal["sample", "population"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def downside_risk(
        self,
        returns: Numbers,
        a_year: Union[int, str],
        *,
        target: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How large is the risk of falling below a target?

        Gives the downside risk in percent a year.

        returns: the returns in percent, one for each period, in order
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        target: returns below this count, in percent a period (default 0)
        """
    @overload
    def downside_risk(
        self,
        returns: Numbers,
        a_year: Union[int, str],
        *,
        target: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def sharpe(
        self,
        returns: Numbers,
        risk_free: Number,
        a_year: Union[int, str],
        split: Literal["divided", "root"],
        spread: Literal["sample", "population"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Was the return worth the risk (Sharpe ratio)?

        Gives the Sharpe ratio.

        returns: the returns in percent, one for each period, in order
        risk_free: the return without risk in percent a year
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        spread: are the returns a part of more returns, or all there are?
        """
    @overload
    def sharpe(
        self,
        returns: Numbers,
        risk_free: Number,
        a_year: Union[int, str],
        split: Literal["divided", "root"],
        spread: Literal["sample", "population"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def sortino(
        self,
        returns: Numbers,
        risk_free: Number,
        a_year: Union[int, str],
        split: Literal["divided", "root"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Was the return worth the risk of losses (Sortino ratio)?

        Gives the Sortino ratio.

        returns: the returns in percent, one for each period, in order
        risk_free: the return without risk in percent a year
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        """
    @overload
    def sortino(
        self,
        returns: Numbers,
        risk_free: Number,
        a_year: Union[int, str],
        split: Literal["divided", "root"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def correlation(
        self,
        a: Numbers,
        b: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do two lists of returns move together?

        Gives the correlation, from -1 to 1.

        a: the first returns
        b: the second returns, for the same periods
        """
    @overload
    def correlation(
        self,
        a: Numbers,
        b: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def market_risk(
        self,
        returns: Numbers,
        market: Numbers,
        risk_free: Number,
        a_year: Union[int, str],
        split: Literal["divided", "root"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How did the returns move with the market (beta and alpha)?

        Gives the beta.

        returns: the returns in percent, one for each period, in order
        market: the returns of the market in percent, for the same periods
        risk_free: the return without risk in percent a year
        a_year: how many of the periods are in a year, such as 12 for months or 252 for trading days
        split: how a yearly rate becomes a rate for one period; the two ways give different results
        """
    @overload
    def market_risk(
        self,
        returns: Numbers,
        market: Numbers,
        risk_free: Number,
        a_year: Union[int, str],
        split: Literal["divided", "root"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def time_weighted(
        self,
        stretches: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What did the money grow by, whatever was paid in or taken out?

        Gives the time-weighted return in percent.

        stretches: the stretches between two payments in or out
        """
    @overload
    def time_weighted(
        self,
        stretches: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def drawdown(
        self,
        values: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How deep did it fall from a high to a later low?

        Gives the deepest fall in percent.

        values: the values in the order of time
        """
    @overload
    def drawdown(
        self,
        values: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def portfolio(
        self,
        holdings: Rows,
        correlations: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do my holdings bring together, and how much do they move?

        Gives the volatility of the whole in percent a year.

        holdings: what is held
        correlations: how each holding moves with each other one: a row for each holding with blanks between the numbers, and ; between the rows, such as 1 0.2;0.2 1
        """
    @overload
    def portfolio(
        self,
        holdings: Rows,
        correlations: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def least_risk(
        self,
        volatility_a: Number,
        volatility_b: Number,
        correlation: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which mix of two holdings moves least?

        Gives the share of the first holding in percent.

        volatility_a: the volatility of the first in percent
        volatility_b: the volatility of the second in percent
        correlation: how they move together, from -1 to 1
        """
    @overload
    def least_risk(
        self,
        volatility_a: Number,
        volatility_b: Number,
        correlation: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def concentration(
        self,
        amounts: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """To how many holdings of equal size does my portfolio compare?

        Gives that number of holdings.

        amounts: what each holding is worth
        """
    @overload
    def concentration(
        self,
        amounts: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rebalance(
        self,
        holdings: Rows,
        *,
        new_money: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """What must I buy or sell to get back to my plan?

        Gives no single value; the trades.

        holdings: what is held
        new_money: money paid in, or below 0 taken out (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def rebalance(
        self,
        holdings: Rows,
        *,
        new_money: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def normal_inverse(
        self,
        part: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Below which number does this part of the normal distribution lie?

        Gives the number of standard deviations from the average, with 15 decimals, and not rounded in any other way; below 0 for a part below 0.5. It is the opposite of normal, and so it takes a part from 0 to 1 and no percent.

        part: the part below the wanted number: above 0 and below 1, such as 0.975 for 97.5%
        """
    @overload
    def normal_inverse(
        self,
        part: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def lognormal(
        self,
        mean_log: Number,
        deviation_log: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely is a number whose logarithm is normal, such as a price?

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        mean_log: the average of the natural logarithm of the number, and not of the number itself; from -30 to 30
        deviation_log: the standard deviation of the natural logarithm; from 0.000001 to 5
        of: what is asked
        x: the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0
        chance: only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point
        """
    @overload
    def lognormal(
        self,
        mean_log: Number,
        deviation_log: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def student_t(
        self,
        degrees: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely is a number of the Student t distribution?

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        degrees: the degrees of freedom: from 1 to 1000000, and not always a whole number
        of: what is asked
        x: the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0
        chance: only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point
        """
    @overload
    def student_t(
        self,
        degrees: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def chi_square(
        self,
        degrees: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely is a number of the chi-square distribution?

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        degrees: the degrees of freedom: from 1 to 1000000, and not always a whole number
        of: what is asked
        x: the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0
        chance: only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point
        """
    @overload
    def chi_square(
        self,
        degrees: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def f_distribution(
        self,
        degrees_1: Number,
        degrees_2: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely is a number of the F distribution?

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        degrees_1: the degrees of freedom of the number above the line: from 1 to 1000000
        degrees_2: the degrees of freedom of the number below the line: from 1 to 1000000
        of: what is asked
        x: the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0
        chance: only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point
        """
    @overload
    def f_distribution(
        self,
        degrees_1: Number,
        degrees_2: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def binomial(
        self,
        trials: Union[int, str],
        chance: Number,
        of: Literal["exactly", "at-most", "at-least", "between"],
        count: Union[int, str],
        *,
        up_to: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely are so many successes in a number of trials?

        Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        trials: the number of trials, from 1 to 1000000
        chance: the chance of a success in each trial, in percent; the same in all trials, which do not touch each other; 0, or from 0.000001 to 100, and above 0 where a success is waited for
        of: which numbers are meant
        count: the number of successes; not more than there are trials
        up_to: only for between: the largest count that is meant
        """
    @overload
    def binomial(
        self,
        trials: Union[int, str],
        chance: Number,
        of: Literal["exactly", "at-most", "at-least", "between"],
        count: Union[int, str],
        *,
        up_to: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def poisson(
        self,
        mean: Number,
        of: Literal["exactly", "at-most", "at-least", "between"],
        count: Union[int, str],
        *,
        up_to: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely are so many events, when only their average number is known?

        Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        mean: how many events there are on average in the same time; from 0.000001 to 100000
        of: which numbers are meant
        count: the number of events; 1000000 at most
        up_to: only for between: the largest count that is meant
        """
    @overload
    def poisson(
        self,
        mean: Number,
        of: Literal["exactly", "at-most", "at-least", "between"],
        count: Union[int, str],
        *,
        up_to: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def negative_binomial(
        self,
        successes: Union[int, str],
        chance: Number,
        counts: Literal["failures", "trials"],
        of: Literal["exactly", "at-most", "at-least", "between"],
        count: Union[int, str],
        *,
        up_to: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How long does it take until there are so many successes?

        Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        successes: how many successes are needed, from 1 to 100000
        chance: the chance of a success in each trial, in percent; the same in all trials, which do not touch each other; 0, or from 0.000001 to 100, and above 0 where a success is waited for
        counts: what is counted; books differ
        of: which numbers are meant
        count: the number of failures or of trials, as `counts` says; 1000000 at most; trials are never fewer than successes
        up_to: only for between: the largest count that is meant
        """
    @overload
    def negative_binomial(
        self,
        successes: Union[int, str],
        chance: Number,
        counts: Literal["failures", "trials"],
        of: Literal["exactly", "at-most", "at-least", "between"],
        count: Union[int, str],
        *,
        up_to: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def geometric(
        self,
        chance: Number,
        counts: Literal["failures", "trials"],
        of: Literal["exactly", "at-most", "at-least", "between"],
        count: Union[int, str],
        *,
        up_to: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How long does it take until the first success?

        Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution. A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        chance: the chance of a success in each trial, in percent; the same in all trials, which do not touch each other; 0, or from 0.000001 to 100, and above 0 where a success is waited for
        counts: what is counted; books differ
        of: which numbers are meant
        count: the number of failures or of trials, as `counts` says; 1000000 at most; there is at least 1 trial
        up_to: only for between: the largest count that is meant
        """
    @overload
    def geometric(
        self,
        chance: Number,
        counts: Literal["failures", "trials"],
        of: Literal["exactly", "at-most", "at-least", "between"],
        count: Union[int, str],
        *,
        up_to: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def exponential(
        self,
        mean: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely is such a wait until the next event?

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        mean: the average wait, which is 1 divided by the number of events for each unit of time; from 0.000001 to 1000000000000
        of: what is asked
        x: the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0
        chance: only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point
        """
    @overload
    def exponential(
        self,
        mean: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def gamma_distribution(
        self,
        shape: Number,
        scale: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely is a number of the gamma distribution, such as the wait for several events?

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        shape: the shape, often k or alpha: from 0.01 to 1000000
        scale: the scale, often theta or beta; from 0.000001 to 1000000000000. The average is shape x scale. Where a book gives a rate, the scale is 1 / rate
        of: what is asked
        x: the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0
        chance: only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point
        """
    @overload
    def gamma_distribution(
        self,
        shape: Number,
        scale: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def pareto(
        self,
        shape: Number,
        least: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely is a very large number, such as a large loss or income (Pareto)?

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        shape: how fast large numbers become rare, often alpha: from 0.01 to 1000
        least: the smallest number that there can be; from 0.000001 to 1000000000000
        of: what is asked
        x: the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0
        chance: only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point
        """
    @overload
    def pareto(
        self,
        shape: Number,
        least: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def weibull(
        self,
        shape: Number,
        scale: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely does something last for less than this time (Weibull)?

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there is none, or that it has too many digits to be shown (more than 20 before the point). A chance below about 10^-26 % comes out as 0, because a number has 28 places at most.

        shape: the shape, often k or beta: from 0.05 to 1000; below 1 failures become rarer with age, above 1 more frequent
        scale: the scale, often lambda or eta: the time by which 63.2% have failed; from 0.000001 to 1000000000000
        of: what is asked
        x: the number that is asked about; needed for below, above and density, and not used for value; 1000000000000 at most, above or below 0
        chance: only for value: the chance below the wanted number in percent, such as 97.5; from 0.0000000001 to 99.9999999999. It is refused when the number would be below 10^-24 or would have more than 20 digits before the point
        """
    @overload
    def weibull(
        self,
        shape: Number,
        scale: Number,
        of: Literal["below", "above", "density", "value"],
        *,
        x: Optional[Number] = ...,
        chance: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def expected_value(
        self,
        outcomes: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do I get on average, and how far can it be off?

        Gives the expected value. The working also has the lines variance and standard deviation (of all outcomes, each square weighed with its chance).

        outcomes: everything that can happen; 1000 rows at most
        """
    @overload
    def expected_value(
        self,
        outcomes: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bayes(
        self,
        before: Number,
        if_true: Number,
        if_false: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely is it now, after this news?

        Gives the chance in percent after the news has come. The working also has the line `without the news`: the chance when it is known that the news did not come.

        before: how likely it was before, in percent, such as 1 for 1 firm in 100 that fails
        if_true: how often the news comes when it is true, in percent, such as 90
        if_false: how often the news comes although it is not true, in percent, such as 5
        """
    @overload
    def bayes(
        self,
        before: Number,
        if_true: Number,
        if_false: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def chance_tree(
        self,
        branches: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How likely is each end of a chain of chances?

        Gives the expected value when every end has a value, and otherwise no single value. The table lists every end with its chance in percent: all chances on its way multiplied. In the working each end is a line of its own, named with its path, such as `up > down`, and the last line is `expected value` when there is one.

        branches: each branch of the tree once, in any order; 1000 at most, and 20 on one way
        """
    @overload
    def chance_tree(
        self,
        branches: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def permutations(
        self,
        things: Union[int, str],
        taken: Union[int, str],
        *,
        again: Optional[Union[bool, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """In how many orders can things be taken?

        Gives the number of ways, exact; the order counts, so first A and then B is another way than first B and then A. To take nothing is 1 way, also from 0 things. More than there are is refused, unless the same thing can be taken again. A number of ways with more than 24 digits is refused.

        things: how many things there are; 1000000 at most
        taken: how many of them are taken; 1000000 at most
        again: may the same thing be taken more than once? (default no)
        """
    @overload
    def permutations(
        self,
        things: Union[int, str],
        taken: Union[int, str],
        *,
        again: Optional[Union[bool, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def combinations(
        self,
        things: Union[int, str],
        taken: Union[int, str],
        *,
        again: Optional[Union[bool, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """In how many ways can things be chosen, whatever the order?

        Gives the number of ways, exact; the order does not count. To take nothing is 1 way, also from 0 things. More than there are is refused, unless the same thing can be taken again. A number of ways with more than 24 digits is refused.

        things: how many things there are; 1000000 at most
        taken: how many of them are taken; 1000000 at most
        again: may the same thing be taken more than once? (default no)
        """
    @overload
    def combinations(
        self,
        things: Union[int, str],
        taken: Union[int, str],
        *,
        again: Optional[Union[bool, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def sample_size(
        self,
        of: Literal["mean", "share"],
        margin: Number,
        *,
        deviation: Optional[Number] = ...,
        share: Optional[Number] = ...,
        confidence: Optional[Number] = ...,
        population: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many must I ask or measure?

        Gives the number, always rounded up. It is z^2 x deviation^2 / margin^2 for an average and z^2 x share x (1 - share) / margin^2 for a share, where z is the number of standard deviations for the confidence with all its digits and not 1.96. With a population that number n, before it is rounded, becomes n / (1 + (n - 1) / population). A number above 1000000000000 is refused, before the population counts.

        of: what the sample should tell
        margin: how far the answer may be off on each side: in the unit of the number for an average, and in percentage points for a share, such as 5; above 0, and for a share below 100
        deviation: only for a mean: the standard deviation of the number
        share: only for a share: what the share is likely to be, in percent, above 0 and below 100; 50 is the careful choice, because it gives the largest sample
        confidence: how sure the answer should be, in percent: from 1 to 99.999999 (default 95)
        population: how many there are in all, when they are few; left out, there are very many
        """
    @overload
    def sample_size(
        self,
        of: Literal["mean", "share"],
        margin: Number,
        *,
        deviation: Optional[Number] = ...,
        share: Optional[Number] = ...,
        confidence: Optional[Number] = ...,
        population: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def confidence_interval(
        self,
        *,
        values: Optional[Numbers] = ...,
        mean: Optional[Number] = ...,
        deviation: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        confidence: Optional[Number] = ...,
        known: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """In which range does the true average lie?

        Gives the margin: half of the range. The working has the lines low and high, which are the average of the sample less the margin and with it. The margin is t x deviation / count^(1/2), with the Student t and count - 1 degrees of freedom; with `known` it is z x known / count^(1/2). Nothing is rounded on the way.

        values: the values of the sample, at least 2 and 10000 at most; or give mean, deviation and count
        mean: instead of the values: their average
        deviation: instead of the values: their standard deviation, divided by n - 1; with `known` it may be left out
        count: instead of the values: how many there are, from 2 to 500000
        confidence: how often such a range holds the true average, in percent: from 1 to 99.999999 (default 95)
        known: the standard deviation of all, when it is known from elsewhere, from 0.000001 to 1000000000000; then the normal distribution is used and not the Student t
        """
    @overload
    def confidence_interval(
        self,
        *,
        values: Optional[Numbers] = ...,
        mean: Optional[Number] = ...,
        deviation: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        confidence: Optional[Number] = ...,
        known: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def test_mean(
        self,
        compare: Number,
        *,
        values: Optional[Numbers] = ...,
        mean: Optional[Number] = ...,
        deviation: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        known: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is the true average different from this number, or could that be chance?

        Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines standard error, t (or z with `known`), degrees of freedom, critical value. Two measurements of the same things (pairs) are tested with this function too: give the differences, and compare with 0.

        compare: the average to compare with
        values: the values of the sample, at least 2 and 10000 at most; or give mean, deviation and count
        mean: instead of the values: their average
        deviation: instead of the values: their standard deviation, divided by n - 1; with `known` it may be left out
        count: instead of the values: how many there are, from 2 to 500000
        side: what the test looks for (default two-sided)
        level: how often the test may see a difference where there is none, in percent; from 0.000001, and below 50 (default 5)
        known: the standard deviation of all, when it is known from elsewhere, from 0.000001 to 1000000000000; then the normal distribution is used and not the Student t
        """
    @overload
    def test_mean(
        self,
        compare: Number,
        *,
        values: Optional[Numbers] = ...,
        mean: Optional[Number] = ...,
        deviation: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        known: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def test_two_means(
        self,
        spreads: Literal["equal", "unequal"],
        *,
        a: Optional[Numbers] = ...,
        b: Optional[Numbers] = ...,
        mean_a: Optional[Number] = ...,
        deviation_a: Optional[Number] = ...,
        count_a: Optional[Union[int, str]] = ...,
        mean_b: Optional[Number] = ...,
        deviation_b: Optional[Number] = ...,
        count_b: Optional[Union[int, str]] = ...,
        difference: Optional[Number] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do two separate groups have different averages, or could that be chance?

        Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines standard error, t, degrees of freedom, critical value. With Welch the degrees of freedom are not rounded. For two measurements of the same things use test_mean with the differences.

        spreads: are both groups spread alike? It changes the result
        a: the values of the first group, at least 2 and 10000 at most; or give mean_a, deviation_a and count_a
        b: the values of the second group; or give mean_b, deviation_b and count_b
        mean_a: instead of the values of the first group: their average
        deviation_a: instead of the values of the first group: their standard deviation, divided by n - 1
        count_a: instead of the values of the first group: how many there are, from 2 to 500000
        mean_b: instead of the values of the second group: their average
        deviation_b: instead of the values of the second group: their standard deviation, divided by n - 1
        count_b: instead of the values of the second group: how many there are, from 2 to 500000
        difference: the difference, first less second, that the test starts from (default 0)
        side: what the test looks for (default two-sided)
        level: how often the test may see a difference where there is none, in percent; from 0.000001, and below 50 (default 5)
        """
    @overload
    def test_two_means(
        self,
        spreads: Literal["equal", "unequal"],
        *,
        a: Optional[Numbers] = ...,
        b: Optional[Numbers] = ...,
        mean_a: Optional[Number] = ...,
        deviation_a: Optional[Number] = ...,
        count_a: Optional[Union[int, str]] = ...,
        mean_b: Optional[Number] = ...,
        deviation_b: Optional[Number] = ...,
        count_b: Optional[Union[int, str]] = ...,
        difference: Optional[Number] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def test_variance(
        self,
        compare: Number,
        *,
        values: Optional[Numbers] = ...,
        deviation: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is the spread different from this one, or could that be chance?

        Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines chi-square, which is (count - 1) x deviation^2 / compare^2, degrees of freedom, and critical value, or for two-sided `critical value, low` and `critical value, high`, each with half of the level beyond it. The two-sided p-value is twice the smaller side, and 100% at most.

        compare: the standard deviation to compare with; above 0. For a variance give its root
        values: the values of the sample, at least 2 and 10000 at most; or give deviation and count
        deviation: instead of the values: their standard deviation, divided by n - 1
        count: instead of the values: how many there are, from 2 to 500000
        side: what the test looks for (default two-sided)
        level: how often the test may see a difference where there is none, in percent; from 0.000001, and below 50 (default 5)
        """
    @overload
    def test_variance(
        self,
        compare: Number,
        *,
        values: Optional[Numbers] = ...,
        deviation: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def test_two_variances(
        self,
        *,
        a: Optional[Numbers] = ...,
        b: Optional[Numbers] = ...,
        deviation_a: Optional[Number] = ...,
        count_a: Optional[Union[int, str]] = ...,
        deviation_b: Optional[Number] = ...,
        count_b: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Are two groups spread differently, or could that be chance?

        Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines F, which is the variance of the first group divided by that of the second and not the larger by the smaller, degrees of freedom 1, degrees of freedom 2, and critical value, or for two-sided `critical value, low` and `critical value, high`, each with half of the level beyond it. The two-sided p-value is twice the smaller side, and 100% at most.

        a: the values of the first group, at least 2 and 10000 at most; or give deviation_a and count_a
        b: the values of the second group; or give deviation_b and count_b
        deviation_a: instead of the values of the first group: their standard deviation, divided by n - 1
        count_a: instead of the values of the first group: how many there are, from 2 to 500000
        deviation_b: instead of the values of the second group: their standard deviation, divided by n - 1
        count_b: instead of the values of the second group: how many there are, from 2 to 500000
        side: what the test looks for (default two-sided)
        level: how often the test may see a difference where there is none, in percent; from 0.000001, and below 50 (default 5)
        """
    @overload
    def test_two_variances(
        self,
        *,
        a: Optional[Numbers] = ...,
        b: Optional[Numbers] = ...,
        deviation_a: Optional[Number] = ...,
        count_a: Optional[Union[int, str]] = ...,
        deviation_b: Optional[Number] = ...,
        count_b: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def test_correlation(
        self,
        *,
        a: Optional[Numbers] = ...,
        b: Optional[Numbers] = ...,
        correlation: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do two things really move together, or could that be chance?

        Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines correlation, t, which is r x (count - 2)^(1/2) / (1 - r^2)^(1/2), degrees of freedom (count - 2) and critical value. The test starts from a correlation of 0.

        a: the first numbers, at least 3 and 10000 at most; or give correlation and count
        b: the second numbers, one for each of the first
        correlation: instead of a and b: their correlation, above -1 and below 1
        count: instead of a and b: how many pairs there are, from 3 to 500000
        side: what the test looks for (default two-sided)
        level: how often the test may see a difference where there is none, in percent; from 0.000001, and below 50 (default 5)
        """
    @overload
    def test_correlation(
        self,
        *,
        a: Optional[Numbers] = ...,
        b: Optional[Numbers] = ...,
        correlation: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def test_independence(
        self,
        table: str,
        *,
        yates: Optional[Union[bool, str]] = ...,
        level: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do two ways to sort people or things have to do with each other, or could that be chance?

        Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines chi-square, degrees of freedom ((rows - 1) x (columns - 1)) and critical value. What is expected in a cell is total of its row x total of its column / total of all. A note says when fewer than 5 are expected somewhere, because the result is rough then.

        table: how many there are of each kind: a row with blanks between the numbers, and ; between the rows, such as 30 10;20 40, without totals. Whole numbers from 0; 2 to 50 rows and columns; no row and no column with only 0
        yates: only for 2 rows and 2 columns: take 0.5 from every difference before it is squared, or the whole difference when that is smaller (Yates)? (default no)
        level: how often the test may see a difference where there is none, in percent; from 0.000001, and below 50 (default 5)
        """
    @overload
    def test_independence(
        self,
        table: str,
        *,
        yates: Optional[Union[bool, str]] = ...,
        level: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def test_ranks(
        self,
        of: Literal["apart", "pairs"],
        a: Numbers,
        b: Numbers,
        *,
        method: Optional[Literal["usual", "exact", "normal"]] = ...,
        continuity: Optional[Union[bool, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Is one group higher than the other, when only the order of the values counts?

        Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines rank sum and U for apart (U = rank sum of a - n1 x (n1 + 1) / 2), and W for pairs (the ranks of the differences above 0 added), and with the normal distribution middle, standard deviation, z and critical value. Equal values share the average of their ranks. Exact: all orders are counted; two-sided it is twice the smaller side, where each side has the found number in it, and 100% at most. Normal: z = (U - n1 n2 / 2) / s with s^2 = n1 n2 / 12 x (N + 1 - T / (N (N - 1))), or z = (W - n (n + 1) / 4) / s with s^2 = n (n + 1) (2 n + 1) / 24 - T / 48; T is the sum of t^3 - t over every group of t equal values. Pairs whose difference is 0 are left out first, and do not count in n.

        of: how the two lists belong together
        a: the first numbers; 1000 at most
        b: the second numbers; 1000 at most
        method: how the p-value is found (default usual)
        continuity: only with the normal distribution: move U or W by 0.5 before z is found, because they move in steps? Two-sided 0.5 nearer to the middle and never past it, for less 0.5 is added, for greater 0.5 is taken away (default yes)
        side: what the test looks for (default two-sided)
        level: how often the test may see a difference where there is none, in percent; from 0.000001, and below 50 (default 5)
        """
    @overload
    def test_ranks(
        self,
        of: Literal["apart", "pairs"],
        a: Numbers,
        b: Numbers,
        *,
        method: Optional[Literal["usual", "exact", "normal"]] = ...,
        continuity: Optional[Union[bool, str]] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def test_signs(
        self,
        values: Numbers,
        *,
        compare: Optional[Number] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Are more values above this number than below it, or could that be chance?

        Gives the p-value in percent, with 15 decimals, or with 15 digits that count when it is small: how often chance alone gives a statistic at least this far out. The difference is called more than chance when the p-value is not above the level. The working also has the lines above, below. It is exact, from the binomial distribution with a chance of 50%: two-sided it is twice the smaller side, where each side has the found number in it, and 100% at most. Values equal to the number are left out. For two measurements of the same things give the differences.

        values: the values, or the differences of pairs; 10000 at most
        compare: the middle value (median) to compare with (default 0)
        side: what the test looks for (default two-sided)
        level: how often the test may see a difference where there is none, in percent; from 0.000001, and below 50 (default 5)
        """
    @overload
    def test_signs(
        self,
        values: Numbers,
        *,
        compare: Optional[Number] = ...,
        side: Optional[Literal["two-sided", "less", "greater"]] = ...,
        level: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def test_power(
        self,
        of: Literal["size", "power"],
        means: Literal["one", "two"],
        difference: Number,
        deviation: Number,
        *,
        power: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "one-sided"]] = ...,
        level: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many do I need to see a difference, and how likely does a test see it?

        Gives for size the count, rounded up, and for two averages it is the count in each group; for power the chance in percent that the test sees the difference. By the normal distribution: power = N(d x n^(1/2) / deviation - z), and for two averages d x (n / 2)^(1/2) / deviation. z has the level beyond it, or half of it when two-sided; the side away from the difference is left out.

        of: what is asked
        means: what is compared
        difference: the difference that should be seen; its sign does not matter
        deviation: the standard deviation of the values, or of the differences for pairs; the same in both groups
        power: only for size: how likely the test should see the difference, in percent, such as 80; above the level, and 99.999999 at most
        count: only for power: how many there are, and for two averages how many in each group; 1000000 at most
        side: what the test looks for (default two-sided)
        level: how often the test may see a difference where there is none, in percent; from 0.000001, and below 50 (default 5)
        """
    @overload
    def test_power(
        self,
        of: Literal["size", "power"],
        means: Literal["one", "two"],
        difference: Number,
        deviation: Number,
        *,
        power: Optional[Number] = ...,
        count: Optional[Union[int, str]] = ...,
        side: Optional[Literal["two-sided", "one-sided"]] = ...,
        level: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cap_table(
        self,
        holders: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Who owns how much of the company?

        Gives all shares together.

        holders: each owner with their shares
        """
    @overload
    def cap_table(
        self,
        holders: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def diluted_share(
        self,
        percent: Number,
        sold: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is left of my share after more funding rounds?

        Gives the share in percent.

        percent: your share now in percent
        sold: the percentage of the company that each later round sells
        """
    @overload
    def diluted_share(
        self,
        percent: Number,
        sold: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def exit_payout(
        self,
        amount: Number,
        common: Rows,
        preferred: Rows,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Who gets what when the company is sold?

        Gives what one common share gets.

        amount: what the company is sold for
        common: the owners of common shares
        preferred: the classes of preferred shares
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def exit_payout(
        self,
        amount: Number,
        common: Rows,
        preferred: Rows,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def runway(
        self,
        cash: Number,
        income: Number,
        costs: Number,
        *,
        income_growth: Optional[Number] = ...,
        cost_growth: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How long does the cash last?

        Gives the full months before the cash is gone; no value when it never runs out.

        cash: the cash now
        income: the money that comes in each month
        costs: the money that goes out each month
        income_growth: by how much income changes every month, in percent (default 0)
        cost_growth: by how much costs change every month, in percent (default 0)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def runway(
        self,
        cash: Number,
        income: Number,
        costs: Number,
        *,
        income_growth: Optional[Number] = ...,
        cost_growth: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def burn_multiple(
        self,
        burned: Number,
        new_yearly_revenue: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much money is burned for each 1 of new yearly revenue?

        Gives the burn multiple.

        burned: what went out and did not come back
        new_yearly_revenue: the new revenue a year
        """
    @overload
    def burn_multiple(
        self,
        burned: Number,
        new_yearly_revenue: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def acquisition_cost(
        self,
        spent: Number,
        customers: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does it cost to win one customer (CAC)?

        Gives the cost for one customer.

        spent: what was spent on winning customers
        customers: the customers that were won
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def acquisition_cost(
        self,
        spent: Number,
        customers: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def lifetime_value(
        self,
        revenue: Number,
        margin_percent: Number,
        churn_percent: Number,
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does one customer bring while they stay (LTV)?

        Gives the lifetime value.

        revenue: what a customer pays in one period
        margin_percent: the part of it that is left after serving them, in percent
        churn_percent: the part of the customers that leaves in one period, in percent
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def lifetime_value(
        self,
        revenue: Number,
        margin_percent: Number,
        churn_percent: Number,
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def value_to_cost(
        self,
        lifetime_value: Number,
        acquisition_cost: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a customer bring for each 1 that it costs to win them?

        Gives lifetime value divided by acquisition cost.

        lifetime_value: see lifetime_value
        acquisition_cost: see acquisition_cost
        """
    @overload
    def value_to_cost(
        self,
        lifetime_value: Number,
        acquisition_cost: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def cost_back(
        self,
        acquisition_cost: Number,
        revenue: Number,
        margin_percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """After how many months has a customer earned back what they cost?

        Gives the months.

        acquisition_cost: what it costs to win a customer
        revenue: what a customer pays in a month
        margin_percent: the part of it that is left, in percent
        """
    @overload
    def cost_back(
        self,
        acquisition_cost: Number,
        revenue: Number,
        margin_percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def revenue_kept(
        self,
        start_revenue: Number,
        more: Number,
        less: Number,
        lost: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much of the revenue from the same customers is still there (net revenue retention)?

        Gives the revenue kept in percent.

        start_revenue: the revenue of these customers at the start
        more: what they added
        less: what they cut
        lost: what left with customers who went
        """
    @overload
    def revenue_kept(
        self,
        start_revenue: Number,
        more: Number,
        less: Number,
        lost: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def monthly_growth(
        self,
        before: Number,
        now: Number,
        months: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What growth a month leads from one number to another?

        Gives the growth a month in percent.

        before: the number before
        now: the number now
        months: the months between them
        """
    @overload
    def monthly_growth(
        self,
        before: Number,
        now: Number,
        months: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rule_of_40(
        self,
        growth_percent: Number,
        margin_percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do growth and margin add up to (rule of 40)?

        Gives growth plus margin, in percent.

        growth_percent: the yearly growth in percent
        margin_percent: the profit margin in percent
        """
    @overload
    def rule_of_40(
        self,
        growth_percent: Number,
        margin_percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def at_the_end(
        self,
        kind: Literal["call", "put"],
        strike: Number,
        paid: Number,
        later: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the profit of a bought option when the share ends at this price?

        Gives the profit for one share.

        kind: what the option is
        strike: the price at which the option lets you buy or sell
        paid: what the option cost
        later: the price of the share at the end
        """
    @overload
    def at_the_end(
        self,
        kind: Literal["call", "put"],
        strike: Number,
        paid: Number,
        later: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def continuous_rate(
        self,
        percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which continuous rate gives the same growth as a yearly rate?

        Gives the continuous rate in percent a year.

        percent: the yearly rate in percent
        """
    @overload
    def continuous_rate(
        self,
        percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def currency_option(
        self,
        kind: Literal["call", "put"],
        spot: Number,
        strike: Number,
        years: Number,
        percent: Number,
        foreign_percent: Number,
        volatility: Number,
        *,
        amount: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is an option on a foreign currency worth?

        Gives the price in the own currency of an option that can be used on the last day only, for amount units of the foreign currency, rounded (Garman and Kohlhagen). It is option_price with foreign_percent in the place of the dividend: S x e^(-f x T) x N(d1) - K x e^(-r x T) x N(d2) for a call and K x e^(-r x T) x N(-d2) - S x e^(-f x T) x N(-d1) for a put, d1 = (ln(S / K) + (r - f + s^2 / 2) x T) / (s x T^(1/2)), d2 = d1 - s x T^(1/2). Both rates are continuous, e^(rate x years); continuous_rate makes one from a yearly rate. Only the price for the whole amount is rounded.

        kind: what the option is
        spot: the price of one unit of the foreign currency today, in the own currency
        strike: the price at which the option lets you buy or sell one unit
        years: the years until the last day, such as 0.5
        percent: the interest rate of the own currency in percent a year, continuous
        foreign_percent: the interest rate of the foreign currency in percent a year, continuous
        volatility: the volatility of the exchange rate in percent a year
        amount: how many units of the foreign currency it is for, above 0 (default 1)
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def currency_option(
        self,
        kind: Literal["call", "put"],
        spot: Number,
        strike: Number,
        years: Number,
        percent: Number,
        foreign_percent: Number,
        volatility: Number,
        *,
        amount: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def forward_price(
        self,
        spot: Number,
        percent: Number,
        years: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        income_percent: Optional[Number] = ...,
        incomes: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """At which price is a later sale fair today (forward and futures price)?

        Gives the forward price, rounded: (spot - the worth today of all incomes) x growth / growth of the income rate. The growth is (1 + percent / 100 / n)^(n x years), where n is how often interest is added in a year, or e^(percent / 100 x years) with continuous, and the growth of the income rate is the same with income_percent. Each income is divided by the growth until its own time. The working has "worth of the incomes", "growth" and "forward price". No one earns without risk at this price; a real futures price can differ a little, because gains and losses are paid every day.

        spot: the price today, above 0
        percent: the interest rate in percent a year
        years: the years until the sale, such as 0.25; above 0 and 100 at most
        compounding: how often interest is added in a year (default year)
        income_percent: what the thing earns in percent a year, in the same compounding: the dividend yield of shares, or the foreign rate for a currency; below 0 for storage in percent (default 0)
        incomes: amounts that the owner gets before the sale, such as dividends and coupons; 200 at most
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def forward_price(
        self,
        spot: Number,
        percent: Number,
        years: Number,
        *,
        compounding: Optional[Literal["year", "half-year", "quarter", "month", "continuous"]] = ...,
        income_percent: Optional[Number] = ...,
        incomes: Optional[Rows] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def protective_put(
        self,
        spot: Number,
        strike: Number,
        paid: Number,
        later: Number,
        *,
        shares: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do I win or lose with a share that is protected by a put?

        Gives the profit on the last day for all shares; below 0 it is a loss: ((later - spot) + (the larger one of strike - later and 0) - paid) x shares. The working has "share", "put" and "profit for one", and "worst result" ((strike - spot - paid) x shares, when the share ends at the strike or below) and "break-even" (spot + paid when that is at the strike or above; when it lies below the strike there is none, because no loss is possible). Nothing is rounded, and no interest is counted.

        spot: what the share cost, above 0
        strike: the price at which the option lets you buy or sell
        paid: what the put for one share cost, 0 or more
        later: the price of the share on the last day, 0 or more
        shares: how many shares and as many puts, above 0 (default 1)
        """
    @overload
    def protective_put(
        self,
        spot: Number,
        strike: Number,
        paid: Number,
        later: Number,
        *,
        shares: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def collar(
        self,
        spot: Number,
        put_strike: Number,
        put_paid: Number,
        call_strike: Number,
        call_got: Number,
        later: Number,
        *,
        shares: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do I win or lose with a share, a bought put and a sold call (collar)?

        Gives the profit on the last day for all shares; below 0 it is a loss: ((later - spot) + (the larger one of put_strike - later and 0) - (the larger one of later - call_strike and 0) - put_paid + call_got) x shares. The working has "share", "put", "call", "cost of the options" (put_paid - call_got; below 0 money was left) and "profit for one", and "worst result" ((put_strike - spot - cost of the options) x shares) and "best result" ((call_strike - spot - cost of the options) x shares). Nothing is rounded, and no interest is counted.

        spot: what the share cost, above 0
        put_strike: the strike of the put that is bought, above 0
        put_paid: what the put for one share cost, 0 or more
        call_strike: the strike of the call that is sold, not below put_strike
        call_got: what was paid to you for the call on one share, 0 or more
        later: the price of the share on the last day, 0 or more
        shares: how many shares, puts and calls, above 0 (default 1)
        """
    @overload
    def collar(
        self,
        spot: Number,
        put_strike: Number,
        put_paid: Number,
        call_strike: Number,
        call_got: Number,
        later: Number,
        *,
        shares: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def gst(
        self,
        value: Number,
        percent: Number,
        place: Literal["same", "other"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the GST on an amount without tax?

        Gives the total with tax.

        value: the amount without tax
        percent: the GST rate
        place: where the buyer is, as the law counts it
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def gst(
        self,
        value: Number,
        percent: Number,
        place: Literal["same", "other"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def gst_inside(
        self,
        total: Number,
        percent: Number,
        place: Literal["same", "other"],
        *,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How much GST is inside a price that already has it?

        Gives the tax that is inside.

        total: the price with the tax in it
        percent: the GST rate
        place: where the buyer is, as the law counts it
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def gst_inside(
        self,
        total: Number,
        percent: Number,
        place: Literal["same", "other"],
        *,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def gst_bill(
        self,
        lines: Rows,
        place: Literal["same", "other"],
        *,
        round: Optional[str] = ...,
        last: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does a bill come to with GST?

        Gives the grand total of the bill.

        lines: the lines of the bill, without tax
        place: where the buyer is, as the law counts it
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        last: how the grand total is rounded, usually to whole rupees: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 0)
        """
    @overload
    def gst_bill(
        self,
        lines: Rows,
        place: Literal["same", "other"],
        *,
        round: Optional[str] = ...,
        last: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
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
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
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
    @overload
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
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def salary_after_standard(
        self,
        year: Union[int, str],
        salary: Number,
        regime: Literal["new", "old"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is left of a salary after the standard deduction?

        Gives the salary after the deduction.

        year: the tax year by its first year: 2026 means 2026-27
        salary: the salary or pension of the year
        regime: the way of taxing
        """
    @overload
    def salary_after_standard(
        self,
        year: Union[int, str],
        salary: Number,
        regime: Literal["new", "old"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def slab_tax(
        self,
        income: Number,
        slabs: Rows,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the tax by slabs, for slabs that I give?

        Gives the tax.

        income: the income
        slabs: the slabs from the lowest up; the first one starts at 0
        """
    @overload
    def slab_tax(
        self,
        income: Number,
        slabs: Rows,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def land_tax(
        self,
        sold_for: Number,
        cost_of_sale: Number,
        bought_for: Number,
        index_then: Number,
        index_now: Number,
        *,
        improvements: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the tax on selling land or a house bought before 23 July 2024?

        Gives the smaller tax of the two ways, without surcharge and cess.

        sold_for: what it was sold for
        cost_of_sale: what the sale cost
        bought_for: what it was bought for
        index_then: the cost inflation index of the year of purchase
        index_now: the cost inflation index of the year of sale
        improvements: what was spent on improvements (default 0)
        """
    @overload
    def land_tax(
        self,
        sold_for: Number,
        cost_of_sale: Number,
        bought_for: Number,
        index_then: Number,
        index_now: Number,
        *,
        improvements: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def share_cost_2018(
        self,
        bought_for: Number,
        price_2018: Number,
        sold_for: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the cost of a share bought before 1 February 2018, for the tax on its sale?

        Gives the cost that counts.

        bought_for: what was paid
        price_2018: the highest price of 31 January 2018
        sold_for: what it was sold for
        """
    @overload
    def share_cost_2018(
        self,
        bought_for: Number,
        price_2018: Number,
        sold_for: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def epf_limit(
        self,
        on: Date,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the wage limit of the provident fund (EPF) on a day?

        Gives the monthly wage limit.

        on: the day
        """
    @overload
    def epf_limit(
        self,
        on: Date,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def epf_month(
        self,
        wage: Number,
        limit: Number,
        paid_on: Literal["up_to_limit", "full_wage"],
        pension_member: Union[bool, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What goes into my provident fund (EPF) in one month?

        Gives what goes into the member's own account.

        wage: the wage of the month that counts for the fund
        limit: the wage limit of that month, see epf_limit
        paid_on: on which wage both pay when it is above the limit
        pension_member: is the person a member of the pension scheme?
        """
    @overload
    def epf_month(
        self,
        wage: Number,
        limit: Number,
        paid_on: Literal["up_to_limit", "full_wage"],
        pension_member: Union[bool, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def epf_year(
        self,
        opening: Number,
        paid: Numbers,
        percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is in my provident fund (EPF) after a year?

        Gives the balance at the end of the year.

        opening: the balance at the start of the year, 1 April
        paid: the 12 amounts that go into the account, April to March
        percent: the interest rate of the fund in percent a year
        """
    @overload
    def epf_year(
        self,
        opening: Number,
        paid: Numbers,
        percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def ppf_year(
        self,
        opening: Number,
        first_year: Union[int, str],
        percent: Number,
        *,
        deposits: Optional[Dated] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is in my public provident fund (PPF) after a financial year?

        Gives the balance at the end of the year.

        opening: the balance at the start of the year, 1 April
        first_year: the year of the 1 April on which the year begins
        percent: the interest rate of the fund in percent a year
        deposits: the deposits with their days
        """
    @overload
    def ppf_year(
        self,
        opening: Number,
        first_year: Union[int, str],
        percent: Number,
        *,
        deposits: Optional[Dated] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def ppf_plan(
        self,
        yearly: Number,
        years: Union[int, str],
        percent: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What does the same PPF deposit every year grow to?

        Gives the balance at the end.

        yearly: the deposit on 1 April of every year
        years: the number of years
        percent: the interest rate of the fund in percent a year
        """
    @overload
    def ppf_plan(
        self,
        yearly: Number,
        years: Union[int, str],
        percent: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def adds_up(
        self,
        parts: Numbers,
        total: Number,
        *,
        unit: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do these numbers give this total, or is it more than rounding?

        Gives the total less the sum of the parts.

        parts: the numbers that are added; one that is taken away is below 0
        total: the total as it is stated
        unit: what all of them are rounded to: 1000 for thousands, 1 for whole numbers, 0 when exact (default 0)
        """
    @overload
    def adds_up(
        self,
        parts: Numbers,
        total: Number,
        *,
        unit: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def adds_up_named(
        self,
        parts: Rows,
        total: Number,
        *,
        total_unit: Optional[Number] = ...,
        total_name: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do these named parts give this total, or is it more than rounding?

        Gives the total less the sum of the parts.

        parts: the parts of the sum; a part that is taken away is below 0
        total: the total as it is stated
        total_unit: what the total is rounded to, and 0 when it is exact (default 0)
        total_name: what the total is called (default total)
        """
    @overload
    def adds_up_named(
        self,
        parts: Rows,
        total: Number,
        *,
        total_unit: Optional[Number] = ...,
        total_name: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def check_report(
        self,
        report: str,
        links: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """Do the sums of a company report in XBRL add up?

        Gives no single value.

        report: the report: the text of its XML file
        links: its calculation links: the text of that XML file
        """
    @overload
    def check_report(
        self,
        report: str,
        links: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def check_report_own(
        self,
        report: str,
        sums: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """Do the sums that I write myself hold in a company report in XBRL?

        Gives no single value.

        report: the report: the text of its XML file
        sums: the sums, one a line, such as Assets = Liabilities + Equity - Other; lines that begin with # are left out
        """
    @overload
    def check_report_own(
        self,
        report: str,
        sums: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def report_sum(
        self,
        report: str,
        links: str,
        number: Union[int, str],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """How is one sum of a report worked out?

        Gives no single value; the working of that sum.

        report: the report: the text of its XML file
        links: its calculation links: the text of that XML file
        number: which sum of the report, numbered from 1 as check_report lists them
        """
    @overload
    def report_sum(
        self,
        report: str,
        links: str,
        number: Union[int, str],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def harmonic_mean(
        self,
        values: Numbers,
        *,
        weights: Optional[Numbers] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the average of prices, speeds or ratios when the same amount goes into each (harmonic mean)?

        Gives the harmonic mean: the number of values divided by the sum of 1 / value; with weights, the sum of the weights divided by the sum of weight / value.

        values: the numbers, all above 0; 10000 at most
        weights: how much goes into each one, all above 0 and as many as there are values; left out, all count the same
        """
    @overload
    def harmonic_mean(
        self,
        values: Numbers,
        *,
        weights: Optional[Numbers] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def weighted_mean(
        self,
        values: Numbers,
        weights: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the average when some numbers count more than others?

        Gives the weighted average: the sum of value x weight, divided by the sum of the weights.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        weights: how much each one counts, in the same order; amounts, percents or plain numbers, none below 0, and not all 0
        """
    @overload
    def weighted_mean(
        self,
        values: Numbers,
        weights: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def median(
        self,
        values: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which number lies in the middle?

        Gives the median: the number in the middle of the sorted list, or the average of the two in the middle when there is an even number of them.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        """
    @overload
    def median(
        self,
        values: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def mode(
        self,
        values: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which number is there most often?

        Gives the most common number. When several are equally common, it is the one that stands first in the list, and the working names all of them, in the order in which they first stand there. When no number is there twice, it says so and gives no result; a list of one number gives that number.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        """
    @overload
    def mode(
        self,
        values: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def trimmed_mean(
        self,
        values: Numbers,
        percent: Number,
        *,
        ends: Optional[Literal["leave", "cap"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the average without the extreme numbers?

        Gives the average. From n numbers, k are taken at the lower end and k at the upper end, with k = n x percent / 200, cut off to a whole number.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        percent: the part of all numbers that is taken, both ends together, from 0 to below 100; 20 takes the lowest tenth and the highest tenth, as TRIMMEAN in Excel does with 0.2
        ends: what happens with the numbers at the ends (default leave)
        """
    @overload
    def trimmed_mean(
        self,
        values: Numbers,
        percent: Number,
        *,
        ends: Optional[Literal["leave", "cap"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def percentile(
        self,
        values: Numbers,
        percent: Number,
        *,
        rule: Optional[Literal["inclusive", "exclusive", "nearest"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Below which number lies this part of all numbers (percentile, quartile)?

        Gives the percentile.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        percent: the part that lies below, from 0 to 100: 50 is the median, 25 and 75 are the lower and the upper quartile, 90 is the ninth decile
        rule: how a percentile is found in the sorted list of n numbers; quartile 1 is the percentile of 25, quartile 2 that of 50, and quartile 3 that of 75 (default inclusive)
        """
    @overload
    def percentile(
        self,
        values: Numbers,
        percent: Number,
        *,
        rule: Optional[Literal["inclusive", "exclusive", "nearest"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def variance(
        self,
        values: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How far do the numbers spread, in squares (variance)?

        Gives the variance: the squared distances from the average, added up and divided by n - 1 or n. The working also has its root, the "standard deviation".

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        spread: are the numbers a part of more numbers, or all there are?
        """
    @overload
    def variance(
        self,
        values: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def mean_deviation(
        self,
        values: Numbers,
        *,
        around: Optional[Literal["mean", "median"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How far are the numbers from their middle on average (mean deviation)?

        Gives the average distance, always counted above 0 and divided by n.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        around: the middle that the distances are taken from (default mean)
        """
    @overload
    def mean_deviation(
        self,
        values: Numbers,
        *,
        around: Optional[Literal["mean", "median"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def variation(
        self,
        values: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How large is the spread against the average (coefficient of variation)?

        Gives the standard deviation in percent of the average. When the average is below 0, its size without the minus is used. An average of 0 is refused.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        spread: are the numbers a part of more numbers, or all there are?
        """
    @overload
    def variation(
        self,
        values: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def quartile_deviation(
        self,
        values: Numbers,
        *,
        rule: Optional[Literal["inclusive", "exclusive", "nearest"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How wide is half of the middle half of the numbers (quartile deviation)?

        Gives (quartile 3 - quartile 1) / 2. The working also has the "coefficient", (quartile 3 - quartile 1) / (quartile 3 + quartile 1), unless the two together are 0.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        rule: how a percentile is found in the sorted list of n numbers; quartile 1 is the percentile of 25, quartile 2 that of 50, and quartile 3 that of 75 (default inclusive)
        """
    @overload
    def quartile_deviation(
        self,
        values: Numbers,
        *,
        rule: Optional[Literal["inclusive", "exclusive", "nearest"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def skewness(
        self,
        values: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do the numbers lean to one side (skewness)?

        Gives the skewness: 0 when both sides are alike, above 0 with a long tail of high numbers, below 0 with a long tail of low ones. It is made from z = (value - average) / standard deviation.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        spread: are the numbers a part of more numbers, or all there are?
        """
    @overload
    def skewness(
        self,
        values: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def quartile_skewness(
        self,
        values: Numbers,
        *,
        rule: Optional[Literal["inclusive", "exclusive", "nearest"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do the numbers lean to one side, judged by their quartiles (Bowley)?

        Gives (quartile 3 + quartile 1 - 2 x median) / (quartile 3 - quartile 1), from -1 to 1. The median is quartile 2 by the same rule. Equal quartiles are refused.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        rule: how a percentile is found in the sorted list of n numbers; quartile 1 is the percentile of 25, quartile 2 that of 50, and quartile 3 that of 75 (default inclusive)
        """
    @overload
    def quartile_skewness(
        self,
        values: Numbers,
        *,
        rule: Optional[Literal["inclusive", "exclusive", "nearest"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def kurtosis(
        self,
        values: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Are there more extreme numbers than in a normal distribution (kurtosis)?

        Gives the excess kurtosis: 0 for a normal distribution, above 0 with more extreme numbers, below 0 with fewer. 3 is already taken away; add 3 for the kurtosis itself. It is made from z = (value - average) / standard deviation.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        spread: are the numbers a part of more numbers, or all there are?
        """
    @overload
    def kurtosis(
        self,
        values: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def covariance(
        self,
        a: Numbers,
        b: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do two lists of numbers move together, in their own units (covariance)?

        Gives the covariance: the products of the distances from the two averages, added up and divided by n - 1 or n. The library has the correlation as a function of its own.

        a: the first numbers
        b: the second numbers, one for each of the first
        spread: are the numbers a part of more numbers, or all there are?
        """
    @overload
    def covariance(
        self,
        a: Numbers,
        b: Numbers,
        spread: Literal["sample", "population"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def rank_correlation(
        self,
        a: Numbers,
        b: Numbers,
        *,
        rule: Optional[Literal["spearman", "kendall"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do two lists put things into the same order (rank correlation)?

        Gives the rank correlation, from -1 to 1.

        a: the first numbers; only their order counts
        b: the second numbers, one for each of the first
        rule: how the two orders are compared (default spearman)
        """
    @overload
    def rank_correlation(
        self,
        a: Numbers,
        b: Numbers,
        *,
        rule: Optional[Literal["spearman", "kendall"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def z_score(
        self,
        value: Number,
        mean: Number,
        deviation: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How many standard deviations is a number away from the average (z-score)?

        Gives (value - mean) / deviation: above 0 when the number is above the average, below 0 when it is below.

        value: the number
        mean: the average
        deviation: the standard deviation, above 0
        """
    @overload
    def z_score(
        self,
        value: Number,
        mean: Number,
        deviation: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def outliers(
        self,
        values: Numbers,
        *,
        how: Optional[Literal["fences", "deviations"]] = ...,
        times: Optional[Number] = ...,
        rule: Optional[Literal["inclusive", "exclusive", "nearest"]] = ...,
        spread: Optional[Literal["sample", "population"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which numbers do not fit in with the others?

        Gives how many outliers there are. The working has the lines "low limit" and "high limit", and a line "outlier" for each one, in the order of the list. A number that lies exactly on a limit is no outlier.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        how: where the limits are (default fences)
        times: how far the limits are, above 0; left out, 1.5 for fences and 3 for deviations
        rule: only for fences: how a quartile is found in the sorted list (default inclusive)
        spread: only for deviations: are the numbers a part of more numbers, or all there are? (default sample)
        """
    @overload
    def outliers(
        self,
        values: Numbers,
        *,
        how: Optional[Literal["fences", "deviations"]] = ...,
        times: Optional[Number] = ...,
        rule: Optional[Literal["inclusive", "exclusive", "nearest"]] = ...,
        spread: Optional[Literal["sample", "population"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def frequency_table(
        self,
        values: Numbers,
        width: Number,
        *,
        first: Optional[Number] = ...,
        edge: Optional[Literal["lower", "upper"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """How many numbers are in each group?

        Gives no single value; the table "Groups" with a row for each group from the first one to the one with the largest number, also for empty ones. Its columns are group (such as 10 to 20), from, to, count, percent (of all numbers), count so far and percent so far.

        values: the numbers, in any order; 10000 at most, and none larger than 10^12. Apart from equal ones they must not differ by less than 0.000001 where squares are taken
        width: how wide each group is, above 0
        first: where the first group begins; left out, the largest multiple of the width that leaves no number out. No number may lie below the first group
        edge: which edge belongs to a group (default lower)
        """
    @overload
    def frequency_table(
        self,
        values: Numbers,
        width: Number,
        *,
        first: Optional[Number] = ...,
        edge: Optional[Literal["lower", "upper"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def regression(
        self,
        x: Numbers,
        y: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which straight line lies closest to the points (linear regression)?

        Gives the slope of the line y = intercept + slope x x, by least squares. The working has "slope", "intercept" and "R2" (the part of the movement of y that the line explains, from 0 to 1; 0 when y never changes). With 3 points or more it also has "standard error" (of the line: the root of the squared distances of the points from it, divided by n - 2), "standard error of the slope", "standard error of the intercept", and when the points do not all lie on the line, "t of the slope", "t of the intercept" (each number divided by its standard error), "p of the slope" and "p of the intercept" (the chance, as a number from 0 to 1, that a t with n - 2 degrees of freedom is at least as far from 0 on either side). From 2 to 10000 points.

        x: the numbers that explain (the cause), such as what was spent on advertising; they must not all be the same. SLOPE and LINEST in Excel have y first
        y: the numbers that are explained (the effect), one for each x
        """
    @overload
    def regression(
        self,
        x: Numbers,
        y: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def multiple_regression(
        self,
        y: Numbers,
        causes: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do several causes together explain a number (multiple regression)?

        Gives R2, the part of the movement of y that all causes together explain. The equation is y = constant + b1 x cause 1 + b2 x cause 2 + ..., by least squares. The table "Causes" has the rows constant, cause 1, cause 2, ... with coefficient, standard error, t and p (two-sided, with n - k - 1 degrees of freedom for k causes). The table "Fit" has the rows R2, adjusted R2 (1 - (1 - R2)(n - 1) / (n - k - 1)), standard error (of the equation), F, p of F and observations, in the column value. Cells that have no meaning, such as t when every point fits exactly, are empty.

        y: the numbers that are explained
        causes: a row for each y, in the same order, with the value of every cause: blanks between the numbers and ; between the rows, such as 1 2;2 1;3 4. 1 to 10 causes, 1000 rows at most, and at least 2 rows more than causes
        """
    @overload
    def multiple_regression(
        self,
        y: Numbers,
        causes: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def anova(
        self,
        rows: str,
        of: Literal["groups", "line"],
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Do groups really differ, or how good is the fit of a line (analysis of variance)?

        Gives F: the mean square between groups (or of the line) divided by the mean square within groups (or of the rest). The table "ANOVA" has the rows "between groups", "within groups" and "total", or "line", "rest" and "total", with sum of squares, degrees of freedom, mean square, F and p (the chance that an F is at least this large when there is no difference). The working also has "R2", the first sum of squares divided by the total. It is refused when nothing is left within the groups or beside the line, because F would have no end. 1000 rows at most; a line needs at least 2 rows more than causes, and 10 causes at most; of groups, at least one must have 2 numbers.

        rows: for groups: a row for each group with its numbers, such as 6 8 4;8 12 9;13 9 11. For a line: a row for each point, the explained number first and then its causes, such as 3 1 1;5 2 1;8 3 2
        of: what the rows are
        """
    @overload
    def anova(
        self,
        rows: str,
        of: Literal["groups", "line"],
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def prediction_range(
        self,
        x: Numbers,
        y: Numbers,
        at: Number,
        *,
        confidence: Optional[Number] = ...,
        range_for: Optional[Literal["one", "average"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """In which range will y lie for a new x?

        Gives the forecast, the y of the straight line at this x. The working has "low" and "high", the two ends of the range: forecast - t x error and forecast + t x error. t is the value of Student's t with n - 2 degrees of freedom that leaves half of (100 - confidence) percent on each side. error is s x (1 + 1/n + (at - average of x)^2 / sum of squares of x)^(1/2) for one new y, and the same without the first 1 for the average; s is the standard error of the line. From 3 to 10000 points.

        x: the numbers that explain (the cause), such as what was spent on advertising; they must not all be the same. SLOPE and LINEST in Excel have y first
        y: the numbers that are explained (the effect), one for each x
        at: the x for which y is wanted
        confidence: how sure the range shall be, in percent, above 0 and below 100 (default 95)
        range_for: what shall lie in the range (default one)
        """
    @overload
    def prediction_range(
        self,
        x: Numbers,
        y: Numbers,
        at: Number,
        *,
        confidence: Optional[Number] = ...,
        range_for: Optional[Literal["one", "average"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def curve_fit(
        self,
        x: Numbers,
        y: Numbers,
        curve: Literal["logarithmic", "exponential", "power"],
        *,
        at: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which curved line lies closest to the points?

        Gives b, the number that says how the curve bends. The working also has "a", "b" and "R2", and "y at ..." when `at` is given. When `a` needs more than 28 digits, as with years as x, a note stands in its place, and a note also says how small an `a` close to 0 is. From 2 to 10000 points. The curve is a straight line by least squares through the logarithms, as a trendline in Excel, so R2 is that of the line through the logarithms (and not of the values themselves).

        x: the numbers that explain (the cause), such as what was spent on advertising; they must not all be the same. SLOPE and LINEST in Excel have y first
        y: the numbers that are explained (the effect), one for each x
        curve: the shape
        at: an x for which y is wanted
        """
    @overload
    def curve_fit(
        self,
        x: Numbers,
        y: Numbers,
        curve: Literal["logarithmic", "exponential", "power"],
        *,
        at: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def trend(
        self,
        values: Numbers,
        *,
        ahead: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do numbers go on that rise or fall by about the same amount each time (straight trend)?

        Gives the forecast for the last period that is asked for. The straight line by least squares runs through the points (1, first value), (2, second value) and so on. The working has "slope" (the change each period) and "intercept" (the line at period 0). The table "Forecast" has the columns period and forecast, and goes on counting after the last period.

        values: the numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1
        ahead: for how many periods after the last one a forecast is made, from 1 to 100 (default 1)
        """
    @overload
    def trend(
        self,
        values: Numbers,
        *,
        ahead: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def growth_trend(
        self,
        values: Numbers,
        *,
        ahead: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do numbers go on that grow by about the same percentage each time (growing trend)?

        Gives the forecast for the last period that is asked for. The straight line by least squares runs through (period, ln(value)), and its numbers become values again with e^. The working has "growth", the growth in percent each period, and "start", the curve at period 0. The table "Forecast" has the columns period and forecast.

        values: the numbers of the past, all above 0, the oldest one first, one for each period without a gap
        ahead: for how many periods after the last one a forecast is made, from 1 to 100 (default 1)
        """
    @overload
    def growth_trend(
        self,
        values: Numbers,
        *,
        ahead: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def moving_average(
        self,
        values: Numbers,
        periods: Union[int, str],
        *,
        rule: Optional[Literal["trailing", "centred"]] = ...,
        weights: Optional[Numbers] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the average of the last few periods (moving average)?

        Gives the last moving average. The table "Averages" has the columns period, value and average; the average is empty where there are not enough periods for it.

        values: the numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1
        periods: how many periods go into each average, from 1 to as many as there are values
        rule: where an average stands (default trailing)
        weights: how much each period counts, the oldest one first; as many as there are periods, none below 0, not all 0, and only with the rule trailing. Left out, all count the same
        """
    @overload
    def moving_average(
        self,
        values: Numbers,
        periods: Union[int, str],
        *,
        rule: Optional[Literal["trailing", "centred"]] = ...,
        weights: Optional[Numbers] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def smoothing(
        self,
        values: Numbers,
        kind: Literal["simple", "trend", "additive", "multiplicative"],
        alpha: Number,
        *,
        beta: Optional[Number] = ...,
        gamma: Optional[Number] = ...,
        season: Optional[Union[int, str]] = ...,
        first: Optional[Number] = ...,
        ahead: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What comes next when new numbers count more than old ones (exponential smoothing)?

        Gives the forecast for the last period that is asked for. The table "Past" has the columns period, value, forecast (made one period before), error (value - forecast), level, trend and season; the table "Forecast" has period and forecast. Nothing is rounded on the way. The kind multiplicative is refused when a level falls to 0 or below.

        values: the numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1
        kind: what is followed. L is the level, T the trend, S the season, y the value, t the period, s the number of seasons
        alpha: how much the newest value counts for the level, from 0 to 1, such as 0.3
        beta: how much the newest change counts for the trend, from 0 to 1; needed for all kinds but simple
        gamma: how much the newest value counts for its season, from 0 to 1; needed for additive and multiplicative
        season: how many periods a round of seasons has, from 2 to 366; needed for additive and multiplicative. At least two full rounds of values are needed
        first: only for simple: the forecast for period 1, when there was one
        ahead: for how many periods after the last one a forecast is made, from 1 to 100 (default 1)
        """
    @overload
    def smoothing(
        self,
        values: Numbers,
        kind: Literal["simple", "trend", "additive", "multiplicative"],
        alpha: Number,
        *,
        beta: Optional[Number] = ...,
        gamma: Optional[Number] = ...,
        season: Optional[Union[int, str]] = ...,
        first: Optional[Number] = ...,
        ahead: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def seasonal_index(
        self,
        values: Numbers,
        season: Union[int, str],
        *,
        rule: Optional[Literal["ratio", "simple"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """How strong is each season against the average (seasonal index)?

        Gives no single value; the table "Index" with the columns season, average (of the ratios in percent, or of the values) and index. An index of 110 is a season that lies 10% above the average. All averages are multiplied with one number so that the indices have 100 as their average. It is refused when all averages together are 0 or below.

        values: the numbers of the past, the oldest one first, one for each period without a gap; for the rule ratio all above 0
        season: how many periods a round of seasons has: 4 for quarters, 12 for months; from 2 to 366. Period 1 belongs to season 1. At least two full rounds of numbers are needed
        rule: how the index of a season is found (default ratio)
        """
    @overload
    def seasonal_index(
        self,
        values: Numbers,
        season: Union[int, str],
        *,
        rule: Optional[Literal["ratio", "simple"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def seasonal_forecast(
        self,
        values: Numbers,
        season: Union[int, str],
        *,
        rule: Optional[Literal["ratio", "simple"]] = ...,
        ahead: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How do numbers with seasons go on?

        Gives the forecast for the last period that is asked for. Each value is divided by the index of its season (see seasonal_index) and multiplied with 100; the straight trend by least squares runs through these numbers and the periods 1, 2, 3, ...; and its value for a later period is multiplied with the index of that season / 100. The table "Forecast" has the columns period, season, trend, index and forecast.

        values: the numbers of the past, all above 0, the oldest one first, one for each period without a gap
        season: how many periods a round of seasons has: 4 for quarters, 12 for months; from 2 to 366. Period 1 belongs to season 1. At least two full rounds of numbers are needed
        rule: how the index of a season is found (default ratio)
        ahead: for how many periods after the last one a forecast is made, from 1 to 100 (default 1)
        """
    @overload
    def seasonal_forecast(
        self,
        values: Numbers,
        season: Union[int, str],
        *,
        rule: Optional[Literal["ratio", "simple"]] = ...,
        ahead: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def autoregression(
        self,
        values: Numbers,
        *,
        lags: Optional[Union[int, str]] = ...,
        ahead: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What comes next when each number depends on the ones before it (autoregression, AR)?

        Gives the forecast for the last period that is asked for. The equation is y(t) = constant + b1 x y(t-1) + b2 x y(t-2) + ..., by least squares over all periods that have enough periods before them. Later forecasts are made from earlier ones. The table "Equation" has the columns part (constant, lag 1, lag 2, ...) and coefficient, and the table "Forecast" has period and forecast.

        values: the numbers of the past, the oldest one first, one for each period without a gap; the first one is period 1
        lags: how many periods back the equation looks, from 1 to 10; at least 2 x lags + 1 values are needed (default 1)
        ahead: for how many periods after the last one a forecast is made, from 1 to 100 (default 1)
        """
    @overload
    def autoregression(
        self,
        values: Numbers,
        *,
        lags: Optional[Union[int, str]] = ...,
        ahead: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def forecast_errors(
        self,
        actual: Numbers,
        forecast: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """How wrong were my forecasts (RMSE, MAE, MAPE)?

        Gives the RMSE. An error is always actual - forecast. The table "Errors" has the columns measure and value with these rows: ME (average of the errors), MAE (average of their sizes), MSE (average of their squares, divided by n), RMSE (the root of MSE), MPE and MAPE (the average of error / actual, and of its size, in percent), U1 (RMSE divided by the sum of the root of the average squared actual and the root of the average squared forecast), U2 (the root of the sum of ((forecast - actual) / actual before)^2 over the root of the sum of ((actual - actual before) / actual before)^2, both from period 2 on; 1 is as good as saying that nothing changes) and tracking signal (the sum of the errors divided by MAE). A measure that would divide by 0 has an empty value.

        actual: what really came, in order
        forecast: what was forecast for the same periods
        """
    @overload
    def forecast_errors(
        self,
        actual: Numbers,
        forecast: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def random_numbers(
        self,
        count: Union[int, str],
        seed: Union[int, str],
        *,
        kind: Optional[Literal["uniform", "whole", "normal"]] = ...,
        low: Optional[Number] = ...,
        high: Optional[Number] = ...,
        mean: Optional[Number] = ...,
        deviation: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """Can I have random numbers that come out the same every time?

        Gives no single value; the numbers, one draw for each. In the data they are the list `values`.

        count: how many, from 1 to 10000
        seed: a whole number from 0 to 1000000000 that the random numbers begin with; the same seed gives the same numbers, everywhere and always. The generator is SplitMix64, with whole numbers of 64 bits where what goes beyond is dropped. The state begins as the seed. For each draw: state = state + 0x9E3779B97F4A7C15; z = state; z = (z xor (z >> 30)) x 0xBF58476D1CE4E5B9; z = (z xor (z >> 27)) x 0x94D049BB133111EB; z = z xor (z >> 31). A draw u is ((z mod 10^12) + 0.5) / 10^12, so it is never 0 and never 1. Seed 0 gives z = 16294208416658607535 first
        kind: what the numbers look like (default uniform)
        low: for uniform and whole: the lower end (default 0)
        high: for uniform and whole: the upper end, not below the lower one (default 1)
        mean: for normal: the average (default 0)
        deviation: for normal: the standard deviation, not below 0 (default 1)
        """
    @overload
    def random_numbers(
        self,
        count: Union[int, str],
        seed: Union[int, str],
        *,
        kind: Optional[Literal["uniform", "whole", "normal"]] = ...,
        low: Optional[Number] = ...,
        high: Optional[Number] = ...,
        mean: Optional[Number] = ...,
        deviation: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def simulate(
        self,
        formula: str,
        inputs: Rows,
        runs: Union[int, str],
        seed: Union[int, str],
        *,
        limit: Optional[Number] = ...,
        groups: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What can come out when several things are uncertain (Monte Carlo)?

        Gives the average result. The table "Results" has the columns measure and value with the rows average, standard deviation (divided by runs - 1), standard error (of the average: standard deviation / runs^(1/2)), lowest, 5%, 10%, 25%, 50%, 75%, 90%, 95% (percentiles with the rule inclusive, see percentile), highest, "chance below 0" and "chance below the limit" (in percent of all runs; a result of exactly 0 or of the limit is not below). The table "Groups" shares the stretch from the lowest to the highest result into groups of equal width, with group (1, 2, ...), from, to, count and percent; the lower edge belongs to a group, and the highest result to the last one. When all results are equal there is one group. The noise of the last digits is taken off each result first, so that 4 / 3 x 3 is 4. The order of the draws: run after run, and in each run one draw u for every input that is not fixed, in the order of the inputs, also for an input that the formula does not use.

        formula: a formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0, and a power that falls below 10^-28 is 0
        inputs: the names of the formula, each with what its numbers look like; 20 at most
        runs: how often the formula is worked out, from 2 to 100000
        seed: a whole number from 0 to 1000000000 that the random numbers begin with; the same seed gives the same numbers, everywhere and always. The generator is SplitMix64, with whole numbers of 64 bits where what goes beyond is dropped. The state begins as the seed. For each draw: state = state + 0x9E3779B97F4A7C15; z = state; z = (z xor (z >> 30)) x 0xBF58476D1CE4E5B9; z = (z xor (z >> 27)) x 0x94D049BB133111EB; z = z xor (z >> 31). A draw u is ((z mod 10^12) + 0.5) / 10^12, so it is never 0 and never 1. Seed 0 gives z = 16294208416658607535 first
        limit: the chance to fall below this number is given too (default 0)
        groups: how many groups the table has, from 1 to 100 (default 10)
        """
    @overload
    def simulate(
        self,
        formula: str,
        inputs: Rows,
        runs: Union[int, str],
        seed: Union[int, str],
        *,
        limit: Optional[Number] = ...,
        groups: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def bootstrap(
        self,
        values: Numbers,
        runs: Union[int, str],
        seed: Union[int, str],
        *,
        of: Optional[Literal["mean", "median"]] = ...,
        confidence: Optional[Number] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """How sure is my average or my median (bootstrap)?

        Gives no single value; the range. In every run as many numbers are drawn from your own as there are, each one as likely as any other and put back after its draw (the one at the place 1 + the whole part of u x n), and their average or median is noted. The working has "from your numbers", "average of the runs", "standard error" (the standard deviation of the noted numbers, divided by runs - 1), "low" and "high": the percentiles of (100 - confidence) / 2 and of 100 less that, with the rule inclusive.

        values: your own numbers, from 2 to 10000
        runs: how many new samples are drawn, from 2 to 100000; runs x numbers may be 5000000 at most
        seed: a whole number from 0 to 1000000000 that the random numbers begin with; the same seed gives the same numbers, everywhere and always. The generator is SplitMix64, with whole numbers of 64 bits where what goes beyond is dropped. The state begins as the seed. For each draw: state = state + 0x9E3779B97F4A7C15; z = state; z = (z xor (z >> 30)) x 0xBF58476D1CE4E5B9; z = (z xor (z >> 27)) x 0x94D049BB133111EB; z = z xor (z >> 31). A draw u is ((z mod 10^12) + 0.5) / 10^12, so it is never 0 and never 1. Seed 0 gives z = 16294208416658607535 first
        of: what is taken from each sample (default mean)
        confidence: how much of all runs lies in the range, in percent, above 0 and below 100 (default 95)
        """
    @overload
    def bootstrap(
        self,
        values: Numbers,
        runs: Union[int, str],
        seed: Union[int, str],
        *,
        of: Optional[Literal["mean", "median"]] = ...,
        confidence: Optional[Number] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def goal_seek(
        self,
        formula: str,
        goal: Number,
        find: str,
        low: Number,
        high: Number,
        *,
        others: Optional[Rows] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which input makes the result what I want (goal seek)?

        Gives the number for the name that is looked for, right to about 15 places. The result must go through the goal exactly once between low and high: the stretch is looked at in 200 equal steps, and the place is then found by halving. When the goal is reached at several places, or at none, it says so. A formula that only touches the goal, as (a - 3)^2 touches 0, does not go through it and is refused; at low and high themselves it is enough to reach the goal. Where the formula is very flat at the goal, as (a - 3)^5 + 1 is at 1, fewer places are right.

        formula: a formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0, and a power that falls below 10^-28 is 0
        goal: what the formula shall give
        find: the name in the formula that is looked for
        low: the lowest number that it can have
        high: the highest number that it can have
        others: the other names in the formula and their numbers
        """
    @overload
    def goal_seek(
        self,
        formula: str,
        goal: Number,
        find: str,
        low: Number,
        high: Number,
        *,
        others: Optional[Rows] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def interpolate(
        self,
        x: Numbers,
        y: Numbers,
        at: Number,
        *,
        rule: Optional[Literal["line", "log"]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the value between two known points (interpolation)?

        Gives the value at this place. Only the two known points on both sides of it count, and a known point gives its own value. Outside of the known points it says no.

        x: the places that are known, in any order, none twice
        y: the value at each of these places
        at: the place between them
        rule: how it goes from one point to the next (default line)
        """
    @overload
    def interpolate(
        self,
        x: Numbers,
        y: Numbers,
        at: Number,
        *,
        rule: Optional[Literal["line", "log"]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def series_sum(
        self,
        first: Number,
        rule: Literal["add", "multiply"],
        by: Number,
        *,
        count: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What do numbers add up to that follow a rule (arithmetic or geometric series)?

        Gives the sum. The working also has the "last number".

        first: the first number
        rule: how the next number is made
        by: what is added, or what it is multiplied with: 1.05 for 5% more each time
        count: how many numbers, from 1 to 1000000; left out, they go on without end, which has a sum only for multiply with by between -1 and 1: first / (1 - by)
        """
    @overload
    def series_sum(
        self,
        first: Number,
        rule: Literal["add", "multiply"],
        by: Number,
        *,
        count: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def solve_equations(
        self,
        matrix: str,
        right: Numbers,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """Which numbers fit several equations at once?

        Gives no single value; the table "Solution" with the columns unknown (1, 2, ...) and value. Equations that have no solution or more than one are refused.

        matrix: a row for each equation, with the number in front of each unknown: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3
        right: the right side of each equation
        """
    @overload
    def solve_equations(
        self,
        matrix: str,
        right: Numbers,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def matrix_product(
        self,
        a: str,
        b: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """What is the product of two matrices?

        Gives no single value; the table "Product" with the columns row, 1, 2, ....

        a: the first matrix, 20 rows and 20 columns at most: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3
        b: the second matrix, with as many rows as the first one has columns: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3
        """
    @overload
    def matrix_product(
        self,
        a: str,
        b: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def matrix_inverse(
        self,
        matrix: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """What is the inverse of a matrix?

        Gives no single value; the table "Inverse" with the columns row, 1, 2, ..., and the "determinant" in the working, or a note when it needs more than 28 digits. A matrix with a determinant of 0 is refused.

        matrix: as many rows as columns, 20 at most: blanks between the numbers of a row, and ; between the rows, such as 2 1;1 3
        """
    @overload
    def matrix_inverse(
        self,
        matrix: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def split_rounded(
        self,
        amount: Number,
        weights: Numbers,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """How do I split an amount so that the rounded parts add up to it?

        Gives no single value; the table "Parts" with the columns part (1, 2, ...), exact and rounded, and a row total. Each part is cut off to its places, towards 0. What is left over goes out one smallest unit at a time, to the parts that lost most by the cut (largest remainder), and with equal losses to the one that stands first. An amount below 0 is split as the amount above 0, with a minus.

        amount: the amount, with no more decimals than `places`
        weights: what each part is counted by: amounts, percents, or 1 1 1 for equal parts; none below 0 and not all 0; 1000 at most
        places: the number of decimals of each part, from 0 to 10 (default 2)
        """
    @overload
    def split_rounded(
        self,
        amount: Number,
        weights: Numbers,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def share_in_ratio(
        self,
        amount: Number,
        ratio: str,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Any:
        """How do I share out an amount in a ratio such as 3:2:1?

        Gives no single value; the table "Parts" with the columns part (1, 2, ...), exact and rounded, and a row total. The rounded parts add up to the amount exactly: see split_rounded, whose rule this is.

        amount: the amount, with no more decimals than `places`
        ratio: the ratio with : between its numbers, such as 3:2:1 or 1.5:1
        places: the number of decimals of each part, from 0 to 10 (default 2)
        """
    @overload
    def share_in_ratio(
        self,
        amount: Number,
        ratio: str,
        *,
        places: Optional[Union[int, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def amount_in_words(
        self,
        amount: Number,
        system: Literal["indian", "international"],
        currency: str,
        *,
        small: Optional[str] = ...,
        places: Optional[Union[int, str]] = ...,
        and_: Optional[Union[bool, str]] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> str:
        """How is this amount written in words?

        Gives the words, such as One lakh twenty-three thousand four hundred fifty-six rupees and seventy-eight paise. The first letter is a capital one, all others are small. An amount below 0 begins with Minus. Without a small part only the large unit is named; when there is only a small part, only that one is named; 0 is zero of the large unit.

        amount: the amount, below 10^18 and with no more decimals than `places`
        system: how large numbers are named
        currency: the name of the currency, for one and for many with / between them, such as rupee/rupees; a single name is used for both
        small: the name of its small unit in the same way, such as paisa/paise; needed when the amount has a small part
        places: how many decimals the small unit has: 2 for paise and cents, 3 for fils, 0 for none (default 2)
        and_: British style, with and before the last two digits of every three: one hundred and five, two thousand and five (default no)
        """
    @overload
    def amount_in_words(
        self,
        amount: Number,
        system: Literal["indian", "international"],
        currency: str,
        *,
        small: Optional[str] = ...,
        places: Optional[Union[int, str]] = ...,
        and_: Optional[Union[bool, str]] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> TextResult: ...

    @overload
    def number(
        self,
        text: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What number is this text, as people write it?

        Gives the number without separators.

        text: a number such as 10,00,000 or 1,000,000 or -12.5; wrong groups are refused
        """
    @overload
    def number(
        self,
        text: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def amount(
        self,
        x: Number,
        code: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> str:
        """How is an amount of money written in its currency?

        Gives the amount as text.

        x: the amount; it may not have more decimals than the currency
        code: the three letters of the currency, such as INR, USD, JPY or KWD
        """
    @overload
    def amount(
        self,
        x: Number,
        code: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> TextResult: ...

    @overload
    def rounded_amount(
        self,
        x: Number,
        code: str,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> str:
        """How is an amount written after rounding it to the decimals of its currency?

        Gives the amount as text.

        x: the amount
        code: the three letters of the currency, such as INR, USD, JPY or KWD
        """
    @overload
    def rounded_amount(
        self,
        x: Number,
        code: str,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> TextResult: ...

    @overload
    def exp(
        self,
        x: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is e to this power?

        Gives e to the power of x.

        x: the power
        """
    @overload
    def exp(
        self,
        x: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def ln(
        self,
        x: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What is the natural logarithm?

        Gives the natural logarithm of x.

        x: a number above 0
        """
    @overload
    def ln(
        self,
        x: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def normal(
        self,
        x: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which part of the normal distribution lies below this number?

        Gives a part from 0 to 1.

        x: the number of standard deviations from the average
        """
    @overload
    def normal(
        self,
        x: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def percent_of_total(
        self,
        amount: Number,
        total: Number,
        *,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """Which part of a total is an amount, in percent?

        Gives the part in percent: amount / total x 100, up to 15 decimals.

        amount: the part; it can be larger than the total
        total: the whole, not 0
        """
    @overload
    def percent_of_total(
        self,
        amount: Number,
        total: Number,
        *,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

    @overload
    def margin_markup(
        self,
        *,
        price: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        margin_percent: Optional[Number] = ...,
        markup_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Optional[Literal["answer"]] = ...,
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Decimal:
        """What are the price, the cost, the margin and the markup, when two of them are known?

        Gives the price when it is not given, otherwise the cost when it is not given, otherwise the margin in percent. The working has all four. margin = (price - cost) / price x 100, and markup = (price - cost) / cost x 100. A price or a cost that is worked out is rounded, and the percentages are not: they come from the numbers before the rounding.

        price: what it is sold for, above 0
        cost: what it costs, above 0
        margin_percent: the profit in percent of the price, below 100
        markup_percent: the profit in percent of the cost, above -100
        round: how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none (default 2)
        """
    @overload
    def margin_markup(
        self,
        *,
        price: Optional[Number] = ...,
        cost: Optional[Number] = ...,
        margin_percent: Optional[Number] = ...,
        markup_percent: Optional[Number] = ...,
        round: Optional[str] = ...,
        show: Literal["steps", "full"],
        style: Optional[Style] = ...,
        link: Link = ...,
    ) -> Result: ...

finance: _Finance
