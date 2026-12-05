# How T06 was made: the site in the repository

T06 is the first slice of [the plan](plan-first-version.md). Its contract is [site-contract.md](site-contract.md).

## Where the site came from

The site existed as a working copy before this repository. T06 moved it into `site/` as it was, with three changes.

1. **The code that kept progress in a store on a server is gone.** Record 0004 leaves that store out of the first version. Progress and time stay in `localStorage`.
2. **The laboratory kit is a download again,** at `site/downloads/ccdak-labs.zip`. The working copy could not offer downloads, so it only showed the files.
3. **The comments of the code are in English,** as `onboarding/how-we-work.md` asks. The names inside the code and the routes are still in Spanish. Renaming them touches every file of the site, so it is its own card: T12.

## The one command

`tools/verify.py` is the one command from this card on. It runs the checker of the repository and then `tools/content-check.mjs`. The workflow of GitHub, `onboarding/how-we-work.md`, `reviews/README.md`, `onboarding/map.md` and `tools/README.md` name it.

## What was checked

- `python tools/verify.py` ends with "All good: 2 steps passed", with 146 questions, 17 cases, two forms of 60, 47 flashcards and 13 exercises [PROVEN: run with Python 3 and Node.js 22.23.5 on the machine of the session, 2026-12-05].
- The browser tests of the working copy, pointed at `site/`: the 17 cases open in both languages, no English page shows Spanish text, form A gives 100 % when its 60 questions are answered right, and form B gives 98 % when one of its 60 is left without an answer, and shows that one for review [PROVEN: run with Chrome on the machine of the session, 2026-12-05]. They are not in the one command yet: that is T08.

## What was not done

- The names in Spanish inside the code (T12).
- A run from a new clone on a second machine. It is due before the version, not before this card.
- Whether the runner of GitHub has Node.js was not checked beforehand. The first push after this card showed that it has: the run for the commit `4dff170` passed [PROVEN: the runs of the workflow `check` on GitHub, 2026-12-05].
