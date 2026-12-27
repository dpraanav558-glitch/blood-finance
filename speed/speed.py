"""The three jobs of speed.blood in Python: with exact decimals, and with numpy-financial and ordinary numbers."""
from decimal import Decimal as D, ROUND_HALF_UP, getcontext
from time import perf_counter_ns
import numpy_financial as npf

getcontext().prec = 28
PAISA = D("0.01")


def emi(loan, percent, months):
    rate = percent / 1200
    growth = (1 + rate) ** months
    return (loan * rate * growth / (growth - 1)).quantize(PAISA, ROUND_HALF_UP)


def payments():
    return sum(emi(D(100_000 + i * 37), D("8.5"), 240) for i in range(20_000))


def plans():
    total = D(0)
    for i in range(200):
        owed = D(1_000_000 + i * 1000)
        payment = emi(owed, D("8.5"), 360)
        for month in range(1, 361):
            interest = (owed * D("8.5") / 1200).quantize(PAISA, ROUND_HALF_UP)
            pays = owed + interest if month == 360 or owed + interest <= payment else payment
            owed = owed + interest - pays
            total += interest
    return total


def flows(i):
    return [-100_000] + [11_000 + (i * 7 + k * 131) % 5_000 for k in range(10)]


def rates_float():
    return round(sum(npf.irr(flows(i)) * 100 for i in range(2_000)), 6)


def payments_float():
    return round(sum(round(-npf.pmt(0.085 / 12, 240, 100_000 + i * 37), 2) for i in range(20_000)), 2)


def rates():
    """Halving with exact decimals, as workings does it, but without a proof that the rate is the only one."""
    total = D(0)
    for i in range(2_000):
        low, high, amounts = D(0), D(2), flows(i)
        for _ in range(94):
            v = (low + high) / 2
            worth = D(0)
            for amount in reversed(amounts):
                worth = worth * v + amount
            if worth > 0:
                high = v
            else:
                low = v
        total += (1 / low - 1) * 100
    return total.quantize(D("0.000001"))


def measure(name, who, job):
    best, answer = None, None
    for _ in range(5):
        begin = perf_counter_ns()
        answer = job()
        took = perf_counter_ns() - begin
        best = took if best is None else min(best, took)
    print(f"{name}|{who}|{best // 1000}|{answer}")


measure("20,000 payments", "Python, decimal", payments)
measure("20,000 payments", "Python, numpy-financial (floats)", payments_float)
measure("200 plans of 360 months", "Python, decimal", plans)
measure("2,000 rates of return", "Python, decimal", rates)
measure("2,000 rates of return", "Python, numpy-financial (floats)", rates_float)
