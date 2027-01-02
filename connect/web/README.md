# Web API

Every function of blood-finance, at a web address. No account and no key.

**What you send leaves your computer.** It goes to a program on Cloudflare. That program stores nothing and logs
nothing. An address with its numbers can still stay in your browser's history. If that matters, use
[the package](../npm/README.md): it works on your own computer.

## Ask with an address

```sh
curl "https://blood-finance.pranavdhabale.workers.dev/api/emi?loan=10,00,000&percent=9&months=12"
```

```text
{"ok":true,"do":"emi","value":"87451.48"}
```

Only the number, as plain text:

```sh
curl "https://blood-finance.pranavdhabale.workers.dev/api/emi?loan=1000000&percent=9&months=12&as=text"
```

```text
87451.48
```

The working, as a person reads it:

```sh
curl "https://blood-finance.pranavdhabale.workers.dev/api/emi?loan=1000000&percent=9&months=12&show=steps&as=text"
```

```text
EMI for a loan of 10,00,000 at 9% a year, 12 months

  rate per month   9 / 1,200                                                  = 0.0075
  growth           (1 + 0.0075)^12                                            = 1.093806897671
  EMI              10,00,000 x 0.0075 x 1.093806897671 / (1.093806897671 - 1) = 87,451.4768
  rounded          to 2 places, half up                                       = 87,451.48
```

| In the address | What you get |
|---|---|
| `show=answer`, or nothing | the number. When there is no single number, the result as data |
| `show=steps` | also `text`, `steps` and `link` |
| `show=full` | also `answer`: every step as data, for an app that draws the working itself |
| `as=text` | plain text in place of JSON, with `show=answer` and `show=steps` |
| `link=no` | no link to the page with the working. An address puts your own page there |

Add `style=international` for 1,000,000 in place of 10,00,000.

## Send JSON

```sh
curl "https://blood-finance.pranavdhabale.workers.dev/api/emi?as=text" -d '{"loan":"10,00,000","percent":9,"months":12}'
```

```text
87451.48
```

The same from JavaScript:

```js
const answer = await fetch("https://blood-finance.pranavdhabale.workers.dev/api/emi", {
  method: "POST",
  body: JSON.stringify({ loan: "10,00,000", percent: "9", months: "12" }),
});
const { value } = await answer.json();
console.log(value); // prints 87451.48
```

Numbers are best sent as text. A JSON number is also taken by its own digits.

## When it is refused

The reason comes back in words. The status is 400, or 404 for a function that does not exist.

```sh
curl "https://blood-finance.pranavdhabale.workers.dev/api/emii"
```

```text
{"ok":false,"do":"emii","error":"there is no \"emii\"; did you mean emi?"}
```

## Which functions are there?

- `/api` lists all of them, with their inputs and an example of each.
- `/openapi.json` describes them in OpenAPI 3.1. Postman, Zapier, Make and n8n can import that address.

## For an assistant that speaks MCP

Give it this address: `https://blood-finance.pranavdhabale.workers.dev/mcp`

Many such programs take a setting like this. The names of the keys differ from program to program.

```json
{
  "mcpServers": {
    "blood-finance": { "type": "http", "url": "https://blood-finance.pranavdhabale.workers.dev/mcp" }
  }
}
```

It has three tools: find a function, see its inputs, and work it out with every step. It needs no sign-in and keeps
no session.

## Limits

- A request can be 1 MB. A check of a company report can be 5 MB.
- The service runs on Cloudflare's free plan. That gives each request about 10 ms of computing time, and 100,000
  requests a day. A very long calculation or a large report can be stopped. Use the package on your own computer
  for those.
- Measured on a test computer, not on Cloudflare: a usual calculation takes about 1 ms or less. A report of 1 MB
  takes about 60 ms, and one of 5 MB about 270 ms. Expect the free plan to stop reports of that size.

## What was not tested

The tests run on a local copy of Cloudflare's program (`wrangler dev`). They do not run on Cloudflare itself. The
imports into Postman, Zapier, Make and n8n were not tried: the document was only checked against the OpenAPI rules.

## For developers

```
node connect/web/test.mjs
```

The program is `worker.js`. It does no arithmetic: the core (`page/get/finance.wasm`) does all of it. After a change
of the library, run `node connect/build.mjs <new core>`.
