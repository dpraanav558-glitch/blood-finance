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

        percent: the return of the whole time, in percent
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

        Gives the one that is left out. Money that you get is above 0 and money that you pay is below 0, so with g = 1 + percent_period / 100 this is 0: value_now x g^count + payment x (g^count - 1) / (g - 1) + value_later; with when=beginning the part with the payment is multiplied by g once more, and at a rate of 0 it is payment x count. A rate is in percent for one period, and there is no value when several rates fit or none does. A number of periods can have a part, such as 22.57. Rates and numbers of periods have up to 15 decimals and are not rounded with round.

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

        Gives the rate in percent for one period, up to 15 decimals; no value when several rates fit or none does. The working also has the rate for a year in two ways: the rate of a period times the number of periods in a year, and with interest on interest.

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

        Gives the date. The first day itself never counts, so 1 is the next working day after it. With 0 it is the first day itself, whatever day that is.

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

        Gives the date. A date that is a working day stays as it is.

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

        Gives the date. The first day does not count, so 1 day after 31 January is 1 February.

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

        Gives the first day of the financial year, as a date. The working has its last day, its number of days, and which quarter, month and day of the year it is. A month of the year begins on the day of the month on which the year begins.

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

        Gives the date of the next coupon after the day settle (COUPNCD), or with which=last the one on or before it (COUPPCD). The text has both, and all that are still to come.

        settle: the day on which the bond is bought; it must be before the maturity
        maturity: the day on which the bond is paid back; all coupon dates are counted back from it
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

        Gives the number of days that which asks for. gone: from the last coupon to the day settle (COUPDAYBS). whole: the whole coupon period (COUPDAYS). left: from the day settle to the next coupon (COUPDAYSNC). With the three rules of 30-day months left is never below 0. The working has all three.

        settle: the day on which the bond is bought; it must be before the maturity
        maturity: the day on which the bond is paid back; all coupon dates are counted back from it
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
        maturity: the day on which the bond is paid back; all coupon dates are counted back from it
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

        Gives the income of the year after the losses. Together the losses take away most_percent of the income at most, and that limit is rounded. A loss counts up to and including its last year: one whose last year is before this year is lost and not used. What is left is carried to the next year, unless this year is the last one; then it is lost too. The table has each loss.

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

        Gives the tax to pay: the larger one of the normal tax and profit x percent / 100; the second one is rounded. The working also says how much more than the normal tax it is, which many laws give back as a credit in later years.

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

        Gives the tax that is held back, rounded, and never more than the payment. Nothing is held back as long as the sum is not above the limit; at exactly the limit nothing is held back either. The sum is the payment, or with by=year the payments of the year so far and this one. Above the limit: on=all takes the percentage of the whole sum less held_before, on=this that of this payment only, and on=above that of the part of the sum above the limit less held_before. Never below 0. The working also has what is paid out.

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

        Gives the credit, rounded: the smaller one of the tax paid abroad and the tax at home on that income, which is tax x foreign_income / income. The working also has the tax that is left to pay at home and the foreign tax that gives no credit.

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

        Gives no single value; the table of the years. Each year is cost x percentage / 100, rounded. When the percentages add up to 100, the last year takes what is left, so that nothing of the cost stays.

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

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.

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

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.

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

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.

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

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.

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

        Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution.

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

        Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution.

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

        Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution.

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

        Gives the chance in percent, with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution.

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

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.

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

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.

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

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.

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

        Gives the chance in percent, for density the height of the curve, for value the number; each with 15 decimals, or with 15 digits that count when it is small. The working also has the lines mean and variance of the distribution, or says that there are none.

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

        Gives the expected value when every end has a value, and otherwise no single value. The table has the chance of every end in percent: all chances on its way multiplied.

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

        Gives the number of ways, exact; the order counts, so first A and then B is another way than first B and then A.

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

        Gives the number of ways, exact; the order does not count.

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
        margin: how far the answer may be off on each side: in the unit of the number for an average, and in percentage points for a share, such as 5
        deviation: only for a mean: the standard deviation of the number
        share: only for a share: what the share is likely to be, in percent; 50 is the careful choice, because it gives the largest sample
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
        deviation: instead of the values: their standard deviation, divided by n - 1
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
        deviation: instead of the values: their standard deviation, divided by n - 1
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

        Gives how many outliers there are. The working has both limits, and a line "outlier" for each one, in the order of the list. A number that lies exactly on a limit is no outlier.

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

        Gives the slope of the line y = intercept + slope x x, by least squares. The working has "slope", "intercept" and "R2" (the part of the movement of y that the line explains, from 0 to 1; 0 when y never changes). With 3 points or more it also has "standard error" (of the line: the root of the squared distances of the points from it, divided by n - 2), "standard error of the slope", "standard error of the intercept", and when the points do not all lie on the line, "t of the slope", "t of the intercept" (each number divided by its standard error), "p of the slope" and "p of the intercept" (the chance, as a number from 0 to 1, that a t with n - 2 degrees of freedom is at least as far from 0 on either side).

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

        Gives F: the mean square between groups (or of the line) divided by the mean square within groups (or of the rest). The table "ANOVA" has the rows "between groups", "within groups" and "total", or "line", "rest" and "total", with sum of squares, degrees of freedom, mean square, F and p (the chance that an F is at least this large when there is no difference). The working also has "R2", the first sum of squares divided by the total.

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

        Gives the forecast, the y of the straight line at this x. The working has "low" and "high", the two ends of the range: forecast - t x error and forecast + t x error. t is the value of Student's t with n - 2 degrees of freedom that leaves half of (100 - confidence) percent on each side. error is s x (1 + 1/n + (at - average of x)^2 / sum of squares of x)^(1/2) for one new y, and the same without the first 1 for the average; s is the standard error of the line.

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

        Gives b, the number that says how the curve bends. The working also has "a", "b" and "R2", and "y at ..." when `at` is given. The curve is a straight line by least squares through the logarithms, as a trendline in Excel, so R2 is that of the line through the logarithms (and not of the values themselves).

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

        Gives the forecast for the last period that is asked for. The table "Past" has the columns period, value, forecast (made one period before), error (value - forecast), level, trend and season; the table "Forecast" has period and forecast. Nothing is rounded on the way.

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

        Gives no single value; the table "Index" with the columns season, average (of the ratios in percent, or of the values) and index. An index of 110 is a season that lies 10% above the average. All averages are multiplied with one number so that the indices have 100 as their average.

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

        Gives the forecast for the last period that is asked for. The equation is y(t) = constant + b1 x y(t-1) + b2 x y(t-2) + ..., by least squares over all periods that have enough periods before them. Later forecasts are made from earlier ones. The table "Equation" has the rows constant, lag 1, lag 2, ... with the column coefficient, and the table "Forecast" has period and forecast.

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

        Gives no single value; the numbers, one draw for each.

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

        Gives the average result. The table "Results" has the columns measure and value with the rows average, standard deviation (divided by runs - 1), standard error (of the average: standard deviation / runs^(1/2)), lowest, 5%, 10%, 25%, 50%, 75%, 90%, 95% (percentiles with the rule inclusive, see percentile), highest, "chance below 0" and "chance below the limit" (in percent of all runs; a result of exactly 0 or of the limit is not below). The table "Groups" shares the stretch from the lowest to the highest result into groups of equal width, with group (1, 2, ...), from, to, count and percent; the lower edge belongs to a group, and the highest result to the last one. The order of the draws: run after run, and in each run one draw u for every input that is not fixed, in the order of the inputs, also for an input that the formula does not use.

        formula: a formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0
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

        Gives the number for the name that is looked for, right to about 15 places. The result must go through the goal exactly once between low and high: the stretch is looked at in 200 equal steps, and the place is then found by halving. When the goal is reached at several places, or at none, it says so.

        formula: a formula with names and numbers, such as price x units - rent. It has + - x (or *) / ^ and brackets. ^ comes first, then x and /, then + and -, each from left to right; a minus in front counts after ^, so -2^2 is -4, and a ^ b ^ c needs brackets. A name begins with a letter and has letters, digits and _; x alone is always the sign. Numbers have no commas. A power with a whole number from -1000 to 1000 is multiplied out; for any other one the number below must be above 0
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

        Gives no single value; the table "Inverse" with the columns row, 1, 2, ..., and the "determinant" in the working. A matrix with a determinant of 0 is refused.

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
