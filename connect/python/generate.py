#!/usr/bin/env python3
"""Fills the Python package from the core.

    python connect/python/generate.py [path/to/finance.wasm]

Copies the core into the package, asks it for its catalogue, and writes
catalog.json and the type stubs (__init__.pyi) from it. Needs wasmtime.
Run it again whenever the functions change.
"""

import json
import keyword
import os
import re
import shutil
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PACKAGE = os.path.join(HERE, "src", "blood_finance")


def ask(path, request):
    import wasmtime

    store = wasmtime.Store(wasmtime.Engine())
    exports = wasmtime.Instance(store, wasmtime.Module.from_file(store.engine, path), []).exports(store)
    data = json.dumps(request).encode("utf-8")
    alloc, memory = exports["blood_alloc"], exports["memory"]
    start, room = alloc(store, len(data), 16), 1 << 24
    memory.write(store, data, start)
    reply = alloc(store, room, 16)
    length = exports["finance_run"](store, start, len(data), reply, room)
    if length > room:
        raise SystemExit("the catalogue is longer than %d bytes" % room)
    return bytes(memory.read(store, reply, reply + length)).decode("utf-8")


def python_name(name):
    return name + "_" if keyword.iskeyword(name) else name


def type_of(one):
    kind = one["kind"]
    if kind == "choice":
        return "Literal[%s]" % ", ".join(json.dumps(c["name"]) for c in one["choices"])
    return {
        "number": "Number",
        "percent": "Number",
        "whole": "Union[int, str]",
        "date": "Date",
        "text": "str",
        "yesno": "Union[bool, str]",
        "numbers": "Numbers",
        "dated": "Dated",
        "rows": "Rows",
        "round": "str",
    }[kind]


def docstring(entry):
    text = "%s\n\n        Gives %s.\n" % (entry["asks"], entry["gives"])
    for one in entry["inputs"]:
        text += "\n        %s: %s" % (python_name(one["name"]), one["about"])
        if "default" in one:
            text += " (default %s)" % one["default"]
    return text.replace("\\", "\\\\").replace('"""', "'''")


def stub(entry):
    inputs = entry["inputs"]
    required = [i for i in inputs if i["required"]]
    optional = [i for i in inputs if not i["required"]]
    given = ["        %s: %s," % (python_name(i["name"]), type_of(i)) for i in required] + ["        *,"]
    given += ["        %s: Optional[%s] = ...," % (python_name(i["name"]), type_of(i)) for i in optional]
    value = entry["example_value"]
    words = value is not None and not re.match(r"-?[0-9]+(\.[0-9]+)?\Z", value)
    answer = "Any" if value is None else "str" if words else "Decimal"
    first = ["    @overload", "    def %s(" % entry["name"], "        self,"] + given
    first += ['        show: Optional[Literal["answer"]] = ...,', "        style: Optional[Style] = ...,", "        link: Link = ...,"]
    first += ["    ) -> %s:" % answer, '        """%s\n        """' % docstring(entry)]
    more = ["    @overload", "    def %s(" % entry["name"], "        self,"] + given
    more += ['        show: Literal["steps", "full"],', "        style: Optional[Style] = ...,", "        link: Link = ...,"]
    more += ["    ) -> %s: ..." % ("TextResult" if words else "Result")]
    return "\n".join(first + more) + "\n"


HEAD = '''# Made by generate.py from the catalogue of the core. Do not edit.
import datetime
from decimal import Decimal
from typing import Any, Dict, List, Literal, Mapping, Optional, Sequence, Tuple, Union, overload

Number = Union[str, int, float, Decimal]
Date = Union[str, datetime.date]
Numbers = Union[str, Sequence[Number]]
Dated = Union[str, Sequence[Union[str, Tuple[Date, Number], List[Any], Mapping[str, Any]]]]
Rows = Union[str, Sequence[Union[Sequence[Any], Mapping[str, Any]]]]
Style = Literal["indian", "international", "european", "spaced", "swiss", "plain"]
Show = Literal["answer", "steps", "full"]
Link = Union[bool, str, None]

__version__: str

class FinanceError(ValueError):
    input: Optional[str]
    function: Optional[str]
    def __init__(self, message: str, input: Optional[str] = ..., function: Optional[str] = ...) -> None: ...

class Result:
    function: str
    value: Optional[Decimal]
    text: str
    steps: Optional[str]
    answer: Any
    link: Optional[str]
    def _repr_html_(self) -> str: ...

class TextResult:
    function: str
    value: Optional[str]
    text: str
    steps: Optional[str]
    answer: Any
    link: Optional[str]
    def _repr_html_(self) -> str: ...

def calculate(
    name: str,
    inputs: Union[Mapping[str, Any], Sequence[Any], None] = ...,
    *,
    show: Optional[Show] = ...,
    style: Optional[Style] = ...,
    link: Link = ...,
) -> Any: ...
def configure(
    *, show: Optional[Show] = ..., style: Optional[Style] = ..., link: Link = ...
) -> None: ...
def catalog() -> List[Dict[str, Any]]: ...

class _Finance:
'''


def main():
    wasm = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "..", "..", "page", "get", "finance.wasm")
    if len(sys.argv) > 2 or not os.path.isfile(wasm):
        raise SystemExit(__doc__)
    reply = ask(wasm, {"catalog": True})
    data = json.loads(reply)
    assert data["ok"], data
    for entry in data["functions"]:
        names = [i["name"] for i in entry["inputs"]]
        assert "style" not in names, "%s has an input named style" % entry["name"]
        assert entry["name"].isidentifier() and not keyword.iskeyword(entry["name"]), entry["name"]
    stubs = HEAD + "\n".join(stub(f) for f in data["functions"]) + "\nfinance: _Finance\n"
    compile(stubs, "__init__.pyi", "exec")

    def write(name, text):
        with open(os.path.join(PACKAGE, name), "w", encoding="utf-8", newline="\n") as file:
            file.write(text)

    write("__init__.pyi", stubs)
    write("catalog.json", json.dumps({"version": data["version"], "functions": data["functions"]}, ensure_ascii=False, separators=(",", ":")) + "\n")
    inside = os.path.join(PACKAGE, "finance.wasm")
    if not (os.path.exists(inside) and os.path.samefile(wasm, inside)):
        shutil.copyfile(wasm, inside)
    print("python: %d functions" % len(data["functions"]))


if __name__ == "__main__":
    main()
