#!/usr/bin/env python3
"""Builds the wheel into page/get/, so that it can be installed from the web page.

    python connect/python/wheel.py

Run generate.py first. Needs the internet once, for the build tool.
"""

import glob
import os
import subprocess
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "..", "page", "get")

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    for old in glob.glob(os.path.join(OUT, "blood_finance-*.whl")):
        os.unlink(old)
    subprocess.run(
        [sys.executable, "-m", "pip", "wheel", "--quiet", "--no-deps", "--wheel-dir", OUT, HERE],
        check=True,
    )
    for made in glob.glob(os.path.join(OUT, "blood_finance-*.whl")):
        print(os.path.normpath(made), os.path.getsize(made), "bytes")
