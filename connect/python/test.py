#!/usr/bin/env python3
"""Tests the Python package the way a person gets it.

    python connect/python/test.py

Builds the wheel, installs it into a new virtual environment in a temporary
folder, and tests it there. Needs the internet for the build tool and wasmtime.
The core is the file named by BLOOD_FINANCE_WASM, or else the one that
generate.py put into src/blood_finance, or else page/get/finance.wasm.
"""

import glob
import os
import shutil
import subprocess
import sys
import tempfile

HERE = os.path.dirname(os.path.abspath(__file__))
PACKAGE = os.path.join(HERE, "src", "blood_finance")


def run(*words, **more):
    subprocess.run(list(words), check=True, **more)


def outer():
    wasm = os.path.join(PACKAGE, "finance.wasm")
    beside_page = os.path.join(HERE, "..", "..", "page", "get", "finance.wasm")
    given = os.environ.get("BLOOD_FINANCE_WASM")
    if not given and not os.path.exists(wasm) and os.path.exists(beside_page):
        given = beside_page
    if given:
        shutil.copyfile(given, wasm)
    if not os.path.exists(wasm):
        raise SystemExit("no core: run generate.py first, or set BLOOD_FINANCE_WASM")
    with tempfile.TemporaryDirectory(prefix="bf-test-") as temp:
        dist, env_dir = os.path.join(temp, "dist"), os.path.join(temp, "venv")
        run(sys.executable, "-m", "venv", env_dir)
        bin_dir = os.path.join(env_dir, "Scripts" if os.name == "nt" else "bin")
        python = os.path.join(bin_dir, "python.exe" if os.name == "nt" else "python")
        pip = [python, "-m", "pip", "--disable-pip-version-check", "--quiet"]
        run(*pip, "wheel", "--no-deps", "--wheel-dir", dist, HERE)
        wheels = glob.glob(os.path.join(dist, "*.whl"))
        assert [os.path.basename(w) for w in wheels] == ["blood_finance-1.1.0-py3-none-any.whl"], wheels
        run(*pip, "install", wheels[0])
        environment = dict(os.environ, BLOOD_FINANCE_CACHE=os.path.join(temp, "cache"))
        if os.name == "nt":  # on Windows only a folder in the profile is used
            environment.pop("BLOOD_FINANCE_CACHE")
            environment["LOCALAPPDATA"] = os.path.join(temp, "local")
        environment.pop("PYTHONPATH", None)
        # -I: the source folder must not be seen, only the installed package.
        run(python, "-I", os.path.abspath(__file__), "--inside", os.path.abspath(HERE),
            cwd=temp, env=environment)


def inside(source):
    import contextlib
    import datetime
    import inspect
    import io
    import json
    import re
    import shlex
    import time
    from decimal import Decimal

    started = time.perf_counter()
    import blood_finance
    from blood_finance import FinanceError, Result, calculate, catalog, configure, finance

    import_time = time.perf_counter() - started
    assert "site-packages" in blood_finance.__file__, blood_finance.__file__
    assert "wasmtime" not in sys.modules, "importing must not load wasmtime"
    checks = [0]

    def check(condition, what):
        checks[0] += 1
        if not condition:
            raise AssertionError(what)

    def refused(action, part, input=None):
        try:
            action()
        except FinanceError as trouble:
            check(part in str(trouble), (part, str(trouble)))
            check(trouble.input == input, (input, trouble.input, str(trouble)))
        else:
            check(False, "not refused: %s" % part)

    started = time.perf_counter()
    check(finance.emi(loan="10,00,000", percent=9, months=12) == Decimal("87451.48"), "emi")
    first_call = time.perf_counter() - started

    # How much comes back, and the link.
    site = "https://blood-finance.pranavdhabale.workers.dev/see#emi?loan=1000000&percent=9&months=12"
    steps = finance.emi(1000000, 9, 12, show="steps")
    check(steps.link == site and steps.answer is None and steps.text.startswith("EMI for"), steps.link)
    check(finance.emi(1000000, 9, 12, show="steps", link=False).link is None, "no link")
    check(finance.emi(1000000, 9, 12, show="full", link="https://my.example/w").link == site.replace(site.split("#")[0], "https://my.example/w"), "own page")
    check(isinstance(finance.prepay(1000000, 9, 60, "20758.36", 100000, 12), dict), "data when there is no single number")
    refused(lambda: finance.emi(1000000, 9, 12, show="all"), "show must be", "show")
    for entry in catalog():
        bare = calculate(entry["name"], entry["example"])
        check(entry["example_value"] is None or str(bare) == entry["example_value"], entry["name"])
        for short in entry.get("also", ()):
            check(getattr(finance, short).__name__ == entry["name"], short)
    configure(show="full")

    # Every function: its example through calculate and through its method.
    functions = catalog()
    words = lambda x: None if x is None else str(x)
    for entry in functions:
        name, example = entry["name"], entry["example"]
        try:
            one = calculate(name, example)
            named = {k + "_" if k in ("from",) else k: v for k, v in example.items()}
            two = getattr(finance, name)(**named)
        except FinanceError as trouble:
            raise AssertionError("%s: %s" % (name, trouble))
        check(isinstance(one, Result) and one.text and str(one) == one.text, name)
        check(words(one.value) == entry["example_value"], (name, one.value, entry["example_value"]))
        check(two.text == one.text and two.value == one.value, name)
        check(entry["asks"] in getattr(finance, name).__doc__, name)
        signature = inspect.signature(getattr(finance, name))
        check(len(signature.parameters) == len(entry["inputs"]) + 3, name)
    check(sorted(f["name"] for f in functions) == dir(finance), "dir")

    # Python values go in, as text.
    when = [(datetime.date(2026, 4, 10), -50000), (datetime.datetime(2027, 4, 10), Decimal("60000"))]
    check(finance.xirr(when).value == Decimal("20"), "dates")
    check(finance.emi(Decimal("1E+6"), 9.0, "12").value == Decimal("87451.48"), "Decimal, float")
    check(finance.number(1e21).value == Decimal("1000000000000000000000"), "a large float")
    check(finance.number(0.1).value == Decimal("0.1"), "a float by its repr")
    check(finance.number("12345678901234567890.12").value == Decimal("12345678901234567890.12"), "digits")
    check(finance.irr(x for x in (-1000, 400, 400, 400)).value is not None, "a generator")
    result = finance.emi(1000000, 9, 12)
    check(repr(result) == result.text, "repr")
    check(result._repr_html_().startswith("<pre>EMI for"), "notebook")
    check(finance.number("5")._repr_html_().count("<pre>") == 1, "notebook")

    def strings_only(x):
        if isinstance(x, dict):
            return all(strings_only(v) for v in x.values())
        if isinstance(x, list):
            return all(strings_only(v) for v in x)
        return x is None or isinstance(x, (str, bool))

    for entry in functions:
        check(strings_only(calculate(entry["name"], entry["example"]).answer), entry["name"])

    # Refusals.
    refused(lambda: finance.emi(1000000, 9), "months is missing", "months")
    refused(lambda: finance.emi(1000000, 9, 12, rate=1), 'no input "rate"', "rate")
    refused(lambda: finance.emi(1000000, 9, 12, 2), "without names")
    refused(lambda: finance.emi(1, 2, 3, loan=1), "twice", "loan")
    refused(lambda: finance.emi("ten", 9, 12), "loan", "loan")
    refused(lambda: finance.emi(float("nan"), 9, 12), "loan", "loan")
    refused(lambda: finance.emi(b"1", 9, 12), "cannot be a bytes", "loan")
    refused(lambda: calculate("emii"), "did you mean emi")
    refused(lambda: calculate("emi", [1, 2, 3, 4, 5]), "at most" if False else "inputs at most")
    refused(lambda: calculate("emi", "1 2 3"), "dict")
    deep = []
    deep.append(deep)
    refused(lambda: finance.irr(deep), "nested", "flows")
    try:
        finance.nothing_here
    except AttributeError:
        check(True, "")
    # The core is still there after all that.
    check(finance.emi(1000000, 9, 12).value == Decimal("87451.48"), "again")

    # Every example of the README.
    with open(os.path.join(source, "README.md"), encoding="utf-8") as file:
        blocks = re.findall(r"^```(\w+)\n(.*?)^```$", file.read(), re.M | re.S)
    command = os.path.join(os.path.dirname(sys.executable), "blood-finance")
    configure(show="answer")
    space, seen = {}, 0
    # What the command prints, without the link at its end.
    unlinked = lambda text: re.sub(r"\n\n  https://\S+/see#\S+\s*$", "", text).rstrip()
    for index, (kind, body) in enumerate(blocks):
        after = blocks[index + 1] if index + 1 < len(blocks) else ("", "")
        expected = after[1] if after[0] == "text" else None
        if kind == "python":
            caught = io.StringIO()
            with contextlib.redirect_stdout(caught):
                exec(body, space)
            check(expected is not None and caught.getvalue().rstrip() == expected.rstrip(),
                  "README: %r printed %r" % (body, caught.getvalue()))
            seen += 1
        elif kind == "sh" and body.startswith("blood-finance"):
            done = subprocess.run([command] + shlex.split(body)[1:], capture_output=True)
            check(unlinked(done.stdout.decode()) == expected.rstrip(), "README: " + body)
            seen += 1
        elif kind == "json":
            json.loads(body)
    check(seen >= 6, "the README has lost its examples")

    # The command, both ways.
    def cli(*arguments, send=b"", how=None):
        done = subprocess.run((how or [command]) + list(arguments), input=send, capture_output=True)
        return done.returncode, done.stdout, done.stderr

    module = [sys.executable, "-I", "-m", "blood_finance"]
    for how in (None, module):
        check(cli("emi", "10,00,000", "9", "12", "--value", how=how)[:2] == (0, b"87451.48\n"), "value")
        code, out, err = cli("emii", how=how)
        check((code, out) == (2, b"") and b"did you mean emi" in err, err)
        check(cli("--version", how=how)[1] == b"blood-finance 1.1.0\n", "version")
    code, out, _ = cli("help", "emi")
    check(code == 0 and b"loan" in out and b"\r" not in out, out)
    code, out, _ = cli("amount", "help") if False else cli("emi", "1000000", "9", "12", "--json")
    check(code == 0 and json.loads(out)["value"] == "87451.48", out)
    code, _, err = cli("emi", "x", "9", "12")
    check(code == 1 and b"loan" in err, err)
    xml = {f["name"]: f for f in functions}["check_report"]["example"]
    with open("report.xml", "w", encoding="utf-8", newline="\n") as file:
        file.write(xml["report"])
    with open("links.xml", "w", encoding="utf-8", newline="\n") as file:
        file.write(xml["links"])
    code, from_files, err = cli("check_report", "report.xml", "links.xml")
    check(code == 0 and from_files, err)
    code, from_input, err = cli("check_report", "-", "links.xml", send=xml["report"].encode())
    check(code == 0 and from_input == from_files, err)
    code, _, err = cli("check_report", "missing.xml", "links.xml")
    check(code == 2 and b"cannot read missing.xml" in err, err)
    with open("loan.txt", "w") as file:
        file.write("10,00,000\n")
    check(cli("emi", "@loan.txt", "9", "12", "--value")[1] == b"87451.48\n", "@file")

    # MCP, one message on each line.
    messages = [
        {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": {"protocolVersion": "2025-06-18", "capabilities": {}, "clientInfo": {"name": "t", "version": "1"}}},
        {"jsonrpc": "2.0", "method": "notifications/initialized"},
        {"jsonrpc": "2.0", "id": 2, "method": "tools/list"},
        {"jsonrpc": "2.0", "id": 3, "method": "tools/call", "params": {"name": "finance_calculate", "arguments": {"function": "emi", "inputs": {"loan": "10,00,000", "percent": "9", "months": "12"}}}},
        {"jsonrpc": "2.0", "id": 4, "method": "tools/call", "params": {"name": "finance_calculate", "arguments": {"function": "amount", "inputs": dict({f["name"]: f for f in functions}["amount"]["example"])}}},
    ]
    send = b"".join(json.dumps(m).encode() + b"\r\n" for m in messages) + b"\nnot json\n\xff\xfe\n" + b"x" * 8_000_010 + b"\n" + json.dumps({"jsonrpc": "2.0", "id": 5, "method": "ping"}).encode()
    code, out, err = cli("mcp", send=send)
    check(code == 0 and b"\r" not in out and err == b"", (code, err))
    replies = [json.loads(line) for line in out.decode("utf-8").split("\n") if line]
    check([r["id"] for r in replies] == [1, 2, 3, 4, None, None, None, 5], [r["id"] for r in replies])
    check([t["name"] for t in replies[1]["result"]["tools"]] == ["finance_find", "finance_help", "finance_calculate"], "tools")
    check(replies[2]["result"]["structuredContent"]["value"] == "87451.48", "call")
    check("\u20b9" in out.decode("utf-8"), "UTF-8")
    check([r["error"]["code"] for r in replies[4:7]] == [-32700, -32700, -32600], replies[4:7])

    # The kept copy of the compiled core.
    folder = os.environ.get("BLOOD_FINANCE_CACHE") or os.path.join(os.environ["LOCALAPPDATA"], "blood-finance", "cache")
    kept = [n for n in os.listdir(folder) if n.endswith(".bin")] if os.path.isdir(folder) else []
    if os.name != "nt":
        check(len(kept) == 1, kept)
        path = os.path.join(folder, kept[0])
        check(os.stat(folder).st_mode & 0o077 == 0 and os.stat(path).st_mode & 0o077 == 0, "modes")
        probe = (
            "import wasmtime, blood_finance\n"
            "used = []\n"
            "old = wasmtime.Module.deserialize\n"
            "wasmtime.Module.deserialize = classmethod(lambda c, e, b: (used.append(1), old(e, b))[1])\n"
            "print(blood_finance.finance.emi(1000000, 9, 12), len(used))\n"
        )
        ask = lambda: subprocess.run([sys.executable, "-I", "-c", probe], capture_output=True, check=True).stdout.decode().split()
        check(ask() == ["87451.48", "1"], "the kept copy is used")
        os.chmod(path, 0o620)
        check(ask() == ["87451.48", "0"], "a file that others can write is not loaded")
        os.chmod(folder, 0o770)
        check(ask() == ["87451.48", "0"], "a folder that others can write is not used")
        os.chmod(folder, 0o700)
        with open(path, "wb") as file:
            file.write(b"rubbish")
        os.chmod(path, 0o600)
        check(ask()[0] == "87451.48", "a broken copy does no harm")
        os.unlink(path)
        os.symlink("/dev/null", path)
        check(ask() == ["87451.48", "0"], "a link is not followed")
    os.environ["BLOOD_FINANCE_CACHE"] = "off"
    check(cli("emi", "1000000", "9", "12", "--value")[1] == b"87451.48\n", "no cache")

    print("python %d.%d: %d functions, %d checks, all good (import %.0f ms, first call %.0f ms)" % (
        sys.version_info[0], sys.version_info[1], len(functions), checks[0], import_time * 1000, first_call * 1000))


if __name__ == "__main__":
    if sys.argv[1:2] == ["--inside"]:
        inside(sys.argv[2])
    else:
        outer()
