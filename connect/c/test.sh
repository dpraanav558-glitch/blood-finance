#!/bin/sh
# sh connect/c/test.sh
#
# Builds the shared library with Blood (or takes BLOOD_FINANCE_LIB), compiles
# the C example, runs it, checks threads, and runs the Go example against the
# WebAssembly core (BLOOD_FINANCE_WASM, or page/get/finance.wasm).
set -eu
here=$(cd "$(dirname "$0")" && pwd)
root=$(cd "$here/../.." && pwd)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT

lib=${BLOOD_FINANCE_LIB:-}
if [ -z "$lib" ]; then
    ext=so
    [ "$(uname)" = Darwin ] && ext=dylib
    lib=$tmp/libblood_finance.$ext
    (cd "$root" && blood build tool.exports --emit cdylib --release -o "$lib")
fi
[ -f "$lib" ] || { echo "no library at $lib" >&2; exit 1; }
wasm=${BLOOD_FINANCE_WASM:-$root/page/get/finance.wasm}
[ -f "$wasm" ] || { echo "no WebAssembly core at $wasm" >&2; exit 1; }

expect() { # what got part
    case $2 in
        *"$3"*) ;;
        *) echo "$1: wanted $3 in: $2" >&2; exit 1 ;;
    esac
}

flags="-std=c11 -Wall -Wextra -Wpedantic -Werror"
cc $flags "$here/example.c" -o "$tmp/example" -ldl
expect "C" "$("$tmp/example" "$lib")" '"value":"87451.48"'
# A reply longer than the first room, so the second call is used.
expect "C catalogue" "$("$tmp/example" "$lib" '{"catalog":true}')" '"name":"emi"'
expect "C refusal" "$("$tmp/example" "$lib" '{"do":"emii"}')" 'did you mean emi?'
expect "C rubbish" "$("$tmp/example" "$lib" 'rubbish')" '"ok":false'

# The header must agree with the library: link against it.
cc $flags -D_DEFAULT_SOURCE "$here/threads.c" -I"$here" "$lib" -lpthread -o "$tmp/threads"
LD_LIBRARY_PATH=$(dirname "$lib") DYLD_LIBRARY_PATH=$(dirname "$lib") "$tmp/threads"

# Every request and reply line of the page "From any other language".
grep '^> ' "$here/README.md" > "$tmp/asks"
grep '^< ' "$here/README.md" > "$tmp/replies"
count=0
while IFS= read -r ask <&3 && IFS= read -r want <&4; do
    got=$("$tmp/example" "$lib" "${ask#> }")
    want=${want#< }
    # A reply that ends in ... is shown only in part.
    case $want in
        *...) want=${want%...}; expect "README" "$got" "$want" ;;
        *) [ "$got" = "$want" ] || { echo "README: $ask gives $got" >&2; exit 1; } ;;
    esac
    count=$((count + 1))
done 3< "$tmp/asks" 4< "$tmp/replies"
[ "$count" -ge 3 ] || { echo "the guide has lost its examples" >&2; exit 1; }

if command -v go > /dev/null; then
    cp "$here/go/go.mod" "$here/go/main.go" "$tmp/"
    # GOMOD_EXTRA: lines added to go.mod, for a machine that needs a mirror.
    [ -n "${GOMOD_EXTRA:-}" ] && cat "$GOMOD_EXTRA" >> "$tmp/go.mod"
    got=$(cd "$tmp" && GOFLAGS=-mod=mod go run . "$wasm" '{"do":"emi","with":["1000000","9","12"]}')
    expect "Go" "$got" '"value":"87451.48"'
    got=$(cd "$tmp" && GOFLAGS=-mod=mod go run . "$wasm" '{"catalog":true}')
    expect "Go catalogue" "$got" '"name":"emi"'
    echo "go: ok"
else
    echo "go: not installed, the Go example was NOT tested"
fi
echo "c: all good"
