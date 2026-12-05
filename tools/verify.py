"""The one command of Lag Zero (the rule "One command").

It runs every check that a program can run, in the order of the record
docs/adr/0005: first the checker of the repository, then the checks of the
system. It stops at the first step that fails, says which one, and ends with
code 1. When every step passes, its last line starts with "All good".

    python tools/verify.py
"""
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

# Each step: what it is called, the program it needs and the command.
STEPS = [
    ("The checker of the repository", None, [sys.executable, "tools/check.py"]),
    ("The content checks", "node", ["node", "tools/content-check.mjs"]),
]


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    for name, needs, command in STEPS:
        if needs and shutil.which(needs) is None:
            print(f"{name}: {needs} is missing on this machine, and this step needs it.")
            return 1
        done = subprocess.run(command, cwd=ROOT, capture_output=True, text=True, encoding="utf-8")
        text = (done.stdout + done.stderr).strip()
        if done.returncode != 0:
            print(text)
            print(f"{name} failed.")
            return 1
        print(f"{name}: {text.splitlines()[-1] if text else 'passed'}")
    print(f"All good: {len(STEPS)} steps passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
