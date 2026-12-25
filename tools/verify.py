"""The one command of Lag Zero (the rule "One command").

It runs every check that a program can run, in the order of the record
docs/adr/0005: first the checker of the repository, then the checks of the
system. It stops at the first step that fails, says which one, and ends with
code 1. When every step passes, its last line starts with "All good".

    python tools/verify.py
"""
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PACKAGES = "the packages are missing. Run `npm ci --omit=dev` in the root of the repository"


def tests_of(folder):
    """The command that runs the tests of one folder of tests/."""
    return lambda: ["node", "--test", "--test-reporter=tap", *sorted(p.relative_to(ROOT).as_posix() for p in (ROOT / "tests" / folder).glob("*.test.mjs"))]


def tests_run(text):
    """The line of a run of node --test. A run with no test, or with one that did not pass, is a failure."""
    count = {name: int(found.group(1)) if found else 0
             for name in ("tests", "pass") for found in [re.search(rf"^# {name} (\d+)$", text, re.M)]}
    if count["tests"] == 0 or count["pass"] != count["tests"]:
        return None
    return f"{count['pass']} tests passed"


# Each step: its name, the command, what it needs and how its result is told in one line.
# A need is a program on the path, or a path of the repository followed by what to say when it is missing.
STEPS = [
    ("The checker of the repository", lambda: [sys.executable, "tools/check.py"], [], None),
    ("The content checks", lambda: ["node", "tools/content-check.mjs"], ["node"], None),
    ("The tests of the content checks", tests_of("content"), ["node"], tests_run),
    ("The tests of the Worker", tests_of("worker"), ["node", ("node_modules/jose", PACKAGES)], tests_run),
    ("The check of the deployment configuration", lambda: ["node", "tools/deploy-check.mjs"], ["node"], None),
]


def missing(needs):
    for need in needs:
        if isinstance(need, tuple):
            if not (ROOT / need[0]).exists():
                return need[1]
        elif shutil.which(need) is None:
            return f"{need} is missing on this machine, and this step needs it"
    return None


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    for name, command, needs, told in STEPS:
        lack = missing(needs)
        if lack:
            print(f"{name}: {lack}.")
            return 1
        done = subprocess.run(command(), cwd=ROOT, capture_output=True, text=True, encoding="utf-8", errors="replace")
        text = (done.stdout + done.stderr).strip()
        line = (told(text) if told else (text.splitlines()[-1] if text else "passed")) if done.returncode == 0 else None
        if line is None:
            print(text)
            print(f"{name} failed.")
            return 1
        print(f"{name}: {line}")
    print(f"All good: {len(STEPS)} steps passed.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
