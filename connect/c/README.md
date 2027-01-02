# From any other language

blood-finance has one function: **JSON text in, JSON text out**. Every language
can use it, either as a shared library (through C) or as WebAssembly.

## The protocol in ten lines

1. Call `finance_run(request, request_len, reply, reply_len)`.
2. The request is UTF-8 JSON: `{"do":"emi","with":{"loan":"10,00,000","percent":"9","months":"12"}}`.
3. Give numbers as text, so that no digit is lost. `with` may also be a list, in the order of the inputs.
4. It returns the length of the reply. If that is more than your room, call again with more.
5. Success: `{"ok":true,"do":...,"value":...,"text":...,"steps":...,"answer":{...}}`.
6. `value` is the one number as text, or `null`. `text` is the working. `answer` has all the parts.
7. Failure: `{"ok":false,"error":"the reason in words","input":"months"}`.
8. `{"catalog":true}` lists every function, its inputs and an example.
9. Add `"style":"international"` for 1,000,000 instead of 10,00,000 in the text.
10. Nothing is kept between calls, and nothing is sent anywhere.

Some requests and replies:

```text
> {"do":"emi","with":["1000000","9","12"]}
< {"ok":true,"do":"emi","value":"87451.48",...
> {"do":"emii"}
< {"ok":false,"do":"emii","error":"there is no \"emii\"; did you mean emi?"}
> {"do":"emi","with":{"loan":"1000000","percent":"9"}}
< {"ok":false,"do":"emi","error":"months is missing: the number of monthly payments","input":"months"}
```

## C

[blood_finance.h](blood_finance.h) describes the function. [example.c](example.c)
loads the library and asks it. Build the library (needs
[Blood](https://github.com/anomalyco/blood)), then the example. In the folder of
the repository:

```sh
blood build tool.exports --emit cdylib --release -o libblood_finance.so
cc connect/c/example.c -o example -ldl
./example ./libblood_finance.so
```

On a Mac write `libblood_finance.dylib`. A language that can call C (C++, C#,
Ruby, PHP, Java, Julia, Swift, Zig and many more) declares `finance_run` in its
own way and does the same.

## Through WebAssembly: Go

The same function is in `finance.wasm`, which needs nothing from its host and
runs on every system. Get it from
<https://blood-finance.pranavdhabale.workers.dev/get/finance.wasm> and put it in
`connect/c/go`.

Inside WebAssembly you first ask for room with `blood_alloc(size, 16)`, copy the
request there, and pass the places and lengths to `finance_run`.
[go/main.go](go/main.go) does this with
[wazero](https://github.com/tetratelabs/wazero):

```sh
cd connect/c/go
go mod tidy
go run . finance.wasm '{"do":"emi","with":["1000000","9","12"]}'
```

If a call stops with a WebAssembly trap, throw that instance away and make a new
one.

## What was tested

The C example and threads on Linux (x86-64), and the Go example with wazero.
The shared library was not built or tried on Mac or Windows.
