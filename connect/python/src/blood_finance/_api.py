"""The Python face of the core: plain values go in as text, results come out.
Nothing is calculated here."""

import copy
import datetime
import decimal
import html
import inspect
import json
import keyword
import numbers
import operator
import os
import pkgutil
import re
from collections.abc import Mapping

from ._core import run
from ._errors import FinanceError

_PLAIN_NUMBER = re.compile(r"-?[0-9]+(\.[0-9]+)?\Z")


def _text_of(value, name, depth=0):
    """One Python value as the core wants it: text, true or false, a list or a dict."""
    if depth > 6:
        raise FinanceError("%s is nested too deeply" % name, input=name)
    if value is None or isinstance(value, bool):
        return value
    if isinstance(value, str):
        return str.__str__(value)
    if isinstance(value, decimal.Decimal):
        if value.is_finite() and abs(value.adjusted()) < 1000:
            return format(value, "f")
        return str(value)
    if isinstance(value, float):
        text = float.__repr__(value)
        if "e" in text:  # the same digits, written out
            return format(decimal.Decimal(text), "f")
        return text
    if isinstance(value, datetime.datetime):
        # A time at midnight is a day. Any other time is left for the core to refuse.
        if value.time() == datetime.time(0):
            return value.date().isoformat()
        return value.isoformat()
    if isinstance(value, datetime.date):
        return value.isoformat()
    if isinstance(value, numbers.Integral):
        return "%d" % operator.index(value)
    if isinstance(value, Mapping):
        return {str(k): _text_of(v, name, depth + 1) for k, v in value.items()}
    if not isinstance(value, (bytes, bytearray, set, frozenset)):
        try:
            items = iter(value)
        except TypeError:
            pass
        else:
            return [_text_of(v, name, depth + 1) for v in items]
    raise FinanceError(
        "%s cannot be a %s; give text, a whole number, a Decimal, a date or a list"
        % (name, type(value).__name__),
        input=name,
    )


def _preformatted(text):
    return "<pre>%s</pre>" % html.escape(text)


class Result:
    """What a calculation gives. It prints as its text.

    value   the one number the question asks for, as a Decimal. None when there
            is no single one. A str for the few answers that are written words,
            such as an amount with its currency sign.
    text    what a person reads first: the table or the working.
    steps   the working, when text is a table. Else None.
    answer  all the parts, as dicts and lists, with show="full". Numbers in it
            are strings.
    link    opens this working on the website, or None.
    """

    __slots__ = ("function", "value", "text", "steps", "answer", "link")

    def __init__(self, function, value, text, steps, answer, link=None):
        self.function = function
        self.value = value
        self.text = text
        self.steps = steps
        self.answer = answer
        self.link = link

    def __str__(self):
        return self.text

    __repr__ = __str__

    def _repr_html_(self):
        return _preformatted(self.text)

    def _repr_pretty_(self, printer, cycle):
        printer.text(self.text)


_SHOWS = ("answer", "steps", "full")
_usual = {
    "show": "answer",
    "style": "indian",
    "link": os.environ.get("BLOOD_FINANCE_LINK") or True,
}


def _option(name, value):
    if value is None:
        return _usual[name]
    if name == "show" and value not in _SHOWS:
        raise FinanceError('show must be "answer", "steps" or "full", and not %r' % (value,), "show")
    return value


def configure(*, show=None, style=None, link=None):
    """Sets what every call uses that says nothing else.

    configure(link=False)        # no links to the website
    configure(show="steps")      # always with the working
    """
    _usual.update(
        show=_option("show", show), style=_option("style", style), link=_option("link", link)
    )


def _result(reply, show):
    # Numbers in the answer stay text, so that no digit is lost.
    data = json.loads(reply, parse_int=str, parse_float=str)
    if not data.get("ok"):
        raise FinanceError(
            data.get("error", "the calculation failed"), data.get("input"), data.get("do")
        )
    value = data["value"]
    if value is not None and _PLAIN_NUMBER.match(value):
        value = decimal.Decimal(value)
    if show == "answer":
        return data["answer"] if value is None else value
    return Result(
        data["do"], value, data["text"], data["steps"], data.get("answer"), data.get("link")
    )


def calculate(name, inputs=None, *, show=None, style=None, link=None):
    """Works out one function by its name.

    calculate("emi", {"loan": "10,00,000", "percent": 9, "months": 12})
    calculate("emi", [1000000, 9, 12])    # in the order of the catalogue

    show says how much comes back: "answer" (the number as a Decimal, or the
    result as data when there is no single number), "steps" (a Result with the
    working as text) or "full" (a Result with every step as data, too).
    style is "indian" (10,00,000) or "international" (1,000,000) and is only for
    the text. link=False leaves the link to the website out of a Result, and an
    address puts your own page there. A refusal raises FinanceError.
    """
    if inputs is None:
        inputs = {}
    if isinstance(inputs, Mapping):
        given = {}
        for key, value in inputs.items():
            value = _text_of(value, str(key))
            if value is not None:
                given[str(key)] = value
    elif isinstance(inputs, (list, tuple)):
        given = [_text_of(v, "input %d" % (i + 1)) for i, v in enumerate(inputs)]
    else:
        raise FinanceError("inputs must be a dict by name, or a list in order")
    show = _option("show", show)
    request = {"do": str(name), "with": given, "style": str(_option("style", style)), "show": show}
    if show != "answer":
        link = _option("link", link)
        request["link"] = "yes" if link is True else "no" if link is False else str(link)
    return _result(run(request), show)


_by_name = None


def _functions():
    global _by_name
    if _by_name is None:
        data = json.loads(pkgutil.get_data(__package__, "catalog.json").decode("utf-8"))
        _by_name = {f["name"]: f for f in data["functions"]}
    return _by_name


def _short(name):
    """The function with this well-known short name, such as pmt, or None."""
    for entry in _functions().values():
        if name.lower() in entry.get("also", ()):
            return entry
    return None


def catalog():
    """All functions, each with its group, question and inputs. A fresh copy."""
    return copy.deepcopy(list(_functions().values()))


def _python_name(name):
    return name + "_" if keyword.iskeyword(name) else name


def _about(one):
    line = "%s (%s): %s" % (_python_name(one["name"]), one["kind"], one["about"])
    if not one["required"]:
        line += ". May be left out" + (
            "; then it is %r" % one["default"] if "default" in one else ""
        )
    lines = [line]
    for choice in one.get("choices", ()):
        lines.append("    %s: %s" % (choice["name"], choice["about"]))
    for column in one.get("columns", ()):
        lines.extend("    " + x for x in _about(column))
    return lines


def _docstring(entry):
    lines = [entry["asks"], "", "Gives %s." % entry["gives"], "", "Inputs:"]
    for one in entry["inputs"]:
        lines.extend("    " + x for x in _about(one))
    example = ", ".join(
        "%s=%r" % (_python_name(k), v if len(v) <= 60 else v[:57] + "...")
        for k, v in entry["example"].items()
    )
    lines += ["", "Example:", "    finance.%s(%s)" % (entry["name"], example)]
    if entry["example_value"] is not None:
        lines.append("    # value: %s" % entry["example_value"])
    return "\n".join(lines)


def _make(entry):
    name = entry["name"]
    inputs = [i["name"] for i in entry["inputs"]]
    required = [i["name"] for i in entry["inputs"] if i["required"]]

    def function(*args, **given):
        options = {key: given.pop(key, None) for key in ("show", "style", "link")}
        if len(args) > len(required):
            raise FinanceError(
                "%s takes %d values without names (%s); give the others by name"
                % (name, len(required), ", ".join(required) or "none"),
                function=name,
            )
        values = {}
        for key, value in given.items():
            if key.endswith("_") and keyword.iskeyword(key[:-1]):
                key = key[:-1]
            if key in values:
                raise FinanceError("%s is given twice" % key, key, name)
            values[key] = value
        for key, value in zip(required, args):
            if key in values:
                raise FinanceError("%s is given twice" % key, key, name)
            values[key] = value
        return calculate(name, values, **options)

    parameter = inspect.Parameter
    signature = [
        parameter(_python_name(n), parameter.POSITIONAL_OR_KEYWORD) for n in required
    ]
    signature += [
        parameter(_python_name(n), parameter.KEYWORD_ONLY, default=None)
        for n in inputs
        if n not in required
    ]
    signature += [
        parameter(n, parameter.KEYWORD_ONLY, default=None) for n in ("show", "style", "link")
    ]
    function.__name__ = name
    function.__qualname__ = "finance.%s" % name
    function.__module__ = __package__
    function.__doc__ = _docstring(entry)
    function.__signature__ = inspect.Signature(signature)
    return function


class _Finance:
    """Every calculation as a method: finance.emi(...), finance.xirr(...).

    help(finance.emi) shows the inputs of one. catalog() lists them all.
    """

    def __getattr__(self, name):
        entry = None if name.startswith("_") else _functions().get(name) or _short(name)
        if entry is None:
            raise AttributeError(
                "there is no function %r; dir(finance) lists all of them" % name
            )
        function = _make(entry)
        setattr(self, name, function)
        return function

    def __dir__(self):
        return sorted(_functions())

    def __repr__(self):
        return "<finance: %d functions>" % len(_functions())


finance = _Finance()
