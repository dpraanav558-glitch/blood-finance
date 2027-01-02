"""The command line and the MCP server. The core reads the words; this file only
reads and writes."""

import json
import sys

from ._core import run

# The longest MCP message that is read, as in the native command.
_LINE_LIMIT = 8_000_000
# The longest file that is read for an input, as in the native command.
_FILE_LIMIT = 16_000_000


def _write(stream, text):
    # Bytes, so that it is UTF-8 with "\n" on every system.
    stream.buffer.write(text.encode("utf-8", "replace"))
    stream.flush()


def _read_input(path):
    try:
        if path == "-":
            data = sys.stdin.buffer.read(_FILE_LIMIT + 1)
        else:
            with open(path, "rb") as file:
                data = file.read(_FILE_LIMIT + 1)
        if len(data) > _FILE_LIMIT:
            return None
        return data.decode("utf-8")
    except (OSError, UnicodeDecodeError, ValueError):
        return None


def _words(words):
    files = {}
    request = {"args": words}
    while True:
        reply = json.loads(run(request))
        if "need" not in reply:
            break
        new = [path for path in reply["need"] if path not in files]
        if not new:
            _write(sys.stderr, "blood-finance: the files could not be passed on\n")
            return 2
        for path in new:
            text = _read_input(path)
            if text is None:
                _write(sys.stderr, "blood-finance: cannot read %s\n" % path)
                return 2
            files[path] = text
        request = {"args": words, "files": files}
    if "code" not in reply:
        _write(sys.stderr, "blood-finance: %s\n" % reply.get("error", "no reply"))
        return 1
    _write(sys.stdout, reply["out"])
    if reply["err"]:
        _write(sys.stderr, reply["err"].strip() + "\n")
    return reply["code"]


def _error(code, message, ident=None):
    return json.dumps(
        {"jsonrpc": "2.0", "id": ident, "error": {"code": code, "message": message}},
        separators=(",", ":"),
    )


def _answer(line):
    try:
        text = line.decode("utf-8")
    except UnicodeDecodeError:
        return _error(-32700, "Parse error")
    try:
        return run({"mcp": text})
    except Exception as trouble:  # one bad message must not end the server
        try:
            ident = json.loads(text).get("id")
        except Exception:
            ident = None
        return _error(-32603, str(trouble), ident)


def _serve_mcp():
    """One JSON message on each line, until the input ends."""
    incoming = sys.stdin.buffer
    while True:
        line = incoming.readline(_LINE_LIMIT + 2)
        if not line:
            return 0
        if len(line.rstrip(b"\r\n")) > _LINE_LIMIT:
            while line and not line.endswith(b"\n"):
                line = incoming.readline(65536)
            reply = _error(-32600, "the message is too long")
        else:
            line = line.rstrip(b"\r\n")
            if not line.strip():
                continue
            reply = _answer(line)
        if reply != "null":
            _write(sys.stdout, reply + "\n")


def main(argv=None):
    """Runs the command and gives its exit code: 0, 1 (refused) or 2 (wrong command)."""
    words = list(sys.argv[1:] if argv is None else argv)
    try:
        if words == ["mcp"]:
            return _serve_mcp()
        return _words(words)
    except KeyboardInterrupt:
        return 130
    except BrokenPipeError:
        # The reader went away, as with "| head". Stop without a second complaint.
        try:
            sys.stdout.close()
        except OSError:
            pass
        return 0
    except ValueError as trouble:
        _write(sys.stderr, "blood-finance: %s\n" % trouble)
        return 1
