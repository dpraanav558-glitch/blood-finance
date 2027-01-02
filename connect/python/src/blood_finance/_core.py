"""Runs the core, a WebAssembly module: one JSON request in, one JSON reply out.

The first call compiles the module, which takes a second or two. The compiled
copy is kept in a folder of the user's own, and the next run loads it in a few
milliseconds. A compiled copy is machine code, so one is only loaded when nobody
but this user (or the system's administrator) could have written it.

BLOOD_FINANCE_CACHE=off turns the folder off. BLOOD_FINANCE_CACHE=/some/folder
puts it somewhere else.
"""

import hashlib
import json
import os
import pkgutil
import platform
import stat
import sys
import tempfile
import threading

from ._errors import FinanceError

_lock = threading.Lock()
_engine = None
_module = None
_instance = None

# An instance that has grown beyond this is thrown away after its call.
_KEEP_MEMORY = 64 * 1024 * 1024


def _cache_folder():
    wanted = os.environ.get("BLOOD_FINANCE_CACHE", "")
    if wanted.lower() in ("off", "0", "no"):
        return None
    home = os.path.expanduser("~")
    if wanted:
        folder = os.path.abspath(wanted)
    elif sys.platform == "win32":
        local = os.environ.get("LOCALAPPDATA") or os.path.join(home, "AppData", "Local")
        folder = os.path.join(local, "blood-finance", "cache")
    elif sys.platform == "darwin":
        folder = os.path.join(home, "Library", "Caches", "blood-finance")
    else:
        base = os.environ.get("XDG_CACHE_HOME", "")
        if not os.path.isabs(base):
            base = os.path.join(home, ".cache")
        folder = os.path.join(base, "blood-finance")
    if not os.path.isabs(folder):
        return None
    if sys.platform == "win32":
        # Windows has no owner and mode bits to read here. What lies inside the
        # user's own profile is closed to other users, so nothing else is used.
        real = os.path.normcase(os.path.realpath(folder))
        inside = os.path.normcase(os.path.realpath(home)) + os.sep
        return real if real.startswith(inside) else None
    return folder


def _safe_folder(folder):
    """True when only this user and the administrator can change what is in it."""
    if sys.platform == "win32":
        return True
    me = os.getuid()
    info = os.lstat(folder)
    if not stat.S_ISDIR(info.st_mode) or info.st_uid != me or info.st_mode & 0o077:
        return False
    # Nobody else may be able to swap one of the folders above it.
    above = os.path.dirname(os.path.realpath(folder))
    while True:
        info = os.stat(above)
        if info.st_uid not in (0, me):
            return False
        if info.st_mode & 0o022 and not info.st_mode & stat.S_ISVTX:
            return False
        parent = os.path.dirname(above)
        if parent == above:
            return True
        above = parent


def _read_own_file(path):
    flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0) | getattr(os, "O_BINARY", 0)
    handle = os.open(path, flags)
    with os.fdopen(handle, "rb") as file:
        info = os.fstat(file.fileno())
        if not stat.S_ISREG(info.st_mode):
            return None
        if sys.platform != "win32":
            if info.st_uid != os.getuid() or info.st_mode & 0o022:
                return None
        return file.read()


def _compile(wasmtime, engine):
    wasm = pkgutil.get_data(__package__, "finance.wasm")
    path = folder = None
    try:
        folder = _cache_folder()
        if folder:
            os.makedirs(folder, mode=0o700, exist_ok=True)
            if _safe_folder(folder):
                name = "%s-%s-%s-%s.bin" % (
                    hashlib.sha256(wasm).hexdigest()[:32],
                    getattr(wasmtime, "__version__", None) or _version_of("wasmtime"),
                    platform.machine() or "any",
                    8 * (8 if sys.maxsize > 2**32 else 4),
                )
                path = os.path.join(folder, name)
    except Exception:  # the folder is a help and never a need
        path = None
    if path:
        try:
            kept = _read_own_file(path)
            if kept:
                return wasmtime.Module.deserialize(engine, kept)
        except Exception:
            pass
    module = wasmtime.Module(engine, wasm)
    if path:
        temporary = None
        try:
            handle, temporary = tempfile.mkstemp(dir=folder, suffix=".tmp")  # mode 0600
            with os.fdopen(handle, "wb") as file:
                file.write(bytes(module.serialize()))
            os.replace(temporary, path)
            temporary = None
        except Exception:
            pass
        finally:
            if temporary:
                try:
                    os.unlink(temporary)
                except OSError:
                    pass
    return module


def _version_of(name):
    try:
        from importlib.metadata import version

        return version(name)
    except Exception:
        return "unknown"


def _start():
    global _engine, _module, _instance
    try:
        import wasmtime
    except (ImportError, OSError) as trouble:
        raise FinanceError(
            "the package wasmtime does not work on this computer: %s" % trouble
        ) from None
    if _module is None:
        _engine = wasmtime.Engine()
        _module = _compile(wasmtime, _engine)
    store = wasmtime.Store(_engine)
    exports = wasmtime.Instance(store, _module, []).exports(store)
    _instance = (
        store,
        exports["memory"],
        exports["blood_alloc"],
        exports["blood_free"],
        exports["finance_run"],
    )
    return _instance


def _call(instance, data):
    store, memory, alloc, free, finance_run = instance

    def space(size):
        at = alloc(store, size, 16) & 0xFFFFFFFF
        if not at:
            raise FinanceError("not enough memory for this calculation")
        return at

    size = max(len(data), 1)
    start = space(size)
    memory.write(store, data, start)
    room = 1 << 18
    while True:
        reply = space(room)
        length = finance_run(store, start, len(data), reply, room) & 0xFFFFFFFF
        if length <= room:
            text = bytes(memory.read(store, reply, reply + length)).decode("utf-8")
            free(store, reply, room)
            free(store, start, size)
            return text
        free(store, reply, room)
        room = length


def run(request):
    """Gives one request (a dict) to the core and returns the reply as JSON text."""
    global _instance
    data = json.dumps(request, separators=(",", ":")).encode("ascii")
    with _lock:
        instance = _instance or _start()
        try:
            text = _call(instance, data)
            if instance[1].data_len(instance[0]) > _KEEP_MEMORY:
                _instance = None
            return text
        except FinanceError:
            _instance = None
            raise
        except Exception as trouble:
            # After a stop inside the core its memory cannot be trusted.
            _instance = None
            first = str(trouble).strip().splitlines()
            raise FinanceError(
                "the calculation stopped: %s" % (first[-1] if first else type(trouble).__name__)
            ) from None
        except BaseException:
            _instance = None
            raise
