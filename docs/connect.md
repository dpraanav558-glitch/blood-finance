# Connecting to blood-finance

Blood-finance works out money questions in decimals and shows each line of the working. This guide says how to use it from outside the Blood language. Every way in calls the same code, so the numbers are the same.

| You use | The way in | Your numbers |
|---|---|---|
| Nothing yet, or a phone | [the page](https://blood-finance.pranavdhabale.workers.dev) | stay on your device |
| A terminal on Linux, Mac or Windows | [the command line](#the-command-line) | stay on your computer |
| An assistant that speaks MCP | [MCP](#mcp) | stay on your computer, or go to the web API |
| JavaScript, Node, a web page | [JavaScript](#javascript) | stay on your computer |
| Python, a notebook | [Python](#python) | stay on your computer |
| Excel | [Excel](#excel) | stay on your computer |
| Google Sheets | [Google Sheets](#google-sheets) | go to the web API |
| Zapier, Make, n8n, Postman, or any program that can open a web address | [Web API](#web-api) | go to the web API |
| Your own website, WordPress, Notion | [A calculator on your website](#a-calculator-on-your-website) | stay on the visitor's device |
| C, Go, Rust, Java and all others | [C and other languages](#c-and-other-languages) | stay on your computer |

The web API stores nothing and logs nothing.

## The command line

### Get the command

Take the way that suits you. The command is the same.

- **With Node:** `npx https://blood-finance.pranavdhabale.workers.dev/get/blood-finance.tgz emi 1000000 9 12`, or install it with `npm install -g` and that address.
- **With Python:** `pip install https://blood-finance.pranavdhabale.workers.dev/get/blood_finance-1.1.0-py3-none-any.whl`.
- **As one file without anything else:** from the [releases on GitHub](https://github.com/dpraanav558-glitch/blood-finance/releases), for Linux, Mac (both kinds) and Windows, from version 1.1 on. Until that release is there, take one of the other ways.
- **From the source,** with [Blood](https://github.com/anomalyco/blood) 0.0.30, in the main folder of this library: `blood build tool.main --release -o blood-finance`.

GitHub builds the file for each system and tries it there. The files are not signed. So a Mac or Windows can warn you when you start it for the first time.

The examples below leave out the folder: put the file in a folder that your system searches for commands, or type `./blood-finance`.

### Ask a question

```console
$ blood-finance emi 1000000 9 12
EMI for a loan of 10,00,000 at 9% a year, 12 months

  rate per month   9 / 1,200                                                  = 0.0075
  growth           (1 + 0.0075)^12                                            = 1.093806897671
  EMI              10,00,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1) = 87,451.4768
  rounded          to 2 places, half up                                       = 87,451.48

  https://blood-finance.pranavdhabale.workers.dev/see#emi?loan=1000000&percent=9&months=12
```

The last line is a link that opens this working on a page. The numbers stand behind `#`, and a browser sends that part to nobody. `--link no` leaves it out.

The words after the name are its inputs, in order. You can also give them by name, in any order. `--value` prints the one number and nothing else.

```console
$ blood-finance emi --loan 10,00,000 --percent 9 --months 240 --value
8997.26
```

A list, or a table, is one word. Put quotes around it.

```console
$ blood-finance cap_table "Asha=6000000;Ravi=4000000"
name       shares  percent
Asha    60,00,000    60.00
Ravi    40,00,000    40.00

 all  1,00,00,000   100.00

Cap table of 2 owners

  all shares   60,00,000 + 40,00,000         = 1,00,00,000
  Asha         60,00,000 / 1,00,00,000 x 100 = 60%
  Ravi         40,00,000 / 1,00,00,000 x 100 = 40%

  https://blood-finance.pranavdhabale.workers.dev/see#cap_table?holders=Asha%3D6000000%3BRavi%3D4000000
```

Numbers are grouped as 10,00,000. For 1,000,000 add `--style international`. There are also `european` (1.000.000,50), `spaced` (1 000 000,50), `swiss` (1'000'000.50) and `plain`. You always type an input with a point for its decimals.

```console
$ blood-finance irr "-1000 400 400 400" --style international
Rate of return of 4 amounts, one period apart

  changes of sign   from money out to money in, or back, over 3 periods    = 1
                    with one there is exactly one rate above -100%
  rate              the amounts are worth 0 together                       = 9.70102574%
  check             -1,000 + 400/1.09701^1 + 400/1.09701^2 + 400/1.09701^3 = 0.00

  Answer: 9.70102574%

  https://blood-finance.pranavdhabale.workers.dev/see#irr?flows=-1000%20400%20400%20400&style=international
```

### Find a function

`list` shows every function by group. Add words to see only those that fit.

```console
$ blood-finance list gst
GST
  gst                          What is the GST on an amount without tax?
  gst_inside                   How much GST is inside a price that already has it?
  gst_bill                     What does a bill come to with GST?
```

`help` shows what one function takes.

```console
$ blood-finance help emi
emi: What do I pay every month?
Loans. It gives the payment each month.

Inputs
  loan  (a number; required)
      the amount borrowed
  percent  (a percentage; required)
      the interest rate in percent a year, such as 9
  months  (a whole number; required)
      the number of monthly payments
  round  (a way to round; default 2)
      how money is rounded: the number of decimals, and how: 2 (half up), 0 up, 2 down, 2 half even, 2 half down, or none

Example
  blood-finance emi 1000000 9 12
  gives 87451.48
```

### When it cannot answer

It says why, in words. The command then ends with code 1 when a value is not accepted, and with code 2 when the command itself is wrong.

```console
$ blood-finance emi abc 9 12
blood-finance: loan: "abc" is not a number that I can read
$ echo $?
1
$ blood-finance emii 1000000 9 12
blood-finance: there is no "emii"; did you mean emi?
$ echo $?
2
$ blood-finance emi 1000000 9
blood-finance: months is missing: the number of monthly payments
  see: blood-finance help emi
$ echo $?
2
```

### Read an input from a file

Write `@` and the name of the file. `@-` reads what is piped in.

```console
$ echo 1000000 > loan.txt
$ blood-finance emi @loan.txt 9 12 --value
87451.48
$ echo 1000000 | blood-finance emi @- 9 12 --value
87451.48
```

The functions that check a report take file names without `@`, for example `blood-finance check_report report.xml links.xml`.

In PowerShell, put quotes around a word that starts with `@`.

### What each input takes

| Kind | What to write |
| --- | --- |
| a number | `1000000` or `10,00,000`, and `-` for money paid out |
| a whole number | `12` |
| a percentage | `9` or `9%` |
| a date | `2026-06-01` |
| yes or no | `yes` or `no` |
| a word of a choice | one of the words that `help` shows |
| numbers | `"-1000 400 400 400"` |
| amounts on dates | `"2026-04-10=-50000 2027-04-10=60000"` |
| rows | `"Asha=6000000;Ravi=4000000"`, with `;` between rows and `=` between cells |
| a way to round | `2`, `"0 up"`, `"2 down"`, `"2 half even"`, `"2 half down"` or `none` |

An input that people do not agree about has no default. You must say which you mean.

## MCP

MCP is a way for an assistant to use a program. With it, an assistant that speaks MCP can ask blood-finance and show you the working, and need not do the sum itself.

### Set it up

**With a web address.** If your assistant asks for the address of a connector or a remote server, give it this one:

```text
https://blood-finance.pranavdhabale.workers.dev/mcp
```

It needs no account and no key. What the assistant sends goes to the web API.

**On your own computer.** Use the command from the section above. Many assistants take a setting of this shape. Write the full path of the file. Where the setting is kept differs: see the help of your assistant.

```json
{
  "mcpServers": {
    "blood-finance": {
      "command": "/full/path/to/blood-finance",
      "args": ["mcp"]
    }
  }
}
```

### What the assistant gets

Three tools. All of them only read.

| Tool | What it does |
| --- | --- |
| `finance_find` | finds a function from a few words |
| `finance_help` | shows what one function takes |
| `finance_calculate` | works it out and gives the working |

The assistant chooses the inputs, so read the working: its first line says what was worked out. If a function refuses, the reply is marked as an error and says what to change.

### Try it by hand

You do not need an assistant to see it work. `blood-finance mcp` reads one message on each line and writes one reply on each line. In these examples `>` is what goes in and `<` is what comes back. Do not type those two signs. A reply that ends with `...` is longer than shown.

```mcp
> {"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"try","version":"1"}}}
< {"jsonrpc":"2.0","result":{"protocolVersion":"2025-11-25","capabilities":{"tools":{}},"serverInfo":{"name":"blood-finance","version":"1.1.0"}},"id":1}
> {"jsonrpc":"2.0","method":"notifications/initialized"}
> {"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"finance_calculate","arguments":{"function":"emi","inputs":{"loan":"10,00,000","percent":"9","months":"12"}}}}
< {"jsonrpc":"2.0","result":{"content":[{"type":"text","text":"EMI for a loan of 10,00,000 at 9% a year, 12 months\n\n  rate per month   9 / 1,200 ...
> {"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"finance_calculate","arguments":{"function":"emi","inputs":{"loan":"10,00,000"}}}}
< {"jsonrpc":"2.0","result":{"content":[{"type":"text","text":"emi cannot be worked out: percent is missing: the interest rate in percent a year, such as 9. Change the input \"percent\"; finance_help shows what it takes."}],"isError":true},"id":3}
```

The tests connect the official MCP client, over the command and over the web. No real assistant was connected to it.

## JavaScript

```js
import { finance } from "blood-finance";
const emi = await finance.emi({ loan: "10,00,000", percent: 9, months: 12 }); // "87451.48"
```

For Node, Deno, Bun and the browser, with types, and without any other package. [How to install and use it](../connect/npm/README.md)

## Python

```python
from blood_finance import finance
finance.emi(loan="10,00,000", percent=9, months=12)  # Decimal("87451.48")
```

For Python 3.9 and newer, also in a notebook. [How to install and use it](../connect/python/README.md)

## Excel

`=FINANCE.EMI(1000000, 9, 12)` gives the answer, `=FINANCE.STEPS("emi", 1000000, 9, 12)` the working, and `=FINANCE.LINK(...)` a link to it. It is an add-in that works out everything inside Excel. It was not tried in Excel itself yet. [How to add it](../connect/excel/README.md)

## Google Sheets

`=FINANCE("emi", 1000000, 9, 12)` gives the answer, `=FINANCE_STEPS(...)` the working, and `=FINANCE_LINK(...)` a link to it. It asks the web API, so the numbers leave your sheet. It was not tried in Google Sheets itself yet. [How to add it](../connect/sheets/README.md)

## Web API

```sh
curl "https://blood-finance.pranavdhabale.workers.dev/api/emi?loan=1000000&percent=9&months=12&as=text"
```

Every function has an address, without an account. [`/openapi.json`](https://blood-finance.pranavdhabale.workers.dev/openapi.json) describes all of them for tools that can import it. [Everything about it](../connect/web/README.md)

## A calculator on your website

One question of the page, in a frame, with your own numbers to start with:

```html
<iframe src="https://blood-finance.pranavdhabale.workers.dev/#loan?only&amount=50,00,000&rate=8.5&months=240"
        title="Loan calculator" width="100%" height="900" style="border:0"></iframe>
```

- `loan` is the question. The others are `late`, `lease`, `save`, `goal`, `last`, `return`, `bond`, `risk`, `rebalance`, `option`, `company`, `worth`, `report`, `sum`, `round`, `sale`, `cash`, `customer`, `tax`, `gst`, `ppf` and `epf`.
- `only` shows this question alone. Without it, the address is a link to the whole page with your numbers filled in.
- After it stand the numbers. Their names are the ends of the names of the fields, such as `amount` for `loan-amount` in [`page/index.html`](../page/index.html).

Everything after the `#` stays in the browser and is not sent to the server. WordPress, Notion, Wix and many others take such a frame as an "embed" or as HTML.

## C and other languages

JSON goes in and JSON comes out, through a shared library or through [the WebAssembly file](https://blood-finance.pranavdhabale.workers.dev/get/finance.wasm), which needs nothing from its host. There are examples in C and Go. [The protocol in ten lines](../connect/c/README.md)
