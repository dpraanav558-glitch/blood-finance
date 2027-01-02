# blood-finance for JavaScript

Finance that shows its work: loans, returns, bonds, saving, risk, company numbers, valuation, startups, Indian tax,
and sums that must add up. Every answer comes with its working, line by line.

- It runs on your own computer. Nothing is sent anywhere.
- It counts in exact decimals. Numbers travel as text, so no digit is lost.
- It needs no other package. Node 18 or newer, Deno, Bun or a browser, on Linux, Mac or Windows.

## Install

```
npm install blood-finance
```

If the package is not on npm yet, install it from the web page:

```
npm install https://blood-finance.pranavdhabale.workers.dev/get/blood-finance.tgz
```

## In a program

```js
import { finance, calculate } from "blood-finance";

const emi = await finance.emi({ loan: "10,00,000", percent: 9, months: 12 });
console.log(emi); // prints 87451.48

// The same by name, with the inputs in the order of the catalogue:
console.log(await calculate("emi", [1000000, 9, 12])); // prints 87451.48

// Names from Excel work too:
console.log(await finance.pmt({ loan: 1000000, percent: 9, count: 12 })); // prints 87451.48

const rate = await finance.xirr({ flows: [["2026-04-10", -50000], ["2027-04-10", 60000]] });
console.log(rate); // prints 20
```

You choose how much comes back:

| `show` | What you get |
|---|---|
| `"answer"`, when you say nothing | the number as text. When there is no single number, as for a payment plan, the result as data |
| `"steps"` | `{ value, text, steps, link }`. `text` is what a person reads first: a table or the working. `steps` is the working, when `text` is a table |
| `"full"` | the same with `answer`: every step as data, with its name, formula, value and note. For an app that draws the working itself |

```js
import { finance } from "blood-finance";

const shown = await finance.emi({ loan: 1000000, percent: 9, months: 12 }, { show: "full" });
console.log(shown.answer.steps[0].formula); // prints 9 / 1200
console.log(shown.link); // prints https://blood-finance.pranavdhabale.workers.dev/see#emi?loan=1000000&percent=9&months=12
```

**The link** opens this working on the website. The numbers stand behind `#`, and a browser sends that part to nobody. You never get it with `"answer"`. Turn it off for one call with `{ link: false }`, or for all of them:

```js
import { configure, finance } from "blood-finance";

configure({ link: false });
const quiet = await finance.emi({ loan: 1000000, percent: 9, months: 12 }, { show: "steps" });
console.log(quiet.link); // prints null
```

`link: "https://your-site.com/working"` puts your own page there. `style` says how numbers look in the working: `"indian"` (10,00,000.50, when you say nothing), `"international"` (1,000,000.50), `"european"` (1.000.000,50), `"spaced"` (1 000 000,50), `"swiss"` (1'000'000.50) or `"plain"`. The answer itself is always plain. Both work in a call and in `configure`.

Give large or very exact numbers as text. A JavaScript number cannot hold all of them.

## When it is refused

You get a `FinanceError`. It says why, and which input is at fault.

```js
import { finance, FinanceError } from "blood-finance";

try {
  await finance.emi({ loan: "10,00,000", percent: 9 });
} catch (error) {
  console.log(error instanceof FinanceError); // prints true
  console.log(error.input); // prints months
  console.log(error.message); // prints months is missing: the number of monthly payments
}
```

## Which functions are there?

```js
import { catalog } from "blood-finance";

const all = await catalog();
const emi = all.find((f) => f.name === "emi");
console.log(emi.asks); // prints What do I pay every month?
console.log(emi.inputs.map((input) => input.name).join(" ")); // prints loan percent months round
```

Your editor knows them too. The package has TypeScript types for every function, with the questions as comments.

```ts
import { finance, type Result } from "blood-finance";

const shares: string = await finance.cap_table({ holders: [{ name: "Asha", shares: "6000000" }] });
const all: Result = await finance.cap_table({ holders: [{ name: "Asha", shares: "6000000" }] }, { show: "full" });
```

## On the command line

```sh
npx blood-finance emi 1000000 9 12
```

```text
EMI for a loan of 10,00,000 at 9% a year, 12 months

  rate per month   9 / 1,200                                                  = 0.0075
  growth           (1 + 0.0075)^12                                            = 1.093806897671
  EMI              10,00,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1) = 87,451.4768
  rounded          to 2 places, half up                                       = 87,451.48
```

Inputs go by position or by name. `--value` prints only the number. `--json` prints everything.

```sh
npx blood-finance emi --loan 10,00,000 --percent 9 --months 240 --value
```

```text
8997.26
```

```sh
npx blood-finance xirr "2026-04-10=-50000 2027-04-10=60000" --value
```

```text
20
```

`npx blood-finance list loan` shows the functions that fit a word. `npx blood-finance help emi` shows the inputs of
one function. An input can come from a file with `@name`, and from standard input with `@-`.

On Windows, put double quotes around anything with blanks, `;` or `&`. In PowerShell also put quotes around a
file: `"@owners.txt"`.

If the package is not installed, `npx` fetches it from npm first.

## For an assistant that speaks MCP

The command `blood-finance mcp` speaks MCP over standard input and output. It needs no network once installed.
Many programs take a setting like this:

```json
{
  "mcpServers": {
    "blood-finance": { "command": "npx", "args": ["-y", "blood-finance", "mcp"] }
  }
}
```

On Windows, some programs need `"command": "cmd"` and `"args": ["/c", "npx", "-y", "blood-finance", "mcp"]`.

## In a browser

Serve the files of the package from your own site. No bundler is needed.

```html
<p id="out"></p>
<script type="module">
  import { finance } from "./node_modules/blood-finance/index.js";
  const emi = await finance.emi({ loan: "10,00,000", percent: 9, months: 12 });
  document.getElementById("out").textContent = emi; // 87451.48
</script>
```

The file `finance.wasm` (1.4 MB) is fetched from beside `index.js`. A page with a strict content security policy
must allow `'wasm-unsafe-eval'`.

## In a Cloudflare Worker

A Worker cannot fetch the file by itself, so give it the module first.

```js
import { finance, load } from "blood-finance";
import wasm from "blood-finance/finance.wasm";

export default {
  async fetch() {
    await load(wasm);
    const emi = await finance.emi({ loan: "1000000", percent: "9", months: "12" });
    return new Response(emi);
  },
};
```

`load` also takes the bytes of the file, a `Response` or an address.

## Deno and Bun

Both can use the package as it is. Deno asks for the right to read the file: `--allow-read`.

## What was not tested

- Bundlers such as Vite or webpack were not tried.
- Only Chrome was tried as a browser.
- The tests ran here on Linux. The file `connect/ci-js.yml.txt` runs them on Mac and Windows as well.

It is a calculator and not advice. Check what matters before you rely on it. Apache 2.0 licence.
