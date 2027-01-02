// Asks the WebAssembly core of blood-finance from Go, with wazero (pure Go, no C).
//
//	go mod tidy
//	go run . ../finance.wasm '{"do":"emi","with":["1000000","9","12"]}'
package main

import (
	"context"
	"errors"
	"fmt"
	"os"

	"github.com/tetratelabs/wazero"
)

func ask(wasmPath, request string) (string, error) {
	ctx := context.Background()
	wasm, err := os.ReadFile(wasmPath)
	if err != nil {
		return "", err
	}
	runtime := wazero.NewRuntime(ctx)
	defer runtime.Close(ctx)
	core, err := runtime.Instantiate(ctx, wasm)
	if err != nil {
		return "", err
	}
	alloc := core.ExportedFunction("blood_alloc")
	run := core.ExportedFunction("finance_run")

	// space reserves bytes inside the core's memory.
	space := func(size uint64) (uint64, error) {
		got, err := alloc.Call(ctx, size, 16)
		if err != nil {
			return 0, err
		}
		if uint32(got[0]) == 0 {
			return 0, errors.New("not enough memory")
		}
		return got[0], nil
	}

	in, err := space(uint64(len(request)) + 1)
	if err != nil {
		return "", err
	}
	core.Memory().Write(uint32(in), []byte(request))
	for room := uint64(1 << 16); ; {
		out, err := space(room)
		if err != nil {
			return "", err
		}
		got, err := run.Call(ctx, in, uint64(len(request)), out, room)
		if err != nil {
			return "", err
		}
		length := uint64(uint32(got[0]))
		if length <= room {
			reply, _ := core.Memory().Read(uint32(out), uint32(length))
			return string(reply), nil
		}
		room = length
	}
}

func main() {
	if len(os.Args) != 3 {
		fmt.Fprintln(os.Stderr, "usage: go run . finance.wasm REQUEST")
		os.Exit(2)
	}
	reply, err := ask(os.Args[1], os.Args[2])
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	fmt.Println(reply)
}
