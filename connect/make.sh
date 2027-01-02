#!/bin/sh
# Builds the core of all connectors, and makes every file again that depends on it. Run it after each change of the
# library, of `tool/`, or of a package:   sh connect/make.sh
# It needs Blood, clang with wasm-ld, Node 20 and Python 3.9 or newer.
set -eu
cd "$(dirname "$0")/.."
blood build tool.exports --target wasm32-unknown-unknown --emit cdylib --release --opt z --lto full -o tool/finance.wasm
node connect/build.mjs tool/finance.wasm
node connect/generate.mjs tool/finance.wasm
python=${PYTHON:-}
if [ -z "$python" ]; then
  python3 -m venv "${TMPDIR:-/tmp}/blood-finance-make"
  python="${TMPDIR:-/tmp}/blood-finance-make/bin/python"
  "$python" -m pip install -q wasmtime
fi
"$python" connect/python/generate.py tool/finance.wasm
"$python" connect/python/wheel.py
node docs/make/functions.mjs
