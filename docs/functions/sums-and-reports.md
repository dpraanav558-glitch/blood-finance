# Sums and reports

<!-- Made by docs/make/functions.mjs from the descriptions in tool/functions/. Change those, and not this. -->

[All functions](README.md)

## adds_up

**Do these numbers give this total, or is it more than rounding?** It gives the total less the sum of the parts.

| Input | |
|---|---|
| `parts` | The numbers that are added; one that is taken away is below 0 |
| `total` | The total as it is stated |
| `unit` | What all of them are rounded to: 1000 for thousands, 1 for whole numbers, 0 when exact. Left out: `0` |

```sh
blood-finance adds_up --parts '1250 3400 980' --total 4650 --unit 0
```

```
does not add up: the difference is -980

  sum of the parts    3 numbers                      = 5,630
  stated total        the total                      = 4,650
  difference          4,650 - 5,630                  = -980
  rounding can make   nothing, the numbers are exact = 0

  What could be the reason (ideas, not findings):
  - part 3 (980) is counted, but the total could be without it
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#adds_up?parts=1250%203400%20980&total=4650&unit=0)

## adds_up_named

**Do these named parts give this total, or is it more than rounding?** It gives the total less the sum of the parts.

| Input | |
|---|---|
| `parts` | The parts of the sum; a part that is taken away is below 0 |
| in each row: `name` | What the number is |
| in each row: `value` | The number |
| in each row: `unit` | What it is rounded to: 1000 for thousands, 1 for whole numbers, 0 when exact. Left out: `0` |
| `total` | The total as it is stated |
| `total_unit` | What the total is rounded to, and 0 when it is exact. Left out: `0` |
| `total_name` | What the total is called. Left out: `total` |

```sh
blood-finance adds_up_named --parts 'Cash=120=1;Stock=80=1' --total 201 --total_unit 1
```

```
consistent: the difference of 1 is not more than rounding can make

  sum of the parts    2 numbers                                              = 200
  stated total        total                                                  = 201
  difference          201 - 200                                              = 1
  rounding can make   half of what each number is rounded to, with the total = 1.5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#adds_up_named?parts=Cash%3D120%3D1%3BStock%3D80%3D1&total=201&total_unit=1)

## check_report

**Do the sums of a company report in XBRL add up?** It gives no single value.

| Input | |
|---|---|
| `report` | The report: the text of its XML file |
| `links` | Its calculation links: the text of that XML file |

```
1 sum checked: 1 adds up, 0 differ by rounding only, 0 do not add up.
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#check_report?report=%3Cxbrl%20xmlns%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Finstance%22%20xmlns%3Aiso%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Fiso4217%22%20xmlns%3Aa%3D%22http%3A%2F%2Fexample.com%2Fa%22%3E%3Ccontext%20id%3D%22c%22%3E%3Centity%3E%3Cidentifier%20scheme%3D%22x%22%3E1%3C%2Fidentifier%3E%3C%2Fentity%3E%3Cperiod%3E%3Cinstant%3E2025-03-31%3C%2Finstant%3E%3C%2Fperiod%3E%3C%2Fcontext%3E%3Cunit%20id%3D%22u%22%3E%3Cmeasure%3Eiso%3AINR%3C%2Fmeasure%3E%3C%2Funit%3E%3Ca%3ACash%20contextRef%3D%22c%22%20unitRef%3D%22u%22%20decimals%3D%220%22%3E120%3C%2Fa%3ACash%3E%3Ca%3AStock%20contextRef%3D%22c%22%20unitRef%3D%22u%22%20decimals%3D%220%22%3E80%3C%2Fa%3AStock%3E%3Ca%3AAssets%20contextRef%3D%22c%22%20unitRef%3D%22u%22%20decimals%3D%220%22%3E200%3C%2Fa%3AAssets%3E%3C%2Fxbrl%3E&links=%3Clinkbase%20xmlns%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Flinkbase%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%3E%3CcalculationLink%20xlink%3Atype%3D%22extended%22%20xlink%3Arole%3D%22http%3A%2F%2Fexample.com%2Frole%2Fbalance%22%3E%3Cloc%20xlink%3Atype%3D%22locator%22%20xlink%3Ahref%3D%22a.xsd%23a_Assets%22%20xlink%3Alabel%3D%22t%22%2F%3E%3Cloc%20xlink%3Atype%3D%22locator%22%20xlink%3Ahref%3D%22a.xsd%23a_Cash%22%20xlink%3Alabel%3D%22c%22%2F%3E%3Cloc%20xlink%3Atype%3D%22locator%22%20xlink%3Ahref%3D%22a.xsd%23a_Stock%22%20xlink%3Alabel%3D%22s%22%2F%3E%3CcalculationArc%20xlink%3Atype%3D%22arc%22%20xlink%3Aarcrole%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Farcrole%2Fsummation-item%22%20xlink%3Afrom%3D%22t%22%20xlink%3Ato%3D%22c%22%20weight%3D%221%22%2F%3E%3CcalculationArc%20xlink%3Atype%3D%22arc%22%20xlink%3Aarcrole%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Farcrole%2Fsummation-item%22%20xlink%3Afrom%3D%22t%22%20xlink%3Ato%3D%22s%22%20weight%3D%221%22%2F%3E%3C%2FcalculationLink%3E%3C%2Flinkbase%3E)

## check_report_own

**Do the sums that I write myself hold in a company report in XBRL?** It gives no single value.

| Input | |
|---|---|
| `report` | The report: the text of its XML file |
| `sums` | The sums, one a line, such as Assets = Liabilities + Equity - Other; lines that begin with # are left out |

```
1 sum checked: 1 adds up, 0 differ by rounding only, 0 do not add up.
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#check_report_own?report=%3Cxbrl%20xmlns%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Finstance%22%20xmlns%3Aiso%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Fiso4217%22%20xmlns%3Aa%3D%22http%3A%2F%2Fexample.com%2Fa%22%3E%3Ccontext%20id%3D%22c%22%3E%3Centity%3E%3Cidentifier%20scheme%3D%22x%22%3E1%3C%2Fidentifier%3E%3C%2Fentity%3E%3Cperiod%3E%3Cinstant%3E2025-03-31%3C%2Finstant%3E%3C%2Fperiod%3E%3C%2Fcontext%3E%3Cunit%20id%3D%22u%22%3E%3Cmeasure%3Eiso%3AINR%3C%2Fmeasure%3E%3C%2Funit%3E%3Ca%3ACash%20contextRef%3D%22c%22%20unitRef%3D%22u%22%20decimals%3D%220%22%3E120%3C%2Fa%3ACash%3E%3Ca%3AStock%20contextRef%3D%22c%22%20unitRef%3D%22u%22%20decimals%3D%220%22%3E80%3C%2Fa%3AStock%3E%3Ca%3AAssets%20contextRef%3D%22c%22%20unitRef%3D%22u%22%20decimals%3D%220%22%3E200%3C%2Fa%3AAssets%3E%3C%2Fxbrl%3E&sums=Assets%20%3D%20Cash%20%2B%20Stock)

## report_sum

**How is one sum of a report worked out?** It gives no single value; the working of that sum.

| Input | |
|---|---|
| `report` | The report: the text of its XML file |
| `links` | Its calculation links: the text of that XML file |
| `number` | Which sum of the report, numbered from 1 as check_report lists them |

```
sum 1: balance: Assets, on 2025-03-31, INR
adds up

  Cash                1 x 120         = 120
  Stock               1 x 80          = 80
  sum of the parts    120 + 80        = 200
  stated total        Assets          = 200
  difference          200 - 200       = 0
  rounding can make   (1 + 1 + 1) / 2 = 1.5
```

[Open this working](https://blood-finance.pranavdhabale.workers.dev/see#report_sum?report=%3Cxbrl%20xmlns%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Finstance%22%20xmlns%3Aiso%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Fiso4217%22%20xmlns%3Aa%3D%22http%3A%2F%2Fexample.com%2Fa%22%3E%3Ccontext%20id%3D%22c%22%3E%3Centity%3E%3Cidentifier%20scheme%3D%22x%22%3E1%3C%2Fidentifier%3E%3C%2Fentity%3E%3Cperiod%3E%3Cinstant%3E2025-03-31%3C%2Finstant%3E%3C%2Fperiod%3E%3C%2Fcontext%3E%3Cunit%20id%3D%22u%22%3E%3Cmeasure%3Eiso%3AINR%3C%2Fmeasure%3E%3C%2Funit%3E%3Ca%3ACash%20contextRef%3D%22c%22%20unitRef%3D%22u%22%20decimals%3D%220%22%3E120%3C%2Fa%3ACash%3E%3Ca%3AStock%20contextRef%3D%22c%22%20unitRef%3D%22u%22%20decimals%3D%220%22%3E80%3C%2Fa%3AStock%3E%3Ca%3AAssets%20contextRef%3D%22c%22%20unitRef%3D%22u%22%20decimals%3D%220%22%3E200%3C%2Fa%3AAssets%3E%3C%2Fxbrl%3E&links=%3Clinkbase%20xmlns%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Flinkbase%22%20xmlns%3Axlink%3D%22http%3A%2F%2Fwww.w3.org%2F1999%2Fxlink%22%3E%3CcalculationLink%20xlink%3Atype%3D%22extended%22%20xlink%3Arole%3D%22http%3A%2F%2Fexample.com%2Frole%2Fbalance%22%3E%3Cloc%20xlink%3Atype%3D%22locator%22%20xlink%3Ahref%3D%22a.xsd%23a_Assets%22%20xlink%3Alabel%3D%22t%22%2F%3E%3Cloc%20xlink%3Atype%3D%22locator%22%20xlink%3Ahref%3D%22a.xsd%23a_Cash%22%20xlink%3Alabel%3D%22c%22%2F%3E%3Cloc%20xlink%3Atype%3D%22locator%22%20xlink%3Ahref%3D%22a.xsd%23a_Stock%22%20xlink%3Alabel%3D%22s%22%2F%3E%3CcalculationArc%20xlink%3Atype%3D%22arc%22%20xlink%3Aarcrole%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Farcrole%2Fsummation-item%22%20xlink%3Afrom%3D%22t%22%20xlink%3Ato%3D%22c%22%20weight%3D%221%22%2F%3E%3CcalculationArc%20xlink%3Atype%3D%22arc%22%20xlink%3Aarcrole%3D%22http%3A%2F%2Fwww.xbrl.org%2F2003%2Farcrole%2Fsummation-item%22%20xlink%3Afrom%3D%22t%22%20xlink%3Ato%3D%22s%22%20weight%3D%221%22%2F%3E%3C%2FcalculationLink%3E%3C%2Flinkbase%3E&number=1)
