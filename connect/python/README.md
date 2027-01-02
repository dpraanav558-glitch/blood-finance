# blood-finance

Finance that shows its work. Loans, interest, returns, bonds, leases, saving,
risk, company numbers, valuation, startups, Indian tax and sums that must add up:
170 functions. Every answer comes with its working, line by line, in exact
decimals.

Nothing is sent anywhere. The calculations run on your computer.

## Install

```sh
pip install blood-finance
```

Until it is on PyPI, install it from the web page:

```sh
pip install https://blood-finance.pranavdhabale.workers.dev/get/blood_finance-1.1.0-py3-none-any.whl
```

It needs Python 3.9 or newer. It runs on Linux, Mac and Windows. The only other
package it needs is `wasmtime`, which pip installs by itself.

## First steps

```python
from blood_finance import finance

loan = finance.emi(loan="10,00,000", percent=9, months=12)
print(loan.value)
print(loan)
```

```text
87451.48
EMI for a loan of 10,00,000 at 9% a year, 12 months

  rate per month   9 / 1,200                                                  = 0.0075
  growth           (1 + 0.0075)^12                                            = 1.093806897671
  EMI              10,00,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1) = 87,451.4768
  rounded          to 2 places, half up                                       = 87,451.48
```

A result prints as its working. In a notebook it shows the same way.

| Part | What it is |
|---|---|
| `.value` | the one number, as a `Decimal`. `None` when there is no single one. A few functions answer in words, and then it is a `str` |
| `.text` | what a person reads: the table or the working |
| `.steps` | the working, when `.text` is a table |
| `.answer` | all the parts, as dicts and lists. Numbers in it are strings |

## Finding a function

```python
from blood_finance import catalog

names = [f["name"] for f in catalog()]
print(len(names))
print([f["name"] for f in catalog() if f["group"] == "Startups"][:4])
print(finance.cap_table("Asha=6000000;Ravi=4000000"))
```

```text
170
['cap_table', 'funding_round', 'diluted_share', 'exit_payout']
name       shares  percent
Asha    60,00,000    60.00
Ravi    40,00,000    40.00

 all  1,00,00,000   100.00
```

`help(finance.emi)` shows the inputs of a function, their choices and an example.

## What you can put in

Numbers may be `int`, `Decimal` or `str` (with separators, such as
`"10,00,000"`). A `float` is taken as Python prints it. Dates may be
`datetime.date` or `"2026-06-01"`. A percent is the number of percent: `9` is 9%.

```python
from datetime import date

returns = finance.xirr([(date(2026, 4, 10), -50000), (date(2027, 4, 10), 60000)])
print(returns.value)

print(finance.irr("-1000 400 400 400", style="international").value)
print(finance.emi(1000000, 9, 12, round="0 up").value)
```

```text
20
9.701025740327293
87452
```

The values without names are the required inputs, in order. Give the others by
name. `from` is a word of Python, so that input is written `from_`.

You can also call a function by its name:

```python
from blood_finance import calculate

print(calculate("emi", [1000000, 9, 12]).value)
print(calculate("emi", {"loan": "10,00,000", "percent": 9, "months": 12}).value)
```

```text
87451.48
87451.48
```

## When something is wrong

A refusal raises `FinanceError`, which is a `ValueError`. It says why, and
`.input` names the input at fault when there is one.

```python
from blood_finance import FinanceError

try:
    finance.emi(loan=1000000, percent=9)
except FinanceError as trouble:
    print(trouble)
    print(trouble.input)
```

```text
months is missing: the number of monthly payments
months
```

## On the command line

```sh
blood-finance emi 1000000 9 12 --value
```

```text
87451.48
```

`blood-finance` alone shows examples. `blood-finance list loan` finds functions.
`blood-finance help emi` shows the inputs. `python -m blood_finance` does the same.

## For an assistant that speaks MCP

`blood-finance mcp` is a local MCP server over standard input and output. In the
settings of your assistant, add a server with the command `blood-finance` and
the argument `mcp`. Many use this form:

```json
{"mcpServers": {"blood-finance": {"command": "blood-finance", "args": ["mcp"]}}}
```

## Speed

The first calculation on a computer takes one to two seconds, because the core
is prepared for the processor. The prepared copy is kept in your own cache
folder, and later runs start in well under a second. Set
`BLOOD_FINANCE_CACHE=off` to keep nothing on disk.

The prepared copy is machine code. It is only loaded from a folder that nobody
else can write to.

## Good to know

This is a calculator and not advice. Check what matters before you rely on it.
Apache 2.0 licence. Made by Pranav Dhabale.
