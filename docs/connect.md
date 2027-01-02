# Connecting to blood-finance

Blood-finance works out money questions in decimals and shows each line of the working. This guide says how to use it from outside the Blood language. Every way in calls the same code, so the numbers are the same.

Nothing you give it is stored, logged or sent anywhere.

## The command line

### Make the command

You need the Blood toolchain, version 0.0.30. In the main folder of this library, type:

```sh
blood build tool.main --release -o blood-finance
```

You get one file, `blood-finance`, of about 3 MB. On Windows write `-o blood-finance.exe`.

This was tried on Linux only. It was not built or run on macOS or on Windows. The examples below leave out the folder: put the file in a folder that your system searches for commands, or type `./blood-finance`.

### Ask a question

```console
$ blood-finance emi 1000000 9 12
EMI for a loan of 10,00,000 at 9% a year, 12 months

  rate per month   9 / 1,200                                                  = 0.0075
  growth           (1 + 0.0075)^12                                            = 1.093806897671
  EMI              10,00,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1) = 87,451.4768
  rounded          to 2 places, half up                                       = 87,451.48
```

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
```

Numbers are grouped as 10,00,000. For 1,000,000 add `--style international`.

```console
$ blood-finance irr "-1000 400 400 400" --style international
Rate of return of 4 amounts, one period apart

  changes of sign   from money out to money in, or back, over 3 periods    = 1
                    with one there is exactly one rate above -100%
  rate              the amounts are worth 0 together                       = 9.70102574%
  check             -1,000 + 400/1.09701^1 + 400/1.09701^2 + 400/1.09701^3 = 0.00

  Answer: 9.70102574%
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

In PowerShell, put quotes around a word that starts with `@`. This was not tried.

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

Use the command from the section above. Many assistants take a setting of this shape. Write the full path of the file. Where the setting is kept differs: see the help of your assistant.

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

The messages were tried by hand and by the tests, on Linux. No real assistant was connected to it.

## JavaScript

## Web API

## Python

## Excel

## Google Sheets

## C and other languages
